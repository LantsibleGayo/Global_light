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

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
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
      images: [
        {
          url: project.image,
          width: 800,
          height: 600,
          alt: project.alt,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <main id="contenu" className="flex-1 bg-paper">
      <div className="container-page py-16 lg:py-24">
        <article>
          <header className="max-w-3xl">
            <p className="font-body text-base font-semibold uppercase tracking-[0.14em] text-blue">
              Réalisation
            </p>
            <h1 className="mt-3 text-h1 font-extrabold text-navy">
              {project.title}
            </h1>
            <ul className="mt-6 flex flex-wrap gap-2">
              <li className="rounded-full bg-navy/5 px-4 py-2 text-base font-semibold text-navy">
                {project.type}
              </li>
              <li className="rounded-full bg-navy/5 px-4 py-2 text-base font-semibold text-navy">
                {project.year}
              </li>
            </ul>
          </header>

          <div className="relative mt-8 aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#e2e8f4] shadow-lg shadow-navy/10 lg:mt-10">
            <ProjectImage
              src={project.image}
              alt={project.alt}
              sizes="(min-width:1024px) 896px, 100vw"
            />
          </div>

          {project.gallery && project.gallery.length > 1 ? (
            <ul className="mt-5 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
              {project.gallery.slice(1).map((image) => (
                <li
                  key={image.image}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#e2e8f4]"
                >
                  <ProjectImage
                    src={image.image}
                    alt={image.alt}
                    sizes="(min-width:640px) 25vw, 50vw"
                  />
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-10">
            <Link href="/#realisations" className="btn btn-primary">
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M19 12H5m6 6-6-6 6-6" />
              </svg>
              Toutes les réalisations
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
