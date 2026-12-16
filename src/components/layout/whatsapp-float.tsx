"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/config/site";

export function WhatsAppFloat() {
  const pathname = usePathname();
  const floatRef = useRef<HTMLAnchorElement>(null);
  const [contactState, setContactState] = useState<{
    path: string;
    hidden: boolean;
  }>({ path: "", hidden: false });

  const hiddenInContact =
    contactState.path === pathname && contactState.hidden;

  useGSAP(
    () => {
      const element = floatRef.current;
      if (!element) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        gsap.set(element, { scale: 1, autoAlpha: 1 });
        return;
      }

      gsap.set(element, { scale: 0, autoAlpha: 0 });

      gsap.to(element, {
        scale: 1,
        autoAlpha: 1,
        duration: 0.55,
        delay: 1.5,
        ease: "back.out(1.7)",
      });

      gsap
        .timeline({ repeat: -1, repeatDelay: 4.2, delay: 2.5 })
        .to(element, {
          scale: 1.06,
          duration: 0.4,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        });
    },
    { scope: floatRef },
  );

  useEffect(() => {
    const section = document.getElementById("contact");
    if (!section) return;

    const mobile = window.matchMedia("(max-width: 1023px)");
    let intersecting = false;

    const update = () => {
      setContactState({
        path: pathname,
        hidden: intersecting && mobile.matches,
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        update();
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    mobile.addEventListener("change", update);

    return () => {
      observer.disconnect();
      mobile.removeEventListener("change", update);
    };
  }, [pathname]);

  return (
    <a
      ref={floatRef}
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire sur WhatsApp"
      className={`fixed bottom-5 right-5 z-30 h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-navy shadow-lg shadow-navy/25 transition-[scale] duration-300 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100 ${
        hiddenInContact ? "hidden lg:inline-flex" : "inline-flex"
      }`}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-8 w-8"
      >
        <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.14.82.84-3.06-.2-.31a8.1 8.1 0 0 1-1.25-4.33c0-4.48 3.64-8.12 8.12-8.12 4.48 0 8.12 3.64 8.12 8.12 0 4.48-3.64 8.12-8.12 8.12zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
      </svg>
    </a>
  );
}
