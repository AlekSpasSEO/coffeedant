import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { internalHref, comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

const touch = 'breville-barista-touch-bes880bss';
const bambino = 'breville-bambino-bes450';
const plus = 'breville-bambino';
const oracle = 'breville-oracle-dual-boiler-bes995';
const pro = 'breville-barista-pro-bes878';
const impress = 'breville-barista-touch-impress-bes881';
const boiler = 'breville-dual-boiler-bes920xl';
const jet = 'breville-oracle-jet-bes985';
const base = 'breville-barista-express-bes870xl';
const ei = 'breville-barista-express-impress-bes876';
const ot = 'breville-oracle-touch-bes990';
const old = 'breville-oracle-bes980x';
const path = (slug: string) => '/espresso-machine/' + slug + '/';
const us = (code: string) => 'https://www.breville.com/en-us/product/' + code;

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], ...Triple[]];

const questions = (rows: Pair[]) => rows.map(([question, answer]) => ({ question, answer }));
const facts = (rows: Pair[]) => rows.map(([label, value]) => ({ label, value }));
const card = (slug: string, title: string, kicker: string, text: string) =>
  ({ href: path(slug), title, kicker, text, linkLabel: 'Read the ' + title + ' review' });
const alternatives = (items: ComparisonInput[]) => items.flatMap(item =>
  item.href ? [{ href: item.href, name: item.name, reason: item.quickDecision }] : []
);
const price = (review: Review, label: string, typical: string) => ({
  ...review.price, label, typical, numeric: '', msrp: 'Check price', checked: 'December 15, 2026',
});

function evidence(review: Review, entries: Triple[]) {
  // Keep the old source anchors in order. New comparisons get their own stable anchors.
  const sources = entries.map(([label, href, note], index) => ({
    id: review.article.sources[index]?.id ?? review.slug.split('/')[2] + '-source-' + (index + 1), label, href, note,
  }));
  const cite = (n: number, label: string) => '<a href="#' + sources[n - 1].id + '">' + label + '</a>';
  const sections = (copy: Record<string, Triple>) => review.article.sections.map(section => {
    if (!copy[section.id]) return section;
    const [eyebrow, title, html] = copy[section.id];
    return { ...section, eyebrow, title, html };
  });
  const evaluation = (disclosure: string, ratings: Record<ReviewDimensionId, Rating>): Review['evaluation'] => ({
    ...review.evaluation,
    basis: { ...review.evaluation.basis, disclosure },
    dimensions: review.evaluation.dimensions.map(d => {
      const [reason, buyerMeaning, ids, ...rows] = ratings[d.id];
      return {
        ...d, reason, buyerMeaning, evidenceStatus: reason, sourceIds: ids.map(id => sources[id - 1].id),
        deepDive: {
          title: d.label + ' on the ' + review.model,
          intro: [],
          table: {
            ...d.deepDive.table, caption: review.model + ' · ' + d.label,
            rows: rows.map(([signal, evidence, decision]) => ({ signal, evidence, decision })),
          },
        },
      };
    }),
  });
  return { sources, cite, sections, evaluation };
}

function baristaExpress(review: Review): Review {
  const disclosure = 'I compared the US Barista Express with two Bambino setups using the same separate grinder. For the coffee, I checked Lesley Robinson’s GearLab measurements against Arne Preuss’s account at Coffeeness. Coffeedant hasn’t tested the BES870XL.';
  const manual = 'https://assets.breville.com/BES870/BES870_USCM_IB_X26_LR.pdf';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Barista Express BES870', us('bes870'), '16 grinder settings, 54 mm handle, basket choices, temperature control and December 15, 2026 selling price.'],
    ['Breville, US Barista Express manual', manual, 'X26 edition. Pages 12–15 cover both grinder controls, dosing funnel, tamp, cup programs and steam dial.'],
    ['Breville US, Barista Express product support', 'https://www.breville.com/en-us/producthub/bes870', 'BES870 help, manuals and product registration.'],
    ['Breville US, warranty information', 'https://www.breville.com/en-us/support/warranty', 'Check eligible purchases and the proof you’ll need to keep.'],
    ['Breville US, Barista Express parts', 'https://www.breville.com/en-us/shop/espresso/parts/bes870', 'Baskets and replacement accessories for the BES870 family.'],
    ['Breville US, Bambino BES450', us('bes450'), 'Compact 54 mm alternative with manual steam. Price checked December 15, 2026.'],
    ['Lesley Robinson at GearLab', 'https://www.techgearlab.com/reviews/kitchen/espresso-machine/breville-barista-express', 'April 16, 2024. Weight and time for one successful recipe, plus practice needed for milk drinks.'],
    ['Arne Preuss at Coffeeness', 'https://www.coffeeness.de/en/breville-barista-express-review/', 'Grind adjustments, clumps, manual distribution and the buildup of steam pressure on his machine.'],
    ['Breville US, Smart Grinder Pro BCG820', us('bcg820'), '60 positions across several methods and a separate grind timer. Price checked December 15, 2026.'],
    ['Seattle Coffee Gear compares the Barista Pro and Express', 'https://www.seattlecoffeegear.com/blogs/scg-blog/barista-pro-review', 'The retailer’s explanation of the move from a pressure gauge to a display and a faster heater.'],
    ['knitlikedefarge on r/espresso', 'https://www.reddit.com/r/espresso/comments/jjhpgo/question_about_longevity_of_breville_barista/', 'An intermittent grinder switch symptom on an older Express used for two coffees.'],
    ['SumOfKyle on r/espresso', 'https://www.reddit.com/r/espresso/comments/gb0x86/brevillesage_barista_express_owners_how_long_did/', 'The decision to order a separate grinder after learning on the Express for a year.'],
    ['A seven-year update on r/BuyItForLife', 'https://www.reddit.com/r/BuyItForLife/comments/fc5ho5/modern_bifl_breville_barista_express_7_years_of/', 'An owner moved the original Express to work and bought another for home.'],
    ['arunbarnard on r/Coffee', 'https://www.reddit.com/r/Coffee/comments/f7g4c6/top_tips_for_brevillesage_barista_express_owners/', 'A personal account after eighteen months, including weighing the filled basket.'],
    ['Tom’s Coffee Corner, Barista Express demonstration', 'https://www.youtube.com/watch?v=_XgBasLKbCc', 'January 11, 2023. The handle, grinder and removable tamper on an earlier machine.'],
    ['Breville, basket and extraction guide', manual + '#page=18', 'Pages 18–20. Approximate doses, flow clues and the adjustments Breville suggests.'],
    ['Breville, upper burr adjustment', manual + '#page=21', 'How to extend the grind range if the outside dial reaches its limit.'],
    ['Breville US, Bambino Plus BES500', us('bes500'), 'Compact brewer with automatic milk. Price checked December 15, 2026.'],
    ['Breville US, Barista Express Impress BES876', us('bes876'), 'Assisted tamp and dose indicator. Price checked December 15, 2026.'],
    ['Breville US, Barista Pro BES878', us('bes878'), 'ThermoJet and grind controls on a faster all-in-one.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Barista Express BES870XL', priceClass: '$549.95', quickDecision: 'Keep the grinder and pressure gauge together on one machine.', dimensions: 'One base plus a place to tamp', heating: 'PID thermocoil', coffeeSetup: '16 external positions and a removable tamper', milkWorkflow: 'Steam by hand after the pour', bestFor: 'Sticking with a favorite espresso blend' },
    { name: 'Bambino BES450 and Smart Grinder Pro', href: path(bambino), priceClass: '$409.90 for both', quickDecision: 'Spend less and keep the grinder through your next machine change.', dimensions: 'Two plugs, grinder can sit elsewhere', heating: 'ThermoJet', coffeeSetup: 'Separate BCG820 and 54 mm basket', milkWorkflow: 'Manual wand', bestFor: 'A lower starting price and separate upgrades' },
    { name: 'Bambino Plus and Smart Grinder Pro', href: path(plus), priceClass: '$559.90 for both', quickDecision: 'Choose automatic milk for $9.95 more than the Express at this check.', dimensions: 'Leave a clear spot beside the brewer for grinding', heating: 'ThermoJet', coffeeSetup: 'Separate BCG820 and hand tamp', milkWorkflow: 'Automatic or manual', bestFor: 'A latte drinker who would rather skip steaming practice' },
    { name: 'Barista Express Impress BES876', href: path(ei), priceClass: '$649.95', quickDecision: 'Stay with one appliance and pull a lever to tamp.', dimensions: 'Leave space on the left for your hand', heating: 'Thermocoil', coffeeSetup: '25 grind settings and assisted tamping', milkWorkflow: 'Manual wand', bestFor: 'An uneven hand tamp' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Barista Express BES870XL Review – How Long Will You Keep the Built-In Grinder?',
    description: 'The Barista Express makes a convincing first espresso setup until you price a Bambino and grinder. Here’s how to decide whether its 16 settings will suit you.',
    verdictLabel: 'A good fit for one favorite blend',
    verdict: 'I’d buy the Barista Express if you want to learn espresso on one machine and expect to keep using its grinder. If you’re already comparing standalone grinders, start with a Bambino. On December 15, 2026, Breville US sold the Bambino and Smart Grinder Pro separately for a combined $140.05 less than the Express.',
    assessment: 'The Express gives you a pressure gauge, control over the brewing temperature and a short trip from burrs to basket. Its 16 grind settings can make very good espresso. The awkward moment comes when the taste you want sits between two clicks.',
    author: { ...review.author, note: 'I looked at what two reviewers got from the stock grinder and what owners did when they outgrew it. Then I priced the alternatives with a grinder included in each total.' },
    price: price(review, 'US Barista Express BES870XL', 'Compare the complete setup with a Bambino and a separate espresso grinder'),
    links: [{ label: 'Check the Barista Express at Breville', href: sources[0].href, primary: true, note: 'BES870 family with the removable hand tamper' }],
    facts: facts([
      ['Grinder', 'Conical burrs with 16 outside settings and adjustable upper burr'],
      ['Dose', 'Timed grind or hold the handle in for manual control'],
      ['Handle', '54 mm stainless steel with single-wall and dual-wall baskets'],
      ['Brewing', 'PID thermocoil with 200°F default and adjustable temperature'],
      ['Controls', 'Pressure gauge and two programmable cup buttons'],
      ['Steam', 'Manual wand with 360° swivel'],
      ['Water', 'Removable 67 fl oz tank and dedicated hot-water outlet'],
    ]),
    quickAnswers: questions([
      ['Is the BES870XL a good first machine?', 'Yes, if you want to learn what changing the grind, hand tamp and steam tip does to the drink.'],
      ['How do I recognize the original Express?', 'Look for the round pressure gauge and a removable tamper tucked beside the grinder. The Express Impress has a large lever on its left side.'],
      ['Will I need a separate grinder?', 'You can start with the one inside. I’d consider a separate setup from day one if you switch coffees often.'],
      ['Can I still use the brewer after upgrading the grinder?', 'Yes. Fill the handle elsewhere, tamp and lock it straight into the group. The unused hopper will still take up space.'],
      ['Can I start with ground coffee?', 'The dual-wall baskets add resistance to help with preground coffee. Switch to a single-wall basket as you learn the grinder.'],
      ['Does it make lattes automatically?', 'After brewing you steam the milk in a jug, clean the wand and pour the drink yourself.'],
    ]),
    bestFor: ['A household buying the same roast regularly', 'Learning to judge espresso by taste and flow', 'A kitchen with one convenient outlet'],
    avoidIf: ['A standalone grinder is already on your shopping list', 'You want an automatic milk setting', 'You often change from espresso to filter coffee'],
    pros: ['The handle fits straight under the grinder', 'The pressure needle makes changes in resistance visible', 'Manual dosing lets you rescue a slightly short basket'],
    cons: ['Grind changes can be bigger than you want', 'You must switch from espresso to steam', 'A grinder upgrade leaves part of the machine idle'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['Reviewers made good espresso with the stock burrs and differed on how easy it was to get there.', 'Learn the first bag before buying more equipment.', [7, 8, 16],
        ['A successful pour', 'GearLab got 30 g of espresso in 29 seconds from a 19 g dose.', 'Keep a shorter recipe if you like its sweetness.'],
        ['A difficult bag', 'Coffeeness found clumps and little room between useful settings.', 'Settle the grounds evenly before judging the next click.']],
      milk: ['The steam wand has room to swing and takes time to build pressure.', 'Get the jug ready while the machine switches modes.', [2, 7, 8],
        ['Ready light', 'The light flashes while the thermocoil heats for steam.', 'Let condensation run into the tray.'],
        ['Pause', 'The dial gives you eight seconds to position the tip.', 'Bring the jug into place before restarting steam.']],
      workflow: ['The grinder cradle doubles as a start and stop switch.', 'Use the timer for the bulk of the dose and a short press for the last little bit.', [2, 14, 15],
        ['Timed dose', 'Push and release the handle to start.', 'A second push cuts a long grind short.'],
        ['Manual dose', 'Holding the switch runs the burrs until you release it.', 'Weigh the basket after a top-up.']],
      build: ['One appliance saves a plug but ties the grinder to this brewer.', 'Check both halves before buying used.', [3, 5, 11, 13],
        ['Grinder', 'An owner could run one grind but struggled to trigger a second.', 'Ask for two consecutive starts.'],
        ['Handle', 'The wand and handle project outside the case.', 'Leave enough space to take the jug away.']],
      features: ['The upper burr can move the range available on the side dial.', 'Use it when you run out of adjustment in one direction.', [1, 2, 17],
        ['Outside dial', 'Lower numbers mean finer coffee.', 'Try a single step to slow a fast pour.'],
        ['Inside setting', 'Breville recommends changing one position at a time.', 'Keep a record of the original setting.']],
      value: ['A separate grinder and compact brewer can cost less even bought together.', 'Compare finished setups before paying for integration.', [1, 6, 9, 18],
        ['Manual milk', 'Bambino and Smart Grinder Pro totaled $409.90 on December 15, 2026.', 'Use the savings for a different grinder if you prefer.'],
        ['Automatic milk', 'The Plus and the same grinder totaled $559.90.', 'Consider it if steaming is the job you want to avoid.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>GearLab’s numbers describe one recipe. Coffeeness used its own coffee and technique. I used the current US book for the controls, older owners’ accounts to identify what to check and Breville US selling prices for the arithmetic. Totals exclude shipping and tax.</p>',
      sections: sections({
        orientation: ['The first purchase', 'The grinder is the part I’d shop for first', `
          <p>Picture opening a bag of your usual espresso blend. You push the handle into the cradle, grind, tamp and make a double. Tomorrow you’ll probably leave both dials exactly where they are. This is how the ${cite(1, 'Barista Express')} earns its place on a small stretch of counter.</p>
          <p>Now picture opening two bags. One is a light roast for an afternoon espresso, the other a darker blend for morning cappuccinos. How often do you want to empty a hopper, clear out old grounds and find the right combination of grind size and grind time again?</p>
          <p>That’s why I’d price a separate setup before buying the BES870XL. You can replace either piece later. And at the US prices I checked, you can afford a more expensive grinder than you might think.</p>`],
        grinder: ['The two dials', 'What if one click is too fast and the next is too slow?', `
          <p>The dial on the side sets how fine the coffee is. The knob on the front sets how much you get. The ${cite(2, 'current US manual')} suggests 5 on the side and three o’clock on the front for a first attempt. Pick the single-wall double basket for fresh beans, choose Double and weigh the coffee that lands in it.</p>
          <p>Suppose you have 18 g and the coffee races through. Turn the side dial one number lower. Check the weight again. Changing the grind can change how much coffee the timer delivers, so bring it back to 18 g before judging the new setting.</p>
          <p>If the finer setting barely drips, I’d try a little less coffee at that setting. Start with 17.5 g. Tamp level and check the height with the Razor. You’re giving the water a slightly thinner bed to work through. Keep an eye on the ${cite(16, '16–19 g guide')} for this basket and let taste decide.</p>
          <p>Save the ${cite(17, 'upper burr adjustment')} for a different problem. It can shift the available range if even the finest setting leaves you with a gusher. It won’t give you a half-click on the outside dial.</p>`],
        espresso: ['Two tests', 'How did the stock grinder do in the cup?', `
          <p>${cite(7, 'Lesley Robinson’s team at GearLab')} got a sweet, rich espresso from 19 g of grounds. In 29 seconds the cup held 30 g. Anyone aiming rigidly for twice the dry weight would have kept brewing for another 8 g. I’d taste the shorter drink first.</p>
          <p>${cite(8, 'Arne Preuss at Coffeeness')} also got coffee he liked. Getting there was harder. He saw clumps and uneven flow and found little room to maneuver between dose and grind size. I’d take that as a reason to get familiar with the manual grind switch before shopping for new burrs.</p>
          <p>Pressure helps tell the story. A low needle and pale, fast pour suggest too little resistance. A high needle and a few reluctant drops suggest too much. The gauge can’t tell you whether the cause was an extra gram, a change of grind or a crooked tamp. Compare two baskets of the same weight first.</p>`],
        milk: ['The steam dial', 'You get eight seconds to move the jug into place', `
          <p>Point the tip into the tray and turn the dial to Steam. The flashing light means the thermocoil is still heating. ${cite(8, 'Preuss found the pressure slow to build')}. You can use that time to get the cold milk ready.</p>
          <p>Once the light steadies, turn back to Standby. You have ${cite(2, 'eight seconds')} to put the tip into the milk and restart steam. That pause keeps the first splash off the counter. If the wait for steam bothers you, ${cite(10, 'Seattle Coffee Gear explains the changes')} on the quicker ${cite(20, 'Barista Pro')}. Angle the jug until the surface rolls, draw in a little air and then sink the tip enough to keep the milk moving quietly.</p>
          <p>Breville suggests a finish around 140–149°F. Wipe and purge the wand. When you return to brewing, the machine releases hot water into the tray to bring the temperature down. You’ll hear it and see the tray fill faster on latte days.</p>`],
        workflow: ['A cleaner basket', 'Let go of the handle to stop grinding', `
          <p>A quick push and release starts the regular dose. Another push ends it early. Hold the handle against the switch instead and the grinder runs only as long as you keep pressing. That’s the trick I’d use for the last fraction of a gram.</p>
          <p>With the current dosing funnel twisted on, settle the mound with a few gentle taps and press the tamper level. Take the funnel off before you trim or lock in the handle. ${cite(15, 'Tom’s Coffee Corner')} shows the short move between grinder and group. Check the accessories in the actual box if you’re buying an older unit.</p>
          <p>Once you like a shot, write down the side setting, basket weight and drink weight. Those three numbers give you a way back after a weekend guest turns the wrong dial.</p>`],
        design: ['Kitchen fit', 'Can the handle clear the counter edge?', `
          <p>The tamper parks under the left side of the machine. Pull it free and you still need somewhere firm to support the basket with the handle hanging clear. Leave space on the right for the steam wand to swing out and the jug to tip away.</p>
          <p>Check the height with the hopper lid lifted and the path out for the rear tank. If your only free space is a narrow gap at the end of the counter, a <a href="${internalHref(path(bambino))}">Bambino</a> can sit there while its grinder lives across the kitchen.</p>`],
        value: ['Buying the pair', 'How much could you spend on a separate grinder?', `
          <p>At Breville US on December 15, 2026, the ${cite(1, 'Express cost $549.95')}. The ${cite(6, 'Bambino cost $249.95')}. That leaves <strong>$300 for a grinder</strong> before the two setups cost the same.</p>
          <p>The ${cite(9, 'Smart Grinder Pro')} was $159.95, bringing the pair to $409.90. The savings come with two cords and a trip between appliances. The Express also puts a gauge and adjustable brew temperature on your counter, useful while you learn.</p>
          <p>For someone buying mainly for lattes, I’d run the numbers a second way. The ${cite(18, '$399.95 Bambino Plus')} and the same grinder came to $559.90. Another $9.95 over the Express buys automatic milk. If the tamp is the hard part, the ${cite(19, 'Express Impress')} added $100 at that check.</p>`],
        compare: ['Complete setups', 'Compare the cost with a grinder in every row', comparisonTablesHtml('Barista Express BES870XL', models, 'Breville US selling prices on December 15, 2026. Each Bambino total includes a separately purchased Smart Grinder Pro. The Bambino links cover the brewers.')],
        owners: ['After the first year', 'When did owners start shopping for another grinder?', `
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Three different reasons to keep or change the Express</h3><ul>
          <li>SumOfKyle spent a year learning the built-in grinder before ordering a Niche Zero and planned to keep the brewer.</li>
          <li>Another owner moved a seven-year-old Express to work and bought the same machine for home.</li>
          <li>knitlikedefarge found that a working first grind was often followed by a switch that wouldn’t start the second.</li></ul></aside>
          <p>The ${cite(12, 'grinder upgrade')} and ${cite(13, 'second purchase')} both make sense. One owner wanted to learn on different burrs, another wanted the same routine in two places. The ${cite(11, 'intermittent switch')} is a good reason to ask for two grinds in a demonstration. These accounts tell us very little about the odds of a fault.</p>`],
        ownership: ['Buying used', 'Bring a scale and ask to make the second coffee', `
          <p>Watch the first grind run on the timer. For the next one, use the hold-to-grind switch. Try ${cite(14, 'arunbarnard’s habit')} of weighing the empty handle and then the filled one. Listen for the grinder to start each time. Check that the group seals through a double and that steam builds once the light settles.</p>
          <p>Ask the seller to show you the baskets, tamper, Razor and cleaning disc. A flashing Clean / Descale light calls for the cleaning cycle. A steady light calls for descaling. Check the ${cite(3, 'US support page')}, ${cite(5, 'replacement parts')} and ${cite(4, 'purchase coverage')} before putting a price on missing kit.</p>`],
        related: ['Other reviews', 'What would you change about the Express?', recommendationCardsHtml([
          card(bambino, 'Bambino BES450', 'Choose your grinder', 'Compare the small manual brewer with room in the budget for a separate grinder.'),
          card(plus, 'Bambino Plus', 'Automate milk', 'See whether automatic steam matters more to you than a pressure gauge.'),
          card(ei, 'Barista Express Impress', 'Tamp with a lever', 'Keep the grinder in the machine and check basket height as you tamp.'),
          card(pro, 'Barista Pro', 'Watch the timer', 'Compare faster heating and a display that times the shot.'),
        ])],
        faq: ['Buttons and settings', 'Breville Barista Express BES870XL questions', faqHtml(questions([
          ['Can I change the brewing temperature?', 'Yes. From the 200°F default you can go up or down by 2°F or 4°F. Make one change at a time.'],
          ['How do I control the initial soak?', 'Hold a cup button to wet the coffee at low pressure. Release to brew at full pressure, then press again to stop.'],
          ['How do I save a shorter double?', 'Press Program once, then the two-cup button. Press that button again when you reach the volume you want to save.'],
          ['What is the smaller basket for?', 'Breville suggests roughly 8–11 g for a single. Choose Single on the grinder when you fit it.'],
          ['Can I make an Americano?', 'Yes. Brew into a larger cup and use the separate hot-water outlet to dilute to taste.'],
          ['Does the Express show shot time?', 'Use an external timer. The Barista Pro has an on-screen shot timer.'],
        ]))],
      }),
      sources,
      finalTitle: 'Would you leave the hopper full?',
      finalVerdict: ['If you’d happily work through the same bag with the same grinder, the Express is a satisfying way to learn. There’s a dial for the grind, a separate control for the dose and a gauge to show what changed.', 'If you can already see a new grinder sitting beside it, I’d start with the Bambino and spend the $300 difference on one you’ll want to keep. For faster heating in a single appliance, look at the Barista Pro.'],
    },
    video: { ...review.video, note: 'Tom’s Coffee Corner demonstrates the 2023 Barista Express routine. Use the current US manual for the dosing funnel and accessories in today’s package.' },
  };
}

function touchImpress(review: Review): Review {
  const disclosure = 'Coffeedant hasn’t tested the BES881. I traced what the US J26 instructions say about the first few doses, then compared two hands-on accounts from different generations of the Sage Barista Touch Impress.';
  const manual = 'https://assets.breville.com/BES881/BES881_USCM_IB_J26_LR.pdf';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Barista Touch Impress BES881', us('bes881'), 'Current cold extraction listing, 30 grind settings, Auto MilQ and December 15, 2026 selling price.'],
    ['Breville, US Barista Touch Impress instructions', manual, 'J26 edition. Pages 14–17 cover Intelligent Brew Setup, tamping prompts and brew controls.'],
    ['Breville, grind changes and saved drinks', manual + '#page=20', 'Page 20 explains the two to three extractions for calibration and how to save a new drink.'],
    ['Tom’s Coffee Corner, Sage Barista Touch Impress review', 'https://tomscoffeecorner.com/breville-barista-touch-impress-review/', 'A light roast at 95°C and different results using the wand in manual and automatic modes.'],
    ['Tom’s Coffee Corner, Barista Touch Impress video', 'https://www.youtube.com/watch?v=PmtRTSKQRY4', 'September 12, 2023. The earlier screen and the handle transfer. Same reviewer as the written test.'],
    ['Breville US, BES881 product support', 'https://www.breville.com/en-us/producthub/bes881', 'For questions about menus and model versions.'],
    ['Breville US, warranty information', 'https://www.breville.com/en-us/support/warranty', 'Proof of purchase and terms to check before ordering.'],
    ['Touch Impress owners on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1pg6knf/first_week_of_using_touch_impress/', 'jeffsmokes0515 on looking for cold drinks on a recently purchased unit.'],
    ['stegates on r/espresso', 'https://www.reddit.com/r/espresso/comments/1met6bt/start_up_error_05_problem_with_milk_sensor/', 'A startup error on a BES881. The owner suspected the milk sensor. No confirmed diagnosis.'],
    ['Breville US, Oracle Jet BES985', us('bes985'), 'Automatic 58 mm basket preparation and US price on December 15, 2026.'],
    ['Katie Sims at Ideal Home', 'https://www.idealhome.co.uk/all-rooms/coffee/sage-barista-touch-impress-with-cold-extraction-review', 'June 21, 2025. Two weeks with the UK Sage cold extraction edition, including feedback after the third latte.'],
    ['Breville, automatic milk and queueing', manual + '#page=18', 'US J26, pages 17–18. Supplied jug, temperature sensor, two orders for milk drinks and manual mode.'],
    ['eggzlot on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1vtmd2e/breville_barista_touch_impress_guidance_and/', 'An owner comparing grind settings for hot espresso and cold drinks.'],
    ['Breville US, Barista Touch BES880', us('bes880'), 'Hand tamp, automatic milk and US price on December 15, 2026.'],
    ['Breville US, Barista Express Impress BES876', us('bes876'), 'Lever and dose lights with manual steam. US price checked December 15, 2026.'],
    ['Breville US, Barista Pro BES878', us('bes878'), 'The fast-heating alternative with a shot timer.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Barista Touch Impress BES881', priceClass: '$999.95', quickDecision: 'Share a dialed-in coffee and give each person a milk recipe.', dimensions: 'Keep the left side clear for the lever', heating: 'ThermoJet', coffeeSetup: '54 mm lever tamp with dose and pour advice', milkWorkflow: 'Four milk choices and a tray sensor', bestFor: 'Two beginners using one hopper' },
    { name: 'Barista Touch BES880', href: path(touch), priceClass: '$799.95', quickDecision: 'Save $200 if you can tell when the basket is ready.', dimensions: 'Leave a firm place to tamp', heating: 'ThermoJet', coffeeSetup: 'Hand tamp and saved recipes', milkWorkflow: 'Automatic', bestFor: 'A practiced hand at the grinder' },
    { name: 'Express Impress BES876', href: path(ei), priceClass: '$649.95', quickDecision: 'Keep the dose signal if you can already steam.', dimensions: 'Same need for lever room', heating: 'Thermocoil', coffeeSetup: 'Lever tamp and indicator lights', milkWorkflow: 'Manual', bestFor: 'Learning with buttons and a gauge' },
    { name: 'Oracle Jet BES985', href: path(jet), priceClass: '$1,999.95', quickDecision: 'Spend more to let the grinder press the coffee too.', dimensions: 'Allow for a 58 mm handle and full jug', heating: 'ThermoJet with heated group', coffeeSetup: 'Automatic tamp, grinder advice', milkWorkflow: 'Auto MilQ and queued drinks', bestFor: 'Someone who prefers to skip the lever' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Barista Touch Impress BES881 Review – Give a New Bag Three Shots',
    description: 'The Barista Touch Impress learns from each tamp. See why a grind change takes a few shots to settle and what the screen can teach you about a new bag.',
    verdictLabel: 'Worth the guidance for a first espresso machine',
    verdict: 'The Barista Touch Impress is the Breville I’d choose for two beginners who’ll share a bag of coffee. On the first shot the screen tells you whether you put enough coffee in. On the next couple of shots the machine can adjust the dose while you learn which way to turn the grinder. Once the espresso tastes good you can each save your own latte.',
    assessment: 'If you already know how to fill a basket and fix a fast pour, the regular Barista Touch gives you a touchscreen and automatic milk for $200 less at the December 15, 2026 US price.',
    author: { ...review.author, note: 'I followed a grind change through the next three baskets to see which decisions the machine makes. The most useful instruction turned up on page 20 of the US manual.' },
    price: price(review, 'US Barista Touch Impress BES881', 'Confirm the cold extraction menu if you intend to use it'),
    links: [{ label: 'Check the Touch Impress at Breville', href: sources[0].href, primary: true, note: 'Current US edition with cold extraction' }],
    facts: facts([
      ['Grinder', '30 settings with feedback on pour speed'],
      ['Tamp', '22 lb assisted lever with a 7° finishing turn'],
      ['Baskets', '54 mm single-wall and dual-wall, single and double sizes'],
      ['Heating', 'ThermoJet with a three-second heater specification'],
      ['Automatic milk', 'Dairy, oat, soy and almond with eight foam settings'],
      ['Recipes', 'Up to six personal drinks on the current US listing'],
      ['Cold extraction', 'Cold Espresso and Cold Brew on equipped machines'],
    ]),
    quickAnswers: questions([
      ['Is the first shot a fair test?', 'It’s a useful starting point. Breville allows two or three extractions to settle after a grind change.'],
      ['What does it change on its own?', 'After measuring the tamped coffee, the machine can change how long it grinds next time. You choose the grind size.'],
      ['Can I make a drink with one tap?', 'You still press the lever, move the handle into the group and empty the basket. The screen walks you through it.'],
      ['Does the BES881 have cold brew?', 'The latest US page includes it. Ask to see Cold Brew and Cold Espresso in the drink menu if the seller has older stock.'],
      ['Can it do the milk after the coffee automatically?', 'Yes. The J26 manual covers queueing the second step on milk drinks. You can also start with milk.'],
      ['Who should buy the regular Touch?', 'Someone who can already distribute and press the grounds evenly and mainly wants milk help.'],
    ]),
    bestFor: ['A first espresso setup shared by two people', 'A family switching between dairy and plant milks', 'Someone who wants to know why a shot ran quickly'],
    avoidIf: ['You change coffee for every cup', 'A separate tamper already feels natural', 'You want to leave the basket and used grounds inside the machine'],
    pros: ['The screen tells you when to add or remove coffee', 'You can correct the grind with the next drink in mind', 'A saved drink keeps your preferred milk settings close'],
    cons: ['Changing beans can cost a few trial shots', 'Automatic foam drew mixed results from reviewers', 'Older machines may have a shorter drink menu'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The screen can connect a fast pour with a practical grind change.', 'Repeat the same drink while the dosing timer catches up.', [2, 3, 4, 11],
        ['First drops', 'Breville looks for flow around 8–12 seconds.', 'Check the tamp reading before blaming the grind.'],
        ['Light coffee', 'Tom got a fruitier result on a warmer setting with a preheated handle.', 'Try warming the basket before changing two settings.']],
      milk: ['The automatic programs are useful for sharing, while fine latte art may take manual work.', 'Test the milk you actually buy.', [1, 4, 11, 12],
        ['Position', 'The temperature sensor sits in the drip tray.', 'Keep the supplied jug flat against it.'],
        ['Texture', 'The two reviewers disagreed on how evenly the foam mixed in.', 'Try a lower setting, then take over the wand if necessary.']],
      workflow: ['Guidance continues through several baskets instead of ending at setup.', 'Each person can see what the last correction did.', [2, 3, 11],
        ['New beans', 'Intelligent Brew Setup is available again in Drink Settings.', 'Run it after a change of bag.'],
        ['Established recipe', 'A personal drink goes to the front of the carousel.', 'Save it once you like the flavor.']],
      build: ['Lever travel and the milk sensor determine where two everyday tasks happen.', 'Check the space beside the machine and the condition of the tray.', [2, 5, 9, 12],
        ['Cradle', 'The handle stays under the tamper through the dose check.', 'Leave space for a full lever stroke.'],
        ['Tray', 'The milk jug needs a flat contact point.', 'Look at the sensor and test automatic steam on a used unit.']],
      features: ['The same screen helps with hot espresso, milk and, on current machines, cold extraction.', 'Check the menu on the particular machine for sale.', [1, 2, 8, 11, 13],
        ['Cold drinks', 'One owner expected cold extraction and couldn’t find it.', 'Look for both cold recipes before the return period ends.'],
        ['Brew controls', 'A long press opens manual extraction.', 'Stop a trial shot when your cup reaches the desired weight.']],
      value: ['The useful premium depends on how often you need help with the basket.', 'Price the plain Touch and the Express Impress alongside this one.', [1, 10, 14, 15],
        ['Hand tamp', 'The BES880 cost $200 less on December 15, 2026.', 'It covers automatic milk for a confident home barista.'],
        ['Hand steam', 'The BES876 saved $350 at the same check.', 'Choose it if the jug is already your favorite part.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>Tom’s Coffee Corner supplied an earlier review and video. Katie Sims used the UK edition with cold extraction. Their milk results differ. I used the current Breville US listing for the available programs and the manual for the steps that affect dose. Software on individual older machines remains uncertain.</p>',
      sections: sections({
        orientation: ['First impressions', 'The advice that came after the third latte', `
          <p>On her second outing with the Sage Barista Touch Impress, ${cite(11, 'Katie Sims at Ideal Home')} made three lattes for visitors. After the third the screen suggested grinding finer. On another day, after a cappuccino, it suggested going the other way.</p>
          <p>That little exchange is a better reason to buy the BES881 than the rows of drink pictures. Your coffee is changing as the bag ages. The person who made yesterday’s flat white might be out of the house today. A short explanation on the screen can save a lot of guesswork.</p>
          <p>There’s one catch about buying the version Sims used. Her UK machine had Cold Extraction. The ${cite(1, 'current US Touch Impress')} advertises it too. If iced coffee is half the reason you’re shopping, ask to see the two cold recipes on the actual machine. An early review of the BES881 can show a different menu.</p>`],
        setup: ['Fresh beans', 'Give one change time to work', `
          <p>Start with the single-wall double basket and one coffee you know. Find <strong>Intelligent Brew Setup</strong> under Drink Settings. The ${cite(2, 'US guide')} recommends going back to it when you switch beans or keep seeing warnings about pour speed.</p>
          <ol>
            <li><strong>First shot.</strong> Grind and pull the lever smoothly all the way down. Let it return. Follow the tamp prompts and check the center mark. If the shot runs fast and tastes thin with the dose right, move one step finer.</li>
            <li><strong>Second shot.</strong> Keep the new grind setting. This next tamp tells the machine how to change its automatic grind time. Correct the amount in this basket if prompted.</li>
            <li><strong>Third shot.</strong> Now the grinder can use the revised time. Make the same size drink and taste the espresso before adding milk. Decide whether you need another change.</li>
          </ol>
          <p>That’s my way of using the ${cite(3, 'two or three extractions Breville allows for calibration')}. You might be happy with shot one. I’d resist the urge to chase every little difference with another twist of the dial.</p>`],
        espresso: ['On the screen', 'A low basket and a fast pour need different fixes', `
          <p>A low reading after tamping means there’s room for more coffee. Tap the handle image for <strong>A Bit More</strong> and press the lever again. If the reading is high, take the handle out and trim the excess with the Razor. Let the machine shorten its next grind.</p>
          <p>With the dose right, watch for the first drops. The ${cite(3, 'US extraction guide')} suggests 8–12 seconds. A pale stream well before that points toward a finer grind. A few drops after a long struggle point toward a coarser one. Taste before moving the dial, especially if the shot looks quick but tastes sweet.</p>
          <p>A sharp first sip can also come from a cold handle. ${cite(4, 'Tom’s Coffee Corner')} recommends running a blank shot or two to warm it. Tom liked the fruit in one light roast at 95°C, or 203°F. I’d try the warm handle alone first. Breville’s three-second figure is for the heater.</p>`],
        milk: ['Auto MilQ', 'Would I trust it with a flat white?', `
          <p>Sims liked how smoothly her milk poured. In the earlier ${cite(4, 'Tom’s Coffee Corner test')}, foam tended to sit above the hot milk, even after trying whole, skim, soy and oat. Tom got much better texture with the same wand in manual mode. The two tests used different machines and milk, so there’s no single setting that explains the gap.</p>
          <p>I’d start with cold whole milk or a barista version of your usual plant milk. Use the supplied metal jug, submerge the ring near the tip, lower the wand and rest the base flat on the ${cite(12, 'sensor in the drip tray')}. Select the milk you actually poured. For a flat white, start near the low end of the eight texture settings.</p>
          <p>Swirl the finished jug. If a stiff cap stays on top, try one step less foam before switching to manual. In manual mode you control the finish yourself, including when to stop heating.</p>`],
        workflow: ['A shared kitchen', 'Save two drinks once the espresso tastes right', `
          <p>Start with the same espresso for both drinks. Give the first person a cooler oat flat white, the second a hotter dairy cappuccino. Tap the disk icon, name each drink and save it. The ${cite(3, 'newest drink goes to the front')} of the carousel.</p>
          <p>The ${cite(12, 'J26 instructions')} let you queue the milk while the espresso brews or have the milk go first. Everything needs to be in place before the second job starts. You still have to take the pressed coffee across to the group, set out the jug and pour the finished milk.</p>
          <p>A saved cappuccino is easy to find. Changing from your regular beans to decaf for that one cappuccino still means changing what’s in the hopper and checking how it pours. I’d buy this for a home with more milk preferences than coffee bags.</p>`],
        build: ['Physical controls', 'Try the lever with the cupboard door closed', `
          <p>${cite(5, 'The earlier video')} shows where your hand travels down the left flank while the handle sits under the grinder. Allow room for your elbow and for the lever to return to the top. On the right, make sure you can lift the wand and take the jug away without tipping it against a wall.</p>
          <p>With a used machine, check the tray sits level, the sensor is clean and the milk temperature rises on the display. I’d also try the lever with an actual basket of coffee. An illuminated menu won’t tell you how well the dose check works.</p>`],
        features: ['Cold extraction', 'Look for Cold Espresso as well as Cold Brew', `
          <p>The latest US page gives two different time estimates. ${cite(1, 'Cold Espresso takes under two minutes and Cold Brew under three')}. Sims’s cold espresso took about a minute on the UK edition. She added milk and ice for her latte.</p>
          <p>I’d start with Cold Espresso for a short iced latte. Taste it before the ice melts and keep a note of that grind setting. If you want to try Cold Brew too, change the drink first and see how it tastes before touching the grinder.</p>
          <p>If neither option appears, check with ${cite(6, 'Breville support')} using the full model and serial number. I wouldn’t buy an older Touch Impress on a promise that an update will add those drinks.</p>`],
        value: ['What the lever costs', 'How much help do you want after the first week?', `
          <p>Breville US listed the ${cite(1, 'Touch Impress at $999.95')} on December 15, 2026. The ${cite(14, 'Barista Touch')} cost $799.95. Both can take care of the milk. The extra $200 makes sense to me if the screen will regularly help someone in your kitchen correct a dose or recognize a fast shot.</p>
          <p>For a confident milk steamer the ${cite(15, '$649.95 Express Impress')} retains the lever. The ${cite(16, 'Barista Pro')} gives you a timer if you’d also like to tamp by hand. At the other extreme, the ${cite(10, '$1,999.95 Oracle Jet')} takes the pressing job away completely. If the only thing you want is for the milk to start when the coffee ends, check the queue on this Touch Impress first.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">What three owners checked after delivery</h3><ul>
          <li>jeffsmokes0515 liked learning the controls but couldn’t find the cold drinks advertised at purchase.</li>
          <li>eggzlot had cold recipes and struggled to take a successful hot espresso setting over to them.</li>
          <li>stegates reported a startup error and suspected the milk sensor. The cause was unconfirmed.</li></ul></aside>
          <p>The ${cite(8, 'missing menu')} and ${cite(13, 'cold coffee experiments')} make a case for trying both modes early. For a ${cite(9, 'startup error')}, keep the receipt and contact the seller or Breville while the return window is open.</p>`],
        comparisons: ['Nearby models', 'Where could you take over and save?', comparisonTablesHtml('Barista Touch Impress BES881', models, 'US prices shown by Breville on December 15, 2026. Check cold extraction and queueing on the unit offered if either feature is essential.')],
        ownership: ['Maintenance', 'Clean the surface that measures the dose', `
          <p>Brush loose grounds off the tamp face and out of the chute and cradle as shown in the ${cite(2, 'BES881 manual')}. Wipe the wand after the jug comes away, lower it for the purge and keep the tray sensor clean.</p>
          <p>Open Maintenance for the grinder, steam wand, group cleaning and descaling prompts. Allow ten minutes for a group clean. If you’re buying secondhand, look for the original jug and Razor tool. Ask for the invoice and check ${cite(7, 'US warranty eligibility')} before paying extra for a recent purchase.</p>`],
        recommendations: ['Other reviews', 'Which parts do you like doing yourself?', recommendationCardsHtml([
          card(touch, 'Barista Touch', 'Hand tamp', 'Keep recipes and automatic milk if the basket is already easy.'),
          card(ei, 'Express Impress', 'Manual milk', 'Press the lever and use the lights to judge the dose.'),
          card(pro, 'Barista Pro', 'Manual coffee and milk', 'Follow a shot timer and take control of the jug.'),
          card(jet, 'Oracle Jet', 'Automatic tamp', 'Skip the lever and lift a prepared 58 mm handle from the grinder.'),
        ])],
        faq: ['Adjustments', 'Barista Touch Impress BES881 questions', faqHtml(questions([
          ['How do I stop a preset espresso early?', 'Touch the coffee image during the pour. The machine will stop immediately.'],
          ['Can I start in manual brew mode?', 'Hold the coffee image for about two seconds. Tap once to begin and again to end extraction.'],
          ['Can I turn off Intelligent Dose?', 'Yes. It has its own switch in Drink Settings. Turning it off also affects guided calibration.'],
          ['How do I rename a saved coffee?', 'Select the saved drink, hold the coffee image for three seconds and choose Edit. Names can use up to 15 characters.'],
          ['How hot can I set the milk?', 'The current US specification lists 104–167°F. Start lower if the drink tastes cooked.'],
          ['What should I do after a week away?', 'To clear old coffee, hold the grind button for two seconds, run a short purge of about five seconds into the handle and tap Stop. Discard those grounds.'],
        ]))],
      }),
      sources,
      finalTitle: 'Who opens the next bag?',
      finalVerdict: ['I’d pay for the Touch Impress if either person in the house needs to be able to open a new bag and get breakfast back on track. It shows where to intervene and remembers the correction to the dose.', 'If the same experienced person always sets the grinder, the regular Touch is the stronger buy. If you also enjoy steaming, the Barista Pro’s timer may be all the information you need.'],
    },
    video: { ...review.video, note: 'Tom’s Coffee Corner shows an earlier Touch Impress in 2023. Check the current US instructions and the actual menu for cold recipes and queueing.' },
  };
}

function oracleTouch(review: Review): Review {
  const disclosure = 'Coffeedant hasn’t used the Oracle Touch. I read the US instructions alongside Joe Ray’s early WIRED review, Shen Chen’s six-month ownership report and Arne Preuss’s notes on automatic milk. I checked US availability separately from Breville’s discontinued model notice.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Oracle Touch BES990', us('bes990'), 'Marked discontinued on December 15, 2026. The page documents the heated group, 45 grind positions, automatic preparation and eight personal drinks.'],
    ['Breville, US Oracle Touch instructions', 'https://assets.breville.com/BES990/BES990_USCM_IB_V26_LR.pdf', 'V26 edition, pages 13–19. Physical grind dial, coffee duration, saving drinks, tamp height and milk controls.'],
    ['Breville US, Oracle Touch support', 'https://www.breville.com/en-us/producthub/bes990', 'Use the full model label and serial number when asking about service.'],
    ['Breville US, parts for BES990', 'https://www.breville.com/en-us/shop/espresso/parts/bes990', 'Check for the particular replacement accessory you need.'],
    ['Arne Preuss at Coffeeness', 'https://www.coffeeness.de/en/breville-oracle-touch-review/', 'Automatic milk texture at levels three and nine and a demonstration of overlapping steam and espresso.'],
    ['Shen Chen at Just One Cookbook', 'https://www.justonecookbook.com/breville-oracle-touch-review-after-6-months/', 'Updated July 8, 2024. Six months with a purchased machine, including morning doubles, the tamping fan and a switch to a separate grinder.'],
    ['Breville US, Oracle Dual Boiler BES995', us('bes995'), 'Current touchscreen dual boiler with electronic grind adjustment. Price checked December 15, 2026.'],
    ['Joe Ray at WIRED', 'https://www.wired.com/2017/07/review-breville-oracle-touch/', 'July 28, 2017. A successful early shot, recalibration and a tour of the rolling foot and front panel.'],
    ['Breville US, Dual Boiler BES920', us('bes920'), 'An alternative with manual basket preparation and steam. US price checked December 15, 2026.'],
    ['Breville US, Oracle Jet BES985', us('bes985'), 'Rapid heating, sequential drinks and December 15, 2026 price.'],
    ['Cat Ellis at TechRadar', 'https://www.techradar.com/home/coffee-machines/breville-oracle-touch-vs-breville-barista-touch-how-to-choose-the-right-bean-to-cup-coffee-maker-for-you', 'February 5, 2025. Identifying the differences between the Barista Touch and the Oracle Touch.'],
    ['James Hoffmann, Sage and Breville Oracle Touch review', 'https://www.youtube.com/watch?v=fRBOxyu2b2Q', 'December 23, 2017. Launch-era controls and the path of the handle through the machine.'],
    ['blanketyblank1 on r/superautomatic', 'https://www.reddit.com/r/superautomatic/comments/1dvwekn/the_oracle_touch_is_it_worth_it/', 'One household’s experience with replacement machines and a later switch to a Jura.'],
    ['sparklingwaterll on r/coffeestations', 'https://www.reddit.com/r/coffeestations/comments/1dvyy7c/the_oracle_touch_is_it_worth_it/', 'An early grinder issue and a positive view of the automatic wand. This is a reply to the same buying question as the previous source.'],
    ['Oracle buying discussion on r/espresso', 'https://www.reddit.com/r/espresso/comments/kzwaiu/buy_or_not_breville_oracle_touch/', 'Includes the original Oracle and the Touch. Used for the Americano buyer’s question only.'],
    ['Breville US warranty terms', 'https://www.breville.com/en-us/support/warranty', 'Check documentation and coverage for the actual purchase and condition.'],
    ['Breville US, Oracle BES980', us('bes980'), 'The original dial-and-button Oracle, also marked discontinued.'],
    ['Breville US, Barista Touch BES880', us('bes880'), 'A 54 mm alternative with a hand tamper. December 15, 2026 selling price.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Oracle Touch BES990', priceClass: 'Discontinued, check seller', quickDecision: 'Consider a well-supported unit for several milk preferences and one shared coffee.', dimensions: 'Check the path for rolling it forward', heating: 'Dual boilers and heated group', coffeeSetup: '58 mm automatic tamp, side dial', milkWorkflow: 'Nine textures, steam during espresso', bestFor: 'A family with named drinks' },
    { name: 'Oracle Jet BES985', href: path(jet), priceClass: '$1,999.95', quickDecision: 'Choose a quick start and let the machine run one step after the other.', dimensions: 'Check space above the bean hopper', heating: 'ThermoJet and heated group', coffeeSetup: 'Automatic tamp and grind suggestions', milkWorkflow: 'Queue the next step', bestFor: 'Individual milk drinks throughout the day' },
    { name: 'Dual Boiler BES920', href: path(boiler), priceClass: '$1,599.95 plus grinder', quickDecision: 'Control your dose directly if you want to try different coffees.', dimensions: 'Add room for the grinder', heating: 'Dual boilers and heated group', coffeeSetup: '58 mm hand tamp', milkWorkflow: 'Steam manually alongside the shot', bestFor: 'Choosing each part of the setup' },
    { name: 'Oracle Dual Boiler BES995', href: path(oracle), priceClass: '$2,999.95', quickDecision: 'Keep automated milk and simultaneous brewing in a current model.', dimensions: 'Check cabinet and hopper access', heating: 'Dual boilers', coffeeSetup: 'Automatic tamp and electronic grinder adjustment', milkWorkflow: 'Automatic while brewing', bestFor: 'Help adjusting the next shot' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Oracle Touch BES990 Review – Eight Saved Drinks Share One Grind Setting',
    description: 'The Oracle Touch remembers a family’s latte recipes. Changing the coffee still takes a dial. See when I’d consider a discontinued BES990 and how to check one.',
    verdictLabel: 'Best with one house coffee and several milk orders',
    verdict: 'I’d consider a discounted Oracle Touch for a family that shares one bag of coffee but disagrees about milk. Save a warm flat white and a hotter, foamier cappuccino, and either person can steam while their shot pours. You’ll both be using the grind setting left on the side dial. Breville US has discontinued the BES990, so I’d insist on a return window and confirmed service before buying.',
    assessment: 'For someone switching between decaf and a light roast every day, I’d choose a separate grinder. For a single latte I’d take a current Oracle Jet over a similarly priced Touch.',
    author: { ...review.author, note: 'I checked which parts of a saved drink the screen can actually change, then looked at what happened to the same recipe after months of use.' },
    price: price(review, 'US Oracle Touch BES990', 'Discontinued by Breville US. Confirm condition and coverage with the seller.'),
    links: [{ label: 'See the Oracle Touch at Breville', href: sources[0].href, primary: true, note: 'US status and specifications for BES990' }, { label: 'Check Oracle Touch support', href: sources[2].href, note: 'Confirm local service with the serial number' }],
    facts: facts([
      ['US status', 'Manufacturer discontinued, checked December 15, 2026'],
      ['Recipes', 'Up to eight personalized coffees'],
      ['Grinder', '45 settings on a physical side dial'],
      ['Basket', '58 mm, nominal 22 g double with automatic dose and tamp'],
      ['Brewing', 'Two stainless steel boilers and a heated group with PID control'],
      ['Milk', '104–167°F and nine textures, automatic or manual'],
      ['Scheduling', 'Programmable Auto Start'],
    ]),
    quickAnswers: questions([
      ['Can each person save a drink?', 'Yes. Start with a drink style, change the coffee and milk settings and give it a name. There’s room for eight personal recipes.'],
      ['Will the grinder move when I choose my name?', 'No. The screen shows the grind size, but the dial on the side sets it for everyone.'],
      ['Does the machine tamp for me?', 'Yes. A rotating fan presses the ground coffee into the basket before you move the handle.'],
      ['Can I make a cappuccino in one touch?', 'You start the grind, transfer the handle, start the coffee and milk, then pour the finished drink. The boilers can work at the same time.'],
      ['Is the Oracle Touch still made for the US?', 'Breville US labels the BES990 discontinued. Stock held by individual sellers can still appear for sale.'],
      ['Would you buy an untested one?', 'I’d pass without a return option, evidence that it makes a complete milk drink and a way to get it serviced.'],
    ]),
    bestFor: ['One house espresso served several ways', 'A busy breakfast with different milk temperatures', 'Buyers who can test and return remaining stock'],
    avoidIf: ['You want to set dry dose in grams on the screen', 'Each user brings a different bag', 'The seller can’t explain who handles a fault'],
    pros: ['Milk and shot controls sit on one screen', 'Two boilers can run through the same drink', 'The large handle goes from grinder to group already tamped'],
    cons: ['A saved recipe can’t move the grinder dial', 'Tamp height takes a physical adjustment', 'Discontinuation complicates an expensive purchase'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The heated group and adjustable shot duration give you a good basis for repeating a recipe.', 'Check the basket and cup separately when a familiar drink changes.', [1, 2, 6, 8],
        ['First cup', 'WIRED liked the factory recipe with freshly roasted grocery beans.', 'Taste the default before editing it.'],
        ['Later cups', 'Shen Chen saw a 2–5 g spread in finished weight with the same dry dose.', 'Check the grinder and recipe before saving a second version.']],
      milk: ['Nine texture levels and a dedicated steam boiler make the saved drinks useful.', 'Give each person a saved texture for their usual order.', [1, 2, 5],
        ['Flat white', 'Coffeeness liked level three for pouring.', 'Start low and check that the foam swirls into the milk.'],
        ['Cappuccino', 'The highest level produced stiff foam in that test.', 'Increase a step at a time.']],
      workflow: ['The machine handles basket preparation and leaves you the order of brewing and steaming.', 'Get the jug ready before moving the prepared handle.', [1, 2, 12],
        ['Coffee', 'A touch starts the grinder and tamping fan.', 'Wait for both to finish before lowering the handle.'],
        ['Milk', 'The automatic wand stops at the chosen temperature.', 'Swirl and pour as the espresso finishes.']],
      build: ['A front water inlet and rolling foot make a large machine easier to live with.', 'Allow space to reach the hopper and move the machine.', [4, 6, 8],
        ['Water', 'An owner found the front fill useful under cabinets.', 'Check the clearance with your own pouring jug.'],
        ['Parts', 'Breville lists accessories by model.', 'Check actual availability for anything missing.']],
      features: ['The screen stores personal drinks while the grind dial stays in one place.', 'Start with one espresso base and customize the milk.', [1, 2, 17],
        ['On screen', 'You can set a custom brewing time.', 'Tune the espresso before saving different drinks.'],
        ['At the grinder', 'A basket change may need another setting.', 'Label the successful setting when you switch.']],
      value: ['Support and condition can outweigh the attraction of the saved drinks.', 'Compare the full cost of keeping the Touch working with a current model.', [1, 7, 10, 13, 16],
        ['Remaining stock', 'The US store marks the product discontinued.', 'Check who accepts a return after brewing coffee.'],
        ['Current choices', 'Breville US listed the Jet and the newer dual boiler $1,000 apart on December 15, 2026.', 'Decide how often you’ll actually overlap the two jobs.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The early reviews establish how this design works. Chen’s six months describe one household. I separated direct owner replies from a buying question posted in two communities. None establishes how long another machine will last. The seller’s price and service arrangements need checking for each unit.</p>',
      sections: sections({
        orientation: ['What gets saved', 'Your flat white still depends on who made coffee last', `
          <p>Choose a flat white on the Oracle Touch. Set a shorter pour, bring the milk temperature down and give the drink your name. Tomorrow that drink can be waiting on the screen. So can the setting somebody used for a different coffee last night, right there on the side dial.</p>
          <p>Page 13 of the ${cite(2, 'US Oracle Touch guide')} makes the distinction clear. The grind number is visible beside the other drink controls. To change it, reach around the side. That’s a small issue if everyone likes one espresso blend. It’s the first thing I’d want to know if the attraction was switching easily between eight different coffees.</p>
          <p>Check the nameplate, too. The ${cite(1, 'BES990 Oracle Touch')} has a 58 mm handle and automatic tamp. The ${cite(11, 'Barista Touch')} uses a smaller handle and a hand tamper. The ${cite(17, 'original Oracle')} has physical buttons. Breville US lists both older Oracles as discontinued.</p>`],
        setup: ['One base recipe', 'Set up the coffee before naming any drinks', `
          <p>Use the water hardness test, follow the startup guide and make an ordinary double with the larger basket. The grinder takes whole beans. Seat the handle on the left, turn it to the center and touch Grind. When the tamper finishes, lower the handle and wipe loose grounds from the rim.</p>
          <p>The ${cite(2, 'manual')} suggests a five-second flush through the group. Lock in the handle, put your cup beneath the spouts and touch Brew. Watch for the first drops at roughly 8–12 seconds. If the espresso runs out quickly and tastes weak, take the grind dial one step toward 1. For a stalled pour, move toward 45.</p>
          <p>Once the double tastes right, use <strong>Add New</strong> to build your first milk drink around it. I’d keep the basket and coffee the same for drink two and change only the milk. Now each person’s order has a good chance of working with the dial exactly where it is.</p>`],
        grinder: ['Inside the grinder', 'What happens if you want an 18 g double?', `
          <p>Breville describes a ${cite(1, '22 g double')} in the 58 mm handle. Weigh the basket empty and again after the grinder stops to find the actual dose with your roast. If your favorite recipe calls for 18 g, there’s no simple box on the screen where you type that number.</p>
          <p>What you can change is the height of the tamping fan. That’s a physical adjustment described on ${cite(2, 'page 18')}, with the supplied hex key. It affects the next person’s coffee too. I’d avoid buying a machine built around automatic preparation if I expected to make that adjustment every weekend.</p>
          <p>For the occasional milder cup, try the single basket. Breville cautions that going from one basket size to the other can require another turn of the grinder dial.</p>`],
        espresso: ['Over six months', 'Why one owner bought a grinder for an Oracle', `
          <p>${cite(8, 'Joe Ray at WIRED')} enjoyed his first pour on the factory settings with fresh beans from a grocery store. He also wanted the calibration controls easier to find. That was in 2017, when the machine was new.</p>
          <p>${cite(6, 'Shen Chen at Just One Cookbook')} had a longer view. Making at least two drinks every morning, he saw the amount of coffee in the basket change. Even at a matching dry weight he reported 2–5 g of variation in the cup. Eventually he bought a Rocket Faustino grinder and kept using the Oracle Touch to brew.</p>
          <p>These experiences can coexist. A good first espresso tells you what the machine can do. The harder question is how often you need to intervene. I’d make the same double twice during the return period, weigh both baskets and both drinks and taste them side by side. If you like both, a few grams on a scale needn’t spoil breakfast.</p>`],
        milk: ['The stronger reason to buy', 'Save the foam you like, even if nobody else does', `
          <p>On the ${cite(1, 'nine-step milk control')}, ${cite(5, 'Arne Preuss')} liked level three for pouring and found the top setting excessively stiff. I’d start at three with cold whole milk and choose a temperature around 135°F. If the cappuccino drinker wants a thicker cap, move up a step or two and save a separate recipe.</p>
          <p>Make sure the milk covers the seal on the wand and the wand is fully down for automatic operation. Touch Milk while the espresso is running. When it stops, take out the jug, wipe the wand and lower it for the purge. Swirl the jug to bring the foam back into the milk.</p>
          <p>Chen found the texture changed a little even with the same type and amount of milk. For ordinary lattes he was content. For a detailed pour, the option to hold the jug and steam manually still has a use.</p>`],
        workflow: ['Breakfast orders', 'A cappuccino, a flat white and a guest who wants black coffee', `
          <p>For the two milk drinks, leave the coffee alone and choose the saved recipes in turn. Steam each jug alongside its own espresso. Empty the grounds and dry the basket between drinks. ${cite(12, 'James Hoffmann’s launch-era review')} shows how much of the process still involves the handle.</p>
          <p>For the guest, choose Americano. The same mug needs to catch the espresso spouts and the hot-water outlet behind them. The machine brews first and tops up afterward. If that’s your usual order too, I’d think hard about what the separate steam boiler is worth to you.</p>`],
        design: ['Under a cabinet', 'Look for the dial under the tray', `
          <p>One small detail ${cite(8, 'Ray noticed')} makes a big difference in a tight kitchen. A dial operates a swivel foot so you can move the Oracle forward to get at the hopper and tank. Check that it works before taking home a used machine.</p>
          <p>You can refill water from the front and remove the tank at the back. Check both routes with your cabinet doors open. Allow for a cup under the spouts, the sweep of the locked handle and a place to set down the hot jug. The body dimensions alone leave those out.</p>`],
        owners: ['Owner replies', 'What would I ask a seller to demonstrate?', `
          <aside class="review-community-evidence" aria-labelledby="owners-reddit-title"><h3 id="owners-reddit-title">Two replies to the same buying question</h3><ul>
          <li>blanketyblank1 reported that three Oracle Touch units in one household each had a breakdown within two years. They eventually switched to a Jura.</li>
          <li>sparklingwaterll liked the hands-free steam wand but reported a grinder failure two weeks in and wanted more direct control over the dose.</li></ul></aside>
          <p>The ${cite(13, 'replacement history')} and ${cite(14, 'grinder account')} are two replies from different owners. The original question appears twice. I’d use these accounts to plan an inspection, never to estimate a failure rate. A separate ${cite(15, 'Americano buyer’s question')} is a useful reminder to try the exact drink you expect to make.</p>`],
        ownership: ['Before paying', 'Test the saved drink a second time', `
          <p>Ask the seller to save a custom drink, select another recipe, then reopen the first one. Check the display responds along the edges and that the milk temperature, texture and brew setting return. Have them make it with both boilers running. Listen for a complete grind and tamp cycle and look for leaks around the brew group.</p>
          <p>Ask for the cleaning history. The cleaning cycle backflushes the group. The descale program addresses minerals in the water path. The burrs and tamp fan collect dry coffee and need separate attention. Check for the cleaning kit, both baskets and the jug against the ${cite(4, 'model parts page')}.</p>
          <p>Get the serial number and ask ${cite(3, 'Breville US')} about local service. Check ${cite(16, 'warranty eligibility')} for that invoice, seller and condition. For a refurbished machine I’d want to know who did the work and where it goes if a fault comes back.</p>`],
        compare: ['Buying today', 'Which current model covers your favorite drink?', comparisonTablesHtml('Oracle Touch BES990', models, 'Breville US prices on December 15, 2026. The BES920 price excludes a grinder. Compare seller terms and condition before valuing a BES990.')],
        value: ['What I would pay for', 'A working steam boiler is worth more than a long drink menu', `
          <p>For a solo latte I’d use the ${cite(10, '$1,999.95 Oracle Jet')} as my reference. At a similar delivered price, I’d take the Jet unless overlapping coffee and milk was important. For the screen and automatic milk alone, the ${cite(18, 'Barista Touch')} was $799.95 if you’re happy to tamp.</p>
          <p>If the Touch would need a separate grinder to please you, price a ${cite(9, '$1,599.95 Dual Boiler')} and that grinder together before buying. You’d have to steam by hand. To keep automatic tamp, automatic milk and simultaneous brewing on a current machine, the ${cite(7, 'Oracle Dual Boiler')} was $2,999.95.</p>
          <p>Those were Breville US prices on December 15, 2026. I’d want the delivered price of an older Touch, including any missing accessories and known work, to beat the current machine I’d actually choose. The highest price on the list makes a poor yardstick if you only make Americanos.</p>`],
        related: ['Further reading', 'Which part of the Oracle would you keep?', recommendationCardsHtml([
          card(touch, 'Barista Touch', 'The recipe screen', 'Save drinks and let the wand handle milk while you take over tamping.'),
          card(jet, 'Oracle Jet', 'Automatic preparation', 'Keep the larger handle and start quickly for a single drink.'),
          card(boiler, 'Dual Boiler', 'Control over the coffee', 'Choose your grinder and weigh the basket before pressing it by hand.'),
          card(oracle, 'Oracle Dual Boiler', 'The full milk routine', 'Keep simultaneous steam and let the machine adjust the next grind.'),
        ])],
        faq: ['Controls', 'Breville Oracle Touch BES990 questions', faqHtml(questions([
          ['Can I schedule a morning start?', 'Open Settings, check Time and Date and use Auto Start to have the boilers warm up before breakfast.'],
          ['How do I run a manual shot?', 'Hold Brew for about two seconds to enter manual mode. Tap once to start and again to finish the pour.'],
          ['Can I set a default milk temperature?', 'Yes. Default Milk Temperature in Settings changes the starting temperature for milk drinks.'],
          ['How large is a medium Americano?', 'The US manual estimates 8 fl oz. Small and large are about 6 and 12 fl oz respectively.'],
          ['Can I adjust the light above the cup?', 'Yes. Work Light Brightness is separate from the brightness control for the touchscreen.'],
          ['Why is the screen ignoring taps?', 'Check that the glass and your fingers are clean and dry. If a control still fails to respond, contact Breville with the model and serial number.'],
        ]))],
      }),
      sources,
      finalTitle: 'Would everyone leave that dial alone?',
      finalVerdict: ['If the answer is yes, the old Oracle Touch still has a lovely trick. Each person can have the milk they like and get it ready while the espresso pours. I’d consider a discounted machine that can repeat that routine and comes with a real return option and confirmed service.', 'If the answer is no, I’d put the money into a grinder that makes changing coffee easy. Eight saved recipes can’t turn that side dial for you.'],
    },
    video: { ...review.video, note: 'James Hoffmann’s 2017 review covers the early Oracle Touch. Use the V26 book and the machine’s label to check the version in front of you.' },
  };
}

export function applyBreville12(review: Review): Review {
  if (review.slug === path(base)) return baristaExpress(review);
  if (review.slug === path(impress)) return touchImpress(review);
  if (review.slug === path(ot)) return oracleTouch(review);
  return review;
}
