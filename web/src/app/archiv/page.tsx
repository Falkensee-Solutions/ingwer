import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { ArchivDiashow } from "@/components/ArchivDiashow";
import { ArchivJahresnavigation } from "@/components/ArchivJahresnavigation";
import { getArchivAuswahlFotos, getArchivJahrKandidaten } from "@/lib/archiv";

export const metadata: Metadata = {
  title: "Archiv",
  description: "Vergangene Workshops, Werkstätten und Veranstaltungen.",
};

export default function ArchivPage() {
  return (
    <>
      <Hero titel="Archiv" claim="Einblicke in vergangene Begegnungen, Ideen und kreative Prozesse." />
      <div className="py-8 md:py-12">
        <ArchivDiashow fotos={getArchivAuswahlFotos()} />
      </div>
      <Container as="section" padding="lg" ariaLabelledby="jahre-titel">
        <SectionHeader id="jahre-titel" titel="Jahre" />
        <ArchivJahresnavigation kandidaten={getArchivJahrKandidaten()} variante="kacheln" />
      </Container>
    </>
  );
}
