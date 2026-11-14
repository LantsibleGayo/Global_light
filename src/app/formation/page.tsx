import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Formation en génie civil",
  description:
    "Formation pratique en génie civil à Lomé, Togo. Rejoignez le programme de BG Structure Engineering : chantier, structures, lecture de plans.",
  alternates: { canonical: "/formation" },
};

export default function FormationPage() {
  const { title, highlights, programme, cta, href } = site.formation;

  return (
    <main id="contenu" className="flex-1 bg-paper">
      {/* En-tête */}
      <div className="bg-navy pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="container-page">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-yellow">
            {site.sectionKickers.formation}
          </p>
          <h1 className="mt-3 text-h1 font-extrabold text-white">{title}</h1>
          <p className="mt-4 max-w-2xl text-lead text-white/80">
            Une formation pratique et encadrée par des professionnels du BTP pour maîtriser
            les fondamentaux du génie civil à Lomé, Togo.
          </p>
        </div>
      </div>

      {/* Highlights */}
      <div className="container-page -mt-8">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {highlights.map((h) => (
            <li
              key={h.label}
              className="flex flex-col items-center gap-2 rounded-2xl border border-blue/15 bg-white p-5 text-center shadow-sm"
            >
              {h.lead ? (
                <span className="font-display text-3xl font-extrabold text-navy">
                  {h.lead}
                </span>
              ) : null}
              <span className="text-sm font-semibold text-muted">{h.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Programme */}
      <div className="container-page mt-14 pb-16 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-h2 font-extrabold text-navy">Au programme</h2>
            <ul className="mt-6 space-y-4">
              {programme.map((item, index) => (
                <li key={item} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-display text-lg font-extrabold text-blue"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base leading-relaxed text-navy">{item}</p>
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
              sessions et les modalités d'inscription.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
                Durée : 2 ans
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
                Formateurs professionnels du BTP
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
                Petits groupes
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-yellow" />
                Attestation de fin de cycle
              </li>
            </ul>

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
    </main>
  );
}
