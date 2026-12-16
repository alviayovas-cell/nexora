"use client";

import React, { useState } from "react";
import {
  Code2,
  Server,
  Database,
  Wrench,
  Sparkles,
} from "lucide-react";
import { TECHNOLOGIES_DATA } from "@/data/technologies";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
  ai: Sparkles,
};

export function TechStackSection({
  bgVariant = "light",
}: {
  bgVariant?: "light" | "tint";
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const visibleCategories =
    activeCategory === "all"
      ? TECHNOLOGIES_DATA
      : TECHNOLOGIES_DATA.filter((cat) => cat.id === activeCategory);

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
            eyebrow="Technology Stack"
            title="Powered by Modern"
            highlight="Technologies."
            description="Our engineering capabilities span modern frontend frameworks, reliable backend runtimes, structured databases, DevOps tooling, and applied AI."
          />
        </Reveal>

        {/* Pill Category Filter */}
        <Reveal delay={0.06} className="mt-8 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border",
              activeCategory === "all"
                ? "bg-[#0062e3] text-white border-[#0062e3] shadow-sm"
                : "bg-white text-[#27324b] border-[#d2d9e4] hover:border-[#0062e3] hover:text-[#0062e3]"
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
                "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border",
                activeCategory === cat.id
                  ? "bg-[#0062e3] text-white border-[#0062e3] shadow-sm"
                  : "bg-white text-[#27324b] border-[#d2d9e4] hover:border-[#0062e3] hover:text-[#0062e3]"
              )}
            >
              {cat.category}
            </button>
          ))}
        </Reveal>

        {/* Categories */}
        <div className="mt-10 space-y-6">
          {visibleCategories.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] ?? Code2;
            const isViolet = category.accent === "purple";

            return (
              <Reveal key={category.id}>
                <GlowCard className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#dde3ed] pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
                          isViolet
                            ? "bg-[#6c3be8]/10 text-[#6c3be8]"
                            : "bg-[#dfeafc] text-[#0062e3]"
                        )}
                      >
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#111729]">
                          {category.category}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#5c6475]">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#5c6475] uppercase tracking-wider">
                      {category.items.length} Capabilities
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.items.map((tech) => (
                      <div
                        key={tech.name}
                        className="rounded-xl bg-[#fbfcff] border border-[#dde3ed] hover:border-[#0062e3]/45 p-4 flex items-center gap-3.5 transition-all duration-200 hover:-translate-y-0.5"
                      >
                        <div
                          className={cn(
                            "h-11 min-w-12 px-2.5 rounded-xl flex items-center justify-center font-mono text-[11px] font-bold shrink-0",
                            isViolet
                              ? "bg-[#6c3be8]/10 text-[#6c3be8]"
                              : "bg-[#dfeafc] text-[#114189]"
                          )}
                        >
                          {tech.shortCode}
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-[#111729]">
                            {tech.name}
                          </h4>
                          <p className="text-xs text-[#5c6475] truncate">
                            {tech.role}
                          </p>
                        </div>
                      </div>
                    ))}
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
