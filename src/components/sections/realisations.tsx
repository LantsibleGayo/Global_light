import Link from "next/link";
import {
  Reveal,
  RevealStagger,
  RevealStaggerItem,
  RevealZoom,
} from "@/components/Reveal";
import { ProjectImage } from "@/components/realisations/project-image";
import { projects } from "@/data/projects";

const cardImageSizes =
  "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw";

export function Realisations() {
  return (
    <section
      aria-labelledby="realisations-title"
      className="relative isolate bg-gradient-to-b from-navy/90 to-blue/85 py-16 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="grid-white pointer-events-none absolute inset-0"
      />

      <div className="container-page relative z-10">
        <Reveal className="text-center">
          <h2 id="realisations-title" className="text-h2 font-extrabold text-white">
            Nos réalisations
          </h2>
        </Reveal>

        <RevealStagger
          as="ul"
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3"
          stagger={0.1}
          delayChildren={0.08}
        >
          {projects.map((project) => (
            <RevealStaggerItem as="li" key={project.slug}>
              <Link
                href={`/realisations/${project.slug}`}
                aria-label={`Voir les détails du projet : ${project.type}, ${project.year}`}
                className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow/80"
              >
              <article className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-xl shadow-navy-deep/20 transition-transform duration-[450ms] group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <div
                  data-reveal-clip=""
                  className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e2e8f4]"
                >
                  <RevealZoom scale={1.15} className="relative h-full w-full">
                    <ProjectImage
                      src={project.image}
                      alt={project.alt}
                      sizes={cardImageSizes}
                      className="project-image transition-transform duration-[450ms] group-hover:scale-105"
                    />
                  </RevealZoom>
                </div>

                <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
                  <h3 className="font-display text-xl font-extrabold text-navy">
                    {project.type}
                  </h3>
                  <p className="mt-1 text-base font-medium text-muted">
                    {project.year}
                  </p>

                  <div className="mt-auto pt-5">
                    <span
                      className="btn btn-primary w-full sm:w-auto"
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
                        className="project-link-arrow h-5 w-5 transition-transform duration-[450ms] group-hover:translate-x-1"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
              </Link>
            </RevealStaggerItem>
          ))}
        </RevealStagger>
      </div>

      <div className="relative z-10 mt-12 bg-yellow">
        <div
          data-pulse-scope=""
          className="container-page flex flex-col items-center justify-center gap-5 py-8 text-center lg:py-10"
        >
          <Reveal
            as="p"
            direction="up"
            className="font-display text-2xl font-bold text-navy lg:text-3xl"
          >
            Vos projets, notre expertise
          </Reveal>
        </div>
      </div>
    </section>
  );
}
