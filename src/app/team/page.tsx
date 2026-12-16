import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { TeamSection } from "@/components/sections/TeamSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the leadership team of NEXORA: Anesh Kumar (Founder & CEO), Tharun E (Co-Founder & CTO), and Shrujana G (Chief Academic Officer).",
};

export default function TeamPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Leadership"
        title="The Leadership Behind"
        highlight="NEXORA."
        description="Focused on software innovation, scalable architecture, and bridging industry engineering with practical technology learning."
      />

      <TeamSection />
      <AboutSection />

      <section className="bg-[#050510] py-16">
        <Reveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Connect with the NEXORA team
            </h2>
            <p className="text-sm sm:text-base text-[#A7B0C0]">
              Reach out to discuss software development, IT services, technical
              workshops, or AI integration initiatives.
            </p>
            <Link href="/contact">
              <Button variant="primary" size="lg">
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
