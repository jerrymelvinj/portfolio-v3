"use client";

import * as React from "react";
import { resources, resourceCategories, type ResourceCategory } from "@/content/resources";
import { ResourceCard } from "./ResourceCard";

type Filter = "All" | ResourceCategory;

export function ResourceGrid() {
  const [filter, setFilter] = React.useState<Filter>("All");
  const filters: Filter[] = ["All", ...resourceCategories];

  const visible = React.useMemo(
    () =>
      resources
        .filter((r) => filter === "All" || r.category === filter)
        // live first, then featured, then newest
        .sort(
          (a, b) =>
            (a.status === "live" ? 0 : 1) - (b.status === "live" ? 0 : 1) ||
            Number(!!b.featured) - Number(!!a.featured) ||
            b.updated.localeCompare(a.updated)
        ),
    [filter]
  );

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter resources by type"
          className="inline-flex w-fit flex-wrap gap-1 rounded-pill border border-hairline p-1"
        >
          {filters.map((f) => {
            const count = f === "All" ? resources.length : resources.filter((r) => r.category === f).length;
            const selected = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f)}
                className={`rounded-pill px-4 py-2 text-body-sm font-medium transition-colors ${
                  selected ? "bg-ink text-canvas" : "hover:bg-surface-soft"
                }`}
              >
                {f} <span className="font-mono text-caption">{count}</span>
              </button>
            );
          })}
        </div>
        <p className="smp-caption" aria-live="polite">
          Showing {visible.length} of {resources.length}
        </p>
      </div>

      {visible.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r, i) => {
            // The newest featured resource leads, full width
            const wide = i === 0 && (r.featured || visible.length === 1);
            return (
              <li key={r.slug} className={wide ? "sm:col-span-2 lg:col-span-3" : undefined}>
                <ResourceCard resource={r} wide={wide} />
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-8 rounded-lg bg-surface-soft p-8 text-body">Nothing here yet — check back soon.</p>
      )}
    </div>
  );
}
