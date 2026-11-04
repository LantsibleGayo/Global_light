"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/config/site";

type HeaderShellProps = {
  logo: React.ReactNode;
};

const contactHref =
  site.navigation.find((item) => item.label === "Contact")?.href ?? "/contact";
const quoteHref = `${contactHref}#devis`;

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderShell({ logo }: HeaderShellProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const open = menuPath !== null && menuPath === pathname;

  const closeMenu = useCallback(() => {
    setMenuPath(null);
    setHeaderVisible(true);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 8);
      setHeaderVisible(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
          menuPath !== null ||
          currentY < 120 ||
          currentY < lastScrollY.current,
      );
      lastScrollY.current = currentY;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuPath]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuPath(null);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const firstFocusable = panel?.querySelector<HTMLElement>(focusableSelector);
    requestAnimationFrame(() => firstFocusable?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(focusableSelector),
      );
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !panel.contains(active)) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (active === last || !panel.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, closeMenu]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-transform duration-[450ms] motion-reduce:transition-none ${
        scrolled ? "shadow-sm" : "shadow-none"
      } ${
        headerVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container-page flex h-24 items-center justify-between gap-4">
        {logo}

        <nav
          aria-label="Navigation principale"
          className="flex items-center gap-6"
        >
          <ul className="hidden items-center gap-8 lg:flex">
            {site.navigation.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative py-1 font-body text-base font-medium text-navy hover:text-blue after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:rounded-full after:bg-yellow after:transition-transform after:duration-[450ms] ${
                      active
                        ? "after:scale-x-100"
                        : "after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href={quoteHref}
            className="btn btn-accent hidden font-body lg:inline-flex"
          >
            Demander un devis
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setMenuPath(open ? null : pathname)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-navy hover:bg-surface lg:hidden"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-6 w-6"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          {open ? (
            <div
              ref={panelRef}
              id="menu-mobile"
              className="fixed inset-x-0 top-24 z-40 h-[calc(100dvh-6rem)] overflow-y-auto bg-white lg:hidden"
            >
              <div className="container-page flex min-h-full flex-col py-6">
                <ul className="flex flex-col">
                  {site.navigation.map((item) => {
                    const active = isActivePath(pathname, item.href);

                    return (
                      <li
                        key={item.href}
                        className="border-b border-border-subtle"
                      >
                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={active ? "page" : undefined}
                          className="flex min-h-14 items-center justify-between gap-4 py-3 font-body text-2xl font-semibold text-navy"
                        >
                          <span>{item.label}</span>
                          {active ? (
                            <span
                              aria-hidden="true"
                              className="h-1 w-8 shrink-0 rounded-full bg-yellow"
                            />
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto space-y-4 pt-8">
                  <a
                    href={`tel:${site.phones[0]}`}
                    className="flex min-h-11 items-center justify-center rounded-full border border-border-subtle px-5 py-2 font-body text-base font-medium text-navy hover:bg-surface"
                  >
                    Appeler : {site.phones[0]}
                  </a>
                  <Link
                    href={quoteHref}
                    onClick={closeMenu}
                    className="btn btn-accent w-full"
                  >
                    Demander un devis
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
