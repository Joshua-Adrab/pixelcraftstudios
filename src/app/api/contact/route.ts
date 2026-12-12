import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
    const ip = forwardedFor.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please wait a few minutes and try again.",
        },
        { status: 429 },
      );
    }

    const body: unknown = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Please check the required fields.";
      return NextResponse.json(
        { success: false, message: firstError },
        { status: 400 },
      );
    }

    const { botcheck, name, email, phone, businessName, service, budget, message } =
      parsed.data;

    // Silent honeypot success response so bots don't retry
    if (botcheck && botcheck.length > 0) {
      return NextResponse.json({ success: true });
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Contact form service is not configured yet. Please email hello@pixelcraftstudios.online directly.",
        },
        { status: 503 },
      );
    }

    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New consultation request (${service}) — PixelCraftStudios`,
        from_name: "PixelCraftStudios Website",
        name,
        email,
        phone: phone || "Not provided",
        business_name: businessName || "Not provided",
        service,
        budget: budget || "Not specified",
        message,
      }),
    });

    const result = (await upstream.json()) as {
      success?: boolean;
      message?: string;
    };

    if (!upstream.ok || !result.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            result.message || "Unable to send your request right now. Please try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload. Please try again." },
      { status: 400 },
    );
  }
}
