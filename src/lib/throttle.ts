import "server-only";

const WINDOW_MS = 15 * 60_000;
const attempts = new Map<string, { count: number; until: number }>();

/**
 * True once a key has used up its attempts for the next 15 minutes.
 * Kept in memory, so each server instance counts separately. Supabase Auth adds its own limits.
 */
export function isThrottled(key: string, limit: number): boolean {
  const now = Date.now();
  for (const [other, { until }] of attempts) if (until < now) attempts.delete(other);
  const entry = attempts.get(key) ?? { count: 0, until: now + WINDOW_MS };
  entry.count += 1;
  attempts.set(key, entry);
  return entry.count > limit;
}

export const clearThrottle = (key: string) => attempts.delete(key);
