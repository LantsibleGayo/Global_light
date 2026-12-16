"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryImage = { image: string; alt: string };

type ProjectGalleryProps = {
  images: GalleryImage[];
  mainSizes?: string;
  thumbSizes?: string;
  className?: string;
};

export function ProjectGallery({
  images,
  mainSizes = "(min-width:1280px) 896px, 100vw",
  thumbSizes = "(min-width:640px) 25vw, 33vw",
  className = "",
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex];

  return (
    <div className={`container-page mt-6 ${className}`}>
      {/* Image principale */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e2e8f4] shadow-lg sm:aspect-[16/9]">
        <Image
          key={active.image}
          src={active.image}
          alt={active.alt}
          fill
          sizes={mainSizes}
          priority={activeIndex === 0}
          className="object-cover transition-opacity duration-300"
        />
      </div>

      {/* Miniatures — affichées seulement si plusieurs images */}
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
          {images.map((img, index) => (
            <li key={img.image}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={img.alt}
                aria-pressed={index === activeIndex}
                className={`relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#e2e8f4] transition-all duration-200 ${
                  index === activeIndex
                    ? "ring-2 ring-blue ring-offset-2"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.image}
                  alt={img.alt}
                  fill
                  sizes={thumbSizes}
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
