"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const PLATZHALTER = [0, 1, 2];

export function ArchivDiashow({ fotos }: { fotos: string[] }) {
  const [aktuell, setAktuell] = useState(0);
  const touchStart = useRef<number | null>(null);
  const anzahl = fotos.length || PLATZHALTER.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAktuell((wert) => (wert + 1) % anzahl);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [anzahl]);

  function weiter(richtung: number) {
    setAktuell((wert) => (wert + richtung + anzahl) % anzahl);
  }

  return (
    <section aria-label="Foto-Diashow" className="mx-auto max-w-[68.75rem] px-4 sm:px-6 lg:px-8">
      <div
        className="relative touch-pan-y overflow-hidden rounded-[2rem] border border-[color:var(--color-line)] bg-[color:var(--color-surface-alt)]"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const ende = event.changedTouches[0]?.clientX;
          if (touchStart.current !== null && ende !== undefined && Math.abs(ende - touchStart.current) > 40) {
            weiter(ende < touchStart.current ? 1 : -1);
          }
          touchStart.current = null;
        }}
      >
        <div className="relative aspect-[16/7] min-h-56">
          {fotos.length > 0 ? fotos.map((foto, index) => (
            <div
              key={foto}
              aria-hidden={index !== aktuell}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === aktuell ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image src={foto} alt="Foto aus dem Archiv" fill sizes="100vw" className="object-cover" />
            </div>
          )) : PLATZHALTER.map((platzhalter, index) => (
            <div
              key={platzhalter}
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === aktuell ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className={`absolute -left-[8%] -top-[55%] h-[150%] w-[56%] rounded-[48%] bg-[color:var(--color-sage-soft)] ${
                  index === 1 ? "rotate-12" : "-rotate-12"
                }`}
              />
              <div
                className={`absolute -bottom-[70%] right-[4%] h-[150%] w-[48%] rounded-[48%] bg-[color:var(--color-lavender-soft)] ${
                  index === 2 ? "-rotate-12" : "rotate-12"
                }`}
              />
              <div className="absolute left-[42%] top-[25%] h-[42%] w-[18%] rounded-full bg-[color:var(--color-sunny-soft)]" />
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Vorheriges Foto"
          onClick={() => weiter(-1)}
          className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[color:var(--color-line)] bg-[color:var(--color-bg)] text-2xl text-[color:var(--color-ink)] shadow-[var(--shadow-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)]"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Nächstes Foto"
          onClick={() => weiter(1)}
          className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[color:var(--color-line)] bg-[color:var(--color-bg)] text-2xl text-[color:var(--color-ink)] shadow-[var(--shadow-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--color-primary)]"
        >
          ›
        </button>
      </div>
    </section>
  );
}
