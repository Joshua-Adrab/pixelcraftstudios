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

    // Silent honeypot success response so bots don't retry or hit Web3Forms
    if (
      body &&
      typeof body === "object" &&
      "botcheck" in body &&
      typeof (body as { botcheck?: unknown }).botcheck === "string" &&
      (body as { botcheck: string }).botcheck.trim().length > 0
    ) {
      return NextResponse.json({ success: true, skipUpstream: true });
    }

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Please check the required fields.";
      return NextResponse.json(
        { success: false, message: firstError },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true, validated: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request payload. Please try again." },
      { status: 400 },
    );
  }
}
