import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { internalHref, comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

const touch = 'breville-barista-touch-bes880bss';
const duo = 'breville-dynamic-duo-bep920';
const oracle = 'breville-oracle-dual-boiler-bes995';
const pro = 'breville-barista-pro-bes878';
const impress = 'breville-barista-touch-impress-bes881';
const boiler = 'breville-dual-boiler-bes920xl';
const jet = 'breville-oracle-jet-bes985';
const base = 'breville-barista-express-bes870xl';
const ei = 'breville-barista-express-impress-bes876';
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

function expressImpress(review: Review): Review {
  const disclosure = 'I compared Breville’s US instructions with the separate tests by Serious Eats, WIRED and Lifestyle Lab. Coffeedant hasn’t tested the BES876. The weight of the dry coffee and the weight of the drink answer two different questions here.';
  const manual = 'https://assets.breville.com/BES876/BES876_USCM_IB_F26_LR.pdf';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Barista Express Impress BES876', us('bes876'), 'Tamp force and finish, temperature control, grinder, water tank and US price on December 15, 2026.'],
    ['Breville, US Barista Express Impress instructions', manual, 'F26 edition, pages 14–21. Initial setting, dose correction, basket sizes and shot controls.'],
    ['Breville US, BES876 support', 'https://www.breville.com/en-us/producthub/bes876', 'Model-specific guides for setup and care.'],
    ['Breville US warranty', 'https://www.breville.com/en-us/support/warranty', 'Check the seller and proof of purchase before ordering.'],
    ['Breville US, BES876 parts', 'https://www.breville.com/en-us/shop/espresso/parts/bes876', 'Look up replacement baskets and cleaning supplies by model.'],
    ['Jesse Raub at Serious Eats', 'https://www.seriouseats.com/breville-barista-express-impress-espresso-machine-review-7093527', 'December 15, 2025. A series of nine dry doses and a separate check of how consistently the machine filled the cup.'],
    ['Joe Ray at WIRED', 'https://www.wired.com/review/breville-barista-express-impress-espresso-machine/', 'February 28, 2023. The Big Truck blend from Olympia Coffee, dry dose, elapsed time and range of weights in the cup.'],
    ['Lifestyle Lab, Express Impress test', 'https://lifestylelab.ca/breville-barista-express-impress-review/', 'Basket access, visible flow, repeated doses at one setting and steam time once ready.'],
    ['Arne Preuss at Coffeeness', 'https://www.coffeeness.de/en/breville-barista-express-impress-review/', 'A comparison with the original Express grinder and a closer look at the dose indicator.'],
    ['Breville US, Barista Express BES870', us('bes870'), 'The original Express includes a separate hand tamper. US price checked December 15, 2026.'],
    ['Huge_Shock_4564 on r/espresso', 'https://www.reddit.com/r/espresso/comments/1hcq145/breville_barista_express_impress_worth_it/', 'What one household wanted from the assisted tamp.'],
    ['Prior-Pace-89 on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1q548ga/breville_barista_express_impress_new_owner/', 'Two long blacks and two very different times to the same espresso weight.'],
    ['Breville US, Barista Touch Impress BES881', us('bes881'), 'The assisted lever with guided preparation and automatic milk. Price checked December 15, 2026.'],
    ['Kohlj1 on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1emfe8j/at_a_complete_loss_breville_barista_express/', 'An owner’s experience copying another machine’s grinder settings.'],
    ['Craft Coffee Spot compares the Impress with the Barista Pro', 'https://www.youtube.com/watch?v=ElpOx2aeWEc', 'September 28, 2023. Watch the lever and handle as the coffee moves from grinder to group.'],
    ['Breville, cleaning the tamp mechanism', manual + '#page=27', 'How to clear the tamp face, chute and cradle.'],
    ['Breville, programming the pour', manual + '#page=19', 'The two cup buttons and manual preinfusion.'],
    ['Breville US, Barista Touch BES880', us('bes880'), 'Hand tamp and automatic milk. Price checked December 15, 2026.'],
    ['Breville US, Barista Pro BES878', us('bes878'), 'ThermoJet and a manual steam wand.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Express Impress BES876', priceClass: '$649.95', quickDecision: 'Pull the lever to tamp and check the dose.', dimensions: 'Allow space to the left for the lever', heating: 'Thermocoil', coffeeSetup: '25 settings and a dose gauge', milkWorkflow: 'Manual wand', bestFor: 'Sharing a hopper and a house blend' },
    { name: 'Barista Express BES870', href: path(base), priceClass: '$549.95', quickDecision: 'Save $100 if you enjoy working on the grounds by hand.', dimensions: 'Leave a spot to tamp beside the machine', heating: 'Thermocoil', coffeeSetup: '54 mm hand tamp', milkWorkflow: 'Manual wand', bestFor: 'A separate distribution tool and tamp mat' },
    { name: 'Barista Touch BES880', href: path(touch), priceClass: '$799.95', quickDecision: 'Choose help with the milk instead of the basket.', dimensions: 'Allow room for a tamp mat', heating: 'ThermoJet', coffeeSetup: '54 mm hand tamp', milkWorkflow: 'Automatic', bestFor: 'A beginner who struggles with foam' },
    { name: 'Barista Touch Impress BES881', href: path(impress), priceClass: '$999.95', quickDecision: 'Keep the lever and hand off the steaming too.', dimensions: 'Check left-side clearance for the lever', heating: 'ThermoJet', coffeeSetup: 'Assisted tamp and screen guidance', milkWorkflow: 'Automatic with milk choices', bestFor: 'Sharing lattes made with different milks' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Barista Express Impress BES876 Review – Why I’d Still Weigh the Double After a Perfect Tamp',
    description: 'The Breville Barista Express Impress helps you fill and tamp the basket. Two tests explain why I’d still put a scale under the cup and who should save $100.',
    verdictLabel: 'A useful shortcut for a house espresso',
    verdict: 'I’d pay the $100 step up from the Barista Express if two people share a bag of beans and one of them dreads tamping. Both can pull the lever and see when the basket is full enough. The part I’d still check is how much espresso lands in the cup. A good dose can give you a very short double or a very long one.',
    assessment: 'That $100 difference comes from Breville US on December 15, 2026. If the tricky part of your latte is the milk, the Express Impress leaves you with the same job at the wand.',
    author: { ...review.author, note: 'I wanted to know why two reviewers could report such similar doses and still reach for a scale. I separated the measurements taken before and after brewing.' },
    price: price(review, 'US Barista Express Impress', 'Compare the BES876 with the hand-tamped BES870'),
    links: [{ label: 'Check the Express Impress at Breville', href: sources[0].href, primary: true, note: 'US BES876 with manual steam wand' }],
    facts: facts([
      ['Dose check', 'Reads the height of the tamped coffee'],
      ['Tamp', '22 lb of assisted pressure and a 7° finishing turn'],
      ['Grinder', '25 settings and automatic or manual dosing time'],
      ['Brewer', 'PID-controlled thermocoil, 200°F starting temperature'],
      ['Portafilter', '54 mm with single-wall and dual-wall baskets'],
      ['Milk', 'Manual steam wand'],
      ['Water', 'Removable 2 L tank'],
    ]),
    quickAnswers: questions([
      ['What does Impress add?', 'A lever presses the coffee in the grinder cradle. A light shows when to add a little more or trim off the excess.'],
      ['Does the lever weigh the coffee?', 'No. It checks how high the coffee sits after pressing. Different beans can reach the same mark at different weights.'],
      ['Can it stop a double automatically?', 'Yes. The two-cup button has a programmable volume. You can also end the pour yourself.'],
      ['Where would you start the grinder?', 'Breville suggests 16. Check the tamp light and taste the first shot before making a small change.'],
      ['Does it froth milk for me?', 'You position the tip, add air and decide when the milk is hot enough.'],
      ['Is it worth upgrading a working Express?', 'I’d keep the Express if your usual dose and hand tamp already come easily.'],
    ]),
    bestFor: ['Two people sharing one espresso blend', 'Anyone who finds it hard to press a tamper straight', 'A small work area with space on the left'],
    avoidIf: ['You like to stir every basket before tamping', 'You want automatic milk', 'You change beans every other drink'],
    pros: ['The coffee stays in the cradle through tamping', 'A short extra grind can rescue a low dose', 'You can keep control of the end of the shot'],
    cons: ['A new grind setting can take another basket to settle', 'You need the Razor tool for an overfilled basket', 'Milk adds a separate wait and a manual step'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['A steady dry dose still left room for a wide spread in finished shots.', 'If the same coffee suddenly tastes thin, weigh the drink first.', [2, 6, 7],
        ['In the basket', 'Most of nine dry doses at Serious Eats were within 0.2 g of 18 g.', 'Use the lever to repeat the preparation.'],
        ['In the cup', 'WIRED saw shots from 22 to 52 g in its own test.', 'Stop the pour at a weight you like.']],
      milk: ['The manual wand gives you time to learn the movement, at the cost of speed.', 'Try one small jug before committing to a round of large lattes.', [2, 8],
        ['Steam', 'Lifestyle Lab took about 75 seconds after the machine reached steam temperature.', 'Leave time for the changeover too.'],
        ['Texture', 'The tip height controls how much air gets in.', 'Lower the tip into the milk once you have enough foam.']],
      workflow: ['The machine can correct a low dose while the handle stays under the grinder.', 'Leave the handle in place until you have checked the lights.', [1, 2, 8],
        ['Low', 'A Bit More runs the grinder briefly.', 'Press Dose and tamp again.'],
        ['High', 'The machine shortens its next automatic grind.', 'Trim the coffee already in the basket.']],
      build: ['The cradle doubles as a tamping surface.', 'The space beside the machine matters as much as the base.', [1, 15, 16],
        ['Left side', 'The lever travels down beside the case.', 'Try the movement with your elbow beside the wall.'],
        ['Inside the cradle', 'Coffee can cling to the tamp face.', 'Keep the cleaning brush handy.']],
      features: ['Grind time, grind size and programmed drink volume are separate controls.', 'Change one at a time and check the next basket.', [2, 17],
        ['Manual dose', 'You can take over the timer.', 'Useful if you already weigh every basket.'],
        ['Cup buttons', 'You can save a different volume.', 'Set it after the coffee tastes right.']],
      value: ['The US price difference buys help before you brew.', 'Choose the step you want to make easier.', [1, 10, 13, 18],
        ['Tamp', 'On December 15, 2026 the lever cost $100 over the Express.', 'Worth it if tamping is what keeps a second person from using the machine.'],
        ['Milk', 'At the same check the Barista Touch cost $150 more than this Impress.', 'Consider it if everyone already tamps well.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The reviewers used different coffee and recipes. I’ve kept the figures from each test together. I also checked the US F26 manual for what changes after a tamp and used owner accounts to choose the problems worth explaining. The frequency of those problems is unknown.</p>',
      sections: sections({
        orientation: ['The dose light', 'How can a good tamp give you a weak double?', `
          <p>Watch the middle light on the front of the Barista Express Impress. Once it comes on, the coffee sits at the right height in the basket. The machine still has no idea whether you’ll end up with 25 grams of espresso or 45.</p>
          <p>That distinction explains a curious result at ${cite(6, 'Serious Eats')}. Jesse Raub measured nine doses in a row. Most came within two tenths of a gram of his 18 g target. Yet even after programming the cup buttons, he got more consistent drinks when he decided when to stop the pour.</p>
          <p>I’d give the lever the job it did well in that test. If you already own a small coffee scale, move it from beside the grinder to the drip tray.</p>`],
        grinder: ['First bag', 'What happens on the tamp after a grind change?', `
          <p>Fit the single-wall double basket for fresh beans. Set the grinder to 16, choose the double dose and slide the handle into the cradle. Press Dose. When the grinder stops, pull the lever all the way down until it beeps and let it return fully. Breville suggests a second press to finish the surface.</p>
          <p>Read the lights before taking the handle out. If <strong>A Bit More</strong> flashes, press Dose for a top-up and tamp again. Above the middle mark, take the handle out and turn the supplied Razor tool across the rim to cut the bed down to height.</p>
          <p>Here’s the delay that catches people out. Go finer to slow a quick shot and you can end up short of coffee on the next grind. The machine learns how much to change its timer <em>from that tamp</em>. Give it another basket before concluding that the new setting was a mistake. The ${cite(2, 'US dose instructions')} walk through both corrections.</p>`],
        espresso: ['In the cup', 'What Joe Ray learned from a 27-second shot', `
          <p>At ${cite(7, 'WIRED')}, Joe Ray kept Olympia Coffee’s Big Truck blend at setting 17 for dozens of shots. After the occasional top-up or trim he had about 17.5 g in the basket. The pours took roughly 27 seconds, including the slow wetting stage. So far, so good.</p>
          <p>The lightest drink weighed 22 g. The heaviest weighed 52 g. That’s enough difference to turn a short, concentrated espresso into a long one while the clock looks reassuring. Those were the extremes of Ray’s test with that bag.</p>
          <p>I’d start with twice the dry weight in the cup. For Ray’s 17.5 g dose that means 35 g. Zero the scale with the cup on it. Hold a cup button for the initial low-pressure soak, let go to brew and press again to stop. Allow a little for the last drips. The ${cite(17, 'manual controls')} let you do this without losing the usual breakfast preset.</p>
          <p>Now taste. If 35 g arrives in a rush and tastes thin and sharp, move one click finer. If it barely drips and finishes dry, go coarser. Once you like the flavor, use the cup button for a few mornings. You’ll soon know whether the convenience costs you anything you can taste.</p>`],
        milk: ['Cappuccino', 'The slow part starts after the coffee', `
          <p>Turn the dial to steam and wait for a steady flow before introducing the cold milk. Keep the tip close enough to the surface to hear a soft hiss. Once the volume rises, sink the tip a little and let the rolling milk mix in that air.</p>
          <p>${cite(8, 'Lifestyle Lab')} took about 75 seconds to steam one drink <em>after</em> the machine reached steaming temperature. Milk quantity and starting temperature matter. For one cappuccino I’d welcome the time to adjust the jug. For a pair while someone waits at the door, I’d look at the ${cite(19, 'faster-heating Barista Pro')} or an automatic wand.</p>`],
        workflow: ['Basket access', 'Do you like to stir the coffee before tamping?', `
          <p>On the original Express, you can lift the handle straight out of the grinder and break up clumps with a fine needle tool. The Impress does its best work with the handle still tucked under the tamper. Pull it out to stir and you’re adding a round trip with loose grounds close to the rim.</p>
          <p>Would I add that step straight away? ${cite(8, 'Lifestyle Lab’s reviewer')} expected to see water cutting obvious fast paths through the coffee and didn’t see them in that test. I’d try the lever alone first. If you already enjoy preparing each basket by hand, ${cite(9, 'Coffeeness compares the two Express grinders')} and ${cite(15, 'Craft Coffee Spot shows the Pro alternative')}.</p>`],
        design: ['Counter fit', 'Leave room for your left hand', `
          <p>The neat trick here is that the machine supplies the surface you tamp against. You can lose the mat on the edge of the counter. In return, leave your hand enough room to follow the full lever stroke beside the left panel. I’d check that movement before putting this in a corner.</p>
          <p>The ${cite(1, '2 L reservoir')} comes out at the back. If you keep the machine under a cabinet, check how you’ll reach it and lift the hopper lid. Look in the tray occasionally too. Raub found that loose dry grounds can collect inside it.</p>`],
        value: ['The $100 question', 'Which part of a latte would you pay to skip?', `
          <p>On December 15, 2026, Breville US showed the ${cite(10, 'Barista Express')} at $549.95 and the ${cite(1, 'Express Impress')} at $649.95. For $100 I’d happily give a second coffee maker in the house a clear signal that the basket is ready.</p>
          <p>If both of you can tamp but only one can steam, I’d spend the extra $150 over the Impress on the ${cite(18, '$799.95 Barista Touch')}. The ${cite(13, '$999.95 Touch Impress')} keeps the lever as well. That’s a $350 jump to make both jobs easier.</p>`],
        compare: ['Breville choices', 'Four ways to split the work', comparisonTablesHtml('Express Impress BES876', models, 'Breville US displayed prices on December 15, 2026. Check your counter with the portafilter in hand and the hopper lid open.')],
        owners: ['Owners', 'When the same settings give different drinks', `
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Three owners had different ideas of a good result</h3><ul>
          <li>Huge_Shock_4564 was happy making everything from espresso to lattes and had little interest in chasing the last gram.</li>
          <li>Prior-Pace-89 was making two long blacks. The first pour often ran past 35 g early, while the second met the target.</li>
          <li>Kohlj1 copied grinder settings from a video and still got little more than drips.</li></ul></aside>
          <p>The ${cite(11, 'all-rounder')}, the ${cite(12, 'two long blacks')} and the ${cite(14, 'stalled shot')} each suggest a different stopping point. I’d keep the preset if breakfast tastes good, check the weight if the second drink tastes better and go coarser if water can barely get through. A grinder number from someone else’s kitchen is a poor reason to keep pouring bad coffee.</p>`],
        ownership: ['Care', 'Check the underside of the tamper', `
          <p>The part pressing on the next basket can carry a little of the last one. Use the ${cite(16, 'cleaning brush as Breville shows')} on the tamp face, cradle and chute. Wipe and purge the wand after steaming. A cleaning cycle removes coffee residue at the group. Descaling deals with mineral deposits in the water path.</p>
          <p>For a used machine, ask to see the lever return fully and the lights respond when the dose is low. Look for the Razor tool and both kinds of basket. The ${cite(3, 'BES876 support page')}, ${cite(5, 'parts lookup')} and ${cite(4, 'US warranty terms')} are worth checking while you still have the seller’s details.</p>`],
        related: ['Next reviews', 'Would you keep the tamp lever?', recommendationCardsHtml([
          card(base, 'Barista Express', 'Hand tamp', 'Use the price difference for a scale and the tools you like to work with.'),
          card(pro, 'Barista Pro', 'Faster heat', 'Keep manual milk and cut the wait to start steaming.'),
          card(touch, 'Barista Touch', 'Automatic milk', 'Tamp by hand and save the milk settings for a favorite drink.'),
          card(impress, 'Barista Touch Impress', 'Keep the lever', 'Add guided setup and automatic steaming to the assisted tamp.'),
        ])],
        faq: ['Fine adjustments', 'Barista Express Impress questions', faqHtml(questions([
          ['How much coffee fits the double basket?', 'Breville gives 16–19 g as a guide. The single takes about 8–11 g. Roast and grind change the weight at the ideal height.'],
          ['Can I use preground coffee?', 'Choose a dual-wall basket and fill it by hand. The extra restriction helps when the grind is beyond your control.'],
          ['Can I take over the dose?', 'Yes. Select manual dosing and use the dial to set the grinder run time.'],
          ['How do I save a different double?', 'Hold both cup buttons for three seconds. Press the two-cup button to start the pour and again at the volume you want to save.'],
          ['Can I change the brew temperature?', 'Yes. You have two steps of 2°F in either direction from the default.'],
          ['How do I clear old grounds after changing beans?', 'Hold Dose to run a short purge into the basket. Discard those grounds and reinsert the handle for a fresh dose.'],
        ]))],
      }),
      sources,
      finalTitle: 'Who else makes coffee in your kitchen?',
      finalVerdict: ['If the second person usually hands you the tamper, the Express Impress is $100 well spent at the prices I checked. They can fill the basket, pull the lever and fix a low dose without calling you over.', 'If you already agree on how to prepare the coffee but disagree about why Tuesday’s espresso tasted so much better, put a scale under the cup before buying anything bigger. You might find the answer there.'],
    },
    video: { ...review.video, note: 'Craft Coffee Spot’s 2023 comparison shows the basket under the Impress lever and how the routine changes on the Barista Pro.' },
  };
}

function originalOracle(review: Review): Review {
  const disclosure = 'Coffeedant hasn’t tested an Oracle BES980XL. I matched the model to Breville’s US manuals, checked the current listings and followed Lifestyle Lab’s account of using the original machine. Its written review and video count as one test.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, the Oracle BES980', us('bes980'), 'Marked discontinued on December 15, 2026. The page still lists the two boilers, 58 mm basket, automatic preparation and milk controls.'],
    ['Breville, North American Oracle instructions', 'https://assets.breville.com/BES980/BES980_USCM_IB_AA26_LR.pdf', 'AA26 edition. Pages 16–24 cover startup, shot duration, milk, Americano settings and the clock. See also Advanced Features and the cleaning directions.'],
    ['Breville’s earlier US Oracle handbook', 'https://www.breville.com/content/dam/breville/us/en/assets/miscellaneous/instruction-manual/espresso/BES980-instruction-manual.pdf', 'The BES980XL designation, original controls and grinder range. Use the book for your own production version.'],
    ['Lifestyle Lab tests the original Oracle', 'https://lifestylelab.ca/breville-oracle-review/', 'One purchased machine, just over a week of coffee, an observed tamping result and the time to steam one pitcher to 65°C.'],
    ['Lifestyle Lab, original Oracle video', 'https://www.youtube.com/watch?v=lIckD5PEa0A', 'July 3, 2020. A view of the moving tamper, three displays and automatic wand in the same review.'],
    ['Breville US support for BES980', 'https://www.breville.com/en-us/producthub/bes980', 'Model-specific help and instructions. Ask about service with the serial number in hand.'],
    ['Breville US, Oracle Jet BES985', us('bes985'), 'Quick heating, queued drinks and the brushed steel price on December 15, 2026.'],
    ['solidice on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1ph4tru/how_long_do_the_oracle_bes980_last_on_average/', 'An Australian owner’s two reported failures in four years. The cause is unknown.'],
    ['garywiz on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1pxbx8q/brand_new_replacing_same_model_we_had_for_11_years/', 'A repeat buyer’s account after more than 8,000 drinks on the original Oracle.'],
    ['Breville US, Oracle Dual Boiler BES995', us('bes995'), 'Current automated dual-boiler model with digital grind adjustment. US price checked December 15, 2026.'],
    ['Breville US, Dual Boiler BES920', us('bes920'), 'The manual alternative for simultaneous brewing and steaming. US price checked December 15, 2026.'],
    ['Breville US, Dynamic Duo BEP920', us('bep920'), 'The BES920 with a separate Smart Grinder Pro. US package price checked December 15, 2026.'],
    ['Breville US warranty', 'https://www.breville.com/en-us/support/warranty', 'Current terms for eligible US purchases. Verify the particular seller, condition and purchase documentation.'],
    ['Breville US, Oracle Touch BES990', us('bes990'), 'Different screen-based model, also marked discontinued on December 15, 2026.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Oracle BES980XL', priceClass: 'Check remaining stock', quickDecision: 'Look for a discount and written support terms.', dimensions: 'Measure to the top of the hopper', heating: 'Separate brew and steam boilers', coffeeSetup: '58 mm automatic tamp and a side dial', milkWorkflow: 'Automatic during extraction', bestFor: 'Two familiar milk drinks on a schedule' },
    { name: 'Oracle Jet BES985', href: path(jet), priceClass: '$1,999.95', quickDecision: 'Choose the Jet if you make one drink at odd hours.', dimensions: 'Allow room to roll forward to fill', heating: 'ThermoJet and heated group', coffeeSetup: '58 mm automatic tamp and screen guidance', milkWorkflow: 'Queue milk before or after espresso', bestFor: 'An unscheduled afternoon latte' },
    { name: 'Dynamic Duo BEP920', href: path(duo), priceClass: '$1,499.95 with grinder', quickDecision: 'Keep both boilers and learn to tamp and steam.', dimensions: 'Space for two appliances', heating: 'Dual Boiler BES920', coffeeSetup: 'Separate grinder, 58 mm hand tamp', milkWorkflow: 'Manual during extraction', bestFor: 'An upgradeable grinder' },
    { name: 'Oracle Dual Boiler BES995', href: path(oracle), priceClass: '$2,999.95', quickDecision: 'Buy current dual-boiler automation and a grinder the screen can adjust.', dimensions: 'Check overhead space for hopper access', heating: 'Separate brew and steam boilers', coffeeSetup: 'Automatic 58 mm tamp and electronic grinder', milkWorkflow: 'Automatic during extraction', bestFor: 'A household that wants help dialing in' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Oracle BES980XL Review – Is the Discontinued Oracle Still Worth Buying?',
    description: 'The original Breville Oracle can steam milk while the espresso pours. I’d still buy a BES980XL for two morning lattes if the seller clears three checks.',
    verdictLabel: 'A conditional buy for two morning lattes',
    verdict: 'I’d still consider the original Breville Oracle for a couple who make lattes at the same time every morning. You can have the boilers hot before you walk in, then steam the milk while each shot pours. Breville US has discontinued the BES980. I’d want a meaningful discount against the Oracle Jet, a return window and a clear answer on service before buying remaining stock.',
    assessment: 'The Jet is easier to recommend for a single drink on a whim. The older Oracle earns its space when you can use both boilers at once and prefer a dial for milk texture.',
    author: { ...review.author, note: 'I checked the XL name against the older US book, then compared the original machine’s controls with the Jet and the newer Oracle Dual Boiler.' },
    price: price(review, 'US Oracle BES980XL', 'Discontinued by Breville US. Check condition and remaining stock.'),
    links: [{ label: 'See the original Oracle at Breville', href: sources[0].href, primary: true, note: 'US model status and specifications' }, { label: 'Ask about BES980 support', href: sources[5].href, note: 'Have the serial number ready' }],
    facts: facts([
      ['US identifier', 'BES980 family, including BES980XL'],
      ['Manufacturer status', 'Discontinued in the US as of December 15, 2026'],
      ['Brewing', 'PID temperature control and separate steam boiler'],
      ['Portafilter', '58 mm with automatic grinding, dosing and tamping'],
      ['Grind adjustment', '45 positions on a manual dial'],
      ['Milk', 'Automatic temperature and texture, manual override'],
      ['Controls', 'Three displays, physical buttons, dials and steam lever'],
      ['Timer', 'Clock with programmable Auto Start'],
    ]),
    quickAnswers: questions([
      ['Why is the Oracle still for sale?', 'Breville US lists the model as discontinued. Individual sellers can still have stock. Confirm who backs that specific unit.'],
      ['Is BES980XL the Oracle Touch?', 'No. The original has buttons and three small displays. The Oracle Touch carries the BES990 model number.'],
      ['Can I steam milk during a shot?', 'Yes. The milk and coffee each have a boiler, so either can run while the other is working.'],
      ['Do I have to tamp?', 'The grinder fills and tamps the basket. You move the handle across to the brew group and start the pour.'],
      ['Does it adjust the grind for me?', 'You turn the grind dial. It stays at the setting you chose until you change it.'],
      ['Can it be hot before breakfast?', 'Yes. Set the clock and Auto Start. Leave enough water in the tank for the morning.'],
    ]),
    bestFor: ['A pair of morning lattes on a schedule', 'Someone who likes physical milk controls', 'A buyer who can verify the seller and service options'],
    avoidIf: ['You brew once a day at unpredictable times', 'The seller can’t establish the model or condition', 'You expect the machine to change its own grind size'],
    pros: ['Steam and espresso can finish close together', 'The grinder distributes and presses the coffee for you', 'The long-coffee dial works without a recipe screen'],
    cons: ['Remaining stock needs a seller and service check', 'Both boilers need time to come up to temperature', 'A timed preset can produce a different drink as beans age'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['The Oracle automates basket preparation while leaving you the grind and the end of the pour.', 'Check what the timed buttons deliver with each new bag.', [1, 2, 4],
        ['Basket', 'Breville rates the large basket for 22 g.', 'Try the single for a smaller cup before changing the tamp settings.'],
        ['Double', 'The factory program runs for 30 seconds.', 'Weigh the first drink after opening new beans.']],
      milk: ['The separate steam boiler makes the automatic wand especially useful.', 'Time the start of the milk to have both ready for pouring.', [1, 2, 4],
        ['Temperature', 'Lifestyle Lab reached 65°C in about 50 seconds with one pitcher.', 'If your jug takes longer than a double, start it first.'],
        ['Texture', 'The dial runs from LATTE toward CAPP.', 'Change foam without changing the coffee recipe.']],
      workflow: ['A scheduled start takes much of the waiting out of a predictable morning.', 'If you brew whenever the mood strikes, favor quicker heating.', [2, 7],
        ['Morning', 'Auto Start depends on the clock.', 'Reset it after unplugging the machine.'],
        ['Next cup', 'The same handle moves between grinder and group.', 'Allow time to empty and dry the basket.']],
      build: ['A surviving support page is only the start of a service check.', 'Ask about your serial number before ordering.', [1, 6, 8, 9],
        ['Model', 'The original US book uses the XL suffix.', 'Match the label and the control panel.'],
        ['History', 'Two owners report very different service lives.', 'Look for maintenance receipts and a working demonstration.']],
      features: ['The simple controls hide some unusually specific adjustments.', 'Leave the deeper settings alone until the basic recipe works.', [2, 3, 5],
        ['Brew', 'The advanced menu offers volume or duration.', 'Check which one a previous owner chose.'],
        ['Tamper', 'Force and finishing time can be set separately.', 'Record the starting values before experimenting.']],
      value: ['The Jet sets a useful ceiling for buyers who can live with sequential drinks.', 'Require a reason to accept a discontinued model at a similar price.', [1, 7, 10, 12, 13],
        ['Automatic', 'The Jet was $1,999.95 at Breville US on December 15, 2026.', 'Compare delivered prices and warranty eligibility.'],
        ['Manual', 'The two-piece Dynamic Duo cost $1,499.95 at the same check.', 'It still lets you steam while brewing.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The timing example combines a factory brew setting and one reviewer’s pitcher time to illustrate how the boilers overlap. It isn’t a head-to-head speed test. Two owners supplied service histories, with no way to estimate a population failure rate or the repair cost of a particular US unit.</p>',
      sections: sections({
        orientation: ['The original Oracle', 'The clue is the little screen over the milk jug', `
          <p>Look at the steam wand end of the control panel. On the original Oracle, milk has its own display, dial and lever. Set your temperature, turn toward LATTE for less foam or CAPP for more, then start the milk whenever you like. The espresso can be halfway through its pour.</p>
          <p>That last detail still gives the BES980 an advantage over the <a href="${internalHref(path(jet))}">Oracle Jet</a>. The Jet can take an order for both jobs. The original can do both at once. If there’s already a second cup on the counter, I’d be reluctant to give that up.</p>
          <p>There’s a catch for US buyers. ${cite(1, 'Breville now marks the original Oracle discontinued')}. The ${cite(3, 'earlier US manual')} confirms the BES980XL name you’ll see on some listings. The ${cite(14, 'Oracle Touch BES990')} is a different machine and the newer <a href="${internalHref(path(oracle))}">Oracle Dual Boiler BES995</a> is different again. Get the model number before comparing prices.</p>`],
        setup: ['Morning setup', 'Set the clock before you fill the hopper', `
          <p>I’d make the clock my first stop once the initial fill and flush are out of the way. The ${cite(2, 'US instructions')} allow about ten minutes for that first startup. A new machine filling its boilers is a poor guide to how long you’ll wait on an ordinary morning.</p>
          <p>Choose Auto Start and set a time before breakfast. If the machine beeps three times when you try, check that you’ve set the clock. Leave the clean handle in the group so it can warm through with the machine. Dry the basket before grinding.</p>
          <p>Start the grinder at 30 on its 45-position dial. Seat the handle in the grinder, turn right and guide it back to center. Once the machine finishes grinding, distributing and pressing, move the handle across and lock it into the brew group.</p>`],
        espresso: ['On the dial', 'The double button gives you 30 seconds', `
          <p>Suppose yesterday’s double filled half the cup and today’s tastes weak and fills two thirds. On a factory-set Oracle that’s entirely possible. The button gives you 30 seconds, including the low-pressure start. A faster pour fits more water into that time.</p>
          <p>Check the weight in the cup. If the shot ran quickly and tastes watery, move the dial one step toward 1, the finest end. Keep the same basket and check the next shot. For manual control, hold either cup button to soak the coffee, release for full pressure and press again when the cup is where you want it.</p>
          <p>I’d leave the automatic tamper alone while doing this. ${cite(4, 'Lifestyle Lab')} saw just one obvious instance of water cutting an uneven path through the coffee in a little over a week, using force 5 and a four-second finish. That’s encouraging evidence from one machine. The ${cite(5, 'video')} shows how the rotating tamper works.</p>`],
        milk: ['Two boilers', 'Give the milk a head start', `
          <p>${cite(4, 'Lifestyle Lab’s pitcher')} took about 50 seconds to reach 65°C, or 149°F. If your jug takes that long and you use the 30-second button, start the milk about 20 seconds before the shot. The two can finish together. Start them one after the other and that same pair of tasks takes 80 seconds.</p>
          <p>Those numbers illustrate the advantage of overlap. Your milk volume and starting temperature set the actual gap. Watch your first jug, then work back from there.</p>
          <p>Briefly purge the wand, put cold milk in the jug and lower the wand fully. Rest the jug on the tray with milk covering the seal on the wand. Press the lever down and release. Once the milk reaches your setting, lift the wand to take the jug out. Wipe it before lowering it for the automatic purge.</p>`],
        workflow: ['The second drink', 'A flat white for one, an Americano for the other', `
          <p>Make the milk drink first while you’re ready to pour it. Empty and dry the basket. The next dose takes a twist of the handle at the grinder. For the Americano, set a mug wide enough to catch both the coffee spouts and the separate hot-water outlet. Turn the dial to the size you want and press it.</p>
          <p>That pair of orders is easy to manage with a few buttons. If you only make Americanos, though, the steam boiler sits hot through breakfast with nothing to do. The ${cite(7, 'Jet’s quicker start')} makes more sense for that routine.</p>`],
        build: ['A used Oracle', 'Ask the seller to make a latte from cold', `
          <p>A picture of the three lit displays tells you very little about the expensive parts. Ask to see a cold startup, a full grind and tamp, then a shot with the wand running alongside it. Watch for the milk to stop at the selected temperature and the wand to purge after the jug comes away.</p>
          <p>Before committing to a corner of the kitchen, check the height with the bean hopper fitted and the lid off. Leave room to turn the grind dial and swing the handle in and out. For a tight fit I’d ask for a tape measure in the demonstration.</p>`],
        features: ['Advanced controls', 'Three settings to check on a secondhand machine', `
          <p>Open the ${cite(2, 'advanced settings')} and look for <strong>VoL</strong>. A previous owner may have chosen volume instead of time. That would explain a double button that keeps running past 30 seconds. The buttons can also have custom durations.</p>
          <p>Next, look at the tamp settings. Force runs from 1 to 9 and the polishing step takes 2 to 10 seconds. Write both down. If the basket looks level, I’d spend the first bag on grind size and taste and leave those numbers where they are.</p>`],
        value: ['Remaining stock', 'How good does the deal need to be?', `
          <p>On December 15, 2026, ${cite(7, 'Breville US listed the steel Oracle Jet')} at $1,999.95. That’s my upper reference for one automatic latte at a time. Close to that price I’d buy the Jet. For the original to win, I’d want enough savings to make an unexpected service bill tolerable, time to return a problem unit and confirmation of who can work on it.</p>
          <p>If steaming during the shot is essential, the ${cite(10, 'current Oracle Dual Boiler')} was $2,999.95. At the other end, the ${cite(12, 'Dynamic Duo')} was $1,499.95 with a separate grinder. You can have both boilers for considerably less if you’ll tamp and steam by hand. Check that package before buying the ${cite(11, '$1,599.95 Dual Boiler alone')}.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">How long did two original Oracles last?</h3><ul>
          <li>garywiz counted more than 8,000 cups in eleven years and chose another original Oracle for the familiar controls.</li>
          <li>In Australia, solidice described two failures in four years, both following descaling.</li></ul></aside>
          <p>The ${cite(9, 'repeat purchase')} tells me the controls can be worth keeping. The ${cite(8, 'repair history')} tells me to ask for receipts. The sequence in that second account can’t establish what caused either fault.</p>`],
        comparisons: ['Current alternatives', 'Which matters more, automatic milk or two boilers?', comparisonTablesHtml('Oracle BES980XL', models, 'Breville US on December 15, 2026. The original is discontinued. Ask the seller for the full delivered price, condition and return terms.')],
        ownership: ['Long-term care', 'What did the last Clean Me prompt mean?', `
          <p>Breville says the prompt comes up after roughly 200 shots. It calls for the group cleaning cycle to remove coffee residue. The boilers have a separate descaling procedure. Follow the book for your version and check the water hardness setting when you bring it home.</p>
          <p>Before ordering, give ${cite(6, 'Breville US support')} the serial number and ask what service is available in your area. Check the invoice and seller against the ${cite(13, 'US warranty terms')}. A sealed carton alone can’t answer those questions.</p>`],
        recommendations: ['Other reviews', 'What would you miss about the original?', recommendationCardsHtml([
          card(jet, 'Oracle Jet', 'Fast startup', 'Keep automatic tamping and queue the milk for a solo drink.'),
          card(oracle, 'Oracle Dual Boiler', 'Simultaneous steaming', 'See what the current model can do with grind adjustment.'),
          card(duo, 'Dynamic Duo', 'Grinder included', 'Trade the automatic wand for a separate grinder and manual steam.'),
          card(boiler, 'Dual Boiler', 'Bring a grinder', 'Keep direct control of extraction and steam with equipment you own.'),
        ])],
        faq: ['Original controls', 'Oracle BES980 and BES980XL questions', faqHtml(questions([
          ['How long does the single button run?', 'The factory single runs 25 seconds, including preinfusion. You can reprogram it.'],
          ['How big is the large basket?', 'Breville describes a 22 g double in a 58 mm handle. Weigh the dose with your beans before using it in a recipe.'],
          ['Can I texture milk by hand?', 'Yes. Lift the steam lever for manual control. You hold the jug and decide when to stop steaming.'],
          ['What milk temperature should I try?', 'The US manual suggests 131–150°F. Try the middle of that range and change it to suit your drink.'],
          ['How large are the Americanos?', 'The small, medium and large presets aim for roughly 6, 8 and 12 fl oz. Leave some headroom for the crema.'],
          ['Can I save an Americano for a travel cup?', 'Yes. The Americano adjustment menu lets you set custom coffee and water amounts. Check that the cup fits under both outlets first.'],
        ]))],
      }),
      sources,
      finalTitle: 'Would you run the wand while the shot pours?',
      finalVerdict: ['If you would, and you know what time breakfast starts, the first Oracle still has a good case. I’d buy a discounted BES980XL with a return window and a clear service option after checking that both boilers work together.', 'For a single spontaneous latte I’d take the Jet. If the seller can’t tell you who will handle a fault, I’d leave that particular Oracle where it is.'],
    },
    video: { ...review.video, note: 'Lifestyle Lab’s 2020 walkthrough shows the physical controls and automatic preparation on the original Oracle. The current US model status comes from Breville.' },
  };
}

function oracleJet(review: Review): Review {
  const disclosure = 'I checked the Oracle Jet against Breville’s US G26 instructions and read Matthew Korfhage’s extended test, Arne Preuss’s review and Sasha Muller’s experience with the UK Sage version. Coffeedant hasn’t tested the BES985.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['Breville US, Oracle Jet BES985', us('bes985'), 'ThermoJet heating, automatic tamp, milk settings, Barista Guidance and the steel model’s US price on December 15, 2026.'],
    ['Breville, Oracle Jet US instructions', 'https://assets-dam.foodthinkers.com/ZKCA55LU/as/g4jp7mtqj6nnp8ss26f8j4c7/BES985_USCM_IB_G26_LR', 'G26 edition. Page 10 covers both Auto Queue orders and the purge shortcuts. Pages 12–20 cover the optional connected scale.'],
    ['Breville US, Precision Scale Duo', us('bea900v1blkna1a'), 'Optional Bluetooth scale. Price checked December 15, 2026.'],
    ['Matthew Korfhage at WIRED', 'https://www.wired.com/review/breville-oracle-jet/', 'May 24, 2025. First drink versus later shots, changing coffee, manual milk and a cold espresso over ice.'],
    ['Lifestyle Lab, Oracle Jet video', 'https://www.youtube.com/watch?v=9Ej-d_w19b8', 'September 13, 2024. The physical handoff from grinder to group and an early version of the drink screen.'],
    ['Breville US, BES985 support', 'https://www.breville.com/en-us/producthub/bes985', 'Current instructions and model help for software, cleaning and setup.'],
    ['Breville US, original Oracle BES980', us('bes980'), 'Separate steam boiler and simultaneous operation. Marked discontinued in the US on December 15, 2026.'],
    ['czachry on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1hcuq1n/are_you_still_happy_with_your_breville_oracle_jet/', 'One owner’s quick starts, automatic milk and different results on consecutive shots.'],
    ['Oracle Jet owners on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1t4bxeo/two_month_review_with_the_oracle_jet/', 'A milk-first routine and a tip from shazzagraz for catching drips.'],
    ['BlairBunting on r/BrevilleCoffee', 'https://www.reddit.com/r/BrevilleCoffee/comments/1fmf9zi/oracle_jet_inconsistencies_help_needed/', 'A difficult first few weeks with a new grinder and changing shot times.'],
    ['Arne Preuss at Coffeeness', 'https://www.coffeeness.de/en/breville-oracle-jet-review/', 'April 23, 2025. Automatic milk and the sensor in the wand.'],
    ['Sasha Muller at The Guardian', 'https://www.theguardian.com/thefilter/2026/jan/28/sage-oracle-jet-espresso-machine-review', 'January 28, 2026. UK Sage version. Grinder feedback, milk and moving the machine under cabinets.'],
    ['Breville US, Oracle Dual Boiler BES995', us('bes995'), 'Automatic grind adjustment and independent steam. US price checked December 15, 2026.'],
    ['Breville US, Barista Touch Impress BES881', us('bes881'), 'Assisted tamping and automatic milk. US price checked December 15, 2026.'],
    ['Breville US, Barista Touch BES880', us('bes880'), 'Hand tamp and automatic milk. US price checked December 15, 2026.'],
    ['Barista Touch Impress US instructions, J26, page 18', 'https://assets.breville.com/BES881/BES881_USCM_IB_J26_LR.pdf#page=18', 'Breville shows both orders for a queued milk drink on this revision.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Oracle Jet BES985', priceClass: '$1,999.95', quickDecision: 'Prepare one latte, queue the next step and keep your hands free.', dimensions: 'Roll forward for hopper access', heating: 'ThermoJet with a heated group', coffeeSetup: '58 mm automatic tamp and a manual grind dial', milkWorkflow: 'Automatic before or after brewing', bestFor: 'A solo latte on a short break' },
    { name: 'Barista Touch Impress BES881', href: path(impress), priceClass: '$999.95', quickDecision: 'Keep the automatic milk and pull a lever to tamp.', dimensions: 'Leave room at the left side', heating: 'ThermoJet', coffeeSetup: '54 mm assisted tamp', milkWorkflow: 'Automatic with milk choices', bestFor: 'A bigger role in preparing the coffee' },
    { name: 'Oracle BES980XL', href: path(old), priceClass: 'Discontinued in the US', quickDecision: 'Consider remaining stock if you want physical controls and overlapping tasks.', dimensions: 'Check overhead space for the hopper', heating: 'Two boilers', coffeeSetup: '58 mm automatic tamp and grind dial', milkWorkflow: 'Steam during the pour', bestFor: 'Two lattes on a schedule' },
    { name: 'Oracle Dual Boiler BES995', href: path(oracle), priceClass: '$2,999.95', quickDecision: 'Run both jobs together and let the grinder move to the next setting.', dimensions: 'Allow space above the hopper', heating: 'Two boilers', coffeeSetup: '58 mm automatic tamp and electronic adjustment', milkWorkflow: 'Steam during the pour', bestFor: 'Several milk drinks in a row' },
  ];
  return {
    ...review, updated: '2026-12-15',
    title: 'Breville Oracle Jet BES985 Review – Queue the Milk While the Espresso Pours',
    description: 'The Oracle Jet can start the espresso as soon as the milk is ready, or do the reverse. See how Auto Queue works and when I’d save $1,000 with the Touch Impress.',
    verdictLabel: 'A quick start for one latte',
    verdict: 'I’d buy the Breville Oracle Jet for one latte on a busy morning. Twist the handle into the grinder, move it to the brew group and put the cold milk under the wand. You can tell the Jet to start steaming as soon as the espresso finishes. You’re free to butter the toast. If someone else is waiting for a second latte, both drinks still have to go through those steps in turn.',
    assessment: 'Auto Queue also works in reverse on selected recipes. That flexibility and the automatic tamp are the real reasons I’d spend more than the Barista Touch Impress costs.',
    author: { ...review.author, note: 'I looked for the moment you can turn away from the machine and the moment it needs you back. The answers change with the order of the drink and whether you use the connected scale.' },
    price: price(review, 'US Oracle Jet in brushed stainless steel', 'Check BES985 pricing and any separately sold scale'),
    links: [{ label: 'Check the Oracle Jet at Breville', href: sources[0].href, primary: true, note: 'US BES985 in brushed stainless steel' }],
    facts: facts([
      ['Heating', 'ThermoJet with a heated group head'],
      ['Handle', '58 mm with automatic grind, dose and tamp'],
      ['Grinder', '45 positions, adjusted by hand'],
      ['Display', '5-inch color touchscreen with Barista Guidance'],
      ['Auto Queue', 'Milk or espresso first on selected drinks'],
      ['Auto MilQ', 'Dairy, oat, almond and soy with eight texture levels'],
      ['Connectivity', 'Wi-Fi updates and optional Bluetooth Precision Scale Duo'],
      ['Cold drinks', 'Lower-temperature espresso for serving over ice'],
    ]),
    quickAnswers: questions([
      ['Can the Jet brew and steam at the same time?', 'No. It can start the second task automatically once the first ends. A dual-boiler Oracle can run them together.'],
      ['Can I steam the milk first?', 'Yes. On a supported milk drink, prepare the coffee and milk, start the wand and queue the espresso.'],
      ['Does it move the handle for me?', 'You take the 58 mm portafilter from the grinder to the group, then knock out the spent coffee after brewing.'],
      ['Will the grinder adjust itself?', 'Barista Guidance can suggest a change. You turn the dial. The newer Oracle Dual Boiler can make the adjustment for you.'],
      ['Can the Jet stop at a target weight?', 'Yes, with a compatible software version and Breville’s optional Precision Scale Duo connected.'],
      ['Which Jet would you price first?', 'I’d use the brushed stainless BES985 as the reference and check the actual finish and accessories in the listing.'],
    ]),
    bestFor: ['A single latte at unpredictable hours', 'Anyone who likes espresso in a handle but wants to skip tamping', 'A home that switches between dairy and oat milk'],
    avoidIf: ['Several people order hot milk drinks together', 'You want the grinder to act on its own advice', 'You enjoy weighing a different dry dose for every shot'],
    pros: ['Milk can follow espresso or go first', 'Automatic tamping leaves a single handle transfer', 'A quick water rinse is two taps away'],
    cons: ['Milk waits for coffee or coffee waits for milk', 'The default double uses a generous amount of coffee', 'Automatic stopping by weight requires another purchase'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['Quick heating makes a single drink practical, but the first pour still deserves a check.', 'Compare the first two drinks before moving the grind dial.', [1, 2, 4],
        ['First cup', 'WIRED preferred later pours to the first on its machine.', 'Try a water rinse through the empty handle.'],
        ['Dose', 'The reviewer usually saw 20–22 g in the double basket.', 'Check the size of your usual drink against that dose.']],
      milk: ['Automatic temperature and texture make a queued drink practical.', 'Use a saved setting for breakfast and try manual steam for a finer pour.', [1, 2, 4, 11],
        ['Milk choice', 'The Jet has programs for dairy and three alternatives.', 'Select the actual milk before choosing the foam level.'],
        ['Temperature', 'The US page and manual give different minimums.', 'Check the screen if you need a setting below 113°F.']],
      workflow: ['The Jet handles the transition between brewing and steaming.', 'Your time is free in the middle of one drink.', [2, 5, 9],
        ['Start', 'The handle still has to move from grinder to group.', 'Set both vessels in place before queueing.'],
        ['Finish', 'Milk needs a swirl and the wand needs wiping.', 'Be ready to pour as soon as both parts are done.']],
      build: ['The water inlet and wheels help on a deep counter.', 'Plan a way to pull the machine out to reach the beans.', [4, 9, 12],
        ['Water', 'Front filling saves a reach to the rear reservoir.', 'Keep the top opening accessible.'],
        ['Milk', 'Removing the jug can leave drops in front of the machine.', 'Leave space to set down a clean cloth.']],
      features: ['The screen can suggest a new grind and the optional scale can end the shot.', 'Decide whether you need the extra accessory after tasting the presets.', [2, 3, 12, 13],
        ['Guidance', 'A UK tester saw some unusual pours pass without a warning.', 'Trust the taste when the screen stays quiet.'],
        ['Connected scale', 'It zeroes the cup and stops extraction at the chosen weight.', 'Use this if you regularly stop shots yourself.']],
      value: ['A large share of the premium buys automatic coffee preparation.', 'Try the lever on a Touch Impress before spending twice as much.', [1, 13, 14, 15],
        ['One drink', 'Breville US showed a $1,000 gap to the Touch Impress on December 15, 2026.', 'Keep the lever if that’s an easy job.'],
        ['Several drinks', 'The Oracle Dual Boiler was $1,000 above the Jet at that check.', 'Pay for simultaneous steam if the second cup is a daily event.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The US instructions establish which tasks can run in sequence. Early video and owner accounts may show older software. I used the UK review for handling and taste, checked prices in the US and kept both lower temperature limits visible because Breville’s own figures disagree.</p>',
      sections: sections({
        orientation: ['Auto Queue', 'How long can you leave a latte alone?', `
          <p>The useful stretch starts once you’ve locked in the coffee and put the jug under the wand. On a supported milk drink, start the espresso and queue the milk. When the pour ends, the Jet begins steaming. You can finish making breakfast beside it without standing there waiting to press another button.</p>
          <p>The ${cite(2, 'US manual')} also gives you the reverse order. Start the milk and queue the coffee. That puts a freshly poured shot in the cup just before you combine them. Give the milk a good swirl to mix the foam back in after the wait.</p>
          <p>I’d usually brew first. I like being able to pour the milk as soon as it’s ready, especially for a small flat white. The Jet makes that easy. If I wanted a second flat white right away too, I’d miss the separate steam boiler on the <a href="${internalHref(path(old))}">original Oracle</a>.</p>`],
        setup: ['First drink', 'Try a rinse before you touch the grind dial', `
          <p>${cite(4, 'Matthew Korfhage at WIRED')} spent a couple of months making everything from dark roasts to light ones on the Jet. Even with the fast startup, he preferred his second or third pour. His suggestion for a better first drink is cheap to try.</p>
          <p>Lock in the empty handle with a cup underneath. Double-tap the brew icon for a water purge. Empty the cup, dry the basket and take it over to the grinder. A twist starts the automatic preparation. Take the tamped coffee back to the group and make your usual drink.</p>
          <p>Try the same coffee the next morning without the rinse. If you can’t taste a difference, keep the shorter routine. I wouldn’t waste a full basket every morning to get to shot two.</p>`],
        espresso: ['Dialing in', 'The Jet gives advice. You turn the dial.', `
          <p>Think of Barista Guidance as a second opinion on the speed of the pour. If a double runs through too quickly and tastes thin, try a small move finer on the 45-position dial. If it struggles to drip and tastes dry, go a little coarser. Make another drink with the same basket before you decide.</p>
          <p>On the UK Sage version, ${cite(12, 'Sasha Muller')} saw unusually quick and slow pours that drew no warning. I’d keep a note of the setting that tasted best. That gives you somewhere to go back to when the next bag arrives.</p>
          <p>How much coffee are you using? Korfhage’s double usually came in around 20–22 g. At 21 g, a 12 oz bag gives you about sixteen doubles before any purging. If your current recipe starts with 15 g, that same bag makes about twenty-two. I’d count that difference before choosing a machine for an expensive single origin.</p>`],
        milk: ['Auto MilQ', 'Set the milk type before deciding how much foam you like', `
          <p>The ${cite(1, 'Jet’s milk options')} cover dairy, oat, almond and soy. Pick the right one first and then adjust the eight-step texture control. If two people prefer different milks, save a version of the same drink for each. ${cite(11, 'Arne Preuss at Coffeeness')} liked the automatic results from the wand with its built-in sensor. Korfhage got silkier milk by hand.</p>
          <p>One specification is worth checking in person. Breville US lists 104°F as the minimum, while the ${cite(2, 'G26 US guide')} starts at 113°F. Both end at 167°F. If you prefer a particularly cool milk drink, ask to see the lowest available temperature on the machine you’re buying.</p>`],
        workflow: ['A second order', 'Where a queue stops saving you time', `
          <p>While the first dose is brewing, that handle is occupied. While its milk is steaming, the next shot has to wait. You can get a second cup ready, but you still have a used basket to empty and a wand to wipe before you make the next order.</p>
          <p>For a single drink the Jet takes care of the only handoff that needs good timing. For a round of cappuccinos, I’d take the <a href="${internalHref(path(oracle))}">Oracle Dual Boiler</a>. Each time the shot starts you can also get going on that person’s milk.</p>`],
        build: ['Counter access', 'Can you get to the beans under a cabinet?', `
          <p>Water is easy. You can fill from the front or take the reservoir out at the back. Beans need a clear path from above. The Jet has a lever under the tray that lets you roll the machine forward, a feature ${cite(12, 'Muller found useful')} under kitchen cabinets.</p>
          <p>I’d leave enough bare counter in front to bring the hopper into reach. Look at the ${cite(5, 'Lifestyle Lab demonstration')} for the path of the handle between the two sockets and the room needed to lift the jug away from the wand.</p>`],
        features: ['Two extras', 'Cold espresso comes with the Jet. A weight target costs extra.', `
          <p>The cold espresso setting brews at a lower temperature. Put ice in the glass if you want a cold drink. ${cite(4, 'WIRED’s test')} took about a minute and produced coffee a little warmer than the room. I’d try it over ice with milk before buying the Jet specifically for cold brew.</p>
          <p>For hot espresso, the feature I find more tempting is stopping at a chosen weight. The ${cite(2, 'current US manual')} explains how to pair the optional ${cite(3, 'Precision Scale Duo')} by Bluetooth. Put the cup on the scale, select your target and start brewing. The Jet zeroes the scale and ends the pour at your chosen weight. The manual’s double espresso table uses 45 g as one starting point.</p>
          <p>That gives you a repeatable amount in the cup. It doesn’t weigh the dry grounds in the basket. I’d try an ordinary scale for a week first. If you’re forever reaching over to stop the pour, the connected version has something to offer.</p>`],
        value: ['US prices', 'Is skipping the tamp lever worth $1,000?', `
          <p>Breville US showed the ${cite(1, 'steel Jet')} at $1,999.95 on December 15, 2026. Add $99.95 for the connected scale and the pair comes to $2,099.90 before tax. I’d start with the machine alone.</p>
          <p>The bigger decision is between the Jet and the ${cite(14, '$999.95 Barista Touch Impress')}. Both steam automatically. The current ${cite(16, 'US Touch Impress manual')} also lets you queue espresso and milk in either order. With the Touch Impress you pull a lever and check the dose. The Jet fills and presses its larger basket for you. If you like using that lever, I’d pocket the $1,000.</p>
          <p>The ${cite(15, 'Barista Touch')} was $799.95 for anyone happy to tamp by hand. Above the Jet, the ${cite(13, '$2,999.95 Oracle Dual Boiler')} adds simultaneous steaming and electronic grind adjustment. Check the ${cite(7, 'original Oracle’s status')} before treating a remaining-stock offer as an equivalent deal.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">What still took work for Jet owners?</h3><ul>
          <li>czachry appreciated the quick startup and automatic milk but sometimes saw different results on consecutive shots.</li>
          <li>BlairBunting described one grinder adjustment followed by a shot that took 25 seconds longer.</li>
          <li>shazzagraz keeps a damp cloth just in front of the machine to catch milk as the pitcher comes away.</li></ul></aside>
          <p>The ${cite(8, 'back-to-back shots')} and ${cite(10, 'grinder adjustment')} are individual experiences. I’d repeat a surprising shot before acting on it. The ${cite(9, 'cloth tip')} is useful from day one.</p>`],
        comparisons: ['Buying options', 'How much of your morning would you like to automate?', comparisonTablesHtml('Oracle Jet BES985', models, 'Breville US prices on December 15, 2026, excluding the optional scale. Confirm software features and seller terms for older stock.')],
        ownership: ['Between drinks', 'Know which icon you’re tapping twice', `
          <p>Double-tap brew to rinse the group, grind to clear a little coffee from the grinder or steam to purge the wand. The grinder shortcut used about 5 g in Korfhage’s test. I’d save it for a change of beans if the normal first drink tastes good.</p>
          <p>Wipe the wand after every jug. The machine has separate programs for the group, steam wand and descaling. Follow the prompts for each. If your menus look different from an early review, check the software version and ${cite(6, 'current BES985 support')} before buying a connected accessory.</p>`],
        recommendations: ['Next reviews', 'Which job would you take back?', recommendationCardsHtml([
          card(impress, 'Barista Touch Impress', 'Pull the lever', 'Keep automatic milk and check the dose light after tamping.'),
          card(touch, 'Barista Touch', 'Tamp by hand', 'Save your milk preferences and do more of the coffee preparation yourself.'),
          card(old, 'Original Oracle', 'Use physical controls', 'Check seller and service options before buying a discontinued dual boiler.'),
          card(oracle, 'Oracle Dual Boiler', 'Make a round', 'Run the wand during extraction and let the grinder make the next adjustment.'),
        ])],
        faq: ['Versions and drinks', 'Oracle Jet BES985 questions', faqHtml(questions([
          ['Is Auto Queue available on every recipe?', 'Breville specifies selected milk drinks. Look for the queue option on the recipe you intend to use.'],
          ['Can I switch off Barista Guidance?', 'Yes. You can turn off the suggestions in the settings and choose the grind yourself.'],
          ['Can I use the Jet for tea?', 'The dedicated hot-water outlet supplies water without running it through a coffee basket. It can also warm a cup.'],
          ['Do I have to use the app to make coffee?', 'The drink controls are on the touchscreen. The app adds connected features such as tutorials and notifications.'],
          ['How fine are the connected scale adjustments?', 'The US G26 instructions give a 15–120 g espresso range in steps of 1 g.'],
          ['Will a normal scale work?', 'You can weigh a drink with any scale that fits under the cup. You’ll need to stop the pour yourself if you want it to end at that weight.'],
        ]))],
      }),
      sources,
      finalTitle: 'Is the next order usually yours?',
      finalVerdict: ['For one person making a latte between other jobs, the Jet is the Oracle I’d pick. You have to move the handle once. After that the machine can finish the coffee and milk while you get breakfast ready.', 'For two cappuccinos together every morning, I’d put the money toward simultaneous steam. For one latte and a willingness to pull a lever, I’d keep the savings and buy the Touch Impress.'],
    },
    video: { ...review.video, note: 'Lifestyle Lab shows the Jet at launch in 2024. Check Breville’s G26 instructions for the later connected-scale controls.' },
  };
}

export function applyBreville11(review: Review): Review {
  if (review.slug === path(ei)) return expressImpress(review);
  if (review.slug === path(old)) return originalOracle(review);
  if (review.slug === path(jet)) return oracleJet(review);
  return review;
}
