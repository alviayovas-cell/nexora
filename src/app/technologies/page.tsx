import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Zap, Layers } from "lucide-react";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { GlowCard } from "@/components/ui/glow-card";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Explore the modern technology stack supported by NEXORA across Frontend, Backend, Database, Tools, and AI capabilities.",
};

export default function TechnologiesPage() {
  const principles = [
    {
      icon: Zap,
      title: "Performance-First Web Delivery",
      description:
        "Utilizing Next.js App Router, React server/client boundaries, and optimized assets for fast, responsive interfaces.",
    },
    {
      icon: Layers,
      title: "Composable Full-Stack Layers",
      description:
        "Pairing TypeScript frontends with Node.js, Express.js, or Python services backed by PostgreSQL, MongoDB, or Supabase.",
    },
    {
      icon: Shield,
      title: "Modern Tooling & Applied AI",
      description:
        "Standardizing on Git, GitHub, Figma, and Docker alongside Generative AI APIs and structured automation workflows.",
    },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="Technology Stack"
        title="Modern Engineering"
        highlight="Capabilities."
        description="NEXORA builds on proven, maintainable frameworks and emerging AI tools to deliver dependable digital systems."
      />

      <TechStackSection bgVariant="light" />

      <section className="bg-[#eff3fa] py-16 sm:py-24 border-t border-[#dde3ed]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <GlowCard className="p-7 h-full">
                  <div className="space-y-4">
                    <div className="h-11 w-11 rounded-xl bg-[#dfeafc] text-[#0062e3] flex items-center justify-center">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold text-[#111729]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#5c6475] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/projects">
              <Button variant="primary" size="lg">
                <span>See These Technologies in Action</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
