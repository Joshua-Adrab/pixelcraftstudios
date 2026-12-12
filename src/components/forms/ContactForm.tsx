"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { SITE_CONFIG } from "@/config/site";
import {
  BUDGET_OPTIONS,
  contactSchema,
  PLAN_PRESETS,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from "@/lib/validation/contact";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const hcaptchaRef = useRef<HCaptcha | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [captchaResetCount, setCaptchaResetCount] = useState(0);
  const [dismissedPlanParam, setDismissedPlanParam] = useState<string | null>(
    null,
  );

  const activePlan =
    planParam && planParam !== dismissedPlanParam
      ? (PLAN_PRESETS[planParam] ?? null)
      : null;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      businessName: "",
      service: activePlan?.service,
      budget: activePlan?.budget ?? "",
      plan: activePlan?.label ?? "",
      message: "",
      hCaptchaResponse: "",
      botcheck: "",
    },
  });

  useEffect(() => {
    if (!activePlan) return;
    setValue("service", activePlan.service, { shouldValidate: true });
    setValue("budget", activePlan.budget);
    setValue("plan", activePlan.label);
  }, [activePlan, setValue]);

  useEffect(() => {
    if (captchaResetCount === 0) return;
    hcaptchaRef.current?.resetCaptcha();
  }, [captchaResetCount]);

  const clearSelectedPlan = () => {
    setDismissedPlanParam(planParam);
    setValue("plan", "");
  };

  const resetCaptcha = () => {
    setValue("hCaptchaResponse", "");
    setCaptchaResetCount((c) => c + 1);
  };

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    setCaptchaError(null);
    try {
      // 1. Server-side validation, IP rate-limiting & honeypot screening
      const apiResponse = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      const apiData = (await apiResponse.json()) as {
        success?: boolean;
        skipUpstream?: boolean;
        message?: string;
      };

      if (!apiResponse.ok || !apiData.success) {
        resetCaptcha();
        throw new Error(
          apiData.message || "Something went wrong. Please try again.",
        );
      }

      // 2. Client-side submission to Web3Forms with hCaptcha token verification
      if (!apiData.skipUpstream) {
        const subjectTag = values.plan ? values.plan : values.service;
        const w3Response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: SITE_CONFIG.web3formsAccessKey,
            "h-captcha-response": values.hCaptchaResponse,
            subject: `New consultation request (${subjectTag}) — PixelCraftStudios`,
            from_name: "PixelCraftStudios Website",
            name: values.name,
            email: values.email,
            phone: values.phone || "Not provided",
            business_name: values.businessName || "Not provided",
            service: values.service,
            selected_plan: values.plan || "Not specified",
            budget: values.budget || "Not specified",
            message: values.message,
          }),
        });

        const w3Data = (await w3Response.json()) as {
          success?: boolean;
          message?: string;
        };

        if (!w3Response.ok || !w3Data.success) {
          resetCaptcha();
          throw new Error(
            w3Data.message ||
              "Unable to submit your request right now. Please complete hCaptcha and try again.",
          );
        }
      }

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          event_category: "contact",
          event_label: values.plan || values.service,
        });
      }

      resetCaptcha();
      reset({
        name: "",
        email: "",
        phone: "",
        businessName: "",
        service: undefined,
        budget: "",
        plan: "",
        message: "",
        hCaptchaResponse: "",
        botcheck: "",
      });
      setDismissedPlanParam(planParam);
      setSubmitted(true);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  if (submitted) {
    return (
      <div className="form-card" role="status" aria-live="polite" style={{ textAlign: "center", padding: "3.25rem 2rem" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }} aria-hidden="true">
          ✅
        </div>
        <h3 style={{ fontSize: "1.45rem", fontWeight: 700, color: "var(--navy)", marginBottom: "0.65rem" }}>
          Message Sent!
        </h3>
        <p style={{ fontSize: "0.92rem", color: "var(--slate)", lineHeight: 1.7, maxWidth: "420px", margin: "0 auto 1.5rem" }}>
          Thanks for reaching out. We&apos;ve received your consultation request
          and will reply within 24 hours with a free, tailored roadmap for your
          project.
        </p>
        <button
          type="button"
          className="btn-gold"
          onClick={() => setSubmitted(false)}
          style={{ border: "none", cursor: "pointer" }}
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <div className="form-card">
      <h2
        style={{
          fontSize: "1.35rem",
          fontWeight: 700,
          color: "var(--navy)",
          marginBottom: "0.4rem",
        }}
      >
        Send Us a Message
      </h2>
      <p
        style={{
          fontSize: "0.86rem",
          color: "var(--slate)",
          marginBottom: activePlan ? "1.25rem" : "2rem",
          lineHeight: 1.6,
        }}
      >
        Fill in the details below and we&apos;ll get back to you within 24 hours
        with a free, tailored plan.
      </p>

      {activePlan && (
        <div
          role="status"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            padding: "0.8rem 1rem",
            marginBottom: "1.5rem",
            background: "rgba(201, 168, 76, 0.12)",
            border: "1px solid rgba(201, 168, 76, 0.45)",
            borderRadius: "var(--r-md)",
            fontSize: "0.84rem",
            color: "var(--navy)",
          }}
        >
          <span>
            <strong>Selected Package:</strong> {activePlan.label}
          </span>
          <button
            type="button"
            onClick={clearSelectedPlan}
            aria-label="Clear selected package"
            style={{
              background: "none",
              border: "none",
              color: "var(--slate)",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: 700,
              lineHeight: 1,
              padding: "0.15rem 0.35rem",
            }}
          >
            ×
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <input type="hidden" {...register("plan")} />
        <input type="hidden" {...register("hCaptchaResponse")} />
        {/* Honeypot anti-spam trap */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: "none" }}
          {...register("botcheck")}
        />

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">
              Full Name <span style={{ color: "var(--gold)" }}>*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="Jane Smith"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
            {errors.name && (
              <span role="alert" style={{ fontSize: "0.78rem", color: "#b42318" }}>
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email Address <span style={{ color: "var(--gold)" }}>*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="jane@mybusiness.com"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            {errors.email && (
              <span role="alert" style={{ fontSize: "0.78rem", color: "#b42318" }}>
                {errors.email.message}
              </span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="businessName">Business Name</label>
            <input
              id="businessName"
              type="text"
              placeholder="Acme Studio LLC"
              autoComplete="organization"
              {...register("businessName")}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              placeholder="+1 (555) 000-0000"
              autoComplete="tel"
              {...register("phone")}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="service">
              Service Interested In <span style={{ color: "var(--gold)" }}>*</span>
            </label>
            <select
              id="service"
              defaultValue=""
              aria-invalid={Boolean(errors.service)}
              {...register("service")}
            >
              <option value="" disabled>
                Select a service…
              </option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.service && (
              <span role="alert" style={{ fontSize: "0.78rem", color: "#b42318" }}>
                {errors.service.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="budget">Estimated Budget (USD)</label>
            <select id="budget" defaultValue="" {...register("budget")}>
              <option value="">Select a range…</option>
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">
            Tell Us About Your Project <span style={{ color: "var(--gold)" }}>*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder={
              activePlan?.placeholder ??
              "What does your business do? What are your goals? Any details about what you need…"
            }
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
          />
          {errors.message && (
            <span role="alert" style={{ fontSize: "0.78rem", color: "#b42318" }}>
              {errors.message.message}
            </span>
          )}
        </div>

        <div className="form-group">
          <div style={{ overflowX: "auto", paddingTop: "0.25rem" }}>
            <HCaptcha
              ref={hcaptchaRef}
              sitekey={SITE_CONFIG.hcaptchaSitekey}
              reCaptchaCompat={false}
              theme="light"
              onVerify={(token) => {
                setCaptchaError(null);
                setValue("hCaptchaResponse", token, { shouldValidate: true });
              }}
              onExpire={() => {
                setValue("hCaptchaResponse", "", { shouldValidate: true });
                setCaptchaError(
                  "Verification expired. Please check the hCaptcha box again.",
                );
              }}
              onChalExpired={() => {
                setValue("hCaptchaResponse", "", { shouldValidate: true });
              }}
              onError={() => {
                setValue("hCaptchaResponse", "", { shouldValidate: true });
                setCaptchaError(
                  "hCaptcha could not load. Please disable ad blockers or refresh the page.",
                );
              }}
            />
          </div>
          {(captchaError || errors.hCaptchaResponse) && (
            <span role="alert" style={{ fontSize: "0.78rem", color: "#b42318" }}>
              {captchaError ?? errors.hCaptchaResponse?.message}
            </span>
          )}
        </div>

        <button type="submit" className="form-submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Sending…"
            : (activePlan?.ctaLabel ?? "Send My Free Consultation Request →")}
        </button>

        <p
          style={{
            fontSize: "0.76rem",
            color: "var(--slate)",
            textAlign: "center",
            marginTop: "0.9rem",
            lineHeight: 1.6,
          }}
        >
          No spam, no commitments. We&apos;ll review your project and reply
          within 24 hours.
        </p>

        {serverError && (
          <p
            role="alert"
            aria-live="polite"
            style={{
              fontSize: "0.84rem",
              color: "#b42318",
              textAlign: "center",
              marginTop: "0.85rem",
              fontWeight: 500,
            }}
          >
            {serverError}
          </p>
        )}
      </form>
    </div>
  );
}
