export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const mod = (n, m) => ((n % m) + m) % m;
/** Shortest signed distance on a circle of n slots, in [-n/2, n/2). */
export const wrapDelta = (x, n) => mod(x + n / 2, n) - n / 2;
