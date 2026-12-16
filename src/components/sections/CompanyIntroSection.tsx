"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Compass, Shield, Zap } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { GlowCard } from "@/components/ui/glow-card";
import { Button } from "@/components/ui/button";

export function CompanyIntroSection() {
  const highlightIcons = [Zap, Compass, Shield, CheckCircle2];

  return (
    <section className="bg-[#eff3fa] py-16 sm:py-24 border-y border-[#dde3ed]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side: Professional Technology Team Photography */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#dde3ed] shadow-[0_18px_40px_-20px_rgba(28,43,94,0.3)] bg-white">
              <Image
                src="/images/about-team.jpg"
                alt="Software engineers collaborating on digital architecture"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Right Side: Introduction & Highlight Cards */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#0062e3]">
                About NEXORA
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#111729] leading-[1.15]">
                {ABOUT_CONTENT.introHeading}
              </h2>
              <p className="text-base sm:text-lg text-[#5c6475] leading-relaxed">
                {ABOUT_CONTENT.introDescription}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ABOUT_CONTENT.introHighlights.map((highlight, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length];
                  return (
                    <GlowCard key={highlight} className="p-5">
                      <div className="flex items-start gap-3.5">
                        <div className="h-10 w-10 rounded-xl bg-[#dfeafc] text-[#0062e3] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-[#111729]">
                            {highlight}
                          </h3>
                          <p className="text-xs text-[#5c6475] mt-1 leading-relaxed">
                            {idx === 0 &&
                              "Modern engineering backed by emerging technology capabilities."}
                            {idx === 1 &&
                              "Clean codebases, strong TypeScript foundations, and thoughtful UX."}
                            {idx === 2 &&
                              "Designed to grow smoothly from launch to enterprise scale."}
                            {idx === 3 &&
                              "Built around real operational clarity and practical outcomes."}
                          </p>
                        </div>
                      </div>
                    </GlowCard>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="pt-1">
                <Link href="/about">
                  <Button variant="outline">
                    <span>Learn More About NEXORA</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
