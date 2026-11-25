import type { MetadataRoute } from "next";
import { TERMINE } from "@/data/termine";
import { getArchivJahreFuerKacheln } from "@/lib/archiv";

// Notwendig für `output: "export"` (statischer Export für GitHub Pages).
export const dynamic = "force-static";

// Aus dem Build-Env (GitHub Actions) befüllt. Fallback bleibt Platzhalter,
// solange noch keine endgültige Domain feststeht.
const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const statisch = [
    "/",
    "/begegnung",
    "/aktuell",
    "/archiv",
    "/faq",
    "/kontakt",
    "/regelwerk",
    "/impressum",
    "/datenschutz",
  ];

  const archivJahre = getArchivJahreFuerKacheln().map((jahr) => `/archiv/${jahr}`);
  const termine = TERMINE.map((t) => `/termine/${t.slug}`);

  return [...statisch, ...archivJahre, ...termine].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));
}
