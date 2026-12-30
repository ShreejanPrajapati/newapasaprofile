interface Window {
  count: number;
  resetAt: number;
}

const MAX_TRACKED_KEYS = 5000;

/**
 * Fixed-window limiter held in memory. Each serverless instance keeps its own
 * counts, so this slows casual abuse; it is not a substitute for a firewall
 * rule or a shared store.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const windows = new Map<string, Window>();

  return function isAllowed(key: string, now = Date.now()): boolean {
    const current = windows.get(key);
    if (!current || current.resetAt <= now) {
      if (windows.size >= MAX_TRACKED_KEYS) {
        for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
        if (windows.size >= MAX_TRACKED_KEYS) windows.clear();
      }
      windows.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    current.count += 1;
    return current.count <= limit;
  };
}
