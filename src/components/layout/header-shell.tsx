"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { site } from "@/config/site";

type HeaderShellProps = { logo: React.ReactNode };

const NAV_ITEMS  = site.navigation;
const QUOTE_HREF = "#contact";
const FOCUSABLE  = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function sectionId(href: string): string {
  return href.startsWith("#") ? href.slice(1) : href;
}

function getNavHeight(): number {
  const header = document.querySelector("header");
  return header ? header.getBoundingClientRect().height : 80;
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - getNavHeight() - 8);
  gsap.to(window, { duration: 0.9, ease: "power3.inOut", scrollTo: { y: top, autoKill: false }, overwrite: true });
  history.replaceState(null, "", `#${id}`);
}

export function HeaderShell({ logo }: HeaderShellProps) {
  const [scrolled,       setScrolled]       = useState(false);
  const [activeSection,  setActiveSection]  = useState("accueil");
  const [menuOpen,       setMenuOpen]       = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef      = useRef<HTMLDivElement>(null);
  const navListRef    = useRef<HTMLUListElement>(null);
  const indicatorRef  = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    ScrollTrigger.refresh();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const imgs = Array.from(document.querySelectorAll("img"));
    Promise.all(
      imgs.map((img) => new Promise<void>((res) => {
        if (img.complete) { res(); return; }
        img.addEventListener("load",  () => res(), { once: true });
        img.addEventListener("error", () => res(), { once: true });
      })),
    ).then(() => ScrollTrigger.refresh());
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => sectionId(i.href));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav       = navListRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    let alive     = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const links   = Array.from(nav.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"));
    const active  = links.find((l) => l.dataset.section === activeSection) ?? links[0];
    let current   = active;

    const place = (link: HTMLAnchorElement | undefined, animate: boolean) => {
      if (!link) return;
      current = link;
      const vars = { x: link.offsetLeft, scaleX: link.offsetWidth, autoAlpha: 1 };
      if (!animate || reduced.matches) { gsap.set(indicator, vars); return; }
      gsap.to(indicator, { ...vars, duration: 0.35, ease: "power3.out", overwrite: "auto" });
    };

    const onEnter  = (e: Event) => place(e.currentTarget as HTMLAnchorElement, true);
    const onLeave  = ()         => place(active, true);
    const onResize = ()         => { if (alive) place(current, false); };

    place(active, false);
    links.forEach((l) => { l.addEventListener("mouseenter", onEnter); l.addEventListener("focus", onEnter); });
    nav.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);

    return () => {
      alive = false;
      links.forEach((l) => { l.removeEventListener("mouseenter", onEnter); l.removeEventListener("focus", onEnter); });
      nav.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
      gsap.killTweensOf(indicator);
    };
  }, [activeSection]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const cb = (e: MediaQueryListEvent) => { if (e.matches) setMenuOpen(false); };
    mq.addEventListener("change", cb);
    return () => mq.removeEventListener("change", cb);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); closeMenu(); return; }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const [first, last] = [items[0], items[items.length - 1]];
      const a = document.activeElement;
      if (e.shiftKey) { if (a === first || !panelRef.current.contains(a)) { e.preventDefault(); last.focus(); } }
      else            { if (a === last  || !panelRef.current.contains(a)) { e.preventDefault(); first.focus(); } }
    };

    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [menuOpen, closeMenu]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      setActiveSection(id);
      closeMenu();
      requestAnimationFrame(() => scrollToSection(id));
    },
    [closeMenu],
  );

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-[0_8px_28px_-18px_rgba(11,42,111,0.5)]" : "shadow-none"}`}>
      <div className={`container-page flex items-center justify-between gap-4 transition-[height] duration-300 ease-out ${scrolled ? "h-16" : "h-20"}`}>

        <a href="#accueil" onClick={(e) => handleNavClick(e, "accueil")} className="shrink-0" aria-label="Retour à l'accueil">
          {logo}
        </a>

        <nav aria-label="Navigation principale" className="flex items-center gap-6">

          <div className="relative hidden lg:block">
            <ul ref={navListRef} className="flex items-center gap-8">
              {NAV_ITEMS.map((item) => {
                const id     = sectionId(item.href);
                const active = activeSection === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      data-nav-link=""
                      data-section={id}
                      aria-current={active ? "true" : undefined}
                      onClick={(e) => handleNavClick(e, id)}
                      className="inline-flex py-1 font-body text-[17px] font-bold text-navy transition-colors hover:text-blue"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <span ref={indicatorRef} aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-px origin-left rounded-full bg-yellow opacity-0" />
          </div>

          <a href={QUOTE_HREF} onClick={(e) => handleNavClick(e, "contact")} className="btn btn-accent hidden font-body text-[17px] font-bold lg:inline-flex">
            Demander un devis
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-navy hover:bg-surface lg:hidden"
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>

          {menuOpen && (
            <div
              ref={panelRef}
              id="menu-mobile"
              className={`fixed inset-x-0 z-40 overflow-y-auto bg-white lg:hidden ${scrolled ? "top-16 h-[calc(100dvh-4rem)]" : "top-20 h-[calc(100dvh-5rem)]"}`}
            >
              <div className="container-page flex min-h-full flex-col py-6">
                <ul className="flex flex-col">
                  {NAV_ITEMS.map((item) => {
                    const id     = sectionId(item.href);
                    const active = activeSection === id;
                    return (
                      <li key={item.href} className="border-b border-border-subtle">
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, id)}
                          aria-current={active ? "true" : undefined}
                          className="flex min-h-14 w-full items-center justify-between gap-4 py-3 font-body text-2xl font-semibold text-navy"
                        >
                          <span>{item.label}</span>
                          {active && <span aria-hidden="true" className="h-1 w-8 shrink-0 rounded-full bg-yellow" />}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto space-y-4 pt-8">
                  <a href={`tel:${site.phones[0]}`} className="flex min-h-11 items-center justify-center rounded-full border border-border-subtle px-5 py-2 font-body text-base font-medium text-navy hover:bg-surface">
                    Appeler : {site.phones[0]}
                  </a>
                  <a href={QUOTE_HREF} onClick={(e) => handleNavClick(e, "contact")} className="btn btn-accent w-full">
                    Demander un devis
                  </a>
                </div>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
