import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/section-header";
import { PageShell, Reveal } from "@/components/ui/motion";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Discover NEXORA digital solutions: Business Websites, Web Applications, Learning Management Systems, Custom Enterprise Software, AI-Powered Applications, and Business Automation Systems.",
};

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Digital Solutions"
        title="Software Solutions Built for"
        highlight="Modern Operations."
        description="Explore modular platforms and tailored digital products built to streamline workflows, elevate brand presence, and integrate practical AI."
      />

      <SolutionsSection expandable={false} />
      <WhyChooseSection />

      <section className="bg-[#050510] py-16">
        <Reveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Need a tailored software solution?
            </h2>
            <p className="text-sm sm:text-base text-[#A7B0C0]">
              Share your operational goals and our engineering team will help
              map out the right architecture.
            </p>
            <Link href="/contact">
              <Button variant="primary" size="lg">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
