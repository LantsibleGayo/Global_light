import { z } from "zod";
import {
  CONTACT_LIMITS,
  isValidTogolesePhone,
} from "@/lib/contact-rules";

export const contactSchema = z.object({
  name: z
    .string({ error: "Indiquez votre nom." })
    .trim()
    .min(CONTACT_LIMITS.name.min, {
      error: "Indiquez votre nom (2 caractères minimum).",
    })
    .max(CONTACT_LIMITS.name.max, {
      error: "Le nom ne doit pas dépasser 80 caractères.",
    }),
  phone: z
    .string({ error: "Indiquez votre numéro de téléphone." })
    .trim()
    .max(CONTACT_LIMITS.phone.max, {
      error: "Le numéro ne doit pas dépasser 20 caractères.",
    })
    .refine(isValidTogolesePhone, {
      error:
        "Indiquez un numéro togolais à 8 chiffres (ex. 90 00 00 00 ou +228 90 00 00 00).",
    }),
  message: z
    .string({ error: "Écrivez votre message." })
    .trim()
    .min(CONTACT_LIMITS.project.min, {
      error: "Décrivez votre projet en 10 caractères minimum.",
    })
    .max(CONTACT_LIMITS.project.max, {
      error: "Le message ne doit pas dépasser 1000 caractères.",
    }),
  honeypot: z.string().max(200).optional().default(""),
  startedAt: z.number().int().nonnegative(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<
  Record<"name" | "phone" | "message" | "honeypot", string>
>;

export function contactFieldErrors(error: z.ZodError): ContactFieldErrors {
  const fields: ContactFieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path[0];
    if (
      (key === "name" || key === "phone" || key === "message" || key === "honeypot") &&
      !fields[key]
    ) {
      fields[key] = issue.message;
    }
  }

  return fields;
}
