"use client";

import { useEffect, useId, useState } from "react";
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

function archivEintragKey(eintrag: ArchivEintrag, index: number): string {
  return `${eintrag.jahr}-${eintrag.datum}-${eintrag.titel ?? index}`;
}

function ArchivEintragKarte({
  eintrag,
  offen,
  onToggle,
}: {
  eintrag: ArchivEintrag;
  offen: boolean;
  onToggle: () => void;
}) {
  const detailsId = useId();

  return (
    <article className="rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] shadow-[var(--shadow-card)]">
      <button
        type="button"
        aria-expanded={offen}
        aria-controls={detailsId}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between gap-5 rounded-2xl p-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)]"
      >
        <span className="min-w-0">
          {eintrag.titel ? (
            <span
              role="heading"
              aria-level={3}
              className="display-title block text-2xl text-[color:var(--color-ink)]"
            >
              {eintrag.titel}
            </span>
          ) : null}
          <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[color:var(--color-ink-soft)]">
            {eintrag.datum ? <span>{eintrag.datum}</span> : null}
            {eintrag.art ? <span>{eintrag.art}</span> : null}
            {eintrag.ort ? <span>{eintrag.ort}</span> : null}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[color:var(--color-primary)] text-xl leading-none text-white"
        >
          {offen ? "−" : "+"}
        </span>
      </button>
      <div
        id={detailsId}
        aria-hidden={!offen}
        inert={!offen}
        className={`termin-card__details ${offen ? "termin-card__details--open" : ""}`}
      >
        <div className="termin-card__details-inner">
          <div className="px-6 pb-6">
            {eintrag.zusammenarbeit ? (
              <p className="mt-4 text-[color:var(--color-ink)]">
                <span className="font-semibold">In Zusammenarbeit mit:</span>{" "}
                {eintrag.zusammenarbeit}
              </p>
            ) : null}
            {eintrag.hinweise.map((hinweis, index) => (
              <p key={`${index}-${hinweis}`} className="mt-4 text-[color:var(--color-ink)]">
                <span className="font-semibold">Hinweis:</span> {hinweis}
              </p>
            ))}
            {eintrag.programm.length > 0 ? (
              <div className="mt-5">
                <h4 className="font-semibold text-[color:var(--color-ink)]">Programm</h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[color:var(--color-ink-soft)]">
                  {eintrag.programm.map((punkt) => <li key={punkt}>{punkt}</li>)}
                </ul>
              </div>
            ) : null}
            {eintrag.flyer || eintrag.materialien.length > 0 ? (
              <div className="mt-5">
                <h4 className="font-semibold text-[color:var(--color-ink)]">Material</h4>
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
          </div>
        </div>
      </div>
    </article>
  );
}

export function ArchivJahresrueckblick({ eintraege }: { eintraege: ArchivEintrag[] }) {
  const [vergangene, setVergangene] = useState<ArchivEintrag[] | null>(null);
  const [offeneEintraege, setOffeneEintraege] = useState<Set<string>>(() => new Set());
  const listeId = useId();

  useEffect(() => {
    const heute = heutigesDatumInBerlin();
    setVergangene(eintraege.filter((eintrag) => eintrag.endDatum <= heute));
  }, [eintraege]);

  if (vergangene === null) return null;
  const alleOffen =
    vergangene.length > 0 &&
    vergangene.every((eintrag, index) => offeneEintraege.has(archivEintragKey(eintrag, index)));

  function alleUmschalten() {
    if (alleOffen) {
      setOffeneEintraege(new Set());
      return;
    }
    setOffeneEintraege(
      new Set(vergangene.map((eintrag, index) => archivEintragKey(eintrag, index))),
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="display-title text-3xl text-[color:var(--color-ink)]">Rückblick</h2>
        {vergangene.length > 0 ? (
          <button
            type="button"
            aria-expanded={alleOffen}
            aria-controls={listeId}
            onClick={alleUmschalten}
            className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-[color:var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--color-primary)]"
          >
            <span aria-hidden="true">{alleOffen ? "−" : "+"}</span>
            {alleOffen ? "Alle zuklappen" : "Alle aufklappen"}
          </button>
        ) : null}
      </div>
      {vergangene.length === 0 ? (
        <p className="text-lg text-[color:var(--color-ink-soft)]">Rückblick folgt.</p>
      ) : (
        <div id={listeId} className="space-y-7">
          {vergangene.map((eintrag, index) => {
            const key = archivEintragKey(eintrag, index);
            return (
              <ArchivEintragKarte
                key={key}
                eintrag={eintrag}
                offen={offeneEintraege.has(key)}
                onToggle={() => {
                  setOffeneEintraege((aktuell) => {
                    const naechste = new Set(aktuell);
                    if (naechste.has(key)) naechste.delete(key);
                    else naechste.add(key);
                    return naechste;
                  });
                }}
              />
            );
          })}
        </div>
      )}
    </>
  );
}
