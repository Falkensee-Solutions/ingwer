import { ArchivJahr, archivJahrMetadata } from "@/components/ArchivJahr";

export const metadata = archivJahrMetadata("2026");

export default function Archiv2026Page() {
  return <ArchivJahr jahr="2026" />;
}
