import { comparisonModels } from './comparison-catalog';
import { comparisonPilots } from '../data/comparison-pilots.mjs';
import { beanModels, beanFeatured } from './bean-comparisons';
import { beanComparisonRoot, beanDirectory, beanPairPath, espressoComparisonRoot, grinderComparisonRoot, grinderDirectory, grinderPairPath, machineDirectory, pairPath } from './comparison-paths.mjs';
import { grinderModels, grinderFeatured } from './grinder-comparisons';

export interface ComparisonModel {
  id: string;
  name: string;
  brand: string;
  path: string;
  image?: { url: string; alt: string } | null;
  rivals: Array<{ id: string; name: string }>;
}

export const comparisonCategories = {
  espresso: {
    models:comparisonModels, features:comparisonPilots, noun:'machine', articles:'machines',
    label:'Espresso machine', tabLabel:'Espresso machines', library:'Espresso machines', shelf:'featured-pairs',
    hub:espressoComparisonRoot, directory:machineDirectory, pair:pairPath,
  },
  grinder: {
    models:grinderModels, features:grinderFeatured, noun:'grinder', articles:'grinders',
    label:'Grinder', tabLabel:'Grinders', library:'Coffee grinders', shelf:'grinder-comparisons',
    hub:grinderComparisonRoot, directory:grinderDirectory, pair:grinderPairPath,
  },
  bean: {
    models:beanModels, features:beanFeatured, noun:'coffee', articles:'coffees',
    label:'Coffee bean', tabLabel:'Coffee beans', library:'Coffee beans', shelf:'bean-comparisons',
    hub:beanComparisonRoot, directory:beanDirectory, pair:beanPairPath,
  },
};

export type ComparisonKind = keyof typeof comparisonCategories;

export function comparisonShelf(kind: ComparisonKind, subject?: ComparisonModel) {
  const category = comparisonCategories[kind];
  const catalog: ComparisonModel[] = category.models;
  const byId = new Map(catalog.map(model => [model.id, model]));
  function findModel(id: string) {
    const model = byId.get(id);
    if (!model) throw new Error('No ' + category.noun + ' in the comparison catalog with id ' + id);
    return model;
  }
  const cards = subject
    ? subject.rivals.slice(0, 3).map(rival => {
        const path = category.pair(subject.id, rival.id);
        const feature = category.features.find(pair => category.pair(pair.left, pair.right) === path);
        return { left:subject, right:findModel(rival.id), path, question:feature?.question };
      })
    : category.features.map(pair => ({
        left:findModel(pair.left), right:findModel(pair.right),
        path:category.pair(pair.left, pair.right), question:pair.question,
      }));
  return {
    kind, tabLabel:category.tabLabel, id:category.shelf, hub:category.hub, label:category.articles,
    title:subject ? 'Alternatives to compare' : 'Featured ' + category.label.toLowerCase() + ' comparisons',
    cards,
  };
}

export const featuredComparisonShelves = (Object.keys(comparisonCategories) as ComparisonKind[]).map(kind => comparisonShelf(kind));
export type FeaturedComparisonShelf = ReturnType<typeof comparisonShelf>;
