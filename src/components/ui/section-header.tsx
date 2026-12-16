import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#0062e3]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#111729] leading-[1.15]">
        {title}{" "}
        {highlight && <span className="brand-gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[#5c6475] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#eff3fa] py-14 sm:py-20 border-b border-[#dde3ed]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-flex items-center rounded-full bg-[#dfeafc] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#114189]">
          {eyebrow}
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#111729] max-w-3xl mx-auto leading-[1.1]">
          {title}{" "}
          {highlight && <span className="brand-gradient-text">{highlight}</span>}
        </h1>
        <p className="text-base sm:text-lg text-[#5c6475] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
