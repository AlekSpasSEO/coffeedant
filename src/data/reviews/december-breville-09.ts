import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { internalHref, comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

const touch = 'breville-barista-touch-bes880bss';
const duo = 'breville-dynamic-duo-bep920';
const oracle = 'breville-oracle-dual-boiler-bes995';
const pro = 'breville-barista-pro-bes878';
const impress = 'breville-barista-touch-impress-bes881';
const boiler = 'breville-dual-boiler-bes920xl';
const jet = 'breville-oracle-jet-bes985';
const plus = 'breville-bambino';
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

function baristaTouch(review: Review): Review {
  const disclosure = 'I compared Breville’s US instructions with Alyssa Longobucco’s five years of home use, three other Barista Touch evaluations and owner accounts. Coffeedant did not pull shots or steam milk on a BES880.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Barista Touch BES880', us('bes880'), 'Eight favorites, grinder settings, Auto MilQ range, included funnel and December 15, 2026 store price.'],
    ['Breville BES880 US instruction book', 'https://assets.breville.com/BES880/BES880_USCM_IB_AB26_LR.pdf', 'AB26 edition. See pages 14–18 for the grind selector, timed drinks, milk sensor and Add New.'],
    ['Barista Touch product support', 'https://www.breville.com/en-us/producthub/bes880', 'Registration and support for the original Touch.'],
    ['Breville US warranty terms', 'https://www.breville.com/en-us/support/warranty', 'Check proof of purchase and seller eligibility before buying an open box.'],
    ['Alyssa Longobucco at Food & Wine', 'https://www.foodandwine.com/breville-barista-touch-review-8721486', 'Updated June 16, 2026. Two people using different brew times at home over five years of ownership.'],
    ['Arne Preuss at Coffeeness', 'https://www.coffeeness.de/en/breville-barista-touch-review/', 'His experience setting the grinder timer, weighing grounds and dialing in espresso.'],
    ['Breville US, Barista Touch Impress BES881', us('bes881'), 'The Impress lever, dose correction and December 15, 2026 comparison price.'],
    ['Lifestyle Lab on the original Touch', 'https://lifestylelab.ca/breville-barista-touch-review/', 'How a saved drink loads, why the reviewer warmed the handle and where grounds spilled on the earlier kit.'],
    ['Matt Woodburn-Simmonds at Home Coffee Expert', 'https://homecoffeeexpert.com/breville-barista-touch-review/', 'July 23, 2026. Several weeks with the espresso controls, beans and automatic milk.'],
    ['Lifestyle Lab demonstrates the Barista Touch', 'https://www.youtube.com/watch?v=_Fmx5_nNwvg', 'March 2022 video companion to the written review. Check the included accessories on newer machines.'],
    ['JessicaOkayyy on r/espresso', 'https://www.reddit.com/r/espresso/comments/1h4ds5n/breville_barista_touch/', 'An owner’s first evening making five lattes after years of using pods.'],
    ['TxBrandi on r/espresso', 'https://www.reddit.com/r/espresso/comments/180gxuh/help_sour_espresso_no_matter_what_i_do_breville/', 'A shared grinder, changes to both grind and brew time and a sour drink even near the intended output.'],
    ['ProductReview Australia, BES880 owners', 'https://www.productreview.com.au/listings/breville-the-barista-touch-bes880bss', 'Regional owner reports about using and servicing the Touch. Individual repair quotes vary.'],
    ['Best Buy US, stainless Barista Touch', 'https://www.bestbuy.com/product/breville-the-barista-touch-espresso-machine-with-9-bars-of-pressure-milk-frother-and-integrated-grinder-stainless-steel/J72668FC6X', 'Retail model identification. Reviews may include different finishes.'],
    ['Breville US, parts for the BES880', 'https://www.breville.com/en-us/shop/espresso/parts/bes880', 'A starting point for matching missing accessories to an older machine.'],
    ['BES880 water and grinder maintenance', 'https://assets.breville.com/BES880/BES880_USCM_IB_AB26_LR.pdf#page=23', 'Filter life by water hardness, the group cleaning prompt, descaling and grinder cleaning.'],
    ['BES880 controls and accessories', 'https://assets.breville.com/BES880/BES880_USCM_IB_AB26_LR.pdf#page=8', 'Location of the manual grind selector and the temperature sensor in the tray.'],
    ['Breville US, Barista Pro BES878', us('bes878'), 'Manual steam, ThermoJet and LCD controls. Store price checked December 15, 2026.'],
    ['Breville US, Bambino Plus BES500', us('bes500'), 'Automatic milk without a built-in grinder. Machine price checked December 15, 2026.'],
    ['Breville US, Oracle Jet BES985', us('bes985'), 'A separate option for automatic grinding, dosing and tamping.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Barista Touch BES880', priceClass: '$799.95', quickDecision: 'Save two milk recipes for the same coffee.', dimensions: '12.68 × 15.51 × 16.02 in', heating: 'ThermoJet', coffeeSetup: 'Grind timer and hand tamp', milkWorkflow: 'Eight textures or manual steam', bestFor: 'Shared beans and different tastes' },
    { name: 'Barista Pro BES878', href: path(pro), priceClass: '$849.95', quickDecision: 'Consider the Pro at a lower price if you like steaming by hand.', dimensions: '16.1 × 13.8 × 13.1 in', heating: 'ThermoJet', coffeeSetup: 'LCD, integrated grinder and manual tamp', milkWorkflow: 'Hold and angle the pitcher', bestFor: 'One familiar order' },
    { name: 'Barista Touch Impress BES881', href: path(impress), priceClass: '$999.95', quickDecision: 'Use the side lever and get feedback on how much coffee is in the basket.', dimensions: '16.3 × 13.8 × 13.3 in', heating: 'ThermoJet', coffeeSetup: 'Assisted dose and tamp', milkWorkflow: 'Automatic with milk type choices', bestFor: 'Less handling of loose grounds' },
    { name: 'Bambino Plus BES500', href: path(plus), priceClass: '$399.95 before grinder', quickDecision: 'Keep the grinder you already like and get automatic milk.', dimensions: '11.9 × 7.4 × 14.3 in', heating: 'ThermoJet', coffeeSetup: 'Separate grinder and 54 mm handle', milkWorkflow: 'Temperature and texture buttons', bestFor: 'An existing espresso setup' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Barista Touch BES880BSS Review – Eight Saved Drinks, One Grind Dial',
    description: 'Two people can save different brew times and milk textures on the original Barista Touch. Here’s what happens when the second person changes beans.',
    verdictLabel: 'For two latte drinkers who can agree on the beans',
    verdict: 'I’d buy the Breville Barista Touch if you both like the same coffee but disagree about what makes a good latte. Save yours short and silky and theirs hotter with a cap of foam. Switching drinks takes a tap. Switching from regular beans to decaf means emptying the hopper and finding the right grind again. For a daily decaf swap, I’d choose a Bambino Plus and a grinder that takes one dose at a time.',
    assessment: 'The automatic wand earns its keep every time someone asks for a different milk texture. The original Touch still needs someone who can set the grinder and tamp a level basket.',
    author: { ...review.author, note: 'I looked for the settings that survive the handoff from one coffee drinker to the next. A couple with a five-second difference in their espresso orders gave me the best example.' },
    price: price(review, 'US brushed stainless BES880BSS', 'Check the original Barista Touch against the Pro and Touch Impress'),
    links: [
      { label: 'Check the Barista Touch at Breville', href: us('bes880'), primary: true, note: 'US BES880 with a removable hand tamper' },
      { label: 'Find BES880 parts', href: sources[14].href, note: 'Match baskets and accessories to the original Touch' },
    ],
    facts: facts([
      ['US model', 'BES880BSS in brushed stainless steel'],
      ['Favorites', 'Up to eight drinks with individual names'],
      ['Grinder', '30 settings on an external dial, timed dosing'],
      ['Coffee', '54 mm handle, single-wall and dual-wall baskets'],
      ['Heating', 'ThermoJet, PID control and a separate hot water outlet'],
      ['Milk', '104–167°F, eight automatic textures and a manual option'],
      ['Capacity', '2 L water and 250 g of beans'],
    ]),
    quickAnswers: questions([
      ['Is BES880BSS the Touch Impress?', 'It’s the original Touch in brushed stainless. Look for BES881 and a side tamping lever on the Impress.'],
      ['Can I save a different shot length for each latte?', 'Yes. Save two versions with different brew times and pick one by name.'],
      ['Will it tamp the coffee?', 'You take the tamper out of its holder and press the coffee flat by hand.'],
      ['What does the grind timer measure?', 'How long the burrs run. The weight of coffee delivered in that time can change.'],
      ['Can it steam while the espresso pours?', 'Make them in sequence. The wand can finish the milk on its own once you start it.'],
      ['How quickly is it ready?', 'Breville quotes three seconds for the heater. Allow time to warm the metal handle and prepare the coffee.'],
    ]),
    bestFor: ['One household blend with several favorite drinks', 'Someone who enjoys making espresso but struggles with the steam wand', 'An occasional guest who can follow a saved order'],
    avoidIf: ['The two regulars use different beans every morning', 'You want the machine to press down the coffee', 'You prefer to change grinders independently'],
    pros: ['Custom brew time and milk settings together on one screen', 'A choice of automatic or manual steaming', 'The current US kit includes a dosing funnel'],
    cons: ['A new coffee can mean resetting both dial and timer', 'The jug needs good contact with the tray sensor', 'Espresso and steam take turns'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The shot timer gives two people room to choose different strengths.', 'Weigh the espresso before saving its duration.', [2, 5, 6],
        ['New bag', 'Preuss needed several adjustments to match grind and dose.', 'Settle on a dose before changing the brew time.'],
        ['Cold handle', 'Breville calls for warming the basket and handle with hot water.', 'Include that step when comparing two recipes.']],
      milk: ['The wand stops at the temperature you select.', 'A second drinker can choose thicker foam without learning a new technique.', [1, 2, 9],
        ['Automatic', 'The jug sits over a temperature sensor on the tray.', 'Check contact before turning the heat up.'],
        ['Manual', 'The screen can show milk temperature as you steam.', 'Use the readout while practicing your pour.']],
      workflow: ['Longobucco’s household routinely changed brew time to suit two people.', 'This is a particularly good fit for different drinks from a shared hopper.', [5, 8, 12],
        ['Next cup', 'Drink icons recall brew and milk settings.', 'Name drinks for the people ordering them.'],
        ['Next coffee', 'A separate dial controls the grind.', 'Write the dial number on each bag.']],
      build: ['The tray supports a sensor as well as collecting rinse water.', 'Check the tray and jug together when buying used.', [1, 15, 17],
        ['Above', 'The removable bean hopper sits on top.', 'Allow hand room to lift the lid.'],
        ['Behind', 'The water tank comes out at the rear.', 'Check the path under the cabinet.']],
      features: ['Eight favorites suit more than one regular user.', 'You can keep a weekend drink without editing a weekday one.', [1, 2, 8],
        ['Recipe', 'Add New starts from an existing coffee style.', 'Keep the original while you try a shorter pour.'],
        ['Milk menu', 'The default temperature can affect all milk drinks.', 'Edit one favorite to change only that order.']],
      value: ['The original Touch cost less than the Pro at the December 15 store check.', 'Check both prices before ruling out the screen.', [1, 7, 18, 19],
        ['Impress', 'The extra lever brings dose feedback and assisted tamping.', 'Spend more if filling the basket causes the trouble.'],
        ['Bambino Plus', 'It offers automatic milk for a separate grinder.', 'Count the grinder you already own toward the saving.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>Longobucco and Woodburn-Simmonds describe different kitchens and milk preferences. Lifestyle Lab’s film and article cover one evaluation. The owner reports help explain where a saved order goes wrong. They leave long-term repair odds unknown.</p>',
      sections: sections({
        orientation: ['The original Touch', 'The five seconds worth saving', `
          <p>At ${cite(5, 'Alyssa Longobucco’s house')}, her husband likes a 25-second espresso and she prefers hers at around 30. After five years with the Touch, the Food &amp; Wine writer still appreciates how easy it is for both of them to get the cup they want. She even uses the wand for matcha.</p>
          <p>Here’s how I’d set up those two orders. Once the espresso tastes right, tap <strong>Add New</strong>, start with a latte and give it the first drinker’s name. Do the same for the second, changing just the brew duration. ${cite(8, 'Lifestyle Lab’s demonstration')} shows how a favorite brings back grind time, shot length, milk texture and temperature together. You still have six places left.</p>
          <p>The important control sits off the screen. The ${cite(17, 'grind selector')} on the side sets how finely the burrs cut the beans. Changing the drink recalls how long the grinder runs. The dial stays where the last person left it.</p>`],
        setup: ['BES880BSS', 'Look for the little tamper under the grinder', `
          <p>In a ${cite(14, 'stainless Barista Touch listing')}, look for BES880BSS (Breville’s full US code is BES880BSS1BUS1) and a removable tamper tucked into the front of the machine. The <a href="${internalHref(path(impress))}">Barista Touch Impress BES881</a> has a large lever on the side. The two screens can look awfully alike in a small photo.</p>
          <p>After the initial rinse, use the two-cup single-wall basket for fresh beans. The ${cite(2, 'US instructions')} recommend preheating the handle and basket with hot water. Dry them, twist on the dosing funnel and slide the handle into the grinding cradle. Press Grind, settle the pile and tamp it level. Remove the funnel before locking the handle into the brew head.</p>
          <p>If you’re following ${cite(10, 'Lifestyle Lab’s 2022 video')}, check your box before ordering an extra dosing cup. Grounds spilled during that review. The ${cite(1, 'current US package')} includes a funnel for exactly that job.</p>`],
        grinder: ['Grind and dose', 'When the dial moves, put the basket back on the scale', `
          <p>${cite(6, 'Arne Preuss at Coffeeness')} got espresso he enjoyed after working through the relationship between the dial and the timer. A finer setting can deliver a different weight of coffee in the same number of seconds. Both the finer particles and the changed amount affect how quickly water gets through the basket.</p>
          <p>Start by weighing the empty handle and basket. Zero the scale, grind, then weigh them again with the coffee inside. If you change the grind to slow a fast pour, check that weight again and adjust the timer to get back to your original dose. Keep the funnel either on or off for both weighings.</p>`],
        espresso: ['In the cup', 'Try the short and long versions side by side', `
          <p>With the dial settled, make your usual double. Then try five more seconds on the Custom brew control with the same weight of grounds. Weigh each pour and taste a spoonful before adding milk. One might taste rounder on its own while the shorter, more concentrated shot comes through better in a full mug.</p>
          <p>Longobucco preferred the longer shot because she found it less bitter. Her five seconds are a useful experiment with your beans. If both drinks run too fast after you open a fresh bag, check the grind before you edit both favorites.</p>`],
        milk: ['Auto MilQ', 'A starting point for thin, silky foam', `
          <p>${cite(9, 'Matt Woodburn-Simmonds and the Home Coffee Expert team')} had their best automatic results for pouring art with cold milk at <strong>140°F and texture 2</strong>. They liked the way the foam mixed into a flat white, though a practiced hand still had more control over the final texture.</p>
          <p>Use the supplied steel jug. Rest its base on the tray sensor, lower the wand fully and check that the milk covers the ring on the tip. If the first pour leaves a thick mound in the cup, try less foam with the same carton. For a drier cappuccino, work up through the eight levels instead.</p>
          <p>Lifestyle Lab reported milk warmer than the display suggested. Woodburn-Simmonds found the temperature close to target. Jug contact and test methods weren’t standardized across the two reviews, so I’d set the temperature by how the finished drink tastes in your mug.</p>`],
        workflow: ['Two drinks', 'What to do while the first jug steams', `
          <p>Start the milk after the first espresso. While the automatic wand takes care of the jug, stay by the machine and knock out the spent coffee. Wipe the basket dry for the second order. Lift the wand to take the jug away, wipe it and lower it over the tray for its automatic purge. Pour before the milk separates.</p>
          <p>Now tap the second person’s drink. If you often find yourself tipping out the hopper at this point, I’d put the grinder money toward a separate single-dose model and pair it with the <a href="${internalHref(path(plus))}">Bambino Plus</a>. You keep automatic steaming and can weigh out one serving of decaf at a time.</p>`],
        design: ['Counter fit', 'Try lifting the hopper lid under your cabinets', `
          <p>Breville US lists 12.68 × 15.51 × 16.02 inches in width, depth and height. Give the machine a little more room on the dial side and leave a route out for the rear tank. A shelf just above the hopper can turn a quick refill into a two-handed shuffle with a full drip tray.</p>`],
        owners: ['Sharing the dial', 'One small note on the bag can save a lot of beans', `
          <aside class="review-community-evidence" aria-labelledby="owners-reddit-title"><h3 id="owners-reddit-title">Two first impressions from r/espresso</h3>
          <ul><li>JessicaOkayyy made five lattes on the first evening with help from other owners. The attraction was being able to make a stronger version of a familiar café drink.</li><li>TxBrandi got close to the intended weight in the cup but still found the shot sour. Another person in the house changed the setting before the owner could write it down.</li></ul></aside>
          <p>In ${cite(12, 'the second household')}, one combination produced 55 g of espresso and another produced 30 g. Both the dial and time changed. Write down three things on the bag once the shot tastes good. Record the grind number, the weight in the basket and the weight in the cup. You’ll have a way back even if someone else makes coffee tomorrow.</p>`],
        ownership: ['Cleaning and used machines', 'Ask to try the grinder and the tray sensor', `
          <p>On a used Touch I’d run a timed dose and a milk cycle with the original jug. Watch for a normal stop and purge. A seller who only runs hot water has shown you very little about the two parts that make this machine worth buying. Check ${cite(15, 'replacement accessories')} and ${cite(4, 'warranty eligibility')} before pricing an incomplete box.</p>
          <p>The ${cite(16, 'US care instructions')} distinguish the tablet cycle for the group from descaling for mineral deposits. Neither reaches the coffee oils on the burrs. Follow the grinder cleaning instructions for the upper burr and chute. Ask for service paperwork if there have been issues with either half of the machine.</p>`],
        compare: ['Four Brevilles', 'Which part of the latte would you like help with?',
          comparisonTablesHtml('Barista Touch BES880', models, 'Breville US listings on December 15, 2026. Dimensions follow each listing’s order. Confirm width and height with the seller for a tight fit. The Bambino Plus total needs a grinder for whole beans.')],
        value: ['Price check', 'The Pro can cost more than the Touch', `
          <p>On December 15, 2026, Breville US displayed ${cite(1, '$799.95 for the Touch')} and ${cite(18, '$849.95 for the Pro')}. I’d take the Touch at those prices even if I planned to learn manual steaming. The <a href="${internalHref(path(pro))}">Barista Pro</a> deserves a second look when it’s cheaper and you’re happy to hold the pitcher.</p>
          <p>At ${cite(7, '$999.95')}, the Impress cost another $200. I’d pay that difference for someone who finds an uneven tamp or overflowing basket frustrating. For a household with its own grinder, the ${cite(19, '$399.95 Bambino Plus')} leaves $400 for other things.</p>`],
        related: ['Other reviews', 'Spend the money on the job you’d like to hand off', recommendationCardsHtml([
          card(impress, 'Barista Touch Impress', 'Level the grounds', 'Pull a lever and get help correcting the next dose.'),
          card(pro, 'Barista Pro', 'Practice your milk', 'Try the manual wand if you like adjusting the angle of the jug.'),
          card(plus, 'Bambino Plus', 'Keep your grinder', 'Let a smaller machine take care of the milk.'),
          card(jet, 'Oracle Jet', 'Skip hand tamping', 'The grinder fills and presses the basket before you move the handle.'),
        ])],
        faq: ['Small controls', 'Barista Touch BES880 questions', faqHtml(questions([
          ['How do I save changes to the drink I just made?', 'Tap the small save icon after adjusting the drink. Add New lets you start another version from a standard style.'],
          ['Can I stop a shot by hand?', 'Hold Brew for about two seconds to enter manual extraction. Tap Brew to start and again to stop.'],
          ['What if I buy ground decaf occasionally?', 'Use the appropriate dual-wall basket and fill it yourself. You can leave the regular beans in the hopper.'],
          ['Can I make an Americano in my own mug?', 'Use the hot water control after brewing. Tap again to stop the water when your mug is full enough.'],
          ['Which way makes the grind finer?', 'A smaller number means a finer grind. The number on the display lets you check the dial position.'],
          ['How often should I change the filter?', 'The US guide gives three months or 40 L at hardness level 4. Its volume allowance rises to 60 L at level 2. Check the hardness setting for your water.'],
        ]))],
      }),
      sources,
      finalTitle: 'Who gets to choose the next bag?',
      finalVerdict: ['A couple can spend years making different lattes from one hopper. I’d start by finding a bag both people like and use the Touch to make two distinct drinks from it.', 'If your tastes part ways at the bag itself, consider how often you’ll switch. A dual-wall basket of ground decaf covers the occasional evening cup. Two different fresh coffees every morning make a much better argument for a separate grinder.'],
    },
    video: { ...review.video, note: 'Lifestyle Lab shows the original Touch and its recipe screen. The current US kit adds a funnel that helps contain grounds.' },
  };
}

function dynamicDuo(review: Review): Review {
  const disclosure = 'Coffeedant researched the BEP920 without testing the pair. I checked Breville’s bundle against the two US component manuals, Kaffeemacher’s European Dual Boiler tests, GearLab’s Smart Grinder Pro evaluation and separate owner histories.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Dynamic Duo BEP920', us('bep920'), 'The two appliances, included cradles, baskets, jug and separate sets of dimensions.'],
    ['Breville US, Dual Boiler BES920', us('bes920'), 'The machine on its own, heated group, simultaneous extraction and steam, and December 15, 2026 price.'],
    ['Breville’s US bundle comparison', us('bep920?sku=BEP920BSS1BUS1'), 'December 15, 2026. The store showed a $1,499.95 selling price alongside $1,699.95 for the pair.'],
    ['Kaffeemacher tests the Sage Dual Boiler', 'https://kaffeemacher.de/en/blogs/coffee-knowledge/sage-dual-boiler-test', 'European SES920. Warm-up with a flush through the handle, working depth and weighing shots after changes to grind.'],
    ['Seattle Coffee Gear, Dynamic Duo Crew Review', 'https://www.youtube.com/watch?v=rMabm0KhcVk', 'Retailer video from November 21, 2020. Useful for seeing both units together and the path between them.'],
    ['Breville US, Dual Boiler instructions', 'https://assets.breville.com/BES920/BES920_USCM_IB_Y23_LR.pdf', 'Y23 edition. See pages 11–17 for button programming, startup, steam temperature and preinfusion.'],
    ['Breville US, Smart Grinder Pro BCG820', us('bcg820'), 'Conical burrs, 60 settings, digital dosing timer, dimensions and December 15, 2026 price.'],
    ['AutomaticGoldenSun on r/espresso', 'https://www.reddit.com/r/espresso/comments/1tkyu8l/why_the_breville_dual_boiler_is_my_forever_machine/', 'A Dual Boiler owner’s experience across seven years with annual service. The grinder was outside that assessment.'],
    ['Breville US, Smart Grinder Pro instructions', 'https://assets.breville.com/BCG820/BCG820_USCM_IB_L26_LR.pdf', 'L26 edition. Pages 9–15 cover the espresso range, 58 mm cradle, size 12 starting point, pause, timer and upper burr.'],
    ['ProductReview Australia, Dynamic Duo owners', 'https://www.productreview.com.au/listings/breville-dynamic-duo-bep920', 'Joseph T. on separate grinder and machine issues with an Australian BEP920BKS. Regional warranty outcomes differ.'],
    ['Genaveve Bradshaw at GearLab', 'https://www.techgearlab.com/reviews/kitchen/coffee-grinder/breville-the-smart-grinder-pro', 'The grinder’s pause function and a repeated pour-over test. Its dose spread applies to that brew method.'],
    ['Breville, instructions linked from the US bundle', 'https://assets-dam.foodthinkers.com/ZKCA55LU/at/hf7qhgqx2f47x7mhp2jhzh5/BEP920-instruction-manual.pdf', 'The brewer section uses BES920XL. Use the separate BCG820 book for grinder setup.'],
    ['Breville US, Barista Touch BES880', us('bes880'), 'One body with automatic milk. Manufacturer price checked December 15, 2026.'],
    ['Breville US, Oracle Dual Boiler BES995', us('bes995'), 'Simultaneous brewing and steaming with automatic tamping. Store price checked December 15, 2026.'],
    ['Breville US, Oracle Jet BES985', us('bes985'), 'The Jet queues automatic milk to start after extraction.'],
    ['Erin Bashford at Tom’s Guide', 'https://www.tomsguide.com/home/coffee-makers/breville-oracle-dual-boiler-review', 'The Oracle’s height in her kitchen helps explain why the US specification order needs checking.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Dynamic Duo BEP920', priceClass: '$1,499.95 for both', quickDecision: 'Take both at this price, even if you already own a grinder.', dimensions: '14.7 in brewer and 8.3 in grinder widths on the bundle page', heating: 'Separate boilers and a heated group', coffeeSetup: 'Smart Grinder Pro beside a 58 mm handle', milkWorkflow: 'Steam by hand while brewing', bestFor: 'Two cappuccinos and a grinder you can replace' },
    { name: 'Dual Boiler BES920', href: path(boiler), priceClass: '$1,599.95 before grinder', quickDecision: 'Buy it separately when the price drops below the pair and you have the grinder covered.', dimensions: '37.9 × 40.3 × 37.1 cm in the US listing', heating: 'Same dual boilers', coffeeSetup: '58 mm and your choice of grinder', milkWorkflow: 'Manual steam during extraction', bestFor: 'A carefully chosen grinder' },
    { name: 'Barista Touch BES880', href: path(touch), priceClass: '$799.95', quickDecision: 'Spend less and use one appliance if you make one latte at a time.', dimensions: '12.68 × 15.51 × 16.02 in', heating: 'ThermoJet', coffeeSetup: 'Integrated grinder, 54 mm hand tamp', milkWorkflow: 'Automatic after espresso', bestFor: 'One short stretch of counter' },
    { name: 'Oracle Dual Boiler BES995', href: path(oracle), priceClass: '$2,999.95', quickDecision: 'Keep simultaneous steaming and hand off tamping as well.', dimensions: 'Allow roughly 18 in in height and check hopper access', heating: 'Dual boilers', coffeeSetup: 'Integrated grinder, automatic 58 mm tamp', milkWorkflow: 'Automatic or manual during the shot', bestFor: 'A shared machine with less hand work' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Dynamic Duo BEP920 Review – Check the Bundle Before Buying the Dual Boiler',
    description: 'Breville priced the BES920 Dual Boiler and BCG820 Smart Grinder Pro together for $100 less than the brewer alone. Here’s how to judge the pair after the sale.',
    verdictLabel: 'Two separate appliances for a full espresso setup',
    verdict: 'I’d check the Dynamic Duo even if you already have a grinder. On December 15, 2026, Breville US listed the BES920 Dual Boiler with the Smart Grinder Pro for $100 less than the Dual Boiler by itself. You can keep using your favorite grinder. Once the bundle costs more, I’d only pay the difference if I had a job for the second machine.',
    assessment: 'The Dual Boiler can steam through a double espresso and lets you fine-tune the first seconds of the pour. The separate grinder suits a regular house blend and can move to filter duty later.',
    author: { ...review.author, note: 'I priced the brewer, the grinder and the bundle separately. Then I checked what would happen if the bundle alone went back to its regular price.' },
    price: price(review, 'US Dynamic Duo with Smart Grinder Pro', 'Compare the complete BEP920 against the BES920 machine alone'),
    links: [
      { label: 'Check the Dynamic Duo at Breville', href: us('bep920'), primary: true, note: 'US Dual Boiler and Smart Grinder Pro together' },
      { label: 'Check the Dual Boiler alone', href: us('bes920'), note: 'Subtract this price from the cost of the pair' },
    ],
    facts: facts([
      ['BEP920 bundle', 'BES920 Dual Boiler plus BCG820 Smart Grinder Pro'],
      ['Brewer', '58 mm stainless steel portafilter and heated group'],
      ['Milk', 'Dedicated steam boiler and a manual steam lever'],
      ['Water', 'Top-fill 2.5 L tank, removable at the back'],
      ['Grinder', '60 settings overall, positions 1–30 recommended for espresso'],
      ['Grind timer', 'Programmable in steps of 0.2 seconds'],
      ['Included cradles', '58 mm and 50–54 mm'],
    ]),
    quickAnswers: questions([
      ['Is BEP920 an upgrade to the BES920?', 'BEP920 is the package code. The extra appliance is the BCG820 Smart Grinder Pro.'],
      ['Do the machines have to sit together?', 'No. Each has its own controls and cord. Place the grinder where you have space to fill and tamp.'],
      ['Will the grinder stop at 18 grams?', 'It stops at a set time. Weigh a few baskets to set the timer for your beans.'],
      ['Can I steam and brew together?', 'Yes. The steam boiler can supply the wand while the brew boiler feeds the coffee.'],
      ['Can I swap in a different grinder?', 'Yes. The brewer works on its own and accepts a prepared 58 mm handle.'],
      ['When would you buy just the brewer?', 'When it’s cheaper on its own and I’d rather spend the difference on another grinder.'],
    ]),
    bestFor: ['A home moving from an all-in-one to separate appliances', 'A pair of regular cappuccino orders', 'Someone who wants to upgrade the grinder later'],
    avoidIf: ['One machine already fills your available space', 'You need automatic milk and tamping', 'The bundle premium would eat into the budget for a grinder you prefer'],
    pros: ['A heated group with separate brew and steam controls', 'Both appliances remain useful independently', 'A 58 mm cradle lets you grind straight into the handle'],
    cons: ['Two plugs and two work areas', 'The grinder timer can need adjusting with a new bag', 'Published dimensions differ between the bundle and component listings'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The BES920 gives you control over both the beginning and end of extraction.', 'Keep the first few seconds steady while you tune the BCG820.', [4, 6, 9],
        ['Start', 'The brewer lets you change preinfusion duration and power.', 'Leave these alone until the new coffee pours evenly.'],
        ['Stop', 'The cup buttons can use time or volume.', 'Weigh the result after a change in grind.']],
      milk: ['A separate boiler supplies steam through the espresso pour.', 'The manual wand makes sense if you enjoy pouring two drinks in quick succession.', [1, 2, 6],
        ['Small jug', 'Breville suggests a lower steam temperature for a little more control.', 'Try it if the milk heats before you have time to mix in the foam.'],
        ['Bigger drink', 'The steam temperature can rise independently.', 'Keep the espresso recipe the same.']],
      workflow: ['The portafilter fits under the grinder and moves directly to the brewer.', 'Keep one clear place in between to level the grounds.', [5, 6, 9, 11],
        ['Mounded grounds', 'The BCG820 has a ten-second pause.', 'Settle the coffee and resume before it spills.'],
        ['Early start', 'The BES920 can switch on at a set time.', 'Use the timer if you make coffee on a schedule.']],
      build: ['You can service the grinder without losing the brewer.', 'Check both units separately before paying for a used pair.', [1, 7, 8, 10],
        ['Water', 'The brewer can be filled from above.', 'Allow space for a pitcher to tip.'],
        ['Clearance', 'The two US pages disagree on the grinder’s height.', 'Get the seller to measure it with the hopper fitted.']],
      features: ['The grinder covers filter coffee and espresso with two independent controls.', 'Change grind size for flow and time for dose.', [6, 7, 9],
        ['Espresso range', 'Breville puts espresso at the fine end of the sixty positions.', 'Try setting 12 before adjusting one click at a time.'],
        ['Grinder timer', 'Grind Amount changes the time by a fifth of a second.', 'Check a small change on the scale before saving.']],
      value: ['The December 15, 2026 bundle beat even the standalone brewer price.', 'Recalculate the difference with comparable warranties and delivery.', [1, 2, 3, 7],
        ['No grinder yet', 'A separately purchased Smart Grinder Pro was $159.95 at that check.', 'Treat its live price as the most you’d add for it in the box.'],
        ['Already equipped', 'The Dual Boiler accepts coffee from your existing grinder.', 'Put a value of zero on an accessory you would leave boxed.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>Seattle Coffee Gear’s video shows the complete set. The measured warm-up belongs to a European Sage machine and GearLab’s dosing test used filter coffee. Neither test establishes how many grams a US pair will deliver for espresso. The store comparison excludes taxes and shipping.</p>',
      sections: sections({
        orientation: ['The bundle math', 'How much are you paying for the grinder?', `
          <p>Subtract the price of the <a href="${internalHref(path(boiler))}">Dual Boiler alone</a> from the price of the ${cite(1, 'complete Dynamic Duo')}. That difference is the cost of adding the grinder. I’d do the subtraction even if both listings show a sale badge.</p>
          <p>On December 15, 2026, ${cite(3, 'the pair was $1,499.95')} at Breville US. The same store showed ${cite(2, 'the brewer at $1,599.95')} and ${cite(7, 'the grinder at $159.95')}. Buying the two separately came to $1,759.90. The box saved $259.95 for someone who needed both and $100 for someone who only wanted the brewer.</p>
          <p>Now try the $1,699.95 crossed out on the bundle page. If the machine alone stayed at $1,599.95, the grinder would cost you an extra $100. At that price I’d take it for a first espresso setup. If you’re already happy with your grinder, keep the hundred.</p>`],
        setup: ['Unpacking', 'Use the larger of the two cradles', `
          <p>For the brushed stainless BEP920BSS1BUS1, the ${cite(12, 'book linked from the US package')} calls the brewer BES920XL. The current machine page uses BES920. Look for the separate BCG820 Smart Grinder Pro alongside it and check that both appliances are present in an open box. A photo of a Dual Boiler with a loose tamper tells you nothing about the grinder.</p>
          <p>Fit the <strong>58 mm cradle</strong>. The smaller one suits a 50–54 mm handle. Start with the two-cup single-wall basket and your usual beans. The ${cite(9, 'BCG820 manual')} suggests grind size 12 as a first try. The two-shot selection starts a timer, so keep a scale nearby.</p>
          <p>Breville recommends setting Auto Start 15 minutes ahead of the first drink. ${cite(4, 'Kaffeemacher’s team')} waited at least eight minutes on a European Sage SES920 and ran a double shot of water through the empty handle to warm it. That’s a useful explanation for the difference between seeing a ready light and holding a warm portafilter. I’d use Breville’s scheduled start for a US kitchen.</p>`],
        espresso: ['Two timers', 'A double on the grinder and a double on the brewer', `
          <p>Pressing two shots on the grinder and two cups on the machine gives you two timed operations at the factory settings. Neither clock knows how many grams are in your cup.</p>
          <p>For a first comparison, try ${cite(4, 'Kaffeemacher’s starting dose of 18 g')} and put the coffee cup on a scale. The team looks for 36–45 g of espresso across both spouts. If the BES920’s preset 30 seconds yield much more and it tastes thin, try one click finer on the BCG820. Check the dry weight again before touching the brew button.</p>
          <p>Once you like the result, program the grinder time. On the brewer you can stay with seconds or choose volume in the advanced menu. The Kaffeemacher team checked several cups on a scale after setting the volume because changing the grind could still change the amount in the cup.</p>`],
        milk: ['Manual steam', 'A small flat white can use a gentler setting', `
          <p>The BES920 has a setting I’d try before buying a different steam tip. If the milk in a small pitcher gets hot before you’ve folded in the bubbles, ${cite(6, 'Breville suggests lowering the steam boiler temperature')}. It reduces the force at the wand. The brew temperature can stay right where you set it for espresso.</p>
          <p>Get the coffee pour settled before trying both jobs together. Then start a programmed double, open the steam lever and concentrate on the milk while the cup button handles the stop. Wipe and purge the wand after use. For a second cappuccino you can start preparing the next basket without waiting for the machine to cool back down.</p>`],
        workflow: ['From burrs to basket', 'There’s a pause button for the messy bit', `
          <p>${cite(11, 'Genaveve Bradshaw at GearLab')} liked being able to pause the grinder halfway to settle a mound of grounds. Press Start/Pause, give the basket a gentle tap and resume within ten seconds. The grinder finishes the time it had left.</p>
          <p>Bradshaw also recorded just a gram of variation across repeated doses for pour-over. That’s encouraging if you plan to keep the grinder for filter coffee later. For espresso, I’d check the spread across a few baskets at your own finer setting. The test used 21 g at a pour-over grind.</p>`],
        build: ['Counter measurements', 'The two listings disagree by four inches', `
          <p>Breville’s ${cite(1, 'bundle page')} lists the grinder at 19.4 inches tall. Its ${cite(7, 'standalone page')} says 15.3. If the cabinet comes down at 18 inches, that difference decides whether you can fill the hopper in place. Ask for an assembled measurement including the lid before ordering.</p>
          <p>The pair’s listed widths add up to 23 inches before you leave somewhere to tamp. You can put the grinder around a corner. Keep the brewer near the edge, bearing in mind that the handle projects forward. Kaffeemacher measured 44.5 cm, about 17.5 inches, from back to handle tip on its European machine.</p>`],
        features: ['After the first bag', 'Which adjustment earns its place?', `
          <p>The BCG820 offers 60 positions from espresso to coarse coffee. Breville suggests the first 30 for espresso. If one click makes the shot too slow and the next leaves it thin, the 0.2-second timer adjustment gives you a way to try a slightly different amount in the basket. Weigh the result so you know what changed.</p>
          <p>Over on the Dual Boiler, two settings govern how the coffee gets wet before full pressure. You can change preinfusion time and power separately. I’d wait until the grinder delivers a familiar dose, then try a little more time on a coffee that tastes uneven. Keep the final drink weight steady and decide by taste if the extra step helped.</p>`],
        value: ['Longer ownership', 'A spare grinder can have a second career', `
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">What happened to the two appliances over time?</h3><ul>
          <li>On r/espresso, AutomaticGoldenSun described more than 6,000 shots in seven years with a Dual Boiler serviced annually. Front filling and retractable wheels still mattered when choosing a replacement.</li>
          <li>Joseph T. reported a grinder problem after 16 months with an Australian Dynamic Duo making five to eight coffees on a busy day. Later, a move to an Oracle left a separate grinder to sell.</li></ul></aside>
          <p>${cite(8, 'The first account')} concerns the brewer alone. ${cite(10, 'The Australian owner')} had a BEP920BKS with different local service arrangements. The practical point for a US buyer is that you can keep making espresso with another grinder while the BCG820 is away. If you upgrade for finer adjustments, the old grinder can stay set for a morning pour-over.</p>`],
        comparisons: ['Other setups', 'When does one appliance make more sense?',
          comparisonTablesHtml('Dynamic Duo BEP920', models, 'Breville US prices on December 15, 2026. Body sizes follow the product listings. The two grinder pages disagree and the Oracle height estimate uses Tom’s Guide as a cross-check. Confirm clearance with your seller.')],
        ownership: ['Secondhand checks', 'Ask for two demonstrations and both serial numbers', `
          <p>Watch the grinder fill a basket in the large cradle, pause and finish the dose. Then have the seller make a double and steam milk at the same time. Listen for the steam to stop when the lever closes. Check the top-fill opening, the removable tank and the tray for evidence of leaks.</p>
          <p>Ask how often the grinder was brushed out and when the brewer last showed <strong>Clean Me</strong>. That cycle backflushes the group. Water hardness and mineral scale are a separate conversation. Check the ${cite(6, 'brewer manual')} for the unit in front of you and use the ${cite(9, 'grinder book')} for burr care. I’d value an untested grinder at zero in a used deal.</p>`],
        recommendations: ['Other reviews', 'Keep the boilers or save the counter space', recommendationCardsHtml([
          card(boiler, 'Dual Boiler BES920XL', 'Choose the grinder first', 'See the machine on its own if the bundle premium would buy the grinder you prefer.'),
          card(oracle, 'Oracle Dual Boiler', 'Automate the tamp', 'Keep the steam boiler and let the machine prepare the basket.'),
          card(touch, 'Barista Touch', 'One machine', 'Save milk recipes when the household only makes one drink at a time.'),
          card(jet, 'Oracle Jet', 'A short morning routine', 'Queue milk after the shot and skip the manual tamper.'),
        ])],
        faq: ['Buttons and baskets', 'Dynamic Duo BEP920 questions', faqHtml(questions([
          ['Does the Smart Grinder Pro take a grounds bin?', 'Yes. The bundle includes a lidded container. Remove the portafilter cradle to slide it into place.'],
          ['Why can’t I select more than two shots?', 'The grinder limits the shot count to two while a portafilter cradle is fitted.'],
          ['Can I use a bag of ground coffee?', 'The Dual Boiler includes dual-wall baskets for preground coffee. Fill one by hand and leave the BCG820 off.'],
          ['Will the shot timer stay on long enough to read?', 'The BES920 shows the elapsed time during extraction and for ten seconds after it ends.'],
          ['What brew temperature does it start at?', 'The US factory setting is 200°F. The brew menu covers 190–205°F.'],
          ['Is there a tamper in the box?', 'The brewer stores a removable 58 mm tamper. The Razor tool checks the height of the coffee after tamping.'],
        ]))],
      }),
      sources,
      finalTitle: 'Would you buy this grinder on its own?',
      finalVerdict: ['If the two-appliance box is still cheaper, the decision takes about as long as checking the two totals. Confirm the seller and warranty and buy the pair.', 'Once there’s a premium, picture where the Smart Grinder Pro will be in a year. Still making your doubles or grinding for the morning filter pot? It has a job. Sitting in a cupboard while you use another grinder? Put the difference toward that grinder now.'],
    },
    video: { ...review.video, note: 'Seattle Coffee Gear shows the Dynamic Duo as a two-appliance setup. The retailer filmed this package in 2020.' },
  };
}

function oracleDualBoiler(review: Review): Review {
  const disclosure = 'This is a desk review of the US BES995. I checked Breville’s current manual against Erin Bashford’s Breville test, Sasha Muller’s two accounts of the Sage model, Kaffeemacher’s measurements and owner reports. Coffeedant did not test a machine or the connected scale.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Oracle Dual Boiler BES995', us('bes995?sku=BES995BSS1BNA1'), 'US brushed stainless, Auto Puck, 45 grind positions, Auto MilQ, connected scale support and December 15, 2026 price.'],
    ['Breville BES995 US instruction book', 'https://assets-dam.foodthinkers.com/ZKCA55LU/as/kbfnncc88s95tnwrwb4vf/BES995_USCM_IB_D26_LR', 'D26 edition. Pages 10 and 23 explain Auto Dial-In, Manual mode, timed shots and volume control.'],
    ['Breville US, BES995 support', 'https://www.breville.com/en-us/producthub/bes995', 'Registration, machine-specific help and service contact.'],
    ['Erin Bashford at Tom’s Guide', 'https://www.tomsguide.com/home/coffee-makers/breville-oracle-dual-boiler-review', 'Roast changes, weighing a filled double basket, steaming Oatly Barista by hand and comparing it with Auto MilQ.'],
    ['Sasha Muller at Expert Reviews', 'https://www.expertreviews.co.uk/home-garden/small-appliances/coffee-machines/sage-oracle-dual-boiler-review', 'Three consecutive pours on an early UK review unit. A change in drink size brought his preferred balance.'],
    ['Kaffeemacher’s Sage Oracle Dual Boiler test', 'https://kaffeemacher.de/en/blogs/coffee-knowledge/sage-oracle-dual-boiler-test', 'European machine. Dose variation, retained grounds and temperature stability across a run of shots.'],
    ['Sasha Muller at Ideal Home', 'https://www.idealhome.co.uk/all-rooms/coffee/sage-oracle-dual-boiler-espresso-machine-review', 'The same reviewer as Expert Reviews. Extra detail on startup, dairy and Oatly Barista.'],
    ['markds- on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1qklj8w/reliability_of_oracle_dual_boiler/', 'An account of interruptions during extraction, including on a replacement.'],
    ['TomT9 on Oracle software', 'https://www.reddit.com/r/BrevilleCoffee/comments/1u5h1yr/oracle_dual_boiler_software_missed_opportunities/', 'An owner’s earlier experience with reboots and wish for scale connectivity. See the current US guide for supported features.'],
    ['True_Television5098 on grinder cleaning', 'https://www.reddit.com/r/BrevilleCoffee/comments/1wah65k/sagebreville_oracle_dual_boiler_bes995ses995/', 'An upper burr the owner could not unlock for cleaning. The post covers the BES995 and SES995 family.'],
    ['Kaffeemacher tests the European Oracle Dual Boiler', 'https://www.youtube.com/watch?v=4Pdar-B0oss', 'German-language video for the written evaluation, published November 8, 2025.'],
    ['Breville US, Precision Scale Duo', us('bea900v1blkna1a'), 'The scale is sold separately. The US store lists Bluetooth support for Oracle Dual Boiler and Oracle Jet.'],
    ['Breville US, Oracle Jet BES985', us('bes985'), 'ThermoJet, automatic tamp and queued milk. Store price checked December 15, 2026.'],
    ['Breville US, Dynamic Duo BEP920', us('bep920'), 'The separate Smart Grinder Pro and manual Dual Boiler package, priced December 15, 2026.'],
    ['Breville US, Dual Boiler BES920', us('bes920'), 'Brewer without a grinder or automatic tamper. Store price checked December 15, 2026.'],
    ['Breville US, Barista Touch Impress BES881', us('bes881'), 'Lever-assisted tamping with dose correction and automatic milk.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Oracle Dual Boiler BES995', priceClass: '$2,999.95', quickDecision: 'Choose this for automatic tamping and a second milk drink while the first cup is still hot.', dimensions: 'About 15 in wide and 17 in tall in Tom’s Guide', heating: 'Separate steam and brew boilers', coffeeSetup: '45 grind positions with automatic adjustment', milkWorkflow: 'Steam during extraction', bestFor: 'Several milk drinks from the same beans' },
    { name: 'Oracle Jet BES985', href: path(jet), priceClass: '$1,999.95', quickDecision: 'Start a single latte quickly and queue milk to run after the espresso.', dimensions: '16.6 × 14.2 × 14.9 in on the US page', heating: 'ThermoJet', coffeeSetup: 'Automatic dose and tamp with grind guidance', milkWorkflow: 'Auto Queue after the pour', bestFor: 'One coffee before heading out' },
    { name: 'Dynamic Duo BEP920', href: path(duo), priceClass: '$1,499.95 for both', quickDecision: 'Keep the second boiler and get a grinder that can be replaced separately.', dimensions: 'About 23 in across both listed widths', heating: 'Dual Boiler BES920', coffeeSetup: 'Timed Smart Grinder Pro, hand tamp', milkWorkflow: 'Manual steam alongside the shot', bestFor: 'A two-appliance starter kit' },
    { name: 'Dual Boiler BES920', href: path(boiler), priceClass: '$1,599.95 before grinder', quickDecision: 'Pair the brewer with a grinder chosen for the lighter coffees you enjoy.', dimensions: '37.9 × 40.3 × 37.1 cm in the US listing', heating: 'Separate boilers and heated group', coffeeSetup: 'Choose your own grinder and dose', milkWorkflow: 'Manual wand with a steam lever', bestFor: 'Frequent changes of bean and recipe' },
  ];
  return {
    ...review, sku: 'BES995BSS1BNA1', updated: '2026-12-15',
    title: 'Breville Oracle Dual Boiler BES995 Review – It Adjusts the Grind for the Next Shot',
    description: 'One tester improved a slow pour in three tries. Another used a whole bag of light roast. See when Auto Dial-In helps and what the optional scale adds.',
    verdictLabel: 'For several flat whites from one favorite roast',
    verdict: 'I’d choose the Oracle Dual Boiler for a household that buys the same beans every week and makes a few flat whites in a row. The BES995 can adjust the grind after a slow pour, tamp the next basket and steam milk while the espresso runs. If you love opening a new bag of light roast every Saturday, I’d spend the money on a separate grinder and a Dual Boiler instead.',
    assessment: 'The two boilers pay off on the second milk drink. Auto Dial-In can help the next espresso flow better, but you still choose how much coffee ends up in the cup.',
    author: { ...review.author, note: 'What caught my eye was a reviewer getting down to a 32-second shot and still reaching for another control. The change he made after that explains how much room there is for personal taste.' },
    price: price(review, 'US BES995 in brushed stainless', 'The Precision Scale Duo is an optional extra'),
    links: [
      { label: 'Check the US Oracle Dual Boiler at Breville', href: sources[0].href, primary: true, note: 'BES995BSS1BNA1 in brushed stainless steel' },
      { label: 'Read the US BES995 guide', href: sources[1].href, note: 'Connected Scale, Auto Dial-In and manual controls' },
    ],
    facts: facts([
      ['US model', 'BES995BSS1BNA1 in brushed stainless steel'],
      ['Coffee', '58 mm portafilter with automatic grinding, dosing and tamping'],
      ['Grinder', '45 electronic settings and integrated Baratza burrs'],
      ['Screen', '5.7 inches with Auto and Manual modes'],
      ['Heating', 'Two stainless steel boilers and simultaneous steam'],
      ['Milk', 'Dairy, soy, almond and oat, 115–165°F and nine textures'],
      ['Brew by weight', 'Requires a separate compatible Precision Scale Duo'],
    ]),
    quickAnswers: questions([
      ['Does it change the grind on its own?', 'Yes. In Auto mode it can move the grinder after evaluating an extraction. The change affects the next basket.'],
      ['Will it make a latte from one tap?', 'You still move the handle, fill the jug, start steaming and pour the milk.'],
      ['How much coffee goes into a double?', 'Breville describes a 22 g basket dose. Reviewers weighed different amounts on their machines.'],
      ['Can I use my own coffee scale?', 'Yes for checking doses and pours. For the machine to stop by weight, Breville specifies its Bluetooth Precision Scale Duo.'],
      ['What separates it from the Oracle Jet?', 'The Jet can queue the milk after the shot. The BES995 can steam and brew together.'],
      ['Can I take over from the automatic grinder setting?', 'Turn off Auto Dial-In in Settings to make your own changes.'],
    ]),
    bestFor: ['A household making several milk drinks from the same bag', 'Someone who wants a full-size handle without hand tamping', 'Two people who want a choice of automatic and manual steam'],
    avoidIf: ['You change between very different roasts every day', 'You want a quick single drink from a cold start', 'Your favorite grinder is already on the counter'],
    pros: ['Motorized grind adjustment after extraction', 'Simultaneous espresso and steam with automatic milk options', 'A manual mode with control over preinfusion and bloom'],
    cons: ['The first shot with new beans can miss by quite a bit', 'The grinder can deliver different weights of coffee', 'Automatic stopping by weight costs extra'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The Oracle improved a slow pour for Muller but struggled with Bashford’s light roast.', 'Use a familiar coffee for the first few shots.', [2, 4, 5, 6],
        ['Grind response', 'Muller saw two automatic corrections before the third espresso.', 'Give the change a fresh basket before intervening.'],
        ['Drink size', 'A larger pour tasted better to him after the grind settled.', 'Adjust the amount in the cup if a short shot still tastes too intense.']],
      milk: ['The dedicated steam boiler keeps working during a shot.', 'You can choose automatic or manual milk without changing the espresso routine.', [1, 4, 7],
        ['Oat preset', 'Two reviewers tried Oatly Barista and disagreed on the automatic result.', 'Try it with your own carton before paying for the feature.'],
        ['By hand', 'Bashford preferred the stronger steam she got manually.', 'Take over the jug if larger bubbles keep hanging around.']],
      workflow: ['Auto Puck frees the person making coffee from tamping each round.', 'The handle still travels from grinder to group and back.', [1, 4, 7],
        ['One order', 'Muller allowed around five minutes for a cold start.', 'Use the scheduled start before breakfast.'],
        ['Second order', 'The two boilers let you start the milk while espresso is flowing.', 'Have the jug filled when you start the pour.']],
      build: ['The grinder, milk controls and display share one tall body.', 'Confirm the height and where you will get service.', [1, 3, 4, 10],
        ['Hopper', 'The tallest dimension in the US table appears first.', 'Ask for a floor-to-lid measurement before ordering.'],
        ['Burr access', 'One owner could not release the upper burr for cleaning.', 'Check the cleaning history when buying used.']],
      features: ['Auto Dial-In and connected weighing solve different problems.', 'Decide whether you want a change in grind, a precise stop or both.', [1, 2, 12],
        ['Auto', 'A slow or fast pour informs the next grind setting.', 'Keep the beans the same while it adjusts.'],
        ['With a scale', 'The paired accessory sends the weight in the cup to the machine.', 'Set the target yourself for each recipe.']],
      value: ['The Jet also handles the puck and supports the connected scale.', 'The extra cost is easier to justify for overlapping espresso and milk.', [1, 12, 13, 14],
        ['Single latte', 'Queued milk offers a simpler way to make one drink.', 'Consider the Jet before committing to the second boiler.'],
        ['Manual coffee', 'The Dynamic Duo has two boilers and a separate grinder.', 'Compare the package if you already like tamping by hand.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The two UK articles count as one reviewer’s experience. The European video and article describe the same testing team. The machines, coffees and software differed, so the shot times and doses below belong to those tests. Long-term US service outcomes and the accuracy of the optional scale on this machine remain open questions.</p>',
      sections: sections({
        orientation: ['Auto Dial-In', 'Three shots and one more change by hand', `
          <p>${cite(5, 'Sasha Muller at Expert Reviews')} watched his first espresso take almost a minute. His UK Sage Oracle Dual Boiler spotted the slow pour and moved the grinder coarser. Shot two took 39 seconds. Another correction brought the third down to around 32.</p>
          <p>All three worked in milk. On its own, the first espresso tasted harsh and bitter. He could pick out more fruit in the third, but something still bothered him. He was getting just 30–36 grams of drink from about 23.8 grams of grounds. That’s a concentrated little cup.</p>
          <p>Muller moved the drink size up one step. Out came 45 grams, and now the cherry and blackberry flavors made sense to him. That last change is the best reason to learn the screen. The machine had done a good job of getting the water through the coffee. It took a person to decide how much water belonged in the recipe.</p>`],
        setup: ['US version', 'Check the number before following an Oracle tutorial', `
          <p>The ${cite(1, 'brushed stainless model here is BES995BSS1BNA1')}. Look for the 5.7-inch screen with Auto and Manual modes and the electronic grinder adjustment. The <a href="${internalHref(path(jet))}">Oracle Jet BES985</a> queues milk, and the <a href="${internalHref(path(boiler))}">BES920 Dual Boiler</a> needs a separate grinder. Instructions for the original BES980 or BES990 Oracle Touch can send you looking for a control in the wrong place.</p>
          <p>Set water hardness during setup, let the machine finish its first flush and choose one coffee you know well. Use the double basket and keep the drink size steady across the first few shots. If the Oracle announces a grind change, let it make the next basket before changing anything else.</p>
          <p>For a useful check, weigh the empty handle with its basket, then weigh it again after tamping. Note the difference alongside the weight of the espresso. You can do this with an ordinary coffee scale.</p>`],
        espresso: ['Changing beans', 'What a whole bag of light roast revealed', `
          <p>${cite(4, 'Erin Bashford at Tom’s Guide')} liked the result from her dark roast in one shot. She used an entire 250 g bag trying to get her light roast right. One bag can’t settle how the Oracle will treat every light coffee, but I’d take that experience seriously if you buy small bags precisely because you enjoy trying something different every week.</p>
          <p>Her double doses often weighed 22 g. Muller saw about 23.8 g on early UK software. The ${cite(6, 'Kaffeemacher team')} typically got 21 to 21.5 g on a European machine, with occasional larger deviations. Different coffees and settings can change how much ground coffee fits in the same space. The differences between reviewers don’t tell us how much one machine varies from cup to cup.</p>
          <p>More revealing is what Kaffeemacher saw <em>within</em> its test. The team measured about 3 g of coffee left in the grinder and saw variation in the dose even though the brew temperature held close to target through a short run. Some of the next basket can still reflect the previous setting. That’s why I’d resist chasing every small change in the timer.</p>`],
        milk: ['Oatly Barista', 'Same carton, opposite verdicts on automatic steam', `
          <p>${cite(7, 'Muller’s account at Ideal Home')} puts automatic oat milk within reach of the silky texture he got from whole dairy milk. ${cite(4, 'Bashford')} tried the same Oatly Barista product and found the steam too weak on the oat setting to work larger bubbles back into the milk. She loved the fine foam she could make by hand.</p>
          <p>The two accounts don’t establish that the reviewers used matching jug volumes or foam settings. I’d try the oat preset first, then steam an equal amount by hand. If you prefer the second cup, the separate boiler still lets you work the jug while the espresso runs.</p>`],
        workflow: ['Two flat whites', 'The advantage starts once the boilers are hot', `
          <p>Muller put the cold start at about five minutes. Kaffeemacher reported roughly four on its sample. Breville lets you schedule a start or preheat over Wi-Fi with the Breville+ Coffee app. That’s useful if there’s a predictable gap between getting out of bed and making coffee.</p>
          <p>Fill the jug while the grinder doses and tamps. Transfer the handle, start the extraction and tap the milk control during the pour. You can finish both parts of the drink together. Knock out the coffee, rinse the basket and wipe the wand before the next round.</p>
          <p>If you make one drink whenever a meeting ends, I’d give the Jet the advantage. Its fast heater tackles the wait you actually notice. On a run of cappuccinos the BES995 saves you waiting for the espresso to finish before starting each pitcher.</p>`],
        build: ['Cabinet clearance', 'Get the height with the hopper fitted', `
          <p>Breville US labels 17.9 × 14.6 × 14.8 inches as width, depth and height. Bashford described a machine about 15 inches wide and 17 inches tall. If your cabinet is 16 inches above the counter I’d hold off until a seller measures the assembled machine from its feet to the lid.</p>
          <p>Leave room to tip beans into the hopper, reach the top fill and pull the drip tray straight out. The ${cite(11, 'Kaffeemacher video')} is useful for seeing how far your hands travel between grinder, brew head and jug.</p>`],
        features: ['The optional scale', 'Can it stop this shot at 45 grams?', `
          <p>Yes, with the ${cite(12, 'Precision Scale Duo')} connected. Breville’s ${cite(2, 'current US instructions')} show a default target of 45 g in Auto mode. The scale zeros itself when you start, and the Oracle stops extraction at the selected weight. The screen lets you change that target. A Bluetooth link to the scale is required for this feature.</p>
          <p>That can sound like the perfect answer to Muller’s short pours. There’s one catch. The scale under the cup sees the brewed espresso. It has no way to tell whether the grinder just put 21 g or 23 g in the handle. If the same 45 g drink starts tasting stronger, go back and weigh the dry dose.</p>
          <p>Without the accessory you can still select time or volume. Swipe up for Manual mode to adjust preinfusion, the pause that lets the wet coffee bloom and the extraction time. I’d experiment there once the dose and the amount in the cup are familiar.</p>`],
        value: ['The extra boiler', 'What does another $1,000 buy over the Jet?', `
          <p>On December 15, 2026, Breville US listed ${cite(1, 'the BES995 at $2,999.95')} and ${cite(13, 'the Jet at $1,999.95')}. The ${cite(12, '$99.95 Precision Scale Duo')} works with both and costs extra either way. I’d spend the additional $1,000 for a kitchen that uses simultaneous steam every day and wants the grinder to make its own adjustments.</p>
          <p>The ${cite(14, 'Dynamic Duo was $1,499.95')} that day, even below ${cite(15, 'the $1,599.95 brewer alone')}. If you can tamp and steam by hand, it gives you overlapping espresso and milk plus a separate grinder for half the price of the Oracle.</p>`],
        comparisons: ['Breville alternatives', 'Which parts of the morning can run together?',
          comparisonTablesHtml('Oracle Dual Boiler BES995', models, 'Manufacturer prices on December 15, 2026, before tax and any optional scale. Body dimensions come from Breville US except for the Oracle Dual Boiler estimate. Confirm the height in person.')],
        ownership: ['Buying used', 'Run two full drinks before taking it home', `
          <aside class="review-community-evidence" aria-labelledby="bes995-owner-title"><h3 id="bes995-owner-title">What three owners reported on r/BrevilleCoffee</h3><ul>
          <li>markds- experienced restarts during extraction and reported the problem again on a replacement unit.</li>
          <li>TomT9 said restarts seemed to have stopped and wanted a way to connect a scale. The US manual now covers that feature.</li>
          <li>True_Television5098 had trouble releasing an upper burr for cleaning on a machine in the BES995 and SES995 family.</li></ul></aside>
          <p>Ask the seller to show a complete grind, tamp and pour twice, identify the software version and open Connected Scale if that feature matters. The ${cite(8, 'restart report')} and ${cite(9, 'follow-up from another household')} leave the cause unsettled. Check what happens on the machine for sale.</p>
          <p>Ask when the grinder was cleaned and how the owner handled the ${cite(10, 'removable upper burr')}. For a stuck part, consult ${cite(3, 'Breville support')}. The cleaning menu has separate programs for the brew group, mineral scale and a blocked steam tip. Automatic milk still leaves you with a wand to wipe after every jug.</p>`],
        recommendations: ['Other reviews', 'Which job would you happily do yourself?', recommendationCardsHtml([
          card(jet, 'Oracle Jet', 'Let milk wait its turn', 'Keep the automated basket and get a quick start for a single coffee.'),
          card(duo, 'Dynamic Duo', 'Hand tamp with a separate grinder', 'Compare a full two-piece setup if you want to choose a different grinder later.'),
          card(boiler, 'Dual Boiler BES920XL', 'Choose each part', 'Start with the grinder you like for light roasts and add simultaneous steam.'),
          card(impress, 'Barista Touch Impress', 'Pull a lever', 'Get guidance on the dose while keeping automatic milk.'),
        ])],
        faq: ['Screen and settings', 'Oracle Dual Boiler BES995 questions', faqHtml(questions([
          ['Can I preheat it without a phone?', 'Set the clock and Auto Start on the machine. The app is useful for a change of plan.'],
          ['Where do I pair the Breville scale?', 'Open Settings, then Connectivity and Connected Scale. Turn Bluetooth on and select the powered scale nearby.'],
          ['Can I set a weight target in Manual mode?', 'Yes. With the compatible scale connected, hold Brew, choose your target and confirm it.'],
          ['Can I use my own grinder for an occasional decaf?', 'Yes. You’ll need to fill and tamp the 58 mm basket yourself. Bashford describes this option in her review.'],
          ['How do I rinse the group between orders?', 'Remove the handle and double tap the brew icon for a short rinse. Keep your hands clear of the hot water.'],
          ['Can I warm the cup separately?', 'Yes. Use the dedicated hot water spout before putting the cup under the coffee spouts.'],
        ]))],
      }),
      sources,
      finalTitle: 'Start with the coffee you already buy',
      finalVerdict: ['If you can try the machine, take your usual bag and make three drinks. Taste the first espresso on its own. By the third, ask whether you like the direction the automatic corrections have taken and whether the second boiler saved you any waiting.', 'A flat white drinker who likes the third cup and already has a second order to fill is the buyer I’d steer toward the BES995. For someone still changing beans, dose and grind, I’d keep the brewer and grinder separate.'],
    },
    video: { ...review.video, note: 'Kaffeemacher demonstrates the European Sage version in German. Its measurements describe that machine and the software used for the test.' },
  };
}

export function applyBreville09(review: Review): Review {
  if (review.slug === path(touch)) return baristaTouch(review);
  if (review.slug === path(duo)) return dynamicDuo(review);
  if (review.slug === path(oracle)) return oracleDualBoiler(review);
  return review;
}
