import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

const LOGO_SRC = "/images/logo.png";
const LOGO_FILE = path.join(process.cwd(), "public", "images", "logo.png");

type LogoProps = {
  tone?: "default" | "light";
};

export function Logo({ tone = "default" }: LogoProps) {
  const hasLogoFile = existsSync(LOGO_FILE);
  const light = tone === "light";

  return (
    <Link
      href="/"
      aria-label={`${site.name} – Accueil`}
      className="inline-flex shrink-0 items-center"
    >
      {hasLogoFile ? (
        <Image
          src={LOGO_SRC}
          alt=""
          width={500}
          height={500}
          preload={!light}
          unoptimized
          className={`h-24 w-24 object-contain ${
            light ? "rounded-xl bg-white p-1" : ""
          }`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`grid h-24 w-24 place-items-center rounded-full font-display text-2xl font-bold tracking-tight ${
            light
              ? "bg-white/10 text-yellow ring-1 ring-white/25"
              : "bg-navy text-yellow"
          }`}
        >
          {site.initials}
        </span>
      )}
    </Link>
  );
}
