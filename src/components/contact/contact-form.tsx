"use client";

import { useState } from "react";
import { site } from "@/config/site";
import { CONTACT_LIMITS, isValidTogolesePhone } from "@/lib/contact-rules";
import type { ContactFieldErrors } from "@/lib/validation";

const fieldBase =
  "min-h-10 w-full rounded-xl border bg-white px-3 py-2 text-sm text-navy shadow-sm placeholder:text-muted";

function fieldClass(hasError: boolean): string {
  return `${fieldBase} ${
    hasError
      ? "border-[#b42318] focus:border-[#b42318]"
      : "border-border-subtle focus:border-blue"
  }`;
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.39a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.44 9.9-9.9S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.14.82.84-3.06-.2-.31a8.1 8.1 0 0 1-1.25-4.33c0-4.48 3.64-8.12 8.12-8.12 4.48 0 8.12 3.64 8.12 8.12 0 4.48-3.64 8.12-8.12 8.12zm4.46-6.08c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z" />
    </svg>
  );
}

function validate(name: string, phone: string, message: string): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  if (name.length < CONTACT_LIMITS.name.min)
    errors.name = "Indiquez votre nom (2 caractères minimum).";
  else if (name.length > CONTACT_LIMITS.name.max)
    errors.name = "Le nom ne doit pas dépasser 80 caractères.";

  if (!isValidTogolesePhone(phone))
    errors.phone = "Indiquez un numéro togolais à 8 chiffres (ex. 90 00 00 00).";

  if (message.length < CONTACT_LIMITS.project.min)
    errors.message = "Décrivez votre projet en 10 caractères minimum.";
  else if (message.length > CONTACT_LIMITS.project.max)
    errors.message = "Le message ne doit pas dépasser 1000 caractères.";

  return errors;
}

export function ContactForm() {
  const [name, setName]       = useState("");
  const [phone, setPhone]     = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors]   = useState<ContactFieldErrors>({});

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(name.trim(), phone.trim(), message.trim());
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // Construction du message WhatsApp
    const text = [
      "Bonjour, je vous contacte depuis votre site.",
      "",
      `👤 Nom : ${name.trim()}`,
      `📞 Téléphone : ${phone.trim()}`,
      "",
      `💬 Projet :`,
      message.trim(),
    ].join("\n");

    const whatsappNumber = site.whatsapp.replace(/\D/g, "");
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form noValidate onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">

      <div>
        <label htmlFor="contact-name" className="font-body text-[13px] font-semibold text-navy">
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
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={`mt-1 ${fieldClass(Boolean(errors.name))}`}
        />
        {errors.name ? (
          <p id="contact-name-error" className="mt-1 text-xs font-medium text-[#b42318]">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-phone" className="font-body text-[13px] font-semibold text-navy">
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
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className={`mt-1 ${fieldClass(Boolean(errors.phone))}`}
        />
        {errors.phone ? (
          <p id="contact-phone-error" className="mt-1 text-xs font-medium text-[#b42318]">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-message" className="font-body text-[13px] font-semibold text-navy">
          Votre projet
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          required
          maxLength={CONTACT_LIMITS.project.max}
          placeholder="Décrivez votre projet…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`mt-1 ${fieldClass(Boolean(errors.message))}`}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1 text-xs font-medium text-[#b42318]">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="btn btn-accent w-full min-h-10 text-sm font-extrabold"
      >
        <WhatsAppIcon />
        Envoyer via WhatsApp
      </button>

    </form>
  );
}
