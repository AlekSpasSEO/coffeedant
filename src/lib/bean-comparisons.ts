import { beanReviews, type BeanReviewData } from '../data/bean-reviews';
import { featuredBeanDecisions } from '../data/bean-comparison-features.mjs';
import { homeBeans } from './home-bean-directory';
import { areBeanAlternatives, beanAffinity } from './bean-comparison-decisions.mjs';
export { getBeanDecision } from './bean-comparison-decisions.mjs';

const reviews = new Map(beanReviews.map(review => [review.slug,review]));
const fact = (review: BeanReviewData, pattern: RegExp) =>
  review.facts.find(item => pattern.test(item.label))?.value ?? '';
const lastSegment = (path: string) => path.split('/').filter(Boolean).at(-1)!;
const finish = (text: string) => text && (/[.!?]$/.test(text) ? text : text + '.');

const records = homeBeans.map(bean => {
  const review = reviews.get(bean.path)!;
  const id = lastSegment(bean.path);
  const coffee = bean.name.replace(/ \(US whole bean\)$/, '').replace(/ \(2026 (?:seasonal )?whole bean\)$/, ' (2026)');
  const roast = fact(review, /^(?:roast|roast direction)$/i);
  const roastWithNotes = fact(review, /^(?:current )?roast and notes$/i);
  const roastDetail = roast || roastWithNotes.split(/;| with | and names /i)[0] || bean.roast;
  const identity = [bean.name,fact(review,/^identity$|^caffeine statement$/i)].join(' ');
  const caffeine = /\bhalf[- ]?caff?\b/i.test(identity) ? 'Half-caff' : bean.decaf ? 'Decaf' : 'Regular';
  const coffeeSources = new Map([[review.officialUrl, bean.roaster + ' product listing']]);
  const roasterHost = new URL(review.officialUrl).hostname.replace(/^www\./, '');
  for (const source of review.sources) {
    if (source.community || !/^https:\/\//.test(source.href)) continue;
    const host = new URL(source.href).hostname.replace(/^www\./, '');
    if (host === roasterHost && /brew guide|brew method|recipe|brewing guide/i.test(source.title)) {
      coffeeSources.set(source.href,source.title);
    }
  }
  return {
    id, name: bean.roaster + ' ' + coffee, coffee, brand: bean.roaster, path: bean.path,
    image: bean.image ? {url:bean.image,alt:bean.imageAlt || coffee,credit:bean.roaster,source:review.imageSource} : null,
    category: 'Whole-bean coffee', roast: bean.roast, roastDetail, notes: bean.notes,
    flavors: bean.flavors, methods: bean.methods, caffeine,
    origin: fact(review, /^(?:(?:current )?origins?(?: record)?|origins? \/ (?:process|variety))$/i),
    process: fact(review, /^(?:process|blend (?:\/|and) process|process \/ certification|variety \/ process)$/i),
    decafProcess: caffeine === 'Regular' ? '' : fact(review, /^(?:decaffeination|decaf method|current decaf statement)$/i),
    recipe: fact(review, /^(?:roaster espresso start|brew starting point|(?:espresso|drip|brew) starts?)$/i),
    fit: review.bestFor[0] || '', caution: review.skipIf[0] || '',
    recommendation: finish(review.verdict.split(/(?<=[.!?])\s+/)[0] || review.bestFor[0]),
    updated: review.updated, offer: review.officialUrl, offerLabel: 'Check the roaster’s listing', offerAffiliate: false,
    sources: [...coffeeSources].slice(0,3).map(([url,label]) => ({url,label})),
    alternativeIds: review.alternatives.filter(option => reviews.has(option.href)).map(option => lastSegment(option.href)),
  };
});

export const beanModels = records.map(model => ({
  ...model,
  rivals: records.filter(other => areBeanAlternatives(model,other))
    .sort((a,b) => beanAffinity(model,b) - beanAffinity(model,a) || a.id.localeCompare(b.id,'en'))
    .map(({id,name}) => ({id,name})),
}));
export type BeanComparisonModel = (typeof beanModels)[number];
export const beanFeatured = featuredBeanDecisions.map(({left,right,question,guide}) => ({left,right,question,guide}));
