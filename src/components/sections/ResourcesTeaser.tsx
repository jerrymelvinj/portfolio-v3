import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resources } from "@/content/resources";
import { ResourceCard } from "@/components/resources/ResourceCard";

export function ResourcesTeaser() {
  const items = resources.filter((r) => r.status === "live").slice(0, 3);
  if (items.length === 0) return null;

  return (
    <section id="resources" aria-labelledby="resources-heading" className="scroll-mt-20 pt-section">
      <div className="smp-container">
        <header className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="smp-eyebrow mb-4">Resources · Free</p>
            <h2 id="resources-heading" className="text-[40px] font-book leading-[1.05] tracking-[-0.8px] md:text-display-lg">
              Giving back.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-body">Free courses and guides I&apos;ve made for designers starting out or levelling up.</p>
            <Link href="/resources" className="mt-4 inline-flex items-center gap-1.5 text-body-sm font-medium underline underline-offset-4">
              All resources
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </header>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <li key={r.slug} className={items.length === 1 ? "sm:col-span-2 lg:col-span-3" : undefined}>
              <ResourceCard resource={r} headingLevel="h3" wide={items.length === 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
