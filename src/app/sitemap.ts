import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: "https://www.rankersplatform.in",
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "https://www.rankersplatform.in/neet-paper",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.rankersplatform.in/test-series",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.rankersplatform.in/free-zone",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://www.rankersplatform.in/founder",
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: "https://www.rankersplatform.in/portal",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
