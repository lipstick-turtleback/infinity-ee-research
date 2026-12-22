/** Render an experiment as a checklist a person can follow in the game. */
export function renderPlan(experiment, scenarios, gameFound) {
  const json = (value) => JSON.stringify(value);
  return [
    `${experiment.id}: ${experiment.title}`,
    `Status: ${experiment.status} | Method: ${experiment.method} | Trials per condition: ${experiment.trials ?? 1}`,
    `Game installation: ${gameFound ? 'configured' : 'not configured (design only)'}`,
    '', 'Hypothesis', `  ${experiment.hypothesis}`,
    'Competing', ...experiment.competingHypotheses.map((h) => `  - ${h}`),
    '', 'Environment', `  ${json(experiment.environment)}`,
    'Initial state', ...Object.entries(experiment.initialState).map(([k, v]) => `  ${k}: ${json(v)}`),
    '', `Conditions (${scenarios.length})`, ...scenarios.map((s) => `  [ ] ${s.id} ${json(s.inputs)}`),
    '', 'Steps', ...experiment.actions.map((a, i) => `  ${i + 1}. ${a.description ?? json(a)}`),
    '', 'What each result would mean',
    ...experiment.candidateOutcomes.map(({ interpretation, ...signal }) => `  ${json(signal)} -> ${interpretation}`),
    '', `Record each trial: npm run observe -- add ${experiment.id} --help`,
  ].join('\n');
}
