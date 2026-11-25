export const KONTAKT_EMAIL = "werkstatt@forumdialog.org";

export type KontaktWeg = "teilnehmen" | "institution" | "frage";

export type MailtoFields = {
  anrede?: string;
  titel?: string;
  name?: string;
  einrichtung?: string;
  termin?: string;
  telefon?: string;
  ernaehrung?: string;
  nachricht?: string;
  institution?: string;
  ansprechperson?: string;
  format?: string;
  zeitraum?: string;
  personenzahl?: string;
  anliegen?: string;
};

export function buildMailto(weg: KontaktWeg, fields: MailtoFields): string;
export function buildMailto(fields: MailtoFields): string;
export function buildMailto(wegOrFields: KontaktWeg | MailtoFields, fieldsArg?: MailtoFields): string {
  const weg: KontaktWeg = typeof wegOrFields === "string" ? wegOrFields : "institution";
  const fields = typeof wegOrFields === "string" ? (fieldsArg ?? {}) : wegOrFields;
  let subject: string;
  let lines: Array<string | null>;

  if (weg === "teilnehmen") {
    subject = `Anmeldung: ${fields.termin ?? ""}`;
    lines = [
      fields.anrede ? `Anrede: ${fields.anrede}` : null,
      fields.titel ? `Titel: ${fields.titel}` : null,
      fields.name ? `Vor- und Nachname: ${fields.name}` : null,
      fields.termin ? `Gewünschter Termin: ${fields.termin}` : null,
      fields.telefon ? `Telefon: ${fields.telefon}` : null,
      fields.ernaehrung ? `Ernährungswünsche oder Unverträglichkeiten: ${fields.ernaehrung}` : null,
      fields.nachricht ? `Nachricht: ${fields.nachricht}` : null,
    ];
  } else if (weg === "institution") {
    subject = `Anfrage Kooperation: ${fields.institution ?? ""}`;
    lines = [
      fields.anrede ? `Anrede: ${fields.anrede}` : null,
      fields.titel ? `Titel: ${fields.titel}` : null,
      fields.name ? `Vor- und Nachname: ${fields.name}` : null,
      fields.institution ? `Institution: ${fields.institution}` : null,
      fields.ansprechperson ? `Ansprechperson: ${fields.ansprechperson}` : null,
      fields.format ? `Gewünschtes Format: ${fields.format}` : null,
      fields.zeitraum ? `Ungefährer Zeitraum: ${fields.zeitraum}` : null,
      fields.personenzahl ? `Anzahl Teilnehmende: ${fields.personenzahl}` : null,
      fields.anliegen ? `Anliegen: ${fields.anliegen}` : null,
    ];
  } else {
    subject = "Allgemeine Frage";
    lines = [
      fields.anrede ? `Anrede: ${fields.anrede}` : null,
      fields.titel ? `Titel: ${fields.titel}` : null,
      fields.name ? `Vor- und Nachname: ${fields.name}` : null,
      fields.einrichtung ? `Einrichtung oder Organisation: ${fields.einrichtung}` : null,
      fields.nachricht ? `Nachricht: ${fields.nachricht}` : null,
    ];
  }

  const body = lines.filter((line): line is string => Boolean(line)).join("\n");
  return `mailto:${KONTAKT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
