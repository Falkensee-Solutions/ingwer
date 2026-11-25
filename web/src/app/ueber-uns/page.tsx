import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Über uns",
};

type TeamPerson = {
  name: string;
  funktion?: string;
  institution?: string;
};

function readTeam(): Array<{ titel: string; personen: TeamPerson[] }> {
  const contentPath = path.resolve(process.cwd(), "../Content/website-inhalte.md");
  const content = fs.readFileSync(contentPath, "utf8");
  const start = content.indexOf("# ÜBER UNS (`/ueber-uns`)");
  const section = start >= 0 ? content.slice(start).split(/^---$/m)[0] : "";
  const groups: Array<{ titel: string; personen: TeamPerson[] }> = [];

  let currentGroup: { titel: string; personen: TeamPerson[] } | undefined;
  let currentPerson: TeamPerson | undefined;

  for (const line of section.split("\n")) {
    const groupMatch = line.match(/^\*\*(.+)\*\*$/);
    if (groupMatch) {
      currentGroup = { titel: groupMatch[1], personen: [] };
      groups.push(currentGroup);
      currentPerson = undefined;
      continue;
    }

    const personMatch = line.match(/^- (.+)$/);
    if (personMatch && currentGroup) {
      const name = personMatch[1].trim();
      if (!name.includes("[folgt]")) {
        currentPerson = { name };
        currentGroup.personen.push(currentPerson);
      } else {
        currentPerson = undefined;
      }
      continue;
    }

    const detailMatch = line.match(/^  - (Funktion|Institution): (.+)$/);
    if (detailMatch && currentPerson) {
      const value = detailMatch[2].trim();
      if (value && !value.includes("[folgt]")) {
        if (detailMatch[1] === "Funktion") {
          currentPerson.funktion = value;
        } else {
          currentPerson.institution = value;
        }
      }
    }
  }

  return groups;
}

const TEAM = readTeam();

const KOOPERATIONSPARTNER = [
  { src: "/logos/ekbo.svg", alt: "EKBO" },
  {
    src: "/logos/erzbistum-berlin-quer.svg",
    alt: "Erzbistum Berlin",
  },
  {
    src: "/logos/house-of-one-farbig.svg",
    alt: "House of One",
  },
];

export default function UeberUnsPage() {
  return (
    <>
      <Container as="section" padding="lg" ariaLabelledby="team-titel">
        <h1 id="team-titel" className="text-3xl md:text-[2.4rem]">
          Das Team
        </h1>

        <div className="mt-12 space-y-12">
          {TEAM.map((gruppe) => (
            <section key={gruppe.titel} aria-labelledby={`gruppe-${gruppe.titel}`}>
              <h2
                id={`gruppe-${gruppe.titel}`}
                className="eyebrow mb-5"
              >
                {gruppe.titel}
              </h2>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {gruppe.personen.map((person) => (
                  <li
                    key={person.name}
                    className="rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-card)]"
                  >
                    <h3 className="text-lg font-bold text-[color:var(--color-ink)]">
                      {person.name}
                    </h3>
                    {person.funktion ? (
                      <p className="mt-1.5 text-[15px] text-[color:var(--color-ink-soft)]">
                        {person.funktion}
                      </p>
                    ) : null}
                    {person.institution ? (
                      <p className="mt-1 text-[15px] text-[color:var(--color-ink-soft)]">
                        {person.institution}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>

      <Container as="section" padding="lg" ariaLabelledby="partner-titel">
        <h2 id="partner-titel" className="text-3xl md:text-[2.4rem]">
          Unsere Kooperationspartner
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-3">
          {KOOPERATIONSPARTNER.map((partner) => (
            <li
              key={partner.src}
              className="flex h-32 items-center justify-center rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-6"
            >
              <Image
                src={partner.src}
                alt={partner.alt}
                width={240}
                height={120}
                unoptimized
                className="h-full w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
