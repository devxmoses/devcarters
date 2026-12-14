/**
 * Fixed-window-log rate limiter held in memory.
 *
 * On serverless platforms each warm instance has its own memory, so this is a
 * best-effort limit per instance. Together with the honeypot and timing checks
 * it is proportionate for a personal contact form. For a strict global limit,
 * swap this for a shared store (e.g. Upstash Redis) behind the same interface.
 */
export type RateLimitResult = { ok: true } | { ok: false; retryAfterSeconds: number };

export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return function check(key: string, now: number = Date.now()): RateLimitResult {
    const windowStart = now - windowMs;
    const recent = (hits.get(key) ?? []).filter((t) => t > windowStart);

    if (recent.length >= limit) {
      hits.set(key, recent);
      const retryAfterSeconds = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000));
      return { ok: false, retryAfterSeconds };
    }

    recent.push(now);
    hits.set(key, recent);

    // Opportunistic cleanup so the map cannot grow without bound.
    if (hits.size > 5000) {
      for (const [k, times] of hits) {
        if (times.every((t) => t <= windowStart)) hits.delete(k);
      }
    }
    return { ok: true };
  };
}
