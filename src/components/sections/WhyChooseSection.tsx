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
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Target,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  Headset,
};

export function WhyChooseSection({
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
        <Reveal>
          <SectionHeader
            eyebrow="Why Choose NEXORA"
            title="Why Businesses Choose"
            highlight="NEXORA."
            description="Built on disciplined software engineering, transparent collaboration, and future-ready technology architecture."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <GlowCard className="p-6 sm:p-7 h-full">
                  <div className="space-y-4">
                    <div className="h-11 w-11 rounded-xl bg-[#dfeafc] text-[#0062e3] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#111729]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5c6475] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
