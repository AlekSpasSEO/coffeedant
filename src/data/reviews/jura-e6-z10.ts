import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Question = [string, string];
type Finding = [string, string, string];
type Evidence = [string, string, number[], ...Finding[]];
type Section = [string, string, string];

const manualBase = 'https://us.jura.com/-/media/global/pdf/manuals-na/Home/';
const machine = (id: string) => 'https://us.jura.com/en/homeproducts/machines/' + id;
const path = (name: string) => '/espresso-machine/' + name + '/';
const e6US = machine('e6-platin-nac-15465');
const z10US = machine('z10-aluminium-black-nab-15702');
const e6Store = 'https://shopjura.com/mid-range/e6-platinum-nac.html';
const z10Store = 'https://shopjura.com/z-10-aluminum-black-15702-nab.html';
const e4US = machine('e4-piano-white-naa-15560');
const e8US = machine('e8-midnight-silver-nad-15722');
const twinUS = machine('j8-twin-diamond-white-naa-15657');
const questions = (pairs: Question[]) => pairs.map(([question, answer]) => ({ question, answer }));
const facts = (pairs: Question[]) => pairs.map(([label, value]) => ({ label, value }));
const sources = (key: string, rows: Finding[]) => rows.map(([label, href, note], i) => ({ id: key + '-source-' + (i + 1), label, href, note }));
const card = (id: string, title: string, kicker: string, text: string) => ({
  href: path(id), title, kicker, text, linkLabel: 'Read the ' + title + ' review',
});
const alternatives = (items: ComparisonInput[]) => items.flatMap(row =>
  row.href ? [{ name: row.name, reason: row.quickDecision, href: row.href }] : []
);

function evaluations(review: Review, key: string, disclosure: string, scores: Record<ReviewDimensionId, Evidence>): Review['evaluation'] {
  return {
    ...review.evaluation,
    basis: { ...review.evaluation.basis, disclosure },
    dimensions: review.evaluation.dimensions.map(d => {
      const [reason, buyerMeaning, citations, ...rows] = scores[d.id];
      return {
        ...d, reason, buyerMeaning,
        sourceIds: citations.map(n => key + '-source-' + n),
        evidenceStatus: reason,
        deepDive: {
          title: d.label + ' in daily use',
          intro: [],
          table: {
            ...d.deepDive.table, caption: review.brand + ' ' + key.split('-')[1].toUpperCase() + ' · ' + d.label,
            rows: rows.map(([signal, evidence, decision]) => ({ signal, evidence, decision })),
          },
        },
      };
    }),
  };
}

function chapters(review: Review, copy: Record<string, Section>) {
  return review.article.sections.map(section => {
    const change = copy[section.id];
    if (!change) return section;
    const [eyebrow, title, html] = change;
    return { ...section, eyebrow, title, html };
  });
}

function e6(review: Review): Review {
  const key = 'jura-e6';
  const name = 'E6 Platinum NAC';
  const disclosure = 'Coffeedant did not bench-test the E6. I checked the North American instructions against two published tests and an owner’s first week with the grinder. Cup results belong to the reviewers who made the coffee.';
  const compare: ComparisonInput[] = [
    { name: 'JURA E6 NAC', priceClass: 'Middle of the E line', quickDecision: 'Choose it for hot coffee and the occasional cappuccino you can stand beside.', dimensions: '11 × 13.8 × 17.6 in', heating: 'Cappuccino and macchiato', coffeeSetup: '10 strength levels, preground chute', milkWorkflow: 'Turn the switch twice per cappuccino', bestFor: 'Espresso weekdays, foam at weekends' },
    { name: 'JURA E4', href: path('jura-e4'), priceClass: 'Spend less', quickDecision: 'Keep the bean grinder and skip the milk hose for an all-black-coffee household.', dimensions: '11 × 13.8 × 17.6 in', heating: 'Espresso and coffee', coffeeSetup: 'Three strength levels', milkWorkflow: 'Supply a separate frother', bestFor: 'A short menu of black drinks' },
    { name: 'JURA E8 NAD', href: path('jura-e8'), priceClass: 'Step up', quickDecision: 'Pay extra if you order a flat white or latte most mornings.', dimensions: '10.6 × 13.7 × 17.6 in', heating: 'Flat white, caffè latte and sweet foam', coffeeSetup: 'P.A.G.2 grinder', milkWorkflow: 'Automatic milk recipes and a taller milk spout', bestFor: 'A family that orders different milk drinks' },
  ];
  return {
    ...review,
    model: name, sku: '15465', updated: '2026-12-14',
    title: 'JURA E6 Review – Why You Can’t Walk Away Mid-Cappuccino',
    description: 'The E6 NAC asks for two turns of a switch. See what that means for morning coffee, the US price of the 15465 and when the E4 or E8 makes more sense.',
    verdictLabel: 'For espresso regulars who enjoy a cappuccino',
    verdict: 'Press Coffee on the JURA E6 and you can go butter the toast. Press Cappuccino and you’ll need to stay by the dial. The machine asks you to open a switch for foam and close it before the espresso pours. That’s a small job for one cup. For a family queuing up for lattes, I’d move straight to the E8.',
    assessment: 'The E6 makes most sense between the E4’s black coffee menu and the E8’s wider choice of automatic milk drinks.',
    author: { ...review.author, note: 'I went looking for the moment the E6 still needs a hand. It turns out that the same little switch matters for a cappuccino, a long black coffee and the wash-up.' },
    price: { ...review.price, label: 'JURA US listing', msrp: 'Check price', numeric: '', typical: 'Compare the Platinum 15465 with the Dark Inox 15621', checked: 'December 14, 2026' },
    links: [
      { label: 'Check JURA’s Platinum listing', href: e6Store, primary: true, note: 'US E6 NAC, article 15465' },
      { label: 'See the Dark Inox version', href: machine('e6-dark-inox-nac-15621'), note: 'The 15621 finish shown in the photos' },
    ],
    facts: facts([
      ['US models', 'Platinum 15465 and Dark Inox 15621, both NAC'],
      ['Controls', '2.8-inch color display, six buttons and a hot water and steam switch'],
      ['Coffee', 'Professional Aroma Grinder, 5–16 g brew unit, 10 strengths and three brewing temperatures'],
      ['Milk', 'HP1 hose and fine foam frother'],
      ['Capacity', '64 fl oz water, 280 g beans and about 16 servings of grounds'],
      ['Body size', '11 in wide, 13.8 in tall and 17.6 in deep'],
      ['Cup height', '2.6 to 4.4 inches under the coffee or cappuccino spout'],
    ]),
    quickAnswers: questions([
      ['How much does the E6 cost?', 'JURA’s US shop listed Platinum at $1,899 on December 14, 2026, with no direct stock. Check the seller’s actual price and warranty.'],
      ['Does it make a latte?', 'The US NAC panel offers cappuccino, espresso macchiato and a separate portion of foam. There’s no dedicated caffè latte program.'],
      ['Do I have to froth by hand?', 'The machine draws and foams the milk. You follow two prompts to turn the switch, with no need to hold a pitcher.'],
      ['What if I only drink espresso?', 'Compare the E4. You give up some strength adjustment but keep the same style of whole-bean grinder.'],
      ['Can it handle a stronger cappuccino?', 'Extra Shot divides the programmed coffee water across two brew cycles. Your cup gets a stronger coffee base without doubling the water.'],
      ['Which US E6 is shown?', 'The photos show Dark Inox. The buying link is for Platinum. The two NAC versions have the same eleven menu choices.'],
    ]),
    bestFor: ['A couple sharing espresso and coffee most mornings', 'A drinker who likes a deep cap of foam', 'Someone who prefers buttons beside a picture of the drink'],
    avoidIf: ['A flat white is the reason you want an automatic', 'You want to press start and leave the kitchen during milk drinks', 'Your favorite mug is taller than 4.4 inches'],
    pros: ['Ten strength settings to fine-tune short coffee', 'Extra Shot keeps the cappuccino size manageable', 'The hose draws milk from a container you already own'],
    cons: ['Cappuccino and the Barista coffees need the front switch', 'Short spout clearance for insulated mugs', 'Milk days end with a cleaner cycle and another turn at the dial'],
    alternatives: alternatives(compare),
    evaluation: evaluations(review, key, disclosure, {
      espresso: ['Ten strengths and three temperatures let you tune a short coffee.', 'Set the amount in the cup first, then judge strength.', [1, 2, 9, 11],
        ['Brew unit', 'The chamber accepts 5 to 16 g.', 'A strength number is a preference setting, not a scale reading.'],
        ['A longer cup', 'Caffè Barista adds hot water separately.', 'Compare it with Coffee using the same beans.']],
      milk: ['The frother takes care of texture once the switch is open.', 'Stay nearby until the screen asks you to close it.', [2, 11, 12],
        ['Foam time', 'Greenwood saw a twelve-second milk stage.', 'Use the cup you actually drink from to set the portion.'],
        ['Extra Shot', 'Two rounds of brewing share the coffee water.', 'Try it before cutting the milk in half.']],
      workflow: ['The simplest drinks need one press. Others include a pause.', 'Check what your household actually orders.', [1, 2, 4],
        ['Black coffee', 'Espresso and Coffee run from the drink panel.', 'Put the cup under the correct outlet before you leave.'],
        ['Lungo Barista', 'Coffee and added water use separate outlets.', 'A wide cup saves a mid-pour shuffle.']],
      build: ['The front tray and left water tank need different kinds of space.', 'Check both access points against the cupboard.', [1, 11],
        ['Spout limit', '4.4 inches at the top setting.', 'Measure your tallest everyday mug.'],
        ['Body depth', 'The case extends 17.6 inches from front to back.', 'Leave space behind the plug and in front of the tray.']],
      features: ['The menu favors hot coffee over elaborate milk recipes.', 'The E8 adds drinks that take extra steps here.', [1, 13, 14],
        ['Controls', 'Six keys flank the illustrated screen.', 'You can brew without a phone.'],
        ['Connectivity', 'The US specification lists no standard transmitter.', 'Add Wi-Fi Connect to your budget only if you want J.O.E.']],
      value: ['The decision turns on how often you use the frother.', 'An E4 can cover a short black coffee routine for less.', [1, 3, 13, 14],
        ['Two finishes', 'Platinum and Dark Inox have the same coffee menu.', 'Compare total cost and coverage before choosing a color.'],
        ['Consumables', 'Milk days call for a separate cleaning product.', 'Include cleaner alongside filters and brew tablets.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>JURA’s two US product records and NAC manual establish the controls. Alex Greenwood at Tech Advisor and IMTEST in Germany each used the switch. IMTEST tested an EC, so its timings illustrate the sequence. US temperatures, long-term repair costs and the condition of any used E6 remain unknown.</p>',
      sections: chapters(review, {
        orientation: ['Model check', 'Find the switch next to the screen', `
          <p>JURA calls this Easy Cappuccino. In the <a href="#jura-e6-source-2">NAC manual on page 15</a>, the machine pauses twice for you. A useful listing photo shows the rotary switch and the six buttons flanking the color screen. Ask for a picture of the article number as well, especially if the seller has borrowed pictures from another finish.</p>
          <p>The US <a href="#jura-e6-source-1">Platinum 15465</a> is the machine linked for sale here. The <a href="#jura-e6-source-7">Dark Inox 15621</a> in our photographs shares the 11 specialties, grinder and milk controls. Among those 11 are hot water, a portion of foam and two double servings. Count actual breakfast orders before paying extra for a longer list.</p>`],
        setup: ['First morning', 'Make a short espresso before you fill the big mug', `
          <p>Set the water hardness, follow the filter and rinse prompts and put a small amount of familiar coffee in the hopper. Start with one espresso. If the result tastes washed out, try less water at the same strength. Then compare a higher strength at that shorter volume. Leave the grinder alone until you know what changing the recipe can do.</p>
          <p>If you’re used to a manual grinder, the timing here may catch you out. The E6 manual calls for turning the grind adjustment only while the grinder is running. Have a look under the cover before brewing so you know where to reach.</p>
          <p>For the first cappuccino, connect the milk pipe and use cold milk. JURA specifies 39–46°F. A small jug beside the machine makes it easy to see whether the end of the hose stays submerged.</p>`],
        espresso: ['In the cup', 'A disappointing Americano can start with a perfectly good espresso', `
          <p>After moving from a Breville Barista Touch, <a href="#jura-e6-source-9">Traditional_Answer29</a> found the E6’s long drink weak and a double espresso bitter with a medium roast. At <a href="#jura-e6-source-11">Tech Advisor</a>, Alex Greenwood liked the intensity of the short espresso almost too much. Those are useful clues about two different cups, even though we can’t match their beans or regional machines.</p>
          <p>Try the regular Coffee button alongside Caffè Barista. The latter sends a portion of coffee into your cup and then adds hot water separately. If the short espresso tastes good but the long drink tastes thin, decrease that second portion before going finer on the grinder. A finer grind changes tomorrow’s espresso as well.</p>
          <p>On a European E6 EC, <a href="#jura-e6-source-12">IMTEST</a> measured about 41 seconds to readiness after switching on and around 40 seconds for the espresso cycle. Only about 15 seconds of that second interval was water passing through coffee. That distinction matters if you’re setting your alarm by a claim about extraction time.</p>`],
        milk: ['Cappuccino', 'What you do during those two pauses', `
          <p>Place the cup beneath the frother, select Cappuccino and open the switch when asked. The E6 draws milk through the tube and meters the foam. When the screen tells you to close the switch, turn it back and the coffee follows. You never have to judge a steaming pitcher by touch.</p>
          <p>Greenwood’s test machine dispensed foam for 12 seconds before adding 60 ml of espresso. The result was airy. Treat that as one example. A second of foam doesn’t always give the same volume. Your milk, glass and frother all matter.</p>
          <p>For a bolder cup, try the <a href="#jura-e6-source-2">Extra Shot option</a>. The E6 brews twice with half the normal coffee water each time. It’s an unusually useful setting if the balance tastes right in a small cup and gets lost underneath a generous layer of milk.</p>`],
        workflow: ['Morning routine', 'Black coffee can need the dial too', `
          <p>The usual espresso and coffee buttons are the easiest to leave running. Caffè Barista and Lungo Barista use the fine foam outlet to add hot water, even with no milk attached. The manual’s Caffè Barista example has you open and close the switch after the coffee pours.</p>
          <p>If one person orders an espresso and the other a cappuccino, make the espresso first. Then bring out the milk, finish the cappuccino and take the jug back to the fridge. For two milk drinks, plan on working the switch for each cup. The two-cup icons cover espresso and coffee.</p>`],
        build: ['Counter fit', 'A wide mug beats a tall travel cup here', `
          <p>Both spouts top out at 4.4 inches. Measure to the rim with the travel lid off. A short, wide cup is particularly handy for the Barista programs because it can sit under both the coffee and water outlets.</p>
          <p>The body takes up 11 inches across and 17.6 inches front to back. Leave space on the left to lift the tank and room overhead to open the bean lid. Greenwood found the dark reservoir hard to read in place. In a dim corner, you might be lifting it out more often than its 64-ounce capacity suggests.</p>`],
        features: ['Controls', 'Where those eleven options run out', `
          <p>Espresso macchiato and cappuccino cover the two ends of a simple foam routine. You can also dispense foam separately. If your order calls for more flowing milk and less froth, try it in person before assuming a longer foam time will get you a latte.</p>
          <p>The display lets you save drink settings. If two people keep changing a single recipe, investigate J.O.E. before ordering. JURA lists the US E6 as compatible with its app, with a separate Wi-Fi transmitter required. The phone still leaves someone in charge of the switch.</p>`],
        value: ['Price', 'What would make the E6 worth $1,899?', `
          <p>The <a href="#jura-e6-source-3">US JURA shop</a> showed $1,899 for Platinum on December 14, 2026 and marked it out of stock. That’s a reference for comparing offers. Check the price, condition and return terms from the seller who can actually deliver one.</p>
          <p>Here’s the useful question at that price. Would you be happy making your own foam separately on a Sunday? If so, price the E4 plus a frother. If the hose would come out three times every morning, get an E8 quote as well. In the middle sits a household that wants the machine to make the foam but can spare a few seconds to turn a dial.</p>`],
        comparisons: ['Other JURA models', 'E4, E6 or E8 for your first cup?', '<p>The <a href="#jura-e6-source-13">E4</a> takes up the same counter space as the E6. The <a href="#jura-e6-source-14">E8 NAD</a> actually shaves a little off the width and raises the cappuccino spout to six inches. A taller mug can make that upgrade more useful than a dozen extra recipes.</p>' +
          comparisonTablesHtml('JURA E6', compare, 'US body measurements in width, height and depth order. Compare the price in the exact finish and condition offered.', { heating: 'Drink choices' })],
        ownership: ['Care and secondhand buying', 'Watch the seller clean the frother', `
          <p>A seller who only pours an espresso hasn’t demonstrated the part you’re paying for over the E4. Ask for a cappuccino and then the milk cleaning routine. Look for steady foam and a clean handoff to coffee after the second prompt. Check that the milk tube, connector and cleaning container are present.</p>
          <p>The <a href="#jura-e6-source-2">NAC care instructions</a> require cleaner on each day you prepare milk. A rinse alone leaves another job to do. The cleaning program uses the switch too. If foam is sparse or milk sputters, JURA describes taking the fine foam frother apart to rinse it.</p>
          <p>The internal coffee cleaning program is separate. Allow about 20 minutes when prompted and keep the tablets on hand. Ask the previous owner about water hardness, filters, descaling and any service receipts. A display that looks tidy today tells you little about the water that went through the machine last year.</p>`],
        recommendations: ['Shopping list', 'Four ways to change the milk routine', recommendationCardsHtml([
          card('jura-e4', 'JURA E4', 'Mostly espresso', 'Leave out the milk circuit and keep the whole-bean coffee routine.'),
          card('jura-e8', 'JURA E8', 'More milk recipes', 'Make room for a taller glass and a dedicated flat white.'),
          card('bosch-300-series-verocafe-tiu20307', 'Bosch 300 Series', 'Milk in the mug', 'Pour your milk into the cup and let the frother work there.'),
          card('philips-3300-lattego', 'Philips 3300 LatteGo', 'Quicker wash-up', 'Separate the two carafe pieces at the sink if a milk hose puts you off.'),
        ])],
        faq: ['Practical questions', 'JURA E6 questions before ordering', faqHtml(questions([
          ['Can I use decaf without emptying the hopper?', 'Yes. Choose Ground coffee in Specialty Selection and follow the prompt for a measured portion in the chute. Very fine powder can slow the flow.'],
          ['Can I use the same milk container as my last JURA?', 'Check the connector before ordering parts. These NAC models use the HP1 system and CX3 milk spout.'],
          ['What if the coffee lands beside the cup?', 'Check the position of the cup before selecting a Barista coffee. One portion comes from the coffee outlet and the added water uses the frother.'],
          ['Will the E6 heat my tea water?', 'Yes. The manual recommends fitting the supplied hot-water nozzle for the separate hot water program.'],
          ['Can I keep Extra Shot selected for a second round?', 'Hold the preselection for two seconds. On the NAC it remains active until the machine is switched off.'],
          ['Is the European E6 EC manual the right one for my 15465?', 'Use the North American NAC instructions. Similar photographs and a familiar control panel do not establish which electrical or care instructions apply.'],
        ]))],
      }),
      sources: sources(key, [
        ['JURA E6 Platinum NAC 15465', e6US, 'US menu, controls, grinder, cup clearance, water tank and accessory list.'],
        ['JURA E6 NAC instructions', manualBase + 'E6/E6-NAC/download_manual_e6_nac.pdf?la=en&sc_lang=en', 'Pages 13–18 cover milk, Extra Shot, the switch, Barista coffees and grinder adjustment. Pages 22–25 cover cleaning.'],
        ['JURA USA Platinum shop listing', e6Store, 'Direct listing checked December 14, 2026. This does not set another seller’s price or stock.'],
        ['Quality Coffee Systems compares the C9, E6 and E8', 'https://www.youtube.com/watch?v=Slh1Yr-FR4M', 'Retailer demonstration for comparing controls on the three machines.'],
        ['JURA E6 demonstration from 2021', 'https://www.youtube.com/watch?v=gMhvctE1g_A', 'Older machine footage for historical context only.'],
        ['JURA US support', 'https://us.jura.com/en/support', 'Manufacturer contact for article-specific parts and service questions.'],
        ['JURA E6 Dark Inox NAC 15621', machine('e6-dark-inox-nac-15621'), 'Verifies the second finish illustrated in this review and its matching menu.'],
        ['E6 buyer discussion', 'https://www.reddit.com/r/superautomatic/comments/1ij1k1n/should_i_buy_a_jura_e6/', 'The opening post has been removed. The remaining comments discuss the dial and the E4 alternative.'],
        ['Traditional_Answer29 on early E6 drinks', 'https://www.reddit.com/r/superautomatic/comments/13yefur/jura_e6_underwhelming_so_faris_it_me/', 'A first impression after a Breville. The exact E6 version was unspecified.'],
        ['Barista Hustle on brewing water', 'https://www.baristahustle.com/blog/diy-water-recipes-redux/', 'Background on water composition. Use JURA’s instructions for the appliance.'],
        ['Alex Greenwood at Tech Advisor', 'https://www.techadvisor.com/article/1554125/jura-e6-coffee-machine-review.html', 'Milk sequence, cup fit, dark tank and short coffee impressions on the review unit.'],
        ['IMTEST’s E6 EC measurements', 'https://www.imtest.de/haushalt-kueche/jura-e6-ec-kaffeevollautomat-test/603011', 'German test distinguishing switch-on time, espresso preparation and time through the coffee bed.'],
        ['JURA E4 Piano White 15560', e4US, 'US five-selection menu and three strength settings.'],
        ['JURA E8 Midnight Silver 15722', e8US, 'US NAD drink programs and cappuccino clearance.'],
      ]),
      finalTitle: 'How much of breakfast can you leave to the E6?',
      finalVerdict: ['For a short espresso most mornings and a cappuccino when you have a moment, the E6 earns its place. It takes the work of frothing off your hands and leaves you two small turns of the dial.', 'Before buying, try your usual long coffee too. If you find yourself waiting beside the switch for every cup of the day, spend the extra time comparing the E4 and E8 now.'],
    },
    video: { ...review.video, note: 'Compare the drink controls in this retailer demonstration. The US NAC manual is the guide to the switch sequence.' },
  };
}


function z10(review: Review): Review {
  const key = 'jura-z10';
  const disclosure = 'This is a research-led review. Coffeedant did not test the Z10 in a kitchen. JURA’s North American documents identify the controls. Arne Preuss’s cup measurements come from his European machine.';
  const compare: ComparisonInput[] = [
    { name: 'JURA Z10 NAB', priceClass: 'Premium hot and cold', quickDecision: 'Choose it to switch from a morning espresso to a cold afternoon coffee with the same beans.', dimensions: '12.6 × 14.3 × 18.5 in', heating: 'Hot, Cold, Light and Sweet', coffeeSetup: 'One hopper, automatic grind changes', milkWorkflow: 'Milk and foam settings plus syrup attachments', bestFor: 'Four people with different recipes' },
    { name: 'JURA E8 NAD', href: path('jura-e8'), priceClass: 'Lower priced', quickDecision: 'Keep flat whites and sweet foam for a household that always brews hot.', dimensions: '10.6 × 13.7 × 17.6 in', heating: 'Hot, Light and Sweet', coffeeSetup: 'One hopper with a P.A.G.2 grinder', milkWorkflow: 'Automatic flat white and caffè latte', bestFor: 'Someone who pours espresso over ice occasionally' },
    { name: 'JURA J8 twin', href: path('jura-j8-twin'), priceClass: 'Premium two-bean option', quickDecision: 'Choose two grinders when the afternoon drink calls for a different bag of beans.', dimensions: '12.2 × 14.2 × 17.6 in', heating: 'Hot coffee and sweet foam', coffeeSetup: 'Two hoppers with separate grinders', milkWorkflow: 'Syrup attachment for sweet foam', bestFor: 'Whole-bean regular and decaf on tap' },
  ];
  return {
    ...review,
    model: 'Z10 Aluminum Black NAB', sku: '15702', updated: '2026-12-14',
    title: 'JURA Z10 Review – Don’t Upgrade for Cold Brew Alone',
    description: 'The first Z10 already brewed cold. See what the $4,499 second generation adds, how it changes the grind and whether your iced coffee glass fits.',
    verdictLabel: 'Keep a working first-generation Z10',
    verdict: 'The best trick on the JURA Z10 happens between drinks. Order a hot espresso, then a cold coffee, and the grinder changes from fine to coarse by itself. The first Z10 could already do that. Buy the second generation if the rest of the family wants their own menus, too.',
    assessment: 'Cold Extraction makes a good case for buying a Z10. Four personal profiles make a better case for buying this particular one.',
    author: { ...review.author, note: 'I compared the two US black models line by line. The most useful question turned out to be who gets to change your espresso settings.' },
    price: { ...review.price, label: 'JURA US listing', msrp: 'Check price', numeric: '', typical: 'Look for Aluminum Black NAB 15702', checked: 'December 14, 2026' },
    links: [
      { label: 'Check JURA’s US listing', href: z10Store, primary: true, note: 'Second generation, Aluminum Black 15702' },
      { label: 'Check the model and accessories', href: z10US, note: 'US specifications and included items' },
    ],
    facts: facts([
      ['Reviewed machine', 'US Z10 Aluminum Black NAB 15702, second generation'],
      ['Dimensions', '12.6 in wide, 14.3 in tall and 18.5 in deep'],
      ['Weight and clearance', 'About 27 lb, dual spout from 3.1 to 5.9 in'],
      ['Grinder and brew unit', 'P.R.G.2+ with seven grind settings, 5–16 g brew chamber'],
      ['Capacity', '81 fl oz water, 280 g beans and about 20 servings of grounds'],
      ['Controls', '4.3-inch touchscreen, rotary control and four profiles'],
      ['Milk', 'HP3 with three temperature levels for milk and foam'],
    ]),
    quickAnswers: questions([
      ['Does the Z10 brew with cold water?', 'Yes. The pump sends cold water through a fresh bed of coffee in pulses. You can brew straight into a glass with ice.'],
      ['How much is the new Z10?', 'JURA’s US shop showed $4,499 for the 15702 on December 14, 2026. It was out of stock there. Compare a live offer for that exact article number.'],
      ['What changed from the original?', 'The US black NAB has 51 selections, four profiles and the newer grinder. Its 40-selection NAA predecessor already had automatic grind changes and cold brewing.'],
      ['Does it fit a tall iced latte glass?', 'Measure the rim. The dual spout rises to 5.9 inches. For a taller tumbler, use a smaller glass and transfer the drink.'],
      ['Will it keep two coffees ready to grind?', 'There’s one bean hopper. Use the ground coffee chute for an occasional decaf or compare the J8 twin for two whole-bean coffees.'],
      ['Is a phone required?', 'Brew from the machine’s screen. The Coffee Timer for the following day uses JURA’s J.O.E. app.'],
    ]),
    bestFor: ['A household that brews both hot and cold in a day', 'Four regulars who each want to save a different order', 'People happy to use one bag of beans for all those drinks'],
    avoidIf: ['You already own a Z10 and usually brew for one', 'You make cold brew by the pitcher', 'Your main request is to switch between regular and decaf beans'],
    pros: ['Grind changes automatically with the recipe', 'Cold water goes through fresh grounds on demand', 'Separate profiles protect everyone’s preferred cup size'],
    cons: ['The original Z10 already handles the two most compelling drinks', 'An insulated tumbler may tower over the spout', 'Sweet foam adds a part to wash'],
    alternatives: alternatives(compare),
    evaluation: evaluations(review, key, disclosure, {
      espresso: ['A saved short coffee can have its own grind and strength.', 'Try your beans in a second recipe before changing the espresso.', [1, 11, 12],
        ['Grinder', 'Seven settings and automatic adjustment by drink.', 'Choose the espresso texture independently of a longer coffee.'],
        ['Cup size', 'Preuss preferred a 45 ml espresso on his review unit.', 'Use that volume as a comparison with your own order.']],
      milk: ['The milk system has three temperature levels and switches between milk and foam.', 'Try your regular flat white before exploring syrups.', [1, 2, 11],
        ['Sweet foam', 'The attachment meters syrup into the milk preparation.', 'Rinse the parts once the cup is ready.'],
        ['Chocolate', 'JURA specifies chocolate syrup.', 'Bring the syrup you actually like to a demonstration.']],
      workflow: ['Personal profiles shorten the trip through a 51-item menu.', 'Set up the recipes people change most often first.', [1, 2, 9],
        ['Daily drinks', 'Four people can build individual menus.', 'Give each person a turn ordering without the app.'],
        ['Timer', 'Scheduling uses J.O.E. and the included Wi-Fi connection.', 'Test the connection in the kitchen if this is important.']],
      build: ['A deep case and a relatively low spout put limits on placement.', 'Check the shelf and glass together.', [1, 2],
        ['Counter depth', 'The machine measures 18.5 inches front to back.', 'Leave room for the cord and for removing the tray.'],
        ['Water supply', 'The tank holds 81 fl oz.', 'Make sure you can lift it out beneath the upper cabinets.']],
      features: ['Cold Extraction changes both how the beans are ground and how the water moves.', 'Taste it alongside your usual hot shot over ice.', [1, 2, 5, 13],
        ['Cold Brew', 'The machine pulses cold water through fresh grounds.', 'Check the tank water if a drink comes out warmer than expected.'],
        ['Light Brew', 'A smaller dose combines with a lower brewing temperature.', 'Expect a mild warm coffee.']],
      value: ['First-generation owners have the strongest reason to save their money.', 'Decide what a personal menu is worth to each regular user.', [3, 12, 14, 15],
        ['Original Z10', 'The 15756 also switches automatically between grinds.', 'Compare condition and service history before buying used.'],
        ['One hopper', 'Even four profiles pull from the same beans.', 'Consider the J8 twin for two permanent coffees.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>I compared the two US model records with the NAB manual, a first-generation demonstration and an owner’s account of switching coffees. The owner did not identify an article number. I found no matched test of cold coffee from both US generations that would justify promising better flavor from the newer grinder.</p>',
      sections: chapters(review, {
        orientation: ['Which Z10?', 'Two black machines, one important letter', `
          <p>Look for <strong>15702, NAB</strong> on the box or invoice. The <a href="#jura-z10-source-12">US model comparison</a> puts it beside the earlier 15756, NAA. Both are Aluminum Black. Both make Cold Brew. A listing photo of iced coffee tells you very little about which one will arrive.</p>
          <p>The original had 40 menu choices and a grinder that adjusted itself for each drink. The new one has 51 choices, a P.R.G.2+ grinder and separate menus for up to four people. Ask for a picture of the profiles screen if a secondhand seller can’t find the paperwork.</p>
          <p>The clearest reason to choose the NAB is a familiar argument over a small cup. You shorten the espresso to 35 ml. Someone else puts it back to 50 ml. On this Z10, both of you can save the cup you want and leave it that way.</p>`],
        setup: ['First two cups', 'Try the same beans hot and cold', `
          <p>Start with a coffee you already enjoy over ice. Follow the hardness, filter and rinse prompts, then put enough beans in the hopper for a few rounds. Save an espresso at the volume you like. Make a second one over ice in a low glass.</p>
          <p>Next, follow <a href="#jura-z10-source-2">the cold recipe on page 18</a>. Fill the tank with fresh cold water, put the same amount of ice in a second glass and select the Cold Brew version. Taste each drink a minute after brewing so the ice has the same time to melt.</p>
          <p>One glass started with hot espresso hitting ice. For the other, the Z10 used a coarser grind and pushed cold water through the grounds in short bursts under pressure. The pauses in the stream are deliberate. It makes one drink while you wait. A pitcher left to steep overnight is a third way to make cold coffee, with a different yield and purpose.</p>
          <p>If the first glass wins, you’ve just given yourself permission to spend considerably less on a coffee machine.</p>`],
        espresso: ['Hot coffee', 'Why the grinder matters more than eleven extra drinks', `
          <p>In his <a href="#jura-z10-source-11">Coffeeness test of the European second generation</a>, Arne Preuss preferred setting six out of seven for espresso and four for coffee. On his machine the higher number meant a finer grind. He liked a 45 ml espresso and a 120 ml coffee. He even preferred a coarser setting when milk was going into the cup.</p>
          <p>Those choices explain the appeal of a grinder that moves between recipes. On a machine with a manual adjustment you might settle for the middle setting and live with both drinks. Here you can favor the espresso in the morning and let the next drink take care of itself.</p>
          <p>Try the lighter setting with realistic expectations. Preuss measured 65°C for his standard coffee and 61°C for Light Brew, a drop of about 7°F. He found the lighter cup unconvincing. JURA uses less ground coffee as well as a lower temperature for that program. Both drinks in this comparison were warm.</p>`],
        milk: ['Milk and syrup', 'What goes into a chocolate drink?', `
          <p>Preuss liked the creamy milk foam on his latte macchiato. His chocolate drink reminded him more of flavored milk foam than the hot cocoa he wanted. That makes sense once you see what goes into the machine.</p>
          <p>JURA lists both syrup and chocolate attachments in the <a href="#jura-z10-source-1">US 15702 package</a>. The chocolate recipe uses chocolate syrup. You fill and fit the attachment before brewing, then remove and rinse it. Ask a seller to lay out both pieces if you’re considering an open box.</p>
          <p>For plain milk drinks, the Z10 can move from liquid milk to foam by itself. Try the three temperature levels with the milk and cup you use at home. If you mostly drink lattes, this is the part of the milk system you’ll use every day.</p>`],
        workflow: ['Sharing the machine', 'Can everyone find their usual drink?', `
          <p>One <a href="#jura-z10-source-9">Z10 owner, zoomzaloom</a>, reported trying about six coffees from two local roasters without getting an espresso they loved. The same owner had trouble identifying drinks by their icons and reported crashes on an iPhone. The post leaves the exact model open, so I wouldn’t use it to predict how a new 15702 will behave.</p>
          <p>It does suggest a worthwhile showroom exercise. Leave your phone in your pocket. Have someone else save their coffee, then go back to your own profile and find your espresso. See if you can change its volume without changing theirs. That’s a more revealing use of a demonstration than scrolling through all 51 selections.</p>
          <p>The app comes into its own if tomorrow’s first coffee has a fixed appointment. JURA puts the Coffee Timer in J.O.E. and includes Wi-Fi Connect. For anyone whose wake-up time depends on the baby, the dog or the day of the week, the screen may be all you ever need.</p>`],
        build: ['Dimensions', 'The glass can be a tighter fit than the machine', `
          <p>The <a href="#jura-z10-source-1">US 15702</a> measures <strong>12.6 inches wide, 14.3 high and 18.5 deep</strong>. Tape out the base on your counter. Allow for the plug, the lid over the beans and the lift needed to remove the tank. Keep the space in front clear so the tray can slide out. A 27-pound machine gets tiresome to move for a refill.</p>
          <p>Now stand your favorite iced coffee glass against a ruler. The dual spout tops out at 5.9 inches. The slightly taller clearance in JURA’s table belongs to the separate hot water outlet. If your glass misses by half an inch, factor in a transfer from a smaller cup each afternoon.</p>
          <p>Keep space beside the machine for the milk vessel too. Its size depends on what you buy, so the case dimensions alone can’t tell you the full width of a working latte station.</p>`],
        features: ['Cold Extraction', 'Why the same setting can give you a warmer drink', `
          <p>Water that has been sitting on a sunny counter all morning may be much warmer than the water you poured into the tank at breakfast. The NAB manual specifically calls out starting water temperature. Before changing grind or strength, try fresh cold water and the same glass and ice you used last time.</p>
          <p>The <a href="#jura-z10-source-5">ECS Coffee demonstration</a> shows a cold drink on the original machine. It’s a useful way to see the slower, interrupted pour. JURA also documented <a href="#jura-z10-source-13">pressure brewing with cold water in 2023</a>. That history matters if a dealer makes Cold Extraction the reason to trade in an older Z10.</p>
          <p>I’d ask for a taste of each machine with the same beans before paying extra for the new grinder. We don’t have a side-by-side temperature or flavor test of those two US machines.</p>`],
        value: ['US price', 'When is the Z10 worth $4,499?', `
          <p><a href="#jura-z10-source-3">JURA’s US store</a> listed the Aluminum Black 15702 at $4,499 on December 14, 2026 and showed no stock. Use that number to check the offer in front of you, including condition and service coverage.</p>
          <p>Ask for two prices. Get one for the Z10 and one for the least expensive machine that makes your favorite hot drink well. Divide the difference by the number of cold coffees you expect to make while you own it. A $1,000 gap spread over 500 cold drinks works out to $2 each. Make 50 and it becomes $20. Those are examples of the premium alone, before beans, milk or cleaning.</p>
          <p>Already own the first generation? Give the cold drinks a value of zero in that calculation. You can already make them. Now decide what four profiles, Light Brew and the sweeter recipes are worth to you.</p>`],
        comparisons: ['Alternatives', 'Change the grind, the beans or the milk?', '<p>The Z10 changes the grind while the beans stay the same. The <a href="#jura-z10-source-15">J8 twin</a> lets the next person choose a different hopper. The <a href="#jura-z10-source-14">E8 NAD</a> makes sense if everyone wants hot coffee and the argument is over flat whites versus lattes.</p>' +
          comparisonTablesHtml('JURA Z10', compare, 'US machines shown. Dimensions give width, height and depth of the body. Allow extra room for the milk container.', { heating: 'Drink choices' })],
        ownership: ['Cleaning and service', 'Ask for one more demonstration after the latte', `
          <p>Watch the seller run milk system cleaning. The Z10 uses a dedicated container and cleaner each day you prepare milk. The Milk Assistant reminds you about rinsing. There’s still a hands-on job each week when the <a href="#jura-z10-source-2">care instructions</a> call for taking the dual spout apart and rinsing its components.</p>
          <p>For a used machine, ask to see a hot espresso followed by a cold coffee and then a milk drink. Check that the seller can get foam flowing evenly and put the spout back together. Ask for the milk cleaner container, hose, syrup parts and purchase receipt before settling on a price.</p>
          <p>A missing attachment is easy to put on a shopping list. A machine that stops partway through the second drink is a reason to get a <a href="#jura-z10-source-6">service estimate</a> with the exact article number in hand.</p>`],
        recommendations: ['Other shortlists', 'Four reasons to buy a different automatic', recommendationCardsHtml([
          card('jura-e8', 'JURA E8', 'The hot latte', 'Start with a machine that already makes the hot milk drinks you want.'),
          card('jura-j8-twin', 'JURA J8 twin', 'A second roast', 'Keep two kinds of beans ready without tipping them back into the bag.'),
          card('bosch-800-series', 'Bosch 800 Series', 'Cold coffee on demand', 'Compare the pulsed cold program on the US TPU60309 before paying for the Z10.'),
          card('jura-e4', 'JURA E4', 'Espresso and coffee', 'If the milk hose would live in a drawer, stick to a machine built for black coffee.'),
        ])],
        faq: ['Before you order', 'JURA Z10 questions that come up at home', faqHtml(questions([
          ['Does the Caffeine Regulator tell me the milligrams in my cup?', 'No. JURA offers three settings. The machine does not give you a measured caffeine result for your beans.'],
          ['Can I get a decaf without changing everyone’s coffee?', 'Use the ground coffee chute with a portion of preground decaf. Follow the ground coffee prompts in the NAB manual.'],
          ['Can the Z10 give me plain hot water?', 'Yes. There’s a separate outlet for hot water. Move the cup across before starting it.'],
          ['Is the first-generation Z10 in the video still useful?', 'Yes, for seeing how the cold pour looks in a glass. Follow the NAB instructions when learning the newer screen.'],
          ['Do I have to buy a second grinder for espresso?', 'The built-in grinder handles both short shots and longer coffees. An external grinder only becomes useful if you want to prepare a different bean for the chute.'],
          ['Is the number 15702 true of every new Z10?', 'It identifies the US Aluminum Black version reviewed here. Other colors and markets have their own article numbers. Match the seller’s number to the local product sheet.'],
        ]))],
      }),
      sources: sources(key, [
        ['JURA Z10 Aluminum Black NAB 15702', z10US, 'Current US menu, accessories, grinder, dimensions, spouts and profile controls.'],
        ['JURA Z10 NAB operating instructions', manualBase + 'Z10/download_manual_z10_nab.pdf?sc_lang=en&la=en', 'Pages 17–19 cover Light, Sweet and Cold Brew. Pages 25–26 cover cleaning and the dual spout.'],
        ['JURA US store, 15702', z10Store, 'Direct price and stock checked December 14, 2026. Other sellers can differ.'],
        ['T3 on the second-generation launch', 'https://www.t3.com/home-living/coffee-machines/jura-upgrades-its-z10-coffee-machine-with-50-drink-options-including-hot-chocolate-but-itll-cost-you', 'February 2026 launch context for the new drinks.'],
        ['ECS Coffee makes Cold Brew on the early Z10', 'https://www.youtube.com/watch?v=cHYQQwMgT54', 'July 2022 retailer demonstration, useful for seeing the original cold pour.'],
        ['JURA US service', 'https://us.jura.com/en/support', 'Contact for article-specific coverage and repairs.'],
        ['JURA US home range', 'https://us.jura.com/en/homeproducts/machines', 'Current model names and finishes.'],
        ['Discussion of the European Z10 launch', 'https://www.reddit.com/r/superautomatic/comments/1ne4vdn/new_z10_is_out/', 'Early reactions to the second-generation menu.'],
        ['zoomzaloom on espresso and navigation', 'https://www.reddit.com/r/superautomatic/comments/1rcishc/jura_z10_is_a_total_letdown/', 'An individual owner’s experience. The exact article number is unclear.'],
        ['Barista Hustle on water', 'https://www.baristahustle.com/blog/diy-water-recipes-redux/', 'Background on brewing water. Follow the JURA manual for filter setup.'],
        ['Arne Preuss tests the second-generation Z10 at Coffeeness', 'https://www.coffeeness.de/jura-z10-test/', 'German-language European test for recipe choices, measured hot and Light temperatures, milk and chocolate.'],
        ['JURA USA compares 15756 with 15702', machine('comparison?catalog=%2Fen%2Fhomeproducts%2Fmachines&product=z10-aluminium-black-naa-15756&product=z10-aluminium-black-nab-15702'), 'US Aluminum Black NAA and NAB menus, grinders and controls side by side.'],
        ['JURA on the 2023 Z10', 'https://www.jura.com/en/about-jura/News/2023/20230831_news_z10_alu_mb', 'First-generation automatic grind selection and Cold Extraction.'],
        ['JURA E8 Midnight Silver NAD 15722', e8US, 'Hot, Light and Sweet menus and dimensions.'],
        ['JURA J8 twin Diamond White 15657', twinUS, 'US two-grinder alternative for switching beans.'],
      ]),
      finalTitle: 'Would you miss the profiles tomorrow morning?',
      finalVerdict: ['For a first Z10, try a hot shot over ice beside a fresh Cold Brew. If you prefer the second glass and make it regularly, the machine saves you the planning that goes into a pitcher in the fridge.', 'For a second Z10, count the people who changed your espresso recipe this week. If the answer is nobody, keep the one you have.'],
    },
    video: { ...review.video, note: 'ECS Coffee uses the original Z10 in this 2022 clip. Watch how the cold coffee flows. The NAB screen and menu came later.' },
  };
}

export function applyJuraE6Z10(review: Review): Review {
  if (review.slug === path('jura-e6')) return e6(review);
  if (review.slug === path('jura-z10')) return z10(review);
  return review;
}
