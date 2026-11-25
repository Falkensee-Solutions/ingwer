import { ArchivJahr, archivJahrMetadata } from "@/components/ArchivJahr";

export const metadata = archivJahrMetadata("2025");

export default function Archiv2025Page() {
  return <ArchivJahr jahr="2025" />;
}
