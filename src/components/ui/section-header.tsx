import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  badgeVariant?: "cyan" | "blue" | "purple";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  badgeVariant = "cyan",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-4",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow && (
        <div className={cn(align === "center" && "flex justify-center")}>
          <Badge variant={badgeVariant} className="font-mono uppercase tracking-widest text-[11px]">
            {eyebrow}
          </Badge>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.15]">
        {title}{" "}
        {highlight && <span className="neon-gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[#A7B0C0] leading-relaxed">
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
    <section className="relative overflow-hidden bg-[#050510] pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-[rgba(0,229,255,0.14)]">
      <div className="cyber-grid-bg absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[36rem] rounded-full bg-[#3882F6]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-60 w-60 rounded-full bg-[#885CF6]/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <div className="flex justify-center">
          <Badge variant="cyan" className="font-mono uppercase tracking-widest text-[11px]">
            {eyebrow}
          </Badge>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]">
          {title}{" "}
          {highlight && <span className="neon-gradient-text">{highlight}</span>}
        </h1>
        <p className="text-base sm:text-lg text-[#A7B0C0] max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
