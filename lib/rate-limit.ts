/**
 * Rate limiting for the contact endpoint.
 *
 * Uses Upstash Redis sliding-window when `UPSTASH_REDIS_REST_URL` /
 * `UPSTASH_REDIS_REST_TOKEN` are configured (dynamic import → no cost when
 * unused); otherwise falls back to a per-instance in-memory sliding window.
 * Two windows are enforced per key: a sustained 15-minute cap and a 1-minute
 * burst cap. The limiter is keyed on the trusted client IP by the caller.
 */

export type RateLimitResult = { ok: boolean; retryAfterSeconds?: number };

const SUSTAINED_MAX = 3;
const SUSTAINED_WINDOW_MS = 15 * 60_000;
const BURST_MAX = 2;
const BURST_WINDOW_MS = 60_000;

type Limiter = (key: string) => Promise<RateLimitResult>;

let limiterPromise: Promise<Limiter> | null = null;

function retryAfterFromEpoch(resetMs: number): number {
  return Math.max(1, Math.ceil((resetMs - Date.now()) / 1000));
}

async function buildLimiter(): Promise<Limiter> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    try {
      const [{ Ratelimit }, { Redis }] = await Promise.all([
        import("@upstash/ratelimit"),
        import("@upstash/redis"),
      ]);
      const redis = new Redis({ url, token });
      const sustained = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(SUSTAINED_MAX, "15 m"),
        prefix: "contact:sustained",
        analytics: false,
      });
      const burst = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(BURST_MAX, "1 m"),
        prefix: "contact:burst",
        analytics: false,
      });

      return async (key) => {
        const [s, b] = await Promise.all([
          sustained.limit(key),
          burst.limit(key),
        ]);
        if (s.success && b.success) return { ok: true };
        const reset = Math.max(
          s.success ? 0 : s.reset,
          b.success ? 0 : b.reset,
        );
        return { ok: false, retryAfterSeconds: retryAfterFromEpoch(reset) };
      };
    } catch (err) {
      console.error(
        "Rate limiter: Upstash init failed, using in-memory fallback",
        err instanceof Error ? err.message : "unknown error",
      );
    }
  }

  return inMemoryLimiter();
}

function inMemoryLimiter(): Limiter {
  const hits = new Map<string, number[]>();
  const MAX_KEYS = 10_000;

  return async (key) => {
    const now = Date.now();

    if (hits.size > MAX_KEYS) {
      for (const [k, arr] of hits) {
        const pruned = arr.filter((t) => now - t < SUSTAINED_WINDOW_MS);
        if (pruned.length) hits.set(k, pruned);
        else hits.delete(k);
      }
    }

    const recent = (hits.get(key) ?? []).filter(
      (t) => now - t < SUSTAINED_WINDOW_MS,
    );
    const burstHits = recent.filter((t) => now - t < BURST_WINDOW_MS);

    if (recent.length >= SUSTAINED_MAX || burstHits.length >= BURST_MAX) {
      const sustainedRetry =
        recent.length >= SUSTAINED_MAX
          ? SUSTAINED_WINDOW_MS - (now - recent[0])
          : 0;
      const burstRetry =
        burstHits.length >= BURST_MAX
          ? BURST_WINDOW_MS - (now - burstHits[0])
          : 0;
      // Do not record a blocked attempt (avoids extending the window forever).
      hits.set(key, recent);
      return {
        ok: false,
        retryAfterSeconds: Math.max(
          1,
          Math.ceil(Math.max(sustainedRetry, burstRetry) / 1000),
        ),
      };
    }

    recent.push(now);
    hits.set(key, recent);
    return { ok: true };
  };
}

export async function checkRateLimit(key: string): Promise<RateLimitResult> {
  if (!limiterPromise) limiterPromise = buildLimiter();
  const limiter = await limiterPromise;
  return limiter(key);
}
