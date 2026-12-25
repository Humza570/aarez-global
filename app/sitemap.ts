import type { MetadataRoute } from "next";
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
      ]
    : [];
}
