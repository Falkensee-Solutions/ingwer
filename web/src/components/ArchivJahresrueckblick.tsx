"use client";

import { useEffect, useState } from "react";
import { ArchivGalerie } from "./ArchivGalerie";
import type { ArchivEintrag } from "@/lib/archiv";

function heutigesDatumInBerlin(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function ArchivJahresrueckblick({ eintraege }: { eintraege: ArchivEintrag[] }) {
  const [vergangene, setVergangene] = useState<ArchivEintrag[] | null>(null);

  useEffect(() => {
    const heute = heutigesDatumInBerlin();
    setVergangene(eintraege.filter((eintrag) => eintrag.endDatum <= heute));
  }, [eintraege]);

  if (vergangene === null) return null;
  if (vergangene.length === 0) {
    return <p className="text-lg text-[color:var(--color-ink-soft)]">Rückblick folgt.</p>;
  }

  return (
    <div className="space-y-7">
      {vergangene.map((eintrag, index) => (
        <article
          key={`${eintrag.jahr}-${eintrag.datum}-${eintrag.titel ?? index}`}
          className="rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-card)]"
        >
          {eintrag.titel ? (
            <h2 className="display-title text-2xl text-[color:var(--color-ink)]">{eintrag.titel}</h2>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[color:var(--color-ink-soft)]">
            {eintrag.datum ? <p>{eintrag.datum}</p> : null}
            {eintrag.art ? <p>{eintrag.art}</p> : null}
            {eintrag.ort ? <p>{eintrag.ort}</p> : null}
          </div>
          {eintrag.zusammenarbeit ? (
            <p className="mt-4 text-[color:var(--color-ink)]">
              <span className="font-semibold">In Zusammenarbeit mit:</span> {eintrag.zusammenarbeit}
            </p>
          ) : null}
          {eintrag.programm.length > 0 ? (
            <div className="mt-5">
              <h3 className="font-semibold text-[color:var(--color-ink)]">Programm</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[color:var(--color-ink-soft)]">
                {eintrag.programm.map((punkt) => <li key={punkt}>{punkt}</li>)}
              </ul>
            </div>
          ) : null}
          {eintrag.flyer || eintrag.materialien.length > 0 ? (
            <div className="mt-5">
              <h3 className="font-semibold text-[color:var(--color-ink)]">Material</h3>
              <div className="mt-3 flex flex-wrap gap-3">
                {eintrag.flyer ? (
                  <a
                    href={eintrag.flyer}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-[color:var(--color-primary)] bg-[color:var(--color-primary)] px-5 py-3 font-semibold text-white no-underline hover:opacity-90"
                  >
                    Flyer ansehen
                  </a>
                ) : null}
                {eintrag.materialien.map((material) => (
                  <a
                    key={material.href}
                    href={material.href}
                    download
                    className="inline-flex items-center justify-center rounded-full border border-[color:var(--color-primary)] px-5 py-3 font-semibold text-[color:var(--color-primary)] no-underline hover:bg-[color:var(--color-primary-soft)]"
                  >
                    {material.name}
                  </a>
                ))}
              </div>
            </div>
          ) : null}
          {eintrag.fotos.length > 0 ? <ArchivGalerie fotos={eintrag.fotos} /> : null}
          {eintrag.fotosIntern ? (
            <a
              href={eintrag.fotosIntern}
              className="mt-5 inline-flex rounded-full border border-[color:var(--color-primary)] px-5 py-3 font-semibold text-[color:var(--color-primary)] underline-offset-4 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Weitere Fotos (nur für Teilnehmende)
            </a>
          ) : null}
        </article>
      ))}
    </div>
  );
}
