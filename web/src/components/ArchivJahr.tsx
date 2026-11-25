import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { ArchivJahresrueckblick } from "@/components/ArchivJahresrueckblick";
import { getArchivEintraegeFuerJahr } from "@/lib/archiv";

export function archivJahrMetadata(jahr: string): Metadata {
  return { title: `Archiv ${jahr}` };
}

export function ArchivJahr({ jahr }: { jahr: string }) {
  const eintraege = getArchivEintraegeFuerJahr(jahr);
  return (
    <>
      <Hero titel={`Archiv ${jahr}`} />
      <Container padding="lg">
        <h2 className="display-title mb-7 text-3xl text-[color:var(--color-ink)]">Rückblick</h2>
        <ArchivJahresrueckblick eintraege={eintraege} />
      </Container>
    </>
  );
}
