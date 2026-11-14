import Image from "next/image";
import { site } from "@/config/site";
import { WhatsAppQrCode } from "@/components/contact/whatsapp-qr";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${site.location.lat},${site.location.lng}`;

function displayPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^228/, "");
  return digits.replace(/(\d{2})(\d{2})(\d{2})(\d{2})/, "$1 $2 $3 $4");
}

const icons = {
  phone: (
    <path d="M6.6 3h2.2l1.2 4-1.7 1.3a12.4 12.4 0 0 0 5.4 5.4L15 12l4 1.2v2.2a2.2 2.2 0 0 1-2.4 2.2A15.5 15.5 0 0 1 4.4 5.4 2.2 2.2 0 0 1 6.6 3z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
} as const;

function ContactIcon({ name }: { name: keyof typeof icons }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-white">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        {icons[name]}
      </svg>
    </span>
  );
}

function MapVisual() {
  return (
    <Image
      src="/images/carte lome.png"
      alt="Carte de Lomé, Togo — localisation BG Structure Engineering"
      fill
      sizes="(min-width: 1024px) 560px, 100vw"
      loading="lazy"
      className="object-cover"
    />
  );
}

export function ContactCard() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-blue/15 bg-white shadow-[0_24px_60px_-30px_rgba(11,42,111,0.35)]">
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ouvrir notre localisation dans Google Maps"
        className="relative block aspect-[9/5] w-full overflow-hidden bg-[#e2e8f4] cursor-pointer"
      >
        <div className="absolute inset-0 scale-150 origin-[55%_45%]">
          <MapVisual />
        </div>

        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-base font-semibold text-navy shadow-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-yellow" />
          {site.location.label}
        </span>

        <span className="absolute bottom-3 right-3 inline-flex min-h-10 items-center gap-2 rounded-full border border-border-subtle bg-white/95 px-4 py-2 text-sm font-semibold text-navy shadow-sm">
          Ouvrir dans Google Maps
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className="h-4 w-4">
            <path d="M14 4h6v6M20 4l-9 9" />
            <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
          </svg>
        </span>
      </a>

      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
        <ul className="space-y-4 text-navy">
          <li className="flex items-center gap-3">
            <ContactIcon name="phone" />
            <span className="flex flex-wrap items-center gap-x-1 text-base font-semibold tabular-nums">
              <span className="sr-only">Téléphone : </span>
              <a
                href={`tel:${site.phones[0]}`}
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {displayPhone(site.phones[0])}
              </a>
              <span aria-hidden="true"> / </span>
              <a
                href={`tel:${site.phones[1]}`}
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                {displayPhone(site.phones[1])}
              </a>
            </span>
          </li>

          <li className="flex items-center gap-3">
            <ContactIcon name="mail" />
            <span className="min-w-0 text-base font-semibold">
              <span className="sr-only">Email : </span>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
            </span>
          </li>

          <li className="flex items-center gap-3">
            <ContactIcon name="pin" />
            <span className="text-base font-semibold">
              <span className="sr-only">Lieu : </span>
              {site.location.label}
            </span>
          </li>
        </ul>

        <WhatsAppQrCode />
      </div>
    </div>
  );
}
