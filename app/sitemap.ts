import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://alirustem.com/", changeFrequency: "monthly", priority: 1 },
    { url: "https://alirustem.com/craft/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/ambition/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/journey/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/academic/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/certificates/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/ping/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/projects/technical-support-agent/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/projects/rag/", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://alirustem.com/Ali-Rustem-resume.pdf", changeFrequency: "yearly", priority: 0.5 },
  ];
}
