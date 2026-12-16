import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import {
  Reveal,
  RevealStagger,
  RevealStaggerItem,
} from "@/components/Reveal";
import { site } from "@/config/site";

const photoAlt =
  "Formateur du BTP expliquant un plan à des étudiants en génie civil";
const photoSrc = "/images/formation.png";
const photoSizes = "(min-width:1024px) 50vw, 100vw";

function formationImageExists(): boolean {
  return existsSync(path.join(process.cwd(), "public", "images", "formation.png"));
}

export function Formation() {
  const { title, programme, cta, href } = site.formation;
  const hasPhoto = formationImageExists();

  return (
    <section
      aria-labelledby="formation-title"
      className="relative isolate bg-white pb-14 pt-16 lg:pb-[72px] lg:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-yellow/15 to-transparent"
      />

      <div className="container-page relative z-10">
        <div className="grid items-stretch gap-8 lg:grid-cols-[45fr_55fr] lg:gap-10">
          <div className="lg:h-full">
            <div
              data-anim="clip-reveal"
              data-clip="left"
              data-duration="0.9"
              className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-blue-pale shadow-[0_24px_60px_-30px_rgba(11,42,111,0.45)] lg:aspect-auto lg:h-full lg:min-h-[480px]"
            >
              <div data-reveal-zoom="1.1" className="relative h-full w-full">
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
          </div>

          <div className="flex flex-col justify-between gap-8 lg:h-full">
            <div>
              <Reveal direction="right">
                <h2
                  id="formation-title"
                  className="text-h2 font-extrabold text-navy"
                >
                  {title}
                </h2>
              </Reveal>

              <RevealStagger
                as="ul"
                className="mt-6 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2"
                stagger={0.08}
              >
                {programme.map((item, index) => (
                  <RevealStaggerItem
                    as="li"
                    direction="right"
                    key={item}
                    className="h-full"
                  >
                    <div className="flex h-full items-start gap-3 rounded-2xl border border-blue/25 bg-blue-pale p-4 transition-transform duration-[450ms] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-display text-lg font-extrabold text-blue"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="font-body text-[15px] font-semibold leading-snug text-navy">
                        {item}
                      </p>
                    </div>
                  </RevealStaggerItem>
                ))}
              </RevealStagger>
            </div>

            <Reveal direction="right" data-shine="" data-delay="0.1">
              <Link
                href={href}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent w-full font-extrabold shadow-[0_16px_32px_-14px_rgba(255,194,14,0.9)] motion-reduce:hover:bg-yellow"
              >
                {cta}
                <span aria-hidden="true" className="btn-shine" />
              </Link>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}
