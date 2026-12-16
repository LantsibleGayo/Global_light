import type { Metadata } from "next";
import Link from "next/link";
import { Formation } from "@/components/sections/formation";
import { PageSection } from "@/components/PageSection";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Formation en génie civil",
  description:
    "Formation pratique en génie civil à Lomé, Togo. Rejoignez le programme de BG Structure Engineering : chantier, structures, lecture de plans.",
  alternates: { canonical: "/formation" },
};

export default function FormationPage() {
  const { title, programme, cta, href } = site.formation;

  return (
    <main id="contenu" className="flex-1 bg-paper">
      <PageSection>
        {/* En-tête */}
        <div className="bg-navy pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="container-page">
            <h1 className="text-h1 font-extrabold text-white">{title}</h1>
            <p className="mt-4 max-w-2xl text-lead text-white/80">
              Une formation pratique et encadrée par des professionnels du BTP pour maîtriser
              les fondamentaux du génie civil à Lomé, Togo.
            </p>
          </div>
        </div>

        {/* Programme + CTA */}
        <div className="container-page mt-14 pb-16 lg:pb-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-h2 font-extrabold text-navy">Au programme</h2>
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {programme.map((item, index) => (
                  <li
                    key={item}
                    className="flex h-full items-start gap-3 rounded-2xl border border-blue/25 bg-blue-pale p-4"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-display text-lg font-extrabold text-blue"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[15px] font-semibold leading-snug text-navy">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA card */}
            <div className="rounded-2xl bg-navy p-8 text-white lg:self-start lg:sticky lg:top-28">
              <h3 className="font-display text-2xl font-extrabold text-white">
                Rejoindre la formation
              </h3>
              <p className="mt-3 text-base text-white/80">
                Places limitées. Contactez-nous sur WhatsApp pour connaître les prochaines
                sessions et les modalités d&apos;inscription.
              </p>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent mt-8 w-full font-extrabold"
              >
                {cta}
              </a>

              <Link
                href="/contact"
                className="btn btn-outline mt-3 w-full border-white/30 text-white hover:bg-white hover:text-navy"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </PageSection>
    </main>
  );
}
