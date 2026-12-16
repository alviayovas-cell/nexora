"use client";

import React, { useState } from "react";
import { TECHNOLOGIES_DATA } from "@/data/technologies";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleCategories =
    activeCategory === "all"
      ? TECHNOLOGIES_DATA
      : TECHNOLOGIES_DATA.filter((cat) => cat.id === activeCategory);

  return (
    <section className="relative bg-[#050510] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Technology Stack"
            title="Powered by Modern"
            highlight="Technologies."
            description="Our engineering capabilities span modern frontend frameworks, reliable backend runtimes, structured databases, DevOps tooling, and applied AI."
          />
        </Reveal>

        {/* Interactive Category Filter */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border",
              activeCategory === "all"
                ? "bg-[#3882F6] text-white border-[#00E5FF]/50 shadow-[0_0_20px_-4px_rgba(56,130,246,0.6)]"
                : "bg-[#10182A] text-[#A7B0C0] border-[rgba(0,229,255,0.18)] hover:text-[#00E5FF] hover:border-[#00E5FF]/40"
            )}
          >
            All Categories
          </button>
          {TECHNOLOGIES_DATA.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border",
                activeCategory === cat.id
                  ? "bg-[#3882F6] text-white border-[#00E5FF]/50 shadow-[0_0_20px_-4px_rgba(56,130,246,0.6)]"
                  : "bg-[#10182A] text-[#A7B0C0] border-[rgba(0,229,255,0.18)] hover:text-[#00E5FF] hover:border-[#00E5FF]/40"
              )}
            >
              {cat.category}
            </button>
          ))}
        </Reveal>

        {/* Technology Categories Grid */}
        <div className="mt-12 space-y-8">
          {visibleCategories.map((category) => (
            <Reveal key={category.id}>
              <div className="cyber-glass rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white flex items-center gap-2.5">
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          category.accent === "cyan"
                            ? "bg-[#00E5FF] shadow-[0_0_10px_#00E5FF]"
                            : category.accent === "blue"
                            ? "bg-[#3882F6] shadow-[0_0_10px_#3882F6]"
                            : "bg-[#885CF6] shadow-[0_0_10px_#885CF6]"
                        )}
                      />
                      <span>{category.category}</span>
                    </h3>
                    <p className="text-sm text-[#A7B0C0] mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#6C778D] uppercase tracking-wider">
                    {category.items.length} Capabilities
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-xl bg-[#0A1020]/90 border border-[rgba(0,229,255,0.16)] hover:border-[#00E5FF]/45 p-4 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div
                        className={cn(
                          "h-11 min-w-12 px-2 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold shrink-0 border",
                          category.accent === "cyan"
                            ? "bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30"
                            : category.accent === "blue"
                            ? "bg-[#3882F6]/12 text-[#60A5FA] border-[#3882F6]/35"
                            : "bg-[#885CF6]/12 text-[#A78BFA] border-[#885CF6]/35"
                        )}
                      >
                        {tech.shortCode}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-sm font-semibold text-white">
                          {tech.name}
                        </h4>
                        <p className="text-xs text-[#A7B0C0] truncate">
                          {tech.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
