import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const basePages = [
    "",
    "/services",
    "/service-areas",
    "/gallery",
    "/blog",
    "/about",
    "/contact",
    "/free-estimate",
    "/privacy-policy",
    "/terms",
  ];

  const staticEntries = basePages.map((path) => ({
    url: `${siteConfig.url}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceEntries = services.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const areaEntries = locations.map((location) => ({
    url: `${siteConfig.url}/service-areas/${location.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: post.published,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...serviceEntries, ...areaEntries, ...blogEntries];
}
