import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Code2, ShieldCheck, Rocket } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { GlowCard } from "@/components/ui/glow-card";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NEXORA's core divisions: Software Development, IT Services, Events & Innovation, and AI & Emerging Technologies.",
};

export default function ServicesPage() {
  const workflowSteps = [
    {
      step: "01",
      title: "Discovery & Architecture",
      description:
        "Aligning business objectives, user workflows, and technical scope into a structured engineering blueprint.",
      icon: Compass,
    },
    {
      step: "02",
      title: "Iterative Engineering",
      description:
        "Building responsive interfaces, clean APIs, and modular software systems with transparent milestone reviews.",
      icon: Code2,
    },
    {
      step: "03",
      title: "Verification & Quality",
      description:
        "Testing cross-device responsiveness, accessibility, type safety, and performance prior to release.",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: "Deployment & Evolution",
      description:
        "Smooth rollout, system integration guidance, and ongoing technical support as requirements scale.",
      icon: Rocket,
    },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="Our Services"
        title="Software, IT & AI Services"
        highlight="Engineered for Growth."
        description="From custom software products and dependable IT consulting to technical innovation events and Generative AI solutions."
      />

      <ServicesSection showDetailed bgVariant="light" />

      {/* Delivery Process Section */}
      <section className="bg-[#eff3fa] py-16 sm:py-24 border-t border-[#dde3ed]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="How We Deliver"
              title="Structured Engineering"
              highlight="Execution."
              description="Every engagement follows a clear, collaborative path from initial architecture to production verification."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflowSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <GlowCard className="p-6 h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0062e3]">
                        PHASE {item.step}
                      </span>
                      <div className="h-9 w-9 rounded-xl bg-[#dfeafc] text-[#0062e3] flex items-center justify-center">
                        <item.icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#111729]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5c6475] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/contact">
              <Button variant="primary" size="lg">
                <span>Request a Service Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
