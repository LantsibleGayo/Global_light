"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { CONTACT_LIMITS, isValidTogolesePhone } from "@/lib/contact-rules";
import type { ContactFieldErrors } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

function fieldClass(hasError: boolean): string {
  const base =
    "w-full rounded-xl border bg-gray-50 px-3.5 py-2.5 text-[16px] font-semibold text-navy placeholder:text-[15px] placeholder:font-medium placeholder:text-muted/60 transition-[border-color,box-shadow] duration-200 focus:outline-none";
  return hasError
    ? `${base} border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200`
    : `${base} border-border-subtle focus:border-blue focus:ring-2 focus:ring-blue/20`;
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.14.82.84-3.06-.2-.31a8.1 8.1 0 0 1-1.25-4.33c0-4.48 3.64-8.12 8.12-8.12 4.48 0 8.12 3.64 8.12 8.12 0 4.48-3.64 8.12-8.12 8.12zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
    </svg>
  );
}

function FieldIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted/50">
      {children}
    </span>
  );
}

function validate(values: FormData): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = String(values.get("name") ?? "").trim();
  if (name.length < CONTACT_LIMITS.name.min) errors.name = "Nom requis (2 caractères min).";
  else if (name.length > CONTACT_LIMITS.name.max) errors.name = "Nom trop long.";

  const phone = String(values.get("phone") ?? "").trim();
  if (!isValidTogolesePhone(phone)) errors.phone = "Numéro togolais à 8 chiffres (ex. 90 00 00 00).";

  const message = String(values.get("message") ?? "").trim();
  if (message.length < CONTACT_LIMITS.project.min) errors.message = "Décrivez votre projet (10 caractères min).";
  else if (message.length > CONTACT_LIMITS.project.max) errors.message = "Message trop long (1000 max).";

  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const startedAtRef = useRef(0);

  useEffect(() => { startedAtRef.current = Date.now(); }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      const firstKey = Object.keys(nextErrors)[0];
      const field = form.elements.namedItem(firstKey);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: String(values.get("name") ?? ""),
          phone: String(values.get("phone") ?? ""),
          message: String(values.get("message") ?? ""),
          honeypot: String(values.get("honeypot") ?? ""),
          startedAt: startedAtRef.current || Date.now(),
        }),
      });

      if (!response.ok) throw new Error("failed");
      const result = (await response.json()) as { ok?: boolean };
      if (!result.ok) throw new Error("failed");

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  /* ── Écran de succès ── */
  if (status === "success") {
    return (
      <div className="mt-3 flex flex-col items-center gap-4 rounded-2xl border border-green-200 bg-green-50 px-6 py-8 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
            className="h-7 w-7 text-green-600">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>
        <div>
          <p className="text-base font-extrabold text-green-800">Message envoyé !</p>
          <p className="mt-1 text-[14px] text-green-700">
            Merci, nous vous répondons dans les plus brefs délais.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-1 text-[13px] font-semibold text-green-700 underline underline-offset-2 hover:text-green-900"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="mt-3 flex flex-col gap-3">

      {/* Honeypot caché */}
      <div aria-hidden="true" className="pointer-events-none absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-honeypot">Ne pas remplir</label>
        <input id="contact-honeypot" name="honeypot" type="text" tabIndex={-1} autoComplete="off" maxLength={200} />
      </div>

      {/* Nom */}
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-[14px] font-extrabold text-navy">
          Nom complet
        </label>
        <div className="relative">
          <FieldIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </FieldIcon>
          <input
            id="contact-name" name="name" type="text" autoComplete="name" required
            maxLength={CONTACT_LIMITS.name.max} placeholder="Votre nom"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={`pl-9 ${fieldClass(Boolean(errors.name))}`}
          />
        </div>
        {errors.name && <p id="err-name" className="mt-1 text-[14px] font-bold text-red-500">{errors.name}</p>}
      </div>

      {/* Téléphone */}
      <div>
        <label htmlFor="contact-phone" className="mb-1.5 block text-[14px] font-extrabold text-navy">
          Téléphone
        </label>
        <div className="relative">
          <FieldIcon>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M6.6 3h2.2l1.2 4-1.7 1.3a12.4 12.4 0 0 0 5.4 5.4L15 12l4 1.2v2.2a2.2 2.2 0 0 1-2.4 2.2A15.5 15.5 0 0 1 4.4 5.4 2.2 2.2 0 0 1 6.6 3z" />
            </svg>
          </FieldIcon>
          <input
            id="contact-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required
            maxLength={CONTACT_LIMITS.phone.max} placeholder="Ex. 90 00 00 00"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className={`pl-9 ${fieldClass(Boolean(errors.phone))}`}
          />
        </div>
        {errors.phone && <p id="err-phone" className="mt-1 text-[14px] font-bold text-red-500">{errors.phone}</p>}
      </div>

      {/* Projet */}
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-[14px] font-extrabold text-navy">
          Votre projet
        </label>
        <textarea
          id="contact-message" name="message" rows={3} required
          maxLength={CONTACT_LIMITS.project.max}
          placeholder="Décrivez votre projet, le type de bâtiment, le lieu…"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "err-message" : undefined}
          className={`${fieldClass(Boolean(errors.message))} min-h-[84px] resize-y text-[16px] font-bold`}
        />
        {errors.message && <p id="err-message" className="mt-1 text-[14px] font-bold text-red-500">{errors.message}</p>}
      </div>

      {/* Erreur globale */}
      {status === "error" && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 h-4 w-4 shrink-0 text-red-500">
            <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" />
          </svg>
          <p className="text-[13px] text-red-700">
            L&apos;envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.
          </p>
        </div>
      )}

      {/* Bouton envoyer */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-accent mt-1 min-h-11 w-full font-extrabold disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
              className="h-5 w-5 animate-spin">
              <path d="M12 3a9 9 0 1 0 9 9" />
            </svg>
            Envoi en cours…
          </>
        ) : (
          <>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              className="h-5 w-5">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
            Envoyer ma demande
          </>
        )}
      </button>

      {/* WhatsApp */}
      <a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn min-h-11 w-full bg-whatsapp font-semibold text-white hover:bg-[#1eb85a]"
      >
        <WhatsAppIcon />
        Écrire sur WhatsApp
      </a>
    </form>
  );
}
