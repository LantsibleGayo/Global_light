import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectImage } from "@/components/realisations/project-image";
import { site } from "@/config/site";
import { getProject, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const description = `${project.type} — ${project.year}. Projet présenté par ${site.shortName} à Lomé, Togo.`;
  return {
    title: project.title,
    description,
    alternates: { canonical: `/realisations/${project.slug}` },
    openGraph: {
      type: "article",
      locale: site.locale,
      siteName: site.name,
      url: `/realisations/${project.slug}`,
      title: project.title,
      description,
      images: [{ url: project.image, width: 800, height: 600, alt: project.alt }],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prev = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const next = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main id="contenu" className="flex-1 bg-paper">

      {/* En-tête */}
      <div className="bg-navy px-4 pt-10 pb-6 lg:pt-16 lg:pb-10">
        <div className="container-page">
          <Link
            href="/#realisations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-yellow transition-colors"
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="h-4 w-4 shrink-0">
              <path d="M19 12H5m6 6-6-6 6-6" />
            </svg>
            Toutes les réalisations
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-yellow px-3 py-1 text-xs font-bold text-navy">
              {project.year}
            </span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/90">
              {project.type}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold text-white leading-tight sm:text-h1">
            {project.title}
          </h1>
        </div>
      </div>

      {/* Image principale */}
      <div className="container-page mt-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e2e8f4] shadow-lg sm:aspect-[16/9]">
          <ProjectImage
            src={project.image}
            alt={project.alt}
            sizes="(min-width:1280px) 1200px, 100vw"
          />
        </div>
      </div>

      {/* Galerie */}
      {project.gallery && project.gallery.length > 1 ? (
        <div className="container-page mt-3">
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
            {project.gallery.slice(1).map((image) => (
              <li
                key={image.image}
                className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e2e8f4]"
              >
                <ProjectImage
                  src={image.image}
                  alt={image.alt}
                  sizes="(min-width:640px) 25vw, 33vw"
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Fiche projet + Description */}
      <div className="container-page mt-8 pb-12 lg:pb-20">

        {/* Fiche projet — compacte sur mobile */}
        <div className="rounded-2xl border border-blue/15 bg-white p-4 shadow-sm sm:p-6">
          <h3 className="font-display text-base font-extrabold text-navy sm:text-lg">
            Fiche projet
          </h3>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:gap-y-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Type</dt>
              <dd className="mt-0.5 font-semibold text-navy">{project.type}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Année</dt>
              <dd className="mt-0.5 font-semibold text-navy">{project.year}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Lieu</dt>
              <dd className="mt-0.5 font-semibold text-navy">{site.address.display}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Bureau</dt>
              <dd className="mt-0.5 font-semibold text-navy">{site.shortName}</dd>
            </div>
          </dl>
        </div>

        {/* Description */}
        <div className="mt-6">
          <h2 className="text-xl font-extrabold text-navy sm:text-h3">À propos du projet</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Ce projet de <strong className="text-navy">{project.type.toLowerCase()}</strong> réalisé
            en <strong className="text-navy">{project.year}</strong> illustre l'expertise de{" "}
            {site.shortName} en matière d'études de structures et de suivi de chantier à Lomé, Togo.
            Chaque ouvrage est conçu pour allier solidité, durabilité et respect des normes
            techniques en vigueur.
          </p>
          <Link href="/contact#devis" className="btn btn-accent mt-6 inline-flex text-sm sm:text-base">
            Démarrer un projet similaire
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="h-4 w-4">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        {/* Navigation précédent / suivant */}
        {(prev ?? next) ? (
          <nav
            aria-label="Navigation entre projets"
            className="mt-10 grid grid-cols-2 gap-3 border-t border-border-subtle pt-8"
          >
            {prev ? (
              <Link
                href={`/realisations/${prev.slug}`}
                className="flex items-center gap-2 rounded-xl border border-border-subtle bg-white p-3 hover:border-blue/30 hover:shadow-sm transition-all"
              >
                <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-muted">
                  <path d="M19 12H5m6 6-6-6 6-6" />
                </svg>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">Précédent</p>
                  <p className="mt-0.5 truncate text-xs font-bold text-navy sm:text-sm">{prev.title}</p>
                </div>
              </Link>
            ) : <div />}

            {next ? (
              <Link
                href={`/realisations/${next.slug}`}
                className="flex items-center justify-end gap-2 rounded-xl border border-border-subtle bg-white p-3 text-right hover:border-blue/30 hover:shadow-sm transition-all"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">Suivant</p>
                  <p className="mt-0.5 truncate text-xs font-bold text-navy sm:text-sm">{next.title}</p>
                </div>
                <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-muted">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            ) : <div />}
          </nav>
        ) : null}
      </div>
    </main>
  );
}
