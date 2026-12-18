export type Project = {
  slug: string;
  title: string;
  type: string;
  year: number;
  image: string;
  alt: string;
  gallery?: { image: string; alt: string }[];
};

export const projects = [
  {
    slug: "projet-1",
    title: "Projet 1",
    type: "Réalisation BTP",
    year: 2024,
    image: "/images/Projet 1/projet1.jpeg",
    alt: "Vue principale du projet 1",
    gallery: [
      { image: "/images/Projet 1/projet 2.jpeg", alt: "Vue 2 du projet 1" },
      { image: "/images/Projet 1/projet 3.jpeg", alt: "Vue 3 du projet 1" },
      { image: "/images/Projet 1/projet 4.jpeg", alt: "Vue 4 du projet 1" },
      { image: "/images/Projet 1/projet 5.jpeg", alt: "Vue 5 du projet 1" },
      { image: "/images/Projet 1/projet 6.jpeg", alt: "Vue 6 du projet 1" },
    ],
  },
  {
    slug: "projet-2",
    title: "Projet 2",
    type: "Réalisation BTP",
    year: 2024,
    image: "/images/Projet 2/Projet 1.jpeg",
    alt: "Vue principale du projet 2",
    gallery: [
      { image: "/images/Projet 2/Projet 2.jpeg", alt: "Vue 2 du projet 2" },
      { image: "/images/Projet 2/Projet 3.jpeg", alt: "Vue 3 du projet 2" },
      { image: "/images/Projet 2/Projet 4.jpeg", alt: "Vue 4 du projet 2" },
      { image: "/images/Projet 2/Projet 5.jpeg", alt: "Vue 5 du projet 2" },
      { image: "/images/Projet 2/Projet 6.jpeg", alt: "Vue 6 du projet 2" },
      { image: "/images/Projet 2/Projet 7.jpeg", alt: "Vue 7 du projet 2" },
    ],
  },
  {
    slug: "projet-3",
    title: "Projet 3",
    type: "Réalisation BTP",
    year: 2024,
    image: "/images/Projet 3/Projet 1.png",
    alt: "Vue principale du projet 3",
    gallery: [
      { image: "/images/Projet 3/Projet 2.png",  alt: "Vue 2 du projet 3" },
      { image: "/images/Projet 3/Projet 3.png",  alt: "Vue 3 du projet 3" },
      { image: "/images/Projet 3/Projet 4.png",  alt: "Vue 4 du projet 3" },
      { image: "/images/Projet 3/Projet 5.png",  alt: "Vue 5 du projet 3" },
      { image: "/images/Projet 3/Projet 6.jpeg", alt: "Vue 6 du projet 3" },
      { image: "/images/Projet 3/Projet 7.jpeg", alt: "Vue 7 du projet 3" },
      { image: "/images/Projet 3/Projet 8.jpeg", alt: "Vue 8 du projet 3" },
    ],
  },
  {
    slug: "projet-4",
    title: "Projet 4",
    type: "Réalisation BTP",
    year: 2024,
    image: "/images/Projet 4/Projet 1.jpeg",
    alt: "Vue principale du projet 4",
    gallery: [
      { image: "/images/Projet 4/Projet 2.jpeg", alt: "Vue 2 du projet 4" },
      { image: "/images/Projet 4/Projet 3.jpeg", alt: "Vue 3 du projet 4" },
      { image: "/images/Projet 4/Projet 4.jpeg", alt: "Vue 4 du projet 4" },
      { image: "/images/Projet 4/Projet 5.jpeg", alt: "Vue 5 du projet 4" },
      { image: "/images/Projet 4/Projet 6.jpeg", alt: "Vue 6 du projet 4" },
    ],
  },
  {
    slug: "projet-5",
    title: "Projet 5",
    type: "Réalisation BTP",
    year: 2024,
    image: "/images/Projet 5/projet 1.jpeg",
    alt: "Vue principale du projet 5",
    gallery: [
      { image: "/images/Projet 5/projet 2.jpeg", alt: "Vue 2 du projet 5" },
      { image: "/images/Projet 5/projet 3.jpeg", alt: "Vue 3 du projet 5" },
      { image: "/images/Projet 5/projet 4.jpeg", alt: "Vue 4 du projet 5" },
      { image: "/images/Projet 5/projet 5.jpeg", alt: "Vue 5 du projet 5" },
      { image: "/images/Projet 5/projet 6.jpeg", alt: "Vue 6 du projet 5" },
      { image: "/images/Projet 5/projet 7.jpeg", alt: "Vue 7 du projet 5" },
      { image: "/images/Projet 5/projet 8.jpeg", alt: "Vue 8 du projet 5" },
      { image: "/images/Projet 5/projet 9.jpeg", alt: "Vue 9 du projet 5" },
    ],
  },
  {
    slug: "projet-6",
    title: "Projet 6",
    type: "Réalisation BTP",
    year: 2024,
    image: "/images/Projet 6/projet 1.jpeg",
    alt: "Vue principale du projet 6",
    gallery: [
      { image: "/images/Projet 6/Projet 2.jpeg", alt: "Vue 2 du projet 6" },
      { image: "/images/Projet 6/Projet 3.jpeg", alt: "Vue 3 du projet 6" },
      { image: "/images/Projet 6/Projet 4.jpeg", alt: "Vue 4 du projet 6" },
      { image: "/images/Projet 6/Projet 5.jpeg", alt: "Vue 5 du projet 6" },
      { image: "/images/Projet 6/Projet 6.jpeg", alt: "Vue 6 du projet 6" },
      { image: "/images/Projet 6/Projet 7.jpeg", alt: "Vue 7 du projet 6" },
      { image: "/images/Projet 6/Projet 8.jpeg", alt: "Vue 8 du projet 6" },
      { image: "/images/Projet 6/Projet 9.jpeg", alt: "Vue 9 du projet 6" },
    ],
  },
] satisfies Project[];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
