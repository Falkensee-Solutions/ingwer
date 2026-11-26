import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { TermineReihen } from "@/components/TermineReihen";
import { getTerminReihen } from "@/lib/termineMarkdown";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Interreligiöse Werkstatt",
  description: SITE.description,
};

const KERNINHALTE = [
  {
    titel: "Mehrtägigkeit",
    text: "Dialog braucht Zeit. Deshalb finden Werkstätten über mehrere Tage statt.",
    symbol: "symbol-berge-1.svg",
    blob: "lilac",
  },
  {
    titel: "Interreligiöse Zimmer",
    text: "In einem vertrauensvollen Rahmen tauschen sich die Teilnehmenden auch außerhalb des Seminarraums über Glaubenserfahrungen aus.",
    symbol: "symbol-sofa.svg",
    blob: "orange",
  },
  {
    titel: "Sichtbare religiöse und spirituelle Praxis",
    text: "Gebet, Stille, Besinnung, Rituale, Speiseregeln und religiöse Alltagspraktiken werden sichtbar praktiziert.",
    symbol: "symbol-kerzen.svg",
    blob: "turquoise",
  },
];

const FAQ = [
  {
    frage: "Warum heißt das Format „Werkstatt“?",
    antwort: (
      <>
        Der Name ist bei uns Programm: In einer Werkstatt wird gemeinsam gearbeitet,
        ausprobiert und gestaltet. Am letzten Tag stellen wir in einem eigenen
        „Werkstattprodukt“ vor, was wir erarbeitet haben. Der Weg dorthin ist aber das
        eigentliche Herzstück. Es geht nicht um ein perfektes Endergebnis, sondern um
        den kreativen und bereichernden Prozess in einer interreligiösen Gruppe.
      </>
    ),
  },
  {
    frage: "Wie wird das Gelingen des Dialogs gewährleistet?",
    antwort: (
      <>
        Ausgehend von unseren Erfahrungen im interreligiösen Dialog haben wir ein
        Regelwerk erarbeitet.
        <p className="mt-3">
          <Link href="/regelwerk">Zum Regelwerk</Link>
        </p>
      </>
    ),
  },
  {
    frage: "Muss ich besonders religiös sein oder viel über meinen eigenen Glauben wissen?",
    antwort: (
      <>
        Nein, überhaupt nicht. Niemand muss bei uns ein Theologiestudium absolviert
        haben oder als Experte für die eigene Religion auftreten. Du sprichst immer nur
        aus deiner persönlichen Perspektive mit all deinen Fragen, Erfahrungen und
        Gedanken. Es gibt keinen Druck, eine ganze Glaubensgemeinschaft vertreten zu
        müssen.
      </>
    ),
  },
  {
    frage: "Welche Religionen/Konfessionen sind beteiligt?",
    antwort: (
      <>
        <p>
          Unsere Werkstätten werden von evangelischer, katholischer und muslimischer
          Seite veranstaltet. Willkommen sind aber Menschen aller dialogoffenen
          Weltanschauungen.
        </p>
        <p className="mt-3">
          In unseren Werkstätten kommen Vertreterinnen und Vertreter aus dem
          Christentum (evangelisch und römisch-katholisch) sowie dem Islam zusammen. Wir
          freuen uns über diese Vielfalt und den gegenseitigen Austausch.
        </p>
      </>
    ),
  },
  {
    frage: "Kann ich auch teilnehmen, wenn ich keiner Gemeinde angehöre?",
    antwort:
      "Ja, die Teilnahme setzt keine Mitgliedschaft in einer Kirche, Moschee oder spezifischen Gemeinde voraus. Jede und jeder Interessierte ist herzlich willkommen.",
  },
  {
    frage: "Welche Verpflegung gibt es?",
    antwort:
      "Für das leibliche Wohl sorgen wir natürlich. Die Verpflegung ist in der Regel vegetarisch oder pescetarisch, sodass für alle etwas dabei ist. Falls du Lebensmittelunverträglichkeiten oder spezielle Ernährungswünsche hast, gib uns einfach vorher Bescheid – wir finden eine Lösung.",
  },
  {
    frage: "Was kostet eine Teilnahme?",
    antwort:
      "Der genaue Beitrag hängt von der jeweiligen Veranstaltung ab. In der Regel liegt der Teilnehmendenbeitrag bei etwa 30 Euro pro Person.",
  },
  {
    frage: "Wie kann ich mich anmelden?",
    antwort: (
      <>
        Die Anmeldung ist ganz unkompliziert: Nutze einfach unser Kontaktformular, um
        deinen Platz zu sichern.
      </>
    ),
  },
  {
    frage: "Bekomme ich eine Teilnahmebestätigung oder ein Teilnahmezertifikat?",
    antwort:
      "Ja, sehr gerne stellen wir dir nach der Teilnahme eine entsprechende Bestätigung bzw. ein Zertifikat aus.",
  },
];

export default function Home() {
  const reihen = getTerminReihen();

  return (
    <>
      <Hero
        titel="Interreligiöse Werkstatt"
        logo={{
          src: "/brand/logo-farbig-quer-strich-bunt.svg",
          alt: "Interreligiöse Werkstatt – Lernen durch Begegnung",
        }}
        image={{
          src: "/brand/illustration-begegnung-breit.webp",
          alt: "Illustration: Menschen begegnen sich auf Brückenbögen",
        }}
        lead={
          <>
            <p>
              Die Interreligiöse Werkstatt ist ein Bildungsformat von Forum Dialog e.V.
              für junge Menschen mit evangelischen, katholischen oder muslimischen
              Hintergründen. Gleichzeitig sind alle interessierten Menschen mit einer
              dialogoffenen Weltanschauung willkommen.
            </p>
            <p>
              Im Mittelpunkt steht eine mehrtägige Exkursion. Das Ziel hierbei ist das
              gegenseitige Kennenlernen, wertschätzende Gespräche im geschützten Raum,
              das Teilen von Mahlzeiten und Zimmern sowie die Arbeit an einem
              interreligiös-kreativen Projekt, bei dem der Dialog greifbar wird.
            </p>
          </>
        }
        ctas={[
          {
            href: "#aktuelle-termine",
            label: "Termine & Teilnahme",
            variant: "primary",
          },
          {
            href: "/werkstatt-planen",
            label: "Werkstatt planen",
            variant: "ghost",
          },
        ]}
        textLink={{ href: "#konzept", label: "Mehr über das Format" }}
      />

      <section aria-labelledby="traeger-titel">
        <Container padding="md">
          <h2
            id="traeger-titel"
            className="eyebrow text-center"
          >
            Träger
          </h2>
          <div className="mx-auto mt-5 flex h-24 w-full max-w-56 items-center justify-center rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-bg)] px-6 py-4">
            <Image
              src="/logos/forum-dialog.png"
              alt="Forum Dialog e.V."
              width={192}
              height={80}
              unoptimized
              className="h-full w-full object-contain"
            />
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="kooperationspartner-titel"
        className="border-y border-[color:var(--color-line)]/70 bg-[color:var(--color-surface)]"
      >
        <Container padding="md">
          <h2 id="kooperationspartner-titel" className="eyebrow text-center">
            Kooperationspartner
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { src: "/logos/ekbo.svg", alt: "EKBO" },
              {
                src: "/logos/erzbistum-berlin-quer.svg",
                alt: "Erzbistum Berlin",
              },
              {
                src: "/logos/house-of-one-farbig.svg",
                alt: "House of One (HoO)",
              },
            ].map((partner) => (
              <li
                key={partner.src}
                className="flex h-24 items-center justify-center rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-bg)] px-6 py-4"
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
        </Container>
      </section>

      <TermineReihen reihen={reihen} />

      <section id="konzept" aria-labelledby="konzept-titel">
        <Container
          padding="lg"
          className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_16rem]"
        >
          <div className="order-last md:order-first">
            <h2
              id="konzept-titel"
              className="display-title text-3xl text-[color:var(--color-ink)] sm:text-4xl"
            >
              Das Konzept
            </h2>
            <p className="section-lead mt-4 text-lg leading-relaxed text-[color:var(--color-ink)]">
              Dialog entsteht in der persönlichen Begegnung
            </p>
            <div className="mt-7 max-w-3xl space-y-4 text-lg leading-relaxed text-[color:var(--color-ink-soft)]">
              <p>
                Durch Menschen, ihren Alltag und ihre gelebte Spiritualität lernen wir
                Religionen kennen. Interreligiöser Dialog entwickelt sich dort, wo
                Menschen einander in und mit ihrer religiösen Identität wahrnehmen.
              </p>
              <p>
                Im Rahmen der Interreligiösen Werkstatt kommt es zu Begegnungen, die
                einen authentischen Austausch ermöglichen. Die Einzigartigkeit der
                eigenen Perspektive soll dabei erkundet und greifbar gemacht werden.
                Dialog ist dann die Erfahrung, das Eigene im Anderen zu erkennen.
              </p>
            </div>
          </div>
          <div className="relative order-first mx-auto grid h-36 w-36 place-items-center md:order-last md:h-60 md:w-60">
            <div
              aria-hidden="true"
              className="concept-dove-blob absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 md:h-52 md:w-52"
            />
            <Image
              src="/brand/symbole/symbol-taube.svg"
              alt=""
              width={200}
              height={200}
              aria-hidden="true"
              className="relative z-10 h-[110px] w-[110px] md:h-[200px] md:w-[200px]"
              unoptimized
            />
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="kerninhalte-titel"
        className="border-y border-[color:var(--color-line)] bg-[color:var(--color-bg-deep)]"
      >
        <Container padding="lg">
          <h2
            id="kerninhalte-titel"
            className="display-title text-3xl text-[color:var(--color-ink)] sm:text-4xl"
          >
            Die Kerninhalte
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {KERNINHALTE.map(({ titel, text, symbol, blob }) => (
              <li
                key={titel}
                className="rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-card)]"
              >
                <span className={`core-symbol-blob core-symbol-blob--${blob} mb-5`}>
                  <Image
                    src={`/brand/symbole/${symbol}`}
                    alt=""
                    width={44}
                    height={44}
                    aria-hidden="true"
                    unoptimized
                    className="h-[70%] w-[70%] object-contain"
                  />
                </span>
                <h3 className="text-lg font-bold text-[color:var(--color-ink)]">
                  {titel}
                </h3>
                <p className="mt-3 leading-relaxed text-[color:var(--color-ink-soft)]">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="format-titel">
        <Container padding="lg">
          <h2
            id="format-titel"
            className="display-title text-3xl text-[color:var(--color-ink)] sm:text-4xl"
          >
            Das Format
          </h2>
          <p className="format-intro-highlight mt-4">
            Die Interreligiöse Werkstatt führt Gruppen verschiedener Institutionen und
            Glaubensrichtungen zusammen. Sie bildet den Höhepunkt des Projektes im
            Anschluss an die vorbereitenden Workshops.
          </p>
          <div className="format-copy mt-7 space-y-4 text-lg leading-relaxed text-[color:var(--color-ink-soft)]">
            <p>
              Teilnehmende verbringen mehrere Tage miteinander, teilen
              Alltagssituationen, erleben religiöse und spirituelle Praxis nebeneinander
              und kommen über Glauben, Weltanschauung, Werte und gesellschaftliche
              Verantwortung ins Gespräch.
            </p>
            <p>
              Das Format schafft Nähe, ohne Unterschiede aufzulösen. Was vorher
              abstrakt war, wird konkret. In einem geschützten Rahmen kann jeder
              Teilnehmende offen seine eigene Perspektive einbringen.
            </p>
            <p>
              Die Interreligiöse Werkstatt steht dabei in der Tradition der
              interreligiösen Bildung. Diese versucht sie zu vertiefen und stellt
              gleichsam Ansätze der Erfahrungs- und Erlebnispädagogik in den
              Vordergrund. Die Interreligiöse Werkstatt begreift Begegnung als Form von
              Bildung.
            </p>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="faq-titel"
        className="border-t border-[color:var(--color-line)] bg-[color:var(--color-bg-deep)]"
      >
        <Container
          padding="lg"
          className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10"
        >
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-start lg:justify-start">
              <h2
                id="faq-titel"
                className="display-title text-3xl text-[color:var(--color-ink)] sm:text-4xl"
              >
                FAQ
              </h2>
              <span className="faq-tea-blob" aria-hidden="true">
                <Image
                  src="/brand/symbole/symbol-teeglas.svg"
                  alt=""
                  width={180}
                  height={180}
                  unoptimized
                  className="h-[80px] w-[80px] object-contain lg:h-[180px] lg:w-[180px]"
                />
              </span>
            </div>
            <p className="mt-4 lg:mt-6">
              <Link href="/kontakt?weg=teilnehmen">Zum Kontaktformular</Link>
            </p>
          </aside>
          <div>
            <div className="border-t border-[color:var(--color-line)]">
              {FAQ.map(({ frage, antwort }) => (
                <details
                  key={frage}
                  className="group border-b border-[color:var(--color-line)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-[color:var(--color-ink)] [&::-webkit-details-marker]:hidden">
                    {frage}
                    <span
                      aria-hidden="true"
                      className="faq-toggle"
                    />
                  </summary>
                  <div className="pb-5 leading-relaxed text-[color:var(--color-ink-soft)]">
                    {typeof antwort === "string" ? <p>{antwort}</p> : antwort}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
