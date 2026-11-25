import siteData from "../../content/site.json";

type SiteContent = {
  name: string;
  claim: string;
  description: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string | null;
};

export const SITE: SiteContent = siteData as SiteContent;

export type NavItem = {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
};

export const MAIN_NAV: NavItem[] = [
  { href: "/", label: "Startseite" },
  { href: "/werkstatt-planen", label: "Werkstatt planen" },
  { href: "/archiv", label: "Archiv" },
  { href: "/ueber-uns", label: "Über uns" },
];

export const SECONDARY_NAV: NavItem[] = [];

export const FOOTER_NAV = [
  { href: "/werkstatt-planen", label: "Werkstatt planen" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/regelwerk", label: "Regelwerk" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutzerklärung" },
] as const;
