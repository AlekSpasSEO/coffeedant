import { espressoBrandNavigation, grinderBrandNavigation, type BrandDirectoryCategory, type NavigationReview } from '../data/brand-navigation';
import { equipmentPriceMerchants } from '../data/home-brand-price-sources';
import { homeBrandSelections } from '../data/home-brand-selections';
import { beanReviews, type BeanReviewData } from '../data/bean-reviews';
import { homeBeans } from './home-bean-directory';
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

export type HomeDirectoryCategory = BrandDirectoryCategory | 'coffee-beans';

export type HomeBrand = {
  decafCount?: number;
  name: string;
  slug: string;
  reviewsPath: string;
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
  score: number | null;
  price: Price | null;
  beginnerFit: boolean;
  automatic: boolean;
  valueScore: number;
  advancedScore: number;
};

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

function displayAmount(amount: number, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}

const unitSuffix = (unit: string) => !unit ? '' : unit.startsWith('ex VAT') ? ` ${unit}` : ` / ${unit}`;
const conditionSuffix = (condition?: string) => condition && condition !== 'new' ? ` (${condition})` : '';

function priceSummary(reviews: Pick<DirectoryReview, 'price'>[]) {
  const groups = new Map<string, Price[]>();
  for (const { price } of reviews) {
    if (!price) continue;
    const key = `${price.currency}|${price.unit}|${price.condition ?? 'new'}`;
    const prices = groups.get(key) ?? [];
    prices.push(price);
    groups.set(key, prices);
  }
  // US listings take priority. Otherwise use the largest single currency and
  // unit group so all prices in the range are directly comparable.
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

function reviewCard(review: Pick<DirectoryReview, 'path' | 'name' | 'image' | 'score' | 'price'>): Omit<HomeBrandPick, 'role'> {
  const price = review.price;
  const slug = pathSegment(review.path);
  const photo = ['brand-picks', 'home-picks']
    .map(directory => `images/${directory}/${slug}.webp`)
    .find(file => existsSync(resolve('public', file)));
  const original = review.image.replace(/^\//, '');
  const hasOriginal = /^https:\/\//.test(review.image) || (original && existsSync(resolve('public', original)));
  const image = photo ? `/${photo}` : hasOriginal ? review.image : '';
  return {
    path: review.path,
    name: review.name,
    score: review.score,
    image,
    price: price ? `${price.from ? 'From ' : ''}${displayAmount(price.amount, price.currency)}${unitSuffix(price.unit)}${conditionSuffix(price.condition)}` : 'Check price',
    priceChecked: price?.checked ?? null,
  };
}

function pickReview(review: Pick<DirectoryReview, 'path' | 'name' | 'image' | 'score' | 'price'>, role: string): HomeBrandPick {
  return { ...reviewCard(review), role };
}

export function getEquipmentReviewCard(review: NavigationReview) {
  return reviewCard(directoryReview(review));
}

function directoryReview(review: NavigationReview): DirectoryReview {
  if ('researchEdition' in review) return {
    path:review.slug,name:review.model,image:review.photo?.path??'',score:null,price:null,
    beginnerFit:/beginner|first.machine|one.touch/i.test(review.verdict),
    automatic:review.format==='automatic',valueScore:0,advancedScore:0
  };
  return {
    path: review.slug, name: review.model, image: review.image,
    score: getReviewOverallScore(review.evaluation), price: equipmentPrice(review),
    beginnerFit: /beginner|first.machine|newcomer|one.touch|straightforward/i.test(review.bestFor.join(' ')),
    automatic: /super.?automatic|fully.automatic|bean.to.cup/i.test(review.category),
    valueScore: review.evaluation.dimensions.find((dimension) => dimension.id === 'value')?.score ?? 0,
    advancedScore: review.evaluation.dimensions.find((dimension) => dimension.id === 'features')?.score ?? 0,
  };
}

function selectPicks(slug: string, reviews: DirectoryReview[], category: BrandDirectoryCategory): HomeBrandPick[] {
  if (reviews.length <= 3) return reviews.map((review) => pickReview(review, category === 'grinder' ? 'Coffee grinder' : 'Espresso machine'));
  const curated = category === 'espresso-machine' ? homeBrandSelections[slug] ?? [] : [];
  const available = reviews.slice();
  const automatic = category === 'espresso-machine' && (['jura', 'krups', 'philips', 'de-longhi'].includes(slug) || reviews.every((r) => r.automatic));
  const labels = ['Beginner', 'Best value', automatic ? 'Advanced automatic' : 'Prosumer'];
  return labels.map((role, index) => {
    const chosen = available.find((r) => pathSegment(r.path) === curated[index]);
    // New catalogs can cross the three-product threshold between editorial
    // passes. Rank the remaining reviews by beginner fit, value or control.
    const rank = (review: DirectoryReview) => {
      if (index === 0) return Number(review.beginnerFit);
      if (index === 2) return review.advancedScore;
      return review.valueScore;
    };
    const pick = chosen ?? available.slice().sort((a, b) => rank(b) - rank(a) || a.path.localeCompare(b.path))[0];
    available.splice(available.indexOf(pick), 1);
    return pickReview(pick, role);
  });
}

function beanPrice(review: BeanReviewData): Price | null {
  const quotes: Record<string, { amount: number; unit: string }> = roasterPrices.quotes;
  const quote = quotes[review.slug];
  if (quote) return { ...quote, currency: roasterPrices.currency, checked: roasterPrices.checked };

  // Only compare the exact pack and market explicitly priced in the review.
  const bag = /^\$(\d+(?:\.\d{1,2})?) for (?:the )?(\d+ oz)(?: direct)?(?: selection)?$/i.exec(review.price);
  if (!bag || review.market !== 'United States' || !review.priceChecked || !review.officialUrl) return null;
  return { amount: Number(bag[1]), unit: bag[2], currency: 'USD', checked: review.priceChecked };
}

function getRoasters(): HomeBrand[] {
  const prices = new Map(beanReviews.map(review => [review.slug, beanPrice(review)]));
  const groups = new Map<string, typeof homeBeans>();
  for (const bean of homeBeans) {
    const group = groups.get(bean.roasterSlug);
    if (group) group.push(bean);
    else groups.set(bean.roasterSlug, [bean]);
  }
  return Array.from(groups, ([slug, beans]) => {
    const reviews = beans.map(bean => ({ ...bean, score: null, price: prices.get(bean.path) ?? null }));
    const curated = homeBrandSelections[slug] ?? [];
    const selections = curated.flatMap(key => reviews.filter(bean => pathSegment(bean.path) === key));
    const picks = [...new Set([...selections, ...reviews])].slice(0, 3);
    return {
      name: beans[0].roaster, slug, reviewsPath: `/coffee-beans/?roaster=${encodeURIComponent(slug)}#coffee-bean-reviews`,
      reviewCount: beans.length, decafCount: beans.filter(bean => bean.decaf).length, scoredCount: 0, averageScore: null,
      ...priceSummary(reviews), picks: picks.map(bean => pickReview(bean, bean.roast)),
    };
  });
}

export function getHomeBrandDirectory(category: HomeDirectoryCategory): HomeBrand[] {
  if (category === 'coffee-beans') return getRoasters();
  const navigation = category === 'grinder' ? grinderBrandNavigation : espressoBrandNavigation;
  return navigation.map((brand) => {
    const reviews = brand.reviews.map(directoryReview);
    const scores = reviews.flatMap(({ score }) => score === null ? [] : [score]);
    return {
      name: brand.name, slug: brand.slug, reviewsPath: brand.reviewPath,
      reviewCount: reviews.length, scoredCount: scores.length,
      averageScore: scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : null,
      ...priceSummary(reviews), picks: selectPicks(brand.slug, reviews, category),
    };
  });
}
