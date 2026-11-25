import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { getTerminReihen } from "@/lib/termineMarkdown";
import { KontaktFormular } from "./KontaktFormular";

export const metadata: Metadata = {
  title: "Kontakt",
};

export default function KontaktPage() {
  const termine = getTerminReihen()
    .flatMap((reihe) => reihe.termine)
    .filter((termin) => termin.anmeldung && termin.titel)
    .map((termin) => termin.titel as string);

  return (
    <>
      <Hero
        titel="Anfrage per Mail"
        claim="Das Formular öffnet Ihr E-Mail-Programm mit einer vorbereiteten Nachricht. Es werden keine Daten auf dieser Website gespeichert."
      />

      <Container padding="lg">
        <KontaktFormular termine={termine} />
      </Container>
    </>
  );
}
