import { notFound } from "next/navigation";
import { ArchivJahr, archivJahrMetadata } from "@/components/ArchivJahr";
import { getDynamischeArchivJahre } from "@/lib/archiv";

type Params = { jahr: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getDynamischeArchivJahre().map((jahr) => ({ jahr }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { jahr } = await params;
  return archivJahrMetadata(jahr);
}

export default async function ArchivJahrPage({ params }: { params: Promise<Params> }) {
  const { jahr } = await params;
  if (!/^\d{4}$/.test(jahr)) notFound();
  return <ArchivJahr jahr={jahr} />;
}
