"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type HeroSceneProps = {
  children: ReactNode;
};

export function HeroScene({ children }: HeroSceneProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const image = hero.querySelector<HTMLElement>(".hero-video-media");
      const viewport = hero.querySelector<HTMLElement>(".hero-video-viewport");

      if (!reducedMotion) {
        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.1 },
            {
              scale: 1,
              duration: 2.4,
              ease: "power2.out",
              clearProps: "transform",
            },
          );
        }
        // Pas de parallaxe scrub sur le viewport — cela décale la position
        // des sections suivantes et casse le scroll au premier clic.
      }
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100dvh-6rem)] flex-col overflow-hidden bg-navy-deep"
    >
      {children}
    </section>
  );
}
