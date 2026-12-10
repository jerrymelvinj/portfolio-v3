import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { blockClass, type Resource } from "@/content/resources";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function ResourceCard({
  resource,
  headingLevel = "h2",
  wide = false,
}: {
  resource: Resource;
  headingLevel?: "h2" | "h3";
  /** Featured layout: thumbnail and details side by side on larger screens. */
  wide?: boolean;
}) {
  const Heading = headingLevel;
  const live = resource.status === "live";
  const newTab = resource.external || resource.newTab;

  const body = (
    <>
      <div className={`${blockClass[resource.block]} relative flex aspect-[4/3] flex-col justify-between rounded-md p-5 ${wide ? "md:aspect-auto md:min-h-[340px] md:w-1/2 md:shrink-0 md:p-8" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <span className="smp-caption">{resource.category}</span>
          {resource.featured && live && (
            <span className="rounded-pill bg-ink px-2.5 py-1 font-mono text-caption uppercase text-canvas">New</span>
          )}
          {!live && (
            <span className="rounded-pill bg-canvas px-2.5 py-1 font-mono text-caption uppercase">Coming soon</span>
          )}
        </div>
        <p className={`font-book leading-[1.02] tracking-[-0.8px] ${wide ? "text-[34px] md:text-[56px]" : "text-[34px] md:text-[40px]"}`} aria-hidden>
          {resource.title}
        </p>
      </div>

      <div className={`flex flex-1 flex-col px-1 pb-1 pt-5 ${wide ? "md:px-6 md:py-6" : ""}`}>
        <Heading className="text-card-title leading-tight">{resource.title}</Heading>
        <p className={`mt-2 ${wide ? "text-body md:text-body-lg" : "text-body-sm"}`}>{resource.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
          {resource.topics.map((t) => (
            <li key={t} className="smp-chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <p className="smp-caption">
            {resource.level} · {resource.format} · {formatDate(resource.updated)}
          </p>
          {live && (
            <span className="smp-btn-icon shrink-0 transition-colors group-hover:bg-ink group-hover:text-canvas" aria-hidden>
              <ArrowUpRight className="h-5 w-5" />
            </span>
          )}
        </div>
      </div>
    </>
  );

  const cardClass = `group flex h-full flex-col rounded-lg border border-hairline bg-canvas p-3 transition-colors ${
    wide ? "md:flex-row md:gap-2" : ""
  }`;

  if (!live) {
    return <article className={`${cardClass} opacity-80`}>{body}</article>;
  }

  // Plain <a>: proxied resources are not Next.js routes, so they need a full page load.
  return (
    <article className="h-full">
      <a
        href={resource.href}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`${cardClass} hover:border-ink`}
        aria-label={`${resource.title} — ${resource.category}${newTab ? " (opens in a new tab)" : ""}`}
      >
        {body}
      </a>
    </article>
  );
}
