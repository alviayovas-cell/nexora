"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CtaBannerSectionProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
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
}: CtaBannerSectionProps) {
  return (
    <section className="relative bg-[#0A1020] py-16 lg:py-20 border-t border-[rgba(0,229,255,0.14)] overflow-hidden">
      <div className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[#00E5FF]/10 blur-[110px]" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[#885CF6]/12 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="cyber-glass neon-border-gradient rounded-3xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <Badge variant="cyan" className="font-mono uppercase tracking-widest text-[11px]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{eyebrow}</span>
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                {title}{" "}
                {highlight && <span className="neon-gradient-text">{highlight}</span>}
              </h2>
              <p className="text-sm sm:text-base text-[#A7B0C0] leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <Link href={primaryHref}>
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <span>{primaryLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href={secondaryHref}>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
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
