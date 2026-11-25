import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { ArchivDiashow } from "@/components/ArchivDiashow";
import { getArchivAuswahlFotos, getArchivJahreFuerKacheln } from "@/lib/archiv";

export const metadata: Metadata = {
  title: "Archiv",
  description: "Vergangene Workshops, Werkstätten und Veranstaltungen.",
};

export default function ArchivPage() {
  const jahre = getArchivJahreFuerKacheln();
  return (
    <>
      <Hero titel="Archiv" claim="Einblicke in vergangene Begegnungen, Ideen und kreative Prozesse." />
      <div className="py-8 md:py-12">
        <ArchivDiashow fotos={getArchivAuswahlFotos()} />
      </div>
      <Container as="section" padding="lg" ariaLabelledby="jahre-titel">
        <SectionHeader id="jahre-titel" titel="Jahre" />
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {jahre.map((jahr) => (
            <li key={jahr}>
              <Link href={`/archiv/${jahr}`} className="block rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-8 text-2xl font-bold text-[color:var(--color-primary)] no-underline shadow-[var(--shadow-card)] hover:border-[color:var(--color-primary)]">
                Archiv {jahr}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
