const internalHref = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';

type Pair = [string, string];
type Triple = [string, string, string];
type Row = [string, string, string, string];
type Evidence = [string, string, number[], ...Row[]];

const standard = '/espresso-machine/breville-bambino-bes450/';
const express = '/espresso-machine/breville-barista-express-bes870xl/';
const classic = '/espresso-machine/gaggia-classic-evo/';
const boiler = '/espresso-machine/breville-dual-boiler-bes920xl/';
const plusUS = 'https://www.breville.com/en-us/product/bes500?sku=BES500BTR1BUS1';
const guide = 'https://assets.breville.com/BES500/BES500_USCM_IB_Y25_LR.pdf';

function evidence(review: Review, records: Triple[]) {
  const sources = records.map(([label, href, note], index) => ({
    id: review.article.sources[index]?.id ?? 'bes500-source-' + (index + 1), label, href, note,
  }));
  const cite = (n: number, label: string) => '<a href="#' + sources[n - 1].id + '">' + label + '</a>';
  const sections = (copy: Record<string, Triple>) => review.article.sections.map(section => {
    if (!copy[section.id]) return section;
    const [eyebrow, title, html] = copy[section.id];
    return { ...section, eyebrow, title, html };
  });
  // This review has its own four-column tables, with different keys for each dimension.
  const evaluation = (disclosure: string, data: Record<ReviewDimensionId, Evidence>): Review['evaluation'] => ({
    ...review.evaluation,
    basis: { ...review.evaluation.basis, disclosure },
    dimensions: review.evaluation.dimensions.map(d => {
      const [reason, buyerMeaning, ids, ...cells] = data[d.id];
      const { columns, caption } = d.deepDive.table;
      return {
        ...d, reason, buyerMeaning, evidenceStatus: reason, sourceIds: ids.map(n => sources[n - 1].id),
        deepDive: {
          title: d.label + ' on the Bambino Plus',
          intro: [],
          table: {
            columns, caption,
            rows: cells.map(row => Object.fromEntries(columns.map(({ key }, i) => [key, row[i]]))),
          },
        },
      };
    }),
  });
  return { cite, sources, sections, evaluation };
}

const faq = (items: Pair[]) => '<div class="review-faq-list">' + items.map(([q, a]) =>
  '<article class="review-faq-item"><h3>' + q + '</h3><p>' + a + '</p></article>'
).join('') + '</div>';

const cards = (items: Row[]) => '<div class="review-recommendation-grid" data-commerce-ready="true">' +
  items.map(([path, name, kicker, text]) => `
    <article class="review-recommendation-card">
      <p class="review-recommendation-kicker">${kicker}</p>
      <h3>${name}</h3><p>${text}</p><a href="${internalHref(path)}">Read the ${name} review <span aria-hidden="true">→</span></a>
    </article>`).join('') + '</div>';

export function applyBambino10(review: Review): Review {
  if (review.slug !== '/espresso-machine/breville-bambino/') return review;
  const disclosure = 'Coffeedant researched the US BES500 without testing a machine. I compared Breville’s instructions with espresso and milk trials from Tom’s Guide, GearLab, Serious Eats and Kaffeemacher, plus long-term owner accounts.';
  const { cite, sources, sections, evaluation } = evidence(review, [
    ['Breville US, Bambino Plus in Black Truffle', plusUS, 'US model BES500BTR1BUS1. Milk presets, 54 mm portafilter, ThermoJet and store price on December 15, 2026.'],
    ['Bambino Plus US instruction book', guide, 'Y25 edition. See pages 11–16 for basket sizes, preinfusion, programming volume and the separate milk controls.'],
    ['Bambino Plus support', 'https://www.breville.com/en-us/producthub/bes500', 'US product registration and service help for BES500.'],
    ['Breville US warranty terms', 'https://www.breville.com/en-us/support/warranty', 'Check the seller and proof of purchase when comparing used, open-box and new machines.'],
    ['Breville US, BES500 parts', 'https://www.breville.com/en-us/shop/espresso/parts/bes500', 'Start here to identify missing parts for the Plus.'],
    ['Breville US, standard Bambino BES450', 'https://www.breville.com/en-us/product/bes450', 'Manual steam, coffee preparation and the December 15, 2026 price for the base model.'],
    ['Standard Bambino US instruction book', 'https://assets.breville.com/BES450/BES450_USCM_IB_M26_LR.pdf', 'M26 edition. The dedicated hot water button helps distinguish it from the Plus.'],
    ['Gaggia Classic E24', 'https://www.gaggia.com/manual-machines/new-classic-e24/', 'The alternative with a brass boiler and a conventional steam wand.'],
    ['Breville US, Barista Express BES870', 'https://www.breville.com/en-us/product/bes870', 'Integrated grinder, manual milk and December 15, 2026 comparison price.'],
    ['Jesse Raub at Serious Eats', 'https://www.seriouseats.com/breville-bambino-plus-review-8412244', 'Updated December 12, 2025. The team tried the nine heat and foam combinations and described how to mix the foam back into the milk.'],
    ['Lesley Robinson at GearLab', 'https://www.techgearlab.com/reviews/kitchen/espresso-machine/breville-bambino-plus', 'The review reports dose, output, average time and the limits of the automatic setting for a dry cappuccino.'],
    ['Coffee Kev on the Sage Bambino Plus', 'https://www.youtube.com/watch?v=2aIJAY3SJuU', 'Long-term UK review from November 2023. For US accessories and button commands, see the BES500 manual.'],
    ['Erin Bashford at Tom’s Guide', 'https://www.tomsguide.com/home/home-appliances/breville-sage-bambino-plus-review', 'Her light roast, three grinders, automatic steaming of 200 ml and difficulty positioning a pitcher for manual steam.'],
    ['Arne Preuss at Coffeeness', 'https://www.coffeeness.de/en/breville-bambino-plus-review/', 'The lightweight body shifted when he unlocked the portafilter.'],
    ['Shieldsymontoya on r/espresso', 'https://www.reddit.com/r/espresso/comments/1j428zl/newbies_youll_be_happy_with_the_breville_bambino/', 'Moving from a bean-to-cup machine to the Plus with an Encore ESP.'],
    ['Bambino Plus budget discussion on r/espresso', 'https://www.reddit.com/r/espresso/comments/1bmu33b/how_good_is_the_bambino_plus/', 'New buyers asking what to leave in the budget for grinding.'],
    ['Singletrack World, Sage Bambino discussion', 'https://singletrackworld.com/forum/off-topic/before-i-buy-a-sage-bambino/', 'UK buyers weighing the convenience of automatic milk. The discussion covers both versions.'],
    ['Breville Dual Boiler US manual', 'https://assets.breville.com/BES920/BES920_USCM_IB_Y23_LR.pdf', 'The BES920 lets you set the brew temperature and steam independently.'],
    ['Gaggia US, Classic E24 instructions', 'https://www.gaggia.com/app/uploads/2023/10/6420-010-43466-MANUAL-GAG.-CLASSIC-E24-USA-Rev-00-6.pdf', 'Brew and steam switches on the single-boiler alternative.'],
    ['Kaffeemacher tests the Sage Bambino Plus', 'https://kaffeemacher.de/en/blogs/coffee-knowledge/sage-bambino-plus-espresso-machine-in-test', 'European machine. Temperature variation during extraction, comparison of baskets, middle milk settings, width and tray capacity in use.'],
    ['yyf_ice tries a lighter roast', 'https://www.reddit.com/r/espresso/comments/1g30i3w/finally_tried_light_roast_on_my_bambino_plus/', 'An 18 g dose and roughly 55 g of espresso intended for a latte. The owner also changed the warm-up sequence.'],
    ['driven20 on lighter espresso', 'https://www.reddit.com/r/espresso/comments/1uliecp/light_roast_101_bambino_plus/', 'An owner describes a longer pour and adjusting it by taste.'],
    ['Breville US, Dual Boiler BES920', 'https://www.breville.com/en-us/product/bes920', 'Machine-only price on December 15, 2026. Dual boilers allow brewing and steaming at once.'],
    ['Breville US, Bambino Plus photograph', 'https://www.breville.com/en-us/product/bes500', 'Breville’s stainless BES500 product view is used to show the two milk controls. The linked US offer is Black Truffle.'],
  ]);
  const quick: Pair[] = [
    ['Is this the Bambino or the Bambino Plus?', 'This review covers the Plus BES500. The standard Bambino is BES450 and has a manual wand without the milk temperature and foam controls.'],
    ['Is it good enough for milk drinks?', 'Yes. It handles the heating and foaming for a latte or cappuccino. Give the jug a swirl to bring the foam and liquid together before pouring.'],
    ['Can it pull light roasts?', 'Yes, with a grinder fine enough for the coffee. You can change how long the grounds soak and how much espresso you collect. Brew temperature is fixed.'],
    ['Does it include a grinder?', 'The standalone Plus needs a separate grinder for whole beans. Use a dual-wall basket if you’re starting with ground coffee.'],
    ['How soon can I start steaming?', 'Finish the espresso first. The machine switches to steam in seconds, then needs time to heat the milk.'],
    ['What did the Plus cost over the base model?', 'The difference at Breville US was $150 on December 15, 2026. Compare the two with the same grinder in your budget.'],
  ];
  const facts: Pair[] = [
    ['US offer', 'Black Truffle BES500BTR1BUS1'],
    ['Coffee', '54 mm stainless steel handle, single-wall and dual-wall baskets'],
    ['Double basket', '16–19 g in Breville’s instructions'],
    ['Milk', 'Three temperatures, three foam levels and a manual option'],
    ['Heating', 'ThermoJet with a fixed brew temperature'],
    ['Shot controls', 'Two programmable volumes and manual preinfusion'],
    ['Water', 'Removable 64 fl oz rear tank'],
  ];
  return {
    ...review, updated: '2026-12-15',
    image: 'https://assets.breville.com/BES500/BES500USCM_CAROUSEL2.png',
    imageAlt: 'Breville Bambino Plus BES500 in stainless steel with separate milk temperature and foam controls',
    title: 'Breville Bambino Plus Review – The Temperature Button Is for Milk',
    description: 'How well does the BES500 handle a light roast? Compare one reviewer’s results with three grinders and see what the Plus does for your morning latte.',
    verdictLabel: 'For the latte drinker who wants to dial in the espresso',
    verdict: 'I’d buy the Breville Bambino Plus for someone who likes getting the espresso just right and would happily leave the milk to the machine. You can pick a warmer latte or a thicker cap of foam. You can’t turn up the brew temperature for a light roast. If the Plus would leave you short of money for a good grinder, I’d take the standard Bambino and learn to steam by hand.',
    assessment: 'The BES500 can make a satisfying light-roast shot with the right grinder. Automatic milk is the reason I’d pay extra for the Plus.',
    author: { ...review.author, note: 'I wanted to know why one reviewer was delighted with a light roast while another team wouldn’t recommend the Plus for straight espresso. Their milk results were much closer.' },
    price: { ...review.price, label: 'US Black Truffle BES500', numeric: '', msrp: 'Check price', typical: 'Allow for a grinder if you buy whole beans', checked: 'December 15, 2026' },
    links: [
      { label: 'Check the Black Truffle Bambino Plus at Breville', href: plusUS, primary: true, note: 'US BES500BTR1BUS1, machine only' },
      { label: 'Check the standard Bambino at Breville', href: sources[5].href, note: 'BES450 with manual steam' },
    ],
    facts: facts.map(([label, value]) => ({ label, value })),
    quickAnswers: quick.map(([question, answer]) => ({ question, answer })),
    bestFor: ['Lattes and cappuccinos on most mornings', 'A kitchen that already has an espresso grinder', 'Two people who like different amounts of foam'],
    avoidIf: ['You want to choose brew temperature for each coffee', 'You need to steam while pulling the shot', 'The Plus would use up your grinder budget'],
    pros: ['Temperature and foam adjust independently', 'The last milk settings carry over to tomorrow', 'You can stop the espresso by hand and save a volume'],
    cons: ['No control for hotter brew water', 'The automatic rinse fills a shallow tray', 'Limited wand movement when steaming manually'],
    alternatives: [
      { name: 'Bambino BES450', href: standard, reason: 'Leave more money for a grinder and learn the wand yourself.' },
      { name: 'Barista Express', href: express, reason: 'Start with a built-in grinder and manual steam.' },
      { name: 'Dual Boiler', href: boiler, reason: 'Set brew temperature and steam during the shot.' },
    ],
    evaluation: evaluation(disclosure, {
      espresso: ['Bashford found a light roast she enjoyed, with a noticeable difference between grinders.', 'If a shot runs fast, check how fine your grinder can go before replacing the machine.', [2, 11, 13, 20, 21],
        ['House blend', 'Try 18 g in the single-wall double.', 'Start near 36 g of espresso.', 'Change the grind if the pour runs away.'],
        ['Light roast', 'Warm the handle, then use the same dry dose.', 'Taste a slightly longer shot next to the first.', 'Stop sooner if the extra liquid leaves a dry finish.'],
        ['Preground decaf', 'Choose a dual-wall basket.', 'Make enough to taste before adding milk.', 'Change the stopping point to suit your cup.']],
      milk: ['The jug sensor brings automatic steaming within reach of a new latte maker.', 'The last swirl before pouring makes a visible difference.', [1, 2, 10, 11, 13, 20],
        ['Latte', 'Start in the middle on both controls.', 'A layer of thick foam sitting on top', 'Swirl the jug and lower foam one step next time.'],
        ['Cappuccino', 'Keep the same heat and increase foam.', 'GearLab found very dry froth harder to achieve.', 'Try manual steam if you like a stiff cap.'],
        ['Plant milk', 'Begin with a cold carton and the supplied jug.', 'Different brands expand differently.', 'Adjust foam first and keep the temperature unchanged.']],
      workflow: ['The controls remember the last automatic milk choices.', 'One regular drink is particularly easy to repeat.', [2, 11, 13],
        ['Before work', 'The heater comes up quickly.', 'Grinding and warming the handle still take time.', 'Put the scale and coffee within reach.'],
        ['Second cup', 'The wand purges into the tray.', 'A second rinse can leave little room.', 'Check the float before starting over.'],
        ['Manual milk', 'The wand pivots vertically.', 'The handle crowded Bashford’s jug.', 'Finish the shot and clear the handle before steaming.']],
      build: ['The narrow case leaves space for a grinder but can shift as you twist the handle.', 'Plan for a hand on the machine during basket changes.', [1, 11, 14, 20],
        ['Counter', 'Kaffeemacher measured 19.5 cm across the Sage version.', 'An espresso grinder adds width.', 'Breville’s US dimensions list the axes differently.'],
        ['Tray', 'The sensor needs contact with the jug.', 'Keep the surface clear.', 'The number of drinks between emptyings depends on rinsing.']],
      features: ['Manual shot control is the way to experiment with a longer pour.', 'Choose the Plus for milk adjustments if you’re happy with a fixed brew setting.', [1, 2, 7, 18],
        ['Milk Temp', 'Select Warm, Ideal or Hot.', 'Only the jug is affected.', 'Two people who like their lattes at different temperatures'],
        ['Manual extraction', 'Hold a cup button for preinfusion.', 'You watch the pour and stop it.', 'Someone trying a different coffee each week'],
        ['Saved volume', 'The two cup buttons can be reprogrammed.', 'The same volume can give a different weight.', 'A daily drinker using one blend']],
      value: ['The $150 difference on December 15 bought a way out of hand steaming.', 'Protect the grinder budget if espresso is your first priority.', [1, 6, 9, 13],
        ['Grinder already owned', 'Automatic stopping at the chosen milk heat', 'Wipe the wand after every pitcher.', 'A good use of the premium for a regular latte.'],
        ['Buying both parts', 'A separate brewer and grinder', 'Budget for both before ordering.', 'The base Bambino frees up money for finer adjustment.'],
        ['Mostly straight espresso', 'The milk controls get little use.', 'Both versions need basket preparation.', 'Consider the BES450 first.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The European Sage trial used different baskets from the current US kit. There was no shared coffee, grinder or temperature protocol across reviews. I treated those results as separate examples and used the US Y25 manual for operating instructions. The owner reports leave service life uncertain.</p>',
      sections: sections({
        orientation: ['Plus or standard', 'Two small buttons tell you which Bambino you’re buying', `
          <p>Look to the right of the steam button in ${cite(24, 'Breville’s photo of the stainless Plus')}. The upper control picks the temperature of the milk. The lower one changes how much foam you get. Those two rows of lights are the easiest way to recognize a BES500 when a seller calls both machines a Bambino.</p>
          <p>The ${cite(1, 'US Black Truffle version')} linked here is BES500BTR1BUS1. The <a href="${internalHref(standard)}">standard Bambino BES450</a> has a separate hot water button and leaves the pitcher in your hands. Both models take a 54 mm handle. Neither offers a selector for the temperature of the water going through the coffee.</p>
          <p>That’s a useful distinction if you’ve been trying to make a hot latte and a less sour light-roast espresso. One press can take care of the first request. For the second, the grinder deserves a closer look.</p>`],
        setup: ['Room for a grinder', 'Check the basket that comes out of the box', `
          <p>The ${cite(2, 'current US manual')} shows the two-cup single-wall basket already fitted. That’s the one I’d keep for fresh beans from an espresso grinder. Older reviews can show a pressurized basket instead. Breville also supplies those dual-wall baskets in the US, and they make a useful fallback for preground coffee.</p>
          <p>For a first double, try 18 grams within Breville’s 16–19 g range. Warm the handle and basket with hot water and dry them before grinding. You need space for a scale under the spouts and enough room alongside the machine to fill and tamp the handle. ${cite(14, 'Arne Preuss')} found the case light enough to slide when he twisted the handle out.</p>
          <p>A precise fit is worth checking in person. Breville US lists 11.9 × 7.4 × 14.3 inches as width, depth and height. ${cite(20, 'Kaffeemacher')} measured the European Sage at 19.5 cm wide, about 7.7 inches, and ${cite(13, 'Tom’s Guide')} lists 7.6 inches first. If an inch decides the purchase, ask for an actual side-to-side measurement with room for your hand.</p>`],
        workflow: ['First coffee', 'Three seconds to heat, then a pitcher of milk', `
          <p>Breville’s three seconds cover the ThermoJet heater. Run the short group rinse in the instructions, lock in the prepared basket and pull the shot. Then steam. ${cite(13, 'Erin Bashford')} found she could switch to the wand within a few seconds of the espresso finishing.</p>
          <p>Her 200 ml of milk took 70 seconds on automatic steam. ${cite(11, 'Lesley Robinson’s team at GearLab')} got latte milk and cappuccino foam in under a minute, without specifying the same volume and finishing temperature. I’d allow roughly a minute for that part of breakfast and a little more for a larger jug.</p>
          <p>Automatic steaming buys you a free hand. Stay at the machine while it runs, clear the spent grounds and rinse the basket for the next person. You’ll still make espresso and milk one after the other.</p>`],
        espresso: ['Bambino Plus and light roast', 'What changed when one reviewer tried three grinders?', `
          <p>Yes, the Bambino Plus can make a light roast worth drinking on its own. ${cite(13, 'Bashford at Tom’s Guide')} liked a 25-second extraction with hers. She reported 36.1 grams in the cup using a Comandante C40 MK4 or a Eureka Mignon Specialita. With a Dose Control Pro, the shot ran through in about 15 seconds even after she adjusted the inner burr.</p>
          <p>She liked those quicker shots too. The reason I’d favor the other grinders for her coffee is that they gave her a choice. Breville’s Milk Temp button couldn’t have slowed that pour.</p>
          <p>${cite(11, 'GearLab')} reported 34 grams out from 19 grams of grounds and a 25-second average. That sounds close to Bashford’s result, but her starting dose is missing and the two tests used different setups. A matching time alone tells you little about how strong the next cup will be.</p>
          <p>The sharpest disagreement comes from ${cite(20, 'Kaffeemacher’s European test')}. The team disliked the espresso even after replacing the supplied pressurized basket with a single-wall one. It recorded an initial water temperature of at least 98°C followed by a drop below 85°C. That’s one Sage test, with no matching measurements for the Black Truffle unit here. It does explain why I’d hesitate to recommend the Plus to someone who wants to tune brewing heat by the degree.</p>
          <p>For a light coffee that tastes too sharp, try a modest change first. Start at 18 grams in and around 36 out. Keep the grind and dose steady and let the next shot run to 42 grams. Stop with the flashing cup button. If the extra liquid rounds out the flavor, keep going a little further next time. If it leaves a drying finish, shorten the pour. Those weights are my suggested comparison.</p>`],
        milk: ['Automatic frothing', 'Start in the middle and swirl before you pour', `
          <p>Milk is where the reviewers came much closer to agreement. Even the Kaffeemacher team that criticized the espresso liked the automatic foam for latte art. Its starting point was the middle temperature and middle foam setting. That leaves you a step to move in either direction.</p>
          <p>Fill the supplied steel jug with cold milk between its marks, rest it on the tray sensor and lower the wand fully with the tip submerged. Press Steam. When it stops, lift the wand to remove the jug, wipe the wand and return it to the tray for the automatic purge.</p>
          <p>${cite(10, 'Jesse Raub’s team at Serious Eats')} tried all nine combinations. They found the foam could gather in a patch at the surface. A good swirl blends it back into the milk so the first and last parts of the pour have a similar texture.</p>
          <p>Bashford’s automatic milk was thicker than she wanted in a flat white. GearLab wanted more stiffness for a very dry cappuccino. Both can be true. I’d choose the Plus for the drinks between those extremes. If you take over by hand, the wand only pivots up and down. Bashford found she needed to remove the coffee handle for enough room to angle her jug.</p>`],
        cost: ['The $150 difference', 'Will automatic milk leave enough for a grinder?', `
          <p>On December 15, 2026, Breville US displayed ${cite(1, '$399.95 for the Plus')}, ${cite(6, '$249.95 for the standard Bambino')} and ${cite(9, '$549.95 for the Barista Express')}. Add a $150 grinder to the Plus and you’re at the Express price. That’s a break-even calculation. Put the actual grinder you want into the comparison.</p>
          <p>I’d take the Plus if the grinder is already on the counter and somebody steams milk every day. If you’re buying both from scratch, the standard machine gives you another $150 to spend on grind adjustment or a scale. The ${cite(23, 'Dual Boiler')} costs considerably more. Its ${cite(18, 'controls')} let you pick a brew temperature and use the steam wand while the espresso pours.</p>
          <div class="review-table-wrap" role="region" aria-label="Bambino Plus price comparison" tabindex="0"><table class="review-table">
            <caption>Breville US prices on December 15, 2026, before tax or delivery</caption>
            <thead><tr><th scope="col">Machine</th><th scope="col">Store price</th><th scope="col">Why choose it?</th></tr></thead>
            <tbody>
              <tr><th scope="row">Bambino Plus BES500</th><td data-label="Store price">$399.95</td><td data-label="Why choose it?">You want automatic steam with your own grinder.</td></tr>
              <tr><th scope="row"><a href="${internalHref(standard)}">Bambino BES450</a></th><td data-label="Store price">$249.95</td><td data-label="Why choose it?">Take charge of the pitcher and save the difference.</td></tr>
              <tr><th scope="row"><a href="${internalHref(express)}">Barista Express BES870</a></th><td data-label="Store price">$549.95</td><td data-label="Why choose it?">Start with a grinder in the machine.</td></tr>
              <tr><th scope="row"><a href="${internalHref(boiler)}">Dual Boiler BES920</a></th><td data-label="Store price">$1,599.95</td><td data-label="Why choose it?">Set brew temperature and steam while the coffee pours.</td></tr>
            </tbody>
          </table></div>
          <details class="review-comparison-details">
            <summary><span class="review-details-label">Details</span><span class="review-details-description">Compare coffee and steam controls</span></summary>
            <div class="review-table-wrap" role="region" aria-label="Bambino Plus controls and alternatives" tabindex="0"><table class="review-table review-table-detailed">
              <caption>Where the manual work goes on each machine</caption>
              <thead><tr><th scope="col">Model</th><th scope="col">Grinding</th><th scope="col">Coffee</th><th scope="col">Milk</th></tr></thead>
              <tbody>
                <tr><th scope="row">Bambino Plus</th><td data-label="Grinding">Separate grinder</td><td data-label="Coffee">54 mm, programmable volume and manual stop</td><td data-label="Milk">Temperature and foam presets or hand steaming after the shot</td></tr>
                <tr><th scope="row"><a href="${internalHref(standard)}">Bambino</a></th><td data-label="Grinding">Separate grinder</td><td data-label="Coffee">54 mm and a dedicated hot water button</td><td data-label="Milk">Hold and tilt the pitcher after brewing</td></tr>
                <tr><th scope="row"><a href="${internalHref(express)}">Barista Express</a></th><td data-label="Grinding">Built-in conical burrs</td><td data-label="Coffee">54 mm handle, manual tamp and pressure gauge</td><td data-label="Milk">Manual steam after espresso</td></tr>
                <tr><th scope="row"><a href="${internalHref(boiler)}">Dual Boiler</a></th><td data-label="Grinding">Separate grinder</td><td data-label="Coffee">58 mm, adjustable brew temperature and preinfusion</td><td data-label="Milk">Dedicated steam boiler and manual wand</td></tr>
              </tbody>
            </table></div>
          </details>`],
        ownership: ['The drip tray', 'Where the rinse water goes', `
          <p>Every automatic purge needs somewhere to land. Kaffeemacher filled the tray after two or three shots with extra flushes. GearLab preferred emptying it every time. Check the float before you start a second round, especially if you ran water through the handle to warm it.</p>
          <p>After 200 extractions, alternating cup lights call for the group cleaning cycle. The ${cite(2, 'US instructions')} describe a separate procedure for scale. Keep the cleaning disc with the tablets, and check the back of the tank for the quick instructions that ${cite(10, 'Serious Eats')} found helpful.</p>
          <p>On a used BES500 I’d ask for a demonstration with the original jug on the tray. Check that steaming stops on its own and that the wand purges when lowered. Compare the price of ${cite(5, 'missing accessories')} with the saving, then confirm the seller’s return policy and any ${cite(4, 'warranty coverage')}.</p>`],
        owners: ['Everyday recipes', 'How far would you stretch an 18-gram dose?', `
          <aside class="review-community-evidence" aria-labelledby="ownership-reddit-title"><h3 id="ownership-reddit-title">Three Bambino Plus owners on r/espresso</h3>
            <ul><li>yyf_ice enjoyed a light-roast latte made with about 55 g of espresso from 18 g of coffee. The pour took roughly 35 seconds and the owner had warmed the equipment first.</li>
            <li>driven20 also preferred a longer pour with light coffees and suggested shortening it when the drink began to taste dry.</li>
            <li>Shieldsymontoya switched from a fully automatic machine to the Plus and a Baratza Encore ESP. After a few attempts, dialing in the shot became part of the appeal.</li></ul>
          </aside>
          <p>${cite(21, 'The longer recipe')} is especially interesting because the destination was a latte. A 55 g pour leaves less room for milk than a 36 g double in the same cup. Taste a spoonful before adding milk, then try the finished drink. If you love it with milk, that’s a perfectly good reason to keep the recipe.</p>`],
        faq: ['Button combinations', 'Breville Bambino Plus questions', faq([
          ['Will it remember my milk settings?', 'Yes. It starts with the most recent foam and temperature selections. Check both rows of lights if someone else made the last cup.'],
          ['How do I control preinfusion?', 'Press and hold one cup button while the grounds soak. Release it to start extraction, then press the flashing button to stop.'],
          ['How do I save a different double?', 'Hold both cup buttons for two seconds until they flash. Press the two-cup button to start and again to stop. The machine stores that volume.'],
          ['Is the double button set to 60 grams?', 'Breville describes approximately 60 milliliters. Crema takes up space, so a scale can show a very different number in grams.'],
          ['Can I dispense hot water for an Americano?', 'With the machine ready, lift the wand over the tray and use 1 Cup and Milk Foam together. Hot water comes from the wand. Press 1 Cup to stop. The standard Bambino has a dedicated hot water control.'],
          ['Does steam stop automatically if I hold the jug?', 'In manual texturing mode you stop the steam yourself. The automatic setting needs the supplied jug on the sensor with the wand lowered.'],
        ])],
        related: ['Other ways to make coffee', 'Choose the control you’ll use every morning', cards([
          [standard, 'Bambino BES450', 'Manual milk', 'Learn to steam and put more of the budget toward the grinder.'],
          [express, 'Barista Express', 'Integrated grinder', 'Keep hand tamping and get grinder and brewer in one case.'],
          [classic, 'Gaggia Classic E24', 'Brass boiler', 'Work with a traditional wand and switch from brewing to steam yourself.'],
          [boiler, 'Breville Dual Boiler', 'Adjustable temperature', 'Choose a brew setting for the coffee you bought and steam at the same time.'],
        ])],
      }),
      sources,
      finalTitle: 'Decide where you want to spend that $150',
      finalVerdict: ['Picture the last coffee you made at home. If the shot was good and the milk came out bubbly or too hot, the Plus gives you two useful buttons to try tomorrow. If the espresso ran through in 15 seconds and tasted thin, I’d start at the grinder.', 'For a household that wants a dependable pitcher of milk while learning espresso, I’d choose the Plus. For someone buying it mainly to experiment with straight shots, I’d put the first extra dollars toward a grinder and the next ones toward adjustable brew temperature.'],
    },
    video: { ...review.video, note: 'Coffee Kev discusses nearly four years with the UK Sage Bambino Plus. For US controls and accessories, use Breville’s BES500 instructions.' },
  };
}
