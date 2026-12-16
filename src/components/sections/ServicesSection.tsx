"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Code2,
  ServerCog,
  Sparkles,
  BrainCircuit,
  ArrowRight,
  Check,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ICON_MAP = {
  Code2,
  ServerCog,
  Sparkles,
  BrainCircuit,
};

export function ServicesSection({
  showDetailed = false,
  bgVariant = "light",
}: {
  showDetailed?: boolean;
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
            eyebrow="Our Services"
            title="Technology Services That"
            highlight="Create Impact."
            description="Four dedicated engineering and advisory divisions built to take organizations from concept to resilient software."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((service, index) => {
            const Icon = ICON_MAP[service.icon];
            const isViolet = service.accent === "violet";

            return (
              <Reveal key={service.id} delay={index * 0.06}>
                <GlowCard
                  id={service.id}
                  className="group h-full transition-transform duration-200 hover:-translate-y-1"
                >
                  <article className="flex flex-col justify-between h-full">
                    <div>
                      {/* Image Header */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#eff3fa] border-b border-[#dde3ed]">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 560px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3.5 left-3.5">
                          <span className="inline-flex items-center rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#111729] shadow-sm">
                            {service.code}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 space-y-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
                              isViolet
                                ? "bg-[#6c3be8]/10 text-[#6c3be8]"
                                : "bg-[#dfeafc] text-[#0062e3]"
                            )}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-xl font-bold text-[#111729] tracking-tight">
                            {service.title}
                          </h3>
                        </div>

                        <p className="text-sm text-[#5c6475] leading-relaxed">
                          {service.description}
                        </p>

                        <div className="pt-3 border-t border-[#dde3ed]">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5c6475] mb-2.5">
                            Core Activities
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {service.activities.map((activity) => (
                              <li
                                key={activity}
                                className="flex items-center gap-2 text-sm text-[#27324b]"
                              >
                                <span
                                  className={cn(
                                    "h-1.5 w-1.5 rounded-full shrink-0",
                                    isViolet ? "bg-[#6c3be8]" : "bg-[#0062e3]"
                                  )}
                                />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {showDetailed && (
                          <div className="pt-3 border-t border-[#dde3ed]">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5c6475] mb-2.5">
                              Key Deliverables
                            </p>
                            <ul className="space-y-1.5">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-sm text-[#5c6475]"
                                >
                                  <Check className="w-4 h-4 text-[#0062e3] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#dde3ed]/70">
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062e3] hover:text-[#6c3be8] transition-colors"
                      >
                        <span>Discuss {service.title}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>

        {/* Dark Navy Callout Banner (matching Zanvix bottom dark CTA card) */}
        <Reveal delay={0.18} className="mt-8">
          <div className="rounded-2xl bg-[#111729] p-6 sm:p-8 text-white shadow-[0_18px_40px_-20px_rgba(17,23,41,0.5)] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#60a5fa]">
                Custom Engineering Scope
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Need a dedicated software architecture or AI integration plan?
              </h3>
              <p className="text-sm text-[#d4dae4]">
                Tell us about your operational requirements and we&apos;ll help
                shape a practical roadmap.
              </p>
            </div>
            <Link href="/contact" className="shrink-0">
              <Button variant="gradient" size="lg">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
