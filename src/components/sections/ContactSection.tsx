"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
  RotateCcw,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select } from "@/components/ui/form-controls";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SERVICE_OPTIONS = [
  "Software Development",
  "IT Services",
  "Events & Innovation",
  "AI & Emerging Technologies",
  "Business Websites",
  "Web Applications",
  "Learning Management Systems",
  "Custom Enterprise Software",
  "AI-Powered Applications",
  "Business Automation Systems",
];

const BUDGET_OPTIONS = [
  "Under $2,500 (Discovery / MVP)",
  "$2,500 – $7,500 (Standard Web / App)",
  "$7,500 – $20,000 (Custom Platform / AI)",
  "$20,000+ (Enterprise Architecture)",
  "To Be Discussed",
];

const INITIAL_FORM: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  serviceRequired: "",
  projectBudget: "",
  projectDescription: "",
};

function ContactFormInner() {
  const searchParams = useSearchParams();
  const prefilledParam = searchParams.get("service");
  const matchedInitialService = prefilledParam
    ? SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === prefilledParam.toLowerCase()
      ) ?? ""
    : "";

  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_FORM,
    serviceRequired: matchedInitialService,
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPreview, setSubmittedPreview] = useState<FormValues | null>(
    null
  );

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName =
        "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    const phoneDigits = data.phone.replace(/[^\d]/g, "");
    if (!data.phone.trim() || phoneDigits.length < 7) {
      nextErrors.phone =
        "Please enter a valid phone number (at least 7 digits).";
    }

    if (!data.companyName.trim()) {
      nextErrors.companyName = "Please enter your company or organization name.";
    }

    if (!data.serviceRequired) {
      nextErrors.serviceRequired = "Please select the service you require.";
    }

    if (!data.projectBudget) {
      nextErrors.projectBudget = "Please select an estimated project budget.";
    }

    if (
      !data.projectDescription.trim() ||
      data.projectDescription.trim().length < 15
    ) {
      nextErrors.projectDescription =
        "Please describe your project requirements (at least 15 characters).";
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedPreview(values);
  };

  const handleReset = () => {
    setSubmittedPreview(null);
    setValues(INITIAL_FORM);
    setErrors({});
  };

  return (
    <GlowCard className="p-6 sm:p-8 lg:p-10">
      {submittedPreview ? (
        <div className="space-y-6 py-2">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#dfeafc] text-[#0062e3]">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <Badge variant="primary" className="uppercase text-[11px]">
              Frontend Demonstration Preview
            </Badge>
            <h3 className="text-2xl font-bold text-[#111729]">
              Enquiry Validated Locally
            </h3>
            <p className="text-sm text-[#5c6475] leading-relaxed">
              This is a frontend-only demonstration state. Your form passed all
              client-side validation checks, and no enquiry has been transmitted
              to a backend server or email service yet.
            </p>
          </div>

          <div className="rounded-xl bg-[#eff3fa] border border-[#dde3ed] p-5 space-y-2.5 text-sm">
            <div className="flex justify-between gap-4 border-b border-[#dde3ed] pb-2">
              <span className="text-[#5c6475]">Full Name</span>
              <span className="text-[#111729] font-semibold text-right">
                {submittedPreview.fullName}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#dde3ed] pb-2">
              <span className="text-[#5c6475]">Email</span>
              <span className="text-[#111729] font-semibold text-right">
                {submittedPreview.email}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#dde3ed] pb-2">
              <span className="text-[#5c6475]">Company</span>
              <span className="text-[#111729] font-semibold text-right">
                {submittedPreview.companyName}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[#dde3ed] pb-2">
              <span className="text-[#5c6475]">Service</span>
              <span className="text-[#0062e3] font-semibold text-right">
                {submittedPreview.serviceRequired}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5c6475]">Budget Range</span>
              <span className="text-[#111729] font-semibold text-right">
                {submittedPreview.projectBudget}
              </span>
            </div>
          </div>

          <Button type="button" variant="outline" onClick={handleReset}>
            <RotateCcw className="w-4 h-4" />
            <span>Submit Another Demo Enquiry</span>
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#dde3ed]">
            <h3 className="text-xl font-bold text-[#111729]">
              Project Enquiry Form
            </h3>
            <span className="rounded-full bg-[#eff3fa] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0062e3]">
              Frontend Demo Mode
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold text-[#27324b]"
              >
                Full Name <span className="text-[#0062e3]">*</span>
              </label>
              <Input
                id="fullName"
                placeholder="Enter your full name"
                value={values.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
              />
              {errors.fullName && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-[#27324b]"
              >
                Email Address <span className="text-[#0062e3]">*</span>
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={values.email}
                onChange={(e) => handleChange("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="phone"
                className="block text-xs font-semibold text-[#27324b]"
              >
                Phone Number <span className="text-[#0062e3]">*</span>
              </label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 00000 00000"
                value={values.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="companyName"
                className="block text-xs font-semibold text-[#27324b]"
              >
                Company Name <span className="text-[#0062e3]">*</span>
              </label>
              <Input
                id="companyName"
                placeholder="Organization or startup name"
                value={values.companyName}
                onChange={(e) => handleChange("companyName", e.target.value)}
                aria-invalid={Boolean(errors.companyName)}
              />
              {errors.companyName && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.companyName}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="serviceRequired"
                className="block text-xs font-semibold text-[#27324b]"
              >
                Service Required <span className="text-[#0062e3]">*</span>
              </label>
              <Select
                id="serviceRequired"
                value={values.serviceRequired}
                onChange={(e) =>
                  handleChange("serviceRequired", e.target.value)
                }
                aria-invalid={Boolean(errors.serviceRequired)}
              >
                <option value="">Select a service...</option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
              {errors.serviceRequired && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.serviceRequired}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="projectBudget"
                className="block text-xs font-semibold text-[#27324b]"
              >
                Project Budget <span className="text-[#0062e3]">*</span>
              </label>
              <Select
                id="projectBudget"
                value={values.projectBudget}
                onChange={(e) => handleChange("projectBudget", e.target.value)}
                aria-invalid={Boolean(errors.projectBudget)}
              >
                <option value="">Select budget range...</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </Select>
              {errors.projectBudget && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.projectBudget}</span>
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="projectDescription"
              className="block text-xs font-semibold text-[#27324b]"
            >
              Project Description <span className="text-[#0062e3]">*</span>
            </label>
            <Textarea
              id="projectDescription"
              placeholder="Outline your software goals, target users, timeline, or technical requirements..."
              value={values.projectDescription}
              onChange={(e) =>
                handleChange("projectDescription", e.target.value)
              }
              aria-invalid={Boolean(errors.projectDescription)}
            />
            {errors.projectDescription && (
              <p className="flex items-center gap-1.5 text-xs text-rose-600">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.projectDescription}</span>
              </p>
            )}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
              <Send className="w-4 h-4" />
              <span>Send Enquiry</span>
            </Button>
            <p className="text-xs text-[#5c6475]">
              Frontend preview form — backend submission connected post-approval.
            </p>
          </div>
        </form>
      )}
    </GlowCard>
  );
}

export function ContactSection({
  bgVariant = "light",
}: {
  bgVariant?: "light" | "tint";
}) {
  const { referenceContact } = SITE_CONFIG;

  return (
    <section
      className={cn(
        "py-16 sm:py-24",
        bgVariant === "tint"
          ? "bg-[#eff3fa] border-y border-[#dde3ed]"
          : "bg-[#fbfcff]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Contact NEXORA"
            title="Let's Build Something"
            highlight="Extraordinary."
            description="Have an idea or a project in mind? Let's discuss how NEXORA can turn your vision into a powerful digital solution."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Reference Contact Information */}
          <Reveal className="lg:col-span-5">
            <GlowCard className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <Badge variant="violet" className="uppercase text-[10px]">
                  Configurable Reference Info
                </Badge>
                <h3 className="text-xl font-bold text-[#111729]">
                  Associated Platform Reference Details
                </h3>
                <p className="text-xs text-[#5c6475] leading-relaxed">
                  These details originate from the associated NextGen Learners
                  platform and are marked for official NEXORA corporate
                  verification before production launch.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-xl bg-[#fbfcff] border border-[#dde3ed] p-4">
                  <div className="h-10 w-10 rounded-xl bg-[#dfeafc] text-[#0062e3] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#5c6475]">
                      Phone
                    </p>
                    <a
                      href={`tel:${referenceContact.phone}`}
                      className="text-sm font-bold text-[#111729] hover:text-[#0062e3] transition-colors mt-0.5 inline-block"
                    >
                      {referenceContact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-[#fbfcff] border border-[#dde3ed] p-4">
                  <div className="h-10 w-10 rounded-xl bg-[#dfeafc] text-[#0062e3] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#5c6475]">
                      Reference Email
                    </p>
                    <a
                      href={`mailto:${referenceContact.email}`}
                      className="text-sm font-bold text-[#111729] hover:text-[#0062e3] transition-colors mt-0.5 inline-block"
                    >
                      {referenceContact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-[#fbfcff] border border-[#dde3ed] p-4">
                  <div className="h-10 w-10 rounded-xl bg-[#6c3be8]/10 text-[#6c3be8] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#5c6475]">
                      Reference Location
                    </p>
                    <p className="text-sm font-bold text-[#111729] mt-0.5">
                      {referenceContact.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#eff3fa] border border-[#dde3ed] p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#0062e3] shrink-0 mt-0.5" />
                <p className="text-xs text-[#5c6475] leading-relaxed">
                  Status:{" "}
                  <span className="text-[#111729] font-semibold">
                    {referenceContact.sourceLabel}
                  </span>
                  . Update values in{" "}
                  <code className="text-[#0062e3] font-mono">src/data/site.ts</code>{" "}
                  when NEXORA corporate channels are finalized.
                </p>
              </div>
            </GlowCard>
          </Reveal>

          {/* Right: Enquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="glow-card p-8 text-sm text-[#5c6475]">
                  Loading contact form...
                </div>
              }
            >
              <ContactFormInner />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
