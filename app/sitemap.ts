import type { MetadataRoute } from "next";

const SITE_URL = "https://www.silentra.me";
const LAST_MODIFIED = new Date("2026-12-24T00:00:00.000Z");

const paths = [
  { path: "/", priority: 1, changeFrequency: "monthly" as const },
  { path: "/servicos", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/servicos/websites", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/servicos/landing-pages", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/servicos/aplicacoes-web", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/servicos/saas", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/servicos/automacoes-e-bots", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/servicos/software-a-medida", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
