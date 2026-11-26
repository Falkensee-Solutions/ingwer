import { notFound } from "next/navigation";
import { RedirectPage } from "@/components/RedirectPage";
import { FORMATE, getFormatBySlug } from "@/data/formate";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return FORMATE.map((format) => ({ slug: format.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const format = getFormatBySlug(slug);
  if (!format) return { title: "Format nicht gefunden" };
  return { title: format.titel, description: format.kurz };
}

export default async function FormatDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  if (!getFormatBySlug(slug)) notFound();
  return <RedirectPage target="/" />;
}
