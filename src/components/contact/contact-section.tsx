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
      className="diagonal-top diagonal-contact bg-contact pb-16 pt-28 lg:pb-24 lg:pt-32"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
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
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Parlons de votre projet. Nous vous guiderons vers la bonne
                solution.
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
