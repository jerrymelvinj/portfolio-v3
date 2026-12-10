/**
 * Resources — the free things I give back to the design community.
 *
 * Every entry renders as a card on /resources (the listing page).
 * - Internal / proxied resources use `href: "/resources/<slug>/"`
 *   (proxied sites are configured in ./resource-mounts.mjs).
 * - External resources use a full URL and `external: true`.
 * - Set `newTab: true` to open a resource in a new tab (external ones always do).
 * - Set `status: "soon"` to tease something that isn't live yet (card is not clickable).
 */

export type ResourceCategory = "Education" | "Quick tools" | "Guide" | "Template" | "Article";
export type ResourceBlock = "lime" | "lilac" | "cream" | "mint" | "pink" | "coral";

export interface Resource {
  slug: string;
  title: string;
  summary: string;
  category: ResourceCategory;
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  format: string;
  topics: string[];
  href: string;
  external?: boolean;
  /** Open in a new tab even though it lives on this domain. */
  newTab?: boolean;
  status: "live" | "soon";
  block: ResourceBlock;
  /** ISO date (YYYY-MM-DD) of the last meaningful update. */
  updated: string;
  featured?: boolean;
}

export const resources: Resource[] = [
  {
    slug: "ui-ux-made-easy",
    title: "UI/UX Made Easy",
    summary:
      "A free, beginner-friendly website that walks you through the fundamentals of UI/UX design — plain language, real examples, no jargon.",
    category: "Education",
    level: "Beginner",
    format: "Interactive website",
    topics: ["UX fundamentals", "UI basics", "Design process"],
    href: "/resources/ui-ux-made-easy/",
    status: "live",
    block: "lilac",
    updated: "2026-12-09",
    featured: true,
  },
  {
    slug: "tools-compilation",
    title: "Tools Compilation",
    summary:
      "The hot links and tools I use every week — design-to-web builders, AI code tools, motion, UX research, English writing and music production. Searchable and filterable.",
    category: "Quick tools",
    level: "All levels",
    format: "Tools directory",
    topics: ["Design tools", "AI builders", "Research", "Music"],
    // Served from the tools-compilation project via the rewrite in next.config.mjs
    href: "/tools-compilation",
    newTab: true,
    status: "live",
    block: "mint",
    updated: "2026-12-10",
  },
];

export const resourceCategories = Array.from(new Set(resources.map((r) => r.category)));

export const blockClass: Record<ResourceBlock, string> = {
  lime: "bg-block-lime",
  lilac: "bg-block-lilac",
  cream: "bg-block-cream",
  mint: "bg-block-mint",
  pink: "bg-block-pink",
  coral: "bg-block-coral",
};
