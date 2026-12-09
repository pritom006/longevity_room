import type { MetadataRoute } from "next";
import { site, indexable } from "@/lib/site";

// Until the final domain is set (NEXT_PUBLIC_SITE_URL) every page carries a
// noindex tag. Crawling stays allowed so search engines can read that tag, but
// the sitemap is only advertised once the site is meant to be found.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    ...(indexable && { sitemap: new URL("/sitemap.xml", site.url).toString(), host: site.url }),
  };
}
