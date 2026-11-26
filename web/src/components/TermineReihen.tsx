"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { withBasePath } from "@/lib/basePath";
import type { TerminEintrag, TerminReihe } from "@/lib/termineMarkdown";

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

function datumAnzeigen(termin: TerminEintrag): string {
  const monat = termin.datum?.match(/^(\d{2})\.(\d{4})$/);
  if (monat) {
    const monthLabel = new Intl.DateTimeFormat("de-DE", {
      month: "long",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(Number(monat[2]), Number(monat[1]) - 1, 1)));
    return `${monthLabel[0].toLocaleUpperCase("de-DE")}${monthLabel.slice(1)} ${monat[2]}`;
  }
  return termin.datum ?? "";
}

function terminIstVergangen(termin: TerminEintrag, heute: string): boolean {
  return Boolean(termin.endDatum && termin.endDatum < heute);
}

function anmeldungHref(titel: string): string {
  const params = new URLSearchParams({ weg: "teilnehmen", termin: titel });
  return `/kontakt?${params.toString()}`;
}

function TerminKarte({
  termin,
  heute,
  istNaechster,
  zusammenarbeit,
}: {
  termin: TerminEintrag;
  heute: string;
  istNaechster: boolean;
  zusammenarbeit?: string;
}) {
  const [detailsGeoeffnet, setDetailsGeoeffnet] = useState(false);
  const detailsId = useId();
  const vergangen = terminIstVergangen(termin, heute);
  const istWerkstatt = termin.art?.toLocaleLowerCase("de-DE") === "werkstatt";
  const label = (() => {
    if (vergangen) return termin.art ? `${termin.art} · Rückblick` : "Rückblick";
    if (istWerkstatt) return "Werkstatt · Höhepunkt";
    return termin.art;
  })();
  const flyerPfad = termin.flyer?.startsWith("web/public/")
    ? `/${termin.flyer.slice("web/public/".length)}`
    : termin.flyer?.startsWith("/")
      ? termin.flyer
      : undefined;

  return (
    <article
      className={`termin-card ${
        vergangen
          ? "termin-card--past"
          : istWerkstatt
            ? "termin-card--werkstatt"
            : "termin-card--workshop"
      } ${istNaechster ? "termin-card--next" : ""} flex flex-col rounded-[16px] p-5 sm:p-6`}
    >
      {istNaechster ? (
        <span className="termin-card__next-label mb-3 self-start rounded-full px-3 py-1 text-xs font-bold">
          Nächster Termin →
        </span>
      ) : null}
      {label ? (
        <span className="termin-card__label text-xs font-semibold">
          {label}
        </span>
      ) : null}
      <p className="termin-card__date mt-3 leading-tight">
        {datumAnzeigen(termin)}
      </p>

      {termin.titel ? (
        <h3 className="termin-card__title mt-3 text-xl font-extrabold">
          {termin.titel}
        </h3>
      ) : null}

      <dl className="termin-card__meta mt-3 space-y-1.5 text-sm">
        {termin.zeit ? (
          <div className="termin-card__time">
            <dt className="inline font-semibold">Uhrzeit: </dt>
            <dd className="inline font-semibold">{termin.zeit}</dd>
          </div>
        ) : null}
        {termin.ort ? (
          <div className="termin-card__place">
            <dt className="inline font-semibold">Ort: </dt>
            <dd className="inline font-semibold">{termin.ort}</dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-4 flex flex-wrap gap-3">
        {!vergangen && termin.anmeldung && termin.titel ? (
          <Link
            href={anmeldungHref(termin.titel)}
            className={`termin-card__register inline-flex items-center rounded-full px-4 py-2 text-sm font-bold text-white no-underline ${istWerkstatt ? "termin-card__register--werkstatt" : ""}`}
          >
            Anmelden
          </Link>
        ) : null}
        {flyerPfad ? (
          <a
            href={withBasePath(flyerPfad)}
            target="_blank"
            rel="noopener noreferrer"
            className="termin-card__flyer inline-flex items-center px-2 py-2 text-sm font-semibold no-underline"
          >
            Flyer ansehen
          </a>
        ) : null}
      </div>

      <button
        type="button"
        aria-expanded={detailsGeoeffnet}
        aria-controls={detailsId}
        onClick={() => setDetailsGeoeffnet((geoeffnet) => !geoeffnet)}
        className="termin-card__details-toggle mt-3 self-start text-sm font-semibold"
      >
        Details {detailsGeoeffnet ? "ausblenden −" : "anzeigen +"}
      </button>
      <div
        id={detailsId}
        aria-hidden={!detailsGeoeffnet}
        className={`termin-card__details ${
          detailsGeoeffnet ? "termin-card__details--open" : ""
        }`}
      >
        <div className="termin-card__details-inner">
          <dl className="termin-card__detail-fields mt-4 space-y-3 text-sm leading-relaxed">
            {termin.programm.length > 0 ? (
              <div>
                <dt className="font-bold">Programm</dt>
                <dd>
                  <ul className="mt-1 list-disc space-y-1 pl-5">
                    {termin.programm.map((punkt) => (
                      <li key={punkt}>{punkt}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
            {termin.zielgruppe ? (
              <div>
                <dt className="inline font-bold">Zielgruppe: </dt>
                <dd className="inline">{termin.zielgruppe}</dd>
              </div>
            ) : null}
            {termin.hinweis ? (
              <div>
                <dt className="inline font-bold">Hinweis: </dt>
                <dd className="inline">{termin.hinweis}</dd>
              </div>
            ) : null}
            {termin.details ? (
              <div>
                <dt className="inline font-bold">Details: </dt>
                <dd className="inline">{termin.details}</dd>
              </div>
            ) : null}
            {zusammenarbeit ? (
              <div>
                <dt className="inline font-bold">In Zusammenarbeit mit: </dt>
                <dd className="inline">{zusammenarbeit}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </article>
  );
}

export function TermineReihen({ reihen }: { reihen: TerminReihe[] }) {
  const [heute, setHeute] = useState<string | null>(null);

  useEffect(() => {
    const aktualisiereDatum = () => setHeute(heutigesDatumInBerlin());
    aktualisiereDatum();
    const timer = window.setInterval(aktualisiereDatum, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const sichtbareReihen = reihen
    .map((reihe) => {
      const aktuellesDatum = heute;
      const komplettVergangen =
        aktuellesDatum !== null &&
        reihe.termine.every(
          (termin) =>
            termin.endDatum !== undefined &&
            terminIstVergangen(termin, aktuellesDatum)
        );
      const naechsterTermin = reihe.termine.find(
        (termin) =>
          !aktuellesDatum || !terminIstVergangen(termin, aktuellesDatum)
      );
      return { ...reihe, komplettVergangen, naechsterTermin };
    })
    .filter((reihe) => !reihe.komplettVergangen)
    .sort((a, b) => {
      if (!a.naechsterTermin?.startDatum) return 1;
      if (!b.naechsterTermin?.startDatum) return -1;
      return a.naechsterTermin.startDatum.localeCompare(b.naechsterTermin.startDatum);
    });
  const naechsterTermin =
    heute === null
      ? undefined
      : sichtbareReihen
          .flatMap((reihe) => reihe.termine)
          .reduce<TerminEintrag | undefined>((bisherigerNaechster, termin) => {
            if (
              !termin.startDatum ||
              terminIstVergangen(termin, heute)
            ) {
              return bisherigerNaechster;
            }
            if (
              !bisherigerNaechster?.startDatum ||
              termin.startDatum < bisherigerNaechster.startDatum
            ) {
              return termin;
            }
            return bisherigerNaechster;
          }, undefined);

  return (
    <section
      id="aktuelle-termine"
      aria-labelledby="aktuelle-termine-titel"
      className="bg-white"
    >
      <Container padding="lg">
        <h2
          id="aktuelle-termine-titel"
          className="text-xs font-bold uppercase tracking-[0.2em] text-[color:color-mix(in_srgb,var(--color-sage)_55%,var(--color-ink))]"
        >
          Aktuelle Termine
        </h2>
        <div className="mt-6 space-y-3">
          {sichtbareReihen.map((reihe, index) => (
            <details
              key={reihe.titel}
              open={index === 0}
              className="group rounded-2xl border border-[color:var(--color-line)] bg-white p-4 sm:p-5"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-2xl font-bold text-[color:var(--color-ink)] sm:text-3xl">
                    {reihe.titel}
                  </span>
                  {reihe.zusammenarbeit ? (
                    <span className="mt-2 block text-sm text-[color:var(--color-ink-soft)]">
                      In Zusammenarbeit mit: {reihe.zusammenarbeit}
                    </span>
                  ) : null}
                  {reihe.hinweis ? (
                    <span className="mt-2 block text-sm text-[color:var(--color-ink-soft)]">
                      {reihe.hinweis}
                    </span>
                  ) : null}
                </span>
                <span aria-hidden="true" className="faq-toggle mt-2" />
              </summary>
              <div className="mt-6">
                <ol className="termin-timeline">
                  {reihe.termine.map((termin, terminIndex) => (
                    <li
                      key={`${termin.datum}-${termin.titel ?? terminIndex}`}
                      className={`termin-timeline__item ${
                        terminIstVergangen(termin, heute ?? "0000-00-00")
                          ? "termin-timeline__item--past"
                          : termin === naechsterTermin
                            ? "termin-timeline__item--next"
                            : termin.art?.toLocaleLowerCase("de-DE") === "werkstatt"
                              ? "termin-timeline__item--werkstatt"
                              : "termin-timeline__item--workshop"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="termin-timeline__dot"
                      />
                      <TerminKarte
                        termin={termin}
                        heute={heute ?? "0000-00-00"}
                        istNaechster={termin === naechsterTermin}
                        zusammenarbeit={reihe.zusammenarbeit}
                      />
                    </li>
                  ))}
                </ol>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm font-medium text-[color:var(--color-ink-soft)]">
          Weitere Werkstätten für 2027 sind in Planung.
        </p>
      </Container>
    </section>
  );
}
