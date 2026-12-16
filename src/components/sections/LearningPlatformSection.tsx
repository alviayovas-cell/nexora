"use client";

import React from "react";
import { ArrowUpRight, GraduationCap, Sparkles, Code, Presentation } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function LearningPlatformSection() {
  const { learningPlatform } = SITE_CONFIG;
  const highlightIcons = [Sparkles, GraduationCap, Code, Presentation];

  return (
    <section
      id="learning"
      className="relative bg-[#0A1020] py-20 lg:py-24 border-y border-[rgba(136,92,246,0.22)] overflow-hidden"
    >
      {/* Ambient Purple/Cyan Glow */}
      <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#885CF6]/14 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="cyber-glass neon-border-gradient rounded-3xl p-8 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <Badge variant="purple" className="font-mono uppercase tracking-widest text-[11px]">
                  Associated Learning Platform — {learningPlatform.name}
                </Badge>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white">
                  {learningPlatform.heading}
                </h2>
                <p className="text-base sm:text-lg text-[#A7B0C0] leading-relaxed max-w-2xl">
                  {learningPlatform.description}
                </p>
                <p className="text-xs text-[#6C778D]">
                  Operated as NEXORA&apos;s dedicated educational ecosystem at{" "}
                  <span className="text-[#A7B0C0]">next-genlearners.com</span>,
                  distinct from NEXORA&apos;s corporate software and IT services.
                </p>
                <div className="pt-2">
                  <a
                    href={learningPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="neon" size="lg">
                      <span>{learningPlatform.cta}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {learningPlatform.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length];
                  return (
                    <div
                      key={item}
                      className="rounded-xl bg-[#050510]/85 border border-[rgba(136,92,246,0.25)] p-5 space-y-3 hover:border-[#00E5FF]/45 transition-colors"
                    >
                      <div className="h-10 w-10 rounded-lg bg-[#885CF6]/15 border border-[#885CF6]/35 flex items-center justify-center text-[#A78BFA]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {item}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
