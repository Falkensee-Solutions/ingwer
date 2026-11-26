import { existsSync, readdirSync, statSync } from "node:fs";
import { isAbsolute, join, posix, relative, resolve, sep } from "node:path";
import { getTerminReihen, type TerminEintrag } from "./termineMarkdown";

type ArchivMaterial = {
  name: string;
  href: string;
};

export type ArchivFoto = {
  href: string;
  beschreibung?: string;
};

export type ArchivEintrag = {
  jahr: string;
  art?: string;
  titel?: string;
  ort?: string;
  zusammenarbeit?: string;
  hinweise: string[];
  programm: string[];
  datum: string;
  startDatum: string;
  endDatum: string;
  flyer?: string;
  materialien: ArchivMaterial[];
  fotosIntern?: string;
  fotos: ArchivFoto[];
};

const BILDER_ENDUNGEN = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".webp"]);

function getBildPfade(directory: string, publicDir: string): string[] {
  if (!existsSync(directory) || !statSync(directory).isDirectory()) return [];
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && BILDER_ENDUNGEN.has(entry.name.slice(entry.name.lastIndexOf(".")).toLowerCase()))
    .map((entry) => `/${relative(publicDir, join(directory, entry.name)).split(sep).join("/")}`)
    .sort((a, b) => a.localeCompare(b, "de"));
}

function bildHref(filePath: string, publicDir: string): string | undefined {
  const extension = filePath.slice(filePath.lastIndexOf(".")).toLowerCase();
  if (!BILDER_ENDUNGEN.has(extension) || !existsSync(filePath) || !statSync(filePath).isFile()) {
    return undefined;
  }
  const relativePath = relative(publicDir, filePath);
  if (relativePath.startsWith(`..${sep}`) || relativePath === ".." || isAbsolute(relativePath)) {
    return undefined;
  }
  return `/${relativePath.split(sep).join("/")}`;
}

function fotosOrdner(fotos?: string): string | undefined {
  if (!fotos) return undefined;
  const publicDir = resolve(process.cwd(), "public");
  const publicPath = fotos
    .replace(/^web\/public\//, "")
    .replace(/^\/+/, "");
  if (!publicPath.startsWith("archiv/")) return undefined;

  const directory = resolve(publicDir, publicPath);
  const relativePath = relative(publicDir, directory);
  if (relativePath.startsWith(`..${sep}`) || relativePath === ".." || isAbsolute(relativePath)) {
    return undefined;
  }
  return directory;
}

function publicAssetHref(filePath: string | undefined, prefix: string): string | undefined {
  if (!filePath) return undefined;
  const publicPath = filePath.trim().replace(/^web\/public\//, "").replace(/^\/+/, "");
  const normalizedPath = posix.normalize(publicPath.replaceAll("\\", "/"));
  if (!normalizedPath.startsWith(`${prefix}/`) || normalizedPath.includes("/../")) return undefined;
  return `/${normalizedPath}`;
}

function materialHref(termin: TerminEintrag, dateiname: string): string | undefined {
  const materialPath = dateiname.startsWith("web/public/")
    ? dateiname
    : `${termin.material?.replace(/\/+$/, "") ?? ""}/${dateiname}`;
  return publicAssetHref(materialPath, "material");
}

function materialName(name: string, href: string): string {
  if (/\([^)]*\)\s*$/.test(name)) return name;
  const extension = href.split(".").pop()?.toLowerCase();
  const dateityp = extension === "jpeg" ? "JPG" : extension?.toUpperCase();
  return dateityp ? `${name} (${dateityp})` : name;
}

function getMaterialien(termin: TerminEintrag): ArchivMaterial[] {
  return termin.materialDateien.flatMap(({ name, dateiname }) => {
    const href = materialHref(termin, dateiname);
    return href ? [{ name: materialName(name, href), href }] : [];
  });
}

function getFotos(termin: TerminEintrag): ArchivFoto[] {
  const directory = fotosOrdner(termin.fotos);
  if (!directory) return [];
  const publicDir = resolve(process.cwd(), "public");
  if (termin.fotoDateien.length > 0) {
    return termin.fotoDateien.flatMap(({ dateiname, beschreibung }) => {
      const filePath = resolve(directory, dateiname);
      const relativePath = relative(directory, filePath);
      if (relativePath.startsWith(`..${sep}`) || relativePath === ".." || isAbsolute(relativePath)) {
        return [];
      }
      const href = bildHref(filePath, publicDir);
      return href ? [{ href, beschreibung }] : [];
    });
  }
  return getBildPfade(directory, publicDir).map((href) => ({ href }));
}

export function getArchivAuswahlFotos(): string[] {
  const publicDir = resolve(process.cwd(), "public");
  return getBildPfade(join(publicDir, "archiv/auswahl"), publicDir);
}

export function getArchivEintraege(): ArchivEintrag[] {
  return getTerminReihen().flatMap((reihe) =>
    reihe.termine.flatMap((termin) => {
      if (!termin.startDatum || !termin.endDatum || !termin.datum) return [];
      return [{
        jahr: termin.startDatum.slice(0, 4),
        art: termin.art,
        titel: termin.titel,
        ort: termin.ort,
        zusammenarbeit: reihe.zusammenarbeit,
        hinweise: [reihe.hinweis, termin.hinweis].filter(
          (hinweis): hinweis is string => Boolean(hinweis),
        ),
        programm: termin.programm,
        datum: termin.datum,
        startDatum: termin.startDatum,
        endDatum: termin.endDatum,
        flyer: publicAssetHref(termin.flyer, "flyer"),
        materialien: getMaterialien(termin),
        fotosIntern: termin.fotosIntern,
        fotos: getFotos(termin),
      }];
    }),
  );
}

export function getArchivEintraegeFuerJahr(jahr: string): ArchivEintrag[] {
  return getArchivEintraege()
    .filter((eintrag) => eintrag.jahr === jahr)
    .sort((a, b) => a.startDatum.localeCompare(b.startDatum));
}

export function getArchivJahreAusTerminen(): string[] {
  return [...new Set(getArchivEintraege().map((eintrag) => eintrag.jahr))].sort((a, b) => b.localeCompare(a));
}

export function getArchivJahreFuerKacheln(): string[] {
  const archiveDirectory = join(process.cwd(), "src/app/archiv");
  const vorhandeneJahre = existsSync(archiveDirectory)
    ? readdirSync(archiveDirectory, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name) && entry.name !== "2024")
        .map((entry) => entry.name)
    : [];
  return [...new Set([...getArchivJahreAusTerminen(), ...vorhandeneJahre])].sort((a, b) => b.localeCompare(a));
}

export function getDynamischeArchivJahre(): string[] {
  const archiveDirectory = join(process.cwd(), "src/app/archiv");
  const vorhandeneJahre = existsSync(archiveDirectory)
    ? new Set(
        readdirSync(archiveDirectory, { withFileTypes: true })
          .filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
          .map((entry) => entry.name),
      )
    : new Set<string>();
  return getArchivJahreAusTerminen().filter((jahr) => !vorhandeneJahre.has(jahr));
}
