"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { ArchivJahresrueckblick } from "@/components/ArchivJahresrueckblick";
import { ArchivJahresnavigation } from "@/components/ArchivJahresnavigation";
import type { ArchivEintrag, ArchivJahrKandidat } from "@/lib/archiv";
import { heutigesDatumInBerlin } from "@/lib/archivDatum";

export function ArchivJahresansicht({
  jahr,
  eintraege,
  kandidaten,
}: {
  jahr: string;
  eintraege: ArchivEintrag[];
  kandidaten: ArchivJahrKandidat[];
}) {
  const [vergangene, setVergangene] = useState<ArchivEintrag[] | null>(null);

  useEffect(() => {
    const heute = heutigesDatumInBerlin();
    setVergangene(eintraege.filter((eintrag) => eintrag.endDatum < heute));
  }, [eintraege]);

  if (!vergangene?.length) return null;

  return (
    <>
      <Hero
        titel={`Archiv ${jahr}`}
        afterTitle={
          <ArchivJahresnavigation kandidaten={kandidaten} jahr={jahr} variante="leiste" />
        }
      />
      <Container padding="lg">
        <ArchivJahresrueckblick eintraege={vergangene} />
      </Container>
    </>
  );
}
