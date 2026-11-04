import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site de BG Structure Engineering, bureau d'études en structures et génie civil à Lomé, Togo.",
  alternates: { canonical: "/mentions-legales" },
};

const legalFields: { label: string; value: string }[] = [
  { label: "Dénomination sociale", value: site.name },
  { label: "Forme juridique", value: "À COMPLÉTER" },
  { label: "RCCM", value: "À COMPLÉTER" },
  { label: "NIF", value: "À COMPLÉTER" },
  { label: "Adresse du siège", value: "À COMPLÉTER" },
  { label: "Responsable de publication", value: "À COMPLÉTER" },
  { label: "Hébergeur", value: "À COMPLÉTER" },
  { label: "Contact", value: site.email },
];

function StatusValue({ value }: { value: string }) {
  if (value === "À COMPLÉTER") {
    return (
      <span className="rounded-full bg-yellow/25 px-3 py-1 text-base font-semibold text-yellow-ink">
        {value}
      </span>
    );
  }

  return <span className="font-medium text-navy">{value}</span>;
}

export default function MentionsLegalesPage() {
  return (
    <main id="contenu" className="flex-1 bg-paper">
      <div className="container-page max-w-3xl py-16 lg:py-24">
        <p className="font-body text-base font-semibold uppercase tracking-[0.14em] text-blue">
          Informations légales
        </p>
        <h1 className="mt-3 text-h1 font-extrabold text-navy">
          Mentions légales
        </h1>
        <span
          aria-hidden="true"
          className="mt-4 block h-1 w-16 rounded-full bg-yellow"
        />

        <p className="mt-6 text-base leading-relaxed text-muted">
          Cette page regroupe les informations légales relatives à l&apos;éditeur
          du site. Les champs marqués « À COMPLÉTER » doivent être renseignés
          avant la mise en ligne définitive.
        </p>

        <section aria-labelledby="editeur-title" className="mt-10">
          <h2 id="editeur-title" className="text-h3 font-extrabold text-navy">
            Éditeur du site
          </h2>

          <dl className="mt-5 divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-white">
            {legalFields.map((field) => (
              <div
                key={field.label}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <dt className="text-base font-semibold uppercase tracking-wide text-muted">
                  {field.label}
                </dt>
                <dd className="text-base">
                  <StatusValue value={field.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="hebergement-title" className="mt-10">
          <h2 id="hebergement-title" className="text-h3 font-extrabold text-navy">
            Hébergement
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Les coordonnées de l&apos;hébergeur (nom, adresse et contact) sont à
            compléter avant la publication du site.
          </p>
        </section>

        <section aria-labelledby="donnees-title" className="mt-10">
          <h2 id="donnees-title" className="text-h3 font-extrabold text-navy">
            Données personnelles
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Les informations transmises via le formulaire de contact sont
            utilisées uniquement pour répondre à votre demande. Pour toute
            question, écrivez à{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-blue underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
