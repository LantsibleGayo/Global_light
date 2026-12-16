"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ANIMATION, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const MOBILE_QUERY  = "(max-width: 767px)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const DEFAULT_DIST  = 48;
const MOBILE_DIST   = 24;

const AUTO_DIRS = ["fade-up", "fade-left", "fade-right", "fade-up", "fade-right", "fade-left"] as const;

type Cleanup = () => void;

function dataNumber(el: HTMLElement, key: string, fallback: number): number {
  const raw = el.dataset[key];
  if (!raw) return fallback;
  const v = Number.parseFloat(raw);
  return Number.isFinite(v) ? v : fallback;
}

function entryDistance(el: HTMLElement, isMobile: boolean): number {
  const d = Math.abs(dataNumber(el, "distance", DEFAULT_DIST));
  return isMobile ? Math.min(d, MOBILE_DIST) : d;
}

function markAnimated(elements: HTMLElement[]): void {
  new Set(elements).forEach((el) => {
    el.dataset.animated = "true";
    gsap.set(el, { clearProps: "transform,opacity,visibility,clipPath" });
  });
}

function triggerFor(el: HTMLElement, start = "top 105%") {
  if (el.dataset.trigger === "load") return undefined;
  return { trigger: el, start: el.dataset.start || start, once: true };
}

function reveal(el: HTMLElement, animation: string, isMobile: boolean): void {
  if (animation === "fade-in") {
    gsap.fromTo(el, { autoAlpha: 0 }, {
      autoAlpha: 1,
      duration: dataNumber(el, "duration", ANIMATION.duration),
      delay: dataNumber(el, "delay", 0),
      ease: ANIMATION.ease,
      overwrite: "auto",
      scrollTrigger: triggerFor(el),
      onComplete: () => markAnimated([el]),
    });
    return;
  }

  const dir  = isMobile ? "fade-up" : animation;
  const dist = entryDistance(el, isMobile);
  const from: gsap.TweenVars = { autoAlpha: 0 };

  if (dir === "fade-left")       from.x = -dist;
  else if (dir === "fade-right") from.x =  dist;
  else if (dir === "fade-down")  from.y = -dist;
  else                           from.y =  dist;

  gsap.fromTo(el, from, {
    autoAlpha: 1, x: 0, y: 0,
    duration: dataNumber(el, "duration", ANIMATION.duration),
    delay: dataNumber(el, "delay", 0),
    ease: ANIMATION.ease,
    overwrite: "auto",
    scrollTrigger: triggerFor(el),
    onComplete: () => markAnimated([el]),
  });
}

function revealScale(el: HTMLElement): void {
  const scale = dataNumber(el, "scale", 0.96);
  gsap.fromTo(el, { autoAlpha: 0, scale }, {
    autoAlpha: 1, scale: 1,
    duration: dataNumber(el, "duration", ANIMATION.duration),
    delay: dataNumber(el, "delay", 0),
    ease: ANIMATION.ease,
    overwrite: "auto",
    scrollTrigger: triggerFor(el),
    onComplete: () => markAnimated([el]),
  });
}

function revealClip(el: HTMLElement): void {
  const fromClip = el.dataset.clip === "left" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 100% 0%)";
  const duration = dataNumber(el, "duration", ANIMATION.duration);
  const zoom     = el.querySelector<HTMLElement>("[data-reveal-zoom]");
  const zoomScale = zoom ? dataNumber(zoom, "revealZoom", 1.1) : 1;

  const tl = gsap.timeline({
    delay: dataNumber(el, "delay", 0),
    scrollTrigger: triggerFor(el),
    onComplete: () => markAnimated(zoom ? [el, zoom] : [el]),
  });

  tl.fromTo(el, { clipPath: fromClip, opacity: 0 }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration, ease: ANIMATION.ease, overwrite: "auto" }, 0);
  if (zoom) tl.fromTo(zoom, { scale: zoomScale }, { scale: 1, duration: duration + 0.2, ease: "power2.out" }, 0);
}

function revealStagger(el: HTMLElement, isMobile: boolean, autoIndex: number): void {
  const children = Array.from(el.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
  if (!children.length) return;

  const stagger   = dataNumber(el, "stagger", ANIMATION.stagger);
  const cDir      = el.dataset.direction ?? "up";
  const cDist     = dataNumber(el, "distance", DEFAULT_DIST);
  const cDuration = dataNumber(el, "duration", ANIMATION.duration);
  const altDirs   = ["up", "left", "right", "up", "right", "left"];
  const animated: HTMLElement[] = [];

  const tl = gsap.timeline({
    delay: dataNumber(el, "delay", 0),
    scrollTrigger: triggerFor(el, "top 105%"),
    onComplete: () => markAnimated(animated),
  });

  children.forEach((child, i) => {
    if (child.dataset.anim) return;

    let dir: string;
    if (isMobile)                     dir = "up";
    else if (child.dataset.itemDirection) dir = child.dataset.itemDirection;
    else if (cDir !== "up")           dir = cDir;
    else                              dir = altDirs[(autoIndex + i) % altDirs.length];

    const rawDist = dataNumber(child, "itemDistance", cDist);
    const dist    = isMobile ? Math.min(Math.abs(rawDist), MOBILE_DIST) : Math.abs(rawDist);
    const from: gsap.TweenVars = { autoAlpha: 0 };

    if (dir === "left")       from.x = -dist;
    else if (dir === "right") from.x =  dist;
    else if (dir === "down")  from.y = -dist;
    else                      from.y =  dist;

    const scale = dataNumber(child, "itemScale", 1);
    if (scale !== 1) from.scale = scale;

    const dur = dataNumber(child, "itemDuration", cDuration);
    const pos = i * stagger + dataNumber(child, "itemDelay", 0);

    tl.fromTo(child, from, { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: dur, ease: ANIMATION.ease, overwrite: "auto" }, pos);
    animated.push(child);

    const clip = child.querySelector<HTMLElement>("[data-reveal-clip]");
    if (clip) {
      tl.fromTo(clip, { clipPath: "inset(0% 0% 100% 0%)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: dur + 0.2, ease: ANIMATION.ease }, pos);
      animated.push(clip);
    }

    const zoom = child.querySelector<HTMLElement>("[data-reveal-zoom]");
    if (zoom) {
      tl.fromTo(zoom, { scale: dataNumber(zoom, "revealZoom", 1.1) }, { scale: 1, duration: dur + 0.2, ease: "power2.out" }, pos);
      animated.push(zoom);
    }
  });
}

function revealWords(el: HTMLElement): void {
  const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
  if (!words.length) { reveal(el, "fade-up", false); return; }

  const dur = dataNumber(el, "duration", ANIMATION.duration);
  const tl  = gsap.timeline({
    delay: dataNumber(el, "delay", 0),
    scrollTrigger: triggerFor(el, "top 105%"),
    onComplete: () => markAnimated([el, ...words]),
  });

  gsap.set(el, { autoAlpha: 1 });
  tl.fromTo(words, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: dur, stagger: 0.06, ease: ANIMATION.ease }, 0);

  const underline = el.querySelector<SVGPathElement>(".hero-title-underline path");
  if (underline) {
    gsap.set(underline, { strokeDasharray: 100, strokeDashoffset: 100 });
    tl.to(underline, { strokeDashoffset: 0, duration: 0.65, ease: "power2.out" }, ">");
  }
}

function setupParallax(el: HTMLElement, isMobile: boolean): void {
  if (isMobile) return;
  const dist = dataNumber(el, "distance", 60);
  gsap.fromTo(el, { y: 0 }, { y: dist, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
}

function setupPulse(el: HTMLElement, cleanups: Cleanup[]): void {
  const tween = gsap.to(el, { scale: 1.02, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
  const scope = el.closest<HTMLElement>("[data-pulse-scope]") ?? el.parentElement;
  if (!scope) return;
  const pause  = () => tween.pause();
  const resume = () => tween.play();
  scope.addEventListener("mouseenter", pause);
  scope.addEventListener("mouseleave", resume);
  cleanups.push(() => { scope.removeEventListener("mouseenter", pause); scope.removeEventListener("mouseleave", resume); });
}

function setupPinDrop(el: HTMLElement): void {
  gsap.fromTo(el, { y: -40, autoAlpha: 0, scale: 0.9 }, {
    y: 0, autoAlpha: 1, scale: 1,
    duration: 1.1,
    delay: dataNumber(el, "delay", 0.1),
    ease: "bounce.out",
    scrollTrigger: triggerFor(el, "top 105%"),
    onComplete: () => markAnimated([el]),
  });
}

function setupPinPulse(el: HTMLElement): void {
  gsap.set(el, { scale: 0.6, opacity: 0 });
  gsap.fromTo(el, { scale: 0.6, opacity: 0.55 }, {
    scale: 1.8, opacity: 0, duration: 1.6, ease: "power1.out", repeat: -1, repeatDelay: 0.8,
    scrollTrigger: triggerFor(el, "top 105%"),
  });
}

function setupShine(el: HTMLElement): void {
  const shine = el.querySelector<HTMLElement>(".btn-shine");
  if (!shine) return;
  gsap.set(shine, { xPercent: -160, skewX: -18, opacity: 0 });
  const tl = gsap.timeline({ delay: dataNumber(el, "delay", 0) + 0.45, scrollTrigger: triggerFor(el, "top 105%") });
  tl.to(shine, { opacity: 1, duration: 0.01 })
    .fromTo(shine, { xPercent: -160, skewX: -18 }, { xPercent: 160, duration: 1, ease: "power2.inOut" })
    .to(shine, { opacity: 0, duration: 0.01 });
}

export function AnimationProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const scope    = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      if (window.matchMedia(REDUCED_QUERY).matches) {
        root.querySelectorAll<HTMLElement>("[data-anim], [data-word], [data-reveal-zoom], [data-reveal-clip]")
          .forEach((el) => { el.dataset.animated = "true"; });
        return;
      }

      const isMobile = window.matchMedia(MOBILE_QUERY).matches;
      const cleanups: Cleanup[] = [];
      const elements = gsap.utils.toArray<HTMLElement>("[data-anim]", root);
      let autoIndex  = 0;

      elements.forEach((el) => {
        delete el.dataset.animated;

        switch (el.dataset.anim) {
          case "fade-up":
          case "fade-down":
          case "fade-left":
          case "fade-right":
          case "fade-in":
            reveal(el, el.dataset.anim, isMobile);
            break;
          case "fade-auto":
            reveal(el, isMobile ? "fade-up" : AUTO_DIRS[autoIndex++ % AUTO_DIRS.length], isMobile);
            break;
          case "scale-in":
            revealScale(el);
            break;
          case "clip-reveal":
            revealClip(el);
            break;
          case "stagger":
            revealStagger(el, isMobile, autoIndex++);
            break;
          case "split-words":
            revealWords(el);
            break;
          case "parallax":
            setupParallax(el, isMobile);
            break;
          case "pulse":
            setupPulse(el, cleanups);
            break;
          case "pin-drop":
            setupPinDrop(el);
            break;
          case "pin-pulse":
            setupPinPulse(el);
            break;
          default:
            reveal(el, "fade-up", isMobile);
        }

        if (el.hasAttribute("data-shine")) setupShine(el);
      });

      let alive = true;
      const refresh = () => { if (alive) ScrollTrigger.refresh(); };

      document.fonts?.ready.then(refresh);
      Promise.all(
        Array.from(root.querySelectorAll("img")).map((img) =>
          new Promise<void>((res) => {
            if (img.complete) { res(); return; }
            img.addEventListener("load",  () => res(), { once: true });
            img.addEventListener("error", () => res(), { once: true });
          }),
        ),
      ).then(refresh);

      const timer = window.setTimeout(refresh, 650);
      window.addEventListener("load", refresh);

      return () => {
        alive = false;
        window.clearTimeout(timer);
        window.removeEventListener("load", refresh);
        cleanups.forEach((c) => c());
      };
    },
    { scope, dependencies: [pathname], revertOnUpdate: true },
  );

  return <div ref={scope} className="contents">{children}</div>;
}
