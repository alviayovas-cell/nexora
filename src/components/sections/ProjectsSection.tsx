"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Eye, X, Layers } from "lucide-react";
import {
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section className="relative bg-[#050510] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Our Projects"
            title="Turning Ideas Into"
            highlight="Digital Reality."
            description="Explore NEXORA's engineering showcases, solution blueprints, and associated digital platforms across web, software, and AI."
          />
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap justify-center gap-2.5">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border",
                selectedCategory === category
                  ? "bg-[#3882F6] text-white border-[#00E5FF]/50 shadow-[0_0_20px_-4px_rgba(56,130,246,0.55)]"
                  : "bg-[#10182A] text-[#A7B0C0] border-[rgba(0,229,255,0.18)] hover:text-[#00E5FF] hover:border-[#00E5FF]/40"
              )}
            >
              {category}
            </button>
          ))}
        </Reveal>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="cyber-card group rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Project Screenshot Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A1020] border-b border-[rgba(0,229,255,0.14)]">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      <Badge variant="cyan" className="backdrop-blur-md bg-[#050510]/80">
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#885CF6]">
                        {project.statusLabel}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#A7B0C0] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#0A1020] border border-[rgba(0,229,255,0.16)] px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveProject(project)}
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Project</span>
                  </Button>

                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00E5FF] hover:text-white transition-colors"
                    >
                      <span>Visit Platform</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Architecture Preview Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="cyber-glass neon-border-gradient w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full bg-[#0A1020] border-b border-[rgba(0,229,255,0.18)]">
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} detailed view`}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project preview"
                  className="absolute top-3 right-3 rounded-lg bg-[#050510]/85 border border-white/15 p-2 text-white hover:border-[#00E5FF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="cyan">{activeProject.category}</Badge>
                  <Badge variant="purple">{activeProject.statusLabel}</Badge>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#A7B0C0] leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="rounded-xl bg-[#050510]/85 border border-[rgba(0,229,255,0.16)] p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00E5FF]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Engineering Overview</span>
                  </div>
                  <p className="text-sm text-[#E2E8F0] leading-relaxed">
                    {activeProject.architectureSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#10182A] border border-[rgba(0,229,255,0.2)] px-2.5 py-1 font-mono text-xs text-white"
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
                      <ArrowUpRight className="w-4 h-4" />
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
