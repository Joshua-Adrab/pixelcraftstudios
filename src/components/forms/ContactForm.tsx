"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BUDGET_OPTIONS,
  contactSchema,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from "@/lib/validation/contact";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      businessName: "",
      service: undefined,
      budget: "",
      message: "",
      botcheck: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Something went wrong. Please try again.",
        );
      }

      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          event_category: "contact",
          event_label: values.service,
        });
      }

      reset();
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
          marginBottom: "2rem",
          lineHeight: 1.6,
        }}
      >
        Fill in the details below and we&apos;ll get back to you within 24 hours
        with a free, tailored plan.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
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
            placeholder="What does your business do? What are your goals? Any details about what you need…"
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
          />
          {errors.message && (
            <span role="alert" style={{ fontSize: "0.78rem", color: "#b42318" }}>
              {errors.message.message}
            </span>
          )}
        </div>

        <button type="submit" className="form-submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send My Free Consultation Request →"}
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
