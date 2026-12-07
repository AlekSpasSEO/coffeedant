export const comparisonRoot = '/comparisons/';
export const espressoComparisonRoot = comparisonRoot + 'machines/';
export const grinderComparisonRoot = comparisonRoot + 'grinders/';
export const beanComparisonRoot = comparisonRoot + 'beans/';
export const assetRoot = '/comparison-assets/';
export const comparisonPublished = '2026-12-04';
const comparisonRevised = '2026-12-07';
export function comparisonUpdated(a,b) {
  return [comparisonRevised,a.updated,b.updated].filter(v=>/^\d{4}-\d{2}-\d{2}$/.test(v)).sort().at(-1);
}

function pairSlug(first, second) {
  if (first === second) throw new Error('A comparison needs two different models.');
  return [first, second].sort().join('-') + '/';
}

export const pairPath = (first, second) => comparisonRoot + pairSlug(first, second);
export const grinderPairPath = (first, second) => grinderComparisonRoot + pairSlug(first, second);
export const beanPairPath = (first, second) => beanComparisonRoot + pairSlug(first, second);
export const beanDirectory = id => beanComparisonRoot + 'coffees/' + id + '/';
export const grinderDirectory = id => grinderComparisonRoot + 'machines/' + id + '/';

export function pairFromSlug(slug, ids) {
  if (typeof slug !== 'string' || !/^[a-z0-9-]{3,240}$/.test(slug)) return null;
  for (const left of ids) {
    if (!slug.startsWith(left + '-')) continue;
    const right = slug.slice(left.length + 1);
    if (right !== left && ids.has(right)) return [left, right];
  }
  return null;
}

export function machineDirectory(id) { return espressoComparisonRoot + id + '/'; }

export function* pairs(models) {
  for (const [index, left] of models.entries()) {
    for (let j = index + 1; j < models.length; j++) yield [left, models[j]];
  }
}
