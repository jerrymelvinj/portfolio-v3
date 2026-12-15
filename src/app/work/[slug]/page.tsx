import * as React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { projects } from "@/content/projects";
import { siteConfig } from "@/content/site-config";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
  Users,
  Target,
  FileCheck,
  Zap,
  Activity,
} from "lucide-react";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { projectBlock } from "@/content/project-blocks";
import { OmronBrandshopCaseStudy } from "@/components/case-studies/OmronBrandshopCaseStudy";

interface Props {
  params: Promise<{ slug: string }>;
}

// Support both canonical slugs and legacy aliases
function findProject(slug: string) {
  const normalized = slug.toLowerCase();
  return (
    projects.find((p) => p.slug.toLowerCase() === normalized) ||
    projects.find((p) => p.aliases?.some((a) => a.toLowerCase() === normalized)) ||
    null
  );
}

export async function generateStaticParams() {
  const params: { slug: string }[] = [];
  projects.forEach((p) => {
    params.push({ slug: p.slug });
    p.aliases?.forEach((alias) => {
      params.push({ slug: alias });
    });
  });
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    return {
      title: "Case Study Not Found | Jerry Melvin J",
    };
  }

  const title = `${project.title} | Case Study by Jerry Melvin J`;
  const description = project.summary;
  const url = `https://www.jerrymelvinj.com/work/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Jerry Melvin J — Product Designer Portfolio",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@jerrymelvinjm",
    },
  };
}

// Build tailored Schema.org Article JSON-LD for rich snippets
function getCaseStudySchema(project: NonNullable<ReturnType<typeof findProject>>) {
  const canonicalSlug = project.slug;

  if (canonicalSlug === "ecommerce-checkout-architecture" || project.id === "omron-checkout") {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": "https://www.jerrymelvinj.com/work/ecommerce-checkout-architecture#article",
      isPartOf: {
        "@type": "WebPage",
        "@id": "https://www.jerrymelvinj.com/work/ecommerce-checkout-architecture",
      },
      headline: "E-Commerce Checkout Architecture: High-Conversion UX & System Optimization",
      description:
        "A comprehensive UI/UX case study detailing checkout flow simplification, drop-off reduction, and multi-regional transaction architecture.",
      url: "https://www.jerrymelvinj.com/work/ecommerce-checkout-architecture",
      author: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      publisher: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      inLanguage: "en-US",
      about: [
        "Checkout Flow UX",
        "Conversion Rate Optimization",
        "E-Commerce Architecture",
      ],
    };
  }

  if (canonicalSlug === "gulf-ecommerce-logistics-ux" || project.id === "gulf-logistics") {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": "https://www.jerrymelvinj.com/work/gulf-ecommerce-logistics-ux#article",
      isPartOf: {
        "@type": "WebPage",
        "@id": "https://www.jerrymelvinj.com/work/gulf-ecommerce-logistics-ux",
      },
      headline: "Gulf E-Commerce Logistics UX: Localized Delivery & Tracking Architecture",
      description:
        "A deep dive into localized cross-border delivery flows, dynamic address resolution, and order tracking UX across Gulf e-commerce ecosystems.",
      url: "https://www.jerrymelvinj.com/work/gulf-ecommerce-logistics-ux",
      author: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      publisher: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      inLanguage: "en-US",
      about: [
        "Logistics UX",
        "Cross-Border E-Commerce",
        "Localized Product Strategy",
      ],
    };
  }

  if (canonicalSlug === "event-decor-studio-experience" || project.id === "eden-blooms") {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": "https://www.jerrymelvinj.com/work/event-decor-studio-experience#article",
      isPartOf: {
        "@type": "WebPage",
        "@id": "https://www.jerrymelvinj.com/work/event-decor-studio-experience",
      },
      headline: "Event Decor Studio Experience: Interactive Client Journey & Booking UX",
      description:
        "Designing a high-end visual discovery and consultative booking interface for an event decor studio, transforming fragmented inquiries into structured bookings.",
      url: "https://www.jerrymelvinj.com/work/event-decor-studio-experience",
      author: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      publisher: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      inLanguage: "en-US",
      about: [
        "Interactive UI/UX",
        "Service Booking Flow",
        "Visual Discovery",
      ],
    };
  }

  if (canonicalSlug === "multichannel-identity-architecture" || project.id === "omron-identity") {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": "https://www.jerrymelvinj.com/work/multichannel-identity-architecture#article",
      isPartOf: {
        "@type": "WebPage",
        "@id": "https://www.jerrymelvinj.com/work/multichannel-identity-architecture",
      },
      headline: "Eliminating Onboarding Friction via Multi-Channel Identity Architecture",
      description:
        "Designed a passwordless sign-in for OMRON's store (phone OTP over WhatsApp or SMS, Google One-Tap, and passkeys) so older shoppers and caregivers can check out without creating or remembering a password.",
      url: "https://www.jerrymelvinj.com/work/multichannel-identity-architecture",
      author: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      publisher: {
        "@type": "Person",
        name: "Jerry Melvin J",
        url: "https://www.jerrymelvinj.com/",
      },
      inLanguage: "en-US",
      about: [
        "Multi-Channel Auth",
        "Identity UX",
        "WCAG 2.1 AAA",
        "Design Systems",
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `https://www.jerrymelvinj.com/work/${canonicalSlug}#article`,
    isPartOf: {
      "@type": "WebPage",
      "@id": `https://www.jerrymelvinj.com/work/${canonicalSlug}`,
    },
    headline: project.title,
    description: project.summary,
    url: `https://www.jerrymelvinj.com/work/${canonicalSlug}`,
    author: {
      "@type": "Person",
      name: "Jerry Melvin J",
      url: "https://www.jerrymelvinj.com/",
    },
    publisher: {
      "@type": "Person",
      name: "Jerry Melvin J",
      url: "https://www.jerrymelvinj.com/",
    },
    inLanguage: "en-US",
    about: project.tags,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const projectNumber = String(currentIndex + 1).padStart(2, "0");
  const totalProjects = String(projects.length).padStart(2, "0");

  // Schema.org Article JSON-LD
  const caseStudySchema = getCaseStudySchema(project);

  // Specialized comprehensive retrospective for OMRON Brandshop flagship project
  if (project.id === "omron-checkout" || project.slug === "ecommerce-checkout-architecture") {
    return (
      <>
        {/* JSON-LD for rich snippet SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
        />
        <OmronBrandshopCaseStudy
          project={project}
          nextProject={nextProject}
          projectNumber={projectNumber}
          totalProjects={totalProjects}
        />
      </>
    );
  }

  return (
    <article className="min-h-screen bg-canvas text-ink pt-24 sm:pt-32 pb-24">
      {/* JSON-LD for rich snippet SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16 sm:space-y-24">
        {/* Top Sticky Breadcrumb Bar */}
        <div className="flex items-center justify-between pb-6 border-b border-neutral-200 text-xs">
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 text-neutral-600 hover:text-ink transition-colors uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to case studies</span>
          </Link>
          <div className="flex items-center gap-3 text-neutral-600">
            <span>CASE STUDY [{projectNumber} / {totalProjects}]</span>
            <span className="text-neutral-700">•</span>
            <span className="text-ink font-bold">{project.year}</span>
          </div>
        </div>

        {/* TL;DR summary */}
        <section aria-label="TL;DR Metric Summary" className="p-6 sm:p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ink animate-pulse" />
              <span className="text-ink font-bold uppercase tracking-widest">TL;DR</span>
            </div>
            <span className="text-neutral-600 uppercase tracking-wider">Executive Overview</span>
          </div>

          {/* 4-Item Scannable Grid: Role, Timeline, Platform, Business Impact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-md bg-canvas border border-neutral-200 space-y-1">
              <span className="text-neutral-600 uppercase tracking-wider block text-[10px]">01 / Role</span>
              <span className="text-ink font-bold block text-sm leading-snug">{project.role}</span>
            </div>
            <div className="p-4 rounded-md bg-canvas border border-neutral-200 space-y-1">
              <span className="text-neutral-600 uppercase tracking-wider block text-[10px]">02 / Timeline</span>
              <span className="text-ink font-bold block text-sm leading-snug">{project.duration || project.year}</span>
            </div>
            <div className="p-4 rounded-md bg-canvas border border-neutral-200 space-y-1">
              <span className="text-neutral-600 uppercase tracking-wider block text-[10px]">03 / Platform</span>
              <span className="text-ink font-bold block text-sm leading-snug">{project.platform || "Web & Mobile Application"}</span>
            </div>
            <div className="p-4 rounded-md bg-canvas border border-neutral-200 space-y-1">
              <span className="text-neutral-600 uppercase tracking-wider block text-[10px]">04 / Business Impact</span>
              <span className="text-ink font-bold block text-sm leading-snug">{project.businessImpact || (project.impactMetrics[0].value + " " + project.impactMetrics[0].label)}</span>
            </div>
          </div>

          {/* Key Executive Takeaway Box */}
          <div className="p-4 rounded-md bg-canvas border border-neutral-100 text-xs sm:text-sm text-neutral-700 leading-relaxed">
            <strong className="text-ink uppercase tracking-wider block mb-1">Executive Takeaway:</strong>
            {project.summary}
          </div>
        </section>

        {/* Hero Section */}
        <header className="space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 bg-neutral-50 text-xs text-neutral-600">
              <span className="w-1.5 h-1.5 rounded-full bg-ink" />
              <span>{project.client}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-ink leading-[1.02]">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="text-lg sm:text-2xl text-neutral-600 font-normal max-w-3xl leading-snug">
                {project.subtitle}
              </p>
            )}
          </div>

          {/* High-Impact Proof Metrics Banner Upfront */}
          <div className={`grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 sm:p-10 rounded-lg ${projectBlock[project.id] ?? "bg-block-cream"}`}>
            {project.impactMetrics.map((stat, sIdx) => (
              <div key={sIdx} className="space-y-1.5">
                <div className="text-3xl sm:text-[44px] font-book leading-none text-ink tracking-[-0.8px]">
                  {stat.value}
                </div>
                <div className="pt-2 text-sm font-semibold text-ink">
                  {stat.label}
                </div>
                {stat.description && (
                  <p className="text-[13px] text-ink leading-snug">
                    {stat.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Video Walkthrough Embed Component */}
          <div className="pt-2">
            <VideoEmbed
              videoId={project.youtubeVideoId}
              title={project.title}
              posterText={project.summary}
            />
          </div>
        </header>

        {/* Narrative Section 1: Problem & Friction Analysis */}
        {project.problemAnalysis && (
          <section className="space-y-8 pt-6 border-t border-neutral-200">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-600">
                01 / Problem &amp; Behavioral Friction
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-ink">
                The Friction Baseline &amp; Funnel Drop-off.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl font-normal">
              {project.problemAnalysis.overview}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {project.problemAnalysis.frictionPoints.map((point, pIdx) => (
                <div
                  key={pIdx}
                  className="p-5 rounded-md bg-neutral-50/60 border border-neutral-200 space-y-2 hover:border-neutral-300 transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs text-neutral-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                    <span className="font-bold text-red-700 uppercase tracking-wider">Friction Point #{pIdx + 1}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Narrative Section 2: Decision-Driven Architecture (Xhulia.com core structure) */}
        {project.decisions && project.decisions.length > 0 && (
          <section className="space-y-12 pt-6 border-t border-neutral-200">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-600">
                02 / Strategic Decisions &amp; Tradeoffs
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-ink">
                Architectural Execution &amp; Strategic Decisions.
              </h2>
              <p className="text-sm text-neutral-600 max-w-2xl">
                Every design choice optimized for conversion velocity, human clarity, and system scalability.
              </p>
            </div>

            <div className="space-y-12">
              {project.decisions.map((decision, dIdx) => (
                <div
                  key={dIdx}
                  className="border border-neutral-200 bg-neutral-50/60 p-6 sm:p-10 rounded-lg space-y-6"
                >
                  {/* Decision Title */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-100">
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-600">
                      Decision {String(dIdx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-ink px-3 py-1 rounded-full bg-neutral-100 border border-neutral-200">
                      Outcome: {decision.outcome}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-3xl font-semibold text-ink tracking-tight">
                    {decision.title}
                  </h3>

                  {/* Rationale Quote */}
                  <div className="p-4 sm:p-5 rounded-md bg-canvas border border-neutral-200 space-y-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 block">
                      The Strategic Rationale
                    </span>
                    <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                      &ldquo;{decision.rationale}&rdquo;
                    </p>
                  </div>

                  {/* Granular details */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-neutral-600 block">
                      Execution Pillars:
                    </span>
                    <ul className="space-y-2 text-xs sm:text-sm text-neutral-600">
                      {decision.details.map((detail, detIdx) => (
                        <li key={detIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-ink shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Narrative Section 3: Before vs. After Matrix */}
        {project.beforeAfterComparison && (
          <section className="space-y-8 pt-6 border-t border-neutral-200">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-600">
                03 / Comparative Impact
              </span>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-ink">
                Before &amp; After Transformation Matrix.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Before Column */}
              <div className="p-6 sm:p-8 rounded-lg bg-neutral-50 border border-neutral-200 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-red-700 uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-red-600" />
                  <span>Legacy State (Baseline)</span>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-neutral-600">
                  {project.beforeAfterComparison.before.map((item, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2">
                      <span className="text-neutral-600">✕</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* After Column */}
              <div className="p-6 sm:p-8 rounded-lg bg-neutral-50 border border-ink/20 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-ink uppercase tracking-wider font-bold">
                  <span className="w-2 h-2 rounded-full bg-ink" />
                  <span>Redesigned Architecture (Production)</span>
                </div>
                <ul className="space-y-3 text-xs sm:text-sm text-neutral-800">
                  {project.beforeAfterComparison.after.map((item, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2">
                      <span className="text-ink">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Key Deliverables & Production Tech Stack */}
        <section className="space-y-6 pt-6 border-t border-neutral-200">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-600">
              04 / Deliverables &amp; System Specs
            </span>
            <h2 className="text-xl sm:text-3xl font-semibold tracking-tight text-ink">
              Shipped Production Assets &amp; Specifications.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-6 rounded-md bg-neutral-50 border border-neutral-200 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-600 block">
                Deliverable Artifacts
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                {project.keyDeliverables?.map((item, kdIdx) => (
                  <li key={kdIdx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-neutral-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-md bg-neutral-50 border border-neutral-200 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-600 block">
                Tech Stack &amp; Tools
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies?.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1.5 rounded bg-canvas border border-neutral-200 text-xs text-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Continuous Navigation to Next Project */}
        <nav className="pt-16 border-t border-neutral-200">
          <div className="p-8 sm:p-12 rounded-lg bg-neutral-50 border border-neutral-200 hover:border-ink transition-all group">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-600">
                  Up Next — Case Study
                </span>
                <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-ink group-hover:underline underline-offset-4">
                  {nextProject.title}
                </h3>
                <p className="text-xs text-neutral-600">
                  {nextProject.client} • {nextProject.year}
                </p>
              </div>

              <Link
                href={`/work/${nextProject.slug}`}
                className="smp-btn-primary shrink-0"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </article>
  );
}
