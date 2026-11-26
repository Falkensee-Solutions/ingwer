import { notFound } from "next/navigation";
import { RedirectPage } from "@/components/RedirectPage";
import { TERMINE, getTerminBySlug } from "@/data/termine";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return TERMINE.map((termin) => ({ slug: termin.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const termin = getTerminBySlug(slug);
  if (!termin) return { title: "Termin nicht gefunden" };
  return {
    title: termin.titel,
    description: `${termin.zeitraum} – ${termin.zielgruppe}`,
  };
}

export default async function TerminDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  if (!getTerminBySlug(slug)) notFound();
  return <RedirectPage target="/" />;
}
