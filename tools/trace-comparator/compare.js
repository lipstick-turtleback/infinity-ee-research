import { isDeepStrictEqual } from 'node:util';

const VOLATILE = new Set(['id', 'recordedAt', 'wallClock', 'operator', 'notes']);

/** Drop recording metadata and sort keys, so only behaviour is compared. */
export function normalize(value) {
  if (Array.isArray(value)) return value.map(normalize);
  if (value === null || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.keys(value).filter((k) => !VOLATILE.has(k)).sort().map((k) => [k, normalize(value[k])]),
  );
}

function firstDifference(a, b, at) {
  if (isDeepStrictEqual(a, b)) return null;
  const nested = (v) => v !== null && typeof v === 'object';
  if (nested(a) && nested(b) && Array.isArray(a) === Array.isArray(b)) {
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const found = firstDifference(a[key], b[key], at ? `${at}.${key}` : key);
      if (found) return found;
    }
  }
  return { path: at, left: a, right: b };
}

/**
 * Find the first event at which two traces differ.
 * @returns {null | {event: number, path: string, left: any, right: any}} `event` is 1-based
 */
export function firstDivergence(left, right) {
  for (let i = 0; i < Math.max(left.length, right.length); i++) {
    if (i >= left.length || i >= right.length) {
      return { event: i + 1, path: '(missing event)', left: left[i], right: right[i] };
    }
    const found = firstDifference(normalize(left[i]), normalize(right[i]), '');
    if (found) return { event: i + 1, ...found };
  }
  return null;
}
