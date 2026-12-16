"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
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
}: {
  expandable?: boolean;
}) {
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedSolution) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedSolution(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSolution]);

  return (
    <section className="relative bg-[#0A1020] py-20 lg:py-28 border-y border-[rgba(0,229,255,0.12)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Our Solutions"
            title="Digital Solutions Built for"
            highlight="What's Next."
            badgeVariant="purple"
            description="Purpose-engineered software platforms tailored for modern businesses, digital operations, and intelligent automation."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS_DATA.map((solution, idx) => {
            const Icon = SOLUTION_ICONS[solution.icon];
            const accentColor =
              solution.accent === "cyan"
                ? "text-[#00E5FF] border-[#00E5FF]/30 bg-[#00E5FF]/10"
                : solution.accent === "blue"
                ? "text-[#3882F6] border-[#3882F6]/35 bg-[#3882F6]/12"
                : "text-[#885CF6] border-[#885CF6]/35 bg-[#885CF6]/12";

            return (
              <Reveal key={solution.id} delay={idx * 0.06}>
                <div
                  id={solution.id}
                  className="cyber-card group h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
                >
                  <div className="space-y-4">
                    <div
                      className={cn(
                        "h-12 w-12 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110",
                        accentColor
                      )}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#00E5FF] transition-colors">
                      {solution.title}
                    </h3>

                    <p className="text-sm text-[#A7B0C0] leading-relaxed">
                      {solution.shortDescription}
                    </p>

                    {!expandable && (
                      <ul className="pt-2 space-y-2 border-t border-white/[0.06]">
                        {solution.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-center gap-2 text-xs text-[#E2E8F0]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06]">
                    {expandable ? (
                      <button
                        type="button"
                        onClick={() => setSelectedSolution(solution)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E5FF] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Explore More</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    ) : (
                      <Link
                        href={`/contact?service=${encodeURIComponent(solution.title)}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#00E5FF] hover:text-white transition-colors"
                      >
                        <span>Request This Solution</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    )}
                  </div>
                </div>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedSolution.title}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="cyber-glass neon-border-gradient w-full max-w-lg rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#00E5FF] mb-1">
                    NEXORA Solution Blueprint
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedSolution.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSolution(null)}
                  aria-label="Close solution details"
                  className="rounded-lg border border-white/10 p-2 text-[#A7B0C0] hover:text-white hover:border-[#00E5FF]/40 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-[#A7B0C0] leading-relaxed">
                {selectedSolution.fullDescription}
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-wider text-[#6C778D]">
                  Included Engineering Capabilities
                </p>
                <ul className="space-y-2">
                  {selectedSolution.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 text-sm text-white"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
