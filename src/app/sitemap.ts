import type { MetadataRoute } from "next";

const siteUrl = "https://www.marketvibe1.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ["", 1],
    ["/tools/electricity-cost-calculator", 0.9],
    ["/guides", 0.8],
    ["/guides/find-electricity-unit-rate", 0.7],
    ["/guides/watts-kilowatts-kwh", 0.7],
    ["/guides/why-appliance-costs-vary", 0.7],
    ["/about", 0.4],
    ["/contact", 0.3],
    ["/privacy", 0.2],
    ["/terms", 0.2],
  ] as const;

  return pages.map(([path, priority]) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date("2026-12-05"),
    changeFrequency: path.includes("/guides/") ? "yearly" : "monthly",
    priority,
  }));
}
