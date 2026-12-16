"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#050510]/90 backdrop-blur-xl border-b border-[rgba(0,229,255,0.18)] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]"
          : "bg-[#050510]/55 backdrop-blur-md border-b border-white/[0.04]"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          {/* LEFT: NEXORA Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label="NEXORA Home"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-[rgba(0,229,255,0.22)] bg-black/80 p-0.5 shadow-[0_0_16px_-4px_rgba(0,229,255,0.35)] transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo/nexora-logo.jpg"
                alt="NEXORA Logo"
                width={48}
                height={48}
                preload
                className="h-full w-full object-contain mix-blend-lighten"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-[0.18em] text-white group-hover:text-[#00E5FF] transition-colors">
                NEXORA
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A7B0C0]">
                Software &amp; AI
              </span>
            </div>
          </Link>

          {/* CENTER: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-md",
                    active
                      ? "text-[#00E5FF]"
                      : "text-[#A7B0C0] hover:text-[#00E5FF]"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nexora-nav-indicator"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#3882F6] to-[#885CF6] shadow-[0_0_10px_#00E5FF]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link href="/contact" className="hidden sm:inline-flex">
              <Button variant="primary" size="sm" className="gap-1.5 px-4 h-10">
                <span>Get a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="xl:hidden inline-flex items-center justify-center rounded-lg border border-[rgba(0,229,255,0.25)] bg-[#10182A]/80 p-2.5 text-white hover:border-[#00E5FF] hover:text-[#00E5FF] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="xl:hidden overflow-hidden border-t border-[rgba(0,229,255,0.18)] bg-[#050510]/95 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#10182A] text-[#00E5FF] border border-[rgba(0,229,255,0.25)]"
                        : "text-[#A7B0C0] hover:bg-[#10182A]/70 hover:text-[#00E5FF]"
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                    )}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-white/10">
                <Link
                  href="/contact"
                  onClick={() => setOpenForPath(null)}
                  className="block"
                >
                  <Button variant="primary" className="w-full justify-center">
                    <span>Get a Quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
