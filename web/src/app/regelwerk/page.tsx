import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { RuleAccordion } from "@/components/RuleAccordion";
import { REGELN } from "@/data/regelwerk";

export const metadata: Metadata = {
  title: "Regelwerk",
  description:
    "Ausgehend von unseren Erfahrungen im interreligiösen Dialog haben wir ein Regelwerk erarbeitet.",
};

export default function RegelwerkPage() {
  return (
    <>
      <Hero
        titel="Regelwerk"
        claim="Damit Dialog gelingt"
        lead="Ausgehend von unseren Erfahrungen im interreligiösen Dialog haben wir ein Regelwerk erarbeitet."
      />

      <Container padding="lg" className="max-w-3xl">
        <div className="rounded-3xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-card)] sm:p-6">
          <RuleAccordion regeln={REGELN} />
        </div>
      </Container>
    </>
  );
}
