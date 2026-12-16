import { NextResponse } from "next/server";
import { MIN_FORM_FILL_MS } from "@/lib/contact-rules";
import { rateLimit } from "@/lib/rate-limit";
import { contactFieldErrors, contactSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8_192;
const UNAVAILABLE_MESSAGE =
  "Service momentanément indisponible, écrivez-nous sur WhatsApp.";
const DEST_EMAIL = "lantsiblegayo9@gmail.com";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/** Envoie un email via Resend (API REST, aucune dépendance npm). */
async function sendEmail(
  apiKey: string,
  name: string,
  phone: string,
  message: string,
): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Site BG Structure <onboarding@resend.dev>",
      to: [DEST_EMAIL],
      subject: `Nouvelle demande de ${name}`,
      html: `
        <h2>Nouvelle demande — BG Structure Engineering</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Téléphone :</strong> ${phone}</p>
        <hr/>
        <p><strong>Projet :</strong></p>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
      text: `Nom : ${name}\nTéléphone : ${phone}\n\nProjet :\n${message}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Resend error ${response.status}: ${body}`);
  }
}

/** Envoie un message WhatsApp via CallMeBot (conservé en canal de secours). */
async function sendWhatsApp(phone: string, apiKey: string, message: string): Promise<void> {
  const encoded = encodeURIComponent(message);
  const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encoded}&apikey=${apiKey}`;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`CallMeBot error: ${response.status}`);
  }
}

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`);

  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, error: "Trop de demandes envoyées. Réessayez dans quelques minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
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
      { ok: false, error: "Formulaire invalide.", fields: contactFieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  // Anti-spam honeypot
  if (parsed.data.honeypot.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // Anti-spam timer
  const elapsed = Date.now() - parsed.data.startedAt;
  if (elapsed < MIN_FORM_FILL_MS) {
    return NextResponse.json(
      { ok: false, error: "Formulaire invalide." },
      { status: 422 },
    );
  }

  const safeName    = stripHeaderBreaks(parsed.data.name).slice(0, 80);
  const safePhone   = stripHeaderBreaks(parsed.data.phone).slice(0, 20);
  const safeMessage = parsed.data.message.slice(0, 500);

  const resendKey   = process.env.RESEND_API_KEY;
  const ownerPhone  = process.env.CALLMEBOT_PHONE;
  const callMeBotKey = process.env.CALLMEBOT_APIKEY;

  // Au moins un canal doit être configuré
  if (!resendKey && (!ownerPhone || !callMeBotKey)) {
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 503 },
    );
  }

  const errors: string[] = [];

  // Canal 1 — Email via Resend
  if (resendKey) {
    try {
      await sendEmail(resendKey, safeName, safePhone, safeMessage);
    } catch (err) {
      errors.push(String(err));
    }
  }

  // Canal 2 — WhatsApp via CallMeBot (si configuré)
  if (ownerPhone && callMeBotKey) {
    const whatsappMessage = [
      "📋 *Nouvelle demande — site BG*",
      "",
      `👤 Nom : ${safeName}`,
      `📞 Tél : ${safePhone}`,
      "",
      "💬 Projet :",
      safeMessage,
    ].join("\n");

    try {
      await sendWhatsApp(ownerPhone, callMeBotKey, whatsappMessage);
    } catch (err) {
      errors.push(String(err));
    }
  }

  // Succès si au moins un canal a fonctionné
  const configured = (resendKey ? 1 : 0) + (ownerPhone && callMeBotKey ? 1 : 0);
  if (errors.length >= configured) {
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
