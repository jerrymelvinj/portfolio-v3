import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/content/projects";
import { CaseStudies } from "@/components/sections/CaseStudies";

const title = "Product Design Case Studies";
const description =
  "E-commerce and product design case studies by Jerry Melvin J: a healthcare store redesigned from listing to payment, passwordless sign-in for older shoppers, Gulf address capture, and a studio site designed and built in Next.js.";
const url = "https://www.jerrymelvinj.com/case-studies";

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

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: title,
      description,
      author: { "@id": "https://www.jerrymelvinj.com/#person" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `https://www.jerrymelvinj.com/work/${p.slug}`,
          name: p.title,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jerrymelvinj.com/" },
        { "@type": "ListItem", position: 2, name: "Case studies", item: url },
      ],
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <div className="pt-28 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="smp-container">
        <nav aria-label="Breadcrumb" className="smp-caption mb-8 flex items-center gap-2">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span aria-hidden>/</span>
          <span aria-current="page">Case studies</span>
        </nav>

        <header className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="smp-eyebrow mb-6">Case studies · 2023 — 2024</p>
            <h1 className="text-[44px] font-book leading-[1.02] tracking-[-1px] sm:text-display-lg md:text-display-xl">
              Client case studies.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-body-lg">
              Healthcare e-commerce, passwordless sign-in, Gulf address capture, and a studio site I designed and
              built end to end. Each one shows the problem, the trade-offs and what shipped.
            </p>
            <p className="smp-caption mt-4">{projects.length} projects</p>
          </div>
        </header>
      </div>

      <CaseStudies variant="index" />
    </div>
  );
}
