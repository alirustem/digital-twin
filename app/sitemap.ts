import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://alirustem.com/", changeFrequency: "monthly", priority: 1 },
    { url: "https://alirustem.com/Ali-Rustem-resume.pdf", changeFrequency: "yearly", priority: 0.5 },
  ];
}
