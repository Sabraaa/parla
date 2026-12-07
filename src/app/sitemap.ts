import type { MetadataRoute } from "next";

const baseUrl = "https://www.parla-gruppe.de";

const routes = [
  "",
  "/duesseldorf",
  "/koeln",
  "/dormagen",
  "/leistungen",
  "/leistungen/gebaeudereinigung",
  "/leistungen/hausmeisterservice",
  "/leistungen/entruempelung",
  "/leistungen/umzugsservice",
  "/unternehmen",
  "/kontakt",
  "/impressum",
  "/datenschutz",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
