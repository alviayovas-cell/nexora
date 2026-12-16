"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Shield, Zap } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CompanyIntroSection() {
  const highlightIcons = [Zap, Compass, Shield, CheckCircle2];

  return (
    <section className="relative bg-[#0A1020] py-20 lg:py-24 border-y border-[rgba(0,229,255,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Narrative */}
          <Reveal className="lg:col-span-6 space-y-6">
            <Badge variant="blue" className="font-mono uppercase tracking-widest text-[11px]">
              Who We Are
            </Badge>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white leading-[1.15]">
              {ABOUT_CONTENT.introHeading}
            </h2>
            <p className="text-base sm:text-lg text-[#A7B0C0] leading-relaxed">
              {ABOUT_CONTENT.introDescription}
            </p>
            <div className="pt-2">
              <Link href="/about">
                <Button variant="outline">
                  <span>About NEXORA</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Reveal>

          {/* Right Side: Split Highlight Grid */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_CONTENT.introHighlights.map((highlight, idx) => {
                const Icon = highlightIcons[idx % highlightIcons.length];
                return (
                  <div
                    key={highlight}
                    className="cyber-card rounded-xl p-6 space-y-3 relative overflow-hidden group"
                  >
                    <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#00E5FF]/5 group-hover:bg-[#00E5FF]/12 transition-colors blur-xl" />
                    <div className="h-11 w-11 rounded-lg bg-[#050510] border border-[rgba(0,229,255,0.25)] flex items-center justify-center text-[#00E5FF]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {highlight}
                    </h3>
                    <p className="text-xs text-[#A7B0C0] leading-relaxed">
                      {idx === 0 &&
                        "Forward-thinking software design backed by emerging digital capabilities."}
                      {idx === 1 &&
                        "Clean architecture, strong TypeScript foundations, and thoughtful UX."}
                      {idx === 2 &&
                        "Built to evolve smoothly from first release to enterprise adoption."}
                      {idx === 3 &&
                        "Engineered closely around practical operational outcomes and clarity."}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
