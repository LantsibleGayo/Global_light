import { NextResponse } from "next/server";
import { MIN_FORM_FILL_MS } from "@/lib/contact-rules";
import { rateLimit } from "@/lib/rate-limit";
import { contactFieldErrors, contactSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8_192;
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const UNAVAILABLE_MESSAGE =
  "Service momentanément indisponible, écrivez-nous sur WhatsApp.";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function toHtmlParagraph(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`);

  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "Trop de demandes envoyées. Réessayez dans quelques minutes.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfter) },
      },
    );
  }

  const raw = await request.text();

  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Requête trop volumineuse." },
      { status: 413 },
    );
  }

  let payload: unknown;

  try {
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Requête invalide." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Formulaire invalide.",
        fields: contactFieldErrors(parsed.error),
      },
      { status: 422 },
    );
  }

  if (parsed.data.honeypot.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const elapsed = Date.now() - parsed.data.startedAt;

  if (elapsed < MIN_FORM_FILL_MS) {
    return NextResponse.json(
      { ok: false, error: "Formulaire invalide." },
      { status: 422 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "BG Structure Engineering <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 503 },
    );
  }

  const safeName = stripHeaderBreaks(parsed.data.name).slice(0, 80);
  const safePhone = stripHeaderBreaks(parsed.data.phone).slice(0, 20);
  const safeMessage = parsed.data.message.slice(0, 1_000);

  const textBody = [
    "Nouvelle demande de devis",
    "",
    `Nom : ${safeName}`,
    `Téléphone : ${safePhone}`,
    "",
    "Projet :",
    safeMessage,
  ].join("\n");

  const htmlBody = [
    "<h2>Nouvelle demande de devis</h2>",
    `<p><strong>Nom :</strong> ${escapeHtml(safeName)}</p>`,
    `<p><strong>Téléphone :</strong> ${escapeHtml(safePhone)}</p>`,
    `<p><strong>Projet :</strong><br />${toHtmlParagraph(safeMessage)}</p>`,
  ].join("");

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: "Nouvelle demande de devis — site BG",
        text: textBody,
        html: htmlBody,
      }),
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Email delivery failed");
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
