// In-memory sliding-window rate limiter.
// Suitable for a single-server deployment. For multi-instance production,
// replace the Map with a shared store (e.g. Upstash Redis).

interface Bucket {
  timestamps: number[];
}

const store = new Map<string, Bucket>();

// Evict expired buckets every 5 minutes to prevent unbounded memory growth.
let lastEviction = Date.now();
function maybeEvict(windowMs: number) {
  const now = Date.now();
  if (now - lastEviction < 5 * 60_000) return;
  lastEviction = now;
  for (const [key, bucket] of store) {
    bucket.timestamps = bucket.timestamps.filter(t => now - t < windowMs);
    if (bucket.timestamps.length === 0) store.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterMs: number;
}

/**
 * Check and record a request against the rate limit.
 * @param key      Unique identifier (e.g. `chat:${userId}`)
 * @param limit    Maximum requests allowed within the window
 * @param windowMs Sliding window size in milliseconds
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  maybeEvict(windowMs);

  const now = Date.now();
  const bucket = store.get(key) ?? { timestamps: [] };

  // Drop timestamps outside the current window
  bucket.timestamps = bucket.timestamps.filter(t => now - t < windowMs);

  if (bucket.timestamps.length >= limit) {
    const retryAfterMs = bucket.timestamps[0] + windowMs - now;
    return { allowed: false, remaining: 0, retryAfterMs };
  }

  bucket.timestamps.push(now);
  store.set(key, bucket);
  return { allowed: true, remaining: limit - bucket.timestamps.length, retryAfterMs: 0 };
}
