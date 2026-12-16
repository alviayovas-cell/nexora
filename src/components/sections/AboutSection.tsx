"use client";

import React from "react";
import Image from "next/image";
import { Compass, Eye, HeartHandshake } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

export function AboutSection({
  bgVariant = "tint",
}: {
  bgVariant?: "light" | "tint";
}) {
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Technology Innovation Photography */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#dde3ed] shadow-[0_18px_40px_-20px_rgba(28,43,94,0.3)] bg-white">
              <Image
                src="/images/about-future-tech.jpg"
                alt="NEXORA engineering team building future-ready digital technology"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* Right: About, Mission & Vision */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <SectionHeader
                eyebrow="Our Identity"
                title="Building the Future"
                highlight="Through Technology."
                description={ABOUT_CONTENT.description}
                align="left"
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Reveal delay={0.06}>
                <GlowCard className="p-6 h-full">
                  <div className="space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#dfeafc] text-[#0062e3]">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0062e3]">
                      Our Mission
                    </h3>
                    <p className="text-sm text-[#5c6475] leading-relaxed">
                      {ABOUT_CONTENT.mission}
                    </p>
                  </div>
                </GlowCard>
              </Reveal>

              <Reveal delay={0.12}>
                <GlowCard className="p-6 h-full">
                  <div className="space-y-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#6c3be8]/10 text-[#6c3be8]">
                      <Eye className="w-5 h-5" />
                    </div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#6c3be8]">
                      Our Vision
                    </h3>
                    <p className="text-sm text-[#5c6475] leading-relaxed">
                      {ABOUT_CONTENT.vision}
                    </p>
                  </div>
                </GlowCard>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Our Values Row */}
        <Reveal delay={0.14} className="mt-10">
          <div className="rounded-2xl border border-[#dde3ed] bg-white p-6 sm:p-8 shadow-[0_18px_40px_-20px_rgba(28,43,94,0.2)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#dfeafc] text-[#0062e3]">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold uppercase tracking-[0.1em] text-[#111729]">
                Our Values
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ABOUT_CONTENT.values.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-xl bg-[#fbfcff] border border-[#dde3ed] p-4 space-y-2 hover:border-[#0062e3]/45 transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-[#0062e3]">
                    0{idx + 1}
                  </span>
                  <h4 className="text-sm font-bold text-[#111729]">
                    {val.title}
                  </h4>
                  <p className="text-xs text-[#5c6475] leading-relaxed">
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
