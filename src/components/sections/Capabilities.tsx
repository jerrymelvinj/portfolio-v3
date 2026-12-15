"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TrendingUp, KeyRound, Layers, MapPin, Users, Code2 } from "lucide-react";
import { capabilities } from "@/content/capabilities";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  TrendingUp,
  KeyRound,
  Layers,
  MapPin,
  Users,
  Code2,
};

export function Capabilities() {
  const reduce = useReducedMotion();

  return (
    <section id="capabilities" className="scroll-mt-20 pt-section">
      <div className="smp-container">
        <header className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="smp-eyebrow mb-4">Capabilities</p>
            <h2 className="text-[40px] font-book leading-[1.05] tracking-[-0.8px] md:text-display-lg">What I do.</h2>
          </div>
          <p className="max-w-md text-body">
            Where customer psychology, conversion and front-end engineering meet — the work teams bring me in for.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = icons[cap.iconName] ?? Layers;
            return (
              <motion.article
                key={cap.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={reduce ? { duration: 0 } : { duration: 0.5, delay: (idx % 3) * 0.06 }}
                // Hover: lift the card, warm the block colour, invert the icon chip. Reduced motion keeps colour only.
                whileHover={reduce ? undefined : { y: -6, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
                className="group flex flex-col justify-between rounded-lg bg-surface-soft p-6 ring-1 ring-transparent transition-[background-color,box-shadow] duration-300 hover:bg-block-lime hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.35)] hover:ring-ink/10 md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-canvas transition-[background-color,color,transform] duration-300 group-hover:-rotate-6 group-hover:bg-ink group-hover:text-canvas motion-reduce:group-hover:rotate-0">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="smp-caption">{String(idx + 1).padStart(2, "0")} · {cap.category}</span>
                  </div>
                  <h3 className="mt-8 text-card-title">{cap.title}</h3>
                  <p className="mt-3 text-body-sm">{cap.description}</p>
                </div>
                <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${cap.title} skills`}>
                  {cap.skills.slice(0, 3).map((skill) => (
                    <li key={skill} className="smp-chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
