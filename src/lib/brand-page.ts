import { brandNavigation, type NavigationReview } from '../data/brand-navigation';
import { brands } from '../data/catalog';
import { homeBrandIdentities } from '../data/home-brand-identities';
import { homeBrandSelections } from '../data/home-brand-selections';
import { brandPageSelections } from '../data/brand-page-selections';
import { getReviewRouteDefinition, type ReviewRouteFamily } from '../data/review-routes';
import { getEquipmentReviewCard } from './home-brand-directory';

export type BrandScope = 'all' | ReviewRouteFamily;
export type BrandReview = ReturnType<typeof getEquipmentReviewCard> & {
  family: ReviewRouteFamily;
  category: string;
  workflow: string;
  summary: string;
};
export type BrandPick = { review: BrandReview; label: string; reason: string };
export type BrandPage = {
  name: string;
  slug: string;
  scope: BrandScope;
  country: string;
  summary: string;
  logo: string;
  founded: number | null;
  foundedLabel: string;
  foundedSource: string;
  reviews: BrandReview[];
  picks: BrandPick[];
};

const fullDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
export const formatBrandPriceDate = (iso: string) => (iso.length === 7 ? monthYear : fullDate).format(new Date(iso));

const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });

function reviewSummary(review: NavigationReview) {
  const first = sentences.segment(review.verdict.trim())[Symbol.iterator]().next().value?.segment?.trim();
  if (first && first.length <= 215 && !/[$£€]/.test(first)) return first;
  // Prices have their own dated field. A review's buyer-fit line is a useful
  // alternative when the lead sentence starts with a price or a long spec list.
  if (!('researchEdition' in review) && review.bestFor[0]) return review.bestFor[0];
  return first || review.description;
}

function workflowFor(category: string, family: ReviewRouteFamily) {
  if (family === 'grinder') return /hand|manual/i.test(category) ? 'Hand grinding' : 'Electric grinding';
  if (family === 'coffee-machine') return /pod|capsule|combination/i.test(category) ? 'Pods and carafe' : 'Drip brewing';
  if (/commercial/i.test(category)) return 'Commercial espresso';
  if (/capsule/i.test(category)) return 'Capsule brewing';
  if (/super.?automatic|bean.to.cup|fully automatic/i.test(category)) return 'Bean-to-cup';
  if (/assisted|guided|automated portafilter/i.test(category)) return 'Guided espresso';
  if (/integrated.grinder|built.in.grinder|grinder.equipped/i.test(category)) return 'Integrated grinder';
  if (/stovetop/i.test(category)) return 'Stovetop espresso';
  if (/portable/i.test(category)) return 'Portable espresso';
  if (/lever/i.test(category)) return 'Lever espresso';
  if (/combination|drip/i.test(category)) return 'Espresso and drip';
  return 'Hands-on espresso';
}

function modelName(name: string, brand: string) {
  const key = (s: string) => s.toLowerCase().replace(/’/g, "'");
  return key(name).startsWith(key(brand) + ' ') ? name.slice(brand.length + 1) : name;
}

// A merchant check is a calendar date, independent of the build host's time zone.
const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
function priceCheckDate(value: string | null) {
  if (!value) return null;
  const iso = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value.trim());
  const written = /^([a-z]+)\s+(?:(\d{1,2}),?\s+)?(\d{4})$/i.exec(value.trim());
  if (!iso && !written) return null;
  const year = iso ? iso[1] : written![3];
  const month = iso ? Number(iso[2]) : monthNames.indexOf(written![1].toLowerCase()) + 1;
  const day = iso ? iso[3] : written![2];
  if (month < 1 || month > 12) return null;
  const monthStamp = year + '-' + String(month).padStart(2, '0');
  if (!day) return monthStamp;
  const dateStamp = monthStamp + '-' + day.padStart(2, '0');
  const check = new Date(dateStamp + 'T00:00:00Z');
  return Number.isFinite(check.getTime()) && check.toISOString().startsWith(dateStamp + 'T') ? dateStamp : null;
}

function modelCard(review: NavigationReview): BrandReview {
  const family = getReviewRouteDefinition(review.slug)?.family;
  if (!family) throw new Error('Unknown equipment review route: ' + review.slug);
  const card = getEquipmentReviewCard(review);
  return {
    ...card, family, name: modelName(card.name, review.brand), category: review.category,
    priceChecked: priceCheckDate(card.priceChecked),
    image: card.image && !/^https?:\/\//.test(card.image) ? '/' + card.image.replace(/^\/+/, '') : card.image,
    workflow: workflowFor(review.category, family), summary: reviewSummary(review),
  };
}

function chooseModels(slug: string, reviews: BrandReview[]): BrandPick[] {
  const byModel = new Map(reviews.map(review => [review.path.split('/').at(-2), review]));
  const selected: BrandPick[] = [];
  for (const [key, label, reason] of brandPageSelections[slug] ?? []) {
    const review = byModel.get(key);
    if (review) {
      selected.push({ review, label, reason });
      byModel.delete(key);
    }
  }
  // If the catalog gains an uncurated range, use its existing directory selections
  // before filling from other reviewed models. The fallback describes the review itself.
  const remaining = [...(homeBrandSelections[slug] ?? []), ...byModel.keys()];
  for (const key of remaining) {
    if (selected.length >= 3) break;
    const review = byModel.get(key);
    if (review) {
      selected.push({ review, label: review.workflow, reason: review.summary });
      byModel.delete(key);
    }
  }
  return selected.slice(0, 3);
}

export function getBrandPage(slug: string, scope: BrandScope = 'all'): BrandPage {
  const brand = brandNavigation.find(item => item.slug === slug);
  if (!brand) throw new Error('Unknown equipment brand: ' + slug);
  const reviews = brand.reviews
    .filter(review => scope === 'all' || getReviewRouteDefinition(review.slug)?.family === scope)
    .map(modelCard);
  const identity = homeBrandIdentities[slug];
  const espressoOnly = reviews.length > 0 && reviews.every(review => review.family === 'espresso-machine');
  return {
    name: brand.name, slug, scope, country: brand.country,
    summary: espressoOnly ? brands.find(item => item.slug === slug)?.summary ?? '' : '',
    logo: identity?.logo ?? '', founded: identity?.year ?? null,
    foundedLabel: identity?.yearLabel ?? 'Founded', foundedSource: identity?.yearSource ?? '',
    reviews, picks: chooseModels(slug, reviews),
  };
}
