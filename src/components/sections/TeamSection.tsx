"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM_DATA, type TeamMember } from "@/data/team";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

const ACCENT_MAP: Record<
  TeamMember["accent"],
  {
    border: string;
    ring: string;
    text: string;
    glow: string;
    gradient: string;
  }
> = {
  cyan: {
    border: "border-[#00E5FF]/30 hover:border-[#00E5FF]/70",
    ring: "border-[#00E5FF]/45 bg-[#00E5FF]/10 text-[#00E5FF]",
    text: "text-[#00E5FF]",
    glow: "from-[#00E5FF]/20 via-transparent to-transparent",
    gradient: "from-[#00E5FF] to-[#3882F6]",
  },
  blue: {
    border: "border-[#3882F6]/35 hover:border-[#3882F6]/75",
    ring: "border-[#3882F6]/50 bg-[#3882F6]/12 text-[#60A5FA]",
    text: "text-[#60A5FA]",
    glow: "from-[#3882F6]/20 via-transparent to-transparent",
    gradient: "from-[#3882F6] to-[#00E5FF]",
  },
  purple: {
    border: "border-[#885CF6]/35 hover:border-[#885CF6]/75",
    ring: "border-[#885CF6]/50 bg-[#885CF6]/12 text-[#A78BFA]",
    text: "text-[#A78BFA]",
    glow: "from-[#885CF6]/20 via-transparent to-transparent",
    gradient: "from-[#885CF6] to-[#3882F6]",
  },
};

export function TeamSection() {
  return (
    <section className="relative bg-[#050510] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Our Leadership"
            title="Leadership Driving"
            highlight="NEXORA."
            description="Guiding NEXORA's engineering vision, software innovation, and academic technology ecosystem."
          />
        </Reveal>

        {/* STRICT: Three cards in a single row on desktop (lg:grid-cols-3) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TEAM_DATA.map((member, idx) => {
            const style = ACCENT_MAP[member.accent];
            return (
              <Reveal key={member.id} delay={idx * 0.1}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={cn(
                    "group relative rounded-2xl bg-[#10182A] border p-8 text-center overflow-hidden transition-all duration-300 shadow-lg hover:shadow-[0_18px_40px_-14px_rgba(0,229,255,0.22)]",
                    style.border
                  )}
                >
                  {/* Subtle top ambient radial */}
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b opacity-60 group-hover:opacity-100 transition-opacity",
                      style.glow
                    )}
                  />

                  {/* Top gradient hairline */}
                  <div
                    className={cn(
                      "absolute inset-x-8 top-0 h-0.5 rounded-full bg-gradient-to-r opacity-70",
                      style.gradient
                    )}
                  />

                  <div className="relative flex flex-col items-center space-y-5">
                    {/* Cyber Geometric Emblem Avatar (when no photo provided) */}
                    <div className="relative">
                      <div
                        className={cn(
                          "h-28 w-28 rounded-2xl border-2 flex items-center justify-center relative overflow-hidden transition-transform duration-300 group-hover:scale-105",
                          style.ring
                        )}
                      >
                        <div className="cyber-grid-bg absolute inset-0 opacity-60" />
                        {member.photo ? (
                          <Image
                            src={member.photo}
                            alt={`${member.name} — ${member.designation}`}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="relative font-display text-3xl font-bold tracking-wider">
                            {member.initials}
                          </span>
                        )}
                      </div>
                      <span
                        className={cn(
                          "absolute -bottom-1.5 -right-1.5 h-4 w-4 rounded-full border-2 border-[#10182A] bg-gradient-to-r",
                          style.gradient
                        )}
                      />
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <h3 className="font-display text-xl font-bold tracking-wide text-white">
                        {member.name}
                      </h3>
                      <p
                        className={cn(
                          "font-mono text-xs sm:text-sm font-medium uppercase tracking-wider",
                          style.text
                        )}
                      >
                        {member.designation}
                      </p>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
