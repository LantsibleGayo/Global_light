import { ContactCard } from "@/components/contact/contact-card";
import { ContactForm } from "@/components/contact/contact-form";
import { site } from "@/config/site";

type ContactSectionProps = {
  headingLevel?: "h1" | "h2";
};

export function ContactSection({ headingLevel = "h2" }: ContactSectionProps) {
  const Heading = headingLevel;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-contact pb-12 pt-12 lg:pb-16 lg:pt-16"
    >
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div
              id="devis"
              className="rounded-[20px] border border-blue/15 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(11,42,111,0.35)] sm:p-8"
            >
              <p className="section-kicker reveal reveal-kicker font-body text-[14px] font-semibold uppercase tracking-[0.14em] text-blue">
                {site.sectionKickers.contact}
              </p>
              <Heading
                id="contact-title"
                className="reveal reveal-title mt-2 text-h2 font-extrabold text-navy"
              >
                Nous contacter
              </Heading>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Parlons de votre projet.
              </p>

              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactCard />
          </div>
        </div>
      </div>
    </section>
  );
}
