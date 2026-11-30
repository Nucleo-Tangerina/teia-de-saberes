import type { MetadataRoute } from "next";
import { SITE_URL, publishedArticles, solutions } from "./content";

const routes = [
  "",
  "/quem-somos",
  "/solucoes-educacionais",
  ...solutions.map((s) => s.href).filter((h) => !h.includes("#")),
  "/em-movimento",
  "/nossa-equipe",
  "/projetos",
  "/blog",
  "/contato",
  "/politica-de-privacidade",
  ...publishedArticles.map((a) => `/blog/${a.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  // built at deploy time, so the build date is when the pages last changed
  const lastModified = new Date();
  const dates = Object.fromEntries(publishedArticles.map((x) => [`/blog/${x.slug}`, new Date(x.date!)]));
  return routes.map((r) => ({ url: SITE_URL + r, lastModified: dates[r] ?? lastModified, priority: r ? 0.7 : 1 }));
}
