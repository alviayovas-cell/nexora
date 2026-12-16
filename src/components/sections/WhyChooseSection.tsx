"use client";

import React from "react";
import {
  Target,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  Headset,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/site";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";

const ICON_MAP = {
  Target,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  Headset,
};

export function WhyChooseSection() {
  return (
    <section className="relative bg-[#0A1020] py-20 lg:py-28 border-y border-[rgba(0,229,255,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Why Choose NEXORA"
            title="Why Businesses Choose"
            highlight="NEXORA."
            description="Built on disciplined software engineering, transparent collaboration, and future-ready technology architecture."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="cyber-card rounded-2xl p-6 sm:p-7 h-full space-y-4 group">
                  <div className="h-11 w-11 rounded-xl bg-[#050510] border border-[rgba(0,229,255,0.28)] flex items-center justify-center text-[#00E5FF] group-hover:border-[#00E5FF] group-hover:shadow-[0_0_16px_-4px_rgba(0,229,255,0.5)] transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A7B0C0] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
