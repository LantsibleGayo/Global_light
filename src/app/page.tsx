import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/contact-section";
import { Hero } from "@/components/sections/hero";
import { Realisations } from "@/components/sections/realisations";
import { Formation } from "@/components/sections/formation";
import { Services } from "@/components/sections/services";

export const metadata: Metadata = {
  title: { absolute: "Bureau d'études en structures à Lomé, Togo" },
  description:
    "Bureau d'études en structures et génie civil à Lomé : plans, calculs et suivi de chantier pour des bâtiments sûrs et durables au Togo.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main
      id="contenu"
      data-fullpage="true"
      className="flex flex-1 flex-col"
    >
      <Hero />
      <Services />
      <Realisations />
      <Formation />
      <ContactSection />
    </main>
  );
}
