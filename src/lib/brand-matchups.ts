import type { BrandPage } from './brand-page';
import { comparisonModels } from './comparison-catalog';
import { comparisonRows, getPairDecision } from './comparison-decisions.mjs';
import { comparisonRivalScore } from './comparison-rivals.mjs';
import { machineDirectory, pairPath, pairs } from './comparison-paths.mjs';

const byReview = new Map(comparisonModels.map(model => [model.path, model]));

export function getBrandMatchups(page: BrandPage) {
  const eligible = page.reviews.flatMap(review => {
    const model = byReview.get(review.path);
    return model ? [model] : [];
  });
  const selected = page.picks.flatMap(({ review }) => {
    const model = byReview.get(review.path);
    return model ? [model] : [];
  });
  const ranked = [...new Set([...selected, ...eligible])];
  const directories = ranked.map(model => ({ name: model.name, path: machineDirectory(model.id) }));
  const matches = [...pairs(ranked)].map(([left, right]) => {
    const relevance = comparisonRivalScore(left, right);
    const pickBonus = Number(selected.includes(left)) + Number(selected.includes(right));
    return {left, right, relevance, pickBonus};
  }).filter(pair => pair.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance || b.pickBonus - a.pickBonus);
  const cards = matches.slice(0, 3).map(({ left, right }) => {
    const rows = comparisonRows(left, right);
    const decision = getPairDecision(left, right, rows);
    const differences = (decision.rows || rows).filter(([label, first, second]) =>
      label !== 'Machine type' && first && second && first !== second,
    ).slice(0, 2);
    return {
      path: pairPath(left.id, right.id),
      left: left.name,
      right: right.name,
      rows: [...differences, ['Who it suits', decision.left, decision.right]],
    };
  });
  return { cards, directories };
}
