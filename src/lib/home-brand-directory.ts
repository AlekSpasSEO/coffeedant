import { beanReviews, type BeanReviewData } from '../data/bean-reviews';
import { brandNavigation } from '../data/brand-navigation';
import { equipmentPriceMerchants } from '../data/home-brand-price-sources';
import { homeBrandSelections } from '../data/home-brand-selections';
import roasterPrices from '../data/home-roaster-prices.json';
import equipmentPrices from '../data/home-equipment-prices.json';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { getReviewOverallScore, type MachineReviewData } from '../data/reviews';

export type HomeBrandPick = {
  name: string;
  path: string;
  role: string;
  price: string;
  priceChecked: string | null;
  image: string;
  score: number | null;
};

export type HomeBrand = {
  name: string;
  slug: string;
  reviewCount: number;
  scoredCount: number;
  averageScore: number | null;
  priceRange: string;
  pricedCount: number;
  priceMin: number | null;
  priceMax: number | null;
  priceCurrency: string | null;
  picks: HomeBrandPick[];
};

type Price = { amount: number; currency: string; unit: string; checked: string; from?: boolean; condition?: string };
type DirectoryReview = {
  path: string;
  name: string;
  image: string;
  category: string;
  score: number | null;
  price: Price | null;
  beginnerFit: boolean;
  automatic: boolean;
  valueScore: number;
  advancedScore: number;
};
type Group = { name: string; slug: string; reviews: DirectoryReview[] };

const pathSegment = (path: string) => path.split('/').filter(Boolean).at(-1)!;
const merchants = new Map(Object.entries(equipmentPriceMerchants)
  .flatMap(([host, slugs]) => slugs.map((slug) => [slug, host] as const)));

function equipmentPrice(review: MachineReviewData): Price | null {
  const quotes: Record<string, { amount: number; currency: string; condition: string; unit?: string }> = equipmentPrices.quotes;
  const quote = quotes[review.slug];
  if (quote) return { amount: quote.amount, currency: quote.currency, unit: quote.unit ?? '', condition: quote.condition, checked: equipmentPrices.checked };
  const slug = pathSegment(review.slug);
  const { checked, currency, msrp, numeric } = review.price;
  let amount = Number(numeric);
  let merchant = merchants.get(slug);

  // The primary amount is for a refurb. The new-unit listing is independently
  // identified and priced in the same review.
  if (slug === 'krups-intuition-preference-ea875u40' && msrp.startsWith('£999.99 current new')) {
    amount = 999.99;
    merchant = 'homeandcook.co.uk';
  }
  if (!merchant || !checked || !Number.isFinite(amount) || amount <= 0) return null;
  const sources = [...review.article.sources, ...review.links];
  const sourced = sources.some(({ href }) => {
    if (!href.startsWith('https://')) return false;
    const host = new URL(href).hostname;
    return host === merchant || host.endsWith(`.${merchant}`);
  });
  if (!sourced) return null;
  return { amount, currency, checked, unit: slug === 'londinium-r24' ? 'ex VAT' : '', from: /^from\b/i.test(msrp) };
}

function beanPrice(review: BeanReviewData): Price | null {
  const quotes: Record<string, { amount: number; unit: string; source: string }> = roasterPrices.quotes;
  const quote = quotes[review.slug];
  if (quote) return { amount: quote.amount, currency: roasterPrices.currency, unit: quote.unit, checked: roasterPrices.checked };
  // A checkout prompt has no amount. Compare the same market and pack size,
  // never a subscription, bulk-bag price or a number found elsewhere in prose.
  const bag = /^\$(\d+(?:\.\d{1,2})?) for (?:the )?(\d+ oz)(?: direct)?(?: selection)?$/i.exec(review.price);
  if (!bag || review.market !== 'United States' || !review.priceChecked || !review.officialUrl) return null;
  return { amount: Number(bag[1]), currency: 'USD', unit: bag[2], checked: review.priceChecked };
}

function displayAmount(amount: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

const unitSuffix = (unit: string) => !unit ? '' : unit.startsWith('ex VAT') ? ` ${unit}` : ` / ${unit}`;
const conditionSuffix = (condition?: string) => condition && condition !== 'new' ? ` (${condition})` : '';

function priceSummary(reviews: DirectoryReview[]) {
  const groups = new Map<string, Price[]>();
  for (const { price } of reviews) {
    if (!price) continue;
    const key = `${price.currency}|${price.unit}|${price.condition ?? 'new'}`;
    const prices = groups.get(key) ?? [];
    prices.push(price);
    groups.set(key, prices);
  }
  // US listings take priority. Otherwise use the largest single currency and
  // unit group. Never synthesize a range using exchange rates or mixed bags.
  const [comparable] = [...groups.values()].sort((a, b) =>
    Number((b[0].condition ?? 'new') === 'new') - Number((a[0].condition ?? 'new') === 'new') ||
    Number(b[0].currency === 'USD') - Number(a[0].currency === 'USD') || b.length - a.length);
  if (!comparable) return { priceRange: 'Check price', pricedCount: 0, priceMin: null, priceMax: null, priceCurrency: null };
  const { condition, currency, unit } = comparable[0];
  const amounts = comparable.map(({ amount }) => amount);
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  const low = displayAmount(min, currency);
  const range = min === max ? low : `${low}–${displayAmount(max, currency)}`;
  const from = min === max && comparable.every((quote) => quote.from) ? 'From ' : '';
  return { priceRange: `${from}${range}${unitSuffix(unit)}${conditionSuffix(condition)}`, pricedCount: amounts.length, priceMin: min, priceMax: max, priceCurrency: currency };
}

function pickReview(review: DirectoryReview, role: string): HomeBrandPick {
  const price = review.price;
  const photo = `images/brand-picks/${pathSegment(review.path)}.webp`;
  const original = review.image.replace(/^\//, '');
  const hasOriginal = /^https:\/\//.test(review.image) || (original && existsSync(resolve('public', original)));
  const image = existsSync(resolve('public', photo)) ? `/${photo}` : hasOriginal ? review.image : '';
  return {
    path: review.path,
    name: review.name,
    role,
    score: review.score,
    image,
    price: price ? `${price.from ? 'From ' : ''}${displayAmount(price.amount, price.currency)}${unitSuffix(price.unit)}${conditionSuffix(price.condition)}` : 'Check price',
    priceChecked: price?.checked ?? null,
  };
}

const groups = new Map<string, Group>();
const seen = new Set<string>();
function addReview(slug: string, name: string, review: DirectoryReview) {
  if (seen.has(review.path)) return;
  seen.add(review.path);
  const group = groups.get(slug) ?? { name, slug, reviews: [] };
  group.reviews.push(review);
  groups.set(slug, group);
}

for (const brand of brandNavigation) {
  for (const review of brand.reviews) {
    const family = review.slug.split('/')[1];
    const category = family === 'grinder' ? 'Coffee grinder' : family === 'coffee-machine' ? 'Coffee brewer' : 'Espresso machine';
    addReview(brand.slug, brand.name, {
      path: review.slug, name: review.model, image: review.image, category,
      score: getReviewOverallScore(review.evaluation), price: equipmentPrice(review),
      beginnerFit: /beginner|first.machine|newcomer|one.touch|straightforward|first grinder/i.test(review.bestFor.join(' ')),
      automatic: /super.?automatic|fully.automatic|bean.to.cup/i.test(review.category),
      valueScore: review.evaluation.dimensions.find((dimension) => dimension.id === 'value')?.score ?? 0,
      advancedScore: review.evaluation.dimensions.find((dimension) => dimension.id === 'features')?.score ?? 0,
    });
  }
}
for (const review of beanReviews) {
  const name = review.roaster.replace(/'/g, '’');
  const slug = name.toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  addReview(slug, name, {
    path: review.slug, name: review.coffee, image: review.image, category: 'Coffee beans', score: null, price: beanPrice(review),
    beginnerFit: /familiar|daily|automatic drip|batch drip/i.test(review.bestFor.join(' ')),
    automatic: false,
    valueScore: 0,
    advancedScore: Number(/espresso|pour.over|fruit|experimental|recipe/i.test(review.bestFor.join(' '))),
  });
}

function selectPicks(slug: string, reviews: DirectoryReview[]): HomeBrandPick[] {
  if (reviews.length <= 3) return reviews.map((review) => pickReview(review, review.category));
  const curated = homeBrandSelections[slug] ?? [];
  const available = reviews.slice();
  const beans = reviews.every((r) => r.category === 'Coffee beans');
  const automatic = ['jura', 'krups', 'philips', 'de-longhi'].includes(slug) || reviews.every((r) => r.automatic);
  const labels = ['Beginner', 'Best value', beans ? 'Enthusiast' : automatic ? 'Advanced automatic' : 'Prosumer'];
  return labels.map((role, index) => {
    const chosen = available.find((r) => pathSegment(r.path) === curated[index]);
    // New catalogs can cross the three-product threshold between editorial
    // passes. Rank the remaining reviews by beginner fit, value or control.
    const rank = (review: DirectoryReview) => {
      if (index === 0) return Number(review.beginnerFit);
      if (index === 2) return review.advancedScore;
      if (!beans) return review.valueScore;
      return review.price?.currency === 'USD' && /^\d+ oz$/.test(review.price.unit)
        ? -review.price.amount / parseFloat(review.price.unit) : -Infinity;
    };
    const pick = chosen ?? available.slice().sort((a, b) => rank(b) - rank(a) || a.path.localeCompare(b.path))[0];
    available.splice(available.indexOf(pick), 1);
    return pickReview(pick, role);
  });
}

export const homeBrandDirectory: HomeBrand[] = [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, 'en'))
  .map(({ name, slug, reviews }) => {
    const scores = reviews.flatMap(({ score }) => score === null ? [] : [score]);
    return {
      name, slug, reviewCount: reviews.length, scoredCount: scores.length,
      averageScore: scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : null,
      ...priceSummary(reviews), picks: selectPicks(slug, reviews),
    };
  });
