import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getArchivJahrKandidaten } from "@/lib/archiv";
import { SITE } from "@/lib/site";

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} – Lernen durch Begegnung`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  icons: {
    icon: "/brand/logo-bildmarke-farbig.svg",
  },
  authors: [{ name: "Forum Dialog e.V." }],
  robots: { index: true, follow: true },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={nunitoSans.variable}>
      <body>
        <a href="#main" className="skip-link">
          Zum Hauptinhalt springen
        </a>
        <Header archivJahrKandidaten={getArchivJahrKandidaten()} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
