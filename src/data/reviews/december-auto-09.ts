import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], Triple, Triple];
const catalog = {
  jura: ['jura-c9-15739', 'JURA C9'],
  miele: ['miele-cm7750-coffeeselect', 'Miele CM 7750 CoffeeSelect'],
  saeco: ['saeco-xelsis', 'Saeco Xelsis SM7685'],
  e6: ['jura-e6', 'JURA E6'],
  ena: ['jura-ena-8', 'JURA ENA 8'],
  twin: ['jura-j8-twin', 'JURA J8 twin'],
  z10: ['jura-z10', 'JURA Z10'],
  cm6: ['miele-cm6360-milkperfection', 'Miele CM 6360 MilkPerfection'],
  kf8: ['kitchenaid-kf8', 'KitchenAid KF8'],
  philips: ['philips-5400-lattego', 'Philips 5400 LatteGo'],
  milk: ['gaggia-cadorna-milk', 'Gaggia Cadorna Milk'],
  prestige: ['gaggia-cadorna-prestige', 'Gaggia Cadorna Prestige'],
} as const;
type Option = keyof typeof catalog;
type Route = 'jura' | 'miele' | 'saeco';
const route = (key: Option) => '/espresso-machine/' + catalog[key][0] + '/';
type Copy = Pick<Review, 'title' | 'description' | 'verdictLabel' | 'verdict' | 'assessment' | 'pros' | 'cons' | 'bestFor' | 'avoidIf'> & {
  sku: string;
  note: string;
  facts: Pair[];
  answers: Pair[];
  sources: Triple[];
  shop: [number, number, string, string];
  ratings: Record<ReviewDimensionId, Rating>;
  sections: Record<string, [string, string, ...string[]]>;
  owners: [string, ...string[]];
  table: [string, string, string, ...Array<[Option, string, string, string, string, string, string]>];
  cards: [string, string, ...Array<[Option, string, string]>];
  faq: [string, ...Pair[]];
  close: Triple;
  method: Pair;
  video: string;
};
const questions = (rows: Pair[]) => rows.map(([question, answer]) => ({ question, answer }));

function refresh(review: Review, key: Route, copy: Copy): Review {
  const sources = copy.sources.map(([label, href, note], i) => ({
    id: review.article.sources[i]?.id ?? catalog[key][0] + '-source-' + (i + 1),
    label, href, note,
  }));
  const linkEvidence = (text: string) => text.replace(/\[(\d+)\|([^\]]+)\]/g,
    (_, n: string, phrase: string) => '<a href="#' + sources[Number(n) - 1].id + '">' + phrase + '</a>');
  const [priceRef, helpRef, store, priceNote] = copy.shop;
  const [question, caption, heading, ...rows] = copy.table;
  const [cardLabel, cardTitle, ...cards] = copy.cards;
  const options: ComparisonInput[] = rows.map(([keyForRow, priceClass, quickDecision, dimensions, heating, coffeeSetup, milkWorkflow]) => ({
    name: catalog[keyForRow][1], href: keyForRow === key ? undefined : route(keyForRow),
    priceClass, quickDecision, dimensions, heating, coffeeSetup, milkWorkflow,
    bestFor: cards.find(row => row[0] === keyForRow)?.[1] ?? copy.verdictLabel,
  }));
  const [ownerTitle, ...ownerItems] = copy.owners;
  const ownerId = { jura: 'value-reddit-title', miele: 'miele-cm7750-owner-title', saeco: 'saeco-xelsis-owner-title' }[key];
  const ownerBlock = '<aside class="review-community-evidence" aria-labelledby="' + ownerId + '"><h3 id="' + ownerId + '">' +
    ownerTitle + '</h3><ul>' + ownerItems.map(item => '<li>' + item + '</li>').join('') + '</ul></aside>';
  const [faqTitle, ...faq] = copy.faq;
  const [finalTitle, ...finalVerdict] = copy.close;
  const [disclosure, limitation] = copy.method;
  const table = comparisonTablesHtml(catalog[key][1], options, caption, { heating: heading });
  const sections = review.article.sections.map(section => {
    const set = (eyebrow: string, title: string, html: string) => ({ ...section, eyebrow, title, html });
    if (section.id === 'comparisons') return set('Model comparison', question, table);
    if (section.id === 'recommendations') return set(cardLabel, cardTitle, recommendationCardsHtml(
      cards.map(([other, kicker, text]) => ({
        href: route(other), title: catalog[other][1], kicker, text, linkLabel: 'Read the ' + catalog[other][1] + ' review',
      }))
    ));
    if (section.id === 'faq') return set('Practical questions', faqTitle, faqHtml(questions(faq)));
    const [label, title, ...paragraphs] = copy.sections[section.id];
    const body = paragraphs.map(p => p === '[owners]' ? ownerBlock : '<p>' + linkEvidence(p) + '</p>').join('\n');
    return set(label, title, body);
  });
  return {
    ...review, updated: '2026-12-15',
    sku: copy.sku, title: copy.title, description: copy.description, verdictLabel: copy.verdictLabel,
    verdict: copy.verdict, assessment: copy.assessment, bestFor: copy.bestFor, avoidIf: copy.avoidIf,
    pros: copy.pros, cons: copy.cons,
    author: { ...review.author, note: copy.note },
    facts: copy.facts.map(([label, value]) => ({ label, value })),
    quickAnswers: questions(copy.answers),
    price: { ...review.price, msrp: 'Check price', numeric: '', label: store, checked: 'December 15, 2026', typical: priceNote },
    links: [
      { label: store, href: sources[priceRef - 1].href, primary: true, note: priceNote },
      { label: key === 'saeco' ? 'Check SM7685/04 support' : 'Read the US instructions', href: sources[helpRef - 1].href, note: copy.sku },
    ],
    alternatives: options.flatMap(o => o.href ? [{ href: o.href, name: o.name, reason: o.quickDecision }] : []),
    article: { methodology: '<p>' + disclosure + '</p><p>' + limitation + '</p>', sections, sources, finalTitle, finalVerdict },
    video: { ...review.video, note: copy.video },
    evaluation: {
      ...review.evaluation, basis: { ...review.evaluation.basis, disclosure },
      dimensions: review.evaluation.dimensions.map(d => {
        const [reason, buyerMeaning, refs, ...findings] = copy.ratings[d.id];
        return {
          ...d, reason, buyerMeaning, evidenceStatus: findings[0][1], sourceIds: refs.map(n => sources[n - 1].id),
          deepDive: {
            title: d.label + ' on the ' + catalog[key][1], intro: [],
            table: {
              ...d.deepDive.table, caption: catalog[key][1] + ' · ' + d.label,
              rows: findings.map(([signal, evidence, decision]) => ({ signal, evidence, decision })),
            },
          },
        };
      }),
    },
  };
}


const jura: Copy = {
  title: "JURA C9 15739 Review – Light Brew Is for the Cup You Drink Right Away",
  sku: "US Piano Black 15739, NAA, 120 V, model year 2025",
  description: "A retailer measured a 9°F gap between two cups of five-ounce Light Brew. See when to switch to Classic Hot Brew and why Americano drinkers may prefer the E6.",
  verdictLabel: "A small cappuccino before you leave",
  verdict: "I’d choose the JURA C9 if I wanted a mild cappuccino I could finish while the toast was still warm, then a much stronger espresso after lunch. It keeps the settings for those two kinds of coffee separate. If you nurse a mug through the first hour of work, I’d stick to Classic Hot Brew. If that mug holds an Americano, I’d buy the E6.",
  assessment: "For a machine just 10.2 inches wide, the C9 has a generous 16-gram upper limit. Its more unusual trick is brewing with less coffee at a lower temperature. A thick mug can take that second cup from pleasantly warm to barely warm.",
  note: "I paid particular attention to where the temperature probe sat. A reading at the spout tells you surprisingly little about the coffee you’re about to drink.",
  facts: [
    ["US version","JURA C9 Piano Black, article 15739"],
    ["Body","10.2 in wide, 12.8 in high, 17.2 in deep"],
    ["Coffee","5–16 g brew unit, ten strength levels"],
    ["Grinder","Professional Aroma Grinder, seven settings"],
    ["Water and beans","54 fl oz tank and 7 oz hopper"],
    ["Cup clearance","3 to 4.5 in at the dual spout"],
    ["Controls","2.8-inch color screen and physical buttons"],
  ],
  answers: [
    ["What makes Light Brew different?","The C9 uses less ground coffee and brews cooler. Switching to a light roast won’t do the same thing."],
    ["Is it cold brew?","It comes out warm. Look at the Z10 if you want cold extraction."],
    ["Can it dispense hot water?","There’s no separate hot water option on the US 15739. Plan to use a kettle for Americanos."],
    ["Are there really 17 drinks?","Seven entries are lighter versions of hot drinks. Two more are double servings of espresso and coffee."],
    ["Can it fill two cappuccino cups together?","The paired buttons cover espresso and coffee. Order milk drinks one at a time."],
    ["What does automatic rinsing leave for me?","On milk days, mix the cleaner, run the milk program and refill its container when prompted."],
  ],
  bestFor: ["You drink a cappuccino the moment it lands","You want up to a 16 g brew chamber in less than 11 inches of width","A short coffee and a mild afternoon cup share the same beans"],
  avoidIf: ["Your regular order starts with espresso and a separate pour of hot water","You often leave a full mug on your desk","You need a tall travel cup to fit under the spout"],
  pros: ["Hot and Light recipes keep separate settings","The dual outlet handles coffee and milk in one spot","The US kit includes the milk cleaning container"],
  cons: ["Light Brew can feel cool in heavy crockery","The menu lacks an Americano or hot water button","The milk cleaner cycle pauses for fresh water"],
  sources: [
    ["JURA US C9 Piano Black 15739","https://us.jura.com/en/homeproducts/machines/c9piano-black-naa-15739","US menu, limits, equipment and package for the 120 V NAA machine."],
    ["JURA C9 North American instructions","https://us.jura.com/-/media/global/pdf/manuals-na/Home/C9/download_manual_c9_us.pdf?la=en","Pages 14–17 cover drink settings and grinding. Pages 19–24 cover milk and cleaning prompts."],
    ["ShopJURA US C9 listing","https://shopjura.com/c9-piano-black-15739.html","Direct price on December 15, 2026. The page also contains conflicting cold brew text, so we checked the actual US drink list."],
    ["Michael Reynolds at HouseholdMe, November 12, 2026","https://www.householdme.com/jura-c9-review","Four weeks on a named 15739, including a week exploring Light Brew and its effect on a cappuccino."],
    ["Nick Brown at Whole Latte Love, December 9, 2026","https://www.wholelattelove.com/blogs/reviews/jura-c9-review","Retailer test with probes at the outlet and in three vessels. Also compares light and medium roasts."],
    ["ECS Coffee, JURA C9 video review","https://www.youtube.com/watch?v=N0CzPWdxfFE","Canadian retailer demonstration of the controls and milk preparation. US package contents come from JURA."],
    ["JURA US C9 comparison sheet","https://us.jura.com/en/homeproducts/machines/comparison?catalog=%2Fen%2Fhomeproducts%2Fmachines&product=c9piano-black-naa-15739","Cross-check on menu entries and the dimensions of the 15739."],
    ["Fragrant-Anxiety1047 and Ok_Budget_939 on r/superautomatic","https://www.reddit.com/r/superautomatic/comments/1srrgrn/friend_has_a_new_jura_c9_was_impressed/","A visit to a friend and a shop tasting produced different reactions to the C9. Regional owner comments appear in the same discussion."],
    ["New C9 discussion on r/superautomatic","https://www.reddit.com/r/superautomatic/comments/1qia7e9/new_jura_c9/","suoigerge explains the manual water fill during the milk cleaning cycle. The US instructions specify warm water."],
    ["Arne Preuss at Coffeeness, February 20, 2026","https://www.coffeeness.de/en/jura-c9-review/","Skeptical assessment of lighter espresso. Temperature figures from his C8 are outside this comparison."],
    ["JURA US E6 Piano Black, 15622","https://us.jura.com/en/homeproducts/machines/e6-piano-black-nac-15622","Americano, hot water, brew chamber and water tank for the US E6."],
    ["JURA US ENA 8 Full Nordic White, 15495","https://us.jura.com/en/homeproducts/machines/ena-8-full-nordic-white-nac-15495","Touchscreen, chamber size, hot water and body width of this US variant."],
    ["JURA US J8 twin, 15658","https://us.jura.com/en/homeproducts/machines/j8-twin-diamond-black-naa-15658","Two separate grinders make this an option for frequent bean changes."],
    ["JURA US Z10 Aluminium Black, 15702","https://us.jura.com/en/homeproducts/machines/z10-aluminium-black-nab-15702","Current US cold extraction options, including espresso and coffee."],
  ],
  shop: [3,2,"Check the US C9 at JURA","Look for article 15739 in Piano Black. JURA listed it at $1,799 on December 15, 2026."],
  ratings: {
    espresso: [
      "A full-size chamber lets the hot espresso stand on its own.",
      "Use that shot as your reference before trying a cooler extraction.",
      [1,4,5],
      ["Classic","Reynolds described a dense, sweet espresso from his machine.","Try the hot setting with your usual beans first."],
      ["Light","Brown found more acidity than he wanted with Ethiopia Limmu brewed cooler.","Try a medium roast for the milder recipe."],
    ],
    milk: [
      "The foam won Reynolds over, though one store visitor preferred a hand-made cappuccino.",
      "Try the drink you normally order before paying for automatic milk.",
      [2,4,8],
      ["Cup","Milk gave the lighter coffee more body in the HouseholdMe test.","Compare the same cappuccino both ways."],
      ["Afterward","JURA asks for a dedicated cleaning program on milk days.","Allow for a trip to the sink during the cycle."],
    ],
    workflow: [
      "The screen shows only part of the drink menu at once.",
      "Make your most-used brewing mode the startup choice.",
      [1,2,5],
      ["Selection","Buttons beside the icons choose a drink. More options sit on later pages.","Try finding your second choice in a demonstration."],
      ["Two servings","Only coffee and espresso have two-cup entries.","Make one flat white while the other person sets out breakfast."],
    ],
    build: [
      "The narrow front hides a fairly deep body.",
      "Measure from the wall and include the space for the milk supply.",
      [1,5,7],
      ["Clearance","The spout rises to 4.5 inches.","Take your tallest glass to the shop."],
      ["Refills","The removable tank holds 1.6 liters and rinses draw from it too.","Expect to refill sooner than the cup count suggests."],
    ],
    features: [
      "The different brew modes offer more than a temperature adjustment.",
      "They suit someone who wants two very different coffees from one hopper.",
      [1,2,5],
      ["Coffee dose","JURA specifies a reduction in ground coffee for Light Brew.","Keep Classic for a more concentrated cup."],
      ["Drink list","There are seven lighter recipes and no plain hot water selection.","Count your usual drinks before comparing menu totals."],
    ],
    value: [
      "The hot water omission changes the choice more than the difference in width.",
      "Give the E6 space if Americanos are a daily habit.",
      [1,3,11,12],
      ["E6","Another 0.8 inch of width buys room for a 64 oz reservoir.","A useful trade for several long coffees."],
      ["ENA 8","The touchscreen model tops out at 10 g in the chamber.","Consider the C9 for a stronger single cycle."],
    ],
  },
  sections: {
    orientation: ["The US machine","Which C9 are you looking at?","Check for [1|Piano Black 15739] and a small screen with buttons alongside it. JURA used the C9 name years ago on the IMPRESSA line. The model here has two brewing modes called Classic Hot Brew and Light Brew.","One section of the [3|US shop listing] mentions 32 specialties and cold extraction. The actual 15739 menu lists 17 choices, right down to the portion of milk foam. [7|JURA’s comparison sheet] backs up that shorter list. I’d rule the C9 out if a true cold coffee is the reason for buying it."],
    setup: ["Cup choice","Try the short glass before the big mug","Nick Brown at Whole Latte Love made five-ounce Light Brew coffees at maximum strength and the finest grind. He used room-temperature cups and read a probe near the bottom ten seconds after each drink finished. His [5|three-brew averages] put the coffee at 126.5°F in a Kinto CAST glass and 117.3°F in the larger Kinto SCS ceramic mug.","Peak temperatures at the spout were within a degree of each other for those two vessels. The cup made the bigger difference. Brown got about 126°F in the ceramic mug after warming it with a rinse.","That’s where I’d start if the coffee tastes good but feels a little cool. Try a smaller, warmed cup before you change the recipe. For a cup you plan to carry upstairs and forget about, go straight to Classic."],
    espresso: ["Choosing the beans","Light Brew and light roasts can work against each other","The [2|C9 instructions] say that Light Brew reduces both the amount of coffee and the brewing temperature. Brown tried a light Ethiopia Limmu and found its acidity too prominent that way. He liked the same beans brewed normally.","Arne Preuss at [10|Coffeeness] was skeptical about the body of a cooler, weaker espresso. Some of his comparisons draw on a C8. For a direct C9 impression I’d give more weight to [4|Michael Reynolds], who spent four weeks with the 15739. He liked the sweet, substantial hot espresso and found the lighter shot a little thin by itself."],
    milk: ["The afternoon drink","Why cappuccino makes a better first trial","Reynolds spent a week trying Light Brew. With a medium roast, he liked the way the milk filled out that thinner base. A mild cappuccino he could sip immediately became his afternoon choice.","Try it with a familiar quantity of milk first. Brown found he could save changes to the lighter version independently. If the coffee disappears into the foam, shorten the milk portion there and leave the morning cappuccino alone."],
    workflow: ["Choosing a default","Save yourself a question at startup","In the settings, open World selection. You can save one brewing mode or have the machine ask each time it starts. I’d save Classic if the first drink is always espresso. A button turns the page of drink icons on the 2.8-inch display.","Two people can set cups together for espresso or coffee. For a pair of latte macchiatos, one glass gets milk foam, a pause for the layers to separate, then espresso. The second glass has to wait its turn."],
    build: ["Measuring the space","The front fits a narrow gap. Will the milk fit?","Tape out 10.2 by 17.2 inches and place a milk container alongside. The supplied pipe needs to reach it easily, and you need room above the 12.8-inch body to reach the beans. A glass milk container is a separate accessory on the US list.","The [12|ENA 8] is half an inch wider yet carries only 37.2 ounces of water against the C9’s 54. If you use large cups every morning, the C9 makes better use of that bit of counter."],
    features: ["The missing drink","Why a longer coffee won’t replace an Americano","Selecting more water for Coffee sends it through the grounds. An Americano adds water separately to espresso. The C9 has neither that recipe nor a hot water outlet for finishing it yourself.","A kettle fixes that at home. If you’re buying an automatic to put the kettle away, the [11|E6] has both selections and the same 5–16 g chamber range."],
    value: ["The $1,799 decision","What I’d taste before ordering","[owners]","In the [8|same discussion], a new owner in Germany chose a black C9 for espresso and longer coffees. The US model could have a different package. What carries over is the need to try your regular order. I’d bring a familiar cup and ask for its contents twice, once in each mode."],
    ownership: ["Milk care","Set out the cleaning container before you walk away","The C9 rinses its milk path automatically about 15 minutes after a milk drink. Leave a vessel under the spout. At the end of a milk day there’s a separate cleaner cycle.","A [9|discussion about one-touch cleaning] raised the useful question of who supplies the water. You do. The [2|US manual] calls for a dose of cleaner and warm water in the front of the supplied container. Connect the milk tube, run the program, then rinse and refill the container with fresh water when the machine pauses.","The coffee circuit gets its own cleaning alert after 180 preparations or 80 switch-on rinses. Budget for cleaning tablets as well as milk cleaner and any water filters you choose to use."],
  },
  owners: ["Two short tastings with different outcomes","Fragrant-Anxiety1047 tried espresso and Light Brew at a friend’s house and thought the coffee held up well alongside their own J8 twin.","Ok_Budget_939 tried a store cappuccino and preferred the results from a Breville at home. Neither tasting held the beans or settings constant."],
  table: [
    "C9, E6 or ENA 8 for your usual cup?",
    "US models 15739, 15622 and 15495. JURA direct C9 price on December 15, 2026. Chamber figures show capacity per brewing cycle.",
    "Water tank",
    ["jura","$1,799 at JURA","Choose a cooler cappuccino or a full hot espresso.","10.2 in wide","54 fl oz","5–16 g, buttons","One-touch flat white"],
    ["e6","Compare US price","Add hot water separately without reaching for a kettle.","11 in wide","64 fl oz","5–16 g, buttons","Cappuccino function"],
    ["ena","Compare US price","Tap the screen and keep a dedicated water option.","10.7 in wide","37.2 fl oz","6–10 g, touchscreen","Automatic foam"],
  ],
  cards: [
    "More JURA options",
    "What would make me switch?",
    ["e6","Daily Americanos","Use the larger tank and separate hot water selection for longer drinks."],
    ["ena","Tap to choose","Choose a touchscreen if the smaller dose suits your coffee."],
    ["twin","Two coffees ready","Keep regular and decaf in separate grinders instead of reaching for ground coffee."],
    ["z10","Cold extraction","Brew coffee cold for a glass over ice."],
  ],
  faq: [
    "Living with the C9",
    ["Can I use decaf grounds?","Yes. Enable Powder mode, fit the funnel and use up to two level measuring spoons. Follow the prompts for each serving."],
    ["When should I turn the grind selector?","While the grinder is running. JURA warns that moving the selector at rest can damage it."],
    ["Does the machine save a strength choice?","You can program individual drinks. The US specification lists ten strength levels and three brewing temperatures."],
    ["Is Wi-Fi included in the box?","JURA lists Wi-Fi Connect V2 as an accessory. Confirm the seller’s bundle if you plan to use J.O.E."],
    ["How much coffee fits in the grounds drawer?","JURA estimates about 16 servings. Empty the drawer with the machine switched on so the counter resets."],
    ["Does it have a water filter?","The US package lists a CLEARYL Smart+ cartridge. Check for a fresh one if you buy an open box."],
  ],
  close: ["Where the C9 earns its place","I’d buy it for the combination of a substantial morning espresso and a gentler milk drink that’s ready for the first sip. Having both within reach of the same narrow machine is the part I’d use every day.","If you already know which setting you’d leave untouched, compare the E6 while you have the measuring tape out. You may get more use from the extra ten ounces of water."],
  method: ["We checked JURA’s North American manual and 15739 specifications against Nick Brown’s retailer measurements, Michael Reynolds’s four-week review, Arne Preuss’s commentary and two community discussions.","Coffeedant did not test this machine. Brown’s temperatures describe his five-ounce coffees and specific cups. The store and household tastings used different coffees and cannot settle which machine makes a better cappuccino."],
  video: "ECS Coffee demonstrates the C9 screen and drink preparation on a Canadian retail sample. Use the US 15739 list for accessories.",
};

const miele: Copy = {
  title: "Miele CM 7750 CoffeeSelect Review – Are Three Bean Hoppers Worth $1,500 More?",
  description: "The CM 7750 can remember a different bean for each person’s espresso. One grinder serves all three hoppers. See when the CM 6360 or JURA J8 twin makes more sense.",
  sku: "US CM 7750 CoffeeSelect, Obsidian Black, material 11106260, 120 V",
  verdictLabel: "Three open bags, all in regular use",
  verdict: "I’d pay the extra $1,500 over Miele’s CM 6360 if one person wants espresso from a favorite blend, another wants darker beans in a cappuccino and both switch to decaf every evening. The CM 7750 can remember those decisions down to the drink and the person. For the occasional evening coffee, I’d buy the 6360 and use its ground coffee drawer.",
  assessment: "One grinder serves all three containers. If your espresso needs a finer grind than your breakfast coffee, you have to find a setting both beans like. A JURA J8 twin gives up the third container in exchange for a second grinder.",
  note: "I’d start with the dates on the last three bags you opened. How many were in use at the same time, and how many sat around waiting for the first one to run out?",
  facts: [
    ["US identification","CM 7750 CoffeeSelect, 11106260, Obsidian Black"],
    ["Dimensions","12¼ in wide, 16⅝ in high, 17⅝ in deep"],
    ["Bean containers","150 g, 210 g and 180 g, totaling 540 g"],
    ["Grinder","One adjustable conical grinder"],
    ["Water and milk","2.2 L tank and 0.7 L glass milk flask"],
    ["Coffee grounds","Up to 16 servings"],
    ["Personalization","Ten profiles and bean assignments by drink"],
  ],
  answers: [
    ["Can two people choose different beans for the same drink?","Yes. Save an espresso in each profile and assign its beans separately."],
    ["Can each bean have its own grind?","One slider inside the door sets the grind for every container."],
    ["Will decaf stay separate?","The beans sit apart. Miele warns that traces of regular coffee can remain in the grinder and brew chamber."],
    ["What sets the price gap?","Miele US listed the 7750 at $4,499 and a CM 6360 at $2,999 on December 15, 2026."],
    ["Can it make two lattes at once?","Yes, two portions of the same order. Use separate cycles if the cups require different beans or different amounts of milk."],
    ["Does it clean itself?","A cartridge takes care of scheduled descaling. The milk flask, tray, cup sensor and brew unit still need attention."],
  ],
  bestFor: ["You switch beans more than once before lunch","Two people want different versions of the same drink","You have space above the machine for three regular refills"],
  avoidIf: ["Your only second coffee is an occasional decaf","The beans you alternate require very different grind settings","You need a separate grinder and brew path for each coffee"],
  pros: ["A drink can call up its own beans in each profile","Two matching milk orders can share a cycle","A removable brew unit gives access for a weekly rinse"],
  cons: ["Changing the grind affects every recipe","AutoDescale requires a replacement cartridge","The US price gap buys little for a one-bean kitchen"],
  sources: [
    ["Miele USA, CM 7750 CoffeeSelect 11106260","https://www.mieleusa.com/product/11106260/countertop-coffee-machine-cm-7750-coffeeselect-obsidian-black","US model, CM Touch, OneTouch for Two, CupSensor and the December 15, 2026 direct price."],
    ["Miele CM 7750 operating instructions, US and Canada","https://media.miele.com/downloads/02/07/02_7CED8D23BC481FD1BBE514E02AE60207.pdf","M.-Nr. 12 921 051. Pages 27–29 explain bean assignments and carryover, page 43 the shared grind and pages 59–79 the cleaning schedule."],
    ["Abt, Miele 11106260","https://www.abt.com/Miele-CM-7750-CoffeeSelect-Obsidian-Black-Countertop-Coffee-Machine-11106260/p/167665.html","The US retailer’s model and $4,499 price corroborated Miele’s display at the time of review."],
    ["Arne Preuss at Coffeeness, CM 7750 review","https://www.coffeeness.de/en/miele-cm-7750-review/","His account describes the latte macchiato layers and the grinder design. No quantitative carryover test."],
    ["Seattle Coffee Gear, CM 7750 Crew Review","https://www.youtube.com/watch?v=KC17QB6hszs","Retailer demonstration of bean choices, preparation and service access."],
    ["Miele USA specification sheet 11106260","https://media.miele.com/downloads/n-/us/FS_11106260_USE_US-en-US.pdf","Dimensions, container sizes, spout range, ten profiles and US electrical rating."],
    ["Seattle Coffee Gear roundup, April 8, 2022","https://www.seattlecoffeegear.com/blogs/scg-blog/video-roundup-4-8-2022","Publication context for the same video, counted as one demonstration."],
    ["KitchenAid KF8 and Miele discussion on r/superautomatic","https://www.reddit.com/r/superautomatic/comments/1gs2yig/kitchenaid_kf8_vs_miele_cm7750_which_would_you/","The title says 7750 while the opening mentions 7550. The replies raise a useful question about menu complexity."],
    ["US and German availability discussion on r/Miele","https://www.reddit.com/r/Miele/comments/1r1s2kh/miele_cm7750_discontinued/","A report about the German catalog cannot settle US stock or service."],
    ["Williams Sonoma, Miele CM7750","https://www.williams-sonoma.com/products/miele-cm7750-fully-automatic-espresso-machine/","US retail presentation and price context. We used Miele’s direct figure for the comparison."],
    ["Designer Appliances, Miele CM 7750","https://www.designerappliances.com/miele-cm7750ob.html","Additional retailer cross-check on the Obsidian Black material number."],
    ["mohammaz on a first CM7750, r/superautomatic","https://www.reddit.com/r/superautomatic/comments/18w4f1m/first_superautomatic_cm7750/","An early account from someone who replaced a Breville Touch and actually filled all three hoppers."],
    ["Miele USA, CM 6360 MilkPerfection in Lotus White","https://www.mieleusa.com/product/11648190/countertop-coffee-machine-cm-6360-milkperfection-lotus-white-cm","US material 11648190. One 300 g hopper, ground coffee option, two portions and the comparison price."],
    ["JURA US J8 twin, 15658","https://us.jura.com/en/homeproducts/machines/j8-twin-diamond-black-naa-15658","Two 180 g bean containers and two separate grinders."],
    ["KitchenAid KF8, US product information","https://www.kitchenaid.com/countertop-appliances/coffee-products/espresso-machine/p.fully-automatic-espresso-machine-kf8.KES8558JP.html","Removable bean hopper and Auto Purge for occasional changes."],
    ["JURA US C9 Piano Black, 15739","https://us.jura.com/en/homeproducts/machines/c9piano-black-naa-15739","A narrower alternative with hot and lighter recipes from a single hopper."],
  ],
  shop: [1,2,"Check the CM 7750 at Miele USA","Confirm material 11106260 and the US package. Miele showed $4,499 on December 15, 2026."],
  ratings: {
    espresso: [
      "Matching a bean to a drink is easy once you find a grind the bags can share.",
      "Start with the espresso you drink black. It gives you the best chance to notice a change.",
      [2,4,12],
      ["Bean choice","An owner kept an espresso blend separate from a dark roast.","You can keep a favorite coffee out of milk drinks."],
      ["Grind","One control affects every coffee.","Try adjusting the amount of coffee for one recipe before moving the slider."],
    ],
    milk: [
      "The machine can repeat a layered drink for a pair of glasses.",
      "Check whether your two most frequent orders actually match.",
      [1,2,4],
      ["Layering","Preuss liked how the espresso settled into hot milk and foam.","Use a clear glass when adjusting portions."],
      ["Quantity","Two portions repeats the selected recipe.","Use individual profiles when one person wants less foam."],
    ],
    workflow: [
      "Choosing beans once saves a daily trip through the menus.",
      "Keep the name of each coffee accurate when you refill.",
      [2,5,8],
      ["Profile","A bean allocation can follow a saved drink within a profile.","Two espresso drinkers can share the machine without sharing the blend."],
      ["Renaming","Changing a duplicate bean name can leave drinks assigned to the original container.","Check the allocation after changing what’s inside."],
    ],
    build: [
      "The size makes sense for the storage, provided all three containers are reachable.",
      "Allow for lifting beans in and taking the brewing unit out.",
      [1,2,6],
      ["Working space","Body height is about 16.6 inches before reaching over the lid.","Try the motion with a bag over the proposed spot."],
      ["Cup sensor","The height-adjusting spout uses a removable rim sensor.","Include that sensor in the daily wash."],
    ],
    features: [
      "The cartridge can handle a job that often interrupts breakfast.",
      "Set the descaling timer for a quiet part of the night.",
      [1,2],
      ["Schedule","Miele calls for about 30 minutes with the appliance switched off.","Early risers can move the default start time."],
      ["Brewer","The maintenance table calls for weekly access to the brew unit.","Leave room for the door to open."],
    ],
    value: [
      "The CM 6360 covers paired drinks for considerably less.",
      "Price the bean changes and the care features against a typical week.",
      [1,3,13,14],
      ["Direct prices","The gap between the two Miele listings was $1,500.","Skip the upgrade if one bag lasts until the next arrives."],
      ["Alternative","JURA’s twin has a separate grinder for each of two coffees.","Decide whether the third bean or the second grind would get used more often."],
    ],
  },
  sections: {
    orientation: ["The $1,500 difference","What do you actually get above the CM 6360?","On December 15, 2026, [1|Miele USA] showed $4,499 for the CM 7750 CoffeeSelect. [3|Abt] matched that price. Miele’s [13|Lotus White CM 6360] was $2,999. Both let you put two cups under the spout, and both take ground coffee for a change of pace.","CoffeeSelect is the feature I’d use to decide between them. A couple can sit down to two cappuccinos made with the same beans on either machine. If one cup needs decaf beans, the 7750 can make the switch for you between orders."],
    setup: ["Three containers","Give the busiest coffee the biggest compartment","The [6|US data sheet] lists 150, 210 and 180 grams. I’d put the breakfast blend in the 210 g container and fill the smaller one only partway if the evening decaf lasts much longer. The total capacity of 540 g can be misleading when one bag empties twice as fast as the others.","Name each bean on screen as you load it. During the initial setup you choose drinks for the first two beans. Everything you leave unselected goes to the third. Check where your late-night order ended up before making it."],
    espresso: ["A shared grinder","What happens between regular and decaf?","Arne Preuss at [4|Coffeeness] describes an impeller that helps clear excess grounds from the slanted grinder. That’s useful for switching flavors. Miele still warns on [2|page 28 of the US manual] that traces of caffeine may reach the next cup from the grinder or brew chamber. I’d use separate equipment if keeping the two apart is essential.","There’s another consequence you can taste. One slider behind the door sets the grind for all three beans. If a change improves your straight espresso, try the breakfast coffee again before you go any finer. Miele calls for one step at a time with a coffee in between."],
    milk: ["Two cups or one","The difference between DoubleShot and two portions","For two matching latte macchiatos, set one glass under each outlet and choose two portions. Preuss particularly liked the layers of hot milk, foam and espresso on his latte macchiato. The 0.7-liter glass flask supplies milk through a hose.","For a single drink where the coffee gets lost in the milk, try DoubleShot. It grinds and brews again partway through, putting more coffee into one order. Miele leaves it off the ristretto and long black menus."],
    workflow: ["Profile setup","Give the same espresso two different beans","Save an espresso in each person’s profile. In Settings, choose Type of beans, pick the bean and tap Change allocation. Select the profile, then the espresso you want it to use. Do the same for the next person with the other blend.","Here’s the detail I’d write down for whoever refills the machine. When two containers hold identical beans, Miele says to give them exactly the same name. If you later rename one for a different bag, assign drinks to it again. Otherwise the old name keeps getting the orders."],
    build: ["Cabinet fit","Measure with the coffee bag in your hand","The US Obsidian Black model is material 11106260. Its body measures 12¼ inches across and 17⅝ inches deep. Beneath an 18-inch cabinet, the listed 16⅝-inch height leaves barely 1⅜ inches above the machine. Try tipping a bag into that gap.","Watch [5|Seattle Coffee Gear’s walkthrough] for the space the open machine takes up. Leave room for the door and access to the removable brew unit as well as a spot for the milk flask. CupSensor adjusts the dispensing height for a cup underneath."],
    features: ["Changing beans by hand","Where a second grinder beats a third compartment","A [14|JURA J8 twin] keeps two coffees in separate 180 g containers, each with its own grinder. That’s the one I’d try if one bag consistently needs a much finer setting. It still shares downstream brewing components.","For a change every other weekend, the [15|KitchenAid KF8] lets you lift out its hopper and purge the grinder. That’s a reasonable amount of work on a Saturday and a nuisance between breakfast orders."],
    value: ["One owner’s three bags","Would you fill all three on the first day?","[owners]","That [12|owner’s bag selection] tells me more about the value than a count of programmed drinks. Someone who wants three cappuccinos from the same roast is in a different position. Even a [8|discussion comparing the KF8 and Miele] ran into disagreement over whether the menu work would pay off.","A separate [9|conversation about German availability] led to questions about discontinuation. For a US purchase I’d check the 11106260 listing directly and ask the seller who handles service in your area."],
    ownership: ["Automatic descaling","The job I’d schedule for 4 a.m.","Four in the morning is the factory start time for AutoDescale. The machine needs about half an hour switched off during activation. Change the timer if you make coffee before an early shift. Miele estimates seven to twelve months per descaling cartridge depending on use.","The [2|care chart on page 59] is the more useful guide to evenings. It includes the water tank, grounds container, tray, milk flask, siphon and cup rim sensor in daily care. Once a week, attend to the central spout, brew unit and the space underneath it. The three bean containers have a monthly cleaning date of their own."],
  },
  owners: ["How one former Breville Touch owner filled the machine","mohammaz kept an espresso blend, a dark roast and an evening decaf ready. Making cappuccinos by hand had become enough of a chore to put them off.","The same owner liked the shots and started choosing Americanos and longer coffees in place of filter coffee. That early report leaves long-term upkeep open."],
  table: [
    "Which part of the coffee do you want to change?",
    "Miele USA prices on December 15, 2026 for the Obsidian Black 7750 and Lotus White 6360. JURA figures refer to the US 15658.",
    "Beans on hand",
    ["miele","$4,499","Switch beans between saved drinks without removing a container.","12¼ in wide","150, 210 and 180 g","One grinder, three containers","0.7 L glass flask"],
    ["cm6","$2,999","Use one regular bean and keep decaf grounds nearby.","10 in wide","300 g","One hopper plus ground coffee","OneTouch for Two"],
    ["twin","Check US price","Set up two different grind preferences.","12.2 in wide","Two 180 g hoppers","Two separate grinders","Automatic milk specialties"],
  ],
  cards: [
    "Ways to spend less time changing beans",
    "What might replace CoffeeSelect?",
    ["cm6","One regular bag","Keep paired milk drinks and spend the difference on coffee."],
    ["twin","Two different grinds","Give each of two beans a grinder of its own."],
    ["kf8","A different weekend coffee","Swap a removable hopper and use Auto Purge between bags."],
    ["jura","A narrower counter","Switch from hot espresso to a milder brew using the same beans."],
  ],
  faq: [
    "CM 7750 CoffeeSelect details",
    ["Can I use pre-ground coffee too?","Yes. The drawer takes up to two level scoops. Ground coffee makes one serving of coffee or espresso at a time."],
    ["Can it brew for a group?","The coffee pot function makes up to eight cups in succession into a suitable vessel. Check the water and grounds drawer first."],
    ["Will it fit my latte glass?","The US sheet gives an automatic spout range of about 3¼ to 6⅜ inches. Leave clearance to lift the full glass out."],
    ["What should I do with the first two cups?","Miele advises discarding them on first use to clear residues from factory testing."],
    ["Can I stop just the milk?","Tap Stop to end the current element. Cancel stops the whole drink."],
    ["How often do I grease the brew unit?","The current North American chart specifies once a year or sooner if needed, using silicone grease. Degreasing tablets follow a separate machine prompt."],
  ],
  close: ["Would I spend the difference?","If you can name the three bags and the drinks you’d assign to each of them, the CM 7750 is one of the few countertop machines that will remember the whole list.","I’d pass if the third compartment would hold a coffee you’re still looking for. The CM 6360 already does the expensive part of breakfast for two people who agree on the beans."],
  method: ["Coffeedant compared Miele’s US specification and current North American instructions with direct prices, Arne Preuss’s review, Seattle Coffee Gear’s demonstration and owner discussions.","We did not brew coffee or measure carryover. Miele’s warning establishes that traces are possible. Neither the published review nor the early owner account quantifies them."],
  video: "Seattle Coffee Gear demonstrates the CM 7750 controls and bean system. The retailer video shows how to use them and predates the current price comparison.",
};

const saeco: Copy = {
  title: "Saeco Xelsis SM7685 Review – Ask for Two Cappuccinos Before You Buy It Used",
  description: "The renewed SM7685/04 can pour two matching milk drinks. Check both cups for foam, verify the tube and compare cleanup with the Philips 5400 LatteGo.",
  sku: "Saeco Xelsis SM7685/04, US 120 V, stainless steel, Amazon Renewed (used or pre-owned)",
  verdictLabel: "Two matching milk drinks in one order",
  verdict: "I’d buy a renewed Saeco Xelsis SM7685/04 for two people who order the same cappuccino most mornings. One tap on 2x sets up both cups, right down to the amount of foam. I’d want to see it do that with real milk, or have a written return window long enough to try it at home. A machine that pulls a good espresso can still have a tired milk system.",
  assessment: "The Xelsis also lets you choose whether the milk goes in first. That control and the second cup are what I’d pay for. The Philips 5400 LatteGo is an easier machine to live with if everyone wants the same foam and nobody wants to wash a tube.",
  note: "The used-machine report that changed my buying checklist involved a Saeco that drew milk perfectly well. What went missing was the air.",
  facts: [
    ["US model","SM7685/04, stainless steel, 120 V"],
    ["Offer checked","Amazon Renewed, used or pre-owned"],
    ["Body","283 mm wide, 489 mm deep, 393 mm high"],
    ["Milk","0.6 L container, metal pickup and flexible tube"],
    ["Drinks","15 selections and eight profiles"],
    ["Storage","450 g beans, 1.7 L water and 14 spent pucks"],
    ["Grinder","Ceramic burrs, 12 positions"],
  ],
  answers: [
    ["Can it make two different drinks at once?","LatteDuo repeats one recipe for two cups. Make separate orders if the second person wants a different milk ratio."],
    ["Which Xelsis is this?","Look for SM7685/04 on the US rating plate. The Xelsis Deluxe and Suprema have different screens and menus."],
    ["Is the Amazon machine new?","The US offer checked on December 15 was Amazon Renewed. It is used or pre-owned. Verify the individual seller’s terms."],
    ["Does it let me put espresso in first?","Yes. Coffee Equalizer can save milk and coffee order along with milk volume and foam."],
    ["How does it compare with Philips LatteGo?","The Xelsis gives you more control of milk texture. The 5400 has two washable milk parts and no tube."],
    ["What can a hot water demo miss?","Water flow tells you little about air entering the milk. Ask to see frothed milk and a pair of matching drinks."],
  ],
  bestFor: ["Two people usually order matching cappuccinos","You like a flatter white coffee and a much foamier latte macchiato","You can verify the condition and return terms before ordering"],
  avoidIf: ["You drink mostly espresso and rarely attach milk","The seller cannot identify the exact unit or confirm returns","You want a milk system that comes apart in two pieces"],
  pros: ["Two matching milk drinks from one selection","Saved settings include foam and pour order","Front access to water and spent coffee"],
  cons: ["A weak frother can go unnoticed during a coffee-only demonstration","The internal frother comes apart for a weekly wash","A renewed machine’s earlier care can be hard to establish"],
  sources: [
    ["Philips USA support for Saeco SM7685/04","https://www.usa.philips.com/c-p/SM7685_04/xelsis-super-automatic-espresso-machine/support","Exact North American support record, care products and instructions for the reviewed machine."],
    ["Saeco Xelsis North American user manual","https://dam.versuni.com/m/4ffb9cb27d05f06a/original/User-Manual-Philips-Xelsis-Super-automatic-espresso-machine.pdf","English pages 12–19 cover 2x, pre-ground coffee, saved drinks, cleaning and lubrication."],
    ["Philips Encompass, SM7685/04 parts","https://philips.encompass.com/model/SAESM7685%7C04","Milk tube, carafe and two connector revisions distinguished by serial number. A listing does not guarantee supply."],
    ["Seattle Coffee Gear legacy refurbished product link","https://www.seattlecoffeegear.com/products/saeco-xelsis-sm7685-superautomatic-espresso-machine-stainless-steel-certified-refurbished","The old SM7685 address returned a titanium SM7684 page on December 15. Excluded from price and warranty comparisons."],
    ["Seattle Coffee Gear refurbished SM7685 guide","https://www.seattlecoffeegear.com/pages/product-resources/saeco-xelsis-sm7685-superautomatic-espresso-machine-stainless-steel-certified-refurbished-product-guide","Retailer illustration of expected milk equipment. Confirm actual contents separately for the renewed US offer."],
    ["James Brains at Brains Report, July 25, 2020","https://brainsreport.com/2020/07/25/saeco-xelsis-espresso-machine-review/","Household Xelsis report covering about 1,500 shots. He preferred espresso and served milk drinks to others."],
    ["Seattle Coffee Gear Xelsis Crew Review, October 2018","https://www.youtube.com/watch?v=yNaPPvjBDsU","Retailer demonstration of the original generation, Coffee Equalizer and milk preparation."],
    ["Saeco, current Xelsis family","https://saeco.com/xelsis/","Identifies the newer Deluxe and Suprema by display size. Menus and markets vary."],
    ["Shanksworthy73 on r/superautomatic","https://www.reddit.com/r/superautomatic/comments/14u3uow/saeco_xelsis_honest_feedback_wanted/","An owner’s experience with milk texture and maintaining the brewer, with European model context."],
    ["stumbledotcom on the Philips 5400 and Xelsis","https://www.reddit.com/r/superautomatic/comments/18j8h9l/philips_5400_or_saeco_xelsis_for_130_more/","An owner who used both describes the difference in foam options and cleanup."],
    ["DarkSide-TheMoon on buying an SM7685","https://www.reddit.com/r/superautomatic/comments/17v48z1/just_ordered_the_saeco_xelsis_sm7685_1375_after/","A buyer comparing a local model with an imported Suprema raises the warranty question."],
    ["Npitt64 at Coffee Forums, April 2021","https://www.coffeeforums.com/threads/help-please-saeco-xelsis-sm7685-milk-frothing-issues.20480/","Used SM7685 produced liquid milk without foam. A later update attributed it to a restricted air path."],
    ["Philips Saeco SM7685/04 specification sheet","https://www.documents.philips.com/assets/20220419/5db8739f21164ffeaa5cae7c00ef6d44.pdf","Dimensions in width, depth and height order, 15 drinks, LatteDuo, eight profiles and adjustable milk sequence."],
    ["Philips US 5400 LatteGo EP5447/94","https://www.documents.philips.com/assets/20220428/29cfa4cc805040418ff3ae8500f2357f.pdf","Four profiles plus guest, 12 selections, 1.8 L tank and dishwasher-safe LatteGo."],
    ["Gaggia US Cadorna Milk","https://www.gaggia-na.com/products/gaggia-cadorna-milk","Four profiles, separate milk jug and automatic cappuccino. December 15 manufacturer price."],
    ["Gaggia US Cadorna Prestige","https://www.gaggia-na.com/products/gaggia-cadorna-prestige","Integrated carafe and 15 choices on the current US listing."],
    ["Arne Preuss at Coffeeness, Xelsis review","https://www.coffeeness.de/en/saeco-xelsis-review/","Shows the Coffee Equalizer interface on an SM7684/04. Its sample cannot establish the condition or performance of an SM7685/04."],
    ["Philips EP5447/94 LatteGo milk assembly","https://www.documents.philips.com/assets/20210529/f47257935b5e4251a48bad370087a1d6.pdf","Philips describes the two-piece milk system and lack of tubing."],
    ["Miele USA CM 7750 CoffeeSelect","https://www.mieleusa.com/product/11106260/countertop-coffee-machine-cm-7750-coffeeselect-obsidian-black","Three bean containers provide a different way to serve households that change roasts."],
  ],
  shop: [3,1,"Check US SM7685/04 parts","The Amazon offer is Renewed, used or pre-owned. Check the seller’s coverage, accessories and return deadline."],
  ratings: {
    espresso: [
      "The original Xelsis earned praise for body over extended household use.",
      "A fresh espresso is a useful starting point when checking a renewed unit.",
      [2,6],
      ["Taste","James Brains liked the balance of bitterness and body.","Try a familiar bean before judging a seller’s grinder setting."],
      ["Second cup","A 2x order runs two grinding cycles.","Listen for both before assuming a weak second cup is normal."],
    ],
    milk: [
      "LatteDuo and adjustable foam are the strongest reasons to seek this model.",
      "Check the frother while a return is still straightforward.",
      [2,10,12,13],
      ["Control","Milk quantity and foam have separate adjustments.","Compare two texture settings at the same volume."],
      ["Condition","A used SM7685 drew milk but produced no foam.","Check a milk-only serving before adding coffee."],
    ],
    workflow: [
      "Two drinks in one order save a trip to the screen.",
      "The benefit drops if everyone drinks something different.",
      [2,7,13],
      ["Matching orders","One recipe supplies both cups.","Use the paired function for the breakfast regulars."],
      ["Different orders","Eight profiles keep personal adjustments.","Make a second selection for a different milk ratio."],
    ],
    build: [
      "Water and grounds are easy to reach from the front. The chassis takes considerable depth.",
      "Measure the counter and identify the milk connectors before delivery.",
      [3,5,13],
      ["Body","The 489 mm dimension is front to back.","Allow space for the plug as well."],
      ["Connectors","Philips lists versions by serial number.","Check the plate before ordering a missing piece."],
    ],
    features: [
      "Pour order makes it possible to change how a layered drink comes together.",
      "Use a clear cup and compare milk first with espresso first.",
      [2,7,13],
      ["First screen","Strength and liquid amounts have their own sliders.","Match one favorite cup size before saving."],
      ["More controls","The second screen adds options including foam for milk drinks.","Save the successful version to a named profile."],
    ],
    value: [
      "A returnable example with complete milk parts is worth more than a low asking price alone.",
      "Price missing pieces and routine cleaners before comparing a new machine.",
      [1,3,4,12],
      ["Listing","A former SM7685 retailer link now displays a different model.","Check the plate and seller’s description together."],
      ["Risk","An espresso-only demonstration misses a failed frother.","Check the feature you would pay extra for."],
    ],
  },
  sections: {
    orientation: ["Buying the right Xelsis","A stainless SM7685/04 and a familiar-looking listing","The [1|Philips USA support record] is for the Saeco Xelsis SM7685/04. The US Amazon offer checked on December 15, 2026 carried the same code and an Amazon Renewed label. Treat it as used or pre-owned. Check the written coverage and what it costs to send the machine back.","Even a good-looking link can lead to another Xelsis. An [4|older Seattle Coffee Gear address] for a refurbished SM7685 displayed a titanium SM7684 when we checked. I’d disregard any price or warranty copied from that page."],
    setup: ["The acceptance check","Start with cold milk and two identical cups","With the machine cleaned and ready, place the metal pickup in refrigerator-cold milk and connect the flexible tube behind the little door at the spout. Try frothed milk alone first. You want to see foam building in the cup as well as milk flowing.","Then put two identical cups side by side. Choose Cappuccino, select 2x and start. The [2|Saeco manual] describes two grinding cycles in sequence. Let the full order finish and look at both cups before taking either away. Are both getting coffee and a cap of foam?","If a cup comes out nearly empty or the milk stays flat, document it for the seller. I’d settle a return or service claim before attempting a repair."],
    espresso: ["A single shot first","Taste the espresso before you add the foam","[6|James Brains] reported about 1,500 shots with an Xelsis. He liked the body and slight bitterness of the espresso. He usually left the milk drinks to his guests. That makes his account more useful for judging the coffee than comparing cappuccino textures.","On a used machine, take a picture of the grinder position before changing anything. Adjust one step while it runs and make two or three drinks before judging the difference. Eight personal profiles share that one grinder."],
    milk: ["Milk texture","A flat white and a cappuccino can share a cup size","Start by setting coffee and milk volumes on the first screen. The arrow on the right brings up the other adjustments. Keep the amount of milk fixed and try a lower foam level. Then change the order so the espresso lands in the glass first. Save the version you like.","The [13|SM7685/04 specification] confirms that foam amount and pour order are separate controls. [17|Arne Preuss] describes the sliders on a related SM7684/04. For a look at the original generation in use, [7|Seattle Coffee Gear] walks through the Coffee Equalizer."],
    workflow: ["Matching orders","What LatteDuo can do for two people","A shared cappuccino recipe is the ideal case. The machine works through the two portions without sending you back to the menu. You can put the milk away after the pair is done.","If one person wants a little foam and the other wants a tall latte macchiato, make a drink from each profile. For that routine, the saved adjustments are doing the work. You could leave 2x untouched for weeks."],
    build: ["Secondhand parts","Check the metal pickup as carefully as the screen","Check the [5|retailer’s equipment list] against the actual offer. Look for the milk container, rigid pickup, flexible tube, internal frother and its connections. Ask for a photograph of the rating plate. The [3|Philips parts catalog] lists two generations of milk tube connector with a serial-number change between them. A photo of the silver front won’t tell a parts supplier which to send.","At 489 mm deep, the Xelsis takes up just over 19 inches of counter before allowing for a cord. Water and grounds come out at the front, which helps under cabinets. You’ll still need space for the 450 g bean hopper above and the milk container alongside."],
    features: ["Philips and newer Saecos","What changes with LatteGo or Xelsis Deluxe?","The [14|Philips 5400] has four profiles plus a guest setting. Its [18|two-piece LatteGo] goes to the sink without a length of tubing following it. I’d choose that for one regular latte a day. I’d choose the SM7685 for a family that changes milk texture or serves drinks in pairs.","The [8|Xelsis Deluxe] has a five-inch color touchscreen. The Suprema has a 7.84-inch screen. If a seller shows the larger display, get the actual product code. A [11|buyer weighing an imported Suprema] raised a fair question about warranty coverage outside its home market."],
    value: ["What a used machine can hide","A warm cup of milk can still be a failed test","[owners]","[12|Npitt64 bought a lightly used SM7685] that delivered warm milk with almost no foam. Cleaning and descaling hadn’t solved it. The owner later reported an obstruction in the air path. One repair story tells us what to check, without telling us how often that problem occurs.","The [10|former 5400 owner’s comparison] makes the choice clear. If a seller can’t demonstrate working foam or offer a practical return, I’d rather order a simpler machine with dependable coverage."],
    ownership: ["After the last cup","Three cleaning routines behind the steam puff","The burst of steam right after a milk drink rinses the internal frother. At the end of the day, wipe the metal tube, place it in its holder and select HygieSteam from Clean. Once a week, take the internal frother apart and rinse it under the tap. Saeco keeps that part out of the dishwasher.","Once a month, the [2|maintenance chart] calls for Deep Milk Clean with milk circuit cleaner. The removable brew group has its own weekly rinse and monthly cleaning program. Ask when the previous owner last did those jobs before deciding which supplies to order. A [9|second owner] singled out taking the brewer out for cleaning as a chore."],
  },
  owners: ["Two owners on the extra work behind the foam","stumbledotcom went from a Philips 5400 to an SM7685. They preferred the Xelsis for milk drinks and valued changing texture and pour order despite the extra maintenance.","Shanksworthy73 liked the silky froth but tired of cleaning and lubricating the brew group. The account also discusses European versions, so its software comments may not apply to a US machine."],
  table: [
    "A renewed Xelsis or a simpler automatic?",
    "US SM7685/04 and Philips EP5447/94 specifications. Gaggia’s US store price was checked December 15, 2026. Compare seller coverage on the same day.",
    "Water",
    ["saeco","Renewed, check price","Order two matching cappuccinos and set the foam level.","283 mm wide","1.7 L","Eight profiles","Tube and internal frother"],
    ["philips","Check US price","Make the last trip to the sink easier.","246 mm wide","1.8 L","Four profiles plus guest","Two-piece LatteGo"],
    ["milk","$849 at Gaggia","Keep automatic cappuccino with fewer menu choices.","10.2 in wide","1.5 L","Four profiles","External Capp-in-Cup jug"],
  ],
  cards: [
    "When I’d choose another machine",
    "What matters after breakfast?",
    ["philips","Less washing up","Take the two-piece milk attachment off and rinse it."],
    ["milk","Simple cappuccino orders","Use the separate jug for a short list of milk drinks."],
    ["prestige","A docked milk supply","Fit the carafe to the machine instead of running a hose across the counter."],
    ["miele","Different beans for each cup","Assign one of three beans to a saved coffee if switching roasts takes priority."],
  ],
  faq: [
    "Questions for an SM7685 owner",
    ["Can I use the milk carton directly?","Yes. The manual allows the metal pickup to go into a regular milk carton. Keep the milk cold and clean the tube afterward."],
    ["Can 2x make two decafs from ground coffee?","Use one scoop for one serving at a time. The pre-ground option disables strength adjustment and paired servings."],
    ["Can it dispense hot water?","Select Hot water under Drinks, adjust the volume and press Start/Stop."],
    ["Will a tall glass fit?","The adjustable outlet runs from 75 to 148 mm. Leave a little extra space to remove a full glass."],
    ["How often do I grease the brew group?","Saeco recommends every four months at one to five drinks a day, every two months at six to ten, and monthly above ten."],
    ["Can I just drop in a fresh AquaClean filter?","Prepare and activate each new filter in Settings. A machine with an unknown filter history may prompt you to descale first."],
  ],
  close: ["My condition for buying the Xelsis","I’d take the renewed SM7685 if both cappuccinos come out properly, the milk hardware is complete and the return terms give me time to check it. There’s real pleasure in sitting down to breakfast at the same time.","For one latte and one black coffee, I’d be just as happy to wash the two LatteGo pieces and get on with the day."],
  method: ["We used Philips USA’s SM7685/04 records, Saeco’s North American instructions and the parts catalog. James Brains supplied the long household account. We also compared reports from a former 5400 owner and a buyer of a used SM7685.","Coffeedant did not operate the renewed machine. The two-cup check is our recommendation. A seller’s demonstration cannot establish the remaining life of the grinder or frother."],
  video: "Seattle Coffee Gear shows the original Xelsis controls and milk workflow. Its demonstration predates the current renewed offer.",
};

export function applyAuto09(review: Review): Review {
  if (review.slug === route('jura')) return refresh(review, 'jura', jura);
  if (review.slug === route('miele')) return refresh(review, 'miele', miele);
  if (review.slug === route('saeco')) return refresh(review, 'saeco', saeco);
  return review;
}
