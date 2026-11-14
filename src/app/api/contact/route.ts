import { NextResponse } from "next/server";
import { MIN_FORM_FILL_MS } from "@/lib/contact-rules";
import { rateLimit } from "@/lib/rate-limit";
import { contactFieldErrors, contactSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 8_192;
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

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

/**
 * Envoie un message WhatsApp au propriétaire via CallMeBot.
 * Activation (une seule fois) : envoyer "I allow callmebot to send me messages"
 * au +34 644 61 97 99 sur WhatsApp pour obtenir votre apikey.
 */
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

  const ownerPhone  = process.env.CALLMEBOT_PHONE;   // ex. 22873205201 (sans +)
  const callMeBotKey = process.env.CALLMEBOT_APIKEY; // clé reçue de CallMeBot

  if (!ownerPhone || !callMeBotKey) {
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 503 },
    );
  }

  const safeName    = stripHeaderBreaks(parsed.data.name).slice(0, 80);
  const safePhone   = stripHeaderBreaks(parsed.data.phone).slice(0, 20);
  const safeMessage = parsed.data.message.slice(0, 500);

  const whatsappMessage = [
    "📋 *Nouvelle demande — site BG*",
    "",
    `👤 Nom : ${safeName}`,
    `📞 Tél : ${safePhone}`,
    "",
    `💬 Projet :`,
    safeMessage,
  ].join("\n");

  try {
    await sendWhatsApp(ownerPhone, callMeBotKey, whatsappMessage);
  } catch {
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
