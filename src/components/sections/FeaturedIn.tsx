import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { NccLogo } from "@/components/ui/NccLogo";

export function FeaturedIn() {
  const articleUrl = "https://indiancc.mygov.in/activity/jerry-melvin-j/morale-on-high/";

  return (
    <section aria-label="Featured in" className="pt-12 md:pt-16">
      <div className="smp-container">
        <a
          href={articleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-5 rounded-lg border border-hairline bg-surface-soft p-5 transition-colors hover:bg-canvas sm:flex-row sm:items-center sm:justify-between md:px-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-canvas ring-1 ring-hairline">
              <NccLogo className="h-8 w-8 text-ink" />
            </span>
            <div>
              <p className="smp-caption">Featured in · Cadet&apos;s Corner, Ministry of Defence</p>
              <p className="mt-2 text-body-sm font-semibold">
                National Cadet Corps (NCC India) — &ldquo;Morale on High&rdquo;
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-body-sm font-medium underline-offset-4 group-hover:underline">
            Read the article
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </a>
      </div>
    </section>
  );
}
