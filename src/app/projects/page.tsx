import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { LearningPlatformSection } from "@/components/sections/LearningPlatformSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "View NEXORA's software engineering showcases and associated platforms across Websites, Web Applications, Software Solutions, and AI Projects.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Portfolio & Showcases"
        title="Turning Ideas Into"
        highlight="Digital Reality."
        description="Explore NEXORA's solution blueprints, engineering showcases, and associated platforms across web, enterprise software, and AI."
      />

      <ProjectsSection />
      <LearningPlatformSection />

      <section className="bg-[#050510] py-16">
        <Reveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Have a software product in mind?
            </h2>
            <p className="text-sm sm:text-base text-[#A7B0C0]">
              Let&apos;s design and engineer your next website, application, or
              AI-powered platform together.
            </p>
            <Link href="/contact">
              <Button variant="primary" size="lg">
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
