import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/contact-section";
import { PageSection } from "@/components/PageSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Contact | Bureau d'études à Lomé" },
  description:
    "Contactez BG Structure Engineering à Lomé pour un devis en études de structures et génie civil : téléphone, WhatsApp ou formulaire.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: "/contact",
    title: "Contact | Bureau d'études à Lomé",
    description:
      "Demandez un devis en études de structures et génie civil à Lomé. Réponse rapide par téléphone, WhatsApp ou formulaire.",
  },
};

export default function ContactPage() {
  return (
    <main id="contenu" className="flex flex-1 flex-col">
      <PageSection>
        <ContactSection headingLevel="h1" />
      </PageSection>
    </main>
  );
}
