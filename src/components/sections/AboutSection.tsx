"use client";

import React from "react";
import Image from "next/image";
import { Compass, Eye, HeartHandshake } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";

export function AboutSection() {
  return (
    <section className="relative bg-[#0A1020] py-20 lg:py-28 border-y border-[rgba(0,229,255,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Visual Illustration */}
          <Reveal className="lg:col-span-5">
            <div className="cyber-glass neon-border-gradient rounded-2xl p-4 sm:p-6 relative overflow-hidden">
              <Image
                src="/images/nexora-about-visual.svg"
                alt="NEXORA technology engineering visual"
                width={640}
                height={480}
                className="w-full h-auto rounded-xl"
              />
            </div>
          </Reveal>

          {/* Right: About, Mission & Vision */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal>
              <SectionHeader
                eyebrow="About NEXORA"
                title="Building the Future"
                highlight="Through Technology."
                description={ABOUT_CONTENT.description}
                align="left"
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Reveal delay={0.08}>
                <div className="cyber-card rounded-2xl p-6 h-full space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/30 text-[#00E5FF]">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#00E5FF]">
                    Our Mission
                  </h3>
                  <p className="text-sm text-[#A7B0C0] leading-relaxed">
                    {ABOUT_CONTENT.mission}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="cyber-card rounded-2xl p-6 h-full space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#885CF6]/12 border border-[#885CF6]/35 text-[#A78BFA]">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#A78BFA]">
                    Our Vision
                  </h3>
                  <p className="text-sm text-[#A7B0C0] leading-relaxed">
                    {ABOUT_CONTENT.vision}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Our Values Row */}
        <Reveal delay={0.16} className="mt-14">
          <div className="cyber-glass rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#3882F6]/15 border border-[#3882F6]/35 text-[#60A5FA]">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white">
                Our Values
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ABOUT_CONTENT.values.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-xl bg-[#050510]/80 border border-[rgba(0,229,255,0.16)] p-4 space-y-2 hover:border-[#00E5FF]/40 transition-colors"
                >
                  <span className="font-mono text-[11px] text-[#00E5FF]">
                    0{idx + 1}
                  </span>
                  <h4 className="font-display text-base font-semibold text-white">
                    {val.title}
                  </h4>
                  <p className="text-xs text-[#A7B0C0] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
