import type { MetadataRoute } from "next";
import { SITE_URL, solutions } from "./content";

const routes = [
  "",
  "/quem-somos",
  "/solucoes-educacionais",
  ...solutions.map((s) => s.href).filter((h) => !h.includes("#")),
  "/nossa-equipe",
  "/projetos",
  "/contato",
  "/politica-de-privacidade",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // built at deploy time, so the build date is when the pages last changed
  const lastModified = new Date();
  return routes.map((r) => ({ url: SITE_URL + r, lastModified, priority: r ? 0.7 : 1 }));
}
