import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], ...Triple[]];
const path = (slug: string) => '/espresso-machine/' + slug + '/';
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
    if (!copy[s.id]) throw Error('Missing section ' + s.id + ' on ' + review.slug);
    const [eyebrow, title, html] = copy[s.id];
    return { ...s, eyebrow, title, html };
  });
  return { sources, cite, sections, evaluation };
}

export function applyPair14(review: Review): Review {
  if (review.slug === path('breville-barista-pro-bes878')) return baristaPro(review);
  if (review.slug === path('gaggia-accademia-ri9781-01')) return accademia(review);
  return review;
}

function baristaPro(review: Review): Review {
  const disclosure = 'Coffeedant did not bench-test the Barista Pro. I checked the 2026 North American manual against Breville’s US specifications, independent reviews and accounts from people who use the machine at home.';
  const { sources, cite, sections, evaluation } = evidence(review, [
  [
    "Breville US • Barista Pro BES878",
    "https://www.breville.com/en-us/product/bes878",
    "Current US grinder, ThermoJet and volumetric buttons."
  ],
  [
    "Breville • 2026 US and Canadian manual, pages 13–16",
    "https://assets.breville.com/BES878/BES878_USCM_IB_Q26_LR.pdf#page=16",
    "The clock runs during pre-infusion. The programmed double ends by volume."
  ],
  [
    "Breville • Pro support",
    "https://www.breville.com/en-us/producthub/bes878",
    "Setup and cleaning help for the BES878."
  ],
  [
    "Breville • warranty and service",
    "https://www.breville.com/en-us/support/warranty",
    "Check regional terms and proof of purchase."
  ],
  [
    "Breville • BES878 parts",
    "https://www.breville.com/en-us/shop/espresso/parts/bes878",
    "Use the model to match replacement accessories."
  ],
  [
    "Coffeeness • Barista Pro review",
    "https://www.coffeeness.de/en/breville-barista-pro-review/",
    "An independent assessment of who benefits from the all-in-one format."
  ],
  [
    "Lifestyle Lab • Barista Pro test",
    "https://lifestylelab.ca/breville-barista-pro-review/",
    "The reviewer valued the short transition to steam more than startup."
  ],
  [
    "Seattle Coffee Gear • Barista Pro review",
    "https://www.seattlecoffeegear.com/blogs/scg-blog/barista-pro-review",
    "An earlier retailer perspective on the controls."
  ],
  [
    "Home Explained • long-term review",
    "https://homeexplained.com/breville-barista-pro-review/",
    "The reviewer warmed the metal and cups with blank shots and observed retained grounds."
  ],
  [
    "Breville • Barista Express BES870",
    "https://www.breville.com/en-us/product/bes870",
    "Thermocoil heating and 16 grinder settings on the US Express."
  ],
  [
    "r/espresso • why people keep the Pro",
    "https://www.reddit.com/r/espresso/comments/18k67n2/why_is_the_breville_barista_pro_never_recommended/",
    "Several daily users like the combination. Others want the freedom to change grinders."
  ],
  [
    "r/BrevilleCoffee • a year with the Pro",
    "https://www.reddit.com/r/BrevilleCoffee/comments/1g929hu/what_ive_learned_one_year_owner_of_barista_pros/",
    "One owner found timed doses varied and moved to a modified single-dose setup."
  ],
  [
    "Breville • Express Impress BES876",
    "https://www.breville.com/en-us/product/bes876",
    "A dosing aid and a tamp lever for the person who dislikes puck preparation."
  ],
  [
    "Breville • Touch BES880",
    "https://www.breville.com/en-us/product/bes880",
    "The Touch offers automatic milk texture."
  ],
  [
    "Lifestyle Lab • Express and Pro on video",
    "https://www.youtube.com/watch?v=IOSwiiXXZUA",
    "A 2020 demonstration from the same reviewer as the written comparison."
  ],
  [
    "Breville • Bambino Plus BES500",
    "https://www.breville.com/en-us/product/bes500",
    "Separate grinder required for whole beans. Automatic steaming is available."
  ],
  [
    "Breville • Dual Boiler BES920",
    "https://www.breville.com/en-us/product/bes920",
    "Dedicated boilers for coffee and steam."
  ],
  [
    "Amazon US • brushed stainless steel BES878BSS",
    "https://www.amazon.com/dp/B08133HX34",
    "Check the color, condition and seller. A separate resale option can appear."
  ]
]);
  const models: ComparisonInput[] = [
    {name:'Barista Pro BES878',priceClass:'Check the stainless version',quickDecision:'Time the pour on the screen and steam by hand.',dimensions:'2 L water tank',heating:'ThermoJet',coffeeSetup:'30 grind steps, timed dose',milkWorkflow:'Manual steam',bestFor:'Learning with a timer'},
    {name:'Barista Express',href:path('breville-barista-express-bes870xl'),priceClass:'Look for a saving over the Pro',quickDecision:'Use a separate clock and keep the pressure gauge.',dimensions:'Allow overhead room for beans',heating:'Thermocoil',coffeeSetup:'16 grind steps',milkWorkflow:'Manual steam',bestFor:'One espresso at a time'},
    {name:'Barista Express Impress',href:path('breville-barista-express-impress-bes876'),priceClass:'Compare the lever model',quickDecision:'Let the machine help set the dose and tamp.',dimensions:'Leave space beside the lever',heating:'Thermocoil',coffeeSetup:'Assisted dosing and tamping',milkWorkflow:'Manual steam',bestFor:'Sharing the tamping job'},
    {name:'Barista Touch',href:path('breville-barista-touch-bes880bss'),priceClass:'Check the original Touch',quickDecision:'Select milk temperature and texture on screen.',dimensions:'Leave room for the pitcher',heating:'ThermoJet',coffeeSetup:'Touchscreen and hand tamp',milkWorkflow:'Automatic milk available',bestFor:'Lattes without learning a wand'},
  ];
  return {
    ...review, updated:'2026-12-15',
    title:'Breville Barista Pro Review – When Does the Shot Clock Start?',
    description:'The Barista Pro starts timing before you see espresso. Learn how to copy a recipe on the BES878 and when its grinder and fast steam make it worth buying over the Express.',
    verdictLabel:'The upgrade I’d make for a morning latte',
    verdict:'The Barista Pro starts counting as soon as pre-infusion begins. By the time the first drops hit the cup, you might already be ten seconds into the shot. I like having that clock where I can see it while I watch the scale. If I already owned a Barista Express, though, I’d keep it and use a phone timer. The reason I’d pay extra for the Pro is what happens next, when I turn the dial to steam.',
    assessment:'I’d buy the Pro for a daily cappuccino and a hopper full of one coffee. I’d choose a separate grinder if I switched between regular and decaf every day.',
    price:{label:'US brushed stainless steel',msrp:'Check price',numeric:'',currency:'USD',checked:'December 15, 2026',typical:'Check BES878BSS and whether the selected offer is new or used.'},
    links:[{label:'Check the stainless Barista Pro on Amazon',href:sources[17].href,note:'BES878BSS • compare condition and returns',affiliate:true,primary:true},{label:'Compare finishes at Breville',href:sources[0].href,note:'US model and included accessories'}],
    bestFor:['A couple who drink the same beans with different amounts of milk','Someone who wants to learn when to stop a shot'],
    avoidIf:['You switch beans for every other cup','You want to set the pitcher down and come back to smooth milk'],
    pros:['The screen shows the whole extraction from pre-infusion onward','The short changeover to steam helps with milk drinks','The current US grinder gives you 30 settings'],
    cons:['Grind time alone can hide a change in dose','A cold handle still benefits from a rinse','Replacing the grinder means finding space for a second appliance'],
    facts:facts([['Machine type','Semi-automatic with integrated grinder'],['Heating','ThermoJet'],['Portafilter','54 mm stainless steel'],['Grinder','30 settings and Baratza burrs on the current US model'],['Water tank','2 L, removable'],['Bean hopper','250 g'],['Steam wand','Manual'],['Interface','LCD with grind and shot times'],['Shot control','Programmed volume or manual stop'],['US offer','BES878BSS in brushed stainless steel']]),
    quickAnswers:questions([
      ['Do the first few seconds count?','Yes. The shot clock includes the low-pressure soak at the beginning.'],
      ['Will the grinder weigh my coffee?','It runs for a set time. Check the weight in the basket when you change beans.'],
      ['Does the Pro have a pressure gauge?','No. The display shows time and settings. The Express has the dial gauge.'],
      ['Do I need to warm the handle?','I would. Run hot water through the empty basket into the cup and dry the basket before dosing.'],
      ['Can I stop by weight?','Put the cup on a scale and stop the shot yourself. The machine has no scale under the cup.'],
      ['Is the steam wand automatic?','You control the pitcher and decide when to stop. The Barista Touch can take that job.'],
    ]),
    alternatives:alternatives(models),
    evaluation:evaluation(disclosure,{
      espresso:['A timed pre-infusion and a manual stop let you repeat a particular pour.','Write down when you pressed the button as well as the weight in the cup.',[1,2,7],
        ['Start','The clock starts with pre-infusion.','Use a button-start recipe.'],
        ['Finish','The factory double uses a preset volume.','Check the yield with a scale.'],
        ['Adjustment','Holding the button controls the soak.','Change one setting per cup.']],
      milk:['The short wait for steam helps most when the pitcher is already full.','The wand rewards practice with the amount of air you add.',[1,2,7,14],
        ['Changeover','One heater switches jobs.','Pull the espresso first.'],
        ['Texture','The pitcher stays in your hand.','Listen for air, then watch for a rolling surface.'],
        ['Sharing','The Touch can texture automatically.','Compare it if your partner wants a preset.']],
      workflow:['The display and fast heater make it easy to see what changed between drinks.','Include an empty rinse when planning the first coffee of the day.',[2,7,9,12],
        ['Startup','The heater warms before a heavy handle does.','Rinse through the empty basket.'],
        ['Grind','The motor runs for a set time.','Weigh the ground dose after an adjustment.'],
        ['Extraction','The counter is beside the controls.','Keep the scale visible under the cup.']],
      build:['The steel handle and removable tank are straightforward to handle. An integrated grinder complicates upgrades.','Check access to the tank, burrs and repair support.',[2,3,4,5],
        ['Handle','The portafilter is 54 mm.','Check accessory fit before ordering.'],
        ['Hopper','Beans load from above.','Leave room to lift it for cleaning.'],
        ['Repairs','Breville provides model-specific support.','Ask about service before buying used.']],
      features:['Thirty positions give you a choice of settings. The useful range depends on the bean.','Get the dose right after adjusting the dial.',[1,2,9,10],
        ['Dial','Breville lists 30 positions.','Start with the grinder supplied.'],
        ['Dose','Ground coffee can remain in the chute.','Weigh what reaches the basket.'],
        ['Controls','The grind timer and shot clock have separate jobs.','Record the two settings separately.']],
      value:['The cost difference buys time on milk drinks and a more informative display.','An Express owner who mostly drinks espresso has little reason to change.',[7,10,13,14,16,18],
        ['Express','The gauge gives a different kind of feedback.','Try a separate timer first.'],
        ['Impress','The lever assists with puck preparation.','Compare it if tamping is the problem.'],
        ['Bambino Plus','It leaves the grinder choice open.','Price the two items together.']],
    }),
    article:{
      ...review.article,
      methodology:'<p>'+disclosure+'</p><p>Home Explained and Lifestyle Lab used earlier machines. I use those reports for heating and handling. The current burr specification comes from Breville. The timing example is arithmetic, and the two owner accounts describe individual kitchens.</p>',
      sections:sections({


        orientation: ['Reading the screen','The same shot can take 20 seconds or 30',`
          <p>Suppose you press the double button at zero, see coffee at ten seconds and stop at thirty. Your friend timed from the first drop and got twenty. You both watched the same pour.</p>
          <p>${cite(2,'Page 16 of the US manual')} puts the start of the clock at PRE-INFUSE. I’d write “30 seconds from the button” alongside the weight of the dry coffee and the drink. That one line makes tomorrow’s cup easier to repeat.</p>
          <p>If a bag of beans says to aim for 25 seconds, ask when the roaster starts counting before making the grind finer. I’d hate to throw away a sweet shot because two clocks disagree.</p>`],
        grinder:['Getting the dose right','The other timer measures the grind',`
          <p>Thirteen seconds means something else before you brew. That’s the factory grind time for the two-cup basket in the 2026 instructions. The amount that lands in the handle depends on the beans and the grind.</p>
          <p>I’d put the dry portafilter on a scale, zero it and grind. Weigh it again. If you want a little more coffee, change the grind time. If you like the dose but the shot races through, move the size dial finer and check the dose again.</p>
          <p>${cite(1,'Breville’s US page')} lists 30 settings and Baratza burrs. The ${cite(10,'Barista Express')} has 16. That’s more positions to try on the Pro. It tells you little about the distance between two adjacent settings. For an older Pro, ask about the actual grinder in the machine for sale.</p>`],
        espresso:['Stopping the shot','How I’d copy a recipe that ends at 36 grams',`
          <p>Take a recipe calling for 18 grams in the basket and 36 in the cup. Those are example weights. Check that the dose suits your basket and leaves room above the tamped coffee.</p>
          <ol><li>Put the empty cup on the scale and zero it.</li><li>For manual control, hold the two-cup button through the low-pressure stage. Release it to start full extraction.</li><li>Press the flashing button to finish. Weigh what is in the cup once the last drops land.</li></ol>
          <p>The programmed double aims for approximately 60 ml in ${cite(2,'Breville’s instructions')}. A thick cap of crema adds volume. I’d work by weight while learning the coffee and try saving a volume once I liked the taste.</p>`],
        milk:['The reason to upgrade','Have the pitcher ready before the shot',`
          <p>${cite(7,'Lifestyle Lab')} singled out the short wait between brewing and steaming. That matters to me more than the three seconds Breville advertises at startup. A shot is already cooling in the cup while you wait to texture milk.</p>
          <p>I’d pour cold milk into the pitcher before I start the espresso. After the pour, purge the wand as the manual directs. Let the tip draw in a little air near the surface, then roll the milk together. Wipe and purge the wand as soon as you finish.</p>
          <p>You still do one job at a time. To steam during the extraction, compare the ${cite(17,'Dual Boiler')}. To let a machine handle the texture, try the ${cite(14,'Barista Touch')}.</p>`],
        workflow:['First coffee','What actually warms up in three seconds?',`
          <p>The heating circuit. The steel handle, basket and your favorite thick mug all start at room temperature. ${cite(9,'Home Explained')} found the group and cup tray stayed cool while the machine sat idle and used empty pours to warm the equipment.</p>
          <p>My first step would be to lock in the empty handle and run water into the mug. Dry the basket before grinding. Then compare your first espresso with a second using the same dose and yield. That’s a useful check before turning up the brew temperature.</p>`],
        design:['Space and service','The grinder takes up more room when you stop using it',`
          <p>With one hopper of beans, a single case gives you a tidy bar. If you later buy another grinder, you’ll have the original one on the counter too. That’s the awkward part for anyone who already owns a good grinder.</p>
          <p>Leave room above the hopper to lift it free, behind the machine to reach the 2 L tank and on the right for the pitcher. If the Pro will live below a cabinet, measure the route out with the tank full.</p>`],
        value:['Buying the BES878','Would I replace an Express?',`
          <p>For two straight espressos a day, I’d spend a week with a kitchen scale and my phone beside the Express. If a timer answers the questions I had, I’m done shopping.</p>
          <p>For two morning flat whites, I’d make a pair on the Pro before deciding. Pay attention to how long you stand there holding a full pitcher. If tamping is the tedious bit, the ${cite(13,'Express Impress lever')} solves a different problem.</p>
          <p>The US link is for brushed stainless steel, BES878BSS. At our December 15 check, the page also offered a used unit. Read the condition next to the selected seller, especially if the price changes after you choose a finish.</p>`],
        compare:['Alternatives','Which job would you like the machine to take over?',comparisonTablesHtml('Barista Pro BES878',models,'Compare prices for the same finish and condition. Only the Touch in this group offers automatic milk texturing.')],
        owners:['Long-term use','One reason to weigh the grounds again',`
          <p>A heavier dose can slow the pour even if the grind dial never moved. Before taking a grinder apart, I’d weigh three ordinary doses at the same setting and see what changes.</p>
          <p>${cite(9,'Home Explained')} reported up to half a gram left inside the grinder on its machine. That matters if you weigh out beans for a single drink. It doesn’t establish how much a current Pro retains.</p>
          <p>For a regular switch to decaf, I’d consider a ${cite(16,'Bambino Plus')} with a separate grinder. You can change the grinder later without replacing the part that makes coffee.</p>`],
        ownership:['After breakfast','What I’d ask a used seller to demonstrate',`
          <p>Ask the seller to grind into a dry handle, make an espresso and switch to steam. Watch the screen throughout. You’ll see whether the grind dial registers changes, the buttons respond and the wand produces a steady supply of steam.</p>
          <p>Back home, rinse the basket and handle after brewing. The ${cite(3,'BES878 support page')} and the manual explain two different reminders. FLUSH cleans the brew path. DESCALE deals with mineral buildup. Check which prompt is showing before reaching for a cleaner.</p>
          <p>Compare missing items with ${cite(5,'the parts catalog')} and confirm ${cite(4,'service eligibility')} in your market. I wouldn’t value a used machine on the assumption that its warranty travels with it.</p>`],
        related:['Next to try','Four ways to change your morning',recommendationCardsHtml([
          card('breville-barista-express-bes870xl','Barista Express','Keep the gauge','A good place to start for an occasional milk drink.'),
          card('breville-barista-express-impress-bes876','Express Impress','Press the lever','Get help with the dose and the tamp.'),
          card('breville-bambino','Bambino Plus','Pick a grinder','Keep your preferred grinder and add automatic steaming.'),
          card('breville-dual-boiler-bes920xl','Dual Boiler','Make two lattes','Start steaming while the espresso runs.'),
        ])],
        faq:['At the counter','Barista Pro questions',faqHtml(questions([
          ['Does the clock include pre-infusion on a programmed shot?','Yes. On the double button you can see PRE-INFUSE while the counter is already moving.'],
          ['Is 13 seconds a target for espresso?','It’s the default grind duration for two cups in the Q26 manual. You can change that setting separately.'],
          ['Do I need to weigh every drink forever?','Once you have a program you like, use it. I’d check the dose and yield again when a new bag arrives or the taste changes.'],
          ['Will a 58 mm tamper fit?','The Pro uses a smaller 54 mm handle. Match accessories to the basket in your machine.'],
          ['Can the grinder run manually?','Yes. Hold the handle in the grinding cradle and release it when you have enough ground coffee.'],
          ['Which video shows the difference from the Express?','The Lifestyle Lab comparison on this page shows the controls and milk sequence. It predates the latest US grinder specification.'],
        ]))],
      }),
      sources, finalTitle:'I’d keep the timer and pay for the steam',
      finalVerdict:['For a first machine, the Pro gives you a clear way to learn. Count from the button, check the dose and stop the pour where the espresso tastes good.','If you already do that on an Express, the decision is in the pitcher. I’d upgrade for the shorter wait between coffee and milk on a busy morning.'],
    },
  };
}


function accademia(review: Review): Review {
  const disclosure = 'Coffeedant did not bench-test the Accademia. I used Gaggia’s Glass and Steel specifications and care instructions, Arne Preuss’s tasting notes, a dealer demonstration and owner reports.';
  const { sources, cite, sections, evaluation } = evidence(review, [
  [
    "Gaggia • Accademia Glass RI9781/01",
    "https://www.gaggia.com/product-search/ri9781-01-accademia-glass/",
    "The scored model and its regional documents."
  ],
  [
    "Gaggia • Glass and Steel technical sheet",
    "https://accademia.gaggia.com/app/uploads/2023/04/tech-ACCADEMIA-RANGE-2023.pdf",
    "Both finishes have the wand, carafe and four profiles. The 2x exception matters for couples."
  ],
  [
    "Gaggia Direct • UK Accademia",
    "https://www.gaggiadirect.com/accademia1.html",
    "UK distributor reference for the black glass version."
  ],
  [
    "Arne Preuss at Coffeeness • Accademia test",
    "https://www.coffeeness.de/en/gaggia-accademia-review/",
    "At 40 ml and the second-finest grind, Preuss found a strong chocolate note and less sweetness than expected."
  ],
  [
    "Whole Latte Love • Accademia demonstration",
    "https://www.youtube.com/watch?v=jMgkpqBgrKU",
    "A retailer shows both milk systems on the redesigned platform."
  ],
  [
    "Gaggia • cleaning and maintenance, page 32",
    "https://www.gaggia.com/app/uploads/2023/07/4219-465-09642-NEW-ACCADEMIA-230V-EN-Rev-00-1.pdf#page=32",
    "The cleaning chart separates the internal tray, brew group and carafe parts."
  ],
  [
    "Gaggia North America • Accademia",
    "https://www.gaggia-na.com/collections/steam-wand/products/gaggia-accademia-2022",
    "Espresso Plus adjusts flow at the spout. The carafe comes off for storage."
  ],
  [
    "r/superautomatic • learning the wand",
    "https://www.reddit.com/r/superautomatic/comments/1c08ptt",
    "A new owner struggled to get a swirl after a week of practice. Other users discussed different pitchers and positions."
  ],
  [
    "Gaggia • Cadorna Prestige",
    "https://www.gaggia-na.com/products/gaggia-cadorna-prestige",
    "Four profiles and a removable automatic carafe make this the closest comparison for many households."
  ],
  [
    "Gaggia • Cadorna Barista Plus",
    "https://www.gaggia-na.com/products/gaggia-cadorna-barista-plus",
    "The alternative for hand-steamed milk and four profiles."
  ],
  [
    "Gaggia • Magenta Prestige",
    "https://www.gaggia-na.com/products/gaggia-magenta-prestige",
    "One-touch milk and a removable carafe on a smaller menu."
  ],
  [
    "r/superautomatic • Accademia first impressions and follow-up",
    "https://www.reddit.com/r/superautomatic/comments/18ejkco",
    "One buyer found the carafe so useful that the wand went unused. The discussion distinguishes the two trays."
  ],
  [
    "Gaggia • Cadorna Milk",
    "https://www.gaggia-na.com/products/gaggia-cadorna-milk",
    "Capp-in-Cup and four profiles offer another way to automate milk."
  ],
  [
    "Amazon US • Accademia Steel RI9782/46",
    "https://www.amazon.com/dp/B0CCW52LPP",
    "A separate US option with brushed steel. Confirm the seller, delivery date and rating plate."
  ]
]);
  const models: ComparisonInput[] = [
    {name:'Accademia Glass',priceClass:'Check the 230 V Glass',quickDecision:'Switch between the carafe and a steam pitcher.',dimensions:'28.2 cm wide',heating:'Active cup warmer',coffeeSetup:'Four profiles and a flow dial',milkWorkflow:'Carafe and wand',bestFor:'Two styles of milk'},
    {name:'Cadorna Prestige',href:path('gaggia-cadorna-prestige'),priceClass:'Compare the compatible regional edition',quickDecision:'Save four people’s drinks and let the carafe do the work.',dimensions:'Allow space to detach the carafe',heating:'Automatic milk heating',coffeeSetup:'Four profiles',milkWorkflow:'Removable carafe',bestFor:'A family of cappuccino drinkers'},
    {name:'Cadorna Barista Plus',href:path('gaggia-cadorna-barista-plus-ri9603-47'),priceClass:'Check the wand version',quickDecision:'Steam every pitcher by hand.',dimensions:'Leave wrist room for a pitcher',heating:'Manual steam control',coffeeSetup:'Four profiles',milkWorkflow:'Wand',bestFor:'Practicing pours'},
    {name:'Magenta Prestige',href:path('gaggia-magenta-prestige-ri8702'),priceClass:'Check the available recipe menu',quickDecision:'Keep one favorite version of each recipe.',dimensions:'Check the height of your cup',heating:'Automatic milk heating',coffeeSetup:'Saved drink settings',milkWorkflow:'Integrated carafe',bestFor:'A shared order'},
  ];
  return {
    ...review, updated:'2026-12-15',
    title:'Gaggia Accademia Review – Will You Use the Steam Wand Once You Try the Carafe?',
    description:'The Accademia can froth milk two ways. Here’s when the second one earns its keep, how to share the flow dial and which Gaggia I’d buy for automatic cappuccinos.',
    verdictLabel:'Two ways to make milk in one kitchen',
    verdict:'I’d try the carafe first. One Accademia owner planned to steam milk by hand and ended up leaving the wand alone. If the automatic cappuccino is already the one you want, I’d buy the Cadorna Prestige. The Accademia makes sense in my kitchen if one person wants breakfast at the touch of a button and another wants to practice pouring a tulip.',
    assessment:'The little dial between the spouts is the other reason to choose the Accademia. You can change how quickly the coffee pours while you watch it.',
    price:{label:'Gaggia Accademia Glass RI9781/01',msrp:'Check price',numeric:'',currency:'GBP',checked:'December 15, 2026',typical:'Confirm the UK glass model and seller support. The US steel version has a different number.'},
    links:[{label:'Check the UK Accademia Glass',href:sources[2].href,primary:true,note:'Confirm RI9781/01 and the regional warranty.'},{label:'Check the Glass manual',href:sources[0].href,note:'Gaggia support for RI9781/01.'}],
    bestFor:['A couple with different ideas of good milk foam','An automatic coffee drinker who likes to adjust the flow mid-pour'],
    avoidIf:['Everyone wants the same automatic latte','You want to make two cappuccinos with a single press'],
    pros:['The carafe and wand give each drinker a choice','You can change flow as the espresso pours','Four profiles keep different cup sizes handy'],
    cons:['The two-cup setting leaves milk drinks out','A saved profile cannot move the grinder or flow dial','Milk parts and the internal tray still need attention'],
    facts:facts([['Exact model','Accademia Glass RI9781/01, 230 V'],['Drink menu','19 options including hot water and milk'],['Profiles','Four'],['Display','5-inch touchscreen'],['Milk','Removable carafe and manual steam wand'],['Grinder','Ceramic, eight settings'],['Bean hopper','350 g'],['Water tank','1.6 L'],['Milk carafe','0.6 L'],['Dimensions and weight','28.2 cm wide, 38.5 high, 42.8 deep, 13.8 kg']]),
    quickAnswers:questions([
      ['Who should pay for both milk systems?','Someone who will use the wand often or shares the machine with a person who wants automatic milk.'],
      ['Which Gaggia would you buy for just the carafe?','The Cadorna Prestige also saves four profiles.'],
      ['Can it make two cappuccinos together?','No. You order them one after another.'],
      ['Can I change the pour as I watch?','Turn the Espresso Plus dial at the coffee outlet to adjust flow.'],
      ['Does it hold different beans for each person?','There’s one hopper and a separate opening for ground coffee.'],
      ['Is RI9782/46 the model scored here?','That’s the US brushed steel listing. The score is for the RI9781/01 Glass.'],
    ]),
    alternatives:alternatives(models),
    evaluation:evaluation(disclosure,{
      espresso:['The flow dial makes an unusually useful experiment possible on an automatic.','Hold the coffee volume steady and compare two dial positions.',[2,4,7],
        ['Pour','A manual dial changes flow.','Mark your starting point in a photo.'],
        ['Coffee','Preuss found a strong chocolate flavor at 40 ml.','Taste your beans before increasing strength.'],
        ['Grind','All four profiles share one ceramic grinder.','Agree on a setting first.']],
      milk:['The carafe offers four foam settings and the wand puts texture in your hands.','Order your usual drink both ways before committing.',[2,4,8,12],
        ['Carafe','The container comes off for refrigeration.','Try your everyday milk first.'],
        ['Wand','The angle and depth depend on you.','Ask for a demonstration with a small pitcher.'],
        ['Two orders','Milk drinks run one at a time.','Time breakfast for two.']],
      workflow:['The four profiles save time on orders, though the rinse water and milk parts still need a home.','Plan a clear route to the sink.',[2,6,12],
        ['Water','The tank holds 1.6 L.','Include rinsing when judging capacity.'],
        ['Waste','An internal tray collects water separately.','Follow its own prompt.'],
        ['Milk','The carafe needs periodic dismantling.','Try the release before you buy.']],
      build:['The Glass weighs 13.8 kg and needs access from above and in front.','Check the counter with the carafe in place.',[1,2,3],
        ['Finish','RI9781 has a mirrored glass front.','Check the actual product code.'],
        ['Counter','The case is 42.8 cm deep.','Allow space for the open door.'],
        ['Access','The water and beans load from above.','Measure the cabinet clearance.']],
      features:['Four profiles and the cup warmer are easier to appreciate every day than the length of the menu.','Check the orders you would actually save.',[2,4,7],
        ['Drinks','The total includes hot water and milk.','Find your own cup on the screen.'],
        ['Paired cups','The double function has exceptions.','Decide if two successive rounds work.'],
        ['Warmer','The tray can heat ahead of time.','Try a warm cup before adjusting the recipe.']],
      value:['Paying for both ways to steam makes sense when both people use them.','Compare the Prestige machines if the wand is likely to sit idle.',[9,10,11,14],
        ['Automatic','Cadorna Prestige includes a carafe and profiles.','Price it first.'],
        ['Hands-on','Barista Plus has a separate wand.','Compare it for manual milk.'],
        ['Version','US steel and UK Glass offers differ.','Compare support in your market.']],
    }),
    article:{
      ...review.article,
      methodology:'<p>'+disclosure+'</p><p>The score applies to the 230 V RI9781/01 Glass. Gaggia groups the redesigned RI9781 and RI9782 together for controls and menu limits. I separated the regional offers and kept the tester’s taste impressions and individual owners’ preferences with their sources.</p>',
      sections:sections({


        orientation:['Try this first','Order the cappuccino you actually drink',`
          <p>Put your usual cup under the spouts. Pick a foam setting on the carafe and make a cappuccino. Drink enough of it to decide what you would change. Would you like a silkier pour, a warmer cup, or simply less milk?</p>
          <p>Two of those wishes might send you straight back to the screen. Change the milk volume or try one of the ${cite(2,'four foam levels')}. For a finer texture that will take a pattern across the surface of the espresso, ask to use the wand.</p>
          <p>This is the black mirrored ${cite(1,'Accademia Glass RI9781/01')}. It belongs to the generation introduced in 2022. If you see a secondhand machine with a much smaller display and a bank of buttons, check the model number before using this review.</p>`],
        setup:['First morning','Set up one drink before filling four profiles',`
          <p>Start with the same beans and cup for both people. Set the water hardness from the test strip according to the instructions. Let the machine rinse and make one short coffee to judge where to begin.</p>
          <p>The cup warmer has a timer. I’d have it wake up before breakfast if I used thick ceramic cups. A cold cup can take heat out of a small drink surprisingly quickly. Try that change before altering the recipe you saved yesterday.</p>`],
        espresso:['A dial between the spouts','What happens if you turn Espresso Plus?',`
          <p>You can slow the pour or let it run faster while the drink is brewing. ${cite(7,'Gaggia North America')} recommends a faster flow for a lighter, longer coffee and a slower one for greater intensity.</p>
          <p>I’d try two small coffees at the same volume. Keep the strength and grind where they are. Move the dial for the second pour, then taste the two side by side. A little bitterness might disappear before you ever open the hopper.</p>
          <p>${cite(4,'Arne Preuss at Coffeeness')} used the second-finest grind and a 40 ml espresso. He found pronounced chocolate and a slightly bitter edge, with less sweetness than he expected from his beans. His longer coffee went down well too. I’d use the 40 ml cup as a starting point and keep both options in play.</p>`],
        milk:['A pitcher or a carafe','When I’d reach for the wand',`
          <p>On a weekday the carafe can go from the refrigerator to the front of the machine. You select the drink and let the Accademia handle the milk. Preuss rated the automatic foam highly. One ${cite(12,'owner who expected to use both methods')} later said the carafe was doing such a good job that the wand sat idle.</p>
          <p>I’d reach for the wand on a quiet morning, when I want milk that flows into the crema and makes a small heart. You choose how much air to draw in, how the milk rolls and when you stop heating it. Your hands have to learn those three things together.</p>
          <p>${cite(8,'Another owner')} was still working on the swirl after a week. If you’re paying extra for the wand, take your pitcher to a demonstration and try it yourself. ${cite(5,'Whole Latte Love’s video')} shows how the two systems fit around the same cup.</p>`],
        workflow:['Breakfast for two','Two espressos together, two cappuccinos in turn',`
          <p>The two-cup button has a limit that’s easy to miss. ${cite(2,'Gaggia’s drink chart')} allows paired coffee servings with an exception for Americano. Put two cups under the outlets for espresso. For cappuccinos you’ll order twice.</p>
          <p>That’s worth trying at the dealer. Check how long the first cup sits before the second is ready, where the rinse water goes and whether your taller mug fits. The quoted 16.5 cm maximum clearance requires removing part of the outlet.</p>
          <p>The tank holds 1.6 liters. The machine uses some of it for cleaning. A cup under the outlets catches the visible rinse, but a separate tray inside the cabinet still fills.</p>`],
        build:['Glass and Steel','Check the suffix before ordering',`
          <p>The black Glass and brushed Steel share the essential milk controls. The RI9781 body has a black finish and the RI9782 uses brushed stainless steel. Gaggia lists both 230 V and 120 V machines in the range. Look for the electrical label as well as the finish.</p>
          <p>The case measures 28.2 cm across and 42.8 cm deep. Leave room to remove the milk container and open the front. Check that your hand can reach the top lids under the cabinet.</p>
          <p>For the reviewed version, check ${cite(3,'Gaggia Direct in the UK')}. US shoppers can compare the separate <strong>RI9782/46 Steel</strong>. Confirm the voltage, seller and local warranty before paying. Coffeedant may earn a commission from this link. <a href="https://www.amazon.com/dp/B0CCW52LPP?tag=coffeedant03-20" rel="sponsored nofollow noopener" target="_blank">Check the US Accademia Steel on Amazon</a>.</p>`],
        features:['Sharing the machine','What your profile can’t put back',`
          <p>If I save a short cappuccino and you save a taller one, we can both have the right amount of coffee and milk next time. But if I turn the Espresso Plus dial for my drink, selecting your profile won’t turn the dial back.</p>
          <p>The same goes for the eight-position grinder and the beans in the 350 g hopper. Take a photo of the settings you agree on. For the occasional evening decaf, use the ground coffee opening with the portion specified in the manual.</p>
          <p>The list of 19 options includes hot milk, foamed milk and different kinds of hot water. I’d count the drinks I make in a week and see which ones the less expensive machines miss.</p>`],
        value:['Where the money goes','The other Gaggia I would price first',`
          <p>${cite(9,'Cadorna Prestige')} gives a family four profiles and automatic milk. That would be my first quote. Then ask what the Accademia costs with the same local support. The difference is what you’re spending for the wand, flow adjustment, cup warmer and bigger interface.</p>
          <p>If you start every drink with an empty pitcher and enjoy steaming, look at the ${cite(10,'Cadorna Barista Plus')}. If everyone likes the same recipe with automatic milk, the ${cite(11,'Magenta Prestige')} deserves a place on the list.</p>`],
        comparisons:['Choose your milk system','Four ways to make a morning cappuccino',comparisonTablesHtml('Accademia Glass',models,'The Glass score covers RI9781/01. The Cadorna and Magenta feature comparisons use North American models. Check the menu for your region.')],
        ownership:['The work after the cup','The quick clean still leaves a weekly job',`
          <p>Follow the milk cleaning prompt after use. If you steamed by hand, wipe and purge the wand according to the instructions. Empty the inner drip tray when the machine asks, even if the tray under your cup looks dry.</p>
          <p>${cite(6,'The cleaning chart on page 32')} calls for taking the milk carafe apart every week and rinsing its separate pieces. The removable brew group also gets a weekly rinse. Ask the person selling the machine to show you how both come out and go back in.</p>
          <p>On a used Accademia I’d want to see milk drawn through the carafe and steam from the wand before paying. A good espresso alone tells you little about the parts that make this model expensive.</p>`],
        recommendations:['Other Gaggias','Which part of breakfast would you keep?',recommendationCardsHtml([
          card('gaggia-cadorna-prestige','Cadorna Prestige','Keep the carafe','Save separate orders for four people who prefer automatic milk.'),
          card('gaggia-cadorna-barista-plus-ri9603-47','Cadorna Barista Plus','Keep the pitcher','Prepare the milk by hand after the automatic shot.'),
          card('gaggia-magenta-prestige-ri8702','Magenta Prestige','Keep one recipe','Choose it when everyone likes the same version of each drink.'),
          card('gaggia-cadorna-milk','Cadorna Milk','Try a tube','Compare the Capp-in-Cup system and its cleaning routine.'),
        ])],
        faq:['Living with an Accademia','Questions I’d take to a demonstration',faqHtml(questions([
          ['Can I make a mug of warm milk by itself?','Yes. Hot milk and foamed milk have separate entries on the drink menu.'],
          ['Can I run two Americanos at the same time?','The Americano is the exception in Gaggia’s two-cup coffee list. Order them separately.'],
          ['Does the flow dial change the grind?','No. Espresso Plus is at the coffee outlet. The grinder has its own control at the hopper.'],
          ['How big is the milk carafe?','It holds 600 ml. The number of drinks you get depends on how much milk you save for each cup.'],
          ['Should I buy the Steel for a better steam wand?','Gaggia specifies a professional steam wand on both versions. I’d choose by voltage, local service, finish and cost.'],
          ['Will a cup under the spouts save me emptying the tray?','It catches the visible rinse. There’s an internal drip tray too, and the machine will ask you to empty it.'],
        ]))],
      }),
      sources,finalTitle:'I’d give the carafe the first chance',
      finalVerdict:['Make your usual coffee with automatic milk. If you’re already happy, price the Cadorna Prestige before committing to the Accademia.','If the other person in the kitchen is waiting with a cold pitcher to try a different pour, that’s when I’d buy the Accademia.'],
    },
  };
}
