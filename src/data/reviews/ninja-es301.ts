import type { MachineReviewData, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

const model = 'ninja-luxe-cafe-mini-es301';
const path = (slug: string) => '/espresso-machine/' + slug + '/';
const plus = 'ninja-luxe-cafe-mini-plus';
const premier = 'ninja-luxe-cafe-premier-es601';
const pro = 'ninja-luxe-cafe-pro-es701';
const guide = 'https://manualsfile.com/product/k606532bf83d.html';
const miniUS = 'https://www.sharkninja.com/ninja-luxe-cafe-mini-espresso-machine/ES301.html?dwvar_ES301_color=000000';
const plusUS = 'https://www.sharkninja.com/ninja-luxe-cafe-mini-plus-autofroth-espresso-machine/ES351.html';
const prefix = 'ninja-luxe-cafe-mini-es301-us-20261112-source-';
const cite = (number: number, phrase: string) => '<a href="#' + prefix + number + '">' + phrase + '</a>';
const disclosure = 'Coffeedant did not bench-test the Mini. I checked the ES301 owner’s guide against Karen Freeman’s and Perry Brauner’s hands-on reviews, the US product listings and two early owner reports.';
const pairs = (rows: [string, string][]) => rows.map(([question, answer]) => ({ question, answer }));
const card = (slug: string, title: string, kicker: string, text: string) => ({
  href: path(slug), title, kicker, text, linkLabel: 'Read the ' + title + ' review',
});

type Finding = [string, string, string];
type Rating = [string, string, number[], ...Finding[]];

const comparisons: ComparisonInput[] = [
  { name: 'Ninja Mini ES301', priceClass: '$449.99', quickDecision: 'Keep the manual steam wand for the occasional latte.', dimensions: '12.17 in wide, 13.43 in high', heating: 'Espresso and drip, including Over Ice', coffeeSetup: '60 grind positions and a dose scale', milkWorkflow: 'Hold the jug and work the steam valve', bestFor: 'One mug of coffee followed by a double' },
  { name: 'Ninja Mini ES300', priceClass: 'Check the specific kit', quickDecision: 'Compare this stainless listing if hot drip covers your order.', dimensions: 'Check the ES300 carton', heating: 'Espresso, Classic and Rich listed', coffeeSetup: 'Built-in grinder and dose scale', milkWorkflow: 'Manual wand', bestFor: 'A hot coffee drinker with a better local offer' },
  { name: 'Ninja Mini Plus ES351', href: path(plus), priceClass: '$499.99', quickDecision: 'Let the machine make the foam without giving up more counter width.', dimensions: '12.17 in wide, 13.43 in high', heating: 'Espresso and drip, including Over Ice', coffeeSetup: 'Integrated grinder with dose scale', milkWorkflow: 'Three hands-free milk settings', bestFor: 'Daily lattes on a small counter' },
  { name: 'Ninja Premier ES601', href: path(premier), priceClass: '$499.99 displayed', quickDecision: 'Compare this one with the Plus when cold brew is a regular order.', dimensions: 'Larger case, confirm the fit with your seller', heating: 'Adds rapid cold brew', coffeeSetup: '25 grind positions and a dose scale', milkWorkflow: 'Hands-free froth including cold foam', bestFor: 'A summer menu built around cold coffee' },
];

const ratings: Record<ReviewDimensionId, Rating> = {
  espresso: ['The Mini weighs the dose. One reviewer saw the amount in the cup vary.', 'Compare a few doubles at the same strength after the grinder settles in.', [3, 4, 5, 11],
    ['Default double', 'Ninja pairs 18 g of grounds with about 1.5 fl oz in the cup.', 'Keep the strength setting fixed when comparing pours.'],
    ['Changing beans', 'The guide allows two or three brews for the recommendation to settle.', 'Open one bag at a time while you learn the machine.']],
  milk: ['The valve, pitcher angle and end of steaming are in your hands.', 'The Plus takes over if you prefer to leave the jug in place.', [1, 4, 5, 12],
    ['Texture', 'Brauner got smooth foam from chilled almond milk.', 'Start with a milk you know and change one thing per jug.'],
    ['Space', 'The hot wand sits close to the finished cup.', 'Allow room to lift the drink out from the front.']],
  workflow: ['The same portafilter serves an espresso and the next person’s mug of drip.', 'There is a basket to empty between those drinks.', [4, 5, 11],
    ['Morning mug', 'An 8 oz coffee in the Luxe basket needs only a level bed of grounds.', 'Leave the tamper where it is for this combination.'],
    ['Changing the order', 'Grinding commits the machine to the selected style and size.', 'Agree on the cup before pressing Grind.']],
  build: ['The case is compact enough to put the wand and handle in close quarters.', 'Check your grip on a display machine if you can.', [1, 4, 5],
    ['Portafilter', 'Both reviewers found the final turn unusually firm.', 'Try fitting the handle with the machine in reach of your dominant hand.'],
    ['Water tank', 'The rear reservoir holds 47 fl oz.', 'Leave access from above and behind the case.']],
  features: ['Two espresso choices and three drip styles cover a useful range of small drinks.', 'Count the ounces you actually pour into your travel mug.', [1, 3, 4, 11],
    ['Classic', 'Freeman could select 6, 8, 10 or 12 oz.', 'A full 16 oz travel mug needs two brews.'],
    ['Over Ice', 'The drink goes into a glass already filled with ice.', 'Look at the Premier if you want a cold brew program.']],
  value: ['At the US prices checked, $50 bought a choice of two upgrades.', 'Pick the drink you would most like the machine to handle for you.', [1, 9, 12],
    ['Mini Plus', 'The same listed width buys hands-free steamed milk and two thicknesses of foam.', 'Choose it if the wand would stay clean through lack of use.'],
    ['Premier', 'The stainless listing matched the Plus when checked.', 'Check the space and the delivered price before choosing the larger machine.']],
};

const copy: Record<string, [string, string, string]> = {
  orientation: ['One machine for two orders', 'The 8-ounce cup is the reason to look twice', `
    <p>In ${cite(5, 'Gear Diary’s month with the Mini')}, Perry Brauner expected the espresso to be the attraction. The 8-ounce cup of drip coffee became a daily habit. He liked the coffee over ice, too. At ${cite(4, 'TechRadar')}, Karen Freeman tried every brew style repeatedly and found the three drip options more consistent than either espresso size.</p>
    <p>That’s a useful surprise if one of you drinks a latte while the other still wants a plain mug of coffee. The drip drinker gets a choice of Classic, Rich or Over Ice without having to build an Americano from espresso and hot water. You can use the same bag of beans and clear a second appliance from the counter.</p>
    <p>There’s a catch for the person who usually wakes up first. Each cup uses the portafilter, the metal handle that holds the coffee basket. Whoever makes the first drink has to empty it before the next person can get started.</p>
    <h3>Ninja ES300 vs ES301</h3>
    <p>The ${cite(13, 'US Walmart listing for the stainless ES300')} names two hot drip choices, Classic and Rich. The ${cite(1, 'black US ES301')} adds a third choice, Over Ice. Both listings describe a manual steam wand and a grinder with a scale. If iced coffee is a daily order, the ES301 is the easier one to buy with confidence.</p>
    <p>Go by the model number on the carton. Ninja calls its US ES301 black, while the Amazon listing describes the same model as stainless. A color name alone won’t tell you which coffee settings you get.</p>
    <p>Ninja lists both the double and Luxe baskets in the ES301 box. I couldn’t verify the same contents or the full size range for the ES300. Ask for a photo of the carton and the drink panel before assuming that a different finish is the only change.</p>`],
  setup: ['First morning', 'Find the larger basket before grinding for drip', `
    <p>Look for <strong>ES301</strong> on the carton and the manual steam control on the right. One bullet on ${cite(1, 'SharkNinja’s US page')} mentions an automatic frother. The detailed ES301 description, instructions and both hands-on reviews agree that you steam by hand. The similar-looking automatic model is the <strong>ES351 Mini Plus</strong>.</p>
    <p>Set water hardness with the test strip and follow the first flush instructions. Keep the double basket in place for that flush and put a cup holding at least 14 ounces underneath. For your first real coffee, try an 8-ounce Classic with the larger Luxe basket.</p>
    <p>Fit the funnel and slide the handle into the grinding cradle. Choose the drink and size before pressing Grind. The display shows two numbers. Turn the side dial to bring the current grind in line with the recommendation. The scale takes care of the dose.</p>
    <p>For that 8-ounce cup in the Luxe basket, gently shake the handle to spread the grounds evenly. Move it to the brew head and lock it in. This is the simplest way to find out whether you like the coffee enough to retire the old brewer.</p>`],
  espresso: ['Espresso', 'Why an 18-gram dose can give you a shorter shot', `
    <p>The Mini weighs the coffee that goes <em>into</em> the portafilter. For a double, ${cite(11, 'Ninja’s guide')} lists 18 grams of grounds and an approximate output of 1.5 fluid ounces. The triple uses 26 grams and yields about 2.3 fluid ounces. Both figures are presets. Changing strength alters the amount of water in the drink.</p>
    <p>Freeman sometimes got a visibly short pour despite using the same beans and setting. It happened with doubles and triples. Brauner enjoyed the espresso when he followed the suggested grind. On a morning when he tried his own setting he got a thin shot. His good results tell us what a satisfying cup can look like. They leave Freeman’s variation unexplained.</p>
    <p>Try this during the return window. Give it two or three brews to adjust to fresh beans. Leave strength alone and make three doubles with the same basket and bag. Put an empty cup on a separate scale, zero it, then weigh each finished drink. Note any change in the suggested grind and how each cup tastes. That will tell you more about repeatability than the height of the crema.</p>
    <p>If one drink keeps coming up short, check the basket holes, the seated water tank and the strength setting. If the pattern persists, take the weights and a photo of the settings to support while you still have the option of a return.</p>`],
  milk: ['Steam wand', 'The latte is where you earn that $50 saving', `
    <p>The ES301 tells you where to set the grinder. With milk, you decide when to stop adding air and how long to let the milk spin in the pitcher. Freeman got little foam with the jug parked in place, then too much when she began moving it. Brauner’s dairy-free household got smooth foam from cold almond milk.</p>
    <p>Try the same milk and fill level for a few mornings. If you get a stiff cap when you wanted pouring milk, shorten the time the tip spends near the top. For thin foam, the owner’s guide suggests adding two or three seconds of air. The pitcher and the sound of the milk give you feedback the display can’t.</p>
    <p>If that sounds pleasant on Saturday and a nuisance on Monday, look closely at the ${cite(12, 'Mini Plus')}. It has settings for steamed milk, thin foam and thick foam. You still grind, tamp and move the handle yourself.</p>`],
  workflow: ['Drip coffee', 'Do you tamp the grounds for a regular cup?', `
    <p>It depends on the basket <em>and</em> the cup size. Freeman describes skipping the tamp for drip. The ${cite(11, 'tamping chart in the ES301 guide')} gives a more precise rule. For the larger doses you press down on the grounds to keep them inside the rim.</p>
    <ul>
      <li><strong>6 or 8 oz in the Luxe basket.</strong> Shake gently to level the grounds and brew.</li>
      <li><strong>10 or 12 oz in the Luxe basket.</strong> Use the assisted tamper.</li>
      <li><strong>6 or 8 oz in the double basket.</strong> If the machine offers that combination, tamp it too.</li>
    </ul>
    <p>For espresso, always tamp. The triple has one extra step. Press with the funnel on, lift the funnel off and press a second time. It’s worth keeping the larger basket handy if one person wants a triple and the other wants a mug of drip.</p>
    <p>Once the grinder has finished, the drink and size are set for that dose. A last-minute change from 8 to 12 ounces means starting again. Check the mug before the beans go through.</p>`],
  build: ['Counter fit', 'Try the last inch of the turn', `
    <p>SharkNinja gives the ES301 a width of 12.17 inches, a height of 13.43 inches and a front-to-back body measurement of 10.24 inches. That sounds ideal for a shallow counter. Allow for the portafilter handle before putting the machine on a narrow shelf. It projects forward and swings sideways as you lock it.</p>
    <p>Both reviewers found that final turn stiff. Freeman braced the machine to keep it from slipping, though it eased with use. Brauner noticed how close his hand came to the hot wand when lifting out a glass. If you can try a display unit, fit the handle and reach in for a mug with the machine cold. Pay attention to where your knuckles end up.</p>
    <p>Leave room to reach the water tank at the back and lift off the hopper for cleaning. The Mini weighs just under 19 pounds. It’s worth finding a spot where you can do both without sliding the whole machine forward.</p>`],
  features: ['Three ways to brew drip', 'Classic, Rich or Over Ice?', `
    <p>For a mug you plan to drink black, start with Classic. Freeman found it smoother and less bitter than Rich. She had a choice of 6, 8, 10 and 12 ounces. If you usually top up with milk, try Rich at the same size so you can judge whether the extra intensity survives the pour.</p>
    <p>Over Ice starts with a glass full of ice. Freeman liked how well the drink held up as the cubes melted, and Brauner came to much the same conclusion. That agreement matters because the two reviewers had different experiences with espresso. If you buy an iced coffee most afternoons, try that drink during the first week.</p>
    <p>For coffee extracted cold, compare the ${cite(9, 'Premier ES601')}. The Mini makes iced coffee by brewing onto ice. It has no separate cold brew program.</p>`],
  value: ['Price', 'What else does $50 buy?', `
    <p>On December 14, 2026 the black ES301 showed <strong>$449.99</strong> at SharkNinja US. The Mini Plus showed $499.99. So did the stainless Premier on its own page. Those are three manufacturer listings, with no guarantee that a marketplace offer or your final cart will match.</p>
    <p>For a buyer who mainly drinks drip and espresso, the Mini already includes the grinder, scale, spring-loaded tamper, funnel, milk jug and both baskets. The extra $50 buys little for those two drinks. For a family making lattes every morning, the Plus saves the job of texturing milk by hand without adding any width.</p>
    <p>If the Plus and Premier still cost the same when you shop, check how much room you have first. The Premier adds rapid cold brew and automatic cold foam. Its published dimensions vary between sources, so ask the seller for measurements of the assembled machine before committing a shelf to it.</p>`],
  comparisons: ['Which Mini?', 'The four models a US buyer is likely to meet',
    '<p>Check the model number beside the price, particularly on store pages that combine several finishes. The ES300 entry reflects one US retailer’s stainless version. Check the box for other bundles.</p>' +
    comparisonTablesHtml('Ninja Luxe Café Mini ES301', comparisons, 'US manufacturer prices shown on December 14, 2026. Tax, delivery, stock and final checkout can vary. The ES300 has no verified comparison price here.', { heating: 'Drink menu' })],
  ownership: ['Care and upkeep', 'Yes, you can reach the upper burr', `
    <p>Freeman couldn’t see an obvious way into the grinder. The ${cite(11, 'ES301 guide’s conical burr cleaning instructions')} fill in the missing detail. The upper burr comes out beneath the removable hopper. Follow the illustrated purge sequence and switch off and unplug the machine before removing parts. Use the supplied brush and keep the burrs dry.</p>
    <p>For daily use, Ninja recommends brushing the grinder at least weekly and more often with oily beans. It also recommends cleaning before changing beans. That matters if you planned to give the first drinker regular coffee and the second a different bag of decaf every morning.</p>
    <p>On a smaller scale, you’ll be rinsing the basket, drying it for the next dose and wiping the wand after milk. The steam system purges water into the tray. Watch the orange float, especially on a morning when everyone has ordered a cappuccino.</p>
    <p>The two early owner reports help set expectations. A ${cite(8, 'new home barista posting as _ChineseName')} liked having a suggested setting once the grinder had settled. ${cite(7, 'ANGELA at Best Buy')} found the initial grind adjustment took some learning. Best Buy marked that two-week report as incentivized. Neither tells us how the grinder will hold up after a few years.</p>`],
  recommendations: ['Other machines', 'Which part of the morning would you change?', recommendationCardsHtml([
    card(plus, 'Ninja Mini Plus ES351', 'Keep the counter space', 'Use the same width for a jug that can froth your milk hands-free.'),
    card(premier, 'Ninja Premier ES601', 'Brew cold', 'Add a dedicated cold brew program and cold foam to the summer routine.'),
    card(pro, 'Ninja Pro ES701', 'Keep the tamper on the machine', 'A built-in lever replaces the loose tamper and you get an independent hot water outlet.'),
    card('breville-barista-express-bes870xl', 'Breville Barista Express', 'Concentrate on espresso', 'Choose a conventional grinder and espresso setup if the drip brewer will stay on the counter.'),
  ])],
  faq: ['Practical questions', 'Ninja Luxe Café Mini ES301 questions', faqHtml(pairs([
    ['Can I make a single shot?', 'The smallest espresso selection on the US ES301 is a double. Check the supplied baskets before ordering an accessory for a different Mini.'],
    ['Why does the grinder start when I turn the dial?', 'With the handle in the grinding cradle, a large move between coarse and fine settings can start the motor briefly. Ninja describes this in the guide as a way to reduce jamming.'],
    ['Is a wet triple puck a problem?', 'The guide says some water can remain on a triple after brewing. Check how much espresso reaches the cup and how it tastes before changing the grind.'],
    ['Can I reduce splashing under a small cup?', 'Lift the adjustable cup tray so the rim sits closer to the portafilter. Make sure the cup is stable before brewing.'],
    ['Which pieces can go in the dishwasher?', 'The US guide lists the funnel, cleaning disc and drip tray components. Keep the grinder burrs dry and follow the hand-cleaning instructions for the other pieces.'],
    ['Does the ES301 have a US warranty?', 'SharkNinja lists a one-year limited warranty for the US model. Check the terms for the seller and condition you’re considering, especially if the box has already been opened.'],
  ]))],
};

const references: Finding[] = [
  ['SharkNinja US, black ES301', miniUS, 'Model number, price, dimensions, accessories, electrical rating and warranty checked December 14, 2026.'],
  ['SharkNinja US model comparison', miniUS, 'The model-specific Mini description specifies manual frothing despite an inconsistent feature bullet.'],
  ['Ninja Barista Assist on the ES301', miniUS, 'Manufacturer description of 60 grind positions and weight-based dosing.'],
  ['Karen Freeman tests the Ninja Mini at TechRadar', 'https://www.techradar.com/home/coffee-machines/ninja-luxe-cafe-mini-review', 'Repeated drinks across all five settings, occasional short shots, milk texture and the effort needed to lock the handle.'],
  ['Perry Brauner at Gear Diary', 'https://geardiary.com/2026/10/29/ninja-luxe-cafe-mini-review/', 'October 29, 2026. About a month with a manufacturer-supplied machine, including 8 oz drip, iced coffee and almond milk.'],
  ['Amanda Buy or Bye? demonstrates the Mini', 'https://www.youtube.com/watch?v=MlAhtvWD66U', 'August 3, 2026. A short demonstration with affiliate links for seeing the ES301 in use.'],
  ['Best Buy ES301 owner accounts', 'https://www.bestbuy.com/product/ninja-luxe-cafe-mini-espresso-machine-drip-coffee-maker-with-built-in-grinder-manual-steam-wand-black/JXJVXLXK68/sku/6681798/reviews?pageSize=20', 'ANGELA’s two-week verified purchase review carries an incentive disclosure.'],
  ['_ChineseName on learning the Mini', 'https://www.reddit.com/r/espresso/comments/1wdgy5z/brand_new_to_espresso/', 'A beginner describes working with grind suggestions after calibration. No independent scale check.'],
  ['SharkNinja US Premier ES601', 'https://www.sharkninja.com/ninja-luxe-cafe-premier-3-in-1-espresso-coffee-cold-brew/ES601.html', 'US stainless listing checked December 14, 2026 for rapid cold brew, hands-free milk and the displayed price.'],
  ['SharkNinja US Pro ES701', 'https://www.sharkninja.com/ninja-luxe-cafe-pro-4-in-1-espresso-coffee-cold-brew-hot-water/ES701.html', 'Built-in lever tamper, hot water and extra milk choices.'],
  ['Ninja ES301 owner’s guide, hosted by ManualsFile', guide, 'US guide ES301, revision 260313. Pages 7–10 cover basket choice, grind, dose and tamping. The maintenance section shows removal of the upper burr.'],
  ['SharkNinja US Mini Plus ES351', plusUS, 'Three automatic milk options, case width and price checked December 14, 2026.'],
  ['Walmart US stainless ES300', 'https://www.walmart.com/ip/17738271338', 'Retailer lists Classic and Rich for hot drip, a manual wand and an integrated grinder and scale. Kit and drink sizes remain unconfirmed.'],
  ['TechRadar on the full-size Ninja Premier', 'https://www.techradar.com/reviews/ninja-luxe-cafe', 'Secondary size reference for the ES601. Check the assembled case with the seller.'],
];

export function applyNinjaES301(review: MachineReviewData): MachineReviewData {
  if (review.slug !== path(model)) return review;
  return {
    ...review,
    title: 'Ninja Luxe Café Mini ES301 Review – Can It Replace Your Drip Brewer?',
    description: 'Two testers liked the Mini’s drip coffee. See when it can replace a regular brewer, how the ES300 and ES301 differ and what to check on a double shot.',
    updated: '2026-12-14',
    sku: 'ES301',
    verdictLabel: 'A good fit for one mug and one double',
    verdict: 'If your drip brewer makes one 8-ounce mug each morning, the Ninja Luxe Café Mini ES301 can take its place and pull a double espresso for the next person. If you carry a full pot to the breakfast table, keep the brewer. Every refill on the Mini starts with an empty basket and another turn of the handle.',
    assessment: 'Two reviewers agreed on the drip coffee. One saw the espresso finish short often enough that I’d check a few doubles before the return window closes.',
    author: { ...review.author, note: 'I went back to the basket instructions after reading that you could skip tamping for drip. The same coffee needs a different approach when you switch from an 8-ounce cup to a 12-ounce one.' },
    price: { ...review.price, label: 'US black ES301', msrp: 'Check price', numeric: '', typical: 'Compare the delivered total with the Mini Plus ES351', checked: 'December 14, 2026' },
    links: [
      { label: 'Check the black ES301 at SharkNinja', href: miniUS, primary: true, note: 'US model with the manual steam wand' },
      { label: 'Compare the Mini Plus ES351', href: plusUS, note: 'Hands-free milk in the same width' },
    ],
    facts: [
      { label: 'Reviewed version', value: 'Black US ES301, 120 V and 1,650 W' },
      { label: 'Size', value: '12.17 in wide, 13.43 in high and 10.24 in deep' },
      { label: 'Weight', value: '18.96 lb' },
      { label: 'Coffee and water', value: '250 g bean hopper and 47 fl oz rear tank' },
      { label: 'Grind and dose', value: 'Conical burr grinder with 60 positions and a scale for grounds' },
      { label: 'Included tools', value: 'Portafilter, double and Luxe baskets, funnel, assisted tamper and milk jug' },
      { label: 'Milk system', value: 'Manual wand with automatic purge' },
    ],
    quickAnswers: pairs([
      ['How big a drip coffee can it make?', 'The largest Classic size is 12 ounces. You can also choose 6, 8 or 10 ounces.'],
      ['What’s the difference between the ES300 and ES301?', 'The stainless US ES300 listing describes Classic and Rich. The black ES301 explicitly adds Over Ice and includes two baskets.'],
      ['Is the grinder fully automatic?', 'The Mini recommends a number. You turn the dial to match it, then the grinder weighs out the dose.'],
      ['Does the Mini froth milk for me?', 'You hold the jug and turn the valve. Look for Mini Plus ES351 if you want hands-free milk.'],
      ['Can I make a cold brew?', 'Over Ice brews coffee onto ice. The larger Premier ES601 has a separate rapid cold brew option.'],
      ['How much does the US Mini cost?', 'SharkNinja showed $449.99 for the black ES301 on December 14, 2026. Check the current seller’s delivered price.'],
    ]),
    bestFor: ['A couple sharing one grinder for espresso and regular coffee', 'An iced coffee drinker who buys whole beans', 'A beginner who wants help with the dose and room to learn milk steaming'],
    avoidIf: ['Your household empties a pot over breakfast', 'You prefer a single shot to a double', 'You want hands-free foam or a separate cold brew program'],
    pros: ['Two reviewers enjoyed both hot and iced drip', 'A built-in scale handles the grounds', 'Both baskets and the milk jug come in the box'],
    cons: ['Every drink needs the same handle', 'One reviewer found espresso volumes inconsistent', 'A firm lock leaves little room beside the hot wand'],
    alternatives: comparisons.flatMap(row => row.href ? [{ name: row.name, href: row.href, reason: row.quickDecision }] : []),
    evaluation: {
      ...review.evaluation,
      basis: { ...review.evaluation.basis, disclosure },
      dimensions: review.evaluation.dimensions.map(d => {
        const [reason, buyerMeaning, ids, ...rows] = ratings[d.id];
        return {
          ...d, reason, buyerMeaning, evidenceStatus: reason, sourceIds: ids.map(id => prefix + id),
          deepDive: {
            title: d.label + ' on the ES301',
            intro: [],
            table: { ...d.deepDive.table, caption: 'Ninja Luxe Café Mini · ' + d.label, rows: rows.map(([signal, evidence, decision]) => ({ signal, evidence, decision })) },
          },
        };
      }),
    },
    article: {
      methodology: '<p>' + disclosure + '</p><p>Freeman brewed each drink several times. Brauner spent about a month with a machine supplied by Ninja. The two tests agree most closely about the drip coffee. They leave open how often the short espresso pours Freeman saw occur on other units.</p>',
      sections: review.article.sections.map(section => {
        const change = copy[section.id];
        if (!change) return section;
        const [eyebrow, title, html] = change;
        return { ...section, eyebrow, title, html };
      }),
      sources: references.map(([label, href, note], index) => ({ id: prefix + (index + 1), label, href, note })),
      finalTitle: 'How often do you go back for a refill?',
      finalVerdict: ['The Mini makes its strongest case when the morning order is a mug of Classic for one person and a double for the other. It can do both with one bag of beans and one grinder. The drip coffee is good enough, by both reviewers’ accounts, to be a reason to buy it.', 'Before you give away the old brewer, make your usual breakfast for everyone twice. If you’re still standing at the sink emptying baskets when you want to sit down with your coffee, keep the pot.'],
    },
    video: { ...review.video, note: 'Amanda Buy or Bye? shows the ES301 at work. The video description contains affiliate links.' },
  };
}
