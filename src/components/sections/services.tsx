import Link from "next/link";
import { site } from "@/config/site";

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="diagonal-top diagonal-paper relative isolate bg-paper pb-16 pt-28 lg:pb-24 lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0"
      />

      <svg aria-hidden="true" role="presentation" focusable="false" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth="1.5"       className="services-blueprint pointer-events-none absolute inset-0 h-full w-full text-blue opacity-[0.16]">
        <defs><marker id="blueprint-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0l10 5-10 5z" fill="currentColor" stroke="none"/></marker></defs>
        <path d="M48 48h280v170H48zM188 48v170M48 133h280M48 218h280"/>
        <path d="M42 42h12v12H42zM182 42h12v12H182zM322 42h12v12H322zM42 127h12v12H42zM182 127h12v12H182zM322 127h12v12H322zM42 212h12v12H42zM182 212h12v12H182zM322 212h12v12H322z"/>
        <circle cx="48" cy="26" r="11"/><text x="48" y="30" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">A</text>
        <circle cx="188" cy="26" r="11"/><text x="188" y="30" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">B</text>
        <circle cx="328" cy="26" r="11"/><text x="328" y="30" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">C</text>
        <circle cx="26" cy="48" r="11"/><text x="26" y="52" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">1</text>
        <circle cx="26" cy="133" r="11"/><text x="26" y="137" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">2</text>
        <circle cx="26" cy="218" r="11"/><text x="26" y="222" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">3</text>
        <path d="M48 252h280" markerStart="url(#blueprint-arrow)" markerEnd="url(#blueprint-arrow)"/>
        <text x="188" y="246" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">6,00</text>
        <path d="M360 48v170" markerStart="url(#blueprint-arrow)" markerEnd="url(#blueprint-arrow)"/>
        <text x="374" y="133" fontSize="14" fill="currentColor" stroke="none" transform="rotate(-90 374 133)" textAnchor="middle">4,50</text>
        <g transform="translate(70 600)"><path d="M40 0h50v46H40zM14 46h102v18H14zM0 64h132"/><path d="M40 12h50M40 24h50M40 36h50" opacity="0.6"/><path d="M20 76l12-8M54 76l12-8M88 76l12-8M122 76l12-8"/></g>
        <g transform="translate(852 512)">
          <path d="M0 0h300v200H0zM100 0v200M200 0v200M0 100h300"/>
          <path d="M-6-6h12v12H-6zM94-6h12v12H94zM194-6h12v12H194zM294-6h12v12H294z"/>
          <circle cx="0" cy="-26" r="11"/><text x="0" y="-22" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">1</text>
          <circle cx="100" cy="-26" r="11"/><text x="100" y="-22" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">2</text>
          <circle cx="200" cy="-26" r="11"/><text x="200" y="-22" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">3</text>
          <path d="M0 236h300" markerStart="url(#blueprint-arrow)" markerEnd="url(#blueprint-arrow)"/>
          <text x="150" y="230" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">6,00</text>
          <path d="M330 0v200" opacity="0.5"/><path d="M322 0h16M322 100h16M322 200h16"/>
          <path d="M352 178h44"/><path d="M352 178v6M396 178v6M374 178v6"/>
          <text x="374" y="170" textAnchor="middle" fontSize="14" fill="currentColor" stroke="none">1/100</text>
        </g>
        <g opacity="0.7"><path d="M1080 90h60M1110 60v60M60 380h44M82 358v44M700 760h60M730 730v60M1080 300h30M1095 285v30"/></g>
      </svg>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="services-notes pointer-events-none absolute inset-0 z-0 h-full w-full text-blue"
      >
        <text
          x="386"
          y="146"
          fill="currentColor"
          opacity="0.6"
          fontSize="18"
          className="font-hand"
          transform="rotate(2 386 146)"
        >
          voir coupe A-A
        </text>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.72)_45%,rgba(255,255,255,0)_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy/10 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
      />

      <div className="container-page relative z-10">
        <div>
          <p className="section-kicker reveal reveal-kicker font-body text-[14px] font-semibold uppercase tracking-[0.14em] text-blue">
            {site.sectionKickers.services}
          </p>
          <h2
            id="services-title"
            className="reveal reveal-title mt-2 text-h2 font-extrabold text-navy"
          >
            Nos services
          </h2>
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-2">
          {site.services.map((service, index) => (
            <li
              key={service.slug}
              className={
                index === 0 || index === site.services.length - 1
                  ? "lg:col-span-2"
                  : undefined
              }
            >
              <article
                style={{ "--i": index } as React.CSSProperties}
                className="reveal reveal-card flex flex-col rounded-2xl border border-white/15 bg-navy p-7 shadow-lg shadow-navy/15 transition-transform duration-[450ms] hover:-translate-y-1.5 hover:rotate-[-0.6deg] hover:bg-navy-deep motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="service-number font-display text-6xl font-extrabold leading-none text-yellow"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 font-display text-2xl font-extrabold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-base leading-[1.5] text-white/90">
                  {service.summary}
                </p>

                {service.href ? (
                  <Link
                    href={service.href}
                    className="mt-auto inline-flex min-h-12 items-center gap-2 pt-5 font-body text-base font-semibold text-yellow hover:underline"
                  >
                    En savoir plus
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                ) : null}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
