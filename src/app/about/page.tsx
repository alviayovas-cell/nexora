import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Cpu } from "lucide-react";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { LearningPlatformSection } from "@/components/sections/LearningPlatformSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About NEXORA",
  description:
    "Learn about NEXORA — our mission, vision, engineering values, and how we build reliable, scalable software and AI solutions.",
};

export default function AboutPage() {
  const pillars = [
    {
      icon: Layers,
      title: "Product-Grade Architecture",
      description:
        "We structure every web platform, custom software system, and LMS around modular boundaries so teams can iterate confidently.",
    },
    {
      icon: Cpu,
      title: "Applied AI & Automation",
      description:
        "From generative AI assistants to automated operational workflows, we focus on practical AI integrations that improve real productivity.",
    },
    {
      icon: ShieldCheck,
      title: "Long-Term Partnership",
      description:
        "Beyond initial delivery, NEXORA supports organizations through IT consulting, system integration, and technical stewardship.",
    },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow="About NEXORA"
        title="Engineering Digital Systems"
        highlight="Built to Endure."
        description="NEXORA is a software development and IT solutions company transforming ideas into practical, scalable, and intelligent digital products."
      />

      {/* Engineering Philosophy Section */}
      <section className="bg-[#050510] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <div className="cyber-card rounded-2xl p-7 h-full space-y-4">
                  <div className="h-11 w-11 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF]">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-white">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-[#A7B0C0] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AboutSection />
      <WhyChooseSection />
      <LearningPlatformSection />

      {/* CTA Strip */}
      <section className="bg-[#050510] py-16 border-t border-[rgba(0,229,255,0.12)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Ready to collaborate with{" "}
            <span className="neon-gradient-text">NEXORA</span>?
          </h2>
          <p className="text-sm sm:text-base text-[#A7B0C0]">
            Explore our engineering services or start a conversation about your
            upcoming software initiative.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/services">
              <Button variant="outline" size="lg">
                <span>Explore Services</span>
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="primary" size="lg">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
