"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";

const notes = [
  { text: "Checkout flows people finish", tag: "E-commerce", bg: "bg-block-mint", rotate: -2 },
  { text: "Design systems that scale", tag: "Systems", bg: "bg-block-lime", rotate: 1.5 },
  { text: "Designed in Figma, shipped in code", tag: "Design + code", bg: "bg-block-cream", rotate: -1 },
  { text: "Accessible by default", tag: "WCAG 2.1", bg: "bg-block-pink", rotate: 2 },
];

export function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.16, 1, 0.3, 1] as const;
  // Always animate to the visible state (SSR renders the initial frame); reduced motion just makes it instant.
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.8, ease, delay },
  });

  return (
    <section id="hero" className="relative pt-28 md:pt-40">
      <div className="smp-container">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p {...fade(0)} className="smp-eyebrow mb-6">
              Product Designer — Bengaluru, India
            </motion.p>

            {/* H1 carries the search intent and is capped at two lines on desktop. */}
            <motion.h1
              {...fade(0.08)}
              // Sized per breakpoint so each line fits its column: exactly two lines from 640px up.
              className="text-[34px] font-book leading-[1.05] tracking-[-0.8px] sm:text-[40px] md:text-[48px] lg:text-[44px] xl:text-[56px]"
            >
              <span className="block sm:whitespace-nowrap">E-commerce product designer</span>{" "}
              <span className="block sm:whitespace-nowrap">who ships the front-end.</span>
            </motion.h1>

            <motion.p {...fade(0.18)} className="mt-8 max-w-2xl text-body-lg md:text-subhead">
              Hi, I&apos;m <span className="whitespace-nowrap">Jerry Melvin J.</span> I untangle e-commerce
              journeys — from product listing to payment — and build the design systems and front-end code
              that keep them simple.
            </motion.p>

            <motion.div {...fade(0.26)} className="mt-10 flex flex-wrap gap-3">
              <Link href="/#work" className="smp-btn-primary">
                See case studies
                <ArrowDown className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/resources" className="smp-btn-secondary">
                Free UX resources
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>
          </div>

          {/* Sticky-note cluster: the four things I'm hired for */}
          <div className="hidden grid-cols-2 gap-5 lg:col-span-4 lg:grid" aria-label="What I focus on">
            {notes.map((note, i) => (
              <motion.div
                key={note.text}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: note.rotate }}
                transition={reduce ? { duration: 0 } : { duration: 0.7, ease, delay: 0.3 + i * 0.08 }}
                whileHover={reduce ? undefined : { rotate: 0, y: -4 }}
                className={`${note.bg} flex min-h-[150px] flex-col justify-between rounded-sm p-4`}
              >
                <p className="text-[19px] font-semibold leading-[1.25] tracking-[-0.2px]">{note.text}</p>
                <span className="smp-caption">{note.tag}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Proof strip */}
        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline md:mt-24 md:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse bg-canvas p-5 md:p-6">
              <dt className="smp-caption mt-3 block">{stat.label}</dt>
              <dd className="text-[22px] font-book leading-none tracking-[-0.4px] sm:text-[28px] md:text-[36px]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
