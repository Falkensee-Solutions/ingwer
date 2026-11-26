import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { CTASection } from "@/components/CTASection";
import { getTerminReihen } from "@/lib/termineMarkdown";

export const metadata: Metadata = {
  title: "Werkstatt planen",
};

const SCHRITTE = [
  {
    titel: "Kennenlernen",
    text: "Wir sprechen über Ihre Gruppe, Ihre Ziele und Ihre Wünsche.",
  },
  {
    titel: "Gemeinsam planen",
    text: "Ein Team aus katholischer, evangelischer und muslimischer Perspektive plant die Werkstatt mit Ihnen.",
  },
  {
    titel: "Vorbereitende Workshops",
    text: "Die Teilnehmenden lernen andere religiöse Traditionen und das eigene Dialogverständnis kennen.",
  },
  {
    titel: "Die Werkstatt",
    text: "Mehrere Tage gemeinsames Leben, Gespräche, religiöse Praxis und ein gemeinsames Werkstattprodukt.",
  },
  {
    titel: "Auswertung",
    text: "Wir werten die Werkstatt gemeinsam aus.",
  },
];

export default function WerkstattPlanenPage() {
  const partner = getTerminReihen()
    .map((reihe) => reihe.zusammenarbeit)
    .filter((name): name is string => Boolean(name));

  return (
    <>
      <Hero
        titel="Werkstatt planen"
        claim="Gemeinsam eine Interreligiöse Werkstatt gestalten"
        centered
        lead="Sie möchten mit Ihrer Gemeinde, Schule, Hochschule oder Einrichtung eine Interreligiöse Werkstatt durchführen? Wir begleiten Sie von der ersten Idee bis zur Durchführung."
        ctas={[{ href: "/kontakt?weg=institution", label: "Anfrage stellen", variant: "primary" }]}
      />

      <Container padding="lg">
        <section aria-labelledby="fuer-wen-titel">
          <SectionHeader titel="Für wen?" />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[color:var(--color-ink-soft)]">
            Gemeinden, Kirchen, Moscheevereine, Jugendgruppen, Schulen, Hochschulen, Ausbildungsstätten und weitere Einrichtungen, die Begegnung zwischen christlichen und muslimischen Menschen ermöglichen möchten.
          </p>
        </section>

        <section className="mt-16" aria-labelledby="ablauf-titel">
          <SectionHeader titel="So läuft eine Kooperation ab" />
          <ol className="relative mt-10 grid gap-5 md:grid-cols-5">
            <li aria-hidden="true" className="absolute left-[9%] right-[9%] top-8 hidden h-px bg-[color:var(--color-line)] md:block" />
            {SCHRITTE.map((schritt, index) => (
              <li key={schritt.titel} className="relative">
                <div className="relative z-10 flex items-center md:block">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-[color:var(--color-bg)] bg-[color:var(--color-primary)] text-lg font-bold text-white md:mx-auto">
                    {index + 1}
                  </span>
                  <div className="ml-5 md:ml-0 md:mt-5 md:text-center">
                    <h3 className="text-xl font-bold">{schritt.titel}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
                      {schritt.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <section aria-labelledby="mitbringen-titel">
            <h2 id="mitbringen-titel" className="text-2xl font-bold">Was wir mitbringen</h2>
            <ul className="mt-5 space-y-3 text-[color:var(--color-ink-soft)]">
              <li>Erfahrung aus unserem Pilotprojekt 2025</li>
              <li>Ein interreligiöses Team (katholisch, evangelisch, muslimisch)</li>
              <li>Ein erprobtes Regelwerk für den Dialog → <a href="/regelwerk">Zum Regelwerk</a></li>
              <li>Begleitung bei Planung, Programm und Durchführung</li>
            </ul>
          </section>

          <section aria-labelledby="gut-zu-wissen-titel">
            <h2 id="gut-zu-wissen-titel" className="text-2xl font-bold">Gut zu wissen</h2>
            <ul className="mt-5 space-y-3 text-[color:var(--color-ink-soft)]">
              <li>Empfohlene Gruppengröße: etwa 18 bis 21 Teilnehmende</li>
              <li>Für eine erste Werkstatt empfehlen wir einen Vorlauf von mehreren Monaten.</li>
            </ul>
          </section>
        </div>

        {partner.length > 0 ? (
          <section className="mt-16" aria-labelledby="partner-titel">
            <h2 id="partner-titel" className="text-2xl font-bold">Bisher in Zusammenarbeit mit</h2>
            <ul className="mt-5 space-y-2 text-[color:var(--color-ink-soft)]">
              {partner.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <CTASection
          titel="Interesse geweckt?"
          text=""
          primaryCta={{ href: "/kontakt?weg=institution", label: "Anfrage stellen" }}
        />
      </Container>
    </>
  );
}
