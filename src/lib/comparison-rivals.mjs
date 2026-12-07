import { comparisonPilots } from '../data/comparison-pilots.mjs';

// Direct shopping alternatives for distinctions that model names alone miss.
const editorialPairs = [
  ['delonghi-magnifica-evo-with-lattecrema', 'delonghi-dinamica-plus-ecam380-85-sb'],
  ['breville-bambino', 'breville-bambino-plus'],
  ['breville-bambino-plus', 'delonghi-dedica-maestro-plus'],
  ['gaggia-classic-pro', 'gaggia-classic-pro-e24'],
  ['kitchenaid-kf7', 'kitchenaid-kf8'],
  ['nespresso-essenza-mini', 'nespresso-vertuo-next'],
  ['jura-giga-10', 'jura-j8-twin'],
  ['outin-nano', 'wacaco-picopresso'],
  ['flair-pro-2', 'flair-classic'],
  ['ascaso-steel-duo-pid', 'rocket-espresso-appartamento-tca'],
];

const pairKey = (a, b) => [a, b].sort().join('|');
const pilotKeys = new Set(comparisonPilots.map(({left, right}) => pairKey(left, right)));
const editorialKeys = new Set(editorialPairs.map(([a,b]) => pairKey(a,b)));
const genericWords = new Set(['the','espresso','machine','automatic','with','and','series','plus','pro','milk','black','manual']);
const modelWords = model => model.name.slice(model.name.toLowerCase().startsWith(model.brand.toLowerCase()) ? model.brand.length : 0)
  .toLowerCase().split(/[^a-z0-9]+/).filter(word => word && !genericWords.has(word));

function workflow(model) {
  if (/portable|travel/i.test(model.category)) return 'portable';
  if (/commercial/i.test(model.category)) return 'commercial';
  if (/manual lever|direct lever/i.test(model.category)) return 'lever';
  return model.brewClass;
}

export function comparisonRivalScore(model, other) {
  const words = modelWords(model);
  const group = workflow(model);
  const key = pairKey(model.id, other.id);
  const sameBrand = model.brand === other.brand;
  const sameWorkflow = Boolean(group && workflow(other) === group);
  const named = model.alternatives.some(entry => entry.path === other.path)
    || other.alternatives.some(entry => entry.path === model.path);
  const sharedWords = modelWords(other).filter(word => words.includes(word)).length;
  let score = 0;
  if (pilotKeys.has(key)) score += 1000;
  if (editorialKeys.has(key)) score += 500;
  if (named) score += 170;
  if (sameWorkflow) score += 45;
  if (sameBrand && (sameWorkflow || sharedWords)) score += 18;
  if (sameBrand) score += Math.min(3, sharedWords) * 30;
  return score;
}

export function rankComparisonRivals(model, candidates) {
  const scored = candidates.filter(other => other.id !== model.id)
    .map(other => ({other, score: comparisonRivalScore(model, other)}));
  return scored.filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || a.other.name.localeCompare(b.other.name, 'en'))
    .map(item => item.other);
}
