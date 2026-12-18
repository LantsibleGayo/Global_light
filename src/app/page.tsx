import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { MotPdg } from "@/components/sections/mot-pdg";
import { Services } from "@/components/sections/services";
import { Realisations } from "@/components/sections/realisations";
import { Formation } from "@/components/sections/formation";
import { ContactSection } from "@/components/contact/contact-section";

export const metadata: Metadata = {
  title: { absolute: "Bureau d'études en structures à Lomé, Togo" },
  description:
    "Bureau d'études en structures et génie civil à Lomé : plans, calculs et suivi de chantier pour des bâtiments sûrs et durables au Togo.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="contenu" className="flex flex-1 flex-col">
      <section id="accueil">
        <Hero />
        <MotPdg />
      </section>
      <section id="services">
        <Services />
      </section>
      <section id="realisations">
        <Realisations />
      </section>
      <section id="formation">
        <Formation />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </main>
  );
}
