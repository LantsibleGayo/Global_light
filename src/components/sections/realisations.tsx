import Link from "next/link";
import { site } from "@/config/site";
import { ProjectImage } from "@/components/realisations/project-image";
import { projects } from "@/data/projects";

const cardImageSizes =
  "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw";

export function Realisations() {
  return (
    <section
      id="realisations"
      aria-labelledby="realisations-title"
      className="relative isolate bg-gradient-to-b from-navy/90 to-blue/85 pt-16 pb-0 lg:pt-20"
    >
      <div
        aria-hidden="true"
        className="grid-white pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10">
        <div className="text-center">
          <p className="section-kicker reveal reveal-kicker font-body text-[14px] font-semibold uppercase tracking-[0.14em] text-yellow">
            {site.sectionKickers.realisations}
          </p>
          <h2 id="realisations-title" className="reveal reveal-title mt-2 text-h2 font-extrabold text-white">
            Nos réalisations
          </h2>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 lg:mt-14 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <article className="group relative flex h-full flex-col rounded-2xl bg-white p-2 shadow-xl shadow-navy-deep/20 transition-transform duration-[450ms] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-4">
                {/* Lien couvre-tout sur mobile */}
                <Link
                  href={`/realisations/${project.slug}`}
                  aria-label={`Voir le projet : ${project.type}, ${project.year}`}
                  className="absolute inset-0 z-10 sm:hidden"
                />
                <div style={{ "--i": index } as React.CSSProperties} className="reveal reveal-photo relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e2e8f4] transition-transform duration-[450ms] group-hover:scale-[1.06]">
                  <ProjectImage
                    src={project.image}
                    alt={project.alt}
                    sizes={cardImageSizes}
                    className="project-image"
                  />
                </div>

                <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
                  <h3 className="font-display text-sm font-extrabold text-navy sm:text-xl">
                    {project.type}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-muted sm:text-base">
                    {project.year}
                  </p>

                  <div className="mt-auto pt-2 sm:pt-4">
                    <Link
                      href={`/realisations/${project.slug}`}
                      aria-label={`Voir le projet : ${project.type}, ${project.year}`}
                      className="hidden sm:inline-flex btn btn-primary w-full sm:w-auto text-sm"
                    >
                      Voir le projet
                      <svg
                        aria-hidden="true"
                        focusable="false"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="project-link-arrow h-5 w-5"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-12 bg-yellow">
        <div className="container-page flex flex-col items-start justify-between gap-5 py-8 sm:flex-row sm:items-center lg:py-10">
          <p className="font-display text-2xl font-bold text-navy lg:text-3xl">
            Vos projets, notre expertise
          </p>
          <Link href="/contact#devis" className="btn btn-primary shrink-0">
            Parler à un ingénieur
          </Link>
        </div>
      </div>
    </section>
  );
}
