import machineDrafts from './machines.json';
import manifest from '../commercial-machine-manifest.json';

export interface MachineReviewDraft {
  id: string;
  slug: string;
  brand: string;
  model: string;
  title?: string;
  description?: string;
  sku: string | null;
  category: string;
  format: string;
  sourceUrl: string;
  verdict: string;
  strengths: string[];
  tradeoffs: string[];
  facts: { label: string; value: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; url: string }[];
  methodology?: string;
  alternative: { name: string; path: string };
  question: { question: string; answer: string };
  published: string;
  updated?: string;
  offerUrl: string;
  offerCondition: string;
  photo?: { caption?: string; path: string; sourceUrl: string; credit: string; alt: string; width: number; height: number };
  video?: { id: string; title: string; creator: string; url: string; thumbnail?: string };
}

export const reviewDrafts = machineDrafts as MachineReviewDraft[];

export function getResearchEditions(publishedSlugs: Set<string>): MachineReviewDraft[] {
  const proposed = new Map(manifest.models.map(model => [model.id, model]));
  return reviewDrafts.filter(draft => {
    const model = proposed.get(draft.id);
    return (model?.draftPath === draft.slug || model?.reviewPath === draft.slug) && !publishedSlugs.has(draft.slug);
  });
}
