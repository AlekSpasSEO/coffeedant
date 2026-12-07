import { criteria, grinderMatchups, grinderProfiles, specialita, type Criterion } from '../data/grinder-matchups';
import { getModernReviewsByRouteFamily } from '../data/review-registry';
import { getReviewPurchaseLinks } from './amazon-affiliate';

const clean = (value: string) => value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
const records = getModernReviewsByRouteFamily('grinder').map(review => {
  const id = review.slug.split('/').filter(Boolean).at(-1)!;
  const name = review.model.startsWith(review.brand + ' ') ? review.model : review.brand + ' ' + review.model;
  return { id, name, review };
});
const byId = new Map(records.map(record => [record.id, record]));
export const grinderModels = records.map(({ id, name, review }) => {
  const profile = grinderProfiles[id];
  const purchaseLinks = getReviewPurchaseLinks(review);
  const offer = purchaseLinks.find(link => link.exactProduct)
    ?? purchaseLinks.find(link => !link.affiliate && /^check\b/i.test(link.label));
  const uniqueSources = new Map<string, string>();
  for (const source of review.article.sources) {
    if (source.affiliate || !/^https:\/\//.test(source.href) || /youtube\.com|youtu\.be|reddit\.com/.test(source.href)) continue;
    if (!uniqueSources.has(source.href)) uniqueSources.set(source.href, clean(source.label));
  }
  const sources = [...uniqueSources].slice(0, 4).map(([url, label]) => ({ label, url }));
  const photoSource = id === specialita ? review.article.sources.find(s => s.href.startsWith('https://clivecoffee.com/products/')) : review.article.sources[0];
  const rivals = (profile?.rivals ?? review.alternatives.map(a => a.href.split('/').filter(Boolean).at(-1)!))
    .map(other => byId.get(other))
    .filter(other => other !== undefined && other.id !== id)
    .map(other => ({ id: other.id, name: other.name }));
  return {
    id, name, brand: review.brand, path: review.slug,
    image: review.image ? {
      url: profile ? '/images/brand-picks/' + id + '.webp' : review.image,
      alt: clean(review.imageAlt) || name,
      credit: id === specialita ? 'Clive Coffee' : review.brand,
      source: photoSource?.href ?? review.image,
    } : null,
    category: profile?.category ?? clean(review.category),
    sku: clean(review.sku),
    updated: review.updated,
    fit: profile?.fit ?? clean(review.bestFor[0] ?? review.assessment),
    caution: profile?.caution ?? clean(review.avoidIf[0] ?? review.cons[0] ?? ''),
    context: profile?.context ?? clean(review.evaluation.dimensions.find(d => d.id === 'workflow')?.buyerMeaning ?? ''),
    sources, rivals, reviewVideo: review.video ?? null,
    offer: offer?.href ?? null,
    offerLabel: offer?.label ?? '',
    offerAffiliate: offer?.affiliate === true,
  };
});

export type GrinderComparisonModel = (typeof grinderModels)[number];
export const grinderFeatured = grinderMatchups.flatMap(({ left, right, question }) =>
  question && byId.has(left) && byId.has(right) ? [{ left, right, question }] : []);

type Row = [string, string, string];
export function getGrinderDecision(a: GrinderComparisonModel, b: GrinderComparisonModel) {
  const match = grinderMatchups.find(pair =>
    (pair.left === a.id && pair.right === b.id) || (pair.left === b.id && pair.right === a.id));
  if (!match) {
    // A newly published grinder remains comparable while its editorial pairings are prepared.
    const rows: Row[] = [['Daily use', a.fit, b.fit], ['Ownership trade-off', a.caution, b.caution]];
    return {
      summary: 'Compare how the ' + a.name + ' and ' + b.name + ' fit your dosing routine and the coffee you brew most often.',
      left: a.fit, right: b.fit, rows, fullRows: [...rows, ['Reviewed configuration', a.sku, b.sku] as Row],
    };
  }
  const row = (key: Criterion): Row => [criteria[key], grinderProfiles[a.id].facts[key], grinderProfiles[b.id].facts[key]];
  const forward = match.left === a.id;
  return {
    summary: match.summary,
    left: forward ? match.leftFit : match.rightFit,
    right: forward ? match.rightFit : match.leftFit,
    rows: match.keyRows.map(row),
    fullRows: (Object.keys(criteria) as Criterion[]).map(row),
  };
}
