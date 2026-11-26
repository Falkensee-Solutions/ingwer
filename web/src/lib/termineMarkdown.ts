import { readFileSync } from "node:fs";
import { join } from "node:path";

export type TerminEintrag = {
  art?: string;
  titel?: string;
  datum?: string;
  startDatum?: string;
  endDatum?: string;
  zeit?: string;
  ort?: string;
  programm: string[];
  flyer?: string;
  material?: string;
  materialDateien: { name: string; dateiname: string }[];
  fotos?: string;
  fotoDateien: { dateiname: string; beschreibung: string }[];
  fotosIntern?: string;
  zielgruppe?: string;
  details?: string;
  hinweis?: string;
  anmeldung: boolean;
};

export type TerminReihe = {
  titel: string;
  zusammenarbeit?: string;
  hinweis?: string;
  termine: TerminEintrag[];
};

function vorhandenerWert(value: string | undefined): string | undefined {
  const cleaned = value?.trim();
  return cleaned && cleaned !== "[folgt]" ? cleaned : undefined;
}

function dateKey(day: number, month: number, year: number): string | undefined {
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return undefined;
  }
  return `${year.toString().padStart(4, "0")}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`;
}

function parseDate(value: string, yearFromStart?: number) {
  const fullDate = value.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (fullDate) {
    const [, day, month, year] = fullDate;
    return dateKey(Number(day), Number(month), Number(year));
  }

  const shortDate = value.match(/^(\d{2})\.(\d{2})\.$/);
  if (shortDate && yearFromStart) {
    const [, day, month] = shortDate;
    return dateKey(Number(day), Number(month), yearFromStart);
  }

  return undefined;
}

function dateRange(value: string) {
  const monthOnly = value.match(/^(\d{2})\.(\d{4})$/);
  if (monthOnly) {
    const month = Number(monthOnly[1]);
    const year = Number(monthOnly[2]);
    const start = dateKey(1, month, year);
    const end = dateKey(new Date(Date.UTC(year, month, 0)).getUTCDate(), month, year);
    return start && end ? { start, end } : {};
  }

  const dates = value.split(/\s*[–—-]\s*/);
  const start = parseDate(dates[0]);
  const startYear = start ? Number(start.slice(0, 4)) : undefined;
  const end = dates.length > 1 ? parseDate(dates[1], startYear) : start;
  return { start, end };
}

function setTerminField(termin: TerminEintrag, key: string, value: string) {
  const cleanValue = vorhandenerWert(value);
  if (!cleanValue) return;

  switch (key) {
    case "Art":
      termin.art = cleanValue;
      break;
    case "Titel":
      termin.titel = cleanValue;
      break;
    case "Datum": {
      termin.datum = cleanValue;
      const range = dateRange(cleanValue);
      termin.startDatum = range.start;
      termin.endDatum = range.end;
      break;
    }
    case "Uhrzeit":
      termin.zeit = cleanValue;
      break;
    case "Ort":
      termin.ort = cleanValue;
      break;
    case "Programm":
      termin.programm = cleanValue.split("·").map((part) => part.trim()).filter(Boolean);
      break;
    case "Flyer":
      termin.flyer = cleanValue;
      break;
    case "Material":
      termin.material = cleanValue;
      termin.materialDateien = [];
      break;
    case "Fotos":
      termin.fotos = cleanValue;
      termin.fotoDateien = [];
      break;
    case "Fotos intern":
      termin.fotosIntern = cleanValue;
      break;
    case "Zielgruppe":
      termin.zielgruppe = cleanValue;
      break;
    case "Details":
      termin.details = cleanValue;
      break;
    case "Hinweis":
      termin.hinweis = cleanValue;
      break;
    case "Anmeldung":
      termin.anmeldung = /^ja(?:\s|$)/i.test(cleanValue);
      break;
  }
}

function materialDateiAusZeile(value: string): { name: string; dateiname: string } | undefined {
  const materialDatei = value.match(/^\s*(?:[-*]\s*)?([^|]+?)\s*\|\s*(.+?)\s*$/);
  if (!materialDatei) return undefined;
  const [, name, dateiname] = materialDatei;
  const cleanName = vorhandenerWert(name);
  const cleanDateiname = vorhandenerWert(dateiname);
  return cleanName && cleanDateiname ? { name: cleanName, dateiname: cleanDateiname } : undefined;
}

function fotoAusZeile(value: string): { dateiname: string; beschreibung: string } | undefined {
  const foto = value.match(/^\s*(?:[-*]\s*)?([^|]+?)\s*\|\s*(.+?)\s*$/);
  if (!foto) return undefined;
  const [, dateiname, beschreibung] = foto;
  const cleanDateiname = vorhandenerWert(dateiname);
  const cleanBeschreibung = vorhandenerWert(beschreibung);
  return cleanDateiname && cleanBeschreibung
    ? { dateiname: cleanDateiname, beschreibung: cleanBeschreibung }
    : undefined;
}

export function getTerminReihen(): TerminReihe[] {
  const markdown = readFileSync(join(process.cwd(), "../Content/termine.md"), "utf8");
  const reihen: TerminReihe[] = [];
  let aktuelleReihe: TerminReihe | undefined;
  let aktuellerTermin: TerminEintrag | undefined;
  let materialZeilenAktiv = false;
  let fotoZeilenAktiv = false;

  for (const line of markdown.split(/\r?\n/)) {
    if (/^##\s+VORLAGE\b/i.test(line)) break;

    const reihenTitel = line.match(/^##\s+Reihe:\s*(.+)$/);
    if (reihenTitel) {
      aktuelleReihe = { titel: reihenTitel[1].trim(), termine: [] };
      reihen.push(aktuelleReihe);
      aktuellerTermin = undefined;
      materialZeilenAktiv = false;
      fotoZeilenAktiv = false;
      continue;
    }

    if (/^###\s+Termin\s*$/.test(line)) {
      if (aktuelleReihe) {
        aktuellerTermin = { programm: [], materialDateien: [], fotoDateien: [], anmeldung: false };
        aktuelleReihe.termine.push(aktuellerTermin);
      }
      materialZeilenAktiv = false;
      fotoZeilenAktiv = false;
      continue;
    }

    const field = line.match(/^- \*\*(.+?):\*\*\s*(.*)$/);
    if (!field) {
      if (aktuellerTermin && materialZeilenAktiv) {
        const materialDatei = materialDateiAusZeile(line);
        if (materialDatei) aktuellerTermin.materialDateien.push(materialDatei);
      }
      if (aktuellerTermin && fotoZeilenAktiv) {
        const foto = fotoAusZeile(line);
        if (foto) aktuellerTermin.fotoDateien.push(foto);
      }
      continue;
    }

    if (aktuellerTermin) {
      materialZeilenAktiv = field[1] === "Material";
      fotoZeilenAktiv = field[1] === "Fotos";
      setTerminField(aktuellerTermin, field[1], field[2]);
      if (field[1] === "Material") {
        const materialDatei = materialDateiAusZeile(field[2]);
        if (materialDatei) {
          aktuellerTermin.material = undefined;
          aktuellerTermin.materialDateien.push(materialDatei);
        }
      }
    } else if (aktuelleReihe) {
      const value = vorhandenerWert(field[2]);
      if (field[1] === "In Zusammenarbeit mit") aktuelleReihe.zusammenarbeit = value;
      if (field[1] === "Hinweis zur Reihe") aktuelleReihe.hinweis = value;
    }
  }

  return reihen
    .map((reihe) => ({
      ...reihe,
      termine: reihe.termine
        .filter((termin) => termin.datum)
        .sort((a, b) => (a.startDatum ?? "9999").localeCompare(b.startDatum ?? "9999")),
    }))
    .filter((reihe) => reihe.termine.length > 0);
}
