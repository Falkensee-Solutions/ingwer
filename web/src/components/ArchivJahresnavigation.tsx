"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ArchivJahrKandidat } from "@/lib/archiv";
import { getVergangeneArchivJahre } from "@/lib/archivDatum";

export function ArchivJahresnavigation({
  kandidaten,
  jahr,
  variante,
}: {
  kandidaten: ArchivJahrKandidat[];
  jahr?: string;
  variante: "kacheln" | "leiste";
}) {
  const [jahre, setJahre] = useState<string[] | null>(null);

  useEffect(() => {
    setJahre(getVergangeneArchivJahre(kandidaten));
  }, [kandidaten]);

  if (jahre === null || jahre.length === 0) return null;

  if (variante === "leiste") {
    return (
      <nav aria-label="Archivjahre" className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-base">
        {jahre.map((archivJahr, index) => (
          <span key={archivJahr} className="inline-flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">·</span> : null}
            <Link
              href={`/archiv/${archivJahr}`}
              aria-current={archivJahr === jahr ? "page" : undefined}
              className={
                archivJahr === jahr
                  ? "font-bold text-[color:var(--color-primary)] underline decoration-[color:var(--color-primary)] underline-offset-4"
                  : "text-[color:var(--color-ink)]"
              }
            >
              {archivJahr}
            </Link>
          </span>
        ))}
        <Link href="/archiv" className="ml-2 font-semibold text-[color:var(--color-primary)]">
          ← Alle Jahre
        </Link>
      </nav>
    );
  }

  return (
    <ul className="mt-10 grid gap-6 sm:grid-cols-3">
      {jahre.map((archivJahr) => (
        <li key={archivJahr}>
          <Link
            href={`/archiv/${archivJahr}`}
            className="block rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-8 text-2xl font-bold text-[color:var(--color-primary)] no-underline shadow-[var(--shadow-card)] hover:border-[color:var(--color-primary)]"
          >
            Archiv {archivJahr}
          </Link>
        </li>
      ))}
    </ul>
  );
}
