type RateLimitEntry = {
  count: number;
  resetAt: number;
};

export type RateLimitResult =
  | { ok: true; remaining: number; resetAt: number }
  | { ok: false; retryAfter: number; resetAt: number };

const DEFAULT_LIMIT = 5;
const DEFAULT_WINDOW_MS = 10 * 60 * 1000;
const MAX_ENTRIES = 5_000;

const entries = new Map<string, RateLimitEntry>();

function sweep(now: number) {
  for (const [key, entry] of entries) {
    if (entry.resetAt <= now) {
      entries.delete(key);
    }
  }
}

export function rateLimit(
  key: string,
  limit: number = DEFAULT_LIMIT,
  windowMs: number = DEFAULT_WINDOW_MS,
): RateLimitResult {
  const now = Date.now();

  if (entries.size >= MAX_ENTRIES) {
    sweep(now);
    if (entries.size >= MAX_ENTRIES) {
      entries.clear();
    }
  }

  const entry = entries.get(key);

  if (!entry || entry.resetAt <= now) {
    const resetAt = now + windowMs;
    entries.set(key, { count: 1, resetAt });
    return { ok: true, remaining: limit - 1, resetAt };
  }

  if (entry.count >= limit) {
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
      resetAt: entry.resetAt,
    };
  }

  entry.count += 1;

  return { ok: true, remaining: limit - entry.count, resetAt: entry.resetAt };
}
