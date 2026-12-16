import { existsSync } from "node:fs";
import path from "node:path";
import { HeroScene } from "@/components/sections/hero-scene";
import { HeroVideo } from "@/components/sections/hero-video";
import { site } from "@/config/site";

function publicFileExists(...segments: string[]): boolean {
  return existsSync(path.join(process.cwd(), "public", ...segments));
}

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((part, index) => {
        if (part.length === 0) return null;
        if (/^\s+$/.test(part)) return part;

        return (
          <span
            key={`${part}-${index}`}
            data-word=""
            className="inline-block will-change-transform"
          >
            {part}
          </span>
        );
      })}
    </>
  );
}

export function Hero() {
  const { title, titleHighlight, secondaryCta } =
    site.hero;

  const highlightIndex = title.indexOf(titleHighlight);
  const hasHighlight = highlightIndex >= 0;
  const before = hasHighlight ? title.slice(0, highlightIndex) : title;
  const after = hasHighlight
    ? title.slice(highlightIndex + titleHighlight.length)
    : "";
  const firstBreak = title.indexOf(" commence");
  const firstLine =
    hasHighlight && firstBreak > 0 ? title.slice(0, firstBreak) : before.trim();
  const secondLine =
    hasHighlight && firstBreak > 0
      ? title.slice(firstBreak + 1, highlightIndex).trim()
      : "";

  const hasPoster = publicFileExists("images", "batiment 1.jpeg");
  const uploadedMp4 = publicFileExists("images", "acceuil.mp4");
  const mp4Src = uploadedMp4 ? "/images/acceuil.mp4" : "/videos/hero.mp4";
  const hasMp4 =
    uploadedMp4 || publicFileExists("videos", "hero.mp4");
  const hasWebm = publicFileExists("videos", "hero.webm");

  return (
    <HeroScene>
      <HeroVideo
        hasPoster={hasPoster}
        hasMp4={hasMp4}
        mp4Src={mp4Src}
        hasWebm={hasWebm}
        controlClassName="bottom-32 right-4"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,28,74,0.98)_0%,rgba(11,42,111,0.88)_42%,rgba(11,42,111,0.2)_100%)]"
      />

      <div className="container-page relative z-10 flex flex-1 flex-col items-center justify-center py-16 text-center lg:py-24">
          <div className="flex max-w-4xl flex-col items-center">
            <h1
              id="hero-title"
              data-anim="split-words"
              data-trigger="load"
              data-delay="0.05"
              aria-label={title}
              className="hero-title-font max-w-4xl text-[clamp(2.5rem,9vw,4.5rem)] leading-[1.1] text-white"
            >
              <span className="hero-line-mask block">
                <span className="hero-line-text block">
                  <span data-word="" className="inline-block will-change-transform">Un</span>{" "}
                  <span data-word="" className="inline-block will-change-transform">bâtiment</span>{" "}
                  <span data-word="" className="inline-block will-change-transform">solide</span>
                </span>
              </span>
              <span className="hero-line-mask block">
                <span className="hero-line-text block">
                  <span data-word="" className="inline-block will-change-transform">commence</span>{" "}
                  <span data-word="" className="inline-block will-change-transform">par</span>{" "}
                  <span data-word="" className="inline-block will-change-transform">une</span>
                </span>
              </span>
              <span className="hero-line-mask block">
                <span className="hero-line-text block">
                  <span className="hero-title-highlight text-yellow">
                    <span data-word="" className="inline-block will-change-transform">bonne</span>{" "}
                    <span data-word="" className="inline-block will-change-transform">étude.</span>
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 280 14"
                      preserveAspectRatio="none"
                      className="hero-title-underline"
                    >
                      <path
                        pathLength="100"
                        d="M3 9C54 5 103 10 151 7s88-1 126-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
              </span>
            </h1>

            <div
              data-anim="fade-up"
              data-trigger="load"
              data-delay="1.75"
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
            >
              <a
                href={secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border-2 border-white px-6 py-3 font-body text-lg font-semibold text-white transition-transform duration-[450ms] hover:bg-white hover:text-navy sm:w-auto"
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.14.82.84-3.06-.2-.31a8.1 8.1 0 0 1-1.25-4.33c0-4.48 3.64-8.12 8.12-8.12 4.48 0 8.12 3.64 8.12 8.12 0 4.48-3.64 8.12-8.12 8.12zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
                </svg>
                {secondaryCta.label}
              </a>
            </div>
          </div>
        </div>

      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="hero-plan pointer-events-none absolute inset-0 z-[1] h-full w-full text-white"
      >
        <defs>
          <marker
            id="hero-plan-arrow"
            viewBox="0 0 10 10"
            refX="5"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M0 0l10 5-10 5z" fill="currentColor" />
          </marker>
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path
            className="hero-plan-line hero-plan-mobile hero-plan-step-1"
            d="M145 315h1150"
            markerStart="url(#hero-plan-arrow)"
            markerEnd="url(#hero-plan-arrow)"
          />
          <path
            className="hero-plan-line hero-plan-mobile hero-plan-step-2"
            d="M145 585h1150"
            markerStart="url(#hero-plan-arrow)"
            markerEnd="url(#hero-plan-arrow)"
          />
          <path
            className="hero-plan-line hero-plan-desktop hero-plan-step-3"
            d="M220 255h1000"
            markerStart="url(#hero-plan-arrow)"
            markerEnd="url(#hero-plan-arrow)"
          />
          <path
            className="hero-plan-line hero-plan-desktop hero-plan-step-4"
            d="M195 325v250"
            markerStart="url(#hero-plan-arrow)"
            markerEnd="url(#hero-plan-arrow)"
          />
          <circle className="hero-plan-line hero-plan-desktop hero-plan-step-5" cx="220" cy="225" r="13" />
          <circle className="hero-plan-line hero-plan-desktop hero-plan-step-6" cx="720" cy="225" r="13" />
          <circle className="hero-plan-line hero-plan-desktop hero-plan-step-7" cx="1220" cy="225" r="13" />
        </g>
        <g
          fill="currentColor"
          fontFamily="var(--font-body)"
          fontSize="16"
          className="tabular-nums"
        >
          <text className="hero-plan-mobile" x="720" y="306" textAnchor="middle">
            6,00
          </text>
          <text className="hero-plan-desktop" x="720" y="247" textAnchor="middle">
            6,00
          </text>
          <text className="hero-plan-desktop" x="178" y="450" textAnchor="middle">
            4,50
          </text>
          <text className="hero-plan-desktop" x="220" y="230" textAnchor="middle">
            A
          </text>
          <text className="hero-plan-desktop" x="720" y="230" textAnchor="middle">
            B
          </text>
          <text className="hero-plan-desktop" x="1220" y="230" textAnchor="middle">
            C
          </text>
        </g>
      </svg>

      <div className="relative z-10 border-t border-white/15 bg-navy/40">
        <div className="container-page py-5">
          <ul className="flex w-full items-center justify-between gap-x-2">
              {site.hero.proofs.map((proof, index) => (
              <li
                data-anim="fade-up"
                data-trigger="load"
                data-delay={2.1 + index * 0.1}
                key={proof}
                className="text-[15px] font-bold text-white whitespace-nowrap"
              >
                {proof}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </HeroScene>
  );
}
