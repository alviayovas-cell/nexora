import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Technologies", href: "/technologies" },
    { label: "Projects", href: "/projects" },
    { label: "Team", href: "/team" },
    { label: "Contact", href: "/contact" },
  ];

  const serviceLinks = [
    { label: "Software Development", href: "/services#software-development" },
    { label: "IT Services", href: "/services#it-services" },
    { label: "Events & Innovation", href: "/services#events-innovation" },
    { label: "AI & Emerging Technologies", href: "/services#ai-emerging-tech" },
  ];

  const renderSocialIcon = (platform: string) => {
    switch (platform) {
      case "linkedin":
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
          </svg>
        );
      case "instagram":
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M17.25 5.5A1.25 1.25 0 0 1 18.5 6.75A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75A1.25 1.25 0 0 1 17.25 5.5M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z" />
          </svg>
        );
      case "youtube":
        return (
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
            <path d="M10 15L15.19 12L10 9V15M21.56 7.17C21.69 7.64 21.78 8.27 21.84 9.07C21.91 9.87 21.94 10.56 21.94 11.16L22 12C22 14.19 21.84 15.8 21.56 16.83C21.31 17.73 20.73 18.31 19.83 18.56C19.36 18.69 18.5 18.78 17.18 18.84C15.88 18.91 14.69 18.94 13.59 18.94L12 19C7.81 19 5.2 18.84 4.17 18.56C3.27 18.31 2.69 17.73 2.44 16.83C2.31 16.36 2.22 15.73 2.16 14.93C2.09 14.13 2.06 13.44 2.06 12.84L2 12C2 9.81 2.16 8.2 2.44 7.17C2.69 6.27 3.27 5.69 4.17 5.44C4.64 5.31 5.5 5.22 6.82 5.16C8.12 5.09 9.31 5.06 10.41 5.06L12 5C16.19 5 18.8 5.16 19.83 5.44C20.73 5.69 21.31 6.27 21.56 7.17Z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <footer className="bg-[#090e1c] text-[#d4dae4]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Column 1: NEXORA Brand Card & Description */}
          <div className="space-y-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2.5 shadow-sm transition-transform hover:scale-[1.02]"
              aria-label="NEXORA Home"
            >
              <div className="h-11 w-11 overflow-hidden rounded-lg bg-white p-0.5">
                <Image
                  src="/logo/nexora-logo-light.jpg"
                  alt="NEXORA Logo"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block text-base font-extrabold tracking-[0.14em] text-[#111729]">
                  NEXORA
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5c6475]">
                  Software &amp; AI
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#d4dae4]/90 leading-relaxed max-w-sm">
              NEXORA is a technology-driven software development company
              focused on building innovative digital experiences, scalable
              software solutions and intelligent technology products.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#9ca5b8]">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9ca5b8]">
              Navigation
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#d4dae4] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9ca5b8]">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#d4dae4] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect & Ecosystem Channels */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9ca5b8]">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-[#d4dae4]">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Start a Project
                </Link>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.referenceContact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.referenceContact.phone}
                </a>
              </li>
              <li>
                <span className="text-[#9ca5b8] text-xs block">
                  {SITE_CONFIG.referenceContact.location}
                </span>
              </li>
            </ul>

            <div className="pt-2 space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9ca5b8]">
                Social Channels
              </p>
              <div className="flex items-center gap-2.5">
                {SITE_CONFIG.verifiedSocialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d4dae4] hover:border-white/40 hover:bg-white/15 hover:text-white transition-all"
                  >
                    {renderSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#9ca5b8]">
          <p>{SITE_CONFIG.copyright}</p>
          <p>NEXORA — Software Development, IT Services &amp; AI Engineering</p>
        </div>
      </div>
    </footer>
  );
}
