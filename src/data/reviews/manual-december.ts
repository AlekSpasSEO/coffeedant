import type { MachineReviewData, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, internalHref, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Article = MachineReviewData['article'];
type Source = Article['sources'][number];
type Evidence = {
  reason: string;
  buyerMeaning: string;
  title: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  sources: number[];
};

const path = (slug: string) => `/espresso-machine/${slug}/`;
const link = (slug: string, label: string) => `<a href="${internalHref(path(slug))}">${label}</a>`;
const cite = (id: string, label: string) => `<a href="#${id}">${label}</a>`;
const section = (id: string, eyebrow: string, title: string, html: string) => ({ id, eyebrow, title, html });
const questions = (...rows: [string, string][]) => rows.map(([question, answer]) => ({ question, answer }));
const facts = (...rows: [string, string][]) => rows.map(([label, value]) => ({ label, value }));
const card = (slug: string, title: string, kicker: string, text: string, featured = false) => ({
  href: path(slug), title, text, kicker, featured, linkLabel: `Read the ${title} review`,
});

// Retain the original scoring, weight and deep-dive anchors. Each table explains a different decision.
function evaluation(review: MachineReviewData, evidence: Record<ReviewDimensionId, Evidence>): MachineReviewData['evaluation'] {
  return {
    ...review.evaluation,
    dimensions: review.evaluation.dimensions.map((dimension) => {
      const { reason, buyerMeaning, title, columns, rows, sources } = evidence[dimension.id];
      return {
        ...dimension, reason, buyerMeaning,
        evidenceStatus: 'Research-led editorial assessment',
        sourceIds: sources.map((n) => review.article.sources[n - 1].id),
        deepDive: {
          title, intro: [],
          table: {
            caption: `${review.brand} ${review.model.replace(/^Flair /, '')} · ${dimension.label}`,
            columns: columns.map((label, i) => ({ key: String(i), label })),
            rows: rows.map(([a, b, c]) => ({ '0': a, '1': b, '2': c })),
          },
        },
      };
    }),
  };
}

const flair = (n: number, label: string) => cite(`flair-classic-source-${n}`, label);
const gaggia = (n: number, label: string) => cite(`gaggia-classic-evo-source-${n}`, label);
const flairListing = 'https://flairespresso.com/products/the-flair-classic';
const flairGuide = 'https://cdn.shopify.com/s/files/1/0983/8097/2334/files/classic_PGK_brew_guide_a4_half_March_2023_web.pdf?v=1782438739';
const gaggiaListing = 'https://www.gaggia-na.com/products/gaggia-classic-pro';
const gaggiaGuide = 'https://www.gaggia-na.com/pages/gaggia-classic-pro-evo-e24-manuals';

function flairClassic(review: MachineReviewData): MachineReviewData {
  const comparisons: ComparisonInput[] = [
    { name: 'Flair Classic', priceClass: 'New metal lever', quickDecision: 'Buy it for a sturdy stand you can keep when you change grinders.', dimensions: '6.25 × 12.5 × 10 in, lever down', heating: 'Kettle and thin removable cylinder', coffeeSetup: '40 mm, two portafilters and gauge', milkWorkflow: 'Separate frother', bestFor: 'One espresso before work' },
    { name: 'Flair NEO Flex', href: path('flair-neo-flex'), priceClass: 'Refurbished option', quickDecision: 'Save the difference for a grinder if a polycarbonate stand suits you.', dimensions: 'Lightweight polycarbonate frame', heating: 'Kettle and removable cylinder', coffeeSetup: 'Flow Control and Bottomless with gauge on the listed refurb', milkWorkflow: 'Separate frother', bestFor: 'Trying a lever on a smaller budget' },
    { name: 'Flair 58 Plus 2', href: path('flair-58'), priceClass: 'Premium lever', quickDecision: 'Spend more if warming and emptying a removable head would put you off.', dimensions: '17.5 × 13 × 6.5 in per Flair', heating: 'Kettle plus three electric preheat levels', coffeeSetup: '58 mm portafilter in a fixed group', milkWorkflow: 'Separate frother', bestFor: 'Several shots with different recipes' },
  ];
  const sources: Source[] = review.article.sources.map((source) => {
    const revise = (label: string, note: string, href = source.href) => ({ ...source, href, label, note });
    switch (source.id) {
      case 'flair-classic-source-1': return revise('Flair Classic US package and FAQ', 'The thin cylinder, gauge, twin portafilters and conflicting 40 and 45 ml figures appear on the same listing. Checked December 14, 2026.');
      case 'flair-classic-source-2': return revise('Classic with Pressure Kit brewing guide', 'The older guide linked by Flair covers bottomless brewing and the gauge. Its preheat instructions predate the thin cylinder.', flairGuide);
      case 'flair-classic-source-3': return revise('Flair support on choosing a grinder', 'The unrestricted basket relies on grinding fine enough to resist the lever. Flow Control supplies resistance at the outlet.', 'https://support.flairespresso.com/knowledge/what-grinder-do');
      case 'flair-classic-source-4': return revise('Asser Christensen at The Coffee Chronicler', 'Independent testing with an earlier standard brew head and a Pro. Useful for the effect of preheating, with different hardware from this kit.');
      case 'flair-classic-source-5': return revise('Sweet Maria’s original Flair demonstration', 'The 2017 footage shows the detachable brew head. Some of the accessories have since changed.');
      case 'flair-classic-source-6': return revise('Flair Espresso warranty', 'Coverage periods differ for the Classic press stand, metal cylinder and smaller parts.', 'https://flairespresso.com/pages/flair-espresso-warranty');
      case 'flair-classic-source-7': return revise('Flair NEO Flex refurbished package', 'Flair lists a gauge and both portafilters with its refurbished polycarbonate brewer. Check stock and condition.', 'https://flairespresso.com/products/neo-flex-refurbished');
      case 'flair-classic-source-8': return revise('Changing grinders and baskets', 'Shukyphuk found a familiar Picopresso grind ran slowly in the Classic, then lost pressure after a large adjustment. The portafilter version was unclear.', 'https://www.reddit.com/r/FlairEspresso/comments/1rtep2e/grind_size_in_flair_classic/');
      case 'flair-classic-source-9': return revise('Comparing the updated Classic with a NEO Flex', 'Owner mcmoyer received different dispersion screens with the two presses. Another buyer reported a flat screen with the Flex, so confirm the parts in your box.', 'https://www.reddit.com/r/FlairEspresso/comments/1onnd8c/got_my_updated_classic_today_decided_to_keep_my/');
      case 'flair-classic-source-10': return revise('Flair 58 Plus 2', 'The fixed 58 mm group has three preheat settings. The owner still supplies the brewing water.', 'https://flairespresso.com/products/flair-58-plus-2');
      case 'refresh-20261015': return revise('Flair support on preheating the Classic', 'The general instructions advise preheating and acknowledge residual heat between pulls. The new product FAQ specifically addresses the thin cylinder.');
      default: return source;
    }
  });
  return {
    ...review,
    model: 'Classic', updated: '2026-12-14',
    title: 'Flair Classic Review – You Can Buy the Grinder Later',
    description: 'The current Flair Classic lets you start with pre-ground coffee. See when to switch portafilters, how to read the gauge and when a NEO Flex saves money.',
    verdictLabel: 'A first lever you can grow into',
    verdict: 'I’d buy the Flair Classic for one espresso a day if I had a kettle and a bag of ground coffee. The Flow Control portafilter lets you start there. Once you own an espresso grinder, the bottomless one is already in the box. For two morning lattes, I’d put the money toward a machine with a steam wand.',
    assessment: 'The metal frame earns its place if you enjoy the press itself. A refurbished NEO Flex offers the same way to learn for less when available.',
    author: { ...review.author, note: 'I checked which advice for the original Classic still applies to the thin cylinder and the two portafilters Flair now ships. This is a research-led review.' },
    price: { ...review.price, label: 'Flair Classic US kit', msrp: 'Check price', numeric: '', typical: 'Verify both portafilters and the gauge in the listing.', checked: 'December 14, 2026' },
    links: [
      { label: 'Check the Classic kit at Flair', href: flairListing, primary: true },
      { label: 'Open the pressure guide', href: flairGuide },
    ],
    facts: facts(
      ['US kit', 'Thin cylinder, pressure gauge, Flow Control and Bottomless 2-in-1 portafilters'],
      ['Drive', 'Hand lever on an aluminum stand'],
      ['Basket diameter', '40 mm'], ['Coffee dose', '12–18 g'], ['Water capacity', '60 ml'],
      ['Expected volume', 'Plan on up to 40 ml. Flair also lists 45 ml in the detailed specifications.'],
      ['Lever lowered', '6.25 in wide, 12.5 in deep and 10 in tall'], ['Weight', '5 lb'],
      ['Heat and steam', 'External hot water, no steam wand'], ['Limited warranty', 'Three years on the stand and metal brew cylinder'],
    ),
    quickAnswers: questions(
      ['Can I start with pre-ground coffee?', 'Yes, with the Flow Control portafilter. Save the Bottomless 2-in-1 for freshly ground beans and an espresso grinder.'],
      ['What should I see in the listing?', 'Look for both portafilters, the thin cylinder and a gauge with its stem. Older Classic kits vary.'],
      ['Is preheating compulsory?', 'Flair makes it optional on this cylinder. Try a warmed head if your first cup tastes sharper than the second.'],
      ['Can I make a double?', 'Yes. The basket takes up to 18 g of coffee. Expect a short drink from the 60 ml chamber.'],
      ['What about a cappuccino?', 'You’ll need to heat and foam milk separately.'],
      ['Why pay more than a refurbished NEO Flex?', 'I’d pay the difference for the metal stand and a new unit. The listed Flex also comes with both portafilters.'],
    ),
    bestFor: ['One straight espresso at a time', 'A first lever purchase made in stages', 'A kitchen with a kettle and very little permanent counter space'],
    avoidIf: ['Your family wants several cappuccinos together', 'You want a heater to hold the water temperature', 'You already dislike washing up a pour-over brewer'],
    pros: ['A choice of portafilter from day one', 'Pressure feedback as you pull', 'Metal frame with a small footprint', 'The brew head comes apart for rinsing'],
    cons: ['Each shot requires fresh hot water', 'The 40 mm basket limits accessory choices', 'No built-in milk frother', 'Resetting for a guest takes several steps'],
    evaluation: evaluation(review, {
      espresso: {
        reason: 'The gauge helps you see when a change in grind affects flow.', buyerMeaning: 'You can learn the lever before learning a grinder.',
        title: 'What to try on the next bottomless shot', columns: ['What you see', 'Check first', 'Next pull'], sources: [1, 2, 3, 8],
        rows: [['Fast stream at low pressure', 'Dose and evenness of the coffee bed', 'Try a slightly finer grind at the same dose.'], ['Pressure rises with little flow', 'A very fine grind can stall the shot.', 'Stop forcing the lever. Try coarser coffee next time.'], ['The gauge looks right but the cup is sharp', 'Compare a cold start with a warm one.', 'Repeat with the same yield and a preheated cylinder.']],
      },
      milk: {
        reason: 'All the work of heating and texturing milk happens off the press.', buyerMeaning: 'A milk drink adds a second appliance and another cleanup.',
        title: 'What a milk drink adds', columns: ['Drink', 'Extra equipment', 'Timing'], sources: [1, 5],
        rows: [['Iced latte', 'Ice, milk and a glass', 'Pull into a short cup, then pour over the milk.'], ['Occasional hot latte', 'Heated frother', 'Have it ready before loading the head.'], ['Two cappuccinos', 'Enough milk capacity for two', 'Decide whether the first espresso can wait for the second.']],
      },
      workflow: {
        reason: 'Making another espresso means rebuilding the little brew chamber.', buyerMeaning: 'One leisurely drink is the sweet spot.',
        title: 'Where the time goes', columns: ['Step', 'First espresso', 'Second espresso'], sources: [1, 2, 5],
        rows: [['Heat', 'Get the kettle hot.', 'Check the kettle and the heat left in the cylinder.'], ['Prepare', 'Dose, tamp and add the screen.', 'Empty the used basket and dry it before refilling.'], ['Pull', 'Fill the cylinder and seat the gauge.', 'Repeat the pour and press with fresh water.']],
      },
      build: {
        reason: 'A metal stand supports a removable stainless brewing cylinder.', buyerMeaning: 'Small parts deserve a closer look on a used Classic.',
        title: 'What to ask a used seller to show', columns: ['Photo', 'Look for', 'Why'], sources: [1, 6, 9],
        rows: [['Complete head', 'Cylinder, plunger and screen together', 'Accessories changed across releases.'], ['Gauge', 'Dial and matching stem', 'A dial alone leaves a missing connection.'], ['Portafilters', 'Both outlets in view', 'One spouted basket can be mistaken for the whole kit.']],
      },
      features: {
        reason: 'You can change how the press builds resistance by swapping portafilters.', buyerMeaning: 'The bottomless view gives you useful feedback once you control grind size.',
        title: 'Read the label on the box', columns: ['Part', 'Its job', 'What you supply'], sources: [1, 2, 3],
        rows: [['Flow Control', 'Restricts the exit', 'Suitable ground coffee'], ['Bottomless 2-in-1', 'Exposes the underside with the spout off', 'A fine, consistent grind'], ['Pressure gauge', 'Shows the pressure you create', 'A steady hand and an eye on flow']],
      },
      value: {
        reason: 'The second portafilter lets your next purchase go toward better grinding.', buyerMeaning: 'Price the whole coffee setup before choosing the stand.',
        title: 'Decide what to buy first', columns: ['Already own', 'Buy now', 'Can wait'], sources: [1, 3, 7, 10],
        rows: [['Kettle and ground coffee', 'Gauge-equipped kit and small scale', 'Espresso grinder'], ['Espresso burr grinder', 'Fresh beans for the bottomless basket', 'Extra tampers and screens'], ['Working NEO Flex with both portafilters', 'Replacement wear parts if needed', 'A new frame unless you want metal']],
      },
    }),
    alternatives: [
      { name: 'Flair NEO Flex', href: path('flair-neo-flex'), reason: 'Spend less on the stand to free up money for a grinder.' },
      { name: 'Flair 58 Plus 2', href: path('flair-58'), reason: 'Keep the lever and add a heated group.' },
      { name: 'Gaggia Classic Pro E24', href: path('gaggia-classic-evo'), reason: 'Use a pump for espresso and a wand for milk.' },
    ],
    article: {
      sources,
      methodology: '<p>Coffeedant did not bench-test the Classic. I compared Flair’s current US listing with its earlier pressure guide, Asser Christensen’s brew-head tests, the Sweet Maria’s demonstration and owner reports. The independent examples predate this package, so I cannot tell you the exact temperature at the coffee in today’s thin cylinder.</p>',
      sections: [
        section('orientation', 'Buying the right kit', 'What your grinder money buys later', `
          <p>A bag of ground coffee gives you very little say over how quickly the water runs through it. The clever part of this Classic is that you can put a restriction underneath the coffee now and take it out of the equation once you have a grinder that makes tiny adjustments. You get to learn what the lever feels like before spending another dollar on burrs.</p>
          <p>Look for the words <strong>Flow Control</strong> and <strong>Bottomless 2-in-1</strong> in the same listing, plus the gauge and thin cylinder. The 2-in-1 is a single portafilter with a removable spout. If that’s the only one in the photos, ask the seller to show you the second one. ${flair(1, 'See the US kit contents')}.</p>`),
        section('setup', 'First cup', 'Which portafilter goes on the stand?', `
          <p>Start with Flow Control for ground coffee or a grinder you use for drip. The small exit slows the water down. An extremely fine espresso grind adds resistance of its own, so if the lever barely moves, ease off and check the grind and outlet before another attempt.</p>
          <p>If you already dial in espresso, I’d go straight to the Bottomless 2-in-1. Here the coffee bed has to slow the water down. A grinder with fine adjustment is worth more than any accessory you could bolt onto the frame. ${flair(3, 'Flair explains the difference')}.</p>`),
        section('espresso', 'First recipe', 'A useful starting point for the 40 mm basket', `
          <p>I’d start with 15 g of a familiar medium roast and aim for 30 g in the cup. That’s an easy recipe to remember and leaves room to change the dose within Flair’s 12–18 g range. Put a small scale under the cup and note how the needle moves as the first drops appear.</p>
          <p>For the bottomless basket, ${flair(2, 'Flair’s pressure guide')} suggests 6–9 bar over 35–45 seconds. Treat that as a starting range. If the cup tastes good at 7 bar, I see no reason to press harder to reach 9. Keep the dose steady while adjusting your grinder.</p>`),
        section('milk', 'Adding milk', 'An iced latte is the easy one', `
          <p>The kettle is already hot, but there’s no way to turn that heat into steam on the Classic. For an iced latte, pull a short double into a cup and pour it over cold milk and ice. For hot drinks, think about where a frother will fit beside the kettle, the scale and a wet brew head. The press alone takes very little space. A latte for two can take over the counter.</p>`),
        section('workflow', 'Two drinks', 'Time the reset as well as the pull', `
          <p>Flair estimates about four minutes for a shot including heating water and preparing coffee. Before counting on that pace for guests, watch ${flair(5, 'Sweet Maria’s demonstration')} of the original press. Notice which pieces leave the stand. You have to deal with the hot cylinder and the spent coffee before you can load the next dose.</p>
          <p>With two people waiting, I’d have the second portion weighed out and a landing spot ready for the wet parts. Even when you have both portafilters loaded, you still have one cylinder. Switching baskets mid-session also changes how the next shot pulls.</p>`),
        section('build', 'Room to work', 'Check the space above the handle', `
          <p>Flair measures the Classic at 10 inches tall with the lever <em>down</em>. I’d bring the base forward from under a wall cabinet so there’s space to raise the lever, reach the cylinder and tip the kettle. Check that the whole base rests securely on the counter.</p>
          <p>After the head cools, rinse the separated brewing parts and keep the gauge dry. ${flair(6, 'Flair’s three-year warranty')} applies to the stand and metal brewing cylinder. Check the individual terms for smaller parts before buying a secondhand kit.</p>`),
        section('features', 'Temperature', 'Why some Classic owners preheat twice', `
          <p>${cite('refresh-20261015', 'Flair’s general Classic instructions')} recommend repeated hot-water fills. The ${flair(1, 'thin-cylinder FAQ')} explicitly makes warming optional. I’d follow the advice for the part in your hand. With the new kit, start without a separate preheat and use the supplied cap if you want to compare.</p>
          <p>${flair(4, 'Asser Christensen')} found his older standard head worked well after one preheat, while his Pro benefited from two. That’s a useful reason to try warming a sharp first shot. It’s weak evidence for making two extra trips to the kettle every morning with a different cylinder.</p>`),
        section('value', 'Where to spend', 'Would I buy the Classic over a NEO Flex?', `
          <p>Yes, if I wanted a new metal press to leave on the counter. For someone weighing the Classic against a ${link('flair-neo-flex', 'refurbished NEO Flex')} plus a grinder, I’d lean toward the pair. ${flair(7, 'Flair lists both portafilters and the gauge')} with that lighter model too. Grind adjustment changes what you can do with the coffee. The frame material mostly changes what you carry and handle.</p>`),
        section('comparisons', 'The Flair range', 'What you gain with each frame', `
          <p>The larger ${link('flair-58', '58 Plus 2')} solves a different problem. Its ${flair(10, 'electrically heated group')} stays on the stand between drinks. That’s the convenience I’d pay extra for if a second espresso is part of breakfast.</p>
          ${comparisonTablesHtml('Flair Classic', comparisons, 'Compare the exact kits and their condition. Allow for the raised lever when measuring under cabinets.')}`),
        section('ownership', 'From other brewers', 'Give the Classic its own grinder setting', `
          <p>After a switch from a Picopresso, ${flair(8, 'one owner’s familiar grind')} made for a very slow pull. A big move coarser then made it hard to build pressure. Mark the old grinder setting before you change anything. If you use both brewers through the week, a note on the bag for each one saves a lot of guesswork.</p>
          <p>Keep the screen with the head it came with, too. ${flair(9, 'Buyers comparing their kits')} received different screen designs even under familiar model names.</p>`),
        section('recommendations', 'Other options', 'If one step sounds like a chore', recommendationCardsHtml([
          card('flair-neo-flex', 'Flair NEO Flex', 'Packing light', 'Look at the polycarbonate press if your lever travels with you.', true),
          card('flair-58', 'Flair 58 Plus 2', 'Less handling', 'Leave the heated head on the stand while you refill the basket.'),
          card('flair-pro-2', 'Flair PRO 2', 'Larger manual basket', 'Consider a complete used kit if you want more capacity and are happy to preheat.'),
          card('gaggia-classic-evo', 'Gaggia Classic Pro E24', 'Hot cappuccinos', 'Use the same machine to pull the shot and steam milk in sequence.'),
        ])),
        section('faq', 'Practical questions', 'Flair Classic FAQ', faqHtml(questions(
          ['Is the maximum yield 40 or 45 ml?', 'Flair’s main specifications and FAQ say 40 ml. Its longer specification list says 45 ml. I’d plan around 40 ml and add kettle water to the cup for a longer drink.'],
          ['Does removing the spout create Flow Control?', 'No. Taking the spout off the Bottomless 2-in-1 lets you watch the extraction. Flow Control is a separate portafilter.'],
          ['Will my 58 mm tamper fit?', 'No. The Classic uses a 40 mm format. Check Classic compatibility before buying any tool that fits inside the basket.'],
          ['Will it work away from a power outlet?', 'Yes, if you can supply hot water and ground coffee. The lever and gauge work without mains power.'],
          ['Should I buy an extra brew head for two people?', 'Try one session together first. A second matching head can let you prepare more in advance, but it also doubles the parts to wash.'],
          ['Can the Classic stay assembled in a cupboard?', 'Yes, if you have room for its 12.5-inch depth. Let the wet pieces dry before enclosing them.'],
        ))),
      ],
      finalTitle: 'I’d buy the grinder when I can taste why I need it',
      finalVerdict: ['If you enjoy pressing one espresso and wish you could slow the next one down just a little, that’s a good reason to start shopping for a grinder. You already own the portafilter that will put it to work.', 'If what bothers you is carrying the cylinder to the sink again, a grinder won’t fix that. I’d put the upgrade money into a fixed group instead.'],
    },
  };
}

function gaggiaE24(review: MachineReviewData): MachineReviewData {
  const comparisons: ComparisonInput[] = [
    { name: 'Classic Pro E24', priceClass: 'New single boiler', quickDecision: 'Choose brass when buying your first Classic and leave time between shots.', dimensions: '8 × 9.5 × 14.2 in', heating: '3.5 oz brass boiler and thermostat', coffeeSetup: '58 mm, manual stop', milkWorkflow: 'Switch to steam after brewing', bestFor: 'An espresso and an occasional cappuccino' },
    { name: '2023 Classic Evo Pro', href: path('gaggia-classic-evo-pro'), priceClass: 'Used or old stock', quickDecision: 'Keep a sound machine if a faster second drink is the only reason to change.', dimensions: 'About 8 × 9.5 × 14.2 in', heating: 'Originally coated aluminum on the US version reviewed', coffeeSetup: '58 mm, manual stop', milkWorkflow: 'One boiler for both jobs', bestFor: 'An owner with a documented service history' },
    { name: 'Classic GT', href: path('gaggia-classic-gt'), priceClass: 'Premium dual boiler', quickDecision: 'Move up for temperature settings and the ability to steam while you brew.', dimensions: '10.2 × 16.5 × 16.7 in', heating: 'Separate brew and steam boilers with PID control', coffeeSetup: '58 mm, programmable volume', milkWorkflow: 'Steam while extracting', bestFor: 'Households making several drinks together' },
  ];
  const sources = review.article.sources.map((source) => {
    const revise = (label: string, note: string, href = source.href) => ({ ...source, href, label, note });
    switch (source.id) {
      case 'gaggia-classic-evo-source-1': return revise('Gaggia North America Classic Pro E24', 'US voltage, brass boiler, dimensions, 9-bar valve setting, tank, wand and basket specifications checked December 14, 2026.');
      case 'gaggia-classic-evo-source-2': return revise('Gaggia North America manuals', 'Select Full Manual E24. English pages 18–21 cover warming the filter holder, brewing, cooling after steam and wand cleaning.', gaggiaGuide);
      case 'gaggia-classic-evo-source-3': return revise('Benjamin Hohlmann at Kaffeemacher', 'Independent European E24 test, March 7, 2026. Five doubles under two routines, measured working depth and observations on milk texture.', 'https://kaffeemacher.de/en/blogs/coffee-knowledge/gaggia-classic-e24-test');
      case 'gaggia-classic-evo-source-4': return revise('Ben Coleman at Whole Latte Love', 'Retailer comparison updated September 22, 2026. Includes time to the ready light, in-puck results, milk quantity and different starting conditions for the Evo.');
      case 'gaggia-classic-evo-source-5': return revise('Whole Latte Love’s E24 demonstration', 'Retailer video from October 30, 2024. The same team produced the written comparison, so this is one set of tests.');
      case 'gaggia-classic-evo-source-7': return revise('Gaggia Classic GT specifications', 'Dual-boiler alternative with programmable volume, separate temperature control and a larger body.', 'https://www.gaggia-na.com/products/gaggia-classic-gt');
      case 'gaggia-classic-evo-source-8': return revise('Steam with the factory controls', 'Jake0032 found the stock E24 stronger at the ready light than a previous PID-equipped Classic Pro. This was one owner’s impression with different machines and routines.');
      case 'gaggia-classic-evo-source-9': return revise('Should I time the brew light?', 'After two months with an E24, l4adventure wondered how much older Classic advice still applied. Replies range from timing the switches to adding a controller.', 'https://www.reddit.com/r/gaggiaclassic/comments/1j5i56e/e24_owners_what_is_your_temp_surfing_preinfusion/');
      case 'gaggia-classic-evo-source-10': return revise('Whole Latte Love introduces the Classic Evo Pro', 'The earlier US generation shared the 58 mm format and introduced a boiler coating. Check individual service history.', 'https://www.wholelattelove.com/blogs/reviews/introducing-the-gaggia-classic-evo-pro');
      case 'refresh-20261014': return revise('Gaggia replacement brass boiler', 'Part GA-642001010420 also fits several earlier Classics, so a replacement alone cannot establish the original model.');
      default: return source;
    }
  });
  return {
    ...review,
    updated: '2026-12-14',
    title: 'Gaggia Classic Pro E24 Review – Does Brass Fix the Second Shot?',
    description: 'One E24 test found steady heat through a shot. Another tracked five doubles. Here’s when to wait, when to flush and whether to upgrade a Classic Evo Pro.',
    verdictLabel: 'Best for a patient espresso drinker',
    verdict: 'I’d choose the brass-boiler E24 as my first Gaggia. I’d keep a working Evo Pro if the goal is two matching shots a minute apart. The E24 can hold a steady temperature during one pull, yet the next espresso still depends on how long you let the boiler recover.',
    assessment: 'Good for learning espresso by hand. A busy breakfast counter gives the small boiler little time to catch up.',
    author: { ...review.author, note: 'I compared two E24 tests that appear to disagree about temperature. The difference comes down to when each team took its readings. This review is based on research.' },
    price: { ...review.price, label: 'US Classic Pro E24', msrp: 'Check price', numeric: '', typical: 'Check the finish, boiler description and US warranty.', checked: 'December 14, 2026' },
    links: [
      { label: 'Check the E24 at Gaggia', href: gaggiaListing, primary: true },
      { label: 'Find the E24 manual', href: gaggiaGuide },
    ],
    facts: facts(
      ['US version', 'Classic Pro E24, 110–120 V'], ['Boiler', '3.5 oz, lead-free brass, shared by brewing and steaming'],
      ['Pressure', '9-bar overpressure valve setting'], ['Portafilter', '58 mm stainless steel'], ['Basket range', '7–18 g across the listed baskets'],
      ['Wand', 'Manual, two-hole tip'], ['Controls', 'Power, brew and steam switches, no PID or shot timer'],
      ['Water', '72 oz tank, 16 oz drip tray'], ['Body', '8 in wide, 9.5 in deep, 14.2 in tall, 19 lb'],
    ),
    quickAnswers: questions(
      ['How do I identify the E24?', 'Match the US listing to Classic Pro E24 and a lead-free brass boiler. Ask for the box label if the seller also mentions Evo.'],
      ['How soon can I brew?', 'Whole Latte Love saw the light at about 90 seconds. Allow closer to ten minutes for the group and handle to warm.'],
      ['How long between doubles?', 'Try 90–120 seconds as a starting point. Kaffeemacher found a longer interval and an initial flush helped on its European machine.'],
      ['Can I choose a brew temperature?', 'No. The E24 uses a thermostat and a ready light. A digital temperature controller is absent.'],
      ['Does it steam while brewing?', 'No. Use the brew setting first, then switch the same boiler to steam.'],
      ['What else should I buy?', 'Prioritize an espresso grinder and a scale that leaves room under the spouts for your cup.'],
    ),
    bestFor: ['One or two unhurried espressos', 'A buyer who prefers switches to menus', 'A small kitchen with space beside the machine for a grinder'],
    avoidIf: ['You need several matching drinks in quick succession', 'You want to set a precise brew temperature from the front panel', 'You expect the pump to stop at a programmed volume'],
    pros: ['Brass boiler and group', '58 mm stainless portafilter', 'Factory 9-bar valve calibration on the US machine', 'Two-hole steam wand for manual texturing'],
    cons: ['No shot timer or temperature display', 'Steam mode interrupts brewing', 'Short body depth understates handle clearance', 'Similar model names make used listings tricky'],
    evaluation: evaluation(review, {
      espresso: {
        reason: 'The E24 held a narrow range during one test pull, then showed its limits in a run of doubles.', buyerMeaning: 'Give the machine recovery time before changing your grind.',
        title: 'Five doubles on the same European E24', columns: ['Double', 'One minute apart', 'Initial flush and longer gaps'], sources: [1, 3, 4],
        rows: [['First', '95.8 °C', '91.5 °C'], ['Second', '91.7 °C', '92.3 °C'], ['Third', '90.6 °C', '90.1 °C'], ['Fourth', '89.7 °C', '90.5 °C'], ['Fifth', '88.2 °C', '91.6 °C']],
      },
      milk: {
        reason: 'A small pitcher suits the wand. Heating up for steam takes longer than frothing one serving.', buyerMeaning: 'Plan the order of drinks before touching the steam switch.',
        title: 'Three different clocks for a cappuccino', columns: ['Stage', 'Evidence', 'What to allow'], sources: [2, 3, 4],
        rows: [['Switch to steam', 'Whole Latte Love waited 60 seconds for the light.', 'Prepare the pitcher during the wait.'], ['Texture milk', 'The same team heated 5 oz in 24 seconds.', 'Larger amounts may behave differently.'], ['Brew again', 'Gaggia calls for cooling the boiler.', 'Allow a reset before preparing another espresso.']],
      },
      workflow: {
        reason: 'The brew switch leaves the end of each extraction in your hands.', buyerMeaning: 'Use a timer and scale if you want to compare shots.',
        title: 'What to write down for two espressos', columns: ['Variable', 'Record', 'Why it helps'], sources: [2, 3, 4],
        rows: [['Warm-up', 'Time since switching on', 'A cold group absorbs heat.'], ['Recipe', 'Grams in and out, plus elapsed time', 'A longer drink can taste different even at the same temperature.'], ['Recovery', 'Time between the two brews', 'A rushed refill changes the starting conditions.']],
      },
      build: {
        reason: 'The 8-inch-wide case fits narrow spaces, provided the handle and wand can move freely.', buyerMeaning: 'Measure with the grinder, scale and pitcher in place.',
        title: 'Three clearances to check', columns: ['Location', 'Reference', 'Check at home'], sources: [1, 2, 3],
        rows: [['Front edge', 'About 14.2 inches with handle on the European test unit', 'Keep the handle out of a busy walkway.'], ['Right side', 'Rotating steam wand', 'Leave room to tip a pitcher and reach the knob.'], ['Drip tray', 'Double spouts over a removable tray', 'Stack the scale and cup before choosing a tall mug.']],
      },
      features: {
        reason: 'Pressure is preset, temperature cycles and you decide when to stop the pump.', buyerMeaning: 'The switches give you direct control over timing.',
        title: 'What the controls tell you', columns: ['Part', 'What it does', 'What remains unknown'], sources: [1, 2, 3],
        rows: [['Brew light', 'Indicates readiness at the thermostat', 'Temperature inside the coffee bed'], ['Overpressure valve', 'Limits brew pressure', 'Pressure during this particular extraction'], ['Brew switch', 'Starts and stops the pump', 'Drink weight until you measure it']],
      },
      value: {
        reason: 'The best reason to choose the E24 is to start with a factory brass boiler.', buyerMeaning: 'Moving from a working Classic buys little extra automation.',
        title: 'What should the next purchase change?', columns: ['Current problem', 'First option', 'Reason'], sources: [1, 3, 7, 10],
        rows: [['Grinder skips the setting you need', 'Finer adjustment', 'Brass cannot slow a fast grind.'], ['Second cup varies', 'Test the interval between shots', 'It costs a little time and no parts.'], ['Milk drinks pile up', 'A separate steam boiler', 'That lets you work on two jobs together.']],
      },
    }),
    alternatives: [
      { name: 'Gaggia Classic Evo Pro', href: path('gaggia-classic-evo-pro'), reason: 'Compare a used example with a documented boiler history.' },
      { name: 'Profitec GO', href: path('profitec-go'), reason: 'Choose a brew temperature at the front panel.' },
      { name: 'Gaggia Classic GT', href: path('gaggia-classic-gt'), reason: 'Steam and pull a shot at the same time.' },
    ],
    article: {
      sources,
      methodology: '<p>Coffeedant did not bench-test this machine. Gaggia North America supplies the US specifications and operating instructions. I compared Whole Latte Love’s retailer tests with Kaffeemacher’s independent European E24 measurements and checked owner accounts for everyday frustrations. The teams used different methods, and the European results cannot predict exact temperatures on a US unit.</p>',
      sections: [
        section('orientation', 'Choosing a Classic', 'Would I trade an Evo Pro for the E24?', `
          <p>Imagine the first espresso tastes just right. A minute later you’ve ground the same beans into the same basket and the next cup tastes sharp. It’s tempting to turn the grinder a click finer. On the Classic Pro E24 I’d leave it alone for one more round and change how long I wait between drinks.</p>
          <p>That’s why I’d keep a sound ${link('gaggia-classic-evo-pro', 'Classic Evo Pro')} if I wanted quicker mornings. Gaggia changed the boiler to brass and kept the thermostat, brew switch and single path from espresso to steam. For a first purchase, I like starting with the ${gaggia(1, 'factory brass E24')}. A working Classic owner already has most of what makes it enjoyable.</p>`),
        section('setup', 'Cold start', 'Why I’d leave the handle in while making breakfast', `
          <p>${gaggia(4, 'Ben Coleman at Whole Latte Love')} timed the first ready light at 90.5 seconds on the E24 and 71.3 seconds on the Evo Pro. If you’re deciding between those two machines, I’d ignore that 19-second difference. The heavy parts your coffee touches take longer to warm than the water that trips the thermostat.</p>
          <p>${gaggia(2, 'Gaggia’s US manual')} calls for running about 150 ml through the empty filter holder and leaving it in place to heat for a few minutes. Coleman suggests allowing closer to ten minutes overall. That leaves enough time to weigh beans, set out cups and make toast.</p>`),
        section('espresso', 'Temperature tests', 'How can one shot be steady and the next one cooler?', `
          <p>${gaggia(4, 'Whole Latte Love')} measured temperature inside a real puck during one E24 extraction. It started at 199.6 °F, peaked just above 202 °F and finished near 200 °F. I’d be happy with that result. Their older Evo trace came from a different measuring device, so I’d hesitate to put an exact number on the improvement from brass.</p>
          <p>${gaggia(3, 'Benjamin Hohlmann’s team at Kaffeemacher')} asked what happens across five doubles. After 15 minutes and 40 seconds of warm-up on their European E24, they pulled one double every minute. Temperature fell by 4.1 °C between the first two alone.</p>
          <p>Then they flushed for 7–8 seconds before the first pull and left 90–120 seconds between drinks. The first and second doubles came within 0.8 °C of each other. They changed two things together, so the table can’t tell us how much credit each deserves. It does give you a useful experiment if two cups from the same bag taste very different.</p>`),
        section('milk', 'Cappuccino', 'The wait before the pitcher matters more than steam speed', `
          <p>Coleman’s team heated 5 oz of milk from 42 °F to 140 °F in 24 seconds on both Classics. On the E24 they waited a minute for the steam light. On the Evo they started early, while the heater was still running. That’s enough of a difference that I wouldn’t promise a quicker latte on either machine from ${gaggia(4, 'those times')}.</p>
          <p>For one cappuccino, I’d choose a small pitcher and have the milk ready before opening the steam valve. ${gaggia(3, 'Kaffeemacher')} found the wand started strong and lost power after about 15–20 seconds, which made it harder to keep a large volume swirling.</p>`),
        section('workflow', 'Breakfast for two', 'Make the straight espresso before the latte', `
          <p>If one person drinks espresso and the other wants milk, hand over the straight shot first. Prepare the second espresso while the boiler recovers, then switch to steam once. Everyone gets a drink without waiting for the machine to come back down from steam temperature.</p>
          <p>If a late request for another coffee comes in, ${gaggia(2, 'page 20 of the E24 manual')} gives the cooling procedure. Water runs through the group into an empty cup with the filter holder removed. Allow for that water when checking the tank and tray.</p>`),
        section('build', 'Counter fit and care', 'Allow more than 9.5 inches of depth', `
          <p>${gaggia(1, 'Gaggia lists a 9.5-inch body depth')}. Kaffeemacher measured about 36 cm, or 14.2 inches, with the portafilter fitted to its European machine. I’d mark that extra space with tape and try walking past the counter. Also leave room for the handle to swing as you lock it in.</p>
          <p>After each milk drink, wipe the wand and briefly purge it as directed in ${gaggia(2, 'the cleaning instructions')}. Once the filter holder cools, rinse the basket and check the holes. It’s easier to spot a blocked hole in a clean basket than to diagnose tomorrow’s uneven pour.</p>`),
        section('features', 'Reading the controls', 'A 15-bar pump and a 9-bar valve can share a spec sheet', `
          <p>The numbers describe different parts. Gaggia lists the pump’s rating at 15 bar and the US overpressure valve setting at 9 bar. The valve limits pressure. The grind and resistance of the coffee bed still influence what happens during a pull. I wouldn’t buy pressure parts for a new US E24 based on the pump label.</p>
          <p>For an accessory purchase, check the locking tabs as well as the 58 mm diameter. ${gaggia(3, 'Kaffeemacher found')} the Gaggia handle’s tabs differed from a standard spare they tried. A basket that fits the handle tells you little about whether a whole new handle will lock into the group.</p>`),
        section('value', 'New or used', 'What a brass-boiler listing tells you', `
          <p>Ask for the original box label, purchase record and any repair invoice. ${cite('refresh-20261014', 'Gaggia sells the brass boiler separately')} for older Classics too. A professionally upgraded Evo can be a perfectly reasonable purchase, but I’d want to know who installed the part and who will service the machine.</p>
          <p>For a new US unit, look for <strong>Classic Pro E24</strong>, lead-free brass and 110–120 V together. The ${gaggia(10, '2023 Evo Pro')} looks very similar from the front. A picture of a steel case and three rocker switches won’t settle the question.</p>`),
        section('comparisons', 'Same family', 'Evo Pro, E24 or Classic GT?', `
          <p>The ${link('gaggia-classic-gt', 'Classic GT')} is the one I’d consider if I regularly had to leave a finished espresso cooling while I waited to steam milk. Its ${gaggia(7, 'second boiler and programmable shots')} change how breakfast runs. Check the depth first. The GT takes considerably more counter space.</p>
          ${comparisonTablesHtml('Gaggia Classic Pro E24', comparisons, 'Dimensions are width, depth and height in inches. Allow extra depth for the handle. Check the boiler history of any used Evo.')}`),
        section('ownership', 'Owner experience', 'Do you have to time every light?', `
          <p>I’d start with the manual and add a timed routine only if it solves something you can taste. ${gaggia(9, 'An E24 owner trying older Classic advice')} heard a range of suggestions, some involving elaborate switch sequences. Start by repeating a favorite coffee twice, weighing the output and noting the interval. That gives you a fair baseline before considering modifications.</p>
          <p>${gaggia(8, 'Another owner')} liked the steam from a stock E24 more than from a previous modified Pro. That experience is encouraging for someone buying a first machine. I’d still want to try my usual pitcher before paying for an upgrade on steam alone.</p>`),
        section('recommendations', 'Other options', 'Choose the change you’d notice every morning', recommendationCardsHtml([
          card('profitec-go', 'Profitec GO', 'Set the temperature', 'Choose a factory PID if you change coffees often and want to select a brew temperature.', true),
          card('gaggia-classic-gt', 'Gaggia Classic GT', 'Steam while brewing', 'Put two boilers to work when several people order milk drinks at once.'),
          card('breville-bambino', 'Breville Bambino', 'Quicker start', 'Consider a compact rapid-heating machine for rushed weekday breakfasts.'),
          card('gaggia-classic-evo-pro', 'Gaggia Classic Evo Pro', 'Used machines', 'Check the earlier generation and its boiler history before accepting a used offer.'),
        ])),
        section('faq', 'Before ordering', 'Gaggia Classic Pro E24 FAQ', faqHtml(questions(
          ['Why do I see both 3.5 and 3.68 oz for the boiler?', 'Gaggia North America lists 3.5 oz. Whole Latte Love reports 3.68 oz in its capacity comparison. I use Gaggia’s published figure for the US machine.'],
          ['Does the brew light tell me when to stop a shot?', 'No. Stop the pump with the brew switch when you reach your preferred yield. A small scale helps you repeat it.'],
          ['Will my coffee grinder work?', 'For the traditional double basket, look for small adjustments in the espresso range. A grinder that jumps straight from a trickle to a gush makes this machine hard to learn.'],
          ['Is the portafilter included?', 'Yes. Gaggia specifies a stainless steel 58 mm handle. Check which baskets a used seller still has.'],
          ['Do I need to buy a tamper on day one?', 'Gaggia lists a plastic tamper in the US package. I’d try it first, then choose a replacement to suit the basket you actually keep.'],
          ['Can I make an Americano?', 'Yes. Add hot water to your espresso. A kettle is handy when another person is about to brew and you want to leave the boiler alone.'],
        ))),
      ],
      finalTitle: 'The second cup decides it for me',
      finalVerdict: ['If the first person can sit down with an espresso while you get the second basket ready, I’d buy the E24 and a good grinder. That little pause is useful to the boiler, too.', 'If everyone wants to sit down together with a hot cappuccino, the upgrade I’d save for is a separate steam boiler. Trading one single-boiler Classic for another leaves the same queue.'],
    },
  };
}

export function applyManualDecember(review: MachineReviewData): MachineReviewData {
  if (review.slug === path('flair-classic') && review.productId === 'CD-EM-000161') return flairClassic(review);
  if (review.slug === path('gaggia-classic-evo') && review.productId === 'CD-EM-000172') return gaggiaE24(review);
  return review;
}
