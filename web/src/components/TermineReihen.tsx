"use client";

import { useEffect, useState } from "react";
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
}: {
  termin: TerminEintrag;
  heute: string;
}) {
  const vergangen = terminIstVergangen(termin, heute);
  const flyerPfad = termin.flyer?.startsWith("web/public/")
    ? `/${termin.flyer.slice("web/public/".length)}`
    : termin.flyer?.startsWith("/")
      ? termin.flyer
      : undefined;

  return (
    <article
      className={`relative ml-3 rounded-2xl border p-5 shadow-[var(--shadow-card)] sm:ml-5 sm:p-6 ${
        vergangen
          ? "border-[color:var(--color-line)] bg-[color:var(--color-bg-deep)] opacity-65"
          : termin.art === "Werkstatt"
            ? "border-[color:var(--color-accent)]/50 bg-[color:var(--color-accent-soft)]/45"
            : "border-[color:var(--color-line)] bg-[color:var(--color-surface)]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute -left-[1.65rem] top-6 h-3 w-3 rounded-full border-2 border-[color:var(--color-bg)] sm:-left-[2.15rem] ${
          termin.art === "Werkstatt"
            ? "bg-[color:var(--color-accent)]"
            : "bg-[color:var(--color-primary)]"
        }`}
      />
      <div className="flex flex-wrap items-center gap-2">
        {termin.art ? (
          <span className="rounded-full bg-[color:var(--color-primary-soft)] px-3 py-1 text-xs font-semibold text-[color:var(--color-primary-ink)]">
            {termin.art}
          </span>
        ) : null}
        <span className="text-sm font-semibold text-[color:var(--color-ink-soft)]">
          {datumAnzeigen(termin)}
        </span>
        {vergangen ? (
          <span className="rounded-full bg-[color:var(--color-surface-alt)] px-3 py-1 text-xs font-semibold text-[color:var(--color-ink-muted)]">
            Rückblick
          </span>
        ) : null}
      </div>

      {termin.titel ? (
        <h3 className="mt-3 text-xl font-bold text-[color:var(--color-ink)]">
          {termin.titel}
        </h3>
      ) : null}

      <dl className="mt-3 space-y-1.5 text-sm text-[color:var(--color-ink-soft)]">
        {termin.zeit ? (
          <div><dt className="inline font-semibold">Uhrzeit: </dt><dd className="inline">{termin.zeit}</dd></div>
        ) : null}
        {termin.ort ? (
          <div><dt className="inline font-semibold">Ort: </dt><dd className="inline">{termin.ort}</dd></div>
        ) : null}
        {termin.zielgruppe ? (
          <div><dt className="inline font-semibold">Zielgruppe: </dt><dd className="inline">{termin.zielgruppe}</dd></div>
        ) : null}
      </dl>

      {termin.programm.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Programm">
          {termin.programm.map((punkt) => (
            <li
              key={punkt}
              className="rounded-full border border-[color:var(--color-line)] bg-[color:var(--color-bg)] px-3 py-1 text-xs text-[color:var(--color-ink-soft)]"
            >
              {punkt}
            </li>
          ))}
        </ul>
      ) : null}

      {termin.details ? (
        <p className="mt-4 text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
          {termin.details}
        </p>
      ) : null}
      {termin.hinweis ? (
        <p className="mt-4 rounded-lg bg-[color:var(--color-bg)]/80 px-3.5 py-2.5 text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
          {termin.hinweis}
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-3">
        {!vergangen && termin.anmeldung && termin.titel ? (
          <Link
            href={anmeldungHref(termin.titel)}
            className="inline-flex items-center rounded-full bg-[color:var(--color-accent)] px-4 py-2 text-sm font-bold text-white no-underline hover:bg-[color:var(--color-accent-hover)]"
          >
            Anmelden
          </Link>
        ) : null}
        {flyerPfad ? (
          <a
            href={withBasePath(flyerPfad)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-[color:var(--color-primary)] px-4 py-2 text-sm font-semibold text-[color:var(--color-primary)] no-underline hover:bg-[color:var(--color-primary-soft)]"
          >
            Flyer ansehen
          </a>
        ) : null}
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

  return (
    <section
      id="aktuelle-termine"
      aria-labelledby="aktuelle-termine-titel"
      className="border-y border-[color:var(--color-line)] bg-[color:var(--color-bg-deep)]"
    >
      <Container padding="lg">
        <h2
          id="aktuelle-termine-titel"
          className="display-title text-3xl text-[color:var(--color-ink)] sm:text-4xl"
        >
          Aktuelle Termine
        </h2>
        <div className="mt-8 space-y-5">
          {sichtbareReihen.map((reihe, index) => (
            <details
              key={reihe.titel}
              open={index === 0}
              className="group rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-5 sm:p-7"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-xl font-bold text-[color:var(--color-ink)]">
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
                <span
                  aria-hidden="true"
                  className="mt-1 text-[color:var(--color-ink-muted)] transition-transform group-open:rotate-180"
                >
                  ▾
                </span>
              </summary>
              <div className="mt-6 border-l-2 border-dashed border-[color:var(--color-line)] pl-5 sm:pl-7">
                <div className="space-y-4">
                  {reihe.termine.map((termin, terminIndex) => (
                    <TerminKarte
                      key={`${termin.datum}-${termin.titel ?? terminIndex}`}
                      termin={termin}
                      heute={heute ?? "0000-00-00"}
                    />
                  ))}
                </div>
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
