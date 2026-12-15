import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], ...Triple[]];
const path = (slug: string) => '/espresso-machine/' + slug + '/';
const key = 'delonghi-rivelia-exam44055b';
const rivelia = 'https://www.delonghi.com/en-us/p/rivelia-rivelia-fully-automatic-espresso-machine--onyx-black/EXAM44055B.html';
const guide = 'https://manualsfile.com/product/k5wh6tf7x0f.html';
const kit = 'https://www.delonghi.com/en-us/p/automatic-milk-jugs-dlsc032-lattecrema-cool-upgrade-set/DLSC032.html';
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


export function applyRiveliaEXAM44055B(review: Review): Review {
  if (review.slug !== path(key)) return review;
  const disclosure = 'Coffeedant did not bench-test the Rivelia. I compared De’Longhi’s US model records and operating instructions with Matthew Korfhage’s bean changes, Erin Bashford’s espresso tests and two owners’ different approaches to decaf.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ['De’Longhi US Rivelia EXAM44055B', rivelia, 'Onyx Black US listing, included hoppers, grinder, touchscreen, hot carafe and direct price checked December 15, 2026.'],
    ['De’Longhi Rivelia instructions hosted by ManualsFile', guide, 'North American guide. Section 16 covers the two choices in Switch mode and what happens if you skip them.'],
    ['De’Longhi US technical specifications', 'https://www.delonghi.com/en-us/p/rivelia-rivelia-fully-automatic-espresso-machine--onyx-black/EXAM44055B.html?pid=0132250088', 'Dimensions, 5.46-inch maximum cup height, tank, hopper and lists of hot and cold drinks.'],
    ['De’Longhi US EXAM44055B support', 'https://www.delonghi.com/en-us/s/EXAM44055B', 'Current instruction download and product support for the US Onyx Black model.'],
    ['LatteCrema Cool Upgrade Set DLSC032', kit, 'Separate carafe for six cold milk options. Manufacturer price checked December 15, 2026.'],
    ['Erin Bashford at Tom’s Guide', 'https://www.tomsguide.com/home/home-appliances/delonghi-rivelia-review', 'Bean Adapt with light Rwandan, medium Indonesian and darker coffee, plus an iced Americano experiment.'],
    ['Matthew Korfhage at WIRED', 'https://www.wired.com/review/delonghi-rivelia-espresso-machine/', 'Estimate of coffee remaining at a swap, drink choices, hot milk and the touchscreen on his test machine.'],
    ['TechRadar’s UK Rivelia review', 'https://www.techradar.com/home/coffee-machines/delonghi-rivelia-review', 'Earlier regional review. Use the US listing for the menu and package covered here.'],
    ['Which? on the EXAM440.55.B', 'https://www.which.co.uk/reviews/coffee-machines/delonghi-rivelia-exam440-55-b', 'Regional model listing only. No subscriber-only test results used.'],
    ['Mikkelwolf on regular and decaf in two hoppers', 'https://www.reddit.com/r/superautomatic/comments/1l2mi95/does_anyone_have_the_delonghi_rivelia_thoughts/', 'One owner’s reason for choosing the Rivelia after about a month with it.'],
    ['Grimblood on preground decaf', 'https://www.reddit.com/r/superautomatic/comments/1mmth11/delonghi_rivelia_worth_it/', 'Another owner uses the scoop to avoid planning a hopper change for an occasional cup.'],
    ['US Rivelia owner discussion', 'https://www.reddit.com/r/superautomatic/comments/1kge7hg/anyone_in_the_us_get_the_delonghi_rivelia_yet/', 'Early reports covering automatic milk and switching from other coffee equipment.'],
    ['Home Coffee Solutions demonstrates the Rivelia', 'https://www.youtube.com/watch?v=AUGgjhPmyfg', 'Retailer video from November 24, 2025 showing the range in use.'],
    ['Rivelia guide to bean profiles, ground coffee and care', guide, 'Sections 8.13, 10.4, 11, 13.6 and 18 cover grind changes, scoop limits, Bean Adapt, milk cleaning and the brewing unit.'],
    ['De’Longhi US Eletta Explore ECAM45086S', 'https://www.delonghi.com/en-us/p/eletta-explore-eletta-explore-espresso-machine/ECAM45086S%2BEX%253A4.html?pid=0132250196', 'US EX:4 package with hot and cold foam, Cold Extraction and 6.24-inch cup clearance.'],
    ['JURA USA J8 twin 15657', 'https://us.jura.com/en/homeproducts/machines/j8-twin-diamond-white-naa-15657', 'Two separate conical grinders and a 12.2-inch body width.'],
    ['De’Longhi US Dinamica Plus ECAM38085SB', 'https://www.delonghi.com/en-us/p/dinamica-plus-dinamica-plus-espresso-machine/ECAM38085SB.html', 'Conical grinder, LatteCrema Hot and automatic milk drinks for comparison.'],
    ['De’Longhi US Magnifica Plus ECAM32070SB', 'https://www.delonghi.com/en-us/p/magnifica-plus-magnifica-plus-espresso-machine/ECAM32070SB.html', 'Alternative with a touchscreen, user profiles and automatic milk.'],
  ]);
  const models: ComparisonInput[] = [
    { name: 'Rivelia EXAM44055B', priceClass: '$1,099.95', quickDecision: 'Swap from regular to decaf at a natural break in the day.', dimensions: '9.75 × 14.75 × 17 in', heating: 'Iced coffee with ice in the glass', coffeeSetup: 'Two removable hoppers feed one grinder', milkWorkflow: 'Hot carafe included, Cool sold separately', bestFor: 'Regular mornings and decaf afternoons' },
    { name: 'Eletta Explore ECAM45086S', href: path('delonghi-eletta-explore-ecam450'), priceClass: '$1,699.95', quickDecision: 'Put more of the budget into cold brew, cold foam and room for taller glasses.', dimensions: '10.25 × 15.13 × 17.5 in', heating: 'Cold Extraction and iced coffee', coffeeSetup: 'One 10.58 oz hopper and a 13-setting grinder', milkWorkflow: 'Hot and Cool systems included', bestFor: 'Iced lattes and cold brew with the same beans' },
    { name: 'JURA J8 twin', href: path('jura-j8-twin'), priceClass: 'Check the two-grinder price', quickDecision: 'Keep two coffees installed when the order changes with every cup.', dimensions: '12.2 × 14.2 × 17.6 in', heating: 'Hot drinks and sweet foam', coffeeSetup: 'Two hoppers with a grinder for each', milkWorkflow: 'Milk pipe and sweet foam attachment', bestFor: 'Regular and decaf side by side at breakfast' },
  ];
  return {
    ...review,
    sku: 'EXAM44055B',
    updated: '2026-12-15',
    title: 'De’Longhi Rivelia EXAM44055B Review – Start the Decaf Switch One Cup Early',
    description: 'The US Rivelia comes with two hoppers and one grinder. See how to use the beans left inside, when to reach for ground decaf and what the cold milk kit adds.',
    verdictLabel: 'A good fit when the household switches beans together',
    verdict: 'Turn the hopper to unlock before you make the last regular coffee of the day. The De’Longhi Rivelia can brew that cup from the beans left in its grinder. Finish your regular coffee first and you may have to throw those grounds away. That small bit of planning makes the Rivelia a better buy for a midday switch to decaf than for two people alternating coffees all morning.',
    assessment: 'The two hoppers save you from tipping beans back into the bag. The number of times you change coffees matters more than the number of cups you make.',
    author: { ...review.author, note: 'I checked what happens between the last regular espresso and the first decaf. The most useful line in the manual is the one explaining who chooses the strength of that final cup.' },
    price: { ...review.price, label: 'US Onyx Black EXAM44055B', msrp: 'Check price', numeric: '', typical: 'Compare the base machine and any cold milk accessories separately', checked: 'December 15, 2026' },
    links: [
      { label: 'Check De’Longhi’s US Rivelia', href: rivelia, primary: true, note: 'Onyx Black EXAM44055B with LatteCrema Hot' },
      { label: 'Check the separate cold milk kit', href: kit, note: 'LatteCrema Cool DLSC032' },
    ],
    facts: facts([
      ['US model', 'Onyx Black EXAM44055B, 120 V'],
      ['Hoppers and grinder', 'Two removable 8.8 oz hoppers and a single 13-setting burr grinder'],
      ['Controls', '3.5-inch color touchscreen and four user profiles'],
      ['Saved beans', 'Up to six Bean Adapt profiles for espresso'],
      ['Tank and clearance', '47.34 fl oz of water and up to 5.46 inches under the spout'],
      ['Body size', '9.75 in wide, 14.75 in high and 17 in deep'],
      ['Milk', 'LatteCrema Hot in the US box, optional LatteCrema Cool'],
    ]),
    quickAnswers: questions([
      ['Can I keep regular and decaf ready?', 'Yes, in separate containers. Only one hopper sits on the machine at a time and both coffees use the same grinder.'],
      ['How much coffee stays behind?', 'Matthew Korfhage estimated about 5 grams on his review machine. The amount left in yours may vary.'],
      ['Can I choose how strong the last coffee will be?', 'In Switch mode you can choose a drink from the options shown. The machine sets the intensity for that serving.'],
      ['Can I leave regular beans installed for one decaf?', 'Yes. Choose Pre-ground and use the scoop and funnel for one serving.'],
      ['Does the US model make cold foam?', 'The included carafe makes hot milk. The DLSC032 upgrade adds cold foam and six cold milk options.'],
      ['What does the Rivelia cost?', 'De’Longhi US showed $1,099.95 for the black machine on December 15, 2026. Check the current total for the exact model and accessories.'],
    ]),
    bestFor: ['A morning of regular coffee followed by an afternoon of decaf', 'A couple who enjoy different roasts on different days', 'A small counter with space overhead to lift a hopper'],
    avoidIf: ['One person orders regular and the next orders decaf all day', 'You want a separate grinder for each coffee', 'You expect cold foam and cold extraction in the standard box'],
    pros: ['A last drink can use the beans left behind', 'Six saved bean settings can cover several bags in rotation', 'A ground coffee funnel handles an unplanned decaf'],
    cons: ['The last drink in Switch mode has a preset strength', 'Changing hoppers takes a hand and some overhead space', 'Cold milk costs extra'],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ['Bean Adapt uses your reaction to a sample espresso to suggest settings.', 'Taste it black before you decide what to change.', [1, 6, 7, 14],
        ['Grind', 'Bashford got different advice for a light and a medium roast.', 'Keep the name of the bag with its saved setting.'],
        ['Adjustment', 'The grinder ring moves by hand while beans are grinding.', 'Allow three coffees before judging a change.']],
      milk: ['The supplied carafe makes hot foam and cleans its outlet on the machine.', 'A cold latte with cold foam needs another attachment.', [1, 5, 7, 14],
        ['Milk portions', 'Only the milk drawn for the drink gets heated.', 'Refrigerate a cleaned carafe with usable milk left in it promptly.'],
        ['Back-to-back drinks', 'The guide allows the cleaning prompt to wait until the last cup.', 'Group the milk orders together.']],
      workflow: ['The hopper unlocks a choice between a final drink and discarded grounds.', 'Plan the last order before you change beans.', [2, 7, 10, 11],
        ['Two whole-bean coffees', 'The second container waits off the machine.', 'Give it a spot within reach of the counter.'],
        ['Occasional decaf', 'The funnel takes ground coffee one drink at a time.', 'Save the hopper swap for a run of several cups.']],
      build: ['The case measures under ten inches wide but access above it matters.', 'Check a cupboard with a full hopper in mind.', [1, 3, 4],
        ['Cup clearance', 'The US maximum is 5.46 inches.', 'Try a low glass for the iced menu.'],
        ['Refills', 'The tank holds a little over 47 fl oz.', 'Allow water for rinses as well as the drinks.']],
      features: ['Four people can save preferences while the grinder stays shared.', 'Changing a profile alone cannot change the beans.', [1, 3, 14],
        ['User profile', 'The selected user can save changes to a drink.', 'Choose the right name before shortening the pour.'],
        ['Bean profile', 'The guide gives six slots for espresso settings.', 'Store regular and decaf separately, then check the dial.']],
      value: ['A planned daily swap makes good use of the second hopper.', 'Consider the cost of a separate cold carafe or a second grinder before ordering.', [1, 5, 15, 16],
        ['Cold milk', 'The optional kit displayed at $129.95 on the US site.', 'Price it only if you want the machine to make cold foam.'],
        ['Constant bean changes', 'The J8 twin gives each hopper a grinder.', 'Test the Rivelia changeover before paying for two grinders.']],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>Korfhage supplied the estimate of coffee left at a change. The monthly figures are illustrations based on his observation. Neither the reviews nor the manual establish how much of the previous coffee remains in a finished drink after clearing. We have no long-term repair sample.</p>',
      sections: sections({
        orientation: ['US model check', 'Two 8.8-ounce hoppers, one place to put them', `
          <p>The ${cite(1, 'US Onyx Black EXAM44055B')} comes with two removable containers for whole beans. Put the morning blend on the machine and keep the second hopper of decaf nearby. To switch, you twist off the first and fit the second in its place. The burrs beneath them stay where they are.</p>
          <p>That last detail explains the pause in the middle of the job. Unlocking the hopper stops more beans falling into the grinder. Some have already dropped in. De’Longhi gives you a chance to use them while the old hopper is still sitting on top.</p>
          <p>Check the ${cite(4, 'full model code')} on a seller’s label, especially when a review or an imported listing describes a different menu. This is the 120 V automatic milk version. The US package includes LatteCrema Hot. The chilled milk carafe has its own part number and price.</p>`],
        setup: ['First two bags', 'Give the first coffee a name you’ll recognize', `
          <p>Set water hardness and follow the first rinse prompts, then put a little of a familiar roast into the first hopper. Keep the second coffee out of the picture until you know what the first tastes like. Start with an espresso in a small cup.</p>
          <p>Bean Adapt asks about the coffee and roast, checks where the grinder is set and walks you through a sample shot. You tell the machine what you think of it. It can suggest changes to temperature, intensity and grind. Save the result under a name that identifies the beans. Two profiles called “Medium” will be little help when one is decaf.</p>
          <p>The ${cite(14, 'grinder instructions')} say to turn the ring only while the grinder is running. Give the new setting at least three coffees before adjusting again. Keep the old setting in mind when you switch back. A saved bean name can’t physically turn the dial.</p>`],
        espresso: ['What Bean Adapt changes', 'Two roasts can share a grind and still need different settings', `
          <p>At ${cite(6, 'Tom’s Guide')}, Erin Bashford had been using setting four for a light Rwandan coffee when the Rivelia suggested five. With a medium Indonesian roast it recommended four. A dark roast also got four, this time with a lower brewing temperature.</p>
          <p>That’s the useful part of Bean Adapt. A grinder number alone would have lost the difference between the last two coffees. Bashford enjoyed the medium roast in a drink and was less excited by the dark-roast results, though her colleagues liked them. At ${cite(7, 'WIRED')}, Matthew Korfhage found little to gain by departing from the machine’s suggestions.</p>
          <p>Before making yet another grinder change, compare the same beans as Espresso and Coffee. Korfhage preferred the fuller, crema-topped Coffee to the Americano. If that’s your everyday order, let that cup have the last word. The manual describes Bean Adapt as an espresso feature.</p>`],

        milk: ['Hot milk and iced drinks', 'What the black Rivelia can pour straight from the box', `
          <p>For a cappuccino, clip on the included carafe, position the milk spout and choose the drink. Korfhage liked the microfoam. He also noticed a practical benefit for a household making just one latte. The machine heats the milk it draws into the cup, so the rest can stay cold.</p>
          <p>For an iced Americano, have ice ready. Bashford followed a prompt for eight cubes and watched the machine dispense hot espresso and hot water. She repeated the exercise and got the same result. She preferred making a shot and adding cold water herself. The ice prompt can vary with the recipe. The ${cite(3, 'US drink list')} includes Cold Coffee, Cold Espresso and Cold Americano.</p>
          <p>Pouring cold milk over ice is easy enough with the standard machine. For cold <em>foam</em>, De’Longhi sells the ${cite(5, 'DLSC032 LatteCrema Cool kit')}. It adds six cold milk choices. It changes the way the milk goes into the glass. The Eletta Explore is the one to compare if you want the coffee itself extracted cold.</p>`],
        workflow: ['Bean Switch', 'What happens when you unlock the hopper?', `
          <p>Say you want one last regular espresso with lunch and decaf from then on. Before you order that espresso, turn the regular hopper to unlock. Leave it in place. The ${cite(2, 'Switch mode instructions in section 16')} give you two choices.</p>
          <ol>
            <li><strong>Choose a drink.</strong> Start the program and pick from the drinks offered. The Rivelia brews with the remaining beans. It sets the intensity for you. If you count on a particular strength at lunch, that last cup may taste different.</li>
            <li><strong>Grind &amp; Empty.</strong> Choose this when you’ve already had your last regular coffee. The grinder runs through the remaining beans. Wait for it to stop before removing the hopper.</li>
          </ol>
          <p>Once your chosen program finishes, lift the hopper out and lock in the decaf. If you skip the clearing step and simply change containers, De’Longhi says the next drink will contain both coffees. I found no measurement of caffeine carryover after either clearing option.</p>
          <p>For ${cite(10, 'Mikkelwolf on r/superautomatic')}, keeping a regular hopper and a decaf hopper was the reason to buy the machine. Another owner, ${cite(11, 'Grimblood')}, disliked planning ahead and used a scoop of ground decaf instead. The difference between those households is a better guide to this purchase than the size of either hopper.</p>`],
        build: ['Space and clearance', 'The second hopper needs a home', `
          <p>De’Longhi’s US ${cite(3, 'technical panel')} gives the case as 9.75 inches wide, 17 deep and 14.75 high. Put a small canister beside that rectangle on your counter. That’s the piece of space the photograph of the machine alone doesn’t show you.</p>
          <p>Check that you can reach over the case, turn the hopper and lift it clear of the socket without hitting a cupboard. At just over 21 pounds, the Rivelia would be a chore to pull out twice a day. The published height leaves that lift out of the calculation.</p>
          <p>The spout goes up to 5.46 inches. Measure your favorite glass for iced coffee. If the rim barely clears, try a shorter glass with a wide base so the ice and milk have room. A little headroom makes a full cup much easier to lift off the tray.</p>`],
        features: ['Profiles and decaf', 'Four people, six coffees and one grind dial', `
          <p>Your user profile remembers how you like a drink. Bean Adapt stores settings for up to six different coffees. The second hopper is a physical container. You can change the name on the screen and still get the beans the last person left on top.</p>
          <p>For a single decaf after dinner, leave the regular hopper in place. With the machine on, open the drink settings and select Pre-ground. Follow the prompt for one level scoop in the separate funnel. Choose a regular espresso for the simplest version of this routine.</p>
          <p>This works one cup at a time. The double-cup espresso command is unavailable with ground coffee. For a Long, wait for the machine to ask for the next scoop halfway through. Don’t load both measures together.</p>`],
        value: ['Price and waste', 'What could two changes a day cost in coffee?', `
          <p>Korfhage estimated about <strong>5 grams</strong> of coffee left at a change on his machine. Suppose you switch to decaf every afternoon and back to regular every morning. Discard the grounds both times and that’s roughly 10 grams a day, or 300 grams over 30 days. That’s more than a full 250-gram bag.</p>
          <p>If you can drink the last regular cup and only clear the decaf the next morning, the same example falls to 150 grams. Those are illustrations based on one estimate. Your actual loss depends on how much coffee stays behind and how often you brew it.</p>
          <p>On December 15, 2026, ${cite(1, 'De’Longhi US')} showed $1,099.95 for Onyx Black. The Cool kit showed $129.95 separately, bringing the pair to $1,229.90 before tax or delivery. Check the seller’s current price and box contents. A photograph of an iced latte alone won’t tell you which carafe is included.</p>`],
        comparisons: ['Other automatics', 'Would two grinders or two milk carafes suit you better?',
          '<p>The <a href="#' + sources[15].id + '">JURA J8 twin</a> gives each coffee a grinder. The <a href="#' + sources[14].id + '">Eletta Explore</a> keeps one hopper and gives you both hot and cold milk equipment. Each solves a different breakfast problem.</p>' +
          comparisonTablesHtml('De’Longhi Rivelia EXAM44055B', models, 'US machines. Body dimensions are width, height and depth. De’Longhi prices are the manufacturer displays on December 15, 2026. Confirm the actual kit and delivered price.', { heating: 'Cold options' })],
        ownership: ['Cleaning and secondhand checks', 'Ask to see a hopper change before you buy used', `
          <p>Bring a second coffee or ask the seller to set one aside. Watch the display enter Switch mode and see the machine complete a change. Check that you get both hoppers with lids, the scoop, hot water spout and milk carafe. The guide says a little coffee powder in the hopper seat can be normal. A loose bean there can make the next container hard to fit.</p>
          <p>After a milk drink, put a spare cup under the milk spout and turn the carafe dial to Clean. For several drinks in a row, the instructions allow you to cancel that prompt until the last one. Return the dial to a froth setting when the rinse ends.</p>
          <p>The ${cite(14, 'Hot carafe instructions')} call for immediate refrigeration after the rinse if enough milk remains for another serving. Take the parts apart and clean them when the carafe is empty, has too little milk left or has spent more than 30 minutes outside the fridge. The refrigerated limit for this carafe is two days before a complete wash.</p>
          <p>The removable brewing unit needs attention at least monthly. Follow the shutdown and removal instructions, soak it in water for about five minutes and rinse it. Keep detergent and the dishwasher away from that unit.</p>`],
        recommendations: ['Other choices', 'Four ways to change the daily routine', recommendationCardsHtml([
          card('jura-j8-twin', 'JURA J8 twin', 'A different coffee every cup', 'Keep two grinders loaded when regular and decaf orders alternate.'),
          card('delonghi-eletta-explore-ecam450', 'De’Longhi Eletta Explore', 'Cold extraction', 'Look at the US ECAM45086S package for cold brew and two milk systems.'),
          card('delonghi-dinamica-plus-ecam38085sb', 'De’Longhi Dinamica Plus', 'A familiar bag of beans', 'Compare the automatic flat white and latte routine if the hopper rarely changes.'),
          card('delonghi-magnifica-plus', 'De’Longhi Magnifica Plus', 'Saved milk drinks', 'Compare touchscreen recipes and profiles when everyone drinks the same roast.'),
        ])],
        faq: ['Practical questions', 'De’Longhi Rivelia EXAM44055B questions', faqHtml(questions([
          ['Can I pick a drink other than espresso to clear the grinder?', 'Choose a drink opens a selection on the screen. Pick from the choices available for that change. Intensity is fixed for the serving.'],
          ['Can I save a one-off adjustment to my afternoon coffee?', 'At the end of the drink choose Save for your current profile, or Cancel to keep the previous settings. Coffee Routine also offers time-specific preferences.'],
          ['How do I know which beans the screen is referring to?', 'After saving a Bean Adapt entry, its name replaces the logo on the home screen. Check that name against the container you just installed.'],
          ['Can I get hot water for tea?', 'Yes. Fit the supplied hot water spout, place a cup beneath it and select Hot Water.'],
          ['Do I have to change the grinder setting every time I switch?', 'Check the ring against the setting you saved for those beans. If a change is needed, wait until the grinder is running to turn the ring.'],
          ['Where can I check instructions for an imported machine?', 'Match the full code and electrical rating on its label with the local De’Longhi support listing. The Onyx Black US model on this page is EXAM44055B.'],
        ]))],
      }),
      sources,
      finalTitle: 'How often will you change beans between breakfast and dinner?',
      finalVerdict: ['The Rivelia works best when the whole kitchen moves from one coffee to the next. Unlock the hopper before the last regular drink and you can put those beans to use.', 'For one surprise decaf, there’s always the scoop. If every cup means changing hoppers, try a machine with two grinders before spending this much.'],
    },
    video: { ...review.video, note: 'Home Coffee Solutions is a retailer. Use the demonstration to see the Rivelia’s controls and check the US box for the included carafe.' },
  };
}
