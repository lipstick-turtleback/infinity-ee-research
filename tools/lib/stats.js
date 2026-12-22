/** 95% Wilson score interval for `successes` out of `trials`. */
export function wilson(successes, trials, z = 1.959964) {
  if (!Number.isInteger(trials) || trials < 1) throw new RangeError('trials must be a positive integer');
  if (successes < 0 || successes > trials) throw new RangeError('successes must be within 0..trials');
  const p = successes / trials;
  const z2 = z * z;
  const denominator = 1 + z2 / trials;
  const centre = (p + z2 / (2 * trials)) / denominator;
  const half = (z * Math.sqrt((p * (1 - p)) / trials + z2 / (4 * trials * trials))) / denominator;
  return { rate: p, low: Math.max(0, centre - half), high: Math.min(1, centre + half) };
}

/** Count how often each distinct value occurs, most frequent first. */
export function tally(values) {
  const counts = new Map();
  for (const value of values) {
    const key = JSON.stringify(value);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts].map(([key, count]) => ({ value: JSON.parse(key), count })).sort((a, b) => b.count - a.count);
}
