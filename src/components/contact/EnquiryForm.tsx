"use client";

import { useState } from "react";
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { SITE } from "@/data/site";
import { SERVICE_CATEGORIES } from "@/data/services";
import { cn } from "@/lib/cn";

interface EnquiryFormProps {
  defaultService?: string;
  defaultServices?: string[];
  defaultPackage?: string;
}

export function EnquiryForm({
  defaultService,
  defaultServices,
  defaultPackage,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState(SITE.industries[0]);
  const [services, setServices] = useState<string[]>(() => {
    if (defaultServices && defaultServices.length > 0) return defaultServices;
    if (defaultService) return [defaultService];
    return [];
  });
  const [projectScope, setProjectScope] = useState(
    defaultPackage ? `Package: ${defaultPackage}` : SITE.scopeOptions[0]
  );
  const [description, setDescription] = useState("");
  const [requestConsultation, setRequestConsultation] = useState(true);

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "config_required" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (services.length === 0) {
      setStatus("error");
      setMessage("Please select at least one service required.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          businessName,
          email,
          phone,
          industry,
          services,
          projectScope,
          description,
          requestConsultation,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.ok && data.ok) {
        setStatus("success");
        setMessage(
          data.message ||
            "Thank you. Your enquiry has been received and our team will respond shortly."
        );
        setFullName("");
        setBusinessName("");
        setEmail("");
        setPhone("");
        setDescription("");
        setServices([]);
        return;
      }

      if (response.status === 503 && data.code === "CONFIGURATION_REQUIRED") {
        setStatus("config_required");
        setMessage(
          data.message ||
            "Online form submission passed validation, but email delivery is not yet configured on this server. Set RESEND_API_KEY in your environment or reach out via email / WhatsApp."
        );
        return;
      }

      setStatus("error");
      setMessage(
        data.message || "Please review your enquiry details and try again."
      );
    } catch {
      setStatus("error");
      setMessage(
        "Unable to submit right now. Please try again or contact us directly via email or WhatsApp."
      );
    }
  };

  const inputClass =
    "w-full border border-[#F5F8FF]/16 bg-[#040F20]/70 px-4 py-3.5 text-[16px] text-[#F5F8FF] placeholder:text-[#F5F8FF]/35 transition-colors focus:border-[#36D6E7] focus:outline-none sm:text-[14px]";

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="businessName"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70"
          >
            Business Name *
          </label>
          <input
            id="businessName"
            type="text"
            autoComplete="organization"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Company or organisation"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="industry"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70"
          >
            Industry *
          </label>
          <select
            id="industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className={inputClass}
          >
            {SITE.industries.map((item) => (
              <option key={item} value={item} className="bg-[#071A35]">
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="projectScope"
            className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70"
          >
            Estimated Project Scope *
          </label>
          <select
            id="projectScope"
            value={projectScope}
            onChange={(e) => setProjectScope(e.target.value)}
            className={inputClass}
          >
            {defaultPackage && (
              <option
                value={`Package: ${defaultPackage}`}
                className="bg-[#071A35]"
              >
                Package: {defaultPackage}
              </option>
            )}
            {SITE.scopeOptions.map((item) => (
              <option key={item} value={item} className="bg-[#071A35]">
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70">
            Services Required (Select all that apply) *
          </span>
          {services.length > 0 && (
            <span className="font-display text-[10px] uppercase tracking-[0.16em] text-[#36D6E7]">
              {services.length} selected
            </span>
          )}
        </div>

        <div className="space-y-4 border border-[#F5F8FF]/10 bg-[#040F20]/40 p-4">
          {SERVICE_CATEGORIES.map((category) => (
            <div key={category.slug}>
              <p className="font-display mb-2 text-[10px] uppercase tracking-[0.18em] text-[#36D6E7]/85">
                {category.number} — {category.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.services.map((service) => {
                  const active = services.includes(service.title);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.title)}
                      aria-pressed={active}
                      className={cn(
                        "min-h-[38px] border px-3 py-1.5 text-left text-[12px] transition-all duration-200",
                        active
                          ? "border-[#36D6E7] bg-[#36D6E7]/15 text-[#F5F8FF]"
                          : "border-[#F5F8FF]/14 bg-transparent text-[#F5F8FF]/62 hover:border-[#F5F8FF]/32 hover:text-[#F5F8FF]"
                      )}
                    >
                      {service.title}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F8FF]/70"
        >
          Project Description *
        </label>
        <textarea
          id="description"
          required
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your business, objectives, existing tools, and what you want to build or automate..."
          className={inputClass}
        />
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-[13px] text-[#F5F8FF]/75">
        <input
          type="checkbox"
          checked={requestConsultation}
          onChange={(e) => setRequestConsultation(e.target.checked)}
          className="h-4 w-4 accent-[#36D6E7]"
        />
        <span>Include a request for an introductory consultation call</span>
      </label>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-[#36D6E7]/50 bg-[#36D6E7]/10 p-4 text-[14px] text-[#F5F8FF]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#36D6E7]" />
          <p>{message}</p>
        </div>
      )}

      {(status === "error" || status === "config_required") && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#F5F8FF]/30 bg-[#0B2347] p-4 text-[14px] text-[#F5F8FF]/88"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#36D6E7]" />
          <div>
            <p className="font-medium text-[#F5F8FF]">
              {status === "config_required"
                ? "Email Transport Configuration Required"
                : "Please check your enquiry"}
            </p>
            <p className="mt-1 text-[13px] text-[#F5F8FF]/70">{message}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full items-center justify-center gap-3 bg-[#36D6E7] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#040F20] transition-all duration-300 hover:bg-[#F5F8FF] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          <>
            Submit Enquiry
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
    </form>
  );
}
