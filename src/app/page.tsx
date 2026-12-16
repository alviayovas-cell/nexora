import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CompanyIntroSection } from "@/components/sections/CompanyIntroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <ServicesSection bgVariant="light" />
      <SolutionsSection expandable bgVariant="tint" />
      <TechStackSection bgVariant="light" />
      <AboutSection bgVariant="tint" />
      <TeamSection bgVariant="light" />
      <ProjectsSection bgVariant="tint" />
      <WhyChooseSection bgVariant="light" />
      <ContactSection bgVariant="tint" />
    </>
  );
}
