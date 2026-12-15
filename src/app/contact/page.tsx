import * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Linkedin, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site-config";

const title = "Contact Jerry Melvin J";
const description =
  "Contact Jerry Melvin J, a product designer in Bengaluru, India, about e-commerce UX, design systems or design-and-build work. Email or LinkedIn; replies within 24 hours.";
const url = "https://www.jerrymelvinj.com/contact";

export const metadata: Metadata = {
  // The root layout appends " | Jerry Melvin J", so the page title stays short.
  title: "Contact",
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title,
    description,
    url,
    siteName: "Jerry Melvin J — Product Designer Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, creator: "@jerrymelvinjm" },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${url}#page`,
      url,
      name: title,
      description,
      mainEntity: { "@id": "https://www.jerrymelvinj.com/#person" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jerrymelvinj.com/" },
        { "@type": "ListItem", position: 2, name: "Contact", item: url },
      ],
    },
  ],
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `${siteConfig.socials.email}?subject=${encodeURIComponent("Hello from your portfolio")}`,
    note: "Best for project briefs and roles. I reply within 24 hours.",
    external: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "in/jerrymelvinjm",
    href: siteConfig.socials.linkedin,
    note: "Connect or send a message.",
    external: true,
  },
];

const include = [
  "What you're building, and who it's for",
  "The flow or screen that isn't working",
  "Timeline, and whether you need design, code or both",
];

export default function ContactPage() {
  return (
    <div className="pt-28 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="smp-container">
        <nav aria-label="Breadcrumb" className="smp-caption mb-8 flex items-center gap-2">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span aria-hidden>/</span>
          <span aria-current="page">Contact</span>
        </nav>

        <header className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="smp-eyebrow mb-6">Contact</p>
            <h1 className="text-[44px] font-book leading-[1.02] tracking-[-1px] sm:text-display-lg md:text-display-xl">
              Contact Jerry Melvin J.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-body-lg">
              Have a messy flow? Let&apos;s make it simple. Product design, design systems, or a design-and-build
              project. Tell me what&apos;s in the way and
              I&apos;ll tell you honestly whether I can help.
            </p>
          </div>
        </header>

        <section aria-label="Ways to reach me" className="mt-16 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-2 lg:gap-6">
          {channels.map(({ icon: Icon, label, value, href, note, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex flex-col justify-between gap-10 rounded-lg bg-surface-soft p-6 transition-colors hover:bg-block-lime md:p-8"
            >
              <span className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-canvas transition-colors group-hover:bg-ink group-hover:text-canvas">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <ArrowUpRight
                  className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
              <span>
                <span className="smp-caption block">{label}</span>
                <span className="mt-2 block break-all text-card-title">{value}</span>
                <span className="mt-2 block text-body-sm">{note}</span>
              </span>
            </a>
          ))}
        </section>

        <section className="mt-section grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="smp-block bg-block-cream lg:col-span-7">
            <h2 className="text-headline">What to include</h2>
            <ul className="mt-6 space-y-3 text-body-lg">
              {include.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden>→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="smp-block bg-surface-soft lg:col-span-5">
            <h2 className="text-headline">Where I work from</h2>
            <p className="mt-6 flex items-start gap-3 text-body-lg">
              <MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden />
              {siteConfig.location} · IST (UTC+5:30)
            </p>
            <p className="mt-4 text-body">Open to on-site in Bengaluru, hybrid, or remote work with distributed teams.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
