import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { beanReviews, type BeanReviewData } from '../data/bean-reviews';
import espressoDripGuide from '../data/espresso-drip-guide.json';

// Match positive buying guidance and recipe fields. The reviews also mention
// other brewers in comparisons and skip advice, which aren't recommendations.
const preparation = [
  { label: 'Espresso machine', terms: /\bespresso\b|\bportafilter\b|\bstraight shots?\b|\blattes?\b|\bcappuccinos?\b/i },
  { label: 'Superautomatic', terms: /\bsuperautomatic\b|\bbean.to.cup\b/i },
  { label: 'Drip coffee maker', terms: /\bdrip\b|\bcoffee maker\b/i },
  { label: 'Pour-over', terms: /pour.over|\bChemex\b|\bDwell\b|\bV60\b|\bKalita\b|\bOrigami\b/i },
  { label: 'French press', terms: /French.press|\bpress (?:start|drinker|blend|and espresso)\b/i },
  { label: 'Moka pot', terms: /moka.pot/i },
  { label: 'AeroPress', terms: /\bAeroPress\b/i },
  { label: 'Cold brew', terms: /cold.brew|\bToddy\b/i },
] as const;

type Method = typeof preparation[number]['label'];
const dualMethodBeans = new Set(espressoDripGuide.picks.map(({ slug }) => slug));

// These additional methods are documented in each linked review's brewing
// section or featured in Coffeedant's method-specific bean buying guides.
const additionalMethods: Record<string, Method[]> = {
  'counter-culture-hologram': ['Superautomatic'],
  'counter-culture-big-trouble': ['Espresso machine', 'Superautomatic'],
  'stumptown-hair-bender': ['Superautomatic', 'AeroPress'],
  'peets-major-dickasons': ['French press', 'Pour-over', 'Moka pot'],
  'onyx-monarch': ['Drip coffee maker'],
  'intelligentsia-organic-decaf-house-blend': ['Drip coffee maker', 'Pour-over'],
  'equator-decaf-equator-blend': ['Drip coffee maker', 'Pour-over', 'French press'],
  'counter-culture-gradient': ['Pour-over'],
  'counter-culture-even-keel-half-caff': ['French press'],
  'equator-eye-of-the-tiger-espresso': ['Moka pot', 'AeroPress'],
  'equator-blend': ['Pour-over'],
  'onyx-geometry': ['Pour-over', 'AeroPress'],
  'onyx-southern-weather': ['Espresso machine', 'Pour-over', 'AeroPress'],
  'verve-streetlevel': ['Espresso machine', 'Drip coffee maker', 'French press'],
  'blue-bottle-hayes-valley-espresso': ['Moka pot'],
  'blue-bottle-bella-donovan': ['Pour-over'],
  'blue-bottle-giant-steps': ['Pour-over', 'Cold brew'],
  'blue-bottle-three-africas': ['Pour-over'],
  'verve-buena-vista-dark-roast': ['Pour-over'],
  'stumptown-hundred-mile': ['French press'],
  'equator-jaguar-espresso': ['Moka pot', 'AeroPress'],
  'verve-bronson-french-roast': ['Pour-over'],
  'equator-dipsea-espresso': ['Moka pot', 'AeroPress'],
  'stumptown-homestead': ['French press', 'AeroPress'],
  'equator-mocha-java-blend': ['Cold brew'],
  // The current Lavazza US pages explicitly list filter use for these exact whole-bean bags.
  'lavazza-dolcevita-classico': ['Drip coffee maker'],
  'lavazza-house-blend-perfetto': ['Drip coffee maker'],
  'lavazza-qualita-rossa': ['Drip coffee maker'],
};

const flavors = [
  { label: 'Chocolate & cocoa', terms: /chocolat|cocoa|cacao/i },
  { label: 'Fruit & berries', terms: /fruit|berr(?:y|ies)|raisin|plum|cherr(?:y|ies)|prune|apricot|apple|pear|nectarine|peach|papaya|melon|honeydew|dates?\b|\bfig\b|citrus|orange|lime|lemon|clementine/i },
  { label: 'Citrus', terms: /citrus|orange|lime|lemon|clementine/i },
  { label: 'Caramel & sweets', terms: /caramel|toffee|sugar|molasses|marshmallow|graham|syrup|maple|honey\b|honeycomb|nougat|vanilla|brûlée|candied|\bsweet\b/i },
  { label: 'Nuts', terms: /nutty|nuts\b|almond|hazelnut|pecan|walnut|chestnut|marzipan/i },
  { label: 'Floral & tea', terms: /floral|flower|honeysuckle|\btea\b|Earl Grey/i },
  { label: 'Spice & earth', terms: /spice|clove|nutmeg|cardamom|cinnamon|ginger|earth|cedar|pine\b/i },
  { label: 'Wine-like', terms: /wine|\bport\b/i },
];

const roasts = ['Light roast', 'Medium-light roast', 'Medium roast', 'Medium-dark roast', 'Dark roast',
  'Roaster-specific profile', 'Conflicting roast labels', 'Roast unspecified'];

function roastLabel(value: string) {
  if (!value) return 'Roast unspecified';
  if (/conflict|unresolved/i.test(value)) return 'Conflicting roast labels';
  if (/medium[-/ ]light/i.test(value)) return 'Medium-light roast';
  if (/medium[-/ ]dark/i.test(value)) return 'Medium-dark roast';
  if (/\bmedium\b|\bmoderate\b/i.test(value)) return 'Medium roast';
  if (/\bdark\b/i.test(value)) return 'Dark roast';
  if (/\blight\b/i.test(value)) return 'Light roast';
  return 'Roaster-specific profile';
}

function roasterNotes(review: BeanReviewData) {
  const descriptor = review.facts.find(({ label }) => /^(?:roaster (?:flavor )?notes|roaster descriptors|flavor notes)$/i.test(label));
  const combined = review.facts.find(({ label }) => /^(?:current )?roast and notes$/i.test(label))?.value;
  // Recent reviews record roast and tasting words in a single attributed fact.
  const noteClause = combined?.match(/\bwith (.+?) notes\b|\band names ([^;]+)/i);
  const afterRoast = combined?.split(';')[1]?.split(/\s+(?:named by|according to|on the|are (?:current )?Peet[’']s)\b|, not Coffeedant/i)[0];
  const raw = descriptor?.value ?? noteClause?.[1] ?? noteClause?.[2] ?? afterRoast ?? '';
  const short = raw.trim().split(/;|, as described by |, listed by | among the listed | on package art/i)[0].trim();
  return short.charAt(0).toUpperCase() + short.slice(1);
}

function beanPhoto(slug: string, original: string) {
  for (const folder of ['brand-picks', 'bean-directory']) {
    const path = `/images/${folder}/${slug}.webp`;
    if (existsSync(resolve('public', path.slice(1)))) return path;
  }
  return original;
}

// Matches the roaster's editorial picks, logo and shareable finder URL.
const roasterSlug = (name: string) => name.normalize('NFKD').toLowerCase().replace(/[’']/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const homeBeans = beanReviews.map((review) => {
  const slug = review.slug.split('/').filter(Boolean).at(-1)!;
  const notes = roasterNotes(review);
  const roastFact = review.facts.find(({ label }) => /^(roast|roast direction|(?:current )?roast and notes)$/i.test(label));
  const recipes = review.facts.filter(({ label }) =>
    /\bstarts?$|^(?:intended role|brew use|brew starting point|brew suggestions|methods?|other (?:methods|brewers))$/i.test(label));
  const reviewedMethods = new Set(additionalMethods[slug]);
  if (dualMethodBeans.has(review.slug)) {
    reviewedMethods.add('Espresso machine');
    reviewedMethods.add('Drip coffee maker');
  }
  const brewEvidence = [
    ...review.bestFor,
    ...recipes.map(({ label, value }) => /^(?:methods?|other brewers|brew suggestions)$/i.test(label)
      ? value : `${label}: ${value.split(';')[0]}`),
  ].join(' ');
  return {
    path: review.slug, name: review.coffee, roasterSlug: roasterSlug(review.roaster), roaster: review.roaster.replace(/'/g, '’'),
    image: beanPhoto(slug, review.image), imageAlt: review.imageAlt,
    roast: roastLabel(roastFact?.value ?? ''), notes,
    flavors: flavors.filter(({ terms }) => terms.test(notes)).map(({ label }) => label),
    methods: preparation.filter(({ label, terms }) => reviewedMethods.has(label) || terms.test(brewEvidence)).map(({ label }) => label),
    decaf: /\bdecaf(?:feinated)?\b/i.test(review.coffee),
  };
});

export const beanFilterOptions = {
  methods: preparation.map(({ label }) => label).filter((label) => homeBeans.some((coffee) => coffee.methods.includes(label))),
  roasts: roasts.filter((label) => homeBeans.some((coffee) => coffee.roast === label)),
  flavors: flavors.map(({ label }) => label).filter((label) => homeBeans.some((coffee) => coffee.flavors.includes(label))),
};
