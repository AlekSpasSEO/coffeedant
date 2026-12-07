import { grinderModels, grinderFeatured } from './grinder-comparisons';
import { grinderPairPath } from './comparison-paths.mjs';

// Featured decisions come first. Within a guide or filtered shortlist, prefer
// the closest remaining rivals and display each canonical comparison once.
export function grinderMatchupLinks(paths: string[], subject?: string) {
  const models = grinderModels.filter(model => paths.includes(model.path));
  const byId = new Map(models.map(model => [model.id, model]));
  const result = new Map<string, {left: string; right: string; label: string; question: string; path: string}>();
  function add(first: string, second: string, question = '') {
    if (subject && subject !== first && subject !== second) return;
    const a = byId.get(first);
    const b = byId.get(second);
    if (!a || !b || a === b) return;
    const path = grinderPairPath(a.id, b.id);
    if (result.has(path)) return;
    const [left, right] = b.id === subject ? [b,a] : [a,b];
    result.set(path, {left:left.id, right:right.id, label:left.name + ' vs ' + right.name, question, path});
  }
  for (const {left, right, question} of grinderFeatured) add(left, right, question);
  for (let rank = 0; rank < models.length; rank++) {
    for (const model of models) {
      if (subject && model.id !== subject) continue;
      const rival = model.rivals[rank];
      if (rival) add(model.id, rival.id);
    }
  }
  for (const [i, model] of models.entries()) {
    for (const other of models.slice(i + 1)) add(model.id, other.id);
  }
  return [...result.values()];
}
