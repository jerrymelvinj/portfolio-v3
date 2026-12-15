"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import type { Project } from "@/types";
import { projectBlock as blockFor } from "@/content/project-blocks";


/** Short, human card titles. Full titles stay on the case-study page (and in SEO). */
const shortTitle: Record<string, string> = {
  "omron-checkout": "Redesigning OMRON's healthcare store, from listing to payment",
  "omron-identity": "Passwordless sign-in for older shoppers and caregivers",
  "gulf-logistics": "Address capture that works in the Gulf, where zip codes don't",
  "eden-blooms": "Eden & Blooms — designed in Figma, built and shipped in Next.js",
};

function Tile({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-md bg-canvas p-3 ${className}`}>{children}</div>;
}

/** Flat UI compositions that sit on the colour block (no screenshots needed). */
function Visual({ project }: { project: Project }) {
  switch (project.id) {
    case "omron-checkout":
      return (
        <div className="space-y-3">
          <p className="smp-caption">Shopping journey</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              ["01", "Discovery", "PLP hierarchy & filters"],
              ["02", "Evaluation", "Clinical specs & cross-sell"],
              ["03", "Cart & shipping", "Fee clarity"],
              ["04", "Payment", "Failure recovery"],
            ].map(([n, t, d]) => (
              <Tile key={n}>
                <span className="smp-caption">Stage {n}</span>
                <p className="mt-2 text-[15px] font-semibold leading-tight">{t}</p>
                <p className="mt-1 text-[13px] leading-snug">{d}</p>
              </Tile>
            ))}
          </div>
          <Tile className="flex items-center justify-between text-[13px]">
            <span>Reviewed by</span>
            <span className="font-semibold">India → US → Japan</span>
          </Tile>
        </div>
      );
    case "omron-identity":
      return (
        <div className="space-y-3">
          <p className="smp-caption">Sign-in options</p>
          <div className="grid grid-cols-2 gap-2">
            {["Google One-Tap", "WhatsApp OTP", "SMS fallback", "Passkeys"].map((m) => (
              <Tile key={m} className="flex items-center justify-between">
                <span className="text-[14px] font-semibold">{m}</span>
                <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
              </Tile>
            ))}
          </div>
          <Tile>
            <div className="flex items-center justify-between text-[13px]">
              <span>Touch targets</span>
              <span className="font-semibold">60px min</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[13px]">
              <span>Contrast</span>
              <span className="font-semibold">7:1 (AAA)</span>
            </div>
          </Tile>
        </div>
      );
    case "gulf-logistics":
      return (
        <div className="space-y-3">
          <p className="smp-caption">Pin-drop address capture</p>
          <Tile className="relative h-28 overflow-hidden !p-0">
            <div
              className="absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "linear-gradient(#e6e6e6 1px, transparent 1px), linear-gradient(90deg, #e6e6e6 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
              aria-hidden
            />
            <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-canvas bg-ink" aria-hidden />
          </Tile>
          <Tile>
            <p className="text-[14px] font-semibold">Downtown Dubai · Villa 14-B</p>
            <p className="mt-1 text-[13px]">Makani 30032 95320 · العربية / English</p>
          </Tile>
        </div>
      );
    default:
      return (
        <div className="space-y-3">
          <p className="smp-caption">Live in production</p>
          <Tile>
            <p className="text-[14px] font-semibold">Next.js · Tailwind · Framer Motion</p>
            <p className="mt-1 text-[13px]">Floral & balloon studio, booking drawer, galleries</p>
          </Tile>
          <div className="grid grid-cols-3 gap-2" aria-hidden>
            <div className="h-16 rounded-md bg-block-cream" />
            <div className="h-16 rounded-md bg-canvas" />
            <div className="h-16 rounded-md bg-block-coral" />
          </div>
        </div>
      );
  }
}

/** Strongest work, shown on the homepage. Everything else lives on /case-studies. */
export const featuredProjectIds = ["omron-checkout", "eden-blooms"];

interface CaseStudiesProps {
  /** "home" shows featured projects under an H2; "index" shows every project with no header (the page owns the H1). */
  variant?: "home" | "index";
}

export function CaseStudies({ variant = "home" }: CaseStudiesProps) {
  const reduce = useReducedMotion();
  const isHome = variant === "home";
  const list = isHome ? projects.filter((p) => featuredProjectIds.includes(p.id)) : projects;
  // Card titles sit under the section H2 on the homepage, directly under the page H1 on /case-studies.
  const Heading = isHome ? "h3" : "h2";

  return (
    <section id={isHome ? "work" : undefined} className={isHome ? "scroll-mt-20 pt-section" : "pt-10 md:pt-14"}>
      <div className="smp-container">
        {isHome && (
          <header className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
            <div>
              <p className="smp-eyebrow mb-4">Featured case studies</p>
              <h2 className="text-[40px] font-book leading-[1.05] tracking-[-0.8px] md:text-display-lg">Case studies.</h2>
            </div>
            <div className="max-w-md">
              <p className="text-body">
                A healthcare store redesigned from listing to payment, and a studio site I designed and built end to
                end.
              </p>
              <Link href="/case-studies" className="smp-btn-secondary mt-5 !min-h-[40px] !py-2 !text-body-sm">
                See all {projects.length} case studies
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </header>
        )}

        <div className="space-y-6 md:space-y-8">
          {list.map((project, index) => {
            const n = String(index + 1).padStart(2, "0");
            const metric = project.impactMetrics[0];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={reduce ? { duration: 0 } : { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                className="group relative grid grid-cols-1 gap-6 rounded-xl border border-hairline bg-canvas p-4 transition-colors hover:border-ink md:p-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="flex flex-col justify-between gap-8 p-2 md:p-4 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="smp-caption">
                        {n} / {String(list.length).padStart(2, "0")}
                      </span>
                      <span className="smp-caption">·</span>
                      <span className="smp-caption">{project.client}</span>
                      <span className="smp-caption">·</span>
                      <span className="smp-caption">{project.year}</span>
                    </div>

                    <Heading className="mt-5 text-[26px] font-semibold leading-[1.2] tracking-[-0.4px] md:text-[32px]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:outline-none"
                      >
                        {shortTitle[project.id] ?? project.title}
                      </Link>
                    </Heading>
                    <p className="mt-4 max-w-2xl text-body">{project.subtitle}</p>

                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
                      {project.tags.map((tag) => (
                        <li key={tag} className="smp-chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-6 border-t border-hairline pt-6 sm:flex-row sm:flex-wrap sm:items-end">
                    <div>
                      <p className="text-[36px] font-book leading-none tracking-[-0.8px]">{metric?.value}</p>
                      <p className="smp-caption mt-3">{metric?.label}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="smp-btn-secondary relative z-20 !min-h-[40px] !py-2 !text-body-sm"
                        >
                          Live site
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </a>
                      )}
                      <span className="smp-btn-primary !min-h-[40px] !py-2 !text-body-sm" aria-hidden>
                        Read case study
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className={`${blockFor[project.id] ?? "bg-block-cream"} rounded-lg p-5 md:p-8 lg:col-span-5`}>
                  <Visual project={project} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const ProjectList = CaseStudies;
