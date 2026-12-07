import { brands } from './catalog';
import { modernReviews } from './review-registry';
import { getReviewRouteDefinition } from './review-routes';
import { bambinoReview, type MachineReviewData } from './reviews';
import { getResearchEditions, type MachineReviewDraft } from './review-drafts';

export type NavigationReview = MachineReviewData | (MachineReviewDraft & {description:string; researchEdition:true});

type NavigationBrand = {
  slug: string;
  name: string;
  country: string;
  path: string;
  hasGuide: boolean;
  reviews: NavigationReview[];
};

const brandKey = (name: string) => name.trim().replace(/’/g,"'").toLocaleLowerCase('en');
const guideBrands = [
  ...brands,
  { slug: 'keurig', path: '/keurig/', name: 'Keurig', country: 'United States' },
];
const byBrand = new Map<string, NavigationBrand>(guideBrands.map((brand) => [
  brandKey(brand.name),
  { ...brand, hasGuide: true, reviews: [] },
]));

// The Bambino has its own route outside the modern review manifest. Group by
// identity: brandPath can point at a category or a different brand's guide.
const ratedReviews = [bambinoReview, ...modernReviews];
const researchEditions = getResearchEditions(new Set(ratedReviews.map(r=>r.slug)))
  .map(draft=>({...draft,description:draft.verdict,researchEdition:true as const}));
for (const review of [...ratedReviews, ...researchEditions]) {
  const key = brandKey(review.brand);
  let brand = byBrand.get(key);
  if (!brand) {
    const slug = key.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    brand = {
      slug,
      name: review.brand,
      country: '',
      path: `/brands/#reviews-${slug}`,
      hasGuide: false,
      reviews: [],
    };
    byBrand.set(key, brand);
  }
  brand.reviews.push(review);
}

export const brandNavigation = [...byBrand.values()]
  .sort((a, b) => a.name.localeCompare(b.name, 'en'))
  .map((brand) => ({
    ...brand,
    path: brand.hasGuide ? brand.path : brand.reviews.every(r => r.slug.startsWith('/grinder/'))
      ? `/brands/${brand.slug}/grinders/` : `/brands/${brand.slug}/`,
    reviews: brand.reviews.sort((a, b) => a.model.localeCompare(b.model, 'en')),
  }));

const brandPageByReview = new Map(brandNavigation.flatMap(brand => brand.reviews.map(review =>
  [review.slug, review.slug.startsWith('/grinder/') ? `/brands/${brand.slug}/grinders/` : brand.path] as const)));
export const brandPageForReview = (path: string) => brandPageByReview.get(path);

export type BrandDirectoryCategory = 'espresso-machine' | 'grinder';

function brandsForCategory(category: BrandDirectoryCategory) {
  return brandNavigation.flatMap((brand) => {
    const reviews = brand.reviews.filter((review) => ('researchEdition' in review ? 'espresso-machine' : getReviewRouteDefinition(review.slug)?.family) === category);
    if (!reviews.length) return [];
    const reviewPath = category === 'grinder'
      ? `/brands/${brand.slug}/grinders/`
      : brand.hasGuide ? `${brand.path}#espresso-machine-reviews` : `/brands/${brand.slug}/`;
    return [{ ...brand, reviews, reviewPath }];
  });
}

export const espressoBrandNavigation = brandsForCategory('espresso-machine');
export const grinderBrandNavigation = brandsForCategory('grinder');
