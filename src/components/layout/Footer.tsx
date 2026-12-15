"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { Logo } from "@/components/ui/Logo";

const marqueeItems = [
  "Open for Q4 2026 products & consulting",
  "E-commerce checkout UX",
  "Design systems in Figma & code",
  "Free resources for designers",
  "Bengaluru, India",
];

const columns = [
  {
    title: "Site",
    links: [
      { label: "Case studies", href: "/case-studies" },
      { label: "My story", href: "/#about" },
      { label: "Resources", href: "/resources" },
      { label: "Writing", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Social media",
    links: [
      { label: "LinkedIn", href: siteConfig.socials.linkedin, external: true },
      { label: "GitHub", href: siteConfig.socials.github, external: true },
      { label: "Instagram", href: siteConfig.socials.instagram, external: true },
      { label: "Medium", href: siteConfig.socials.medium, external: true },
      { label: "YouTube", href: siteConfig.socials.youtube, external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 pt-section">
      {/* Closing beat: the one dark block */}
      <div className="smp-container">
        <div className="smp-block bg-block-navy text-canvas">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="smp-eyebrow mb-6 text-canvas">Contact</p>
              <h2 className="max-w-3xl text-[40px] font-book leading-[1.05] tracking-[-0.8px] md:text-display-lg">
                Have a messy flow? Let&apos;s make it simple.
              </h2>
              <p className="mt-6 max-w-xl text-body-lg">
                Product design, design systems or a design-and-build engagement — I reply within 24 hours.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
              <a href={siteConfig.socials.email} className="smp-btn bg-canvas text-ink">
                Email me
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="smp-btn bg-white/15 text-canvas hover:bg-white/25"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="mt-section overflow-hidden bg-ink py-3 text-canvas" aria-hidden>
        <div className="animate-marquee gap-12 whitespace-nowrap text-body-sm">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-12">
              {item}
              <span className="h-1.5 w-1.5 rounded-full bg-canvas" />
            </span>
          ))}
        </div>
      </div>

      <div className="smp-container py-12 md:py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-6">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-canvas">
                <Logo size={24} className="h-6 w-6" />
              </span>
              <span className="text-body-sm font-semibold">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-body-sm">
              Product designer and front-end developer crafting human-centred digital experiences.
            </p>
            <a href={siteConfig.socials.email} className="mt-4 inline-block text-body-sm font-medium underline underline-offset-4">
              {siteConfig.email}
            </a>
            <p className="mt-2 text-body-sm">{siteConfig.location}</p>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <p className="smp-caption">{col.title}</p>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-body-sm hover:underline">
                        {link.label} ↗
                      </a>
                    ) : (
                      <Link href={link.href} className="text-body-sm hover:underline">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Plain-language summary for search and AI answer engines: who, where, what, and how to reach me. */}
        <p className="mt-12 max-w-3xl text-body-sm text-neutral-700">
          I&apos;m Jerry Melvin J, a product designer in Bengaluru, India. I design e-commerce journeys (product
          listing and product pages, cart, checkout and payment) and build the front-end in React, Next.js and
          Tailwind CSS. My work includes the OMRON Healthcare brandshop, passwordless sign-in for older shoppers,
          address capture for UAE e-commerce, and accessible design systems in Figma mapped to code with design
          tokens. Read the <Link href="/case-studies" className="underline underline-offset-4">case studies</Link>{" "}
          or <Link href="/contact" className="underline underline-offset-4">get in touch</Link>.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-hairline pt-6 text-center">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="smp-btn-ghost !min-h-[36px] !text-body-sm"
          >
            Back to top
            <ArrowUp className="h-4 w-4" aria-hidden />
          </button>
          <p className="smp-caption">
            © {siteConfig.copyrightYear} {siteConfig.name} · All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
