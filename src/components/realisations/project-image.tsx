import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";

type ProjectImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

function publicImageExists(src: string): boolean {
  return existsSync(
    path.join(process.cwd(), "public", src.replace(/^\//, "")),
  );
}

export function ProjectImage({
  src,
  alt,
  sizes,
  className,
}: ProjectImageProps) {
  if (!publicImageExists(src)) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center bg-[#e2e8f4]"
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
          className="h-12 w-12 text-navy/30"
        >
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-4h6v4" />
          <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading="lazy"
      className={`object-cover ${className ?? ""}`}
    />
  );
}
