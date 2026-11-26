import type { Metadata } from "next";
import { ArchivJahresansicht } from "@/components/ArchivJahresansicht";
import { getArchivEintraegeFuerJahr, getArchivJahrKandidaten } from "@/lib/archiv";

export function archivJahrMetadata(jahr: string): Metadata {
  return { title: `Archiv ${jahr}` };
}

export function ArchivJahr({ jahr }: { jahr: string }) {
  const eintraege = getArchivEintraegeFuerJahr(jahr);
  return (
    <ArchivJahresansicht
      jahr={jahr}
      eintraege={eintraege}
      kandidaten={getArchivJahrKandidaten()}
    />
  );
}
