import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { internalHref, comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

const mag = 'gaggia-magenta-prestige-ri8702';
const cad = 'gaggia-cadorna-prestige';
const cm = 'gaggia-cadorna-milk';
const plus = 'gaggia-magenta-plus';
const jura = 'jura-e8';
const twin = 'jura-j8-twin';
const giga = 'jura-giga-10';
const bosch = 'bosch-500-series-verocafe-tpu40109';
const three = 'bosch-300-series-verocafe-tiu20307';
const eight = 'bosch-800-series';
const gag = (id: string) => 'https://www.gaggia-na.com/products/gaggia-' + id;
const ju = (id: string) => 'https://us.jura.com/en/homeproducts/machines/' + id;
const bs = (id: string) => 'https://www.bosch-home.com/us/en/product/espresso-machines/countertop-fully-automatic-coffee-machines/' + id;
const path = (slug: string) => '/espresso-machine/' + slug + '/';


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

function magenta(review: Review): Review {
  const disclosure = 'Coffeedant hasn’t tested the Magenta Prestige. I followed two cappuccino orders through the RI8702 instructions and checked what Gaggia charges for separate profiles. Arne Preuss at Coffeeness supplies the tasting notes.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Gaggia North America, Magenta Prestige', gag('magenta-prestige'), 'US dimensions, menu screens, coffee controls and $899 direct price on December 15, 2026.'],
    ['Gaggia, Magenta Prestige international specifications', 'https://www.gaggia.com/automatic-machines/magenta-prestige/', 'Drink order, adjustable spout, removable carafe and the newer Over Ice recipe. US specifications take precedence.'],
    ['Gaggia, RI8702 instruction manual', 'https://manuals.plus/m/027f42b0758a26d27e88785b9a9557010ccc1ddcabb567219397bdbb73842325', 'Reproduction on Manuals+. Beverage recipes, MEMO confirmation after dispensing and milk system maintenance. This edition includes Over Ice.'],
    ['Arne Preuss, Coffeeness Magenta Prestige review', 'https://www.coffeeness.de/en/gaggia-magenta-prestige-review/', 'An earlier machine in use. Preuss describes the latte macchiato and the limits of recipe memory. He did not test the added iced drink.'],
    ['Whole Latte Love, Magenta Prestige demonstration', 'https://www.youtube.com/watch?v=OKXhAiuOdM8', 'May 3, 2021. Retailer demonstration of the original menu, cup placement and carafe.'],
    ['Gaggia North America, Magenta Prestige manuals', 'https://www.gaggia-na.com/pages/gaggia-magenta-prestige-manuals', 'Use the instructions that match the machine in front of you.'],
    ['Gaggia North America, Cadorna Prestige', gag('cadorna-prestige'), 'Four profiles and an integrated milk carafe. US price on December 15, 2026.'],
    ['pizza_is_a_lie on r/superautomatic', 'https://www.reddit.com/r/superautomatic/comments/18ev06d/gaggia_magenta_prestige_thoughts_and_findings/', 'A short trial of a Gaggia UK loan machine, RI8702/01. The writer describes choosing amounts and moving through the menu.'],
    ['well_itseems on r/superautomatic', 'https://www.reddit.com/r/superautomatic/comments/1le9qzj/preventing_extra_water_in_gaggia_magenta_prestige/', 'One owner’s question about water at the beginning of a milk drink. The cause remains open.'],
    ['Gaggia North America, Magenta Plus', gag('magenta-plus'), 'Manual steam wand and US direct price on December 15, 2026.'],
    ['Gaggia North America, Cadorna Milk', gag('cadorna-milk'), 'Four profiles with Capp-in-Cup. US direct price on December 15, 2026.'],
    ['Whole Latte Love, current Magenta Prestige', 'https://www.wholelattelove.com/products/gaggia-magenta-prestige-super-automatic-espresso-machine', 'This retailer explicitly specifies Over Ice on its current stock. Other sellers may carry earlier machines.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Magenta Prestige', priceClass: '$899', quickDecision: 'Save one recipe per drink and put the whole carafe back in the fridge.', dimensions: '8.8 inches wide, top water access', heating: 'Automatic coffee and steam', coffeeSetup: 'Five grind steps, one memory per drink', milkWorkflow: 'Clip-on carafe', bestFor: 'One cappuccino and one latte drinker' },
    { name: 'Cadorna Milk', href: path(cm), priceClass: '$849', quickDecision: 'Keep two versions of the same drink for $50 less.', dimensions: 'Allow room beside the machine for milk', heating: 'Automatic coffee and steam', coffeeSetup: 'Four profiles', milkWorkflow: 'Capp-in-Cup with an external container', bestFor: 'People who disagree about the same drink' },
    { name: 'Cadorna Prestige', href: path(cad), priceClass: '$1,099', quickDecision: 'Keep separate recipes and a carafe that docks on the front.', dimensions: 'Clear the front to remove the jug', heating: 'Automatic coffee and steam', coffeeSetup: 'Four profiles', milkWorkflow: 'Integrated carafe', bestFor: 'Several regular milk orders' },
    { name: 'Magenta Plus', href: path(plus), priceClass: '$749', quickDecision: 'Save $150 and texture your own milk.', dimensions: 'Set aside space for a pitcher', heating: 'Manual steam', coffeeSetup: 'Automatic espresso', milkWorkflow: 'Steam wand', bestFor: 'A mostly black coffee household' },
  ];
  return {
    ...review, updated: '2026-12-15', sku: 'RI8702/46 North America, 110–120 V',
    title: 'Gaggia Magenta Prestige Review – Whose Cappuccino Gets Saved?',
    description: 'The Gaggia Magenta Prestige RI8702 remembers milk and coffee amounts for each drink. Here’s how to share it and when the cheaper Cadorna Milk makes more sense.',
    verdictLabel: 'A good match for two different orders',
    verdict: 'I’d happily share the Magenta Prestige with a latte macchiato drinker. I could keep my cappuccino short, they could fill a tall glass, and the machine would remember both. If we both wanted cappuccino in different proportions every morning, I’d buy the Cadorna Milk instead. It gives each of us a profile and Gaggia offered it for $50 less.',
    assessment: 'The case for the Prestige is its half-liter carafe. Clip it on, brew a drink, run the quick rinse and put the milk back in the fridge. You can get separate profiles with that same convenience on the Cadorna Prestige for $200 more at the December 15, 2026 US prices.',
    author: { ...review.author, note: 'The question I wanted the manual to answer was what happens to my usual order when a visitor makes a bigger one. Gaggia asks after the pour, which gives you a choice.' },
    price: price(review, 'Gaggia Magenta Prestige RI8702/46', 'Confirm the US voltage, carafe and drink menu with the seller'),
    links: [{ label: 'See the US Magenta Prestige', href: sources[0].href, primary: true, note: 'Compare the menu screens with the machine being offered' }],
    facts: facts([
      ['Recipe memory', 'One saved version of each beverage'],
      ['Milk', 'Removable 0.5 L carafe with automatic frothing'],
      ['Coffee', 'Five grind steps, five aroma levels and three coffee temperatures'],
      ['Space', '8.8 W × 14 H × 17.1 D inches'],
      ['Cup position', 'Adjustable dispenser and a raised espresso tray'],
      ['Water', '1.8 L, filled from above'],
      ['Iced coffee', 'Look for Over Ice on screen four of the current menu'],
    ]),
    quickAnswers: questions([
      ['Can two people save drinks?', 'Yes, provided each saves a different beverage. Saving a second cappuccino replaces the first one.'],
      ['Can a guest make a bigger cup?', 'Change the amounts before brewing. Decline the save prompt at the end to keep the usual recipe.'],
      ['Can I brew two milk drinks at once?', 'Make them in turn. The two-cup setting covers selected black coffees made from beans.'],
      ['Does it take ground decaf?', 'Yes. The pre-ground setting makes one cup and disables the aroma choice.'],
      ['Do all versions make iced coffee?', 'Earlier machines have a shorter menu. Ask to see Over Ice on the actual machine if it matters.'],
      ['What did Gaggia charge?', 'On December 15, 2026 Gaggia North America showed $899 for the Magenta Prestige and $849 for the Cadorna Milk.'],
    ]),
    bestFor: ['One regular milk drinker', 'Two people who choose different drinks', 'A narrow counter with room above it'],
    avoidIf: ['Everyone wants a different flat white', 'You need to make milk drinks in pairs', 'You’d rather wash a plain pitcher'],
    pros: ['Coffee and milk have separate amounts in milliliters', 'A visitor can leave your recipe intact', 'The same jug goes from the fridge to the machine'],
    cons: ['No personal profiles', 'Five grind positions leave fairly large steps', 'The carafe needs a daily wash even after quick rinses'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['A useful choice of dose and length goes some way toward making up for the five grind steps.', 'Work on a small black cup before adding milk.', [1, 3, 8],
        ['Starting recipe', 'The booklet lists a 40 mL espresso.', 'Check this before blaming the carafe for a weak cappuccino.'],
        ['Aroma', 'Five choices change the amount of coffee ground.', 'Try a higher dose before lengthening the shot.']],
      milk: ['The advantage is being able to switch milk proportions and drink order without fetching a pitcher.', 'Most useful if people like different drinks.', [2, 3, 4],
        ['Cappuccino', 'The booklet pairs 40 mL coffee with 120 mL milk.', 'Pick this when you want to taste the coffee.'],
        ['Latte macchiato', 'A taller milk portion goes in first.', 'Use a glass with space for the foam.']],
      workflow: ['Gaggia asks whether to save the change after the drink is made.', 'Guests can make one-off changes.', [3, 4, 8],
        ['Guest cup', 'You can decline the change.', 'Show visitors this last step.'],
        ['Same drink twice', 'One recipe survives per drink.', 'Choose profiles if both versions matter daily.']],
      build: ['A slim body houses a removable brewing unit and a separate milk jug.', 'Leave space above the machine and in the refrigerator.', [1, 2, 3],
        ['Tank', 'The water comes out through the top.', 'Measure the gap below a cabinet.'],
        ['Carafe', 'The lid and milk path separate for cleaning.', 'Check the complete assembly on a used machine.']],
      features: ['The milliliter controls carry over between the different generations more reliably than the iced menu.', 'Ask for a photo of the last menu screen.', [1, 3, 4, 12],
        ['Current version', 'Over Ice uses a slower, cooler pour.', 'Keep ice ready.'],
        ['Earlier version', 'The original review predates that recipe.', 'Judge an older offer on its hot drinks.']],
      value: ['Gaggia’s own range offers cheaper profiles and a cheaper wand.', 'Price the convenience of the docking carafe separately.', [1, 7, 10, 11],
        ['Four profiles', 'Cadorna Milk was $50 less on December 15, 2026.', 'Check that its menu includes your drink.'],
        ['Profiles and jug', 'Cadorna Prestige cost $200 more.', 'Pay the difference for several daily variations.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The RI8702 booklet covers the version with Over Ice. The 2021 video shows an earlier machine. I used the current North American page for the kitchen measurements and kept a UK loan machine separate from the US model. The coffee and milk amounts below come from Gaggia’s recipe chart. Actual volume with foam will vary.</p>',
      sections: sections({
        orientation: ['A shared kitchen', 'Two people, three ways to order', `
          <p>You take a 40 mL espresso with 120 mL of milk. Your partner likes the same coffee with twice the milk. Gaggia already has a button for each of you. Those are the starting amounts for cappuccino and latte macchiato in the ${cite(3, 'RI8702 recipe chart')}.</p>
          <p>Now suppose you both want cappuccino, one quite strong and the other mild, with the same amount of foam. You’ve found the reason I’d hesitate over this machine. <strong>Every drink has a memory of its own. Every person shares it.</strong></p>
          <p>There’s a third possibility. Your partner has a tall cappuccino on Sundays and drinks black coffee the rest of the week. In that house I’d leave the short one saved. A Sunday adjustment takes a few taps.</p>`],
        setup: ['First morning', 'Keep your two cups next to the screen', `
          <p>Take out the cups you really use before settling on a recipe. A latte macchiato starts with 240 mL of milk, then takes coffee and needs room for foam. A little espresso cup belongs on the raised support under the dispenser. The ${cite(1, 'US specifications')} give about 4.3 to 5.9 inches of clearance at the regular spout.</p>
          <p>Set the water hardness with the included strip and follow the first rinse in the ${cite(6, 'matching instructions')}. Load the hopper with a coffee you know. When you find the right level in your own cup, write down both amounts. They’re easy to put back if someone saves over your drink.</p>`],
        espresso: ['Black coffee', 'Find out where the coffee went', `
          <p>Start with the 40 mL espresso and taste it on its own. If it seems thin here, try the next aroma setting on the same length. If it tastes good here but disappears in a latte, leave the grinder alone. Take some milk out of the recipe.</p>
          <p>The ${cite(3, 'flat white setting')} gives you another useful experiment. Gaggia lists two 40 mL coffees to 80 mL of milk. In the café au lait you get 90 mL of each. Both look like equal parts on paper. The flat white gets there with two separate espresso extractions. It’s the one I’d try first when a large mug tastes too milky.</p>
          <p>There are only five positions on the ceramic grinder. If the pour needs attention, follow the manual and move one step while it’s running. Give the new setting a couple of cups before deciding what to do next.</p>`],
        milk: ['The carafe', 'A tall cappuccino and a latte macchiato taste different', `
          <p>${cite(4, 'Arne Preuss at Coffeeness')} liked the layers in the latte macchiato. Milk goes in first and the coffee sinks through the foam. That changes the first sip. Someone who wants coffee and foam together may prefer to lengthen the milk on cappuccino even though there’s a perfectly good tall drink on the next screen.</p>
          <p>That matters if you’re thinking of using another drink button as a spare memory. Try it before committing. A cortado gives you a much shorter starting point, with 30 mL milk against the same 40 mL coffee. Compare how each one pours in a clear glass.</p>
          <p>For a second drink leave the carafe in place and start again. Only selected black coffees offer two cups in one go. For two matching lattes I’d also look at the <a href="${internalHref(path(bosch))}">Bosch 500 Series VeroCafe</a>.</p>`],
        workflow: ['Recipe memory', 'What to tell a guest at the end of the pour', `
          <p>You can choose coffee and milk amounts separately on the color screen. Once the machine has poured a changed recipe it asks whether you want to save it. Say yes and that version becomes the usual one. Decline and the next person gets the old recipe.</p>
          <p>The ${cite(3, 'MEMO instructions')} are unusually clear on that last point. I’d teach a guest to decline before showing them how to change the drink. Restoring the factory recipes affects the whole menu, which is a lot of trouble to fix a single outsized morning coffee.</p>`],
        build: ['Counter space', 'A narrow machine still needs a clear path upward', `
          <p>The body takes up just 8.8 inches across the counter. Allow for 17.1 inches of depth and space to pull the tray forward. A shelf just above the 14-inch top can make a daily water refill awkward. The ${cite(2, 'tank lifts out from above')}.</p>
          <p>Check the fridge door too. The half-liter milk jug leaves the machine with the lid and dispensing pieces attached. The convenience of docking it each morning depends on having a place to put it the night before. The ${cite(5, 'Whole Latte Love demonstration')} shows the shape to allow for.</p>`],
        features: ['Over Ice', 'Ask to see the fourth drink screen', `
          <p>${cite(1, 'Gaggia North America')} now shows Over Ice on the fourth screen. ${cite(12, 'Whole Latte Love')} also specifies it on current stock. An older listing can have the same Magenta Prestige name and photos of the same carafe. If iced coffee is the reason to buy, ask for a picture of the actual menu before you pay.</p>
          <p>On machines equipped for it, put ice in the glass. The machine slows the flow and lowers the brewing temperature. Coffee Boost grinds twice for a stronger drink as the ice melts. The ${cite(3, 'manual')} rules out ground coffee and the usual aroma control for this recipe. That’s worth knowing if you keep ground decaf for afternoon iced coffee.</p>`],
        value: ['Price', 'The cheaper Gaggia gets four profiles', `
          <p>On December 15, 2026 Gaggia North America showed the ${cite(1, 'Magenta Prestige at $899')} and the ${cite(11, 'Cadorna Milk at $849')}. The Cadorna Milk covers cappuccino and latte macchiato, with four profiles. You give up the directly attached milk jug for an external container and a shorter menu. For two different cappuccinos, that’s where I’d spend my money.</p>
          <p>The ${cite(7, 'Cadorna Prestige at $1,099')} combines the docked carafe with profiles. A manual steam wand on the ${cite(10, '$749 Magenta Plus')} saves $150 if the only person who takes milk visits once a week.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">What did people notice when making their first drinks?</h3><ul>
            <li>On a UK loan machine, pizza_is_a_lie liked seeing amounts in milliliters and the espresso with Lavazza Super Crema. Scrolling forward through the drinks took some getting used to.</li>
            <li>Owner well_itseems liked the espresso and asked about water appearing before the milk. The discussion doesn’t establish why it happened or how often it occurs.</li>
          </ul></aside>
          <p>The ${cite(8, 'short UK trial')} and ${cite(9, 'owner’s question')} suggest a useful demonstration. Ask to see the machine make your favorite drink from a cold start, including the menu and rinse. Watch where the first liquid goes.</p>`],
        comparisons: ['Other Gaggias', 'What changes when you spend another $200?', comparisonTablesHtml('Magenta Prestige', models, 'Gaggia North America prices checked December 15, 2026. Check the drink list on older examples before comparing prices.')],
        ownership: ['After breakfast', 'The quick clean buys you time until the evening', `
          <p>Run Quick Clean after dispensing milk and return the carafe to the fridge. The ${cite(3, 'care chart')} still calls for a thorough wash every day you use it. Once a week take the carafe apart and rinse the pieces. That’s a good time to remove and rinse the brew group too.</p>
          <p>Allow for a monthly milk deep clean and coffee oil removal. Gaggia also gives a lubrication schedule based on usage. On a used machine I’d look for the milk pickup tube, the complete lid and dispensing spout, the hot water attachment and the small espresso support. A missing part can turn a bargain into a black coffee machine for several mornings.</p>`],
        recommendations: ['More reviews', 'Choose the part of breakfast that needs to be easier', recommendationCardsHtml([
          card(cm, 'Gaggia Cadorna Milk', 'Different strengths', 'Give everyone a cappuccino setting and keep an external milk container.'),
          card(cad, 'Gaggia Cadorna Prestige', 'Different strengths and a carafe', 'Save four people’s drinks and put the jug straight back in the fridge.'),
          card(plus, 'Gaggia Magenta Plus', 'Occasional milk', 'Use a pitcher and wand when a visitor asks for a latte.'),
          card(bosch, 'Bosch 500 Series VeroCafe', 'Matching drinks', 'See when two cups can go under the outlet together.'),
        ])],
        faq: ['Little details', 'Gaggia Magenta Prestige RI8702 questions', faqHtml(questions([
          ['Can I save a recipe after I taste it?', 'The prompt comes after dispensing. Keep the machine on that screen while deciding whether to accept your changes.'],
          ['Can I have a double Americano?', 'The two-cup button excludes Americano. Start another drink for the second cup.'],
          ['Is the temperature control for milk?', 'Gaggia labels the three choices as coffee temperatures. There’s no independent milk temperature setting in the recipe controls.'],
          ['Does Over Ice brew two glasses?', 'Prepare one glass at a time. Coffee Boost uses the two grinds for that one drink.'],
          ['How do I raise a demitasse?', 'Use the small espresso support above the main drip tray so the coffee travels a shorter distance.'],
          ['What happens if I reset the drinks?', 'Restoring beverage defaults changes the whole set. To correct one recipe, adjust that drink and save it again.'],
        ]))],
      }),
      sources,
      finalTitle: 'Which order would you keep?',
      finalVerdict: ['I’d choose the Magenta Prestige for a kitchen where the same two or three drinks come out of the carafe every day. Having each button remember a different proportion is enough in that house.', 'If the last person to press Save keeps changing your breakfast, buy the Cadorna Milk. Its four profiles solve that problem and leave $50 for beans at the prices I found.'],
    },
    video: { ...review.video, note: 'Whole Latte Love demonstrates the original Magenta Prestige in 2021. Use it for the jug and cup placement. For Over Ice, check the actual menu.' },
  };
}

function e8(review: Review): Review {
  const disclosure = 'Coffeedant hasn’t tested the E8. I checked the US Midnight Silver 15722 against JURA’s NAD manual. The temperature and dose comparisons come from 101Kofemashina’s test of a European E8 ED.';
  const manual = 'https://us.jura.com/-/media/global/pdf/manuals-na/Home/E8-NAD/download_manual_e8_nad.pdf?sc_lang=en&la=en';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['JURA US, E8 Midnight Silver NAD 15722', ju('e8-midnight-silver-nad-15722'), 'US drink list, two spout heights, grinder, single thermoblock and accessories. Model year 2025.'],
    ['JURA, E8 NAD North American instructions', manual, 'Pages 14–19 cover Coffee Timer, Light Brew, Sweet Foam, ground coffee and permanent recipe settings.'],
    ['Abt, JURA E8 Midnight Silver NAD 15722', 'https://www.abt.com/Jura-E8-Automatic-Coffee-Espresso-Machine-NAD-in-Midnight-Silver-15722/p/247551.html', 'Abt displayed $2,599 with a request to call for availability on December 15, 2026.'],
    ['101Kofemashina, E8 ED review and test', 'https://101kofemashina.ru/jura/e8ed/', 'In Russian. A European E8 ED comparison of Hot and Light at 40 mL espresso and 200 mL cappuccino. The reviewer documents an effect from the previous drink.'],
    ['Primocaffe, 2025 E8 SD demonstration', 'https://www.youtube.com/watch?v=IKD3rWrV4DI', 'September 4, 2025. Different regional edition. Useful for the control layout and where to put a cup.'],
    ['JURA, E8 NAD milk maintenance', manual + '#page=22', 'Pages 22–24 separate the after-drink rinse, daily cleaning cycle and weekly frother disassembly.'],
    ['JURA US, J8 twin Diamond White', ju('j8-twin-diamond-white-naa-15657'), 'Two grinders for separate beans and support for Sweet Foam.'],
    ['An E8 ED owner on r/superautomatic', 'https://www.reddit.com/r/superautomatic/comments/1q3pkae/what_dosage_uses_doppio_espresso_e8_ed/', 'A new owner coming from a Profitec GO questions the dose after a full-strength doppio. No grounds were weighed.'],
    ['An E8 buyer comparing EC and ED on r/superautomatic', 'https://www.reddit.com/r/superautomatic/comments/1p5u6nd/jura_e8_ec_vs_ed_worth_the_extra_200_euro_for/', 'A shopper wonders whether to pay extra for cold coffee. A question about European versions.'],
    ['dan3k on r/superautomatic', 'https://www.reddit.com/r/superautomatic/comments/1snz6lj/jura_e8_milk_system_compatibility_with_g2_milk/', 'An E8 EB owner considering the ED asks about reusing a milk accessory. Compatibility remains unverified.'],
    ['JURA US, GIGA 10 Diamond Black', ju('giga-10-diamond-black-naa-15527'), 'Cold Extraction Process and two bean containers.'],
    ['ShopJURA, J8 twin Diamond White', 'https://shopjura.com/jura-at-home/j8-twin-diamond-white.html', 'US selling price checked December 15, 2026.'],
    ['ShopJURA, GIGA 10 Diamond Black', 'https://shopjura.com/jura-at-home/giga-10-diamond-black-naa.html', 'US selling price checked December 15, 2026.'],
    ['Gaggia North America, Magenta Prestige', gag('magenta-prestige'), 'Comparison for a household that mostly makes classic cappuccinos. US price checked December 15, 2026.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'JURA E8 NAD 15722', priceClass: '$2,599 at Abt', quickDecision: 'Use one bag for a hot espresso and a milder, cooler milk drink.', dimensions: '10.6 inches wide, separate spouts', heating: 'One thermoblock, Classic and Light', coffeeSetup: 'One grinder and a chute for grounds', milkWorkflow: 'External pipe and supplied syrup attachment', bestFor: 'People who like different intensities' },
    { name: 'Gaggia Magenta Prestige', href: path(mag), priceClass: '$899', quickDecision: 'Save $1,700 if you want the same classic cappuccino every day.', dimensions: '8.8 inches wide', heating: 'Hot coffee and automatic steam', coffeeSetup: 'Five aroma settings', milkWorkflow: 'Removable, docked carafe', bestFor: 'A short regular order' },
    { name: 'JURA J8 twin', href: path(twin), priceClass: '$3,299', quickDecision: 'Switch from regular to decaf beans during the day.', dimensions: 'Allow room to refill two hoppers', heating: 'Hot coffee with Sweet Foam options', coffeeSetup: 'Two grinders', milkWorkflow: 'Syrup attachment', bestFor: 'Two favorite coffees' },
    { name: 'JURA GIGA 10', href: path(giga), priceClass: '$5,499', quickDecision: 'Consider it when you need both cold extraction and two coffees on hand.', dimensions: 'Plan space for two hoppers and a milk supply', heating: 'Hot and cold extraction', coffeeSetup: 'Two grinders', milkWorkflow: 'External milk supply', bestFor: 'Regular cold coffee orders' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'JURA E8 Review – Try Light Brew in a Cappuccino First',
    description: 'Light Brew on the JURA E8 15722 changes the dose and temperature. See why it suits a milk drink, how it compares with hot espresso and what $2,599 buys.',
    verdictLabel: 'Best for a milder second cup',
    verdict: 'I’d pick the E8 for someone who starts with a hot espresso and likes a softer cappuccino later on. Light Brew uses less coffee and cooler water. On its own that can leave the espresso tasting thin. In a cappuccino it lets the milk come through and the finished drink stays warm enough to enjoy straight away.',
    assessment: 'If you want an icy afternoon drink, cross the E8 off the list. If you just want a weaker hot coffee, try turning down the strength on your current machine before spending $2,599 on this one.',
    author: { ...review.author, note: 'I compared two drinks in the same reviewer’s test because the effect of Light Brew was so different once milk entered the cup. I used the North American product number to check exactly which drinks support it.' },
    price: price(review, 'JURA E8 Midnight Silver NAD', 'Look for US article 15722 and check which accessories the seller includes'),
    links: [{ label: 'See the E8 at JURA US', href: sources[0].href, primary: true, note: 'US article 15722, Midnight Silver' }],
    facts: facts([
      ['Edition', 'E8 NAD 15722, fifth generation, 120 V'],
      ['Coffee', 'P.A.G.2 grinder, seven grind settings and ten strengths'],
      ['Menu', '27 selections including seven Light Brew drinks'],
      ['Milk', 'HP3 system, CX3 spout and a syrup attachment'],
      ['Cup clearance', 'Coffee to 4.3 inches, cappuccino to 6 inches'],
      ['Capacity', '64 fl oz water, 10 oz beans and about 16 used portions'],
      ['Footprint', '10.6 W × 13.7 H × 17.6 D inches'],
    ]),
    quickAnswers: questions([
      ['Which E8 does this review cover?', 'The US Midnight Silver NAD, article 15722. Earlier E8 editions share the name and have different menus.'],
      ['Is Light Brew cold coffee?', 'It comes out warm. The E8 lowers the brewing temperature and uses less ground coffee.'],
      ['Does Light Brew make decaf?', 'Use decaf beans or the ground coffee chute for that. The machine has no way to remove caffeine from regular coffee.'],
      ['Does it include a syrup attachment?', 'Yes. Fill it for Sweet Foam and rinse it after making the drink.'],
      ['Can I schedule a drink?', 'The Coffee Timer works through J.O.E. and needs a Wi-Fi Connect V2 transmitter. It’s an extra purchase.'],
      ['What is the US price?', 'Abt listed 15722 at $2,599 on December 15, 2026 and asked buyers to call about availability.'],
    ]),
    bestFor: ['A hot espresso in the morning and a mild cappuccino later', 'A family sharing one bag of beans', 'Someone who orders flavored milk foam regularly'],
    avoidIf: ['You want cold extraction', 'You rotate between two bags of whole beans every day', 'You dislike cleaning a milk hose after breakfast'],
    pros: ['Light Brew also covers five drinks with milk', 'Ten strength levels let you soften a hot coffee separately', 'The milk outlet takes a six-inch glass'],
    cons: ['One independent tester found Light espresso too delicate', 'Tall travel mugs may miss the black coffee spout', 'Scheduled drinks require an extra transmitter'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['Classic keeps a stronger body in the comparison available for this generation.', 'Try a lower strength on Classic if you still want the heat.', [1, 2, 4],
        ['Straight espresso', 'The European reviewer described Light as tea-like.', 'Compare two small cups before choosing this as a regular order.'],
        ['Ground coffee', 'The NAD has a separate chute.', 'Keep a little ground decaf for evenings.']],
      milk: ['Warm milk narrows the temperature gap between the two coffee methods.', 'A cappuccino is the most useful drink to try at a demonstration.', [1, 2, 4],
        ['Matched drink', 'The ED reviewer measured 58°C on Light against 64°C on Classic at 200 mL.', 'Expect a smaller change than in plain espresso.'],
        ['Sweet Foam', 'Syrup goes in a small attachment on the frother.', 'Rinse the accessory before the next plain drink.']],
      workflow: ['Dedicated buttons and separate outlets make a regular order easy once you know where the cup belongs.', 'Use the right spout before starting a timed drink.', [1, 2, 5],
        ['Daily order', 'Hold a product button for permanent settings.', 'Save the coffee amount that fits your mug.'],
        ['Timer', 'A compatible wireless transmitter is extra.', 'Price it only if you’ll prepare the machine in advance.']],
      build: ['The milk outlet has considerably more headroom than the center coffee outlet.', 'Try your largest cup in both places.', [1, 6],
        ['Coffee outlet', 'The maximum is 4.3 inches.', 'Measure the mug without its lid.'],
        ['Fine foam outlet', 'The range is 4.2 to 6 inches.', 'Check tall latte glasses here.']],
      features: ['Seven Light options and six sweet variations make up much of the menu.', 'Count the versions of your own drink you’d use.', [1, 2],
        ['Americano', 'Only the regular preparation appears on the US menu.', 'Changing strength gives more flexibility here.'],
        ['Cortado', 'Classic, Light and Sweet are available.', 'Compare them in the same cup.']],
      value: ['The extra expense is easier to defend when the same coffee has to suit several tastes.', 'For one familiar order, a less expensive carafe machine will do.', [3, 7, 11, 12, 13, 14],
        ['One familiar order', 'The Magenta Prestige cost $1,700 less at the December 15 check.', 'Look there first for classic cappuccino.'],
        ['Two bags', 'The J8 twin was $700 more at that check.', 'Spend extra only for beans you actually switch between.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The ED test compares the same cup size under two settings. That makes it useful for judging the direction of the change. Beans, the previous drink and regional settings can affect a specific cup. I found no equivalent paired measurements on a US 15722. I used the SD video only to illustrate the controls.</p>',
      sections: sections({
        orientation: ['First taste', 'What a little warm milk changes', `
          <p>The most useful comparison I found for the new E8 was a pair of 200 mL cappuccinos. In ${cite(4, '101Kofemashina’s European E8 ED test')}, the regular one came out at 64°C, about 147°F. Light Brew came out at 58°C, about 136°F. The reviewer found the second one creamier, with the coffee a little further in the background.</p>
          <p>With straight espresso the temperature difference in that test was as much as 20°C. Add warm milk and the gap shrinks to six. <strong>That’s why I’d taste the Light cappuccino first.</strong> If the coffee in your usual one has too much bite, this is a way to soften it without reaching for syrup or ordering a bigger drink.</p>
          <p>The ${cite(1, 'US Midnight Silver E8')} carries article number 15722. Look for NAD on the product details. Plenty of older E8s are still for sale and a familiar silver front tells you very little about the coffee menu.</p>`],
        setup: ['Your own coffee', 'Compare three cups from the same bag', `
          <p>Use a coffee you know and set the machine up for your water following the ${cite(2, 'North American instructions')}. Choose a favorite drink and keep the cup size steady for these three orders.</p>
          <ol><li>Make the Classic Hot Brew version at the usual strength. Taste it as soon as you comfortably can.</li><li>Stay on Classic and reduce the strength. If you like this one best, you mainly wanted less coffee in the cup.</li><li>Choose Light Brew. Pay attention to how soon you want a second sip and how much of the milk you can taste.</li></ol>
          <p>If you’re visiting a dealer, ask for the Light drink again before another hot coffee goes through. The ${cite(4, 'ED test')} found that a preceding hot shot warmed the next Light espresso. A single demonstration just after a run of hot drinks may flatter it.</p>`],
        espresso: ['Straight espresso', 'Hot, mild and cool are three different requests', `
          <p>At 40 mL, the same reviewer measured 12.5 g of ground coffee and a 70°C cup on Classic. Light used 11 g and came out around 50–55°C. The reviewer compared the body to tea and preferred the hotter espresso. These are measurements on that ED machine. JURA makes no corresponding temperature promise for the US model.</p>
          <p>I’d start with Classic for a small black coffee. The ${cite(1, 'NAD gives you ten strength levels')} and three brewing temperature settings. That’s useful if you want to back off the dose and still have a hot cup waiting when the toast pops up.</p>
          <p>For an evening coffee, the separate chute gives you a way to use ground decaf without emptying the hopper. Light Brew still starts with whatever beans you put in the machine. The published test didn’t measure caffeine.</p>`],
        milk: ['The afternoon order', 'A cortado shows you more of the coffee', `
          <p>On the US E8 you can choose Light versions of cortado, espresso macchiato, cappuccino, flat white and latte macchiato. If a mild latte tastes mostly of milk, I’d try the cortado next. Its smaller share of milk gives the coffee a better chance to come through.</p>
          <p>Sweet Foam answers a different request. The ${cite(2, 'included syrup attachment')} puts the flavor into the foam at the frother. Fill it just for that drink, select Sweet Foam, then remove and rinse it. That’s handy in a house where only one person wants vanilla and everyone shares the same carton of milk.</p>`],
        workflow: ['Daily routine', 'The hardest part of a scheduled coffee is the night before', `
          <p>For everyday use I’d begin with the buttons around the 3.5-inch display. Hold a drink button to get to its permanent settings and save the strength and amount you want. The ${cite(5, 'Primocaffe video')} shows the controls on the related SD version.</p>
          <p>Coffee Timer can arrange a drink up to 16 hours ahead through J.O.E. You’ll need the optional Wi-Fi Connect V2. Fill the tank and hopper, put the cup under the right outlet and leave that area clear. The ${cite(2, 'timer instructions')} call for a milk cooler for scheduled milk drinks. For me, a black coffee is the easiest one to set up before bed.</p>`],
        build: ['Mug check', 'The taller outlet is for cappuccino', `
          <p>A five-inch mug clears the cappuccino spout and misses the coffee spout by nearly three quarters of an inch. The ${cite(1, 'published ranges')} are 4.2–6 inches for cappuccino and 2.6–4.3 inches for coffee. Bring the cup you use on the way to work. Measure with the lid off.</p>
          <p>The E8 itself is 10.6 inches wide and 17.6 inches deep. Set aside space to one side for a milk container with a short run of tubing to the machine. The supplied plastic container is for the cleaning program. You’ll need your own milk supply.</p>`],
        features: ['Reading the menu', 'How JURA gets to 27 choices', `
          <p>Count the ${cite(1, 'US specialties')} by what changes in your cup. Seven entries use Light Brew. Six more add sweet foam, including a portion of foam by itself. That leaves fourteen entries, and those include hot water and two-cup selections.</p>
          <p>A flat white drinker gets three distinct ways to order. An Americano drinker gets one. Light Brew covers espresso and coffee but skips Americano, lungo and doppio. Anyone looking for actual cold extraction should compare the <a href="${internalHref(path(giga))}">JURA GIGA 10</a> or another machine with a dedicated cold program.</p>`],
        value: ['US price', 'How many of those versions would you miss?', `
          <p>On December 15, 2026 ${cite(3, 'Abt listed the 15722 at $2,599')} and asked buyers to call about availability. The ${cite(14, 'Gaggia Magenta Prestige at $899')} leaves $1,700 in your pocket if you’re happy with a regular cappuccino and an occasional espresso.</p>
          <p>The ${cite(12, 'J8 twin at $3,299')} is the upgrade I’d consider if someone opens a second bag of beans every evening. Its ${cite(7, 'two grinders')} do something strength settings can never do. The ${cite(13, 'GIGA 10 at $5,499')} also offers ${cite(11, 'cold extraction')}. That’s a very expensive way to solve a summer craving.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Three questions behind an E8 purchase</h3><ul>
            <li>A new European ED owner coming from a Profitec GO enjoyed the change but reconsidered full strength after the first doppio. No one weighed that dose.</li>
            <li>One EC versus ED shopper understood the extra money to buy cold coffee. That’s an easy assumption to check on the US menu.</li>
            <li>Older EB owner dan3k wanted to keep a particular mix of hot milk and foam. Dealers gave conflicting advice about reusing the previous frother.</li>
          </ul></aside>
          <p>The ${cite(8, 'doppio discussion')}, ${cite(9, 'cold coffee question')} and ${cite(10, 'frother discussion')} concern European machines. If you’re replacing an E8, take your existing model number and favorite recipe to the dealer. Ask to see that same order on 15722 before counting on a familiar accessory fitting.</p>`],
        comparisons: ['Price comparison', 'One bag, two bags or cold coffee?', comparisonTablesHtml('JURA E8 NAD 15722', models, 'US price checks on December 15, 2026. Abt listed the E8 subject to an availability call. Other prices came from ShopJURA and Gaggia North America.')],
        ownership: ['Care', 'The automatic rinse and the evening clean', `
          <p>After making a milk drink you can rinse when prompted or set the machine to do it automatically after 15 minutes. Leave a container under the frother. On any day you use milk, run the milk system cleaning program with the supplied vessel and one dose of cleaner.</p>
          <p>The ${cite(6, 'NAD care instructions')} also recommend taking apart and rinsing the fine foam frother once a week. Add cleaner, filters and tablets to the ownership budget. If your only milk drink is a Saturday cappuccino, ask to see the full cleanup at the demonstration. It might change which machine you take home.</p>`],
        recommendations: ['Other options', 'Which drink is still missing?', recommendationCardsHtml([
          card(mag, 'Gaggia Magenta Prestige', 'Regular cappuccino', 'Choose a docked milk carafe and save the familiar recipe.'),
          card(twin, 'JURA J8 twin', 'Whole bean decaf', 'Keep two favorite coffees loaded and add sweet foam when you like.'),
          card(giga, 'JURA GIGA 10', 'Cold coffee', 'Compare a dedicated cold extraction with a milder hot drink.'),
          card(bosch, 'Bosch 500 Series VeroCafe', 'Two matching cups', 'See how the two-cup setting handles a shared breakfast order.'),
        ])],
        faq: ['Before ordering', 'JURA E8 Midnight Silver questions', faqHtml(questions([
          ['Can I get a Light Brew Americano?', 'JURA lists Americano in Classic only. The black coffees with Light versions are espresso and coffee.'],
          ['Is this a touchscreen?', 'The 15722 uses buttons around a 3.5-inch color display.'],
          ['Can I add syrup directly to the milk carton?', 'Keep the source milk plain. JURA supplies a separate attachment for the syrup at the fine foam frother.'],
          ['How much ground coffee can I use?', 'JURA sets a maximum of two level measuring spoons. Choose the drink within about a minute of filling the chute.'],
          ['Which milk parts should I look for?', 'JURA identifies the system as HP3 and the interchangeable milk spout as CX3. Confirm article 15722 when ordering replacements.'],
          ['Can the E8 make two black coffees?', 'Yes. The US list includes two espresso and two coffee selections in the classic preparation.'],
        ]))],
      }),
      sources,
      finalTitle: 'Would you order that second cappuccino again?',
      finalVerdict: ['If the Light cappuccino hits the balance you’ve been trying to get by adding more milk, the E8 has earned a place on your shortlist. It keeps the size of the drink you already like.', 'If a lower strength on Classic tastes just as good, I’d keep shopping. The E8 asks a lot of money for seven Light recipes you may never use.'],
    },
    video: { ...review.video, note: 'Primocaffe shows the 2025 E8 SD. Use the US NAD manual for the menu, timer accessories and milk parts on article 15722.' },
  };
}

function veroCafe(review: Review): Review {
  const disclosure = 'Coffeedant hasn’t tested the Bosch 500. I checked the two-cup limits against the North American TPU40 instructions and compared them with HouseholdMe’s published timings on a warm machine.';
  const manual = 'https://media3.bosch-home.com/Documents/8001286406_C.pdf';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Bosch US, 500 Series VeroCafe TPU40109', bs('500seriesverocafe/TPU40109'), 'The US program list, steam purge, removable brew unit, warranty limit and $679 price on December 15, 2026.'],
    ['Bosch, DoubleShot and two cups', manual + '#page=24', 'Page 24 of the North American TPU40 guide lists the size cutoff, ground coffee exclusion and two grinding cycles.'],
    ['Bosch, TPU40109 US specification sheet', 'https://media3.bosch-home.com/Documents/25986740_TPU40109_Spec_Sheet.pdf', 'US dimensions, milk connection, supplies, tank and hopper.'],
    ['HouseholdMe, Bosch 500 Series review', 'https://householdme.com/bosch-500-series-review', 'The reviewers report four weeks of use. They timed a single cappuccino and a pair from warm and compared Double Shot with ordinary coffee.'],
    ['Best Buys Reviewed, TPU40109 walkthrough', 'https://www.youtube.com/watch?v=pYUTIrF42e0', 'July 14, 2026. A second look at the controls and two-cup arrangement.'],
    ['Bosch US, TPU40109/01 support', 'https://www.bosch-home.com/us/supportdetail/product/TPU40109/01', 'Model-specific documentation, assistance and replacement parts. Match the complete model suffix.'],
    ['Bosch, 500 Series use and care', manual, 'Pages 21–26 cover ground coffee, milk, grind adjustment and temperature. The care section covers the brewing unit and milk system.'],
    ['Nervous-Gain-1499 and hellimeda on r/superautomatic', 'https://www.reddit.com/r/superautomatic/comments/1uuwt09/hose_kinked/', 'Two 500 owners in one discussion of an internal hose. One reports restricted flow. No confirmed diagnosis or failure rate.'],
    ['Coffeeness, Bosch 500 and 300 comparison', 'https://www.coffeeness.de/en/bosch-500-series-verocafe-review/', 'A specification comparison of milk systems and two-cup choices. The author identifies the 500 analysis as desk research.'],
    ['Bosch US, 800 Series VeroCafe TPU60309', bs('800seriesverocafe/TPU60309'), 'Home Connect, saved drinks, cold options and price on December 15, 2026.'],
    ['Bosch US, 300 Series VeroCafe TIU20307', 'https://www.bosch-home.com/us/en/product/TIU20307', 'Milk Express, five selections and price on December 15, 2026.'],
    ['Gaggia North America, Magenta Prestige', gag('magenta-prestige'), 'A removable milk carafe and beverage memory. US price checked December 15, 2026.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Bosch 500 TPU40109', priceClass: '$679', quickDecision: 'Brew two matching cappuccinos while you finish breakfast.', dimensions: '9½ inches wide, milk to one side', heating: 'Three coffee temperature levels', coffeeSetup: 'Double Cup or DoubleShot', milkWorkflow: 'Hose in your milk container', bestFor: 'Two matching milk orders' },
    { name: 'Bosch 300 TIU20307', href: path(three), priceClass: '$449', quickDecision: 'Save $230 if only one of you wants a milk drink.', dimensions: '9¾ inches wide', heating: 'Coffee and in-cup frothing', coffeeSetup: 'Two cups for black coffee', milkWorkflow: 'Put milk in the cup first', bestFor: 'One cappuccino at a time' },
    { name: 'Gaggia Magenta Prestige', href: path(mag), priceClass: '$899', quickDecision: 'Take the same milk jug straight from the fridge to the front of the machine.', dimensions: '8.8 inches wide', heating: 'Automatic coffee and steam', coffeeSetup: 'A saved version of each drink', milkWorkflow: 'Detachable carafe', bestFor: 'Different milk drinks in turn' },
    { name: 'Bosch 800 TPU60309', href: path(eight), priceClass: '$1,199', quickDecision: 'Save up to ten favorites when breakfast orders vary.', dimensions: 'Allow space for a milk supply', heating: 'Hot and cold selections', coffeeSetup: 'Home Connect and a larger menu', milkWorkflow: 'Automatic milk', bestFor: 'Households with a long list of regulars' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Bosch 500 Series VeroCafe Review – Two Cups or One Stronger Coffee?',
    description: 'The Bosch 500 Series VeroCafe TPU40109 can brew two cappuccinos together. See when DoubleShot disables that shortcut and what a timed pair actually saved.',
    verdictLabel: 'Worth it for two matching milk drinks',
    verdict: 'The Bosch 500 is the one I’d buy for two people who order the same cappuccino. Set two cups under the outlet, put the hose in the milk and start once. If you both like a big, extra-strong coffee, the calculation changes. DoubleShot uses the second grind to finish the first mug. Your partner still needs another turn.',
    assessment: 'HouseholdMe timed a pair of cappuccinos at about 130 seconds from warm. That works out to about half a minute saved against two single cycles. The bigger advantage is that the first person can walk away with breakfast still to make.',
    author: { ...review.author, note: 'I wanted to know whether two people could split the work of a morning coffee without either settling for a weaker drink. The important exceptions are tucked into page 24 of the manual.' },
    price: price(review, 'Bosch 500 Series VeroCafe TPU40109', 'Check the black US 120 V model and the included milk hose'),
    links: [{ label: 'See the Bosch 500 at Bosch US', href: sources[0].href, primary: true, note: 'TPU40109, with Double Cup and milk hose' }],
    facts: facts([
      ['Drinks', 'Nine choices including Red Eye, Americano and flat white'],
      ['Two cups', 'Matching drinks on eligible settings from whole beans'],
      ['Stronger coffee', 'DoubleShot grinds again halfway through a single drink'],
      ['Milk', 'External hose with a steam purge after milk drinks'],
      ['Capacity', '64 fl oz water and 9.5 oz beans'],
      ['Dimensions', '9½ W × 14¾ H × 16⅝ D inches'],
      ['US limited warranty', 'Two years or 7,000 cups, whichever comes first'],
    ]),
    quickAnswers: questions([
      ['Can the Bosch 500 make two cappuccinos?', 'Yes. Use matching settings and put one cup under each side of the outlet. Allow both grinding cycles to finish.'],
      ['Can I choose DoubleShot for both?', 'Brew them individually. DoubleShot takes the second grind for the same drink.'],
      ['What else switches off Double Cup?', 'Ground coffee and portions below 1.2 fl oz or 35 mL per cup. Only eligible drinks support the option.'],
      ['Do I need a special milk jug?', 'The tube can draw directly from a carton. Leave space for it beside the machine.'],
      ['Will it work with Home Connect?', 'The US TPU40109 runs from its own controls. The 800 Series TPU60309 adds Home Connect.'],
      ['How much did Bosch charge?', 'Bosch US showed $679 on December 15, 2026. The 300 Series TIU20307 was $449 at the same check.'],
    ]),
    bestFor: ['A pair of identical cappuccinos each morning', 'A solo drinker who likes a stronger large coffee', 'A kitchen with space for milk next to the machine'],
    avoidIf: ['You want two different recipes in one run', 'Both cups need the DoubleShot setting', 'You want to save several personal favorites'],
    pros: ['The two-cup option covers milk drinks', 'DoubleShot refreshes the coffee partway through a large mug', 'The brewing unit comes out for rinsing'],
    cons: ['Ground decaf takes a separate turn', 'An automatic purge leaves milk parts to wash', 'The small footprint expands when a carton sits alongside'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The most interesting coffee choice is where the second batch of grounds goes.', 'A stronger large coffee takes up one cycle per person.', [2, 4, 7],
        ['Short coffee', 'HouseholdMe favored Strong for straight espresso.', 'Start with a small amount before going up a size.'],
        ['Long coffee', 'DoubleShot grinds fresh beans halfway through the drink.', 'Try it if the last part of a large coffee tastes flat.']],
      milk: ['A single hose can supply two matching milk drinks from the carton.', 'Try a pair of your usual mugs under the outlet.', [1, 3, 4, 7],
        ['Cappuccino', 'The independent review describes a thick, soft layer.', 'Try flat white for a thinner cap.'],
        ['Cleanup', 'Steam runs through after a milk drink.', 'Take the milk system apart for washing as directed.']],
      workflow: ['The second serving can begin without anyone returning to the controls.', 'That matters when the kitchen is busiest.', [2, 4, 5],
        ['Single', 'HouseholdMe timed one warm-start cappuccino at about 80 seconds.', 'Expect the first one after startup to take longer.'],
        ['Pair', 'The same review reports about 130 seconds for two.', 'Let both stages finish before taking the cups.']],
      build: ['The narrow case includes a removable brew unit and a full-size water supply.', 'Leave room to pull the tray clear and set a carton alongside.', [1, 3, 6, 8],
        ['Tank', 'The US sheet lists 64 fluid ounces.', 'Leave some water for the rinses.'],
        ['Warranty', 'Coverage has a 7,000-cup limit.', 'Retain the delivery record for a busy kitchen.']],
      features: ['Several useful choices share the same controls and exclude each other.', 'Check whether your particular order qualifies for Double Cup.', [1, 2, 7],
        ['Short shots', 'Portions below 35 mL per cup exclude the pair setting.', 'Choose another size or start twice.'],
        ['Ground coffee', 'The alternate chute makes one serving at a time.', 'Keep the second cup clear for the next order.']],
      value: ['The difference from the 300 buys easier milk handling for two people.', 'Decide how often a pair actually goes out together.', [1, 9, 10, 11, 12],
        ['Bosch 300', 'It was $230 less on December 15, 2026.', 'Choose it if you rarely make consecutive milk drinks.'],
        ['Bosch 800', 'The price gap was $520 in the other direction.', 'Keep the 500 if one familiar order suits everyone.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The US sheet identifies the TPU40109. I used the 500 Series instructions for settings that disable Double Cup, even where a review describes the feature more broadly. The time saving below is my calculation from two approximate timings. It excludes heating, rinsing and milk cleanup.</p>',
      sections: sections({
        orientation: ['Breakfast for two', 'The second grind can go to either cup', `
          <p>There’s a good reason the Bosch grinder starts up again just when you think the drink is nearly done. With <strong>Double Cup</strong>, two rounds of beans supply two servings. With <strong>DoubleShot</strong>, the fresh grounds go toward the second half of one stronger drink.</p>
          <p>Both sound useful on the box. Only one can run at a time. That small detail on ${cite(2, 'page 24 of the instructions')} changes who should spend the extra money on the 500 Series.</p>
          <p>I’d pay it for two people who have a cappuccino together before work. If you both fill big mugs and already know you like the strongest preparation, plan on waiting for the machine twice.</p>`],
        setup: ['Before buying', 'Find two mugs that will sit side by side', `
          <p>Put your usual cups on the counter with the handles facing out. Check how far apart the centers sit. On a display machine, line up each opening with one side of the outlet. Two broad breakfast bowls can be awkward even if either fits perfectly on its own. The ${cite(5, 'TPU40109 walkthrough')} shows how the outlet sits over the tray.</p>
          <p>Now choose a drink, size and strength on paper for each person. If the answers match, you have a good reason to use Double Cup. If one order starts with ground decaf, you already know you’ll be pressing Start twice.</p>
          <p>At home, set water hardness using the supplied strip. Begin with a medium portion and beans you know. ${cite(4, 'HouseholdMe')} found that the espresso became richer by the third cup. I’d let those first few cups go through before making big changes.</p>`],
        espresso: ['One big coffee', 'What to do when a large mug tastes flat', `
          <p>HouseholdMe preferred Strong for a straight espresso. A medium Coffee tasted pleasant, but at Extra Large the reviewer found the finish faded. On that machine DoubleShot brought back some sweetness and body.</p>
          <p>Here’s the useful distinction. More water through the same grounds can leave you with a thin or drying last mouthful. ${cite(2, 'Bosch’s aromaDouble Shot')} stops halfway to grind another portion. The second half of your coffee gets fresh grounds and the price is another dose of beans.</p>
          <p>For a lighter mug, try Americano at a similar size. Espresso and hot water go in separately. The ${cite(4, 'reviewer preferred its cleaner taste')} over Coffee at the same size. That’s the first comparison I’d make before adjusting the ceramic grinder.</p>`],
        milk: ['Timed from warm', 'A pair of cappuccinos saved about half a minute', `
          <p>In a ${cite(4, 'four-week HouseholdMe review')}, one cappuccino took about 80 seconds. Two together took about 130. At the same pace, two back-to-back singles would take 160 seconds before allowing for anyone coming back to start the second one.</p>
          <p>That last trip is the part I’d most enjoy skipping. Put both cups down, lower the milk tube into a carton and let the machine do both rounds. Keep the cups there until the cycle ends. A cold start adds time for the initial rinse and warmup.</p>
          <p>The reviewers described a soft, thick cap on cappuccino and a thinner layer on flat white. They also made paired latte macchiatos. For a mixed order of one flat white and one cappuccino, each person still gets a separate turn.</p>`],
        workflow: ['When the button disappears', 'Three settings to check before trying again', `
          <p>On a drink that normally allows a pair, ${cite(2, 'Bosch lists three reasons')} you can lose that option.</p>
          <ul><li><strong>DoubleShot.</strong> Drop back to a regular strength such as Strong if you want two servings.</li>
          <li><strong>Gr. Coffee.</strong> The pre-ground chute takes one portion at a time. Choose beans for a pair or prepare each decaf separately.</li>
          <li><strong>A small serving.</strong> The limit is per cup. Two 30 mL espressos still fall below the 35 mL minimum even though there’s 60 mL between them.</li></ul>
          <p>For me the size limit is the easiest one to miss. If you like short shots, try one at the next available size before you buy. A shortcut is little use if you have to change the way you take your coffee.</p>`],
        build: ['Counter space', 'Make room for the carton and the drip tray', `
          <p>The ${cite(3, 'US dimension sheet')} lists a body just 9½ inches wide. Add the width of the container you’ll actually use and check the tube reaches without straining it. The glass jug in the accessory list is optional. A narrow milk carton may suit your counter better.</p>
          <p>At 16⅝ inches deep this machine also needs a clear path out front for the tray and grounds drawer. The 39-inch power cord can limit where it goes. I’d check the outlet position before allocating the last ten inches beside the sink.</p>`],
        features: ['Nine selections', 'Red Eye gets a place on a short menu', `
          <p>${cite(1, 'Bosch US lists nine choices')}. You get espresso, coffee, Americano and Red Eye for black coffee. Cappuccino, latte macchiato and flat white use milk. Milk foam and hot water round out the nine. There’s no Home Connect on this US model.</p>
          <p>The ${cite(7, 'coffee temperature setting')} offers normal, high and maximum and affects all coffee preparations. If you like your coffee hot and your partner likes it ready to sip, try warming just your cup. That leaves the shared setting alone.</p>`],
        value: ['The price gap', 'Is the second cappuccino worth $230?', `
          <p>On December 15, 2026 Bosch US showed the ${cite(1, '500 at $679')} and the ${cite(11, '300 at $449')}. The 300 froths milk right in your cup. The ${cite(9, 'Coffeeness comparison')} shows where the $230 matters. The 300 already covers a pair of black coffees. Move up to the 500 if you also want pairs of milk drinks.</p>
          <p>At the same check the ${cite(10, '800 TPU60309 cost $1,199')}. You get ten favorites, Home Connect and a longer menu. If milk storage matters more, the ${cite(12, '$899 Gaggia Magenta Prestige')} docks the jug on the machine. You make its milk drinks one at a time.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">What did two owners notice during cleaning?</h3><ul>
            <li>Nervous-Gain-1499 was happy with a 500 after a couple of months. A friend spotted a crease in an internal hose. Bosch later passed photos to technical support.</li>
            <li>In the same thread, hellimeda reported restricted flow on another 500 and was seeking warranty help. Neither post establishes a cause or a repair outcome.</li>
          </ul></aside>
          <p>I’d keep the ${cite(8, 'owner discussion')} in perspective. Two reports in one conversation can’t tell you how common an issue is. If flow changes, photograph what you see during normal cleaning and use ${cite(6, 'Bosch model support')} with the complete number from the label.</p>`],
        comparisons: ['Alternatives', 'What else could you buy for breakfast?', comparisonTablesHtml('Bosch 500 TPU40109', models, 'US prices displayed by Bosch and Gaggia North America on December 15, 2026. The 300 and 500 handle two black coffees, but the 500 can also pair milk drinks.')],
        ownership: ['After the last cup', 'Steam does the first part of the washing', `
          <p>AutoMilk Clean sends steam through after a milk drink. The ${cite(7, 'US guide')} still calls for cleaning the milk system after every use. Take care of the hose and removable frothing parts, empty and wash the tray daily and rinse the removable brew unit as directed. Leave cleaning and descaling tablets on the shopping list for Calc’n Clean.</p>
          <p>For a busy kitchen, read the ${cite(1, 'US limited warranty')} in cups as well as years. The parts and labor limit is two years from original delivery or 7,000 cups, whichever comes first. At ten counted cups a day you’d reach 7,000 in 700 days. A couple making two coffees at breakfast has much less reason to worry about that limit.</p>`],
        recommendations: ['Nearby reviews', 'What happens when your orders change?', recommendationCardsHtml([
          card(three, 'Bosch 300 Series VeroCafe', 'Two black coffees', 'Keep the pair setting for coffee and froth occasional milk in the cup.'),
          card(eight, 'Bosch 800 Series VeroCafe', 'Several favorites', 'Save different drinks and explore the connected menu.'),
          card(mag, 'Gaggia Magenta Prestige', 'A jug for the fridge', 'Give each drink its own milk amount and take turns.'),
          card(jura, 'JURA E8', 'A gentler second cup', 'Try the same cappuccino with a cooler, milder espresso base.'),
        ])],
        faq: ['Settings', 'Bosch 500 Series TPU40109 questions', faqHtml(questions([
          ['How much pre-ground coffee will it take?', 'The US instructions give a maximum of two level teaspoons and a 12 g upper limit. Add it just before brewing.'],
          ['Can I adjust the grind between drinks?', 'Bosch says to turn the adjustment one step at a time while the grinder is running. Allow another couple of coffees for the change to show up.'],
          ['Does DoubleShot appear for every size?', 'No. It depends on the drink and quantity. Try another size or select a regular strength.'],
          ['Can I use oat or soy milk?', 'Bosch allows plant-based alternatives and advises against creamers. Foam quality will vary by product.'],
          ['Is the milk container included?', 'The US sheet lists the hose and milk pipe in the box. The glass milk container is a separate accessory.'],
          ['Why is the tray filling up between coffees?', 'Startup rinses and the steam purge add liquid even when every drop of coffee goes into the cup. Check the tray daily.'],
        ]))],
      }),
      sources,
      finalTitle: 'How often do you both say “the same”?',
      finalVerdict: ['The Bosch 500 makes sense when that answer comes up every morning. Two identical cappuccinos take one visit to the controls and both people can sit down together.', 'If one of you always chooses ground decaf or both prefer DoubleShot, price it as a machine for one coffee at a time. I’d look hard at the less expensive 300 before paying for a button I’d rarely use.'],
    },
    video: { ...review.video, note: 'Best Buys Reviewed shows the TPU40109 layout. The timings in this article come from the separate HouseholdMe review. Bosch lists the two-cup restrictions on page 24.' },
  };
}

export function applyAutos14(review: Review): Review {
  if (review.slug === path(mag)) return magenta(review);
  if (review.slug === path(jura)) return e8(review);
  if (review.slug === path(bosch)) return veroCafe(review);
  return review;
}
