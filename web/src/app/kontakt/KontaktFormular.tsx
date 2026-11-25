"use client";

import { useEffect, useState } from "react";
import { buildMailto, type MailtoFields, type KontaktWeg } from "@/lib/mailto";
import { FORMATE } from "@/data/formate";

const WEGE: Array<{ value: KontaktWeg; label: string }> = [
  { value: "teilnehmen", label: "Ich möchte teilnehmen" },
  { value: "institution", label: "Wir sind eine Institution" },
  { value: "frage", label: "Ich habe eine allgemeine Frage" },
];

export function KontaktFormular({ termine }: { termine: string[] }) {
  const [weg, setWeg] = useState<KontaktWeg>("institution");
  const [form, setForm] = useState<MailtoFields>({});

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wegParam = params.get("weg");
    if (wegParam === "teilnehmen" || wegParam === "institution" || wegParam === "frage") {
      setWeg(wegParam);
    }
    const terminParam = params.get("termin");
    if (terminParam && termine.includes(terminParam)) {
      setForm((f) => ({ ...f, termin: terminParam }));
    }
  }, [termine]);

  function update<K extends keyof MailtoFields>(key: K, value: MailtoFields[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.location.href = buildMailto(weg, form);
  }

  return (
    <div>
      <fieldset>
        <legend className="text-lg font-bold">Worum geht es?</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {WEGE.map((option) => {
            const aktiv = weg === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={aktiv}
                onClick={() => setWeg(option.value)}
                className={`rounded-xl border px-5 py-4 text-left text-base font-semibold transition-colors ${
                  aktiv
                    ? "border-[color:var(--color-primary)] bg-[color:var(--color-primary-soft)] text-[color:var(--color-primary-ink)]"
                    : "border-[color:var(--color-line)] bg-[color:var(--color-surface)] text-[color:var(--color-ink)] hover:border-[color:var(--color-primary)]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">
            Anrede<span aria-hidden="true" className="ml-1 text-[color:var(--color-accent-hover)]">*</span>
          </span>
          <select
            required
            value={form.anrede ?? ""}
            onChange={(e) => update("anrede", e.target.value)}
            className="w-full rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-3.5 py-2.5"
          >
            <option value="">Bitte wählen …</option>
            <option value="Frau">Frau</option>
            <option value="Herr">Herr</option>
            <option value="Keine Anrede">Keine Anrede</option>
          </select>
        </label>
        <Field id="titel" label="Titel (optional)" placeholder="z. B. Dr., Prof." value={form.titel ?? ""} onChange={(v) => update("titel", v)} />
        <Field id="name" label="Vor- und Nachname" required value={form.name ?? ""} onChange={(v) => update("name", v)} />

        {weg === "teilnehmen" ? (
          <>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">
                Gewünschter Termin<span aria-hidden="true" className="ml-1 text-[color:var(--color-accent-hover)]">*</span>
              </span>
              <select
                required
                value={form.termin ?? ""}
                onChange={(e) => update("termin", e.target.value)}
                className="w-full rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-3.5 py-2.5"
              >
                <option value="">Bitte wählen …</option>
                {termine.map((termin) => <option key={termin} value={termin}>{termin}</option>)}
              </select>
            </label>
            <Field id="telefon" label="Telefon (optional)" value={form.telefon ?? ""} onChange={(v) => update("telefon", v)} />
            <Textarea id="nachricht" label="Nachricht (optional)" value={form.nachricht ?? ""} onChange={(v) => update("nachricht", v)} />
            <Textarea
              id="ernaehrung"
              label="Ernährungswünsche oder Unverträglichkeiten (optional)"
              value={form.ernaehrung ?? ""}
              onChange={(v) => update("ernaehrung", v)}
              hint="Wir bemühen uns, Ernährungswünsche und Unverträglichkeiten zu berücksichtigen, können dies aber nicht in jedem Fall garantieren. Bei schweren Allergien sprechen Sie uns bitte vorab direkt an."
            />
            <aside className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-5 py-4 text-sm leading-relaxed text-[color:var(--color-ink-soft)]">
              Sie können doch nicht teilnehmen? Bitte geben Sie uns so früh wie möglich Bescheid, per E-Mail an werkstatt@forumdialog.org. So kann Ihr Platz an eine andere Person gehen.
            </aside>
          </>
        ) : null}

        {weg === "institution" ? (
          <>
            <Field id="institution" label="Institution" required value={form.institution ?? ""} onChange={(v) => update("institution", v)} />
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold">Gewünschtes Format</span>
              <select
                value={form.format ?? ""}
                onChange={(e) => update("format", e.target.value)}
                className="w-full rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-3.5 py-2.5"
              >
                <option value="">Bitte wählen …</option>
                {FORMATE.map((format) => <option key={format.titel} value={format.titel}>{format.titel}</option>)}
                <option value="Andere / noch unklar">Andere / noch unklar</option>
              </select>
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="zeitraum" label="Ungefährer Zeitraum" placeholder="zum Beispiel Herbst 2027" value={form.zeitraum ?? ""} onChange={(v) => update("zeitraum", v)} />
              <Field id="personenzahl" label="Anzahl Teilnehmende" placeholder="zum Beispiel 20" value={form.personenzahl ?? ""} onChange={(v) => update("personenzahl", v)} />
            </div>
            <Textarea id="anliegen" label="Anliegen" value={form.anliegen ?? ""} onChange={(v) => update("anliegen", v)} />
          </>
        ) : null}

        {weg === "frage" ? (
          <>
            <Field id="einrichtung" label="Einrichtung oder Organisation (optional)" placeholder="z. B. Hochschule, Gemeinde, Verein, Schule" value={form.einrichtung ?? ""} onChange={(v) => update("einrichtung", v)} />
            <Textarea id="nachricht" label="Nachricht" required value={form.nachricht ?? ""} onChange={(v) => update("nachricht", v)} />
          </>
        ) : null}

        <button type="submit" className="inline-flex items-center justify-center rounded-md bg-[color:var(--color-primary)] px-6 py-3 font-semibold text-white hover:bg-[color:var(--color-primary-hover)]">
          E-Mail-Entwurf öffnen
        </button>
      </form>
    </div>
  );
}

function Field({ id, label, required = false, placeholder, value, onChange }: {
  id: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-sm font-semibold">
        {label}{required ? <span aria-hidden="true" className="ml-1 text-[color:var(--color-accent-hover)]">*</span> : null}
      </span>
      <input
        id={id}
        type="text"
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-3.5 py-2.5"
      />
    </label>
  );
}

function Textarea({ id, label, required = false, value, onChange, hint }: {
  id: string;
  label: string;
  required?: boolean;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
}) {
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1.5 block text-sm font-semibold">
        {label}{required ? <span aria-hidden="true" className="ml-1 text-[color:var(--color-accent-hover)]">*</span> : null}
      </span>
      <textarea
        id={id}
        required={required}
        rows={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-surface)] px-3.5 py-2.5"
      />
      {hint ? <span className="mt-2 block text-sm leading-relaxed text-[color:var(--color-ink-soft)]">{hint}</span> : null}
    </label>
  );
}
