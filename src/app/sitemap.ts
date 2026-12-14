import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://arthaprep.local";
  const now = new Date();

  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/pyq`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ugc-net`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/cuet-ug`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/mind-map`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/flashcards`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/infographics`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/notes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/json-notes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];
}
