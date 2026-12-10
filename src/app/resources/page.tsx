import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resources } from "@/content/resources";
import { siteConfig } from "@/content/site-config";
import { ResourceGrid } from "@/components/resources/ResourceGrid";

const title = "Free UI/UX Resources";
const description =
  "Free UI/UX education and quick tools for designers by Jerry Melvin J — a beginner course plus a curated directory of the design, AI, research and music tools I use.";
const url = "https://www.jerrymelvinj.com/resources";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title: `${title} | Jerry Melvin J`,
    description,
    url,
    siteName: "Jerry Melvin J — Product Designer Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | Jerry Melvin J`,
    description,
    creator: "@jerrymelvinjm",
  },
};

const absolute = (href: string) => (href.startsWith("http") ? href : `https://www.jerrymelvinj.com${href}`);

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${url}#page`,
  url,
  name: title,
  description,
  author: { "@id": "https://www.jerrymelvinj.com/#person" },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: resources
      .filter((r) => r.status === "live")
      .map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absolute(r.href),
        name: r.title,
      })),
  },
};

export default function ResourcesPage() {
  const liveCount = resources.filter((r) => r.status === "live").length;

  return (
    <div className="pt-28 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="smp-container">
        <nav aria-label="Breadcrumb" className="smp-caption mb-8 flex items-center gap-2">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span aria-hidden>/</span>
          <span aria-current="page">Resources</span>
        </nav>

        <header className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="smp-eyebrow mb-6">Resources · Free, always</p>
            <h1 className="text-[44px] font-book leading-[1.02] tracking-[-1px] sm:text-display-lg md:text-display-xl">
              Giving back to the design community.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-body-lg">
              Education and quick tools I&apos;ve put together for designers who are starting out or levelling up.
              No sign-ups, no paywalls.
            </p>
            <p className="smp-caption mt-4">
              {liveCount} live · more on the way
            </p>
          </div>
        </header>

        <section aria-label="All resources" className="mt-16 md:mt-20">
          <ResourceGrid />
        </section>

        <section aria-label="Request a resource" className="mt-section">
          <div className="smp-block flex flex-col justify-between gap-8 bg-block-lime md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="text-headline">Want a guide on something specific?</h2>
              <p className="mt-2 text-subhead">Tell me what you&apos;re stuck on — the most-asked topics become the next resource.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`${siteConfig.socials.email}?subject=${encodeURIComponent("Resource request")}`}
                className="smp-btn-primary"
              >
                Request a topic
              </a>
              <Link href="/blog" className="smp-btn-secondary !ring-0">
                Read the blog
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
