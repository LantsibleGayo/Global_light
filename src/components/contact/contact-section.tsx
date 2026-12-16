import { ContactCard } from "@/components/contact/contact-card";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/Reveal";
import { site } from "@/config/site";

type ContactSectionProps = {
  headingLevel?: "h1" | "h2";
};

export function ContactSection({ headingLevel = "h2" }: ContactSectionProps) {
  const Heading = headingLevel;

  return (
    <section
      aria-labelledby="contact-title"
      className="bg-contact pb-12 pt-12 lg:pb-16 lg:pt-16"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div
              id="devis"
              data-anim="fade-in"
              data-duration="0.6"
              className="rounded-[20px] border border-blue/15 bg-white p-4 shadow-[0_24px_60px_-30px_rgba(11,42,111,0.35)] sm:p-5"
            >
              <div data-anim="fade-left" data-distance="32" data-delay="0.05">
                <Heading
                  id="contact-title"
                  className="text-h3 font-extrabold text-navy"
                >
                  Nous contacter
                </Heading>
                <p className="mt-1 text-[15px] leading-snug text-muted">
                  Parlons de votre projet. Nous vous guiderons vers la bonne
                  solution.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>

          <Reveal as="div" direction="right" className="lg:col-span-7">
            <ContactCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
