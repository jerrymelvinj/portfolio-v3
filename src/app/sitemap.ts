import { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { resources } from "@/content/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.jerrymelvinj.com";
  const currentDate = new Date();

  // Root pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/#work`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/#capabilities`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/#about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/#faq`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/#contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  // Resources hosted on this domain (internal or proxied)
  const resourceRoutes: MetadataRoute.Sitemap = resources
    .filter((r) => r.status === "live" && !r.external)
    .map((r) => ({
      url: `${baseUrl}${r.href}`,
      lastModified: new Date(r.updated),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  // Dynamic Case Studies
  const caseStudyRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...resourceRoutes, ...caseStudyRoutes];
}
