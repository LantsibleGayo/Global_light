import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { site, type FormationIcon } from "@/config/site";

const photoAlt =
  "Formateur du BTP expliquant un plan à des étudiants en génie civil";
const photoSrc = "/images/formation.png";
const photoSizes = "(min-width:1024px) 50vw, 100vw";

const icons: Record<FormationIcon, React.ReactNode> = {
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </>
  ),
  helmet: (
    <>
      <path d="M4 15a8 8 0 0 1 16 0" />
      <path d="M3 15h18v3H3z" />
      <path d="M9.5 15V7a2.5 2.5 0 0 1 5 0v8" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 6.2a3 3 0 0 1 0 5.6" />
      <path d="M17.5 13.6a5.5 5.5 0 0 1 3 4.9" />
    </>
  ),
  certificate: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 8h6M7 11h4" />
      <circle cx="16.5" cy="16.5" r="3.5" />
      <path d="M14.5 19.5v3l2-1.2 2 1.2v-3" />
    </>
  ),
};

function formationImageExists(): boolean {
  return existsSync(path.join(process.cwd(), "public", "images", "formation.png"));
}

export function Formation() {
  const { title, highlights, programme, cta, href } = site.formation;
  const hasPhoto = formationImageExists();

  return (
    <section
      id="formation"
      aria-labelledby="formation-title"
      className="diagonal-top diagonal-white relative isolate bg-white pb-14 pt-28 lg:pb-[72px] lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-yellow/15 to-transparent"
      />

      <div className="container-page relative z-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-[45fr_55fr] lg:gap-10">
          <div className="lg:h-full">
            <div className="reveal reveal-photo relative aspect-[4/3] overflow-hidden rounded-[20px] bg-blue-pale shadow-[0_24px_60px_-30px_rgba(11,42,111,0.45)] lg:aspect-auto lg:h-full lg:min-h-[480px]">
              {hasPhoto ? (
                <Image
                  src={photoSrc}
                  alt={photoAlt}
                  fill
                  sizes={photoSizes}
                  loading="lazy"
                  className="formation-photo object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={photoAlt}
                  className="flex h-full w-full items-center justify-center bg-blue-pale"
                >
                  <svg
                    aria-hidden="true"
                    focusable="false"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-14 w-14 text-navy/25"
                  >
                    <rect x="3" y="3" width="18" height="13" rx="1.5" />
                    <path d="M12 16v3M8 21l4-2 4 2" />
                    <path d="M7 7h5M7 10h3" />
                  </svg>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:h-full">
            <div>
              <p className="section-kicker reveal reveal-kicker font-body text-[14px] font-semibold uppercase tracking-[0.14em] text-blue">
                {site.sectionKickers.formation}
              </p>
              <h2
                id="formation-title"
                className="reveal reveal-title mt-2 text-h2 font-extrabold text-navy"
              >
                {title}
              </h2>

              <ul className="mt-6 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
                {highlights.map((highlight, index) => (
                  <li
                    key={highlight.label}
                    style={{ "--i": index } as React.CSSProperties}
                    className="reveal reveal-up"
                  >
                    <div className="flex h-full items-center gap-3 rounded-2xl border border-blue/25 bg-blue-pale p-4 transition-transform duration-[450ms] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-yellow">
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-5 w-5"
                        >
                          {icons[highlight.icon]}
                        </svg>
                      </span>

                      {highlight.lead ? (
                        <p className="font-body text-base font-bold leading-tight text-navy">
                          <span className="block text-2xl font-extrabold leading-none">
                            {highlight.lead}
                          </span>
                          <span className="mt-1 block">{highlight.label}</span>
                        </p>
                      ) : (
                        <p className="font-body text-base font-bold leading-snug text-navy">
                          {highlight.label}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-navy">
                Au programme
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 lg:grid-cols-2">
                {programme.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-body text-[16px] leading-snug text-navy"
                  >
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-display font-bold text-blue"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={href}
              target="_blank"
              rel="noreferrer"
              className="btn btn-accent w-full font-extrabold shadow-[0_16px_32px_-14px_rgba(255,194,14,0.9)] motion-reduce:hover:bg-yellow"
            >
              {cta}
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
