import Link from "next/link";
import Image from "next/image";
import { FOOTER_NAV } from "@/lib/site";

const KOOPERATIONSPARTNER = [
  { src: "/logos/ekbo.svg", alt: "EKBO" },
  {
    src: "/logos/erzbistum-berlin-quer.svg",
    alt: "Erzbistum Berlin",
  },
  {
    src: "/logos/house-of-one-farbig.svg",
    alt: "House of One (HoO)",
  },
];

export function Footer() {
  return (
    <footer className="site-footer mt-24 border-t border-[color:var(--color-line)] bg-[color:var(--color-bg)]">
      <div className="mx-auto w-full max-w-[68.75rem] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:gap-12">
          <section>
            <p className="eyebrow">Veranstalter</p>
            <div className="mt-4 flex h-20 items-center justify-start">
              <Image
                src="/logos/forum-dialog.png"
                alt="Forum Dialog e.V."
                width={192}
                height={80}
                unoptimized
                className="h-full w-full max-w-48 object-contain object-left"
              />
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
              Ein Projekt von Forum Dialog e.V. in Kooperation mit EKBO, Erzbistum Berlin und House of One.
            </p>
          </section>

          <section>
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
                  href="https://www.instagram.com/interreligioese_werkstatt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[color:var(--color-primary)]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
                  </svg>
                  interreligioese_werkstatt
                </a>
              </li>
              <li className="text-[color:var(--color-ink-soft)]">
                Standort: Anton-Wilhelm-Amo-Str. 34, 10117 Berlin
              </li>
            </ul>
          </section>

          <section>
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
          </section>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <section className="sm:col-span-2 lg:col-span-3">
            <p className="eyebrow">Kooperationspartner</p>
            <ul className="mt-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3">
              {KOOPERATIONSPARTNER.map((partner) => (
                <li
                  key={partner.src}
                  className="flex h-16 items-center justify-center rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-5 py-2"
                >
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    width={192}
                    height={80}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          </section>

          <section>
            <p className="eyebrow">Förderung</p>
            <div className="mt-4 flex h-16 items-center justify-center rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-5 py-2">
              <Image
                src="/logos/senat-berlin.png"
                alt="Gefördert durch die Senatsverwaltung für Kultur und Gesellschaftlichen Zusammenhalt"
                width={192}
                height={80}
                unoptimized
                className="h-full w-[85%] object-contain"
              />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[color:var(--color-ink-muted)]">
              Gefördert durch die Senatsverwaltung für Kultur und Gesellschaftlichen Zusammenhalt
            </p>
          </section>
        </div>

        <p className="mt-12 border-t border-[color:var(--color-line)] pt-6 text-xs leading-relaxed text-[color:var(--color-ink-muted)]">
          © 2026 Forum Dialog e.V. – Interreligiöse Werkstatt. Alle Inhalte vorbehaltlich juristischer Prüfung.
        </p>
      </div>
    </footer>
  );
}
