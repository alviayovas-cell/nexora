"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Eye, X, Layers } from "lucide-react";
import {
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { GlowCard } from "@/components/ui/glow-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProjectsSection({
  bgVariant = "light",
}: {
  bgVariant?: "light" | "tint";
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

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
            eyebrow="Our Projects"
            title="Turning Ideas Into"
            highlight="Digital Reality."
            description="Explore NEXORA's engineering showcases, solution blueprints, and associated digital platforms across web, software, and AI."
          />
        </Reveal>

        {/* Pill Filter Tabs */}
        <Reveal delay={0.06} className="mt-8 flex flex-wrap justify-center gap-2">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border",
                selectedCategory === category
                  ? "bg-[#0062e3] text-white border-[#0062e3] shadow-sm"
                  : "bg-white text-[#27324b] border-[#d2d9e4] hover:border-[#0062e3] hover:text-[#0062e3]"
              )}
            >
              {category}
            </button>
          ))}
        </Reveal>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22 }}
              >
                <GlowCard className="group h-full transition-transform duration-200 hover:-translate-y-1">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      {/* Project Screenshot */}
                      <div className="relative h-56 w-full overflow-hidden bg-[#090e1c] border-b border-[#dde3ed]">
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot preview`}
                          fill
                          sizes="(max-width: 768px) 100vw, 560px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="p-6 sm:p-7 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#eff3fa] px-3 py-1 text-xs font-semibold text-[#0062e3]">
                            {project.category}
                          </span>
                          <span className="text-xs font-medium text-[#5c6475]">
                            {project.statusLabel}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-[#111729] group-hover:text-[#0062e3] transition-colors">
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#5c6475] leading-relaxed">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-[#fbfcff] border border-[#dde3ed] px-2.5 py-0.5 font-mono text-[11px] text-[#27324b]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#dde3ed]/70 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0062e3] hover:text-[#6c3be8] transition-colors cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>

                      {project.externalUrl && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#27324b] hover:text-[#0062e3] transition-colors"
                        >
                          <span>Visit Platform</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </GlowCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090e1c]/65 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-[#dde3ed] bg-white overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full bg-[#090e1c] border-b border-[#dde3ed]">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} detailed preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project preview"
                  className="absolute top-3 right-3 rounded-full bg-white/95 border border-[#dde3ed] p-2 text-[#111729] hover:text-[#0062e3] shadow-sm cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#dfeafc] px-3 py-1 text-xs font-bold text-[#114189]">
                    {activeProject.category}
                  </span>
                  <span className="rounded-full bg-[#eff3fa] px-3 py-1 text-xs font-semibold text-[#5c6475]">
                    {activeProject.statusLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#111729]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#5c6475] leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="rounded-xl bg-[#eff3fa] border border-[#dde3ed] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#0062e3]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Engineering Overview</span>
                  </div>
                  <p className="text-sm text-[#27324b] leading-relaxed">
                    {activeProject.architectureSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#fbfcff] border border-[#dde3ed] px-3 py-1 font-mono text-xs text-[#27324b]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/contact?service=${encodeURIComponent(activeProject.category)}`}
                    className="flex-1"
                  >
                    <Button variant="primary" className="w-full">
                      <span>Build Similar Solution</span>
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  {activeProject.externalUrl && (
                    <a
                      href={activeProject.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="outline" className="w-full">
                        <span>Open Live Platform</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
