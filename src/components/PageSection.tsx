"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Enveloppe une section de page et anime son entrée :
 * - fondu + léger glissement vers le haut dès que le composant est monté
 * - les éléments enfants avec data-anim sont animés par AnimationProvider
 *   mais avec start="top 100%" pour qu'ils se déclenchent dès qu'ils sont dans le viewport
 */
export function PageSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Vérifier prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Animation d'entrée de la section entière
    gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform,opacity",
      }
    );
  }, []);

  return (
    <div ref={ref} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
