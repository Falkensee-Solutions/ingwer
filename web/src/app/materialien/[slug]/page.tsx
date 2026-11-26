import { notFound } from "next/navigation";
import { RedirectPage } from "@/components/RedirectPage";
import { MATERIALIEN, getMaterialBySlug } from "@/data/materialien";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return MATERIALIEN.filter((material) => material.status !== "entwurf").map(
    (material) => ({ slug: material.slug }),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const material = getMaterialBySlug(slug);
  if (!material) return { title: "Material nicht gefunden" };
  return { title: material.titel, description: material.kurzbeschreibung };
}

export default async function MaterialDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  if (!getMaterialBySlug(slug)) notFound();
  return <RedirectPage target="/archiv" />;
}
