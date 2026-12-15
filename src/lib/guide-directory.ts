import { beanBuyingGuides } from '../data/bean-buying-guide-links';
import { buyingGuides } from '../data/buying-guides';
import { guides } from '../data/home-espresso-guides/index.mjs';
import { migratedGuideEntries } from '../data/journal-catalog';

export const guideTopics = [
  { id: 'espresso-machines', label: 'Espresso machines' },
  { id: 'grinders', label: 'Grinders' },
  { id: 'coffee-beans', label: 'Coffee beans' },
  { id: 'brewing-methods', label: 'Brewing methods' },
] as const;

export type GuideTopic = typeof guideTopics[number]['id'];
export interface DirectoryGuide {
  path: string;
  title: string;
  description: string;
  topics: GuideTopic[];
  keywords?: string;
}

const espresso: GuideTopic = 'espresso-machines';
const grinders: GuideTopic = 'grinders';
const beans: GuideTopic = 'coffee-beans';
const brewing: GuideTopic = 'brewing-methods';

// Practical articles keep their published titles and descriptions. Search terms
// cover names a reader might use for the same brewer, tool or task.
const practicalTopics: Record<string, GuideTopic[]> = {
  'is-an-espresso-machine-worth-it': [espresso],
  'first-espresso-setup-budget': [espresso, grinders],
  'espresso-machine-types': [espresso],
  'do-you-need-an-espresso-grinder': [grinders, espresso],
  'conical-vs-flat-burr-grinders': [grinders],
  'how-to-clean-a-coffee-grinder': [grinders],
  'latte-at-home': [brewing, espresso],
  'espresso-techniques': [brewing, espresso],
  'espresso-dosing': [brewing, espresso],
  'golden-ratio-espresso': [brewing, espresso],
  'ground-distribution': [brewing, espresso],
  'espresso-tamp-guide': [brewing, espresso],
  'dark-roast-americano': [brewing, beans, espresso],
  'water-hidden-ingredient': [brewing],
  'freshness-clock': [beans],
  'nordic-style-coffee': [beans, brewing],
};
const searchTerms: Record<string, string> = {
  'espresso-machine-types': 'first machine beginner semi automatic bean to cup pod',
  'is-an-espresso-machine-worth-it': 'first machine beginner buying budget cost cafe savings',
  'first-espresso-setup-budget': 'beginner starter kit equipment cost',
  'do-you-need-an-espresso-grinder': 'pressurized pressurised basket preground',
  'ground-distribution': 'Weiss distribution technique puck preparation',
  'espresso-tamp-guide': 'tamping tamper puck prep',
  'golden-ratio-espresso': 'brew ratio shot weight espresso yield',
  'how-to-use-a-french-press': 'cafetiere plunger immersion',
  'how-to-make-cold-brew-coffee': 'immersion concentrate steep overnight',
  'how-to-make-iced-coffee': 'flash brew Japanese style pour over',
  'how-to-make-pour-over-coffee': 'pourover pour over V60 filter drip cone',
  'how-to-use-a-moka-pot': 'stovetop espresso Bialetti moka express',
  'how-to-use-an-aeropress': 'aero press immersion',
  'how-to-make-turkish-coffee': 'ibrik cezve',
  'how-to-clean-a-coffee-maker': 'descale descaling limescale maintenance automatic drip',
  'how-to-clean-a-coffee-grinder': 'burr care maintenance cleaning',
  'how-to-froth-milk-at-home': 'milk foam frother steaming cappuccino',
  'freshness-clock': 'fresh coffee bean storage shelf life degassing stale resting roast date',
  'water-hidden-ingredient': 'brewing water minerals hardness alkalinity',
  'nordic-style-coffee': 'Scandinavian light roast',
};

const practical = [
  ...guides.map(guide => ({
    id: guide.slug, path: '/guide/' + guide.slug + '/', title: guide.title, dek: guide.description,
  })),
  ...migratedGuideEntries,
].map(({ id, path, title, dek }) => ({
  path, title, description: dek, topics: practicalTopics[id] ?? [brewing], keywords: searchTerms[id],
}));

const machineBuying: DirectoryGuide[] = buyingGuides.map(guide => ({
  path: guide.canonicalPath,
  title: guide.title,
  description: guide.description,
  topics: ['/espresso-machine/built-in-grinder/', '/espresso-machine/without-grinder/'].includes(guide.canonicalPath)
    ? [espresso, grinders] : [espresso],
}));

// These comparisons are standalone Astro articles without a shared registry.
const comparisons: DirectoryGuide[] = [
  {
    path: '/espresso-machine/best-manual-espresso-makers-no-plug/', title: 'Manual espresso makers that need no plug',
    description: 'Compare a direct lever with a stovetop espresso maker and see what each needs for heat, grinding and a second shot.',
    topics: [espresso], keywords: 'no electricity outlet manual lever',
  },
  {
    path: '/espresso-machine/best-espresso-machines-for-back-to-back-milk-drinks/', title: 'Espresso machines for back-to-back milk drinks',
    description: 'Compare a hands-on dual boiler with an assisted machine for pulling shots and steaming several pitchers of milk.',
    topics: [espresso], keywords: 'latte cappuccino consecutive drinks steaming',
  },
  {
    path: '/espresso-machine/best-assisted-tamping-espresso-machines/', title: 'Espresso machines with assisted tamping',
    description: 'Compare the Breville BES876 and BES881 for assisted puck preparation, then choose manual or automatic milk.',
    topics: [espresso], keywords: 'assisted tamp dosing puck express impress touch impress',
  },
  {
    path: '/espresso-machine/best-espresso-machines-with-adjustable-brew-temperature/', title: 'Espresso machines with adjustable brew temperature',
    description: 'Choose between a compact single boiler and a dual boiler when you want to change the extraction-temperature setting.',
    topics: [espresso], keywords: 'PID setpoint extraction temperature single dual boiler',
  },
  {
    path: '/espresso-machine/best-espresso-machines-for-espresso-drip-cold-coffee/', title: 'Machines for espresso, drip and cold coffee',
    description: 'See how two Ninja Luxe Café models handle a morning shot, a filter coffee or a cold drink on the same counter.',
    topics: [espresso, brewing], keywords: 'all in one combination combo',
  },
  {
    path: '/espresso-machine/best-bean-switching-superautomatic-espresso-machines/', title: 'Superautomatic machines for switching regular and decaf beans',
    description: 'Compare two removable-hopper systems and the steps it takes to change coffees between drinks.',
    topics: [espresso], keywords: 'bean to cup hoppers caffeine',
  },
  {
    path: '/espresso-machine/best-superautomatic-espresso-machines-with-removable-brew-groups/', title: 'Superautomatic machines with removable brew groups',
    description: 'Compare exact US Rivelia and Philips 5500 maintenance, removable-group access and milk-carafe care.',
    topics: [espresso], keywords: 'cleaning removable brew group infuser lattego maintenance',
  },
  {
    path: '/espresso-machine/best-espresso-machines-for-americanos/', title: 'Espresso machines for Americanos',
    description: 'Compare three ways to add hot water to a shot, from a programmed drink to dispensing the water yourself.',
    topics: [espresso], keywords: 'long black hot water spout',
  },
  {
    path: '/grinder/best-hopper-espresso-grinders/', title: 'Hopper espresso grinders for repeatable daily doses',
    description: 'Compare timed and weighed doses, grind adjustment and portafilter access when one coffee stays in the hopper.',
    topics: [grinders], keywords: 'grind by weight time dosing',
  },
  {
    path: '/grinder/best-compact-electric-espresso-grinders/', title: 'Compact electric espresso grinders',
    description: 'Measure your counter and cabinet clearance, then compare three grinders for dosing access and cleaning.',
    topics: [grinders], keywords: 'small narrow low profile',
  },
  {
    path: '/grinder/best-grinders-for-espresso-and-pour-over/', title: 'One grinder for espresso and pour-over',
    description: 'Compare three grinders for switching between shots and filter coffee, including how easily each returns to its previous setting.',
    topics: [grinders, brewing], keywords: 'pourover pour over all purpose multi purpose',
  },
  {
    path: '/grinder/best-grinders-for-switching-regular-and-decaf/', title: 'Grinders for switching between regular and decaf',
    description: 'Compare four grinders by how much coffee stays inside and how easily you can return to a setting when changing beans.',
    topics: [grinders], keywords: 'single dosing retention purge',
  },
];

const beanSummaries: Record<typeof beanBuyingGuides[number]['slug'], string> = {
  'best-peets-coffee-beans-by-roast': 'Choose among five exact Peet’s whole-bean blends by roast direction and the cup you actually make.',
  'best-espresso-beans-with-brew-recipes': 'Start with three coffees whose roasters publish an espresso dose and yield for the first shot.',
  'best-coffee-beans-for-espresso-and-drip': 'Choose a bag with a starting recipe for both a shot and a carafe.',
  'best-coffee-beans-for-milk-drinks': 'Find a regular or decaf coffee for lattes and cappuccinos using the roasters’ tasting notes and recipes.',
  'best-coffee-beans-for-superautomatic-machines': 'Compare three beans for one-touch machines and check what your manual says about oily or treated beans.',
  'best-chocolate-forward-espresso-beans': 'Choose between roaster-described milk chocolate, cocoa and baking chocolate notes in a straight shot.',
  'best-fruit-forward-espresso-beans': 'Compare Onyx and Verve espresso blends by their roasters’ fruit notes and starting recipes.',
  'best-dark-roast-coffee-beans': 'Compare dark roasts by flavor, brewing method and whether you drink them black or with milk.',
  'best-decaf-coffee-beans-by-brew-method': 'Five whole-bean decafs cover espresso, drip and milk drinks, with the processing details each roaster shares.',
  'best-coffee-beans-for-moka-pot': 'Choose a chocolate-and-orange profile or a darker, earthier cup for a stovetop moka pot.',
  'best-coffee-beans-for-aeropress': 'Try a fruit-led cup, a chocolate-fruit blend or an iced concentrate with a roaster’s AeroPress recipe.',
  'best-pour-over-coffee-beans-by-flavor': 'Choose bright, balanced or darker beans and follow the roaster’s recipe for a first pour-over.',
  'best-coffee-beans-for-automatic-drip': 'Compare three whole-bean coffees for a drip carafe, from a nutty daily cup to a darker one with cream.',
  'best-coffee-beans-for-french-press': 'Choose among four coffees for a French press, including dark, medium and decaf options.',
  'best-coffee-beans-for-cold-brew': 'Compare a fruit-led blend for drinking black and a darker roast for cold brew with milk.',
};

const beanBuying: DirectoryGuide[] = beanBuyingGuides.map(guide => ({
  path: '/coffee-beans/' + guide.slug + '/',
  title: guide.title,
  description: beanSummaries[guide.slug],
  topics: guide.slug === 'best-coffee-beans-for-superautomatic-machines' ? [beans, espresso]
    : guide.topic === 'brewer' ? [beans, brewing] : [beans],
}));

export const guideDirectory: DirectoryGuide[] = [...practical, ...machineBuying, ...comparisons, ...beanBuying]
  .sort((left, right) => left.title.localeCompare(right.title, 'en'));

if (new Set(guideDirectory.map(guide => guide.path)).size !== guideDirectory.length) {
  throw new Error('Two guide directory entries share a canonical path.');
}
