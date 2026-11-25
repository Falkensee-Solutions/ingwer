"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function ArchivGalerie({ fotos }: { fotos: string[] }) {
  const [ausgewaehlt, setAusgewaehlt] = useState<number | null>(null);

  useEffect(() => {
    if (ausgewaehlt === null) return;
    function schliessenBeiEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setAusgewaehlt(null);
      if (event.key === "ArrowRight") setAusgewaehlt((wert) => wert === null ? null : (wert + 1) % fotos.length);
      if (event.key === "ArrowLeft") setAusgewaehlt((wert) => wert === null ? null : (wert - 1 + fotos.length) % fotos.length);
    }
    window.addEventListener("keydown", schliessenBeiEscape);
    return () => window.removeEventListener("keydown", schliessenBeiEscape);
  }, [ausgewaehlt, fotos.length]);

  function weiter(richtung: number) {
    setAusgewaehlt((wert) => wert === null ? null : (wert + richtung + fotos.length) % fotos.length);
  }

  return (
    <>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {fotos.map((foto, index) => (
          <button
            type="button"
            key={foto}
            onClick={() => setAusgewaehlt(index)}
            aria-label={`Foto ${index + 1} groß anzeigen`}
            className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[color:var(--color-line)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)]"
          >
            <Image src={foto} alt="Foto aus dem Archiv" fill sizes="(max-width: 640px) 50vw, 33vw" className="object-cover" />
          </button>
        ))}
      </div>
      {ausgewaehlt !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto groß anzeigen"
          className="fixed inset-0 z-50 grid place-items-center bg-[color:var(--color-ink)]/95 p-4"
          onClick={() => setAusgewaehlt(null)}
        >
          <div className="relative h-[min(82vh,900px)] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <Image src={fotos[ausgewaehlt]} alt="Foto aus dem Archiv" fill sizes="100vw" className="object-contain" />
            <button
              type="button"
              aria-label="Schließen"
              onClick={() => setAusgewaehlt(null)}
              className="absolute right-0 top-0 grid h-11 w-11 place-items-center rounded-full bg-[color:var(--color-bg)] text-2xl text-[color:var(--color-ink)]"
            >
              ×
            </button>
            {fotos.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Vorheriges Foto"
                  onClick={() => weiter(-1)}
                  className="absolute left-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[color:var(--color-bg)] text-2xl text-[color:var(--color-ink)]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Nächstes Foto"
                  onClick={() => weiter(1)}
                  className="absolute right-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[color:var(--color-bg)] text-2xl text-[color:var(--color-ink)]"
                >
                  ›
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
