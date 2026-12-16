"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Terminal, Layers, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#050510] pt-24 pb-16 lg:pt-28 lg:pb-20">
      {/* Cyber Grid & Ambient Radial Glows */}
      <div className="cyber-grid-bg absolute inset-0 opacity-80" />
      <div className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#00E5FF]/12 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-[520px] w-[520px] rounded-full bg-[#885CF6]/16 blur-[140px] animate-pulse-glow" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[340px] w-[420px] rounded-full bg-[#3882F6]/12 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Brand Messaging & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Badge variant="cyan" className="font-mono uppercase tracking-widest text-[11px] px-3 py-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NEXORA — Software &amp; AI Engineering</span>
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold tracking-tight text-white leading-[1.08]"
            >
              Engineering Tomorrow&apos;s{" "}
              <span className="neon-gradient-text">Digital World.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg lg:text-xl text-[#A7B0C0] max-w-2xl leading-relaxed"
            >
              We transform ideas into powerful digital experiences through
              innovative software development, intelligent technology solutions
              and future-ready engineering.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1"
            >
              <Link href="/services">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <span>Start a Project</span>
                </Button>
              </Link>
            </motion.div>

            {/* Capability Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl"
            >
              {[
                {
                  icon: Terminal,
                  label: "Custom Software",
                  sub: "Websites, Apps & LMS",
                },
                {
                  icon: Layers,
                  label: "IT Solutions",
                  sub: "Consulting & Integration",
                },
                {
                  icon: Cpu,
                  label: "AI Engineering",
                  sub: "GenAI & Automation",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="cyber-glass rounded-xl px-4 py-3 flex items-center gap-3"
                >
                  <div className="h-9 w-9 rounded-lg bg-[#00E5FF]/10 border border-[#00E5FF]/25 flex items-center justify-center text-[#00E5FF] shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-[#A7B0C0] truncate">
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Futuristic 3D Geometric & Neural Core Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[490px] aspect-square flex items-center justify-center">
              {/* Outer Rotating Orbital Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-dashed border-[#00E5FF]/25"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="absolute inset-12 rounded-full border border-[#885CF6]/25"
              />

              {/* Central Glass Architecture SVG */}
              <div className="relative w-full h-full flex items-center justify-center animate-float-subtle">
                <svg
                  viewBox="0 0 460 460"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full drop-shadow-[0_0_40px_rgba(0,229,255,0.18)]"
                  aria-label="NEXORA futuristic 3D technology architecture illustration"
                >
                  <defs>
                    <linearGradient id="hero-neon" x1="60" y1="60" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#00E5FF" />
                      <stop offset="50%" stopColor="#3882F6" />
                      <stop offset="100%" stopColor="#885CF6" />
                    </linearGradient>
                    <linearGradient id="hero-plane" x1="120" y1="100" x2="340" y2="360" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#10182A" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#0A1020" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>

                  {/* Digital Network Connection Lines */}
                  <path
                    d="M84 140 L170 184 M376 140 L290 184 M84 320 L170 276 M376 320 L290 276 M230 58 V124 M230 336 V402"
                    stroke="url(#hero-neon)"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Isometric 3D Outer Cube / Octagon Shell */}
                  <polygon
                    points="230,88 352,158 352,302 230,372 108,302 108,158"
                    fill="url(#hero-plane)"
                    stroke="url(#hero-neon)"
                    strokeWidth="2"
                  />

                  {/* Isometric Cube Facets */}
                  <path
                    d="M230 88 L230 230 M230 230 L352 158 M230 230 L108 158 M230 230 L230 372"
                    stroke="#00E5FF"
                    strokeOpacity="0.28"
                    strokeWidth="1.5"
                  />

                  {/* Inner Floating Diamond Core */}
                  <polygon
                    points="230,136 306,180 306,280 230,324 154,280 154,180"
                    fill="#050510"
                    fillOpacity="0.9"
                    stroke="#885CF6"
                    strokeOpacity="0.7"
                    strokeWidth="1.75"
                  />

                  {/* Core Neural Hex */}
                  <polygon
                    points="230,176 276,203 276,257 230,284 184,257 184,203"
                    fill="#3882F6"
                    fillOpacity="0.14"
                    stroke="#00E5FF"
                    strokeWidth="2"
                  />

                  {/* Pulsing Center Node */}
                  <circle cx="230" cy="230" r="24" fill="#00E5FF" fillOpacity="0.16" stroke="#00E5FF" strokeWidth="1.5" />
                  <circle cx="230" cy="230" r="9" fill="#00E5FF" />

                  {/* Network Vertex Nodes */}
                  <circle cx="230" cy="88" r="6" fill="#00E5FF" />
                  <circle cx="352" cy="158" r="6" fill="#3882F6" />
                  <circle cx="352" cy="302" r="6" fill="#885CF6" />
                  <circle cx="230" cy="372" r="6" fill="#00E5FF" />
                  <circle cx="108" cy="302" r="6" fill="#3882F6" />
                  <circle cx="108" cy="158" r="6" fill="#885CF6" />

                  {/* Satellite Terminal Nodes */}
                  <circle cx="84" cy="140" r="4.5" fill="#00E5FF" />
                  <circle cx="376" cy="140" r="4.5" fill="#885CF6" />
                  <circle cx="84" cy="320" r="4.5" fill="#3882F6" />
                  <circle cx="376" cy="320" r="4.5" fill="#00E5FF" />
                  <circle cx="230" cy="58" r="4.5" fill="#00E5FF" />
                  <circle cx="230" cy="402" r="4.5" fill="#885CF6" />
                </svg>
              </div>

              {/* Floating Cyber Glass Status Badges */}
              <div className="cyber-glass absolute top-6 right-0 sm:right-2 rounded-xl px-3.5 py-2.5 shadow-lg">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#00E5FF]">
                  Architecture
                </p>
                <p className="text-xs font-semibold text-white">
                  Full-Stack &amp; AI Core
                </p>
              </div>

              <div className="cyber-glass absolute bottom-8 left-0 sm:left-2 rounded-xl px-3.5 py-2.5 shadow-lg border-[rgba(136,92,246,0.35)]">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A78BFA]">
                  Engineering
                </p>
                <p className="text-xs font-semibold text-white">
                  Scalable Digital Systems
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
