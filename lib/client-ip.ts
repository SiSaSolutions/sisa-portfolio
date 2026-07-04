/**
 * Resolve the client IP for rate limiting.
 *
 * Target host is Vercel, where the platform sets `x-forwarded-for` (leftmost
 * entry = real client) and `x-real-ip`, overwriting any value a client tried to
 * spoof. We read those trusted headers only; we never parse an arbitrary
 * user-supplied forwarding chain to pick an IP. Returns `null` when no trusted
 * source is present (the caller decides how to treat unknown IPs).
 */
export function getClientIp(request: Request): string | null {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return null;
}
