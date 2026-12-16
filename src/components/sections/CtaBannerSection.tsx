"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CtaBannerSectionProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  bgVariant?: "light" | "tint";
}

export function CtaBannerSection({
  eyebrow = "Start With NEXORA",
  title,
  highlight,
  description,
  primaryLabel = "Start a Project",
  primaryHref = "/contact",
  secondaryLabel = "Explore Services",
  secondaryHref = "/services",
  bgVariant = "light",
}: CtaBannerSectionProps) {
  return (
    <section
      className={cn(
        "py-14 sm:py-20",
        bgVariant === "tint"
          ? "bg-[#eff3fa] border-y border-[#dde3ed]"
          : "bg-[#fbfcff]"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl bg-[#111729] p-8 sm:p-10 lg:p-12 text-white shadow-[0_24px_48px_-20px_rgba(17,23,41,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#60a5fa]">
                {eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.02em] leading-tight">
                {title}{" "}
                {highlight && (
                  <span className="text-[#60a5fa]">{highlight}</span>
                )}
              </h2>
              <p className="text-sm sm:text-base text-[#d4dae4] leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href={primaryHref}>
                <Button variant="gradient" size="lg" className="w-full sm:w-auto">
                  <span>{primaryLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href={secondaryHref}>
                <Button variant="darkOutline" size="lg" className="w-full sm:w-auto">
                  <span>{secondaryLabel}</span>
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
