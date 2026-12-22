import "server-only";

/**
 * Simple sliding-window limiter for /api/brief.
 * Uses Upstash Redis when UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN are
 * set; otherwise falls back to an in-memory map (fine for local dev / single
 * instance, resets on deploy).
 */
interface LimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

const memory = new Map<string, number[]>();

function memoryLimit(identifier: string): LimitResult {
  const now = Date.now();
  const recent = (memory.get(identifier) ?? []).filter((t) => now - t < WINDOW_MS);
  const success = recent.length < LIMIT;
  if (success) recent.push(now);
  memory.set(identifier, recent);
  // Opportunistic cleanup so the map can't grow forever.
  if (memory.size > 5000) {
    for (const [key, hits] of memory) {
      if (hits.every((t) => now - t >= WINDOW_MS)) memory.delete(key);
    }
  }
  return {
    success,
    limit: LIMIT,
    remaining: Math.max(0, LIMIT - recent.length),
    reset: (recent[0] ?? now) + WINDOW_MS,
  };
}

let upstash: {
  limit: (id: string) => Promise<{ success: boolean; limit: number; remaining: number; reset: number }>;
} | null = null;
let upstashTried = false;

async function getUpstash() {
  if (upstashTried) return upstash;
  upstashTried = true;
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const { Ratelimit } = await import("@upstash/ratelimit");
    const { Redis } = await import("@upstash/redis");
    const ratelimit = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(LIMIT, "10 m"),
      prefix: "wu:brief",
    });
    upstash = {
      async limit(id: string) {
        const res = await ratelimit.limit(id);
        return { success: res.success, limit: res.limit, remaining: res.remaining, reset: res.reset };
      },
    };
  } catch (error) {
    console.warn("[rate-limit] Upstash unavailable — using in-memory limiter.", error);
    upstash = null;
  }
  return upstash;
}

export async function rateLimit(identifier: string): Promise<LimitResult> {
  const client = await getUpstash();
  if (client) {
    try {
      return await client.limit(identifier);
    } catch (error) {
      console.warn("[rate-limit] Upstash request failed — using in-memory limiter.", error);
    }
  }
  return memoryLimit(identifier);
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for / x-real-ip). */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "unknown";
}
