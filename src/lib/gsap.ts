"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin);

export const ANIMATION = {
  ease: "power3.out",
  duration: 0.8,
  stagger: 0.1,
} as const;

export { gsap, ScrollTrigger, ScrollToPlugin, useGSAP };
