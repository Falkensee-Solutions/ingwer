import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { ArchivJahresrueckblick } from "@/components/ArchivJahresrueckblick";
import { getArchivEintraegeFuerJahr, getArchivJahreFuerKacheln } from "@/lib/archiv";

function ArchivJahresleiste({ jahr, jahre }: { jahr: string; jahre: string[] }) {
  return (
    <nav aria-label="Archivjahre" className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-base">
      {jahre.map((archivJahr, index) => (
        <span key={archivJahr} className="inline-flex items-center gap-2">
          {index > 0 ? <span aria-hidden="true">·</span> : null}
          <Link
            href={`/archiv/${archivJahr}`}
            aria-current={archivJahr === jahr ? "page" : undefined}
            className={
              archivJahr === jahr
                ? "font-bold text-[color:var(--color-primary)] underline decoration-[color:var(--color-primary)] underline-offset-4"
                : "text-[color:var(--color-ink)]"
            }
          >
            {archivJahr}
          </Link>
        </span>
      ))}
      <Link href="/archiv" className="ml-2 font-semibold text-[color:var(--color-primary)]">
        ← Alle Jahre
      </Link>
    </nav>
  );
}

export function archivJahrMetadata(jahr: string): Metadata {
  return { title: `Archiv ${jahr}` };
}

export function ArchivJahr({ jahr }: { jahr: string }) {
  const eintraege = getArchivEintraegeFuerJahr(jahr);
  return (
    <>
      <Hero
        titel={`Archiv ${jahr}`}
        afterTitle={<ArchivJahresleiste jahr={jahr} jahre={getArchivJahreFuerKacheln()} />}
      />
      <Container padding="lg">
        <ArchivJahresrueckblick eintraege={eintraege} />
      </Container>
    </>
  );
}
