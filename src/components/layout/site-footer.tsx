import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { site } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container-page py-12 lg:py-16">
        <div
          data-anim="stagger"
          data-direction="up"
          data-distance="24"
          data-stagger="0.1"
          data-delay="0.05"
          className="grid items-center gap-8 text-center lg:grid-cols-3 lg:items-start lg:text-left"
        >
          <div className="flex justify-center lg:justify-start">
            <Logo tone="light" />
          </div>

          <p className="rotate-[-1deg] font-hand text-[28px] text-white lg:text-[28px] lg:text-center">
            {site.tagline}
          </p>

          <nav
            aria-label="Navigation secondaire"
            className="lg:justify-self-end"
          >
            <ul className="flex flex-nowrap items-center justify-center gap-x-4 lg:max-w-xs lg:justify-end">
              {site.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-[13px] text-white/85 underline-offset-4 hover:text-yellow hover:underline sm:text-[15px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          data-anim="fade-in"
          data-start="top 96%"
          data-duration="0.6"
          data-delay="0.15"
          className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-center text-[15px] text-white/85 sm:flex-row sm:text-left"
        >
          <p>
            © {year} {site.name}. Tous droits réservés.
          </p>
          <Link
            href="/mentions-legales"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-yellow hover:underline"
          >
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}
