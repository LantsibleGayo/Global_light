"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import {
  CONTACT_LIMITS,
  isValidTogolesePhone,
} from "@/lib/contact-rules";
import type { ContactFieldErrors } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";

const fieldBase =
  "min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-base text-navy shadow-sm placeholder:text-muted";

function fieldClass(hasError: boolean): string {
  return `${fieldBase} ${
    hasError
      ? "border-[#b42318] focus:border-[#b42318]"
      : "border-border-subtle focus:border-blue"
  }`;
}

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.14.82.84-3.06-.2-.31a8.1 8.1 0 0 1-1.25-4.33c0-4.48 3.64-8.12 8.12-8.12 4.48 0 8.12 3.64 8.12 8.12 0 4.48-3.64 8.12-8.12 8.12zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
    </svg>
  );
}

function validate(values: FormData): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  const name = String(values.get("name") ?? "").trim();
  if (name.length < CONTACT_LIMITS.name.min) {
    errors.name = "Indiquez votre nom (2 caractères minimum).";
  } else if (name.length > CONTACT_LIMITS.name.max) {
    errors.name = "Le nom ne doit pas dépasser 80 caractères.";
  }

  const phone = String(values.get("phone") ?? "").trim();
  if (!isValidTogolesePhone(phone)) {
    errors.phone =
      "Indiquez un numéro togolais à 8 chiffres (ex. 90 00 00 00).";
  }

  const message = String(values.get("message") ?? "").trim();
  if (message.length < CONTACT_LIMITS.project.min) {
    errors.message = "Décrivez votre projet en 10 caractères minimum.";
  } else if (message.length > CONTACT_LIMITS.project.max) {
    errors.message = "Le message ne doit pas dépasser 1000 caractères.";
  }

  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const startedAtRef = useRef(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "loading") return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const nextErrors = validate(values);

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      setFeedback("");
      const firstKey = Object.keys(nextErrors)[0];
      const field = form.elements.namedItem(firstKey);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setStatus("loading");
    setFeedback("");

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

      if (!response.ok) throw new Error("contact request failed");

      const result = (await response.json()) as { ok?: boolean };
      if (!result.ok) throw new Error("contact request failed");

      form.reset();
      setStatus("success");
      setFeedback("Merci ! Nous vous répondons rapidement.");
    } catch {
      setStatus("error");
      setFeedback(
        "L'envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp ci-dessous.",
      );
    }
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="mt-6 flex flex-col"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
      >
        <label htmlFor="contact-honeypot">Ne pas remplir</label>
        <input
          id="contact-honeypot"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          maxLength={200}
        />
      </div>

      <div>
        <label
          htmlFor="contact-name"
          className="font-body text-[15px] font-semibold text-navy"
        >
          Nom
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={CONTACT_LIMITS.name.max}
          placeholder="Votre nom"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`mt-1.5 ${fieldClass(Boolean(errors.name))}`}
        />
        {errors.name ? (
          <p
            id="contact-name-error"
            className="mt-1.5 text-base font-medium text-[#b42318]"
          >
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-phone"
          className="font-body text-[15px] font-semibold text-navy"
        >
          Téléphone
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={CONTACT_LIMITS.phone.max}
          placeholder="Ex. 90 00 00 00"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className={`mt-1.5 ${fieldClass(Boolean(errors.phone))}`}
        />
        {errors.phone ? (
          <p
            id="contact-phone-error"
            className="mt-1.5 text-base font-medium text-[#b42318]"
          >
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="font-body text-[15px] font-semibold text-navy"
        >
          Votre projet
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          maxLength={CONTACT_LIMITS.project.max}
          placeholder="Décrivez votre projet, le type de bâtiment, le lieu…"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`mt-1.5 ${fieldClass(Boolean(errors.message))}`}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-1.5 text-base font-medium text-[#b42318]"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-accent mt-6 min-h-12 w-full font-extrabold disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="h-5 w-5 animate-spin motion-reduce:animate-none"
            >
              <path d="M12 3a9 9 0 1 0 9 9" />
            </svg>
            Envoi en cours…
          </>
        ) : (
          "Envoyer ma demande"
        )}
      </button>

      <a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn mt-3 min-h-12 w-full bg-whatsapp font-semibold text-navy hover:bg-[#1eb85a]"
      >
        <WhatsAppIcon />
        Écrire sur WhatsApp
      </a>

      <p
        role="status"
        aria-live="polite"
        className={`mt-4 min-h-6 text-base font-medium ${
          status === "error"
            ? "text-[#b42318]"
            : status === "success"
              ? "text-[#067647]"
              : "text-muted"
        }`}
      >
        {feedback}
      </p>
    </form>
  );
}
