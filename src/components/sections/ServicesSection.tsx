"use client";

import React from "react";
import Link from "next/link";
import {
  Code2,
  ServerCog,
  Sparkles,
  BrainCircuit,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { SERVICES_DATA, type ServiceItem } from "@/data/services";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Code2,
  ServerCog,
  Sparkles,
  BrainCircuit,
};

const ACCENT_STYLES: Record<
  ServiceItem["accent"],
  {
    badge: string;
    iconBox: string;
    dot: string;
    glow: string;
  }
> = {
  cyan: {
    badge: "text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10",
    iconBox: "text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10",
    dot: "bg-[#00E5FF]",
    glow: "group-hover:border-[#00E5FF]/50",
  },
  blue: {
    badge: "text-[#60A5FA] border-[#3882F6]/35 bg-[#3882F6]/12",
    iconBox: "text-[#3882F6] border-[#3882F6]/35 bg-[#3882F6]/12",
    dot: "bg-[#3882F6]",
    glow: "group-hover:border-[#3882F6]/55",
  },
  purple: {
    badge: "text-[#A78BFA] border-[#885CF6]/35 bg-[#885CF6]/12",
    iconBox: "text-[#885CF6] border-[#885CF6]/35 bg-[#885CF6]/12",
    dot: "bg-[#885CF6]",
    glow: "group-hover:border-[#885CF6]/55",
  },
};

export function ServicesSection({ showDetailed = false }: { showDetailed?: boolean }) {
  return (
    <section className="relative bg-[#050510] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Our Services"
            title="Technology Services That"
            highlight="Create Impact."
            description="Four dedicated engineering and advisory divisions built to take organizations from concept to resilient software."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {SERVICES_DATA.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const accent = ACCENT_STYLES[service.accent];

            return (
              <Reveal key={service.id} delay={index * 0.08}>
                <article
                  id={service.id}
                  className={cn(
                    "cyber-card group h-full rounded-2xl p-7 lg:p-8 flex flex-col justify-between relative overflow-hidden",
                    accent.glow
                  )}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase",
                          accent.badge
                        )}
                      >
                        {service.code}
                      </span>
                      <div
                        className={cn(
                          "h-12 w-12 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105",
                          accent.iconBox
                        )}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#A7B0C0] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/[0.08]">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#6C778D] mb-3">
                        Core Activities
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-center gap-2.5 text-sm text-[#E2E8F0]"
                          >
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full shrink-0",
                                accent.dot
                              )}
                            />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {showDetailed && (
                      <div className="pt-4 border-t border-white/[0.08]">
                        <p className="text-xs font-mono uppercase tracking-wider text-[#6C778D] mb-3">
                          Key Deliverables
                        </p>
                        <ul className="space-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#A7B0C0]"
                            >
                              <Check className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00E5FF] hover:text-white transition-colors"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
