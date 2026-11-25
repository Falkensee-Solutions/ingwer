import type { Metadata } from "next";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = {
  title: "Werkstatt planen",
};

export default function WerkstattPlanenPage() {
  return <Hero titel="Werkstatt planen" />;
}
