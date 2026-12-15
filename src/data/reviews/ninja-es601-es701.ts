import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], ...Triple[]];
const path = (slug: string) => '/espresso-machine/' + slug + '/';
const premier = 'ninja-luxe-cafe-premier-es601';
const pro = 'ninja-luxe-cafe-pro-es701';
const mini = 'ninja-luxe-cafe-mini-es301';
const plus = 'ninja-luxe-cafe-mini-plus';
const usPremier = 'https://www.sharkninja.com/ninja-luxe-cafe-premier-3-in-1-espresso-coffee-cold-brew/ES601.html?dwvar_ES601_color=d2d7dd';
const usPro = 'https://www.sharkninja.com/ninja-luxe-cafe-pro-4-in-1-espresso-coffee-cold-brew-hot-water/ES701.html';
const usMini = 'https://www.sharkninja.com/ninja-luxe-cafe-mini-espresso-machine/ES301.html?dwvar_ES301_color=000000';
const usPlus = 'https://www.sharkninja.com/ninja-luxe-cafe-mini-plus-autofroth-espresso-machine/ES351.html';
const guidePremier = 'https://manuals.plus/ninja/luxe-cafe-es600-series-espresso-machine-manual';
const guidePro = 'https://manualsfile.com/product/k5jqhj9q8o3.html';
const questions = (pairs: Pair[]) => pairs.map(([question, answer]) => ({ question, answer }));
const facts = (pairs: Pair[]) => pairs.map(([label, value]) => ({ label, value }));
const card = (slug: string, title: string, kicker: string, text: string) => ({
  href: path(slug), title, kicker, text, linkLabel: 'Read the ' + title + ' review',
});
const alternatives = (rows: ComparisonInput[]) => rows.flatMap(row =>
  row.href ? [{ name: row.name, reason: row.quickDecision, href: row.href }] : []
);

function evidence(review: Review, entries: Triple[]) {
  const sources = entries.map(([label, href, note], index) => ({
    id: review.article.sources[index]?.id ?? review.slug.split('/')[2] + '-source-' + (index + 1), label, href, note,
  }));
  const cite = (index: number, phrase: string) => '<a href="#' + sources[index - 1].id + '">' + phrase + '</a>';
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
  const sections = (copy: Record<string, Triple>) => review.article.sections.map(s => {
    if (!copy[s.id]) return s;
    const [eyebrow, title, html] = copy[s.id];
    return { ...s, eyebrow, title, html };
  });
  return { sources, cite, sections, evaluation };
}

function refreshPremier(review: Review): Review {
  const disclosure = 'Coffeedant did not brew on the ES601. I compared Ninja’s US instructions with the drinks Danielle Abraham and Camryn Rabideau made, a UK Premier test and reports from two owners using the grinder daily or over several months.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['SharkNinja US, stainless Premier ES601', usPremier, 'The exact 120 V US kit, 25-position grinder and brewing modes.'],
    ['Ninja US Premier support', 'https://support.sharkninja.com/product/ninja-luxe-caf%C3%A9/01tHs00000D0UXfIAN', 'Model-specific support, warranty and replacement parts.'],
    ['SharkNinja direct US price for ES601', usPremier, 'Displayed December 15, 2026. No checkout or marketplace price inferred.'],
    ['Danielle Abraham at TechRadar', 'https://www.techradar.com/reviews/ninja-luxe-cafe', 'Her cold-pressed and hot-shot temperatures, timing, 2% milk, oat milk and cold foam results.'],
    ['Camryn Rabideau at Tom’s Guide', 'https://www.tomsguide.com/home/ninja-luxe-cafe-premier-series-espresso-machine-review', 'Several weeks of use, including cold-pressed coffee over ice and the texture of cold foam.'],
    ['Tom’s Coffee Corner tests the Luxe Café', 'https://www.youtube.com/watch?v=HSwZR_a4U7I', 'August 2024 guide to the portafilter, controls and drink sequence on an early machine.'],
    ['Sasha Muller at The Guardian', 'https://www.theguardian.com/thefilter/2026/aug/19/ninja-luxe-cafe-premier-coffee-machine-review', 'UK Premier test for changing grind between filter coffee and espresso. The US box contents differ.'],
    ['goodbye_oven and kencopen on r/NinjaLuxeCafe', 'https://www.reddit.com/r/NinjaLuxeCafe/comments/1ntl1wp/review_my_year_with_the_ninja_luxe_premier/', 'Two different accounts of grinder behavior over several months. Neither establishes a failure rate.'],
    ['planedrop on an early Premier', 'https://www.reddit.com/r/espresso/comments/1ejcrz5/ninja_luxe_cafe_premier_early_review/', 'Original r/espresso account of learning to use the machine.'],
    ['A three-month Luxe Café report', 'https://www.reddit.com/r/NinjaLuxeCafe/comments/1ilp7rx/my_3_month_review_of_the_ninja_luxe_cafe/', 'A second owner’s perspective on living with the machine.'],
    ['Luxe Café owner discussion', 'https://www.reddit.com/r/NinjaLuxeCafe/comments/1wa2zvp/how_is_your_experience_with_the_machine_so_far/', 'Mixed experiences across the range. Check the model before applying advice to an ES601.'],
    ['SharkNinja’s included parts', usPremier, 'The US stainless package lists a double basket, Luxe basket, funnel and assisted tamper.'],
    ['US Premier and Pro model comparison', 'https://www.sharkninja.com/ninja-luxe-cafe-premier-3-in-1-espresso-coffee-cold-brew/ES601.html', 'The Premier covers espresso, drip and rapid cold brew. The Pro adds a dedicated water outlet.'],
    ['Ninja ES600 Series owner’s guide on Manuals+', guidePremier, 'North American 120 V guide marked ES601. See the brew volumes, tamping exceptions, froth queue, cleaning and descaling programs.'],
    ['SharkNinja US Mini ES301', usMini, 'Classic, Rich and Over Ice with a manual steam wand.'],
    ['SharkNinja US Pro ES701', usPro, 'Hot water, included baskets and built-in tamper on the stainless model.'],
    ['SharkNinja US Mini Plus ES351', usPlus, 'Automatic milk, Over Ice and 12.17-inch body width.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Premier ES601', priceClass: '$499.99', quickDecision: 'Choose the Premier for a cold espresso base you can top up with milk.', dimensions: '13.39 in wide in TechRadar’s table', heating: 'Over Ice, Cold Brew and Cold-Pressed', coffeeSetup: '25 settings, loose tamper and two baskets', milkWorkflow: 'Four presets including cold foam', bestFor: 'A household split between hot and iced drinks' },
    { name: 'Mini ES301', href: path(mini), priceClass: '$449.99', quickDecision: 'Save counter space if you prefer hot coffee brewed over ice.', dimensions: '12.17 in wide', heating: 'Over Ice for drip coffee', coffeeSetup: '60 settings and two baskets', milkWorkflow: 'Hold the jug and use the steam wand', bestFor: 'One mug at a time and an occasional latte' },
    { name: 'Mini Plus ES351', href: path(plus), priceClass: '$499.99', quickDecision: 'Keep the narrower body and let the machine make hot foam.', dimensions: '12.17 in wide', heating: 'Over Ice for drip coffee', coffeeSetup: 'Integrated grinder and scale', milkWorkflow: 'Three hot milk settings', bestFor: 'A latte drinker with a short stretch of counter' },
    { name: 'Pro ES701', href: path(pro), priceClass: '$749.99', quickDecision: 'Move up for a hot water outlet and a lever to pack the grounds.', dimensions: '12.48 in wide in Tom’s Guide', heating: 'Same three cold choices as Premier', coffeeSetup: 'Single, double and Luxe baskets', milkWorkflow: 'Five presets and an XL jug', bestFor: 'Large Americanos and milk for two' },
  ];
  return {
    ...review,
    sku: 'ES601', updated: '2026-12-15',
    title: 'Ninja Luxe Café Premier ES601 Review – Make the Iced Latte First',
    description: 'Making both hot and iced coffee? The ES601 can ask for an 8 oz rinse between drinks. See when it happens and how the three cold settings differ.',
    verdictLabel: 'For iced lattes and a mug of coffee from the same grinder',
    verdict: 'If one of you wants an iced latte and the other wants hot coffee, start with the iced latte on the Ninja Luxe Café Premier. Brew hot first and the ES601 asks you to run about 8 ounces of rinse water before the cold drink. Start cold and you can go straight to the hot mug. That’s a handy trick for a kitchen that makes both every day.',
    assessment: 'The Premier earns its counter space when you change between a concentrated shot and a full mug. The cold foam setting is worth trying with your usual milk before you count on it.',
    author: { ...review.author, note: 'I wanted to know what “cold” meant in a glass full of ice. One reviewer took a thermometer to the espresso. Two had very different mornings with the milk jug.' },
    price: { ...review.price, label: 'US stainless ES601', msrp: 'Check price', numeric: '', typical: 'Compare the Premier with the Mini Plus at checkout', checked: 'December 15, 2026' },
    links: [
      { label: 'Check the stainless ES601 at Ninja', href: usPremier, primary: true, note: 'US 120 V Premier with double and Luxe baskets' },
      { label: 'Find Premier parts and support', href: sources[1].href, note: 'Match ES601 to the label on your machine' },
    ],
    facts: facts([
      ['Reviewed version', 'US stainless ES601, 120 V and 1,650 W'],
      ['Water', '70 fl oz removable rear tank'],
      ['Grinder', '25 conical burr settings with a scale for ground coffee'],
      ['Espresso baskets', 'Double and Luxe included with this US kit'],
      ['Coffee', 'Classic, Rich, Over Ice and Cold Brew in sizes from 6 to 18 oz'],
      ['Milk', 'Steamed milk, thin froth, thick froth and cold foam'],
      ['Warranty', 'One-year limited warranty on the US listing'],
    ]),
    quickAnswers: questions([
      ['How cold is the Cold-Pressed espresso?', 'Danielle Abraham measured about 80°F on her test unit. Keep ice handy if you want the drink cold from the first sip.'],
      ['Can I use a single basket?', 'The US ES601 box lists the double and Luxe baskets. Check accessory compatibility before counting on a single shot.'],
      ['Will the machine adjust the grinder for me?', 'It suggests a number. Turn the dial to match, then the built-in scale handles the dose.'],
      ['Can it make cold foam while it brews?', 'Yes. Hot milk can wait in a queue until brewing finishes. Cold foam can run during the pour.'],
      ['Does it have a separate hot water dispenser?', 'The Premier needs a kettle for an easy hot water top-up. The ES701 Pro has a dedicated outlet.'],
      ['Is the Mini Plus cheaper?', 'Both US pages showed $499.99 on December 15, 2026. Compare current offers and check how much space you have.'],
    ]),
    bestFor: ['A regular iced latte with a short, concentrated coffee base', 'Two people who share beans but order very different drinks', 'A learner who likes a suggested grind and a measured dose'],
    avoidIf: ['You make a pitcher of cold brew for the week', 'You expect a single espresso basket in the box', 'You want a separate hot water tap for Americanos'],
    pros: ['Three distinct choices for coffee over ice', 'Cold foam can run while coffee brews', 'A single grinder covers both drip and espresso'],
    cons: ['Even the cooler espresso still needs ice', 'A funnel and loose tamper occupy counter space', 'Two reviewers got very different results from cold foam'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['Cold-Pressed keeps the short serving size that works well with milk.', 'Allow more time for the cooler shot.', [4, 5, 14],
        ['Double', 'The guide starts with 18 g for either the standard or Cold-Pressed double.', 'Taste both in the same amount of milk.'],
        ['Temperature', 'Abraham measured roughly 40°F between the two styles.', 'Use the cooler base to limit how much ice melts.']],
      milk: ['Warm microfoam worked more predictably for Abraham than cold foam.', 'Use the milk you buy every week when testing the settings.', [4, 5, 14],
        ['Hot foam', 'Her 2% milk performed better than her oat milk.', 'Check a plant-based carton before relying on the preset.'],
        ['Cold foam', 'Rabideau could spoon it onto her coffee.', 'Judge the foam after pouring it onto ice.']],
      workflow: ['The grinder suggests a new position when the drink changes.', 'You still carry the handle from the grinder to the brew head.', [5, 7, 14],
        ['Filter coffee', 'Sizes through 14 oz can use a shake to level the bed.', 'Leave the tamper on the counter for a small drip coffee.'],
        ['Large coffee', 'The guide calls for tamping 16 and 18 oz.', 'Keep the funnel nearby for the largest orders.']],
      build: ['The rear tank and top hopper need more room than a width measurement suggests.', 'Check the assembled unit before ordering for a recess.', [1, 4, 7],
        ['Water access', 'Muller could fill the UK tank in place.', 'Test the angle of the pitcher under the cabinet.'],
        ['Counter depth', 'The portafilter sticks out in front of the case.', 'Allow enough space to turn it and remove the tray.']],
      features: ['A cold espresso is a different order from a mug of cold coffee.', 'Pick a program by how much milk will go into the glass.', [1, 4, 14],
        ['Drink size', 'The Luxe basket handles drip and rapid cold brew.', 'Start with a size that leaves room for ice.'],
        ['Controls', 'Brew temperature adjustment is unavailable on the three cold options.', 'Use the glass and ice to manage serving temperature.']],
      value: ['The smaller Plus was the same price at the manufacturer check.', 'Choose by drink and counter space when offers match.', [3, 15, 16, 17],
        ['Mini', 'A manual wand and Over Ice cost $50 less at the check.', 'Save the difference if those cover the order.'],
        ['Pro', 'The dedicated outlet makes hot water without a kettle.', 'A cold drinker gets little extra from that upgrade.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The cold-shot temperature and brew times belong to TechRadar. The two reviewers used different recipes and did not run a matched milk trial. Individual owner reports leave the long-term odds of a grinder fault unknown.</p>',
      sections: sections({
        orientation: ['Three cold drinks', 'Start with what goes into the glass after the coffee', `
          <p>The ${cite(14, 'Premier instructions')} give you a way around the extra rinse. Group the cold orders together, then brew the hot ones. That leaves one question before you fill the first glass. How much coffee do you want under the ice?</p>
          <p>For an <strong>iced latte</strong>, choose Cold-Pressed on the espresso side. With the double basket you get a short pour from an 18-gram dose. You can add plenty of cold milk before the glass gets anywhere near full. A full mug of coffee would leave you trying to squeeze in the milk and ice at the end.</p>
          <p>For <strong>black iced coffee</strong>, put in the larger Luxe basket. Over Ice brews onto ice in your cup. Cold Brew is Ninja’s quicker alternative to steeping a batch overnight. Both make a single serving. Pick the size before you grind and fill the glass with ice as the ${cite(14, 'US owner’s guide')} directs.</p>
          <p>There’s a good reason to try both on the same bag of beans. ${cite(4, 'Danielle Abraham at TechRadar')} found little to distinguish Over Ice from Cold Brew by taste. Her coffee programs took roughly three to six minutes depending on size and setting. If you come to the same conclusion, you may be just as happy with a ${cite(15, 'smaller Mini')} and its Over Ice program.</p>`],
        setup: ['US model check', 'The single basket in the picture may cost extra', `
          <p>Check for <strong>ES601</strong> on the stainless US box. Ninja shows a single basket among the accessories you can order on its website. Scroll down to ${cite(12, 'the list of included parts')} and you’ll find the double and Luxe baskets. A review showing a single shot on a UK Premier can be perfectly accurate for that kitchen.</p>
          <p>After testing water hardness and running the initial flush, start with a regular double espresso. Fit the double basket and funnel, slide the handle under the grinder and turn the dial until the current number matches the recommended one. Grind, tamp through the funnel and take the funnel off before locking the handle into the brew head.</p>
          <p>Give the machine two or three brews with the same beans before you start changing the recipe. Then compare your usual espresso over ice with a Cold-Pressed double. Keep the amount of milk the same and follow the rinse prompt between the hot and cold shots.</p>`],
        espresso: ['In the cup', 'How cold is an 80°F espresso?', `
          <p>About the temperature of a warm room. Abraham measured roughly 80°F on Cold-Pressed against 120°F for her other espresso settings. She used beans from Stumptown and Groundwork during the test, and the cooler drink took about two and a half minutes.</p>
          <p>That reading is useful for what happens next. A cooler shot has less heat to give up to the ice. More of the cubes can stay solid while you finish the milk. The same shot in an empty glass will still need chilling if you want an icy drink.</p>
          <p>At ${cite(5, 'Tom’s Guide')}, Camryn Rabideau noticed a longer wait and less crema than on her standard espresso. She still liked the richness in an iced drink. For this recipe, taste the coffee through the milk before adjusting the grinder to chase a thicker layer of crema.</p>`],
        milk: ['The jug', 'Two testers, two very different cold foams', `
          <p>Rabideau got a layer thick enough to lift with a spoon. Abraham couldn’t get the cold result she wanted from either 2% or oat milk, even though the 2% produced good hot microfoam. The reviews don’t establish a shared recipe, so neither one predicts what your carton will do.</p>
          <p>Make a small batch with the milk you already use. Choose Dairy or Plant-Based, fit the whisk and try Cold Foam before buying syrups or a larger jug. Check how much of the foam stays on top after the first few sips. A handsome layer that collapses as you carry it to the desk may be less useful than a splash of cold milk.</p>
          <p>One advantage of the cold setting is easy to miss. You can start it while the coffee is brewing. Select hot froth during a brew and the machine queues it to start when the coffee finishes. That difference matters more on a busy morning than a fourth texture setting.</p>`],
        workflow: ['Changing drinks', 'An iced latte followed by an 18-ounce travel mug', `
          <p>Suppose the hot mug goes first. When the Premier shows Rinse, leave the portafilter out of the group head. Put a spare cup that holds at least 12 ounces underneath and press Start Brew. About 8 ounces of water go into that cup to cool the machine. Empty it before you reach for your iced latte glass.</p>
          <p>To skip that pause, finish the iced latte first. Empty and rinse the portafilter, dry it and swap the double basket for the Luxe. Select the coffee size and expect to move the dial a fair way coarser. ${cite(7, 'Sasha Muller at The Guardian')} saw that jump on the UK Premier when moving from espresso to filter coffee.</p>
          <p>Now check the size again. Rabideau describes making coffee without tamping. The US guide explains where that shortcut stops. From 6 through 14 ounces, shake the grounds level. At 16 or 18 ounces, tamp them down so the full basket clears the rim. Espresso drinks always need a tamp.</p>
          <p>With two people who want different beans as well as different drinks, the problem moves to the hopper. Emptying a grinder between two cups takes away a lot of the appeal of a machine that weighs the grounds for you.</p>`],

        build: ['Dimensions', 'Measure with the portafilter in place', `
          <p>TechRadar lists the Premier at about 13 inches deep, 13.4 wide and 14.6 high. ${cite(1, 'SharkNinja’s US page')} gives a much larger set of figures alongside an implausibly low weight of 0.06 pounds. For a tight kitchen, ask the seller to measure the assembled brewer and check how far the handle projects beyond the tray.</p>
          <p>Muller could take the lid off the rear tank and fill it where it stood. Try the same reach with a jug of water under your upper cupboards. Then check whether you can lift the hopper off for cleaning and get a hand to the side dial with the kettle in its usual spot.</p>`],
        features: ['Grind adjustments', 'The two numbers that matter after a bag change', `
          <p>One number shows where the grinder is set. The other shows where the machine thinks you should go next. They needn’t agree when you select a new drink. The Premier weighs the grounds and can revise its recommendation after a brew. You decide whether to move the dial.</p>
          <p>Take note of a good espresso before switching to a cold drink. When you go back, the same number gives you a useful starting point if the next suggestion seems far off. Brew temperature is adjustable on the hot drinks. That control is unavailable on Cold-Pressed, Over Ice and Cold Brew.</p>`],
        value: ['Price', 'When the Mini Plus and Premier both cost $499.99', `
          <p>On December 15, 2026, ${cite(3, 'the US stainless Premier')} and ${cite(17, 'the Mini Plus')} each showed $499.99 at SharkNinja. The manual-wand Mini showed $449.99 and the Pro $749.99. Check the exact finish and delivered total. Another retailer may give you a different choice.</p>
          <p>At equal prices the Premier is my pick for a daily iced latte. A narrow kitchen with an order for two hot cappuccinos is a better home for the Mini Plus. Its three automatic milk settings already cover hot drinks and its listed width is just over 12 inches.</p>
          <p>The ${cite(16, 'Pro')} adds a lever tamper, a hot water outlet and a larger jug. A buyer who mainly wants cold coffee can keep the price difference and still have all three brewing choices on the Premier.</p>`],
        comparisons: ['Other Luxe Café models', 'Which drink would disappear if you bought the Mini?',
          comparisonTablesHtml('Ninja Premier ES601', models, 'SharkNinja US displays on December 15, 2026, before checkout. Mini widths come from Ninja. The two full-size figures are reviewer listings. Confirm assembled dimensions with your seller.', { heating: 'Cold drinks' })],
        ownership: ['Living with the grinder', 'Watch the current number during a grind', `
          <aside class="review-community-evidence" aria-labelledby="ninja-es601-owner-title"><h3 id="ninja-es601-owner-title">What owners saw on the grind display</h3>
          <ul><li>goodbye_oven described a Premier that repeatedly suggested setting one. On two replacement machines, the number changed from five to four while the grinder ran.</li><li>kencopen reported six months of daily use without trouble and particularly liked the oat milk cappuccinos.</li></ul></aside>
          <p>Both owners posted in ${cite(8, 'the same Premier discussion')}. A new suggestion after a shot is normal. A change to the current number while your hand is off the dial is worth recording for support. On a used machine, ask to see the grinder run at the selected setting, then ask for a complete brew. Keep proof of purchase if you buy new.</p>
          <p>The guide gives the cleaning tablet program about six minutes and descaling about 90. Leave the longer job for a time when nobody needs the machine. The wand purges into the tray, so empty that before the next round and wipe the outside of the wand after milk.</p>`],
        recommendations: ['Other choices', 'Narrower counters, bigger pots and hot water', recommendationCardsHtml([
          card(mini, 'Ninja Mini ES301', 'Iced drip', 'Brew over ice with a smaller machine if cold espresso rarely features in your order.'),
          card(plus, 'Ninja Mini Plus ES351', 'Hot froth', 'Keep hands-free milk when the counter is the limiting factor.'),
          card(pro, 'Ninja Pro ES701', 'Americanos', 'Use an independent outlet to add water to the shot you already like.'),
          card('ninja-espresso-coffee-barista-system', 'Ninja CFN601', 'A whole pot', 'Brew drip coffee by the carafe and use Original capsules for an occasional espresso.'),
        ])],
        faq: ['After unboxing', 'Ninja Luxe Café Premier ES601 questions', faqHtml(questions([
          ['Can I use the glass of ice to catch the cooling rinse?', 'Use a separate cup for the rinse and discard the water. Bring the ice to the spout when you’re ready to brew coffee.'],
          ['Why is there water on top of the quad puck?', 'Ninja says a little water can remain after a quad espresso or quad Cold-Pressed shot. Check the drink before changing your grind.'],
          ['Does a quad need a second tamp?', 'Yes. Press once with the funnel on the handle, take it off and press again.'],
          ['Why did the grinder turn briefly when I moved the dial?', 'With the handle in the grinding cradle, the motor can turn during a large change between coarse and fine settings. Ninja describes that behavior in the grinder instructions.'],
          ['Can I steam milk by hand?', 'The guide describes a manual mode with the wand raised. Choose Steamed Milk and hold Start Froth for three seconds, following the jug and wand instructions.'],
          ['What if the tank runs dry before the wand purges?', 'Refill the tank, return the wand to its down position and use Purge to clear the wand. Keep the tray in place for the water.'],
        ]))],
      }),
      sources,
      finalTitle: 'Give the iced drinker the first turn',
      finalVerdict: ['Start with a Cold-Pressed double over ice and add your usual milk. Now you can switch to hot coffee without the cooling rinse. That drink makes the clearest case for the Premier, particularly if the next person wants a full mug of hot coffee.', 'If your iced coffee is always black and Over Ice tastes just as good to you, take a second look at the Mini. A smaller machine that makes your favorite drink is a good use of the counter.'],
    },
    video: { ...review.video, note: 'Tom’s Coffee Corner shows the early Luxe Café routine. Check the US ES601 box for the baskets included today.' },
  };
}

function refreshPro(review: Review): Review {
  const disclosure = 'Coffeedant did not test the Pro. I checked the US recipe chart against Millie Fender’s Americano and Chris Martin’s hot water test. Gareth Thomas tried the UK lever. Two owners describe their own results with the grinder.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['SharkNinja US, stainless Pro ES701', usPro, 'US power rating, built-in tamper, milk settings and independent water system.'],
    ['Ninja support', 'https://support.sharkninja.com/', 'Use the exact model and serial number when contacting support.'],
    ['SharkNinja’s US price for the Pro', usPro, 'Direct price displayed December 15, 2026. Check stock and delivered totals with the seller.'],
    ['Chris Martin at Tech Advisor', 'https://www.techadvisor.com/article/3008509/ninja-luxe-cafe-pro-review.html', 'Two months of use, a changing grind recommendation, water spout and access to the grind dial.'],
    ['Millie Fender at Tom’s Guide', 'https://www.tomsguide.com/home/coffee-makers/ninja-luxe-cafe-pro-espresso-machine-review', 'Experience with the large basket, Americanos and serving two people.'],
    ['Tom’s Coffee Corner tests the ES701', 'https://www.youtube.com/watch?v=1V8Wvg0wNbQ', 'June 6, 2025. Drinks and controls on the Pro, with affiliate links in the video description.'],
    ['Gareth Thomas at Expert Reviews', 'https://www.expertreviews.co.uk/home-garden/small-appliances/coffee-machines/ninja-luxe-cafe-pro-series-es701uk-review', 'May 2026 test of the UK model. Comments about the feel of the lever apply to his machine.'],
    ['alberto2008_ on eight months with an ES701', 'https://www.reddit.com/r/NinjaLuxeCafe/comments/1vmyqr0/8_months_with_the_luxe_caf%C3%A9_pro_and_today_i/', 'This owner used extra tools for distribution and tamping and adjusted the grind manually.'],
    ['Life-Violinist5001 on a UK Pro', 'https://www.reddit.com/r/NinjaLuxeCafe/comments/1tcu2no/close_to_giving_up_another_faulty_machine_or_is/', 'One account of variable output and a replacement, with unknown setup and no US failure data.'],
    ['Walmart Pro customer reviews', 'https://www.walmart.com/reviews/product/16623261820', 'Retail feedback for context only. Buyers and incentives can vary.'],
    ['SharkNinja compares the Luxe Café models', usPro, 'Independent hot water and extra-thick froth are Pro features.'],
    ['ES701 package contents', usPro, 'The stainless US kit lists the single, double and Luxe baskets along with the XL jug.'],
    ['Ninja ES700 Series US owner’s guide on ManualsFile', guidePro, 'ES701 guide with US electrical specifications. The espresso chart gives doses and approximate output. Hot Water has a separate control sequence.'],
    ['SharkNinja Premier ES601', usPremier, 'US Premier package, hand tamper and displayed price checked December 15, 2026.'],
    ['SharkNinja Mini Plus ES351', usPlus, 'US compact automatic frothing alternative with three settings.'],
    ['TechRadar on the Premier', 'https://www.techradar.com/reviews/ninja-luxe-cafe', 'Reviewer-listed dimensions for the Premier comparison.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Pro ES701', priceClass: '$749.99', quickDecision: 'Pick the Pro for an Americano without the kettle or milk for two in one jug.', dimensions: '12.48 in wide in Tom’s Guide', heating: 'Three temperature choices for separate hot water', coffeeSetup: 'Single, double and Luxe baskets, built-in lever', milkWorkflow: 'XL jug and five settings', bestFor: 'Someone who changes the length of a shot with water' },
    { name: 'Premier ES601', href: path(premier), priceClass: '$499.99', quickDecision: 'Save the difference if a kettle is already sitting beside the grinder.', dimensions: '13.39 in wide in TechRadar', heating: 'Use a kettle for top-ups', coffeeSetup: 'Double and Luxe baskets, separate assisted tamper', milkWorkflow: 'Four settings including cold foam', bestFor: 'A regular double and a drip coffee' },
    { name: 'Mini Plus ES351', href: path(plus), priceClass: '$499.99', quickDecision: 'For a hot latte on a narrow counter, try the compact automatic jug.', dimensions: '12.17 in wide per Ninja', heating: 'Use a kettle for top-ups', coffeeSetup: 'Built-in grinder and scale', milkWorkflow: 'Three hot milk settings', bestFor: 'A smaller kitchen with few cold orders' },
  ];
  return {
    ...review,
    sku: 'ES701', updated: '2026-12-15',
    title: 'Ninja Luxe Café Pro ES701 Review – A Bigger Americano Without a Quad Shot',
    description: 'The Pro’s double Americano makes about 4.5 oz. See how to fill a bigger mug without grinding 40 g of beans and what the ES701 adds over the Premier.',
    verdictLabel: 'Buy the Pro if the kettle can stay in the cupboard',
    verdict: 'The Ninja Luxe Café Pro’s double Americano is about 4½ ounces. The next size up takes 40 grams of beans. For a full mug with the strength you like, make a double espresso and use the separate hot water outlet. That little outlet makes a stronger case for the Pro than the big lever on the side.',
    assessment: 'The Premier covers most of the same coffee orders. The Pro earns the extra money when its water dispenser, single basket or larger milk jug gets used every day.',
    author: { ...review.author, note: 'What caught my eye in the Pro manual was the jump from 18 to 40 grams. A bigger mug can be a good reason to add water and keep the same dose.' },
    price: { ...review.price, label: 'Stainless US ES701', msrp: 'Check price', numeric: '', typical: 'Compare the Pro and Premier with the exact baskets included', checked: 'December 15, 2026' },
    links: [
      { label: 'Check the stainless Pro at Ninja', href: usPro, primary: true, note: 'US 120 V ES701 with the lever tamper and XL milk jug' },
      { label: 'Compare the Premier package', href: usPremier, note: 'ES601 with the loose tamper and two baskets' },
    ],
    facts: facts([
      ['US version', 'Stainless ES701, 120 V and 1,650 W'],
      ['Water supply', '70 fl oz reservoir with a separate outlet for hot water'],
      ['Grind and tamp', '25 grinder positions, weight-based dosing and a lever tamper'],
      ['Baskets', 'Single, double and Luxe'],
      ['Milk', 'XL jug, steamed milk, three thicknesses of hot foam and cold foam'],
      ['Black coffee', 'Espresso, ristretto, lungo, Americano, drip and cold options, depending on basket'],
      ['Warranty', 'One-year limited US warranty'],
    ]),
    quickAnswers: questions([
      ['How big is an Americano?', 'Ninja’s preset chart gives roughly 2.3 oz for a single, 4.5 for a double and 10.1 for a quad.'],
      ['Can I add hot water separately?', 'Yes. Center the cup under the outlet behind the group head. You can stop the stream early or let it run to 8 ounces.'],
      ['Is tamping automatic?', 'You pull the lever twice with the handle still under the grinder. The tamper stays inside the machine.'],
      ['Will the Pro make a single espresso?', 'Yes. The US kit includes a single basket and the guide lists a 9 g dose for that shot.'],
      ['Can I make two lattes in one go?', 'You can froth enough milk for two in the XL jug. Plan the espresso portions separately.'],
      ['Does the Premier also make cold brew?', 'Yes. Both machines make rapid cold brew and Cold-Pressed espresso. The Pro adds independent hot water.'],
    ]),
    bestFor: ['An Americano drinker who likes to choose the final cup size', 'A couple sharing a jug of textured milk', 'Someone who wants the single basket and a lever tamper in the box'],
    avoidIf: ['You only need the double espresso and drip modes the Premier already offers', 'You like seeing and feeling the coffee as you tamp it', 'Your counter has a wall tight against the grinder dial'],
    pros: ['Independent hot water lets you dilute espresso to taste', 'Three baskets cover very different coffee doses', 'One XL milk jug can serve two drinks'],
    cons: ['The preset jump from double to quad more than doubles the beans', 'The left-hand grind dial sits behind the tamp arm', 'The tray takes purge water as well as drips'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The coffee dose stays the same across several recipes with the double basket.', 'Compare the Americano with a lungo before changing the grind.', [4, 5, 13],
        ['Double espresso', '18 g of grounds and about 1.5 fl oz at the preset.', 'Use that shot as a base for a longer black coffee.'],
        ['Double lungo', 'The approximate output rises to 3 fl oz from the same dose.', 'Try it if you want more water through the coffee.']],
      milk: ['The XL jug can handle a pair of drinks with the same milk texture.', 'Decide whether you both like the same amount of air in the milk.', [1, 4, 5],
        ['Fifth setting', 'Extra-thick foam joins the Premier’s four options.', 'A flat white drinker may never select it.'],
        ['Two cups', 'Ninja describes enough milk for two servings.', 'A change of milk type still calls for a separate batch.']],
      workflow: ['The water outlet saves a trip to the kettle.', 'Use the stop button when the drink reaches your preferred level.', [4, 5, 13],
        ['Hot water', 'The dispenser runs to 8 oz if left alone.', 'Leave enough room for the espresso already in the cup.'],
        ['Lever', 'Two strokes pack the dose in the grinding cradle.', 'Keep the handle in place for both.']],
      build: ['The lever and grinder dial compete for room on the left.', 'Try reaching behind the arm with your machine against a wall.', [4, 5, 7],
        ['Tank', 'Martin found the rear position awkward.', 'Check the reach under wall cabinets.'],
        ['Leverage', 'Thomas found it hard to feel how firmly the grounds were packed.', 'Try the mechanism before choosing it over a loose tamper.']],
      features: ['Basket choice changes both the espresso menu and how much coffee the machine uses.', 'Set the dose before you decide how full to make the mug.', [1, 12, 13],
        ['Smallest shot', 'The single uses 9 g at the preset.', 'Keep the single basket to hand for smaller cups.'],
        ['Largest shot', 'The Luxe basket takes 40 g for the quad.', 'Use it for a deliberately strong drink or split the coffee.']],
      value: ['The checked US price difference was $250.', 'Compare your own total for the Pro with a Premier and the kettle you already own.', [3, 11, 14],
        ['Coffee hardware', 'Both offer 25 grinder positions and a scale.', 'The premium buys handling changes and more recipes.'],
        ['Milk upgrade', 'The Pro adds an XL jug and extra-thick foam.', 'A solo latte does little to justify a bigger pitcher.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The serving calculations use the US manual’s approximate outputs at the preset strength. Coffeedant did not measure shot weight or compare reliability across batches. A UK replacement account and an owner who added tamping tools have limits as guides to a new US machine.</p>',
      sections: sections({
        orientation: ['Americano sizes', 'The jump from a small cup to a full mug', `
          <p>${cite(5, 'Millie Fender at Tom’s Guide')} wondered why anyone would want such a large coffee basket. Then she started reaching for it in the morning. She liked the strong Americano it made with the Pro’s hot water dispenser. Her concern about how fast the beans would disappear was well founded.</p>
          <p>The ${cite(13, 'US ES701 recipe chart')} gives three approximate Americano sizes. A single uses 9 grams of beans for 2.3 fluid ounces. A double takes 18 grams for 4.5 ounces. The quad goes all the way to <strong>40 grams for 10.1 ounces</strong>. The manual allows about 10% variation in output.</p>
          <p>Suppose you buy a 12-ounce bag, about 340 grams. That supplies 18 complete doubles or eight quads before allowing for grinder losses. At one Americano a day, the difference is ten mornings from the same bag. If you want the intensity Fender enjoyed, the extra beans may be a fair trade. If all you wanted was a longer drink, there’s a cheaper way to fill the cup.</p>`],
        setup: ['First Americano', 'How to make an 8-ounce cup from the double basket', `
          <p>Check for <strong>ES701</strong> near the power cord. The US stainless box includes single, double and Luxe baskets. After the water hardness setup and first flush, fit the double and select Espresso. Follow the suggested grind for a starting point, grind the dose and pull the tamper twice before moving the handle to the brew head.</p>
          <p>At the standard strength, the double gives you roughly 1.5 fluid ounces. Taste a sip. If it’s a shot you like, center the mug beneath the water outlet behind the brew head. Press Hot Water, choose one of the three temperatures and press Start Brew. Press it again to stop when the drink reaches your preferred strength.</p>
          <p>For an 8-ounce drink, you have room for roughly 6½ ounces of water after a 1½-ounce shot. Stop early and taste. If you leave the water running to the end of its own 8-ounce cycle, the combined drink can come to 9½ ounces. Use a mug with headroom.</p>`],
        espresso: ['In the cup', 'Lungo and Americano start with the same 18 grams', `
          <p>The double lungo sends more water through the coffee and yields about 3 ounces. The double Americano extends the drink with hot water to about 4½. A good experiment is to compare that lungo with a double espresso topped up to the same 3 ounces. You’ll learn whether you prefer the taste of a longer extraction or a diluted short one.</p>
          <p>Keep a record of the setting that makes your favorite shot. During ${cite(4, 'Chris Martin’s two months with the Pro at Tech Advisor')}, the grinder recommended 21 for a single after he had been using 13. When he followed the suggestion, the display wanted 11 next.</p>
          <p>Those numbers belong to his beans and machine. If your own recommendation swings around, repeat a good shot at the last setting you liked. Change one step at a time and weigh the finished coffee separately if the amount in the cup is changing. The scale under the grinder only knows about the dry dose.</p>`],
        milk: ['Two lattes', 'One jug saves work when you agree on the milk', `
          <p>There’s a very specific household for the XL jug. Both people want the same milk at the same texture, and both can sit down for breakfast together. You can make the coffee portions, froth once and divide the milk between the cups. For one oat latte and one dairy cappuccino, the second batch is back on the schedule.</p>
          <p>The Pro’s fifth choice is extra-thick foam. Steamed milk, thin foam, thick foam and cold foam are already available on the Premier. If your favorite latte has a thin, glossy layer, the bigger jug is a more practical reason to upgrade than the extra setting.</p>
          <p>An ${cite(8, 'ES701 owner posting as alberto2008_')} shared a first promising latte-art pour after eight months. That’s a nice reminder that automatic texturing leaves the last part to you. The machine can spin the milk. You still have to pour it into the cup.</p>`],
        workflow: ['Built-in tamper', 'You still have to pull the lever twice', `
          <p>The grinder fills the basket while it sits in the cradle. Pull the side lever to its stop, release it and repeat. The progress bar lights green for the two tamps. Only then do you take the handle out and move it across to the group head.</p>
          <p>That keeps the tamper off the worktop, a welcome change if the space beside the machine is usually covered in toast crumbs. ${cite(7, 'Gareth Thomas at Expert Reviews')} found the UK Pro’s lever felt plasticky and missed being able to judge pressure on the grounds directly. A loose tamper has its advantages if you enjoy that part of making coffee.</p>
          <p>On the drip side you can leave the arm alone for sizes from 6 through 14 ounces. Level the grounds with a light shake. For 16 and 18 ounces, the US guide calls for tamping to keep the grounds clear of the rim.</p>`],

        build: ['Kitchen fit', 'Leave space to the left of the Pro', `
          <p>The lever looks like the part to measure. Try reaching behind it for the grind wheel as well. Martin found that placement awkward. A wall or tall appliance against the left side could make a routine change from espresso to drip the hardest part of breakfast.</p>
          <p>Tom’s Guide lists a body about 12½ inches wide, 13.4 deep and 14.8 high. ${cite(1, 'Ninja’s US product page')} lists larger dimensions, including a height of 19.33 inches. I couldn’t reconcile the two sets. Ask for an assembled measurement if you have a low shelf and remember you’ll need access above the beans and behind the tank.</p>
          <p>Fender emptied the drip tray at least daily. Some of the water in it comes from the steam wand purging after milk. Keep enough space in front to pull a full tray out level.</p>`],
        features: ['Hot water', 'What the fourth function adds to the Premier', `
          <p>Ninja counts espresso, drip and rapid cold brew on both machines. The Pro’s fourth function is the independent hot water supply. Even Martin, who usually ignored the feature on other machines, found himself using it for a mug of herbal tea. He also noticed mugs could move with the vibration.</p>
          <p>Use the highest cup shelf that comfortably fits your mug and check that the stream lands in the center. The control lets you choose low, medium or high temperature. It doesn’t give you a measured temperature in the cup. Keep a temperature-controlled kettle if that detail matters to your tea.</p>
          <p>For iced drinks the two models are much closer. You can use a Cold-Pressed double as the base for an iced latte or switch to the Luxe basket for a full cold coffee. Both can make cold foam while coffee brews. A hot milk order waits until the brew finishes.</p>`],
        value: ['Price', 'Would you spend $250 to put away the kettle?', `
          <p>On December 15, 2026, ${cite(3, 'SharkNinja US showed $749.99 for the stainless Pro')} and ${cite(14, '$499.99 for the stainless Premier')}. The $250 gap is a snapshot. Ask what each exact kit costs at checkout before using that number to make a decision.</p>
          <p>If a kettle already sits within reach, the Premier can make a double for the same style of long coffee. The Pro becomes more persuasive when the next person wants a single shot, both of you use the XL jug and the lever gets the loose tamper off a small counter.</p>
          <p>A Premier owner who is already happy with a double and a splash of hot water has the easiest decision. Keep it. A bigger recipe menu gives no assurance that the espresso underneath will taste better.</p>`],
        comparisons: ['Three US models', 'Pro, Premier or Mini Plus for your regular order?',
          `<p>The ${cite(15, 'Mini Plus')} is worth a look if the milk routine interests you more than Americanos. Check the case in person for all three. The figures below come from different listings.</p>` +
          comparisonTablesHtml('Ninja Pro ES701', models, 'US listed prices checked December 15, 2026. The Pro and Premier size figures come from reviewer specifications and differ from Ninja’s listings. Confirm the assembled dimensions and lever clearance.', { heating: 'Hot water' })],
        ownership: ['Used and open-box machines', 'Ask for two doubles in a row', `
          <aside class="review-community-evidence" aria-labelledby="ninja-es701-owner-title"><h3 id="ninja-es701-owner-title">What changed between owners’ shots?</h3>
          <ul><li>After eight months, alberto2008_ liked the Pro’s espresso. This owner used a separate tool to distribute the grounds and finished with a spring-loaded tamper.</li><li>Life-Violinist5001 reported two consecutive shots of about 40 and 10 grams at the same grind on a UK model and obtained a replacement.</li></ul></aside>
          <p>In ${cite(9, 'the UK owner’s case')}, we don’t know whether preparation, settings or the individual machine account for the difference. Ask a seller for two shots with the same basket, beans, strength and grind, using just the built-in lever. Watch both pours and check that the lever returns fully. Then try the water dispenser and check the bottom of the jug for the whisk. A missing single basket or jug changes what this machine is worth to you.</p>
          <p>For daily use, the US guide recommends cleaning the grinder at least weekly and more often for oily coffee. Follow its instructions for purging the grinder and unplugging before disassembly. A brush handles dry grounds on the burrs. Save the water for rinsing the basket and cleaning the tray.</p>`],
        recommendations: ['Shortlist', 'Where the extra money could go instead', recommendationCardsHtml([
          card(premier, 'Ninja Premier ES601', 'Keep the kettle', 'Make an espresso and add your own water, with the same cold drink options on hand.'),
          card(plus, 'Ninja Mini Plus ES351', 'Hot milk in a compact case', 'Choose three hands-free milk settings if lattes matter more than a hot water outlet.'),
          card('breville-barista-express-impress-bes876', 'Breville Barista Express Impress', 'Assisted tamping', 'Compare a lever-based espresso setup if you never use the drip basket.'),
          card('ninja-espresso-coffee-barista-system', 'Ninja CFN601', 'A family pot', 'Trade the bean grinder for a drip carafe and capsule espresso.'),
        ])],
        faq: ['Everyday controls', 'Ninja Luxe Café Pro ES701 questions', faqHtml(questions([
          ['Can I make a single ristretto?', 'The US chart starts ristretto at the double basket. The single basket lists espresso, lungo and Americano.'],
          ['What does a double ristretto give me?', 'About 0.9 fluid ounces from 18 grams at the preset. It uses the same amount of coffee as the double espresso.'],
          ['Why is the Tamp light still blinking?', 'The guide suggests checking that the lever has returned all the way up. If it keeps flashing, use Ninja support for your model.'],
          ['How can I tell which Pro a seller is showing?', 'Ask for the model number on the rear label near the cord. ES701 identifies the stainless US model reviewed here. Check the voltage on imported machines.'],
          ['Can I make a cold shot with the single basket?', 'The US chart lists Cold-Pressed for the double and quad sizes. Choose the double for the smaller of those two servings.'],
          ['Do I have to use all the hot water in one go?', 'Press Start Brew again to end the flow. This lets you warm a small cup before the next espresso.'],
        ]))],
      }),
      sources,
      finalTitle: 'How much coffee belongs in your big mug?',
      finalVerdict: ['A 40-gram quad makes sense when a strong, long coffee is exactly what you wanted. For a milder mug, the double basket and a top-up from the Pro’s own water outlet save 22 grams of beans each time.', 'If that outlet, the lever and the XL jug all have jobs in your kitchen, the Pro is worth a look. For one double espresso and a hot latte, the Premier leaves more money for the beans.'],
    },
    video: { ...review.video, note: 'Tom’s Coffee Corner demonstrates the ES701 with several drinks. The description includes affiliate links.' },
  };
}

export function applyNinjaES601ES701(review: Review): Review {
  if (review.slug === path(premier)) return refreshPremier(review);
  if (review.slug === path(pro)) return refreshPro(review);
  return review;
}
