/**
 * Resources — the free things I give back to the design community.
 *
 * Every entry renders as a card on /resources (the listing page).
 * - Internal / proxied resources use `href: "/resources/<slug>/"`
 *   (proxied sites are configured in ./resource-mounts.mjs).
 * - External resources use a full URL and `external: true`.
 * - Set `status: "soon"` to tease something that isn't live yet (card is not clickable).
 */

export type ResourceCategory = "Course" | "Guide" | "Template" | "Toolkit" | "Article";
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
    category: "Course",
    level: "Beginner",
    format: "Interactive website",
    topics: ["UX fundamentals", "UI basics", "Design process"],
    href: "/resources/ui-ux-made-easy/",
    status: "live",
    block: "lilac",
    updated: "2026-12-09",
    featured: true,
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
