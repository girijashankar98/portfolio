import type { MetadataRoute } from "next";
const u = "https://girija-portfolio-coral.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: u, changeFrequency: "monthly", priority: 1 }, { url: `${u}/resume`, changeFrequency: "monthly", priority: 0.6 }];
}
