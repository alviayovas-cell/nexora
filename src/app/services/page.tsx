import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Code2, ShieldCheck, Rocket } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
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

      <ServicesSection showDetailed />

      {/* Engagement & Delivery Process */}
      <section className="bg-[#0A1020] py-20 lg:py-24 border-t border-[rgba(0,229,255,0.12)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="How We Deliver"
              title="Structured Engineering"
              highlight="Execution."
              badgeVariant="blue"
              description="Every engagement follows a clear, collaborative path from initial architecture to production verification."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.08}>
                <div className="cyber-card rounded-2xl p-6 h-full space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#00E5FF]">
                      PHASE {item.step}
                    </span>
                    <div className="h-9 w-9 rounded-lg bg-[#050510] border border-[rgba(0,229,255,0.22)] flex items-center justify-center text-[#00E5FF]">
                      <item.icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A7B0C0] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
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
