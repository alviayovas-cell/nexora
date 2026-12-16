import type { Metadata } from "next";
import { PageHero } from "@/components/ui/section-header";
import { PageShell } from "@/components/ui/motion";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "View NEXORA's software engineering showcases and digital platforms across Websites, Web Applications, Software Solutions, and AI Projects.",
};

export default function ProjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Portfolio & Showcases"
        title="Turning Ideas Into"
        highlight="Digital Reality."
        description="Explore NEXORA's solution blueprints and engineering showcases across web, enterprise software, and AI."
      />

      <ProjectsSection bgVariant="light" />

      <CtaBannerSection
        bgVariant="tint"
        title="Have a software product"
        highlight="in mind?"
        description="Let's design and engineer your next website, application, or AI-powered platform together."
        primaryLabel="Start Your Project"
      />
    </PageShell>
  );
}
