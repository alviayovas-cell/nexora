"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroAssistantChat } from "@/components/sections/HeroAssistantChat";

export function HeroSection() {
  return (
    <section className="relative bg-[#fbfcff] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-12">
          {/* Left Column: Brand Pill, H1, Subtitle & Pill CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <span className="inline-flex items-center rounded-full bg-[#dfeafc] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#114189]">
              NEXORA — Software &amp; AI Engineering
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.025em] text-[#111729] leading-[1.1]">
              Engineering Tomorrow&apos;s{" "}
              <span className="brand-gradient-text">Digital World.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5c6475] max-w-xl leading-relaxed">
              We transform ideas into powerful digital experiences through
              innovative software development, intelligent technology solutions
              and future-ready engineering.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/services">
                <Button variant="primary" size="lg">
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  <span>Start a Project</span>
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Interactive NEXORA Assistant Chat */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <HeroAssistantChat />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
