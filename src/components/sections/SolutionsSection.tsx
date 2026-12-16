"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Globe,
  AppWindow,
  GraduationCap,
  Building2,
  Bot,
  Workflow,
  ArrowRight,
  X,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SOLUTIONS_DATA, type SolutionItem } from "@/data/solutions";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SOLUTION_ICONS = {
  Globe,
  AppWindow,
  GraduationCap,
  Building2,
  Bot,
  Workflow,
};

export function SolutionsSection({
  expandable = true,
  bgVariant = "tint",
}: {
  expandable?: boolean;
  bgVariant?: "light" | "tint";
}) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(
    null
  );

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
            eyebrow="Our Solutions"
            title="Digital Solutions Built for"
            highlight="What's Next."
            description="Purpose-engineered software platforms tailored for modern businesses, digital operations, and intelligent automation."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS_DATA.map((solution, idx) => {
            const Icon = SOLUTION_ICONS[solution.icon];
            return (
              <Reveal key={solution.id} delay={idx * 0.05}>
                <GlowCard
                  id={solution.id}
                  className="group h-full transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#eff3fa] border-b border-[#dde3ed]">
                        <Image
                          src={solution.image}
                          alt={solution.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 360px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-lg bg-[#dfeafc] text-[#0062e3] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h3 className="text-lg font-bold text-[#111729] group-hover:text-[#0062e3] transition-colors">
                            {solution.title}
                          </h3>
                        </div>

                        <p className="text-sm text-[#5c6475] leading-relaxed">
                          {solution.shortDescription}
                        </p>

                        {!expandable && (
                          <ul className="pt-3 space-y-2 border-t border-[#dde3ed]">
                            {solution.capabilities.map((cap) => (
                              <li
                                key={cap}
                                className="flex items-center gap-2 text-xs text-[#27324b]"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#0062e3] shrink-0" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-[#dde3ed]/70">
                      {expandable ? (
                        <button
                          type="button"
                          onClick={() => setSelectedSolution(solution)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062e3] hover:text-[#6c3be8] transition-colors cursor-pointer"
                        >
                          <span>Explore More</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                      ) : (
                        <Link
                          href={`/contact?service=${encodeURIComponent(solution.title)}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062e3] hover:text-[#6c3be8] transition-colors"
                        >
                          <span>Request This Solution</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </div>
                </GlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Solution Detail Modal */}
      <AnimatePresence>
        {selectedSolution && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSolution(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090e1c]/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-[#dde3ed] bg-white overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full bg-[#eff3fa] border-b border-[#dde3ed]">
                <Image
                  src={selectedSolution.image}
                  alt={selectedSolution.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 512px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedSolution(null)}
                  aria-label="Close solution details"
                  className="absolute top-3 right-3 rounded-full bg-white/95 border border-[#dde3ed] p-2 text-[#111729] hover:text-[#0062e3] shadow-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0062e3] mb-1">
                    NEXORA Solution Blueprint
                  </p>
                  <h3 className="text-2xl font-bold text-[#111729]">
                    {selectedSolution.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#5c6475] leading-relaxed">
                  {selectedSolution.fullDescription}
                </p>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5c6475]">
                    Included Engineering Capabilities
                  </p>
                  <ul className="space-y-2">
                    {selectedSolution.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2.5 text-sm text-[#111729]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0062e3] shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(selectedSolution.title)}`}
                    className="flex-1"
                  >
                    <Button variant="primary" className="w-full">
                      <span>Start a Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/solutions" className="flex-1">
                    <Button variant="outline" className="w-full">
                      <span>View All Solutions</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
