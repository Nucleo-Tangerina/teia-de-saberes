import type { Metadata } from "next";
import { SITE_URL } from "./content";

export const SITE_NAME = "Teia de Saberes";
export const ogBase = { type: "website", locale: "pt_BR", siteName: SITE_NAME } as const;

/** Page metadata: page openGraph replaces the layout's (shallow merge), so it repeats the base fields. */
export function pageMeta(path: string, title: string, description: string, image = "/logo.png"): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { ...ogBase, title, description, url: path, images: [image] },
  };
}

export const org = { "@type": "EducationalOrganization", name: SITE_NAME, url: SITE_URL };

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

/** schema.org Service for a solution page. */
export function serviceLd(path: string, name: string, description: string, serviceType: string) {
  return { "@type": "Service", name, description, serviceType, url: SITE_URL + path, provider: org, areaServed: { "@type": "Country", name: "Brasil" } };
}
