import manifest from '../data/commercial-machine-manifest.json';
import { modernReviews } from '../data/review-registry';
import { bambinoReview, type MachineReviewData } from '../data/reviews';
import { getProductVideos, getVideoWatchPath } from './product-videos';
import { getCoffeeFinderCatalog } from './coffee-finder';
import { tagVerifiedAmazonUsListing } from './amazon-affiliate';
import { reviewInlineMedia } from '../data/review-inline-media';
import { reviewDrafts } from '../data/review-drafts';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { brandPickImageSources } from '../data/brand-pick-images';
import { rankComparisonRivals } from './comparison-rivals.mjs';

type Fact = {label:string;value:string};
type Source = {label:string;url:string};
type Draft = {
  slug:string;brand:string;model:string;category?:string;sku?:string;sourceUrl?:string;
  sources:Source[];facts:Fact[];verdict:string;strengths:string[];tradeoffs:string[];
  sections?: Array<{heading:string;paragraphs:string[]}>;
  image?:string;imageAlt?:string; updated?:string; published?:string; format?:string;
  photo?:{path:string;sourceUrl:string;credit:string;alt:string};
  alternative?:{name:string;path:string};
  video?:{id:string;title:string;creator:string;url:string;thumbnail?:string};
};

const drafts = new Map((reviewDrafts as Draft[]).map(record => [record.slug,record]));
const reviews = new Map([bambinoReview,...modernReviews].map(review => [review.slug,review]));
const finder = new Map(getCoffeeFinderCatalog().items.map(item=>[item.path,item]));
const style = { 'one-touch':'One-touch bean-to-cup', guided:'Guided espresso', 'hands-on':'Hands-on espresso', manual:'Manual espresso', capsule:'Capsule brewing', commercial:'Commercial espresso' };
const grinder = { 'built-in':'Integrated grinder', separate:'Separate espresso grinder', 'not-needed':'No separate grinder required' };
const clean = (value?:string) => String(value ?? '').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const allowedSource = (value?:string) => {
  if (!value) return false;
  try {
    const u=new URL(value);
    return u.protocol==='https:' && !/(^|\.)(amazon\.[a-z.]+|amzn\.to|a\.co|youtube\.com|youtu\.be)$/.test(u.hostname);
  } catch {return false;}
};
const labeledFacts = (facts:Fact[]) => (facts??[]).filter(f=>f?.label&&f.value && !/price|MSRP|amazon|review score|ratings?|checked|availability|retail|offer/i.test(f.label)).map(f=>({label:clean(f.label),value:clean(f.value)}));
function resources(entries:Source[]) {
  const seen=new Set();
  return entries.filter(s=>allowedSource(s.url) && s.label && !seen.has(s.url) && seen.add(s.url)).slice(0,4);
}
function fromReview(r:MachineReviewData) {
  const found=finder.get(r.slug);
  const identity=clean(r.model+' '+r.category);
  const grinderFacts=r.facts.filter(f=>/grind|hopper/i.test(f.label)).map(f=>f.value).join(' ');
  const purchasedWithGrinder=/barista (express|pro|touch)|breville oracle|ninja luxe caf|la specialista/i.test(identity);
  const separate=/separate|standalone|no built.in|no integrated/i.test(grinderFacts) || found?.grinder==='separate';
  const brewClass=/super.?automatic|bean.to.cup|fully automatic/i.test(r.category)?'automatic':
    separate?'separate':purchasedWithGrinder||/built.in|integrated/i.test(grinderFacts)?'integrated':'';
  const photo=reviewInlineMedia[r.slug]?.find(m=>!m.userGenerated && m.sourceType==='manufacturer' && m.src && m.credit && m.sourceHref && (!r.image || m.src === r.image));
  return {
    path:r.slug, category:clean(r.category), sku:clean(r.sku),brewClass,
    fit:clean(r.bestFor[0]), caution:clean(r.avoidIf[0] ?? r.cons[0]), verdict:clean(found?.description ?? r.verdict),
    workflow:found?style[found.workflow]:'', grinder:found?grinder[found.grinder]:'',
    strengths:r.pros.slice(0,3).map(clean), limits:r.cons.slice(0,2).map(clean), facts:labeledFacts(r.facts),
    sources:resources((r.article?.sources??[]).filter(s=>!s.affiliate).map(s=>({label:clean(s.label),url:s.href}))),
    alternatives:(r.alternatives??[]).map(a=>({path:a.href,reason:clean(a.reason)})),
    image:photo ? {url:photo.src,alt:clean(photo.alt),credit:photo.credit,source:photo.sourceHref,usage:photo.usageLabel,license:photo.usageHref} : r.image ? {url:r.image,alt:clean(r.imageAlt)||r.model}:null,
    videos:getProductVideos(r.slug).slice(0,2).map(v=>({id:v.id,title:v.title,creator:v.creator,url:getVideoWatchPath(r.slug,v),thumbnail:'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg'})),
    context:clean(r.evaluation.dimensions.find(d=>d.id==='workflow')?.buyerMeaning),
    updated:r.updated
  };
}
function fromDraft(r:Draft) {
  const found = finder.get(r.slug);
  return {
    path:r.slug, category:clean(r.category), sku:clean(r.sku), brewClass:r.format==='semi'||r.format==='lever'?'separate':r.format,
    fit:clean(r.strengths?.[0])===clean(r.verdict)?'':clean(r.strengths?.[0]),
    caution:clean(r.tradeoffs?.[0]), verdict:clean(r.verdict),
    workflow:found ? style[found.workflow] : '', grinder:found ? grinder[found.grinder] : '',
    strengths:(r.strengths??[]).slice(0,3).map(clean),limits:(r.tradeoffs??[]).slice(0,2).map(clean),facts:labeledFacts(r.facts),
    sources:resources([...(r.sources??[]),{label:r.brand+' product information',url:r.sourceUrl??''}]),
    alternatives:r.alternative ? [{path:r.alternative.path,reason:''}] : [],
    image:r.photo?{url:r.photo.path,alt:r.photo.alt,credit:r.photo.credit,source:r.photo.sourceUrl}:r.image?{url:r.image,alt:clean(r.imageAlt)||r.model}:null,
    videos:r.video?[{...r.video,thumbnail:r.video.thumbnail||'https://i.ytimg.com/vi/'+r.video.id+'/hqdefault.jpg'}]:
      getProductVideos(r.slug).slice(0,2).map(v=>({id:v.id,title:v.title,creator:v.creator,url:getVideoWatchPath(r.slug,v),thumbnail:'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg'})),
    context:clean(r.sections?.[0]?.paragraphs?.[0]), updated:r.updated||r.published||''
  };
}
const reviewedModels = manifest.models.flatMap(model=>{
  const review=model.reviewPath?reviews.get(model.reviewPath):null;
  const draft=drafts.get(model.reviewPath??model.draftPath??'');
  if (model.reviewPath && !review && !draft) throw new Error('Comparison manifest has no matching published review '+model.reviewPath);
  if (!review&&!draft) return [];
  const evidence=review?fromReview(review):fromDraft(draft!);
  if (!evidence.verdict || !evidence.facts.length) throw new Error('Comparison lacks review evidence for '+model.id);
  const slug = evidence.path.split('/').filter(Boolean).at(-1);
  const packshot = ['brand-picks','home-picks'].map(folder => `images/${folder}/${slug}.webp`).find(file => existsSync(resolve('public', file)));
  const source = brandPickImageSources[evidence.path];
  const image = packshot ? {url: '/' + packshot, alt: model.name, ...(source && {credit:source.maker,source:source.page})} : evidence.image;
  return [{id:model.id,name:model.name,brand:model.brand,offer:tagVerifiedAmazonUsListing(model.offerUrl),condition:model.offerCondition,...evidence,image}];
}).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
export const comparisonModels = reviewedModels.map(model => ({
  ...model,
  rivals: rankComparisonRivals(model, reviewedModels).slice(0,4).map(({id,name}) => ({id,name})),
}));
export type ComparisonModel = typeof comparisonModels[number];
export const normalizeBrand = (name:string) => name.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export const modelsForBrand=(name:string)=>comparisonModels.filter(m=>normalizeBrand(m.brand)===normalizeBrand(name));
