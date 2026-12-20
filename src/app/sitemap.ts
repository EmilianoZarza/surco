import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://surco.ar";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/mercado", priority: 0.9, changeFrequency: "hourly" as const },
    { path: "/pulverizacion", priority: 0.9, changeFrequency: "hourly" as const },
    { path: "/calculadora", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/noticias", priority: 0.8, changeFrequency: "daily" as const },
    { path: "/precios", priority: 0.8, changeFrequency: "weekly" as const },
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
