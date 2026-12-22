/** Every combination of the parameter values. */
export function cartesian(parameters) {
  return Object.entries(parameters).reduce(
    (rows, [name, values]) => rows.flatMap((row) => values.map((value) => ({ ...row, [name]: value }))),
    [{}],
  );
}

/** Values just outside, on and just inside an integer range. */
export function boundary(min, max) {
  if (min > max) throw new RangeError('min must not exceed max');
  return [...new Set([min - 1, min, min + 1, max - 1, max, max + 1])].sort((a, b) => a - b);
}

/** A reduced set of rows covering every pair of values from any two parameters. */
export function pairwise(parameters) {
  const names = Object.keys(parameters);
  if (names.length < 3) return cartesian(parameters);
  const uncovered = new Set();
  const key = (a, i, b, j) => `${a}:${i}|${b}:${j}`;
  const each = (visit) => {
    for (let a = 0; a < names.length; a++) for (let b = a + 1; b < names.length; b++) visit(a, b);
  };
  each((a, b) => parameters[names[a]].forEach((_, i) =>
    parameters[names[b]].forEach((__, j) => uncovered.add(key(a, i, b, j)))));

  const rows = [];
  while (uncovered.size) {
    // Seed each row with an uncovered pair, so every iteration makes progress.
    const [left, right] = uncovered.values().next().value.split('|').map((s) => s.split(':').map(Number));
    const chosen = new Array(names.length).fill(-1);
    chosen[left[0]] = left[1];
    chosen[right[0]] = right[1];
    for (let n = 0; n < names.length; n++) {
      if (chosen[n] >= 0) continue;
      let best = 0;
      let bestGain = -1;
      parameters[names[n]].forEach((_, value) => {
        const gain = chosen.filter((other, m) => other >= 0 &&
          uncovered.has(m < n ? key(m, other, n, value) : key(n, value, m, other))).length;
        if (gain > bestGain) [best, bestGain] = [value, gain];
      });
      chosen[n] = best;
    }
    each((a, b) => uncovered.delete(key(a, chosen[a], b, chosen[b])));
    rows.push(Object.fromEntries(names.map((name, n) => [name, parameters[name][chosen[n]]])));
  }
  return rows;
}

/** Turn an experiment's `parameters` into concrete synthetic scenarios. */
export function scenariosFor(experiment, strategy = 'cartesian') {
  const strategies = { cartesian, pairwise };
  if (!Object.hasOwn(strategies, strategy)) throw new Error(`Unknown strategy: ${strategy}`);
  return strategies[strategy](experiment.parameters ?? {}).map((inputs, index) => ({
    id: `${experiment.id}-S${String(index + 1).padStart(3, '0')}`,
    experimentId: experiment.id,
    synthetic: true,
    inputs,
  }));
}
