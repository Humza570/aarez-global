import type { MetadataRoute } from "next";
import { divisions } from "./home-content";
import { destinations } from "./destination-content";
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return siteUrl
    ? [
        {
          url: new URL("/", siteUrl).toString(),
          changeFrequency: "weekly",
          priority: 1,
        },
        {
          url: new URL("/about", siteUrl).toString(),
          changeFrequency: "monthly",
          priority: 0.8,
        },
        ...[
          "/contact",
          "/services",
          ...divisions.map((item) => `/services/${item.slug}`),
          "/destinations",
          ...destinations.map((item) => `/destinations/${item.slug}`),
        ].map((path) => ({
          url: new URL(path, siteUrl).toString(),
          changeFrequency: "monthly" as const,
          priority: 0.8,
        })),
      ]
    : [];
}
