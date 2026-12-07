import type { BrandPage } from './brand-page';
import { comparisonModels, type ComparisonModel } from './comparison-catalog';
import { comparisonRows } from './comparison-article.mjs';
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
  const matches = new Map<string, [ComparisonModel, ComparisonModel]>();
  function add(first: ComparisonModel, second: ComparisonModel) {
    const path = pairPath(first.id, second.id);
    if (matches.size < 3 && !matches.has(path)) matches.set(path, [first, second]);
  }

  // Start with same-brand alternatives named in the featured reviews.
  for (const model of selected) {
    const alternative = ranked.find(other => other !== model && model.alternatives.some(entry => entry.path === other.path));
    if (alternative) add(model, alternative);
  }
  for (const [first, second] of pairs(ranked)) {
    if (matches.size === 3) break;
    add(first, second);
  }
  const cards = [...matches].map(([path, [left, right]]) => {
    const differences = comparisonRows(left, right).filter(([label, first, second]) =>
      label !== 'Machine type' && first && second && first !== second,
    ).slice(0, 2);
    return {
      path,
      left: left.name,
      right: right.name,
      rows: [...differences, ['Who it suits', left.fit || left.verdict, right.fit || right.verdict]],
    };
  });
  return { cards, directories };
}
