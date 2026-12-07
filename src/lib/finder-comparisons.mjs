import { pairPath, pairs } from './comparison-paths.mjs';

const displayName = item => item.model.toLowerCase().startsWith(item.brand.toLowerCase()) ? item.model : item.brand + ' ' + item.model;

export function shortlistComparisons(items) {
  const covered = items.filter(item => item.comparisonId);
  return Array.from(pairs(covered), ([left, right]) => ({
    path: pairPath(left.comparisonId, right.comparisonId),
    label: displayName(left) + ' vs ' + displayName(right),
  }));
}

export function firstFinderComparison(items) {
  return shortlistComparisons(items.filter(item => item.comparisonId).slice(0, 2))[0];
}
