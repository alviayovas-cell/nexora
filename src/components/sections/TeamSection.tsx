"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM_DATA, type TeamMember } from "@/data/team";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const ROLE_STYLES: Record<TeamMember["accent"], string> = {
  cyan: "text-[#0062e3]",
  blue: "text-[#114189]",
  purple: "text-[#6c3be8]",
};

export function TeamSection({
  bgVariant = "light",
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
            eyebrow="Our Leadership"
            title="Leadership Driving"
            highlight="NEXORA."
            description="Guiding NEXORA's engineering vision, software innovation, and academic technology ecosystem."
          />
        </Reveal>

        {/* STRICT: Three cards in a single row on desktop (md:grid-cols-3) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TEAM_DATA.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="h-full"
              >
                <GlowCard className="group h-full">
                  <article className="flex flex-col h-full">
                    {/* Portrait Image Container */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#eff3fa] border-b border-[#dde3ed]">
                      <Image
                        src={member.photo}
                        alt={`${member.name} — ${member.designation}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Name & Designation */}
                    <div className="p-6 text-center space-y-1.5">
                      <h3 className="text-xl font-bold tracking-tight text-[#111729]">
                        {member.name}
                      </h3>
                      <p
                        className={cn(
                          "text-xs sm:text-sm font-semibold uppercase tracking-[0.08em]",
                          ROLE_STYLES[member.accent]
                        )}
                      >
                        {member.designation}
                      </p>
                    </div>
                  </article>
                </GlowCard>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
