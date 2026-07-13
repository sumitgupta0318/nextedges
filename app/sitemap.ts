import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { services } from "@/lib/data/services";
import { blogPosts } from "@/lib/data/blog";
import { jobs } from "@/lib/data/jobs";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "", "/about", "/services", "/industries", "/why-choose-us", "/our-process",
    "/case-studies", "/clients", "/testimonials", "/careers", "/corporate-gifting",
    "/blog", "/faq", "/contact", "/privacy-policy", "/terms",
  ];

  const servicePages = services.map((s) => ({
    url: `${SITE.url}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogPages = blogPosts.map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const jobPages = jobs.map((j) => ({
    url: `${SITE.url}/careers/${j.id}`,
    lastModified: new Date(j.posted),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPages.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...servicePages,
    ...blogPages,
    ...jobPages,
  ];
}
