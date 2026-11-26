import type { MetadataRoute } from "next";

// Notwendig für `output: "export"` (statischer Export für GitHub Pages).
export const dynamic = "force-static";

// Aus dem Build-Env (GitHub Actions) befüllt. Fallback bleibt Platzhalter,
// solange noch keine endgültige Domain feststeht.
const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const seiten = [
    "/",
    "/werkstatt-planen",
    "/archiv",
    "/archiv/2025",
    "/archiv/2026",
    "/archiv/2027",
    "/ueber-uns",
    "/kontakt",
    "/regelwerk",
    "/impressum",
    "/datenschutz",
  ];

  return seiten.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));
}
