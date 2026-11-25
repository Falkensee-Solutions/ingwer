import Link from "next/link";
import { FOOTER_NAV } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-[color:var(--color-line)]/80 bg-[color:var(--color-bg-deep)]">
      <div className="mx-auto w-full max-w-[72rem] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="text-[1.35rem] font-extrabold uppercase leading-tight tracking-[-0.015em] text-[color:var(--color-ink)]">
              Interreligiöse Werkstatt
            </p>
            <p className="script-claim mt-1 text-base text-[color:var(--color-primary)]">
              Lernen durch Begegnung
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
              Ein Projekt von Forum Dialog e.V. in Kooperation mit EKBO, Erzbistum Berlin und House of One.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
              Gefördert durch die Senatsverwaltung für Kultur und Gesellschaftlichen Zusammenhalt
            </p>
            <p className="mt-2 text-sm text-[color:var(--color-ink-muted)]">
              [Förderlogo hier ergänzen]
            </p>
          </div>

          <div>
            <p className="eyebrow">Kontakt</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="mailto:werkstatt@forumdialog.org" className="text-[color:var(--color-primary)]">
                  E-Mail: werkstatt@forumdialog.org
                </a>
              </li>
              <li className="text-[color:var(--color-ink-soft)]">
                Instagram:{" "}
                <a
                  href="https://www.instagram.com/werkstatt_forumdialog/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[color:var(--color-primary)]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
                  </svg>
                  werkstatt_forumdialog
                </a>
              </li>
              <li className="text-[color:var(--color-ink-soft)]">
                Standort: Anton-Wilhelm-Amo-Str. 34, 10117 Berlin
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Mehr</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[color:var(--color-primary)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-[color:var(--color-line)]/60 pt-6 text-xs leading-relaxed text-[color:var(--color-ink-muted)]">
          © 2026 Forum Dialog e.V. – Interreligiöse Werkstatt. Alle Inhalte vorbehaltlich juristischer Prüfung.
        </p>
      </div>
    </footer>
  );
}
