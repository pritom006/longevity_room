import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

// Served at /sitemap.xml — submit this URL in Google Search Console.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: new URL(path, site.url).toString(),
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/services", 0.9),
    page("/memberships", 0.8),
    page("/booking", 0.8, "weekly"),
    ...services.map((s) => page(`/treatments/${s.slug}`, 0.8)),
    page("/about", 0.6),
    page("/contact", 0.7),
    page("/privacy", 0.2, "yearly"),
    page("/cookies", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
