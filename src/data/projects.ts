export type Project = {
  slug: string;
  title: string;
  type: string;
  year: number;
  image: string;
  alt: string;
  gallery?: { image: string; alt: string }[];
};

// À CONFIRMER : projets d'exemple, à remplacer par les réalisations réelles.
export const projects = [
  // À CONFIRMER
  {
    slug: "centre-de-formation",
    title: "Centre de formation",
    type: "Centre de formation",
    year: 2024,
    image: "/images/Campus Jefo.jpeg",
    alt: "Vue extérieure du campus",
    gallery: [
      {
        image: "/images/Campus Jefo.jpeg",
        alt: "Vue extérieure du campus",
      },
      {
        image: "/images/Campus Jefo(1).jpeg",
        alt: "Salle de réunion du campus",
      },
      {
        image: "/images/Campus Jefo(2).jpeg",
        alt: "Espace d'accueil du campus",
      },
      {
        image: "/images/Campus Jefo(3).jpeg",
        alt: "Espace de travail du campus",
      },
      {
        image: "/images/Campus Jefo(4).jpeg",
        alt: "Façade du campus",
      },
    ],
  },
  // À CONFIRMER
  {
    slug: "immeuble-residentiel",
    title: "Immeuble résidentiel",
    type: "Immeuble résidentiel",
    year: 2023,
    image: "/images/realisations/immeuble-residentiel-1.jpg",
    alt: "Vue 1 de l'immeuble résidentiel",
    gallery: [
      {
        image: "/images/realisations/immeuble-residentiel-1.jpg",
        alt: "Vue 1 de l'immeuble résidentiel",
      },
      {
        image: "/images/realisations/immeuble-residentiel-2.jpg",
        alt: "Vue 2 de l'immeuble résidentiel",
      },
      {
        image: "/images/realisations/immeuble-residentiel-3.jpg",
        alt: "Vue 3 de l'immeuble résidentiel",
      },
      {
        image: "/images/realisations/immeuble-residentiel-4.jpg",
        alt: "Vue 4 de l'immeuble résidentiel",
      },
      {
        image: "/images/realisations/immeuble-residentiel-5.jpg",
        alt: "Vue 5 de l'immeuble résidentiel",
      },
    ],
  },
  // À CONFIRMER
  {
    slug: "ecole-primaire",
    title: "École primaire",
    type: "École primaire",
    year: 2022,
    image: "/images/realisations/ecole-primaire-1.jpg",
    alt: "Vue 1 de l'école primaire",
    gallery: [
      {
        image: "/images/realisations/ecole-primaire-1.jpg",
        alt: "Vue 1 de l'école primaire",
      },
      {
        image: "/images/realisations/ecole-primaire-2.jpg",
        alt: "Vue 2 de l'école primaire",
      },
      {
        image: "/images/realisations/ecole-primaire-3.jpg",
        alt: "Vue 3 de l'école primaire",
      },
      {
        image: "/images/realisations/ecole-primaire-4.jpg",
        alt: "Vue 4 de l'école primaire",
      },
      {
        image: "/images/realisations/ecole-primaire-5.jpg",
        alt: "Vue 5 de l'école primaire",
      },
    ],
  },
  // À CONFIRMER
  {
    slug: "ouvrage-dart",
    title: "Ouvrage d'art",
    type: "Ouvrage d'art",
    year: 2021,
    image: "/images/art 1.jpeg",
    alt: "Vue de l'ouvrage d'art",
    gallery: [
      {
        image: "/images/art 1.jpeg",
        alt: "Vue extérieure de l'ouvrage d'art",
      },
      {
        image: "/images/art 2.jpeg",
        alt: "Détail de l'ouvrage d'art",
      },
      {
        image: "/images/art 3",
        alt: "Autre vue de l'ouvrage d'art",
      },
    ],
  },
  // À CONFIRMER
  {
    slug: "batiment-administratif",
    title: "Bâtiment administratif",
    type: "Bâtiment administratif",
    year: 2020,
    image: "/images/batiment 1.jpeg",
    alt: "Vue extérieure du bâtiment",
    gallery: [
      {
        image: "/images/batiment 1.jpeg",
        alt: "Vue extérieure du bâtiment",
      },
      {
        image: "/images/batiment 2.jpeg",
        alt: "Vue intérieure du bâtiment",
      },
      {
        image: "/images/batiment 3.jpeg",
        alt: "Vue intérieure du bâtiment",
      },
      {
        image: "/images/batiment 4.jpeg",
        alt: "Vue intérieure du bâtiment",
      },
      {
        image: "/images/batiment 5.jpeg",
        alt: "Vue intérieure du bâtiment",
      },
    ],
  },
  // À CONFIRMER
  {
    slug: "logements-sociaux",
    title: "Logements sociaux",
    type: "Logements sociaux",
    year: 2019,
    image: "/images/residentiel",
    alt: "Vue extérieure d'un logement résidentiel",
    gallery: [
      {
        image: "/images/residentiel",
        alt: "Vue extérieure d'un logement résidentiel",
      },
      {
        image: "/images/residentiel2",
        alt: "Vue extérieure d'un logement résidentiel",
      },
      {
        image: "/images/residentiel3",
        alt: "Vue extérieure d'un logement résidentiel",
      },
      {
        image: "/images/reidentiel4",
        alt: "Vue extérieure d'un logement résidentiel",
      },
      {
        image: "/images/residentiel5",
        alt: "Vue extérieure d'un logement résidentiel",
      },
    ],
  },
] satisfies Project[];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
