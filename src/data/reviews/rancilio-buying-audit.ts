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
  section('models', 'Which Silvia are you upgrading from?', `
    <div class="review-table-wrap" role="region" aria-label="Silvia model differences" tabindex="0"><table class="review-table">
      <caption>What changes when you move to the Silvia Pro X</caption>
      <thead><tr><th scope="col">Your starting point</th><th scope="col">How to recognize it</th><th scope="col">What the X buys you</th></tr></thead>
      <tbody>
        <tr><th scope="row">Stock Silvia V6</th><td>Rocker switches and heating light. One boiler switches between brewing and steaming.</td><td>A dedicated steam boiler and a brew temperature you can set on the display. You can start the next espresso as soon as the puck is ready.</td></tr>
        <tr><th scope="row">Original Silvia Pro</th><td>Digital display and two boilers. The factory front panel lacks the X’s round brew-pressure gauge.</td><td>A pressure readout and up to six seconds of gentle puck wetting. A working Pro already handles the milk-drink routine that makes the X appealing.</td></tr>
      </tbody>
    </table></div>
    <p>Buying used? Ask for a model-label photo as well as a front view. A modified Silvia can have an aftermarket temperature controller. A display alone is a poor way to identify the machine. ${source('prox-lineup', 'Rancilio’s Silvia, Pro and Pro X catalogue')} · ${source('prox-v6', 'Rancilio’s single-boiler workflow')}</p>`),
  section('milk', 'What changes between the first and second cappuccino?', `
    <p>On a V6 you might pull both shots, switch to steam and leave the cups waiting while the boiler heats. On the Pro X, the 1 L steam boiler can be ready as the first shot starts. If you like doing one thing at a time, finish the espresso, steam its milk straight away, then grind for the next cup. The 0.3 L brew boiler has stayed at brewing temperature. ${source('prox-spec', 'North American boiler specifications')}</p>
    <p>You can also steam during the shot. Put the cup on a scale where you can see it past the pitcher. The timer counts up, and the brew switch is yours to turn off. If watching the milk and the scale at once sounds like a nuisance, the Elizabeth’s timed buttons are worth a look.</p>
    <p>Whole Latte Love heated 5 oz of cold milk to 140°F in 15 seconds with the four-hole tip. That gives you a feel for one cappuccino-sized pitcher. John at Seattle Coffee Gear, who used his machine for five years, found a few small drinks comfortable and rounds of large lattes slow. For a household serving guests in big mugs, I’d ask the dealer to steam two of your usual pitchers in succession. ${source('prox-pitcher', 'Whole Latte Love’s steam test')} · ${source('prox-owner', 'John’s five-year ownership account')}</p>`),
  section('espresso', 'How long until the first espresso?', `
    <p><strong>Budget 15–20 minutes from cold</strong>, following Rancilio’s manual. The shorter figures you’ll see come from different starting conditions. Kaffeemacher recorded about eight minutes for the brew boiler with steam switched off. At ten minutes, a flush through the portafilter brought its setup to a suitable brewing temperature. For a cappuccino with steam switched on from startup, the testers allowed 11–12 minutes. For a weekday with little time to experiment, use the manual’s window. ${source('prox-manual', 'User manual, p. 22')} · ${source('prox-warmup', 'Kaffeemacher’s temperature tests')}</p>
    <p>For straight espresso, the reason to consider the X over a stock V6 is the brew-temperature setting. You can return to the same setting tomorrow while changing the grind today. The X also lets you wet the puck for up to six seconds before full pump pressure. The round gauge reports brew-boiler pressure. You still choose the dose and stop the shot at your target weight. ${source('prox-global', 'Rancilio’s controls')} · ${source('prox-lineup', 'What the gauge measures')}</p>`),
  section('setup', 'Will it fit where your Silvia sits?', `
    <p>The US Pro X is <strong>9.8 in wide, 16.5 in deep and 15.3 in high</strong>. Compared with the stock V6, that is just 0.6 in extra width but 5.1 in extra depth. Measure from the backsplash and mark the new front edge with tape. Picture the handle sticking out past it, then check whether you can pull the drip tray clear and reach the 2 L tank from above. The published depth is the body measurement. ${source('prox-spec', 'Pro X dimensions')} · ${link(silviaPath, 'Silvia V6 dimensions')}</p>
    <p>Owners moving over from a Silvia can keep using a capable ${link('/grinder/best-compact-electric-espresso-grinders/', 'espresso grinder')} and scale. If you are building a station from scratch, leave room and budget for both, plus a milk pitcher. The Pro X fills from its reservoir. A kitchen that needs a plumbed machine calls for a different shortlist.</p>`),
  section('ownership', 'The drip tray is the part I’d try in person', `
    <p>Pull the tray out before you buy. Whole Latte Love found a nearly full tray awkward to carry, and Kaffeemacher reported spilling water while emptying theirs. If you flush the portafilter each morning, catching the flush in a spare cup will save a trip to the sink with a brimming tray. ${source('prox-pitcher', 'Whole Latte Love’s tray observations')} · ${source('prox-warmup', 'Kaffeemacher’s handling notes')}</p>
    <p>For a used Pro X, ask the seller to start it cold, pull a shot and steam a pitcher. Watch the group seal during the shot and the wand after the valve is closed. Ask what water the owner used and when the machine was last serviced. Rancilio’s manual covers group cleaning, including the automatic cleaning cycle. Its North American parts diagrams give you a way to check a repair estimate against the exact model. ${source('prox-manual', 'Cleaning instructions, p. 24')} · ${source('rancilio-parts', 'Rancilio parts diagrams')}</p>`),
  section('comparisons', 'Who should buy a different machine?', `
    <ul>
      <li><strong>Keep a working ${link(silviaPath, 'Silvia V6')}</strong> if most of your drinks are straight espresso and you are happy with your shots. The occasional weekend cappuccino is a small return on a second boiler and five more inches of counter depth. <span data-us-machine-lineup data-matchup-entry="review">${link(pairPath('rancilio-silvia-v6', 'rancilio-silvia-pro-x'), 'Compare the two Silvias')}</span></li>
      <li><strong>Choose the classic ${link('/espresso-machine/lelit-elizabeth/', 'Lelit Elizabeth PL92T')}</strong> if you want to give the pitcher your full attention. Its two coffee buttons can stop a shot after a saved time. Recheck the cup weight when you change beans or grind. ${source('prox-elizabeth', 'Lelit’s programmable delivery')}</li>
      <li><strong>Look at the ${link('/espresso-machine/breville-dual-boiler-bes920xl/', 'Breville Dual Boiler BES920')}</strong> if you want dosing by water volume. The US manual offers that option as well as timed dosing. <span data-us-machine-lineup data-matchup-entry="review">${link(pairPath('breville-the-dual-boiler', 'rancilio-silvia-pro-x'), 'BES920 vs Pro X')} · </span>${source('prox-breville', 'Breville manual, p. 17')}</li>
      <li><strong>Consider the ${link('/espresso-machine/profitec-move/', 'Profitec MOVE')}</strong> if you want the machine to warm up before your alarm goes off. Its programmable switch-on and switch-off times suit someone who makes the first espresso at a predictable hour. ${source('prox-move', 'Profitec’s timer and dosing controls')}</li>
    </ul>
    <p data-us-machine-lineup data-matchup-entry="review">${link(machineDirectory('rancilio-silvia-pro-x'), 'All Rancilio Silvia Pro X comparisons')}</p>`),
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
    { id: 'prox-lineup', label: 'Rancilio Home Line catalogue (PDF)', href: 'https://www.ranciliogroup.com/app/uploads/2019/09/2022_Rancilio_Homeline_Catalogue_ENG.pdf', note: 'Compares the Silvia, original Pro and Pro X and identifies the X-specific gauge and soft infusion.' },
    { id: 'prox-v6', label: 'Rancilio North America: Silvia workflow', href: 'https://www.ranciliogroupna.com/rancilio-silvia-workflow/', note: 'Shows the brew, steam and refill sequence on the single-boiler Silvia.' },
    { id: 'prox-move', label: 'Profitec MOVE specifications', href: 'https://www.profitec-espresso.com/en/products/move', note: 'Documents the switch-on and switch-off programming and dosing buttons.' },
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
    title: pro ? 'Rancilio Silvia Pro X Review – I’d Upgrade a V6 for Cappuccinos' : 'Rancilio Silvia V6 Review: Is the Single Boiler Enough?',
    description: pro
      ? 'When the Silvia Pro X earns its second boiler, what changes from the original Silvia Pro, and why manual shot stopping matters when you steam milk.'
      : 'Is the stock Rancilio Silvia V6 right for you? See what temperature surfing involves, how it handles two milk drinks and when to buy the Pro X instead.',
    updated: pro ? '2026-12-14' : '2026-11-17',
    sku: '',
    verdictLabel: pro ? 'For frequent back-to-back milk drinks' : 'For mostly espresso',
    verdict: pro
      ? 'I’d trade a single-boiler Silvia for the Pro X if a second person regularly asks for a cappuccino just as the first is ready. Steam the first pitcher, knock out the puck and go straight back to brewing. You can also steam during a shot if you’re happy to keep one eye on the scale and stop the pour yourself. For mostly straight espresso, I’d keep the V6. Owners of the original Silvia Pro already have the second boiler.'
      : 'Choose the stock Silvia V6 if you mostly drink espresso, make milk drinks occasionally and enjoy a manual warm-up routine. If two lattes are an everyday order, compare the Pro X before buying.',
    assessment: pro ? 'A substantial milk-drink upgrade from the single-boiler Silvia. Owners of the earlier Pro already have simultaneous brewing and steaming.' : 'A shallower machine for an espresso-first routine.',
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
        ? 'For a North American purchase, confirm the Pro X model label, voltage and included baskets. Compare the delivered price and ask who pays parts, labor and shipping if the machine needs warranty service.'
        : 'Select the stock, no-PID model for the setup covered here. Confirm the voltage, included accessories and who handles warranty repairs.'],
    },
  };
};
