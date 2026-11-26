import type { ArchivJahrKandidat } from "./archiv";

export function heutigesDatumInBerlin(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function getVergangeneArchivJahre(
  kandidaten: ArchivJahrKandidat[],
  heute = heutigesDatumInBerlin(),
): string[] {
  return [
    ...new Set(
      kandidaten
        .filter((kandidat) => kandidat.endDatum < heute)
        .map((kandidat) => kandidat.jahr),
    ),
  ].sort((a, b) => b.localeCompare(a));
}
