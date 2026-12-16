"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-7xl rounded-3xl border border-[#dde3ed] bg-white/90 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(28,43,94,0.2)]">
        <div className="flex h-[74px] items-center justify-between gap-4 px-5 sm:px-7">
          {/* LEFT: NEXORA Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label="NEXORA Home"
          >
            <div className="h-12 w-12 overflow-hidden rounded-xl bg-white border border-[#dde3ed]/70 p-0.5 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/logo/nexora-logo-light.jpg"
                alt="NEXORA Logo"
                width={48}
                height={48}
                preload
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-base sm:text-lg font-extrabold tracking-[0.14em] text-[#111729] group-hover:text-[#0062e3] transition-colors">
                NEXORA
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5c6475]">
                Technologies
              </span>
            </div>
          </Link>

          {/* CENTER: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-2 text-[14px] font-medium transition-colors duration-200 rounded-full",
                    active
                      ? "text-[#0062e3] font-semibold bg-[#eff3fa]"
                      : "text-[#27324b] hover:text-[#0062e3] hover:bg-[#eff3fa]/60"
                  )}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Gradient Pill CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/contact" className="hidden sm:inline-flex">
              <Button variant="gradient" size="sm" className="px-5 py-2.5 text-sm">
                <span>Get a Quote</span>
              </Button>
            </Link>

            <button
              type="button"
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="xl:hidden inline-flex items-center justify-center rounded-full border border-[#d2d9e4] bg-white p-2.5 text-[#111729] hover:border-[#0062e3] hover:text-[#0062e3] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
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
              className="xl:hidden overflow-hidden border-t border-[#dde3ed] bg-white/95 rounded-b-3xl"
            >
              <div className="px-5 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-[#eff3fa] text-[#0062e3] font-semibold"
                          : "text-[#27324b] hover:bg-[#eff3fa]/70 hover:text-[#0062e3]"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#0062e3]" />
                      )}
                    </Link>
                  );
                })}
                <div className="pt-3 border-t border-[#dde3ed]">
                  <Link
                    href="/contact"
                    onClick={() => setOpenForPath(null)}
                    className="block"
                  >
                    <Button variant="gradient" className="w-full justify-center">
                      <span>Get a Quote</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
