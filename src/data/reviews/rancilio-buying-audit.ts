import type { MachineReviewData } from '../reviews';
import { machineDirectory, pairPath } from '../../lib/comparison-paths.mjs';

export const silviaPath = '/espresso-machine/rancilio-silvia/';
export const proXPath = '/espresso-machine/rancilio-silvia-pro-x/';
export const rancilioBrandPath = '/rancilio/';
export const isRancilioReview = (slug: string) => slug === silviaPath || slug === proXPath;

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const link = (path: string, text: string) => `<a href="${base}${path}">${text}</a>`;
const source = (id: string, text: string) => `<a href="#${id}">${text}</a>`;
const section = (id: string, title: string, html: string) => ({ id, title, html, eyebrow: '' });
const parts = 'https://store.ranciliogroupna.com/';
const support = 'https://www.ranciliogroupna.com/support/';

export const rancilioModels = {
  [silviaPath]: {
    name: 'Silvia V6',
    fit: 'Mostly espresso and the occasional cappuccino',
    budget: 'Lower-priced machine; leave room for the grinder',
    boiler: 'One 0.3 L boiler for brewing and steaming',
    temperature: 'Thermostat; no factory PID',
    milk: 'Brew, switch to steam, then reset for brewing',
    dimensions: '9.2 W × 11.4 D × 13.4 H in',
    image: 'images/products/rancilio-silvia-v6-boiler.jpg',
    imageAlt: 'Silvia V6 diagram showing one boiler shared by espresso and steam',
    official: 'https://www.ranciliogroupna.com/equipment/rancilio-silvia/',
    seller: 'Whole Latte Love',
    sellerUrl: 'https://www.wholelattelove.com/products/rancilio-silvia-espresso-machine?variant=43670167355446',
  },
  [proXPath]: {
    name: 'Silvia Pro X',
    fit: 'Two or more lattes or cappuccinos in the same session',
    budget: 'Higher-priced machine; the extra boiler earns its keep with regular milk drinks',
    boiler: '0.3 L brew boiler and 1 L steam boiler',
    temperature: 'Digital temperature control (two PIDs)',
    milk: 'Brew and steam together once both boilers are ready',
    dimensions: '9.8 W × 16.5 D × 15.3 H in',
    image: 'images/products/rancilio-silvia-pro-x-stainless.webp',
    imageAlt: 'Front view of the stainless steel Rancilio Silvia Pro X with its portafilter, pressure gauge and steam wand',
    official: 'https://www.ranciliogroupna.com/equipment/rancilio-silvia-pro-x/',
    seller: 'Clive Coffee',
    sellerUrl: 'https://clivecoffee.com/products/rancilio-silvia-pro-x-espresso-machine',
  },
};

export const archivePhoto = {
  src: 'images/products/rancilio-silvia-archive-jmak.jpg',
  width: 500,
  height: 793,
  alt: 'An older Rancilio Silvia on a kitchen counter, with front switches, a portafilter and a manual steam wand',
  caption: 'An earlier Silvia photographed in 2011. This is a reference for the traditional switch and wand layout; it does not show the current V6.',
  creator: 'Jmak',
  source: 'https://commons.wikimedia.org/wiki/File:RANCILIO_SILVIA_espresso_machine.jpg',
  license: 'https://creativecommons.org/licenses/by-sa/3.0/',
  credit: 'Jmak / Wikimedia Commons',
};

const silviaSections = [
  section('espresso', 'What making espresso on the stock Silvia involves', `
    <p>The machine’s heating light tells you when the element is cycling. It does not give you a brew temperature. Let the group and locked-in portafilter warm up, then use the same point in the heating cycle each time you brew. This is what people mean by <em>temperature surfing</em>. Change the grind or dose one at a time so you can tell what helped.</p>
    <p>The 58 mm portafilter takes standard-size accessories, but basket fit still varies. You start and stop every shot yourself. A small scale under the cup makes it easier to stop at the same drink weight each time. Use Rancilio’s ${source('silvia-manual', '120 V manual')} for the first fill and rinse.</p>`),
  section('milk', 'How to make two milk drinks with one boiler', `
    <p>Pull both shots first, then switch to steam and texture milk. That avoids switching the boiler from brew to steam twice, but the first shot will wait while you finish. After steaming, follow ${source('silvia-workflow', 'Rancilio’s brew-to-steam and refill instructions')} before you return to espresso. The boiler needs water and time to come back to brewing conditions.</p>
    <p>For a weekend cappuccino, this is a manageable extra step. If a second person wants a latte at the same time every morning, that same sequence is a reason to compare dual boilers.</p>`),
  section('setup', 'Counter space and what to budget for', `
    <p>The North American body measures about <strong>9.2 W × 11.4 D × 13.4 H inches</strong>. Leave space above for the 2 L tank lid, in front for the portafilter and drip tray, and to the side for your grinder. Mock it up with a piece of paper on the counter before ordering. ${source('silvia-spec', 'North American spec sheet')}</p>
    <p>Start with an ${link('/grinder/best-compact-electric-espresso-grinders/', 'espresso-capable grinder')}, a scale and suitable water. Add a pitcher for milk. Confirm the basket and tamper in your seller’s bundle before buying duplicates. Price the entire setup before deciding if a PID kit belongs in it.</p>`),
  section('ownership', 'Cleaning, service and buying used', `
    <p>Wipe and purge the wand after milk, rinse the basket and empty the tray. Follow ${source('silvia-cleaning', 'Rancilio’s group cleaning instructions')} and use water that meets the manual’s guidance. If buying used, ask for the serial label, service and water history, and a cold-start demonstration that includes both brewing and steaming. Look for leaks or corrosion around the tray. Get any PID modification, parts availability and warranty terms in writing.</p>`),
  section('comparisons', 'When another machine makes more sense', `
    <ul>
      <li><strong>Want to dial in by temperature?</strong> Compare the ${link('/espresso-machine/profitec-go/', 'Profitec GO')}. It includes factory temperature control and still uses one boiler.</li>
      <li><strong>Serving two milk drinks most mornings?</strong> The ${link(proXPath, 'Silvia Pro X')} avoids switching the brew boiler to steam.</li>
      <li><strong>Prefer faster startup and assisted milk?</strong> Compare the ${link('/espresso-machine/breville-bambino/', 'Breville Bambino Plus')}.</li>
    </ul>`),
];

const proXSections = [
  section('espresso', 'How long before the first espresso or cappuccino?', `
    <p><strong>Allow 15–20 minutes from a cold start for your first espresso.</strong> That is Rancilio’s guidance for brewing. Kaffeemacher’s test explains why shorter times also get quoted. With steam off, its brew boiler reached temperature in about eight minutes. Its tester got a suitable brewing temperature at ten minutes with a flush to warm the portafilter. With steam on from startup, the tester allowed 11–12 minutes for a cappuccino. Those results describe one machine and routine. ${source('prox-manual', 'Rancilio manual, p. 22')} · ${source('prox-warmup', 'Kaffeemacher’s temperature measurements')}</p>
    <p>Once warm, the Pro X lets you set brew temperature and choose up to six seconds of gentle puck wetting before extraction. The display times the shot, and you stop the coffee at the switch. If you want the same weight in the cup each morning, that still takes a scale and your attention. ${source('prox-global', 'Rancilio’s controls overview')}</p>`),
  section('milk', 'Can it make two cappuccinos back to back?', `
    <p><strong>Yes. Once both boilers are ready, you can steam milk while the first espresso pours. The brew boiler stays ready for the second shot.</strong> In Whole Latte Love’s test, the four-hole wand heated five ounces of refrigerated milk to 140°F in 15 seconds. That measures steaming one small pitcher. Allow extra time to grind, pull the shots and pour both drinks. ${source('prox-spec', 'Boiler specifications')} · ${source('prox-pitcher', 'Whole Latte Love’s milk test')}</p>
    <p>John at Seattle Coffee Gear used his Pro X for five years, making three or four drinks a day. He found it comfortable for a few small drinks and slower with rounds of large lattes. If you usually fill two big mugs, allow time to steam the extra milk. ${source('prox-owner', 'Seattle Coffee Gear’s ownership review')}</p>`),
  section('comparisons', 'Which alternative fits your morning?', `
    <ul>
      <li><strong>Mostly straight espresso?</strong> The single-boiler ${link(silviaPath, 'Silvia V6')} saves 5.1 inches of counter depth. For a cappuccino, you’ll wait between brewing and steaming. <span data-us-machine-lineup data-matchup-entry="review">${link(pairPath('rancilio-silvia-v6', 'rancilio-silvia-pro-x'), 'V6 vs Pro X')}</span></li>
      <li><strong>Want the shot to stop while you steam?</strong> Like the Pro X, the classic ${link('/espresso-machine/lelit-elizabeth/', 'Lelit Elizabeth PL92T')} brews and steams together. It adds two programmable shot times. ${source('prox-elizabeth', 'Lelit specifications')}</li>
      <li><strong>Prefer to program by volume?</strong> The ${link('/espresso-machine/breville-dual-boiler-bes920xl/', 'Breville Dual Boiler BES920')} can stop a shot by water volume or elapsed time. On the Pro X, you stop it at the switch. ${source('prox-breville', 'Breville manual, p. 17')} <span data-us-machine-lineup data-matchup-entry="review">· ${link(pairPath('breville-the-dual-boiler', 'rancilio-silvia-pro-x'), 'BES920 vs Pro X')}</span></li>
    </ul>
    <p data-us-machine-lineup data-matchup-entry="review">${link(machineDirectory('rancilio-silvia-pro-x'), 'All Rancilio Silvia Pro X comparisons')}</p>`),
  section('setup', 'Will it fit under your cabinets?', `
    <p>The US model is <strong>9.8 inches wide, 16.5 deep and 15.3 high</strong>. The top must stay accessible to fill its 2 L reservoir. The front needs room for the portafilter handle and space to pull out the tray. This is a tank-fed machine with no direct water connection. ${source('prox-na', 'North American model details')}</p>
    <p>Budget for a ${link('/grinder/best-compact-electric-espresso-grinders/', 'separate espresso grinder')}, scale and milk pitcher. Check the voltage and included baskets on the seller’s listing.</p>`),
  section('ownership', 'Cleaning, service and buying used', `
    <p>The shallow drip tray is the daily nuisance worth knowing about. Whole Latte Love found it awkward to carry when nearly full. Group cleaning, wand care and suitable water are part of owning the machine. ${source('prox-pitcher', 'Whole Latte Love’s tray observations')} · ${source('prox-manual', 'Rancilio’s care instructions')}</p>
    <p>For a used machine, ask for a photo of the model label and its service history. The earlier <em>Silvia Pro</em> lacks the Pro X’s adjustable soft infusion. For a new purchase, check who covers parts, labor and return shipping under warranty. ${source('rancilio-support', 'Rancilio support')} · ${source('rancilio-parts', 'Parts diagrams')}</p>`),
];

const commonSources = [
  { id: 'rancilio-support', label: 'Rancilio North America support', href: support, note: 'Manuals and the manufacturer service contact.' },
  { id: 'rancilio-parts', label: 'Rancilio North America parts diagrams', href: parts, note: 'Use the Home Line diagram for your exact model or revision.' },
];

export const applyRancilioBuyingAudit = (review: MachineReviewData): MachineReviewData => {
  if (!isRancilioReview(review.slug)) return review;
  const pro = review.slug === proXPath;
  const model = rancilioModels[pro ? proXPath : silviaPath];
  const sources = pro ? [
    { id: 'prox-na', label: 'Rancilio North America: Silvia Pro X', href: model.official, note: 'Specifications, included hardware, official product photos and distribution.' },
    { id: 'prox-spec', label: 'Rancilio North America: Silvia Pro X spec sheet (PDF)', href: 'https://www.ranciliogroupna.com/wp-content/uploads/2024/09/SPEC-HL_SPX.pdf', note: 'North American body dimensions, boiler sizes and manual controls.' },
    { id: 'prox-global', label: 'Rancilio: Silvia Pro X controls', href: 'https://www.ranciliogroup.com/rancilio/silvia-pro-x/', note: 'Two PIDs, shot timer and soft infusion controls.' },
    { id: 'prox-manual', label: 'Rancilio Silvia Pro X user manual, January 2026 (PDF)', href: 'https://www.ranciliogroupna.com/wp-content/uploads/2026/03/Manual-User-Silvia-Pro-X-2026-01.pdf#page=22', note: 'Page 22 gives the 15–20 minute brewing guidance and describes the manual shot stop. Group cleaning starts on page 24.' },
    { id: 'prox-warmup', label: 'Kaffeemacher’s Silvia Pro X temperature measurements', href: 'https://kaffeemacher.de/en/blogs/coffee-knowledge/rancilio-silvia-pro', note: 'Distinguishes brew-boiler temperature, a warmed portafilter and cappuccino readiness on its test machine.' },
    { id: 'prox-pitcher', label: 'Whole Latte Love’s Silvia Pro X review', href: 'https://www.wholelattelove.com/blogs/reviews/rancilio-silvia-pro-x-review-1', note: 'The retailer gives milk volume, starting condition and final temperature for its timed steam test. It also describes carrying the drip tray.' },
    { id: 'prox-owner', label: 'Seattle Coffee Gear’s five-year Silvia Pro X review', href: 'https://www.seattlecoffeegear.com/blogs/scg-blog/crew-review-rancilio-silvia-pro-x', note: 'Staff member John describes his own machine, daily drink count and experience making several large lattes.' },
    { id: 'prox-elizabeth', label: 'Lelit Elizabeth PL92T specifications', href: 'https://www.lelit.com/product/elizabeth-pl92t/', note: 'Manufacturer reference for the classic push-button dual boiler and its programmable coffee delivery.' },
    { id: 'prox-breville', label: 'Breville Dual Boiler BES920 US manual (PDF)', href: 'https://assets.breville.com/BES920/BES920_USCM_IB_Y23_LR.pdf#page=17', note: 'Page 17 documents the choice between timed and volume-based espresso dosing.' },
  ] : [
    { id: 'silvia-official', label: 'Rancilio North America: Silvia', href: model.official, note: 'Stock controls, water reservoir and official product photos.' },
    { id: 'silvia-spec', label: 'Rancilio North America: Silvia spec sheet (PDF)', href: 'https://www.ranciliogroupna.com/wp-content/uploads/2024/09/SPEC-HL_SLV.pdf', note: 'Dimensions, 0.3 L boiler and included hardware.' },
    { id: 'silvia-manual', label: 'Rancilio: Silvia 120 V manual (PDF)', href: 'https://www.ranciliogroupna.com/wp-content/uploads/2025/02/Manual-User-Silvia-120V-2024-03.pdf', note: 'North American first fill, operation and care.' },
    { id: 'silvia-workflow', label: 'Rancilio: Silvia brew-to-steam workflow', href: 'https://www.ranciliogroupna.com/rancilio-silvia-workflow/', note: 'Manufacturer demonstration of mode switching, steaming and refill.' },
    { id: 'silvia-cleaning', label: 'Rancilio: Silvia group and wand cleaning', href: 'https://www.ranciliogroupna.com/rancilio-silvia-how-to-perform-weekly-cleaning/', note: 'Manufacturer’s maintenance walkthrough.' },
  ];
  return {
    ...review,
    title: pro ? 'Rancilio Silvia Pro X Review' : 'Rancilio Silvia V6 Review: Is the Single Boiler Enough?',
    description: pro
      ? 'Is the Rancilio Silvia Pro X worth it for milk drinks? See its warm-up time, small-pitcher steaming results and how it compares with the Silvia V6 and Lelit Elizabeth.'
      : 'Is the stock Rancilio Silvia V6 right for you? See what temperature surfing involves, how it handles two milk drinks and when to buy the Pro X instead.',
    updated: pro ? '2026-12-10' : '2026-11-17',
    sku: '',
    verdictLabel: pro ? 'For frequent back-to-back milk drinks' : 'For mostly espresso',
    verdict: pro
      ? 'Choose the Silvia Pro X for back-to-back cappuccinos. You can steam milk while each espresso pours. You still stop the shot yourself and need a separate grinder.'
      : 'Choose the stock Silvia V6 if you mostly drink espresso, make milk drinks occasionally and enjoy a manual warm-up routine. If two lattes are an everyday order, compare the Pro X before buying.',
    assessment: pro ? 'Two cappuccinos from a narrow dual boiler, with a manual shot stop and steam wand.' : 'A shallower machine for an espresso-first routine.',
    image: model.image, imageAlt: model.imageAlt,
    price: { msrp: 'Check seller pricing', numeric: '', typical: 'Grinder sold separately', currency: 'USD', checked: '', label: 'Check seller pricing' },
    links: [
      { label: `Check ${model.seller} price`, href: model.sellerUrl, primary: true },
      { label: 'See Rancilio photos and dealers', href: model.official },
    ],
    bestFor: [model.fit],
    avoidIf: [],
    pros: pro ? ['Brew and steam at the same time', 'Set brew temperature on the display'] : ['Shallower body for a small counter', 'Direct switches and a manual steam wand'],
    cons: pro ? ['Five extra inches of depth versus the V6', 'Manual shot stopping and milk steaming'] : ['No factory temperature setting', 'One boiler means waiting between brew and steam'],
    evaluation: {
      ...review.evaluation,
      dimensions: review.evaluation.dimensions.map((dimension) => ({ ...dimension, score: null })),
    },
    facts: [
      { label: 'Boilers', value: model.boiler },
      { label: 'Body size (US)', value: model.dimensions },
      { label: 'Grinder', value: 'Separate grinder required' },
    ],
    article: {
      sections: pro ? proXSections : silviaSections,
      methodology: pro
        ? `<p>We did not bench-test the Silvia Pro X. We based our buying verdict on Rancilio’s North American manual and spec sheet, Kaffeemacher’s temperature measurements, Whole Latte Love’s small-pitcher test and Seattle Coffee Gear’s five-year ownership account. ${link('/testing/', 'How Coffeedant researches reviews')}</p>`
        : '<p>Coffeedant compared Rancilio’s North American specifications and operating instructions with third-party demonstrations. The buying advice applies those differences to a one-person espresso routine and a two-drink milk routine. Coffeedant did not bench-test this machine or measure warm-up time, steam recovery, temperature stability or reliability. <a href="' + base + '/testing/">Read our review methodology</a>.</p>',
      sources: [...sources, ...commonSources],
      finalTitle: `Where to buy the ${model.name}`,
      finalVerdict: [pro
        ? 'Confirm the listing says Silvia Pro X, select the correct voltage, and compare the delivered price, return terms and warranty service.'
        : 'Select the stock, no-PID model for the setup covered here. Confirm the voltage, included accessories and who handles warranty repairs.'],
    },
  };
};
