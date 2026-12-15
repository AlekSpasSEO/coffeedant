import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], Triple, Triple];
const catalog = {
  prestige: ['gaggia-cadorna-prestige', 'Gaggia Cadorna Prestige Over Ice'],
  plus: ['delonghi-dinamica-plus-ecam38085sb', 'De’Longhi Dinamica Plus ECAM38085SB'],
  giga: ['jura-giga-6', 'JURA GIGA 6'],
  barista: ['gaggia-cadorna-barista-plus-ri9603-47', 'Gaggia Cadorna Barista Plus'],
  milk: ['gaggia-cadorna-milk', 'Gaggia Cadorna Milk'],
  magenta: ['gaggia-magenta-prestige-ri8702', 'Gaggia Magenta Prestige'],
  accademia: ['gaggia-accademia-ri9781-01', 'Gaggia Accademia'],
  prev: ['delonghi-dinamica-plus-ecam370', 'De’Longhi Dinamica Plus ECAM370'],
  magnifica: ['delonghi-magnifica-plus', 'De’Longhi Magnifica Plus'],
  eletta: ['delonghi-eletta-explore-ecam450', 'De’Longhi Eletta Explore'],
  evo: ['delonghi-magnifica-evo', 'De’Longhi Magnifica Evo'],
  j8: ['jura-j8-twin', 'JURA J8 twin'],
  g10: ['jura-giga-10', 'JURA GIGA 10'],
  z10: ['jura-z10', 'JURA Z10'],
  cm7: ['miele-cm7750-coffeeselect', 'Miele CM 7750 CoffeeSelect'],
} as const;
type Option = keyof typeof catalog;
type Route = 'prestige' | 'plus' | 'giga';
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
  const ownerId = 'value-reddit-title';
  const ownerBlock = '<aside class="review-community-evidence" aria-labelledby="' + ownerId + '"><h3 id="' + ownerId + '">' +
    ownerTitle + '</h3><ul>' + ownerItems.map(item => '<li>' + item + '</li>').join('') + '</ul></aside>';
  const [faqTitle, ...faq] = copy.faq;
  const [finalTitle, ...finalVerdict] = copy.close;
  const [disclosure, limitation] = copy.method;
  const table = comparisonTablesHtml(catalog[key][1], options, caption, { heating: heading });
  const sections = review.article.sections.map(section => {
    const set = (eyebrow: string, title: string, html: string) => ({ ...section, eyebrow, title, html });
    if (section.id === 'comparisons' || section.id === 'compare') return set('Model comparison', question, table);
    if (section.id === 'recommendations' || section.id === 'related') return set(cardLabel, cardTitle, recommendationCardsHtml(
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
      { label: 'Read the North American manual', href: sources[helpRef - 1].href, note: copy.sku },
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


const prestige: Copy = {
  title: "Gaggia Cadorna Prestige Over Ice Review – A Second Grind Helps the Coffee Stand Up to Ice",
  sku: "North American Cadorna Prestige Over Ice, Moonlight Grey, 110–120 V",
  description: "The 15-drink Prestige has a Coffee Boost option for iced coffee. See what changes when hot drinks come first and whether the carafe earns its extra care.",
  verdictLabel: "For iced coffee and hot milk in the same kitchen",
  verdict: "I’d buy the Gaggia Cadorna Prestige Over Ice for a couple who order a strong iced coffee and a cappuccino most mornings. Coffee Boost grinds twice for one glass, and the removable carafe handles the hot milk. If you usually make two iced coffees together, there’s a catch. Turning on Boost takes away the two-cup option.",
  assessment: "The useful addition on this Prestige is the second grind behind a single iced drink. It gives you another way to keep the flavor as the ice melts. I’d spend less on the Cadorna Milk if the carafe will only ever come out for hot cappuccinos.",
  note: "I compared the North American Over Ice instructions with the earlier Prestige booklet, especially the two-cup exceptions and the notes on changing drink temperature.",
  facts: [
    ["Version","North American Cadorna Prestige Over Ice, 110–120 V. Look for Over Ice on the menu"],
    ["Drink selection","15 choices, including cortado, flat white, XL cappuccino and Over Ice"],
    ["Iced coffee","Lower brewing temperature and slower flow. Optional Coffee Boost grinds twice"],
    ["Milk","0.6 L detachable automatic carafe with a swing-out spout"],
    ["Controls","Four profiles, five aroma strengths, three coffee temperatures and 10 ceramic grinder settings"],
    ["Capacity","1.5 L water, 10.58 oz beans and room for 10 spent pucks"],
    ["Size","10.2 inches wide, 17.3 deep and 15 high. The outlet adjusts from 2.7 to 6.1 inches"],
  ],
  answers: [
    ["How do I spot the newer Prestige?","Ask for a photo of the Over Ice selection and the electrical label. North America’s version has 15 beverages and accepts 110–120 V."],
    ["Does it brew cold coffee?","The Over Ice recipe uses cooler water and slower flow than the ordinary coffee program. You provide the ice that chills the drink."],
    ["What if the glass tastes watery?","Try aroma level 5, then try Coffee Boost with the same amount of ice. Boost grinds a second portion for a single serving."],
    ["Can two people save different orders?","Yes. You can store drink preferences in four profiles through the buttons beside the color display."],
    ["Can it make cold foam?","The carafe froths hot milk. For a chilled milk coffee, add your own cold milk to the iced drink."],
    ["Does the carafe clean itself?","Quick Clean rinses the spout when you start it. The container and suction tube still need daily washing."],
  ],
  bestFor: ["A strong iced coffee in one glass","A family sharing hot milk drinks and black coffee","Anyone who wants to keep four sets of drink choices separate"],
  avoidIf: ["You want to make two boosted drinks in one cycle","You want cold milk foam at a button press","You prefer working with a pitcher and steam wand"],
  pros: ["Two grinding cycles available for an iced serving","Separate settings for four people","Automatic milk with a removable carafe","Low espresso shelf and clearance for a taller glass"],
  cons: ["Boost limits you to one serving at a time","Brewing temperature can carry over between recipes","The carafe comes apart for weekly cleaning","Full glasses and rinses use up a 1.5 L tank quickly"],
  sources: [
    ["Gaggia North America Cadorna Prestige","https://www.gaggia-na.com/products/gaggia-cadorna-prestige","US menu, voltage, outlet clearance, capacities, profiles and December 15 price."],
    ["Gaggia Cadorna Prestige and Over Ice","https://www.gaggia.com/automatic-machines/cadorna-prestige/","The maker describes the lower temperature and reduced flow of the iced program."],
    ["Cadorna Prestige Over Ice US and Canada manual","https://www.gaggia.com/app/uploads/2024/10/6420-010-22622-MANUAL-GAG.-CAD.-PRESTIGE-OVERICE-EN-FR-120US-Rev-00.pdf","Pages 18–19 cover temperature changes. Pages 23–24 explain Coffee Boost and profiles. The cleaning chart separates the carafe jobs."],
    ["Arne Preuss at Coffeeness, February 2026","https://www.coffeeness.de/en/gaggia-cadorna-prestige-review/","Comments on the milk-first sequence of the latte macchiato and the swing-out spout."],
    ["Whole Latte Love Cadorna Prestige walkthrough, October 2020","https://www.youtube.com/watch?v=cXpgP705LB4","A retailer demonstration of the original layout and carafe. It predates the Over Ice revision."],
    ["Gaggia North America Prestige manual selector","https://www.gaggia-na.com/pages/gaggia-cadorna-prestige-manuals","Separate links for the standard and Over Ice versions."],
    ["Original US Cadorna Prestige instructions","https://www.gaggia.com/app/uploads/2024/10/6420-010-21243-MANUAL-GAG.-CAD.-PRESTIGE-EN-FR-120US-Rev-00.pdf","Reference for the earlier drink selection."],
    ["Cadorna Prestige owner in a Gaggia comparison","https://www.reddit.com/r/superautomatic/comments/197aeam/not_a_lot_of_information_on_these_two_machines/","An owner approaching one year of use describes cleaning and expectations for milk texture."],
    ["chasejcornell on the Prestige milk outlet","https://www.reddit.com/r/superautomatic/comments/w7mfdb/gaggia_cadorna_prestige_carafe_dispensing_a_lot/","Owner question about excess water preceding milk."],
    ["TheseImpression7723 on a Prestige rinse","https://www.reddit.com/r/superautomatic/comments/113egnj","The owner reports an intermittent carafe detection issue at Quick Clean."],
    ["Gaggia North America Cadorna Milk","https://www.gaggia-na.com/products/gaggia-cadorna-milk","Capp-in-Cup system, four profiles and ten beverages."],
    ["Gaggia North America Cadorna Barista Plus","https://www.gaggia-na.com/products/gaggia-cadorna-barista-plus","Manual steam wand and six choices for black coffee and hot water."],
    ["Gaggia North America Magenta Prestige","https://www.gaggia-na.com/products/gaggia-magenta-prestige","Alternative with an integrated carafe and different controls."],
    ["Gaggia Accademia technical sheet","https://accademia.gaggia.com/app/uploads/2022/10/GAGGIA-ACCADEMIA_TECH-INFO.pdf","Integrated carafe and a separate professional steam wand on the Accademia."],
  ],
  shop: [1,3,"Check the Over Ice model at Gaggia","Gaggia North America listed $1,099 on December 15, 2026. Confirm the 15-drink version before buying."],
  ratings: {
    espresso: [
      "The iced option changes both the brew and the available dose.",
      "Test Boost before turning the common grinder finer.",
      [1,2,3],
      ["Dose","The Over Ice program offers a second grinding cycle.","Keep the same glass and compare strength."],
      ["Flow","Gaggia specifies slower delivery for Over Ice.","Give the special program a chance before pouring a hot lungo on ice."],
    ],
    milk: [
      "The attached carafe handles several coffee and milk sequences.",
      "You still have to open and wash the outlet.",
      [1,3,4,8],
      ["Sequence","Preuss singled out a milk-first latte macchiato.","Try a clear glass for layers."],
      ["Foam","One owner had modest expectations after regular use.","Try the cappuccino before retiring a favorite wand."],
    ],
    workflow: [
      "Four profiles make sharing easier, especially if orders differ in size.",
      "Group hot and iced orders where possible.",
      [1,3],
      ["Temperature","The manual describes carryover in both directions.","Use the recommended water pass when changing recipes."],
      ["Memory","The green heart saves a customized drink.","Choose the intended profile before storing it."],
    ],
    build: [
      "The narrow face leaves room for cups but hides a long body.",
      "Measure the counter depth before adding a glass.",
      [1,3,5],
      ["Body","Gaggia lists 17.3 inches front to back.","Allow room for tray removal."],
      ["Glass","The stated limit at the coffee spout is 6.1 inches.","Check the carafe outlet as well."],
    ],
    features: [
      "The 15th option gives the Prestige a second reason to buy beyond milk.",
      "Check the actual menu when comparing used listings.",
      [1,3,6,7],
      ["Revision","Gaggia offers two distinct instruction books.","Find Over Ice by name."],
      ["Two cups","Boost and preground coffee both exclude paired delivery.","Choose ordinary aroma for two servings together."],
    ],
    value: [
      "Daily iced coffee is a strong reason to pay the premium over the Milk.",
      "For mainly hot drinks, compare carafe cleaning and price.",
      [1,11,12],
      ["Lower price","The Cadorna Milk listed $250 lower.","Keep the difference for standard morning drinks."],
      ["Hand steaming","The Barista Plus includes a manual wand.","Choose it when texture control matters more than the automated menu."],
    ],
  },
  sections: {
    orientation: ["The extra recipe","Find Over Ice before you count the milk drinks","A picture of the milk carafe won’t settle which Prestige you’ve found. Look for Over Ice on the display. [6|Gaggia North America keeps two manuals] for good reason. The [7|earlier Prestige] looks familiar all the way down to its row of buttons but lacks this recipe.","For a US kitchen, check for the 110–120 V rating. The [1|current North American version] offers 15 beverages. The [5|2020 video] is still useful for seeing the milk spout move, even though it predates the iced program."],
    setup: ["An iced coffee at home","Start with six cubes and look for the little plus","The [3|US guide] shows a 90 ml factory coffee portion for Over Ice. Start with a glass half full of ice, roughly six ordinary cubes. Select Over Ice and try aroma 5. Leave room for the coffee and a splash of milk if you like it.","Next time, leave the glass and ice count alone and select the coffee cup with a plus sign. Coffee Boost grinds twice to make a more intense drink. Taste it after a few minutes when some ice has melted. That’s the comparison I’d use to decide if the extra beans are worth it."],
    espresso: ["Back to hot coffee","What to do between a cappuccino and an iced order","Gaggia slows the flow and lowers the temperature for [2|Over Ice]. It still takes ice to chill the coffee. A detail buried on pages 18 and 19 of the manual matters if two people share the machine. The first hot drink after an iced one can come out a little cooler. The reverse can happen after hot coffee or steam.","For that changeover, Gaggia suggests running the type of coffee you’re about to make in preground mode without adding grounds. Catch the water in a spare cup first. I’d group the orders by temperature for a crowd and do the switch once.","For the hot espresso itself, try an ordinary strength setting before reaching for the grinder. It has ten positions and affects everyone’s beans. Use the tool on the scoop handle while the grinder is running and move one notch at a time."],
    milk: ["The swing-out spout","Is the carafe worth another $250?","The [11|Cadorna Milk] listed at $849 against $1,099 for the Prestige at Gaggia North America on December 15, 2026. Both froth milk automatically and remember four people. On the Milk, a tube draws milk into the Capp-in-Cup attachment. The Prestige puts the pickup and dispensing spout on the jug itself.","[4|Arne Preuss] liked the way the Prestige poured milk into a latte macchiato glass before adding espresso to form distinct layers. If that’s the reason you’re here, make space in the fridge for the 0.6-liter carafe. I’d pay the premium for the attached jug and the extra drinks together."],
    workflow: ["Two drinks at breakfast","Why you might turn Boost off","At ordinary strength you can ask for a pair of iced coffees. Boost and preground mode each restrict you to one. For two big, strong iced drinks, allow for two separate orders and four rounds of grinding.","For regular orders, choose the amounts of coffee and milk you want, then use the green heart and pick a profile. Leave the family’s short cappuccino in one and the tall latte macchiato in another. The four profiles save a surprising amount of button pressing when the glasses are different sizes."],
    build: ["Cup clearance","Check the rim as well as the height","Gaggia lists clearance up to 6.1 inches under the coffee outlet. A travel mug that fits there may have a narrow opening. Swing the carafe spout out over it and check that both streams will land inside. A wide glass is a safer bet for a layered latte.","The body measures 10.2 inches across. It runs 17.3 inches deep, so leave enough counter in front to remove the wet tray without tipping it. The 1.5-liter tank handles rinses as well as coffee."],
    features: ["XL drinks","The latte glass that uses half the jug","The US recipe chart lists 300 ml of milk and 50 ml of coffee for Latte Macchiato XL. That milk amount is half the rated capacity of the carafe. Think about the second drink before you put the carton back in the fridge.","For a much shorter drink with a little milk, pick cortado. That’s easier than shrinking a tall recipe ingredient by ingredient and then having to set it back."],
    value: ["Another way to spend the money","Do you want to keep a pitcher?","For someone who enjoys controlling the foam by hand, the [12|Cadorna Barista Plus] offers a steam wand for $899 at the same check. You give up the automatic milk recipes. The [14|Accademia] has both methods for a home that genuinely needs them.","The Prestige sits in a useful spot for a household that orders different coffees all week. If you buy it only for the promise of cold milk foam, you’ll be disappointed. The iced program treats the coffee. The milk circuit still heats milk."],
    ownership: ["The jug after breakfast","Quick Clean reaches the outlet","[owners]","The [8|longer owner account] and the [10|carafe detection report] give you two things to try on a secondhand unit. Dispense frothed milk into a clear glass and make sure the machine recognizes the jug when you start Quick Clean.","The quick cycle can run with milk still in the jug. Wash the container and pickup tube daily, take the assembly apart weekly and follow the monthly deep-clean program. Gaggia specifies hand washing the carafe. The brew group has its own weekly rinse and monthly oil removal."],
  },
  owners: ["Three owners on the milk system","An owner approaching the first anniversary of purchase found cleaning manageable with Gaggia’s videos. The foam was less impressive, though they regularly used it for chai and hot chocolate.","chasejcornell described water arriving ahead of the milk. TheseImpression7723 reported that Quick Clean sometimes failed to detect the carafe just after frothing. Neither post identifies the Over Ice revision."],
  table: [
    "Which Cadorna fits the way you use milk?",
    "North American direct prices on December 15, 2026. The widths are close enough that the milk equipment should decide this one.",
    "Menu",
    ["barista","$899","Texture the milk in a pitcher.","10.2 in wide","6 choices","Four profiles","Steam wand"],
    ["milk","$849","Serve automatic cappuccinos at a lower price.","10.2 in wide","10 choices","Four profiles","Capp-in-Cup pickup tube"],
    ["prestige","$1,099","Add strong iced coffee and an attached jug.","10.2 in wide","15 choices","Four profiles and Coffee Boost","Integrated carafe"],
  ],
  cards: [
    "Other Gaggias",
    "What would you change about the carafe?",
    ["milk","A lower price","Choose the Cadorna Milk for a tube-fed frother and familiar hot drinks."],
    ["barista","A manual pour","Take over the texture and pour with the Barista Plus steam wand."],
    ["magenta","Another automatic jug","Compare the Magenta Prestige if you like the attached carafe and want a different panel."],
    ["accademia","A wand as well","The Accademia is the choice for automatic weekday drinks and pitcher practice on weekends."],
  ],
  faq: [
    "Cadorna Prestige Over Ice questions",
    ["Is this cold brew?","No. The program sends warm coffee through the spouts onto ice. It doesn’t steep the grounds in cold water."],
    ["Can I use decaf on ice?","Use the preground option for a single drink. Coffee Boost is unavailable with ground coffee."],
    ["Can I froth milk without coffee?","Yes. Select Frothed Milk and add any cocoa or chai to the cup separately. Keep the carafe for milk."],
    ["What milk does the guide recommend?","Gaggia suggests cold milk around 41°F with at least 3% protein. Start with the same milk each time you compare settings."],
    ["What if I dismiss the quick rinse prompt?","Open Clean/Setting and select Quick Clean. The same menu offers the longer milk circuit program."],
    ["Can I use a short demitasse?","Yes. Use the raised espresso tray to bring a small cup closer to the coffee outlet and reduce splashing."],
  ],
  close: ["Order the second glass before you decide","If the first coffee disappears before the last cube melts, the ordinary setting may be plenty. When you sip slowly, the option to grind twice for a single glass gives the Prestige a more persuasive advantage.","I’d take it over the Milk for someone who also wants the attached jug and the bigger milk recipes. For two standard hot drinks most days, I’d pocket the $250 difference."],
  method: ["This is a desk review of the North American Over Ice version. We checked Gaggia’s two manuals, the current product specifications, Arne Preuss’s account, a retailer demonstration and owner reports.","Coffeedant did not brew the drinks. The older demonstration and owner posts help explain the carafe but cannot establish performance or failure rates for the latest revision."],
  video: "Whole Latte Love shows the earlier Cadorna Prestige and its carafe. For the new Coffee Boost option and iced recipe, use the Over Ice guide linked below.",
};

const plus: Copy = {
  title: "De’Longhi Dinamica Plus ECAM38085SB Review – Why I’d Make the Coffee Pot Last",
  sku: "US ECAM38085SB, silver and black. Regional designation ECAM380.85.SB",
  description: "The 24-drink Dinamica Plus can serve a table, with one important pause between orders. Check the profile count and carafe on the used US offer.",
  verdictLabel: "For a mix of individual orders and shared coffee",
  verdict: "Buy the ECAM38085SB Dinamica Plus if you’d use a cappuccino machine to serve a small pot of coffee as well. Make the individual drinks first. De’Longhi calls for five minutes of cooling after the pot, long enough to leave someone waiting for a flat white. If all your orders are individual lattes and espressos, the Magnifica Plus can save you $200 at the prices we checked.",
  assessment: "The pot program makes this Dinamica Plus more interesting to me than another six icons on a screen. The six-cup setting gives you about 750 ml to share. That’s handy at the end of breakfast, though it barely covers two large travel mugs.",
  note: "I compared the US instruction book and quick guide with De’Longhi’s current listing. They disagree on the number of profiles. I’d check the machine itself if a fourth drinker needs a saved order.",
  facts: [
    ["US model","ECAM38085SB with a 3.5-inch touchscreen. The Amazon offer checked December 15, 2026 was Used, Like New"],
    ["Menu","24 recipes including Coffee Pot, 2X Espresso and iced coffee"],
    ["Coffee Pot","About 250, 500 or 750 ml. Allow five minutes afterward before the next drink"],
    ["Milk","LatteCrema Hot automatic carafe with three manual froth positions"],
    ["Profiles","US quick guide says up to three. The US store advertises up to four"],
    ["Grinder","13 positions, one bean hopper and a separate chute for ground coffee"],
    ["Water","1.8 L removable tank"],
    ["Body dimensions","9.3 inches wide, 16.9 front to back and 13.7 high"],
  ],
  answers: [
    ["How big is a six-cup pot?","About 750 ml, roughly 25 US fluid ounces. The two- and four-cup choices make about 250 and 500 ml."],
    ["Can I make two espressos instead?","Yes. The 2X Espresso option delivers about 40 ml per cup, one beneath each outlet."],
    ["Does the ECAM38085SB use Coffee Link?","Plan to save drinks from the touchscreen. The ECAM370.95.T is the older version De’Longhi specifically documents with Coffee Link."],
    ["Does the milk dial move automatically?","You turn it to Delicate, Creamy or Dense when prompted. The carafe then delivers the milk."],
    ["Can it make cold foam?","No. It makes iced coffee and uses LatteCrema Hot. The Eletta Explore has a separate cold milk system."],
    ["Is the checked Amazon offer new?","The selected US offer was Used, Like New on December 15, 2026. Confirm condition, seller and the complete carafe before ordering."],
  ],
  bestFor: ["A family serving small coffees after breakfast","Someone who wants a mix of short, long and milk drinks","A household happy to personalize at the machine"],
  avoidIf: ["You need another drink immediately after a pot","Four confirmed profile slots are a condition of purchase","You need both cold froth and cold extraction"],
  pros: ["Coffee Pot can serve several small cups","The menu brings frequent choices forward","My saves the amounts of both milk and coffee","Three milk textures from the same carafe"],
  cons: ["Five-minute pause after Coffee Pot","US product and quick guide differ on profile count","The carafe dial still needs a hand","The checked US marketplace offer was pre-owned"],
  sources: [
    ["De’Longhi US Dinamica Plus ECAM38085SB","https://www.delonghi.com/en-us/p/dinamica-plus-dinamica-plus-espresso-machine/ECAM38085SB.html?pid=0132250027","24 recipes, Smart One-Touch, 13 grinder settings, up to four profiles and December 15 price."],
    ["De’Longhi US ECAM38085SB support","https://www.delonghi.com/en-us/s/ECAM38085SB","Model identity and link to the getting-started material."],
    ["De’Longhi ECAM38085SB North American instructions at ManualsFile","https://manualsfile.com/product/k4it2w2f8ed.html","US ounces and metric equivalents, the five-minute cooling interval, milk, customization and cleaning."],
    ["Lasse Torp Hansen at Lyd & Bilde, November 2024","https://www.lydogbilde.no/test/smart-hjem/4-espressomaskiner-2024/delonghi-dinamica-plus-ecam380-85-sb/","European ECAM380.85.SB in a group test with two coffees. Taste, noise, lid fit and use of My."],
    ["Tom’s Coffee Corner Dinamica Plus demonstration, February 2024","https://www.youtube.com/watch?v=qaH2Y6DCdWc","Related ECAM380.85.SB panel and carafe in the international version."],
    ["De’Longhi US ECAM38085SB quick guide","https://dls.delonghigroup.com/files/pdfmanuals/A1-57132C8682.pdf","The advanced personalization page says up to three profiles. It distinguishes temporary changes from My."],
    ["De’Longhi ECAM370.95.T","https://www.delonghi.com/en/p/dinamica-plus-ecam370.95.t-dinamica-plus-automatic-coffee-machine/ECAM370.95.T.html","Coffee Link support is documented on the older model."],
    ["Dinamica Plus control changes in r/superautomatic","https://www.reddit.com/r/superautomatic/comments/18x2kdi","MrFivePercent and gadgetrants discuss differences across the ECAM38X family."],
    ["A new ECAM380.85.SB owner asks about two coffees","https://www.reddit.com/r/superautomatic/comments/1jteui7","Awkward-Mastodon8677’s question prompted a check of the US two-cup program."],
    ["De’Longhi US Magnifica Plus ECAM32070SB","https://www.delonghi.com/en-us/p/magnifica-plus-magnifica-plus-espresso-machine/ECAM32070SB.html?pid=0132250052","18 recipes, four profiles and December 15 direct price."],
    ["De’Longhi US Eletta Explore ECAM45086S","https://www.delonghi.com/en-us/p/eletta-explore-eletta-explore-espresso-machine/ECAM45086S%2BEX%3A4.html?pid=0132250196","A separate LatteCrema Cool carafe and Cold Brew program. December 15 direct price."],
    ["De’Longhi US Magnifica Evo ECAM29084SB","https://www.delonghi.com/en-us/p/magnifica-evo-magnifica-evo-espresso-machine--automatic-milk-frother/ECAM29084SB.html","My Latte and an Over Ice recipe for a shorter list of everyday drinks."],
    ["Amazon US Dinamica Plus ECAM38085SB","https://www.amazon.com/dp/B0DQFNGWWF","B0DQFNGWWF. The selected offer was Used, Like New. Check all parts and coverage with the seller."],
    ["De’Longhi international ECAM380.85.SB","https://www.delonghi.com/en/p/dinamica-plus-dinamica-plus-automatic-coffee-maker-ecam380.85.sb/ECAM380.85.SB.html?pid=0132215485","Silver and black regional name. Use the US documents for the machine reviewed here."],
    ["ECAM38085SB instruction booklet at Williams Sonoma","https://www.williams-sonoma.com/netstorage/pdf/DeLonghi_Dinamica_Plus_Plus_ECAM38085_Manual.pdf","Second copy for menu labels and the My sequence. The technical table in this copy has a different voltage, so use the US product record and rating plate."],
  ],
  shop: [1,3,"Check the new Dinamica Plus at De’Longhi","The US direct price was $1,499.95 on December 15, 2026. The Amazon offer we checked was Used, Like New."],
  ratings: {
    espresso: [
      "There’s a useful range between a short shot and shared coffee.",
      "Compare the same beans in espresso and a longer recipe.",
      [3,4],
      ["Taste","Hansen preferred this machine’s body and flavor in his group test.","Check the taste with your own roast."],
      ["Length","The short preset is about 30 ml and Coffee about 180 ml.","A long cup can taste very different from the espresso."],
    ],
    milk: [
      "The carafe takes care of delivery after you choose the foam.",
      "Expect a turn of the dial between different milk drinks.",
      [1,3,4],
      ["Dial","The guide recommends Creamy for a flat white and Dense for cappuccino.","Watch the prompt before walking away."],
      ["Flavor","Hansen liked the result in cappuccino even with his less expensive coffee.","Try your normal beans before changing the grind."],
    ],
    workflow: [
      "Popular choices move forward and the pot serves several people.",
      "Plan for the shared coffee to come last.",
      [1,3,6],
      ["Menu","The home screen adapts to frequent orders.","Look for the name if a familiar icon has moved."],
      ["Cooling","De’Longhi requires five minutes after preparing a pot.","Serve the individual milk orders first."],
    ],
    build: [
      "The carafe, grounds bin and infuser are accessible for cleaning.",
      "Check the used machine for a complete lid assembly and pickup tube.",
      [3,4,13],
      ["Milk jug","Hansen found that the lid could sit loosely.","Lift the carafe by its body."],
      ["Access","The infuser is removable behind the tank.","Leave room to reach it."],
    ],
    features: [
      "My stores drink preferences but the two US sources differ on capacity.",
      "Ask to see the profile selection screen if you need four.",
      [1,3,6,7],
      ["Memory","The quick guide specifies three while the product page says up to four.","Verify the exact machine before relying on a fourth slot."],
      ["Controls","The ECAM370.95.T specifically supports Coffee Link.","Plan on the screen for the 380.85."],
    ],
    value: [
      "The larger menu is worthwhile if you use the extra recipes.",
      "Value the checked used offer separately from new retail machines.",
      [1,10,11,13],
      ["Lower price","The 18-drink Magnifica Plus was $200 less at De’Longhi.","Check which drinks you’d miss."],
      ["Cold coffee","For another $200 the Eletta Explore added cold extraction and cold milk.","Pick it if iced milk drinks drive the purchase."],
    ],
  },
  sections: {
    orientation: ["The shared order","How far does a six-cup pot go?","Put six little after-dinner cups on the table and the Dinamica Plus can serve the lot. Put down three 10 oz mugs and you’ll run short. The [3|ECAM38085SB guide] gives the Coffee Pot choices as roughly 250, 500 and 750 ml. Each cup on this menu represents about 125 ml.","You’re getting a lighter espresso-based coffee in a serving vessel. There’s no paper filter involved. The 750 ml pot shown in the booklet is an optional accessory on some packages, so check the box before counting on it."],
    setup: ["The five-minute wait","Serve the person who wants a latte first","If it’s your turn to make drinks for everyone, get the specific orders out of the way. Make the latte, the short espresso and any hot water. Then select Coffee Pot, choose the strength and cup count and top up both water and beans when the screen asks. Position a vessel large enough for the whole portion.","The warning at the end of section 9 matters. De’Longhi says to leave the machine to cool for five minutes after a pot before making another drink. If you need several full pots at a family gathering, I’d keep a separate batch brewer."],
    espresso: ["A short coffee first","The beans came through even in a cappuccino","In a four-machine comparison, [4|Lasse Torp Hansen] preferred the espresso from the European ECAM380.85.SB. He got a fuller texture, less burnt aftertaste with the cheaper coffee and a livelier cup with his more expensive light roast. Even the inexpensive beans came through well in a cappuccino.","I’d sample a short espresso before trying that shared pot. The short program starts around 30 ml and the regular espresso around 40 ml. If those taste right, try changing the pot strength first. There’s a single grinder for the whole menu, so moving it for one recipe changes everyone’s coffee."],
    milk: ["The dial on the lid","Why the flat white and cappuccino ask for different settings","The machine remembers drink quantities. It takes a hand to turn the LatteCrema Hot dial. De’Longhi suggests Delicate for latte, Creamy for flat white and Dense for cappuccino. Before starting a tall drink, extend the milk spout so it lands inside the rim alongside the coffee.","The [13|Amazon description] refers to a steam wand. The ECAM38085SB uses a removable automatic jug. The selected US offer on December 15, 2026 was Used, Like New. I’d check for the jug, dial lid, outlet and pickup tube in the actual package. Without them the milk menu is little use."],
    workflow: ["Two ways to change a drink","A stronger coffee today or every morning?","Use the strength and size controls on the main screen for a change that lasts one drink. The [6|US quick guide] puts lasting changes under My. Choose a profile and a recipe. Watch for Stop to appear once the minimum amount has poured, then confirm with OK.","For milk drinks the [15|programming sequence] saves coffee intensity first, then milk amount, then coffee amount. Bring the glass you intend to use. Hansen needed a couple of attempts to get the balance he wanted."],
    build: ["Room for the jug","A narrow machine with a noisy morning routine","The [1|US listing] puts the width at 9.3 inches and the depth at 16.9. The front-mounted milk jug has to come off again to go in the fridge. Hansen found the lid sat loosely, so carry it by the container.","His test unit was louder than its rivals on startup, grinding and brewing. I’d think twice about putting this machine on the wall next to a bedroom. A six-cup coffee order is an especially poor time to discover that someone’s still sleeping."],
    features: ["The version to look for","Is there room for a fourth person?","De’Longhi US advertises up to four profiles. Its ECAM38085SB quick guide says up to three. I’d want to see the profile picker on the machine before buying it specifically for four people. Smart One-Touch also moves frequently chosen drinks forward in the menu. That’s separate from having a personal place to save one.","The [7|older ECAM370.95.T] has documented Coffee Link control. Hansen lists no app control on his 380.85. On the US ECAM38085SB, expect to program your coffee at the touchscreen. [5|Tom’s walkthrough] is useful for seeing that panel before buying."],
    value: ["Six more recipes","Would you use the extra $200?","On December 15, 2026 the [10|Magnifica Plus] was $1,299.95 from De’Longhi US. Its 18 drinks already included cortado, latte macchiato and iced coffee. The $1,499.95 Dinamica Plus added choices such as Coffee Pot and Verlängerter, a longer black coffee.","I’d pay the difference for the shared pot if it comes out every weekend. For cold brew and chilled milk foam, the [11|Eletta Explore] made a stronger case at $1,699.95. Compare those new-machine prices separately from a used offer and its return terms."],
    ownership: ["After the last cappuccino","What a secondhand demonstration should include","[owners]","Ask the seller to show a milk drink and the Clean cycle. For several drinks in a row, use Clean after the last one with a cup beneath the milk outlet. Return the dial to a froth setting and wipe the machine’s connection when the jug comes off.","The guide limits refrigerated storage in the carafe to two days. After more than 30 minutes out of the fridge, take the assembly apart and wash it. The removable infuser also needs cleaning at least monthly. A seller who can show these parts is more useful than a photograph of the welcome screen."],
  },
  owners: ["Two questions the front panel raises","Awkward-Mastodon8677 bought an ECAM380.85.SB and couldn’t see how to make a pair of coffees. The 2X Espresso option is easy to confuse with a single larger order.","In an ECAM38X discussion, gadgetrants noticed the move of My into Settings when comparing panels. Other contributors were comparing different suffixes and markets."],
  table: [
    "Which hot and cold drinks do you want?",
    "De’Longhi US direct prices on December 15, 2026 for new machines. The separately checked Amazon Dinamica Plus was pre-owned.",
    "Menu",
    ["magnifica","$1,299.95","Keep the everyday espresso and milk choices.","9.4 in wide","18 recipes","Single hopper","LatteCrema Hot"],
    ["plus","$1,499.95","Add Coffee Pot for the table.","9.3 in wide","24 recipes","Single hopper and Coffee Pot","LatteCrema Hot"],
    ["eletta","$1,699.95","Move from iced coffee to cold extraction.","10.25 in wide","Hot, cold and travel recipes","Single hopper and Cold Brew","Hot and Cool carafes"],
  ],
  cards: [
    "Menu choices",
    "When I’d pick another De’Longhi",
    ["magnifica","Individual orders","The Magnifica Plus covers everyday milk drinks and lists four profiles."],
    ["prev","A connected machine","Check a compatible ECAM370.95.T if you enjoy building a recipe from your phone."],
    ["eletta","A cold latte","The US ECAM45086S has a second carafe for cool foam and a separate cold extraction program."],
    ["evo","One milk order","The ECAM29084SB Evo uses the milk you pour in for My Latte and has a shorter menu."],
  ],
  faq: [
    "Dinamica Plus ECAM38085SB questions",
    ["Is ECAM380.85.SB the same name?","De’Longhi uses the dotted format internationally. US buyers should check for ECAM38085SB on the label and a US electrical rating."],
    ["Can I put decaf grounds in the machine?","Yes. Use the preground chute for a single compatible coffee. Prepare two separate cups if you’re using that option."],
    ["How soon will I taste a grinder change?","Give it at least two more cups. Move the dial a single click during grinding, then check the flow again."],
    ["Can I program a longer regular coffee?","Yes. The Coffee recipe starts around 180 ml. The instruction table allows roughly 100 to 240 ml."],
    ["Is the water spout part of the milk carafe?","No. The removable hot water spout fits the same connection. Ask whether it is included in an open-box or used package."],
    ["What can go in a dishwasher?","The guide lists the milk carafe, drip tray and tray grille. Wash the infuser separately by hand following the instructions."],
  ],
  close: ["A useful extra for a small table","If six small cups sound like your family after dinner, Coffee Pot is the extra recipe I’d spend money on. Everyone can pour at the table while the machine has its five minutes off.","If six cups means six mugs, keep the drip brewer. I’d put the savings toward beans and use the Magnifica Plus for the espresso and milk orders."],
  method: ["Coffeedant compared De’Longhi’s US product record and instructions with Lasse Torp Hansen’s regional group test, Tom’s video and owner questions. We did not test a machine or the used unit for sale.","The US guide and store disagree on profile count. The marketplace condition applies only to the offer observed on December 15, 2026."],
  video: "Tom’s Coffee Corner shows the ECAM380.85.SB. Use it to see the screen and carafe. The US ECAM38085SB documents cover serving sizes and care here.",
};

const giga: Copy = {
  title: "JURA GIGA 6 Review – Check Both Grinders Before You Order Decaf",
  sku: "GIGA 6 Aluminum US NAA 15396. JURA’s factory-refurbished reference is 15396.99",
  description: "A GIGA 6 can mix two coffees in one shot. Here’s what to try before buying, and why JURA’s $3,499 refurbished price doesn’t identify the Amazon offer.",
  verdictLabel: "For two coffees you want to blend",
  verdict: "I’d consider a JURA GIGA 6 if you’ll use both grinders to build different blends through the day. For a decaf ordered from the screen, check which hopper the recipe actually uses. Arne Preuss found his machine started with an even split. If the goal is simply to keep two bags open, I’d compare a J8 twin before buying an older GIGA.",
  assessment: "The two grinders give you a reason to choose the GIGA 6. A demonstration with both of them working gives you a reason to buy a particular one. I’d want that demonstration and a service plan before treating any price as a bargain.",
  note: "I kept the Aluminum US machine separate from JURA’s factory-refurbished listing and the UK Aluminium version. The shots and milk measurements below belong to the named reviewers.",
  facts: [
    ["US identity","GIGA 6 Aluminum NAA 15396. The checked Amazon listing names the GIGA 6 Aluminum without confirming a specific article number or condition"],
    ["Refurbished reference","JURA US 15396.99, out of stock at $3,499 on December 15, 2026. Its limited one-year warranty applies to that offer"],
    ["Grinders","Two electronically adjustable ceramic disc grinders with separate 280 g bean containers"],
    ["Brewing","Two thermoblocks, two pumps and two fluid systems. One 5–16 g brew chamber"],
    ["Milk","HP2 system at the dual spout. Separate daily cleaning on milk days"],
    ["Capacity","88 fl oz water and space for up to 20 spent portions"],
    ["Size","12.6 inches wide, 18.9 deep and 16.3 high. Listed weight 39.7 lb"],
  ],
  answers: [
    ["Can it use two different beans in one drink?","Yes. JURA describes selections in quarter steps from all left to all right. Check the setting on each saved recipe."],
    ["Will selecting decaf remove every trace of regular coffee?","No such guarantee. Both grinders feed the same brewer. Choose the decaf hopper alone and allow for some residual grounds."],
    ["Is the $3,499 GIGA 6 available?","That was JURA’s out-of-stock factory-refurbished reference on December 15, 2026. The separate Amazon US offer had no confirmed match to that refurb code."],
    ["Can it make two different orders at once?","Plan on paired servings of the selected coffee. Simultaneous coffee and milk preparation does not give each cup an independent recipe."],
    ["How do I check a secondhand machine?","Ask to see the product and maintenance counters, a coffee from each grinder and a milk drink followed by cleaning."],
    ["Does the milk system rinse itself?","Yes, 15 minutes after milk preparation. The guide still requires cleaning and dismantling the dual spout on days you use milk."],
  ],
  bestFor: ["Two roasts you’d like to combine in different proportions","A family serving a run of coffee and milk drinks","A buyer with access to JURA service and a documented machine"],
  avoidIf: ["You need strict separation between regular and decaf grounds","You mostly use one bag of beans","You need a known warranty and the seller can’t specify one"],
  pros: ["Separate grind adjustment on each side","Custom drinks can be copied and renamed","Coffee and milk can run together","Large bean and water capacity"],
  cons: ["Both grinders feed a common brewing chamber","Daily cleaning of the milk system includes the spout","A heavy cabinet and nearly 19 inches of depth","An unavailable factory-refurbished listing is a poor guide to current selling price"],
  sources: [
    ["JURA US factory-refurbished GIGA 6 Aluminum NAA","https://shopjura.com/factory-refurbished-giga-6-naa.html","15396.99. Displayed price and stock, one-year limited warranty, capacity, hardware and Wi-Fi accessory exclusion."],
    ["JURA GIGA 6 Aluminium EA 15394","https://www.jura.com/en/homeproducts/automatic-coffee-machines/giga-6-aluminium-ea-15394","International 230 V specification with 28 specialties and quarter-step blending."],
    ["JURA US product support for GIGA 6 Aluminum NAA 15396","https://us.jura.com/en/customer-care/products-support/GIGA-6-Aluminium-NAA-15396","US reference for the model number and manual."],
    ["Arne Preuss at Coffeeness, February 2024","https://www.coffeeness.de/en/jura-giga-6-review/","Default 50/50 blend on his sample, a two-grind tasting and a milk delivery estimate."],
    ["ECS Coffee GIGA 6 demonstration, November 2021","https://www.youtube.com/watch?v=SWJ49f90CTM","Retailer demonstration of coffee selection and drink preparation."],
    ["JURA GIGA 6 NAA instructions","https://us.jura.com/-/media/global/pdf/manuals-na/Home/GIGA-6/download_manual_giga_6_naa_us.pdf?hash=409862A010896633582A121B9F6A50DD&la=en","Pages 16–20 cover drinks. Page 25 covers copying and counters. Pages 28–31 cover milk care and page 43 lists US technical data."],
    ["JURA US GIGA 6 Aluminium NA 15274","https://us.jura.com/en/homeproducts/machines/giga-6-aluminium-na-15274","Earlier North American description of selectable 25% blending increments. Verify menu options on the specific unit."],
    ["A GIGA 6 owner on grinder settings","https://www.reddit.com/r/superautomatic/comments/1u727te/jura_giga_6/","Ok_Seaworthiness3634 reports different behavior at fine and medium grind."],
    ["Sarah Brandon at Finder, September 2020","https://www.findershopping.com.au/jura-giga-6-review/","Australian report on espresso and long black quality, tray access and interrupted double shots."],
    ["Owners comparing the GIGA 10 with earlier machines","https://www.reddit.com/r/superautomatic/comments/1op59c3/jura_giga_10_is_universally_hated_in_my_household/","Adorable-Price4231 preferred the GIGA 6. The thread includes a range of machines and preferences."],
    ["JURA GIGA 6 international product settings","https://us.jura.com/-/media/global/pdf/manuals-global/home/GIGA-6/download_manual_giga_6.pdf?hash=62257A7CD2D1F58485289D69DDF9C02F573AAF13&la=en","The settings table lists left and right grinder percentages for individual recipes."],
    ["JURA J8 twin US","https://us.jura.com/en/homeproducts/machines/j8-twin-diamond-white-naa-15657","Two conical grinders with two 180 g bean containers."],
    ["JURA GIGA 10 US","https://us.jura.com/en/homeproducts/Machines/giga-10-diamond-black-naa-15527","Two grinders, large bean containers and Cold Brew choices."],
    ["JURA Z10 Aluminum Black US","https://us.jura.com/en/homeproducts/machines/z10-aluminium-black-nab-15702","One-grinder alternative with hot and cold programs."],
    ["Miele USA CM 7750 CoffeeSelect","https://www.mieleusa.com/product/11106260/countertop-coffee-machine-cm-7750-coffeeselect-obsidian-black","Three bean containers for households switching between several coffees."],
    ["Amazon US GIGA 6 Aluminum","https://www.amazon.com/dp/B07QX2YPV9","B07QX2YPV9. The offer name alone does not confirm new, used or factory-refurbished condition."],
  ],
  shop: [3,6,"Check the US GIGA 6 model at JURA","Verify the article number, seller, condition and coverage. The $3,499 JURA factory-refurbished reference was unavailable."],
  ratings: {
    espresso: [
      "Two grinders let you change the beans as well as the extraction.",
      "Try each side alone before choosing a blend.",
      [2,4,7,9],
      ["Taste","Preuss found more chocolate in the finer of two shots using the same beans.","Keep the coffee constant while checking settings."],
      ["Blend","JURA describes 25% increments on the NA and EA models.","Check the screen before assuming a stored drink uses only one side."],
    ],
    milk: [
      "The dual spout can handle milk and coffee together.",
      "The equipment inside the spout also adds work at the sink.",
      [1,4,6],
      ["Service","A latte macchiato pauses so the layers can separate.","Choose the recipe before judging the speed."],
      ["Quantity","Preuss estimated around 0.2 fl oz of milk per second on his machine.","Measure once with your own glass and milk."],
    ],
    workflow: [
      "Saved copies reduce the work of serving different coffees.",
      "Name each version after the beans it uses.",
      [6,9,11],
      ["Shortcuts","The product menu offers Copy product and a custom name.","Keep the original until you like the new order."],
      ["Refills","Brandon reported that interrupted doubles sometimes failed to resume.","Top up before a round of drinks."],
    ],
    build: [
      "The capacity suits a busy kitchen if the tray is easy to reach.",
      "Check the clearance with the tray out and test both grinders.",
      [1,6,8,9],
      ["Weight","JURA lists 39.7 lb on its Aluminum refurb.","Choose a permanent spot with overhead room."],
      ["Maintenance","A GIGA 6 owner reported a grinder stalling at fine settings.","Ask for a demonstration at the grind you expect to use."],
    ],
    features: [
      "The strongest reason for this machine is its ability to use both hoppers for one recipe.",
      "Confirm the available mix controls and optional connectivity hardware.",
      [1,2,6,7],
      ["Settings","Each grinder can be adjusted electronically.","Choose a grind for each bean before blending."],
      ["App","The US refurb excludes the Wi-Fi Connect accessory.","Check the actual box for it."],
    ],
    value: [
      "An older premium automatic is difficult to price without condition and support.",
      "Compare the delivered cost with an available twin-grinder alternative.",
      [1,12,13,16],
      ["Price","The manufacturer’s $3,499 refurb was out of stock.","Ask the marketplace seller for terms in writing."],
      ["Alternatives","The J8 twin already offers separate whole-bean options.","Pay for GIGA capacity only if you expect to use it."],
    ],
  },
  sections: {
    orientation: ["Before you buy","Which GIGA 6 does the price describe?","On December 15, 2026, [1|JURA’s US factory-refurbished listing] showed $3,499 against $5,999 and said out of stock. It named the Aluminum NAA, article 15396.99, with a one-year limited warranty. That’s useful history for negotiating over an older machine.","The [16|Amazon US offer] available at our check said GIGA 6 Aluminum. It didn’t confirm that particular factory refurbishment or warranty. Ask for the label, condition, service invoice and return terms. For the US NAA machine, [3|JURA support] uses 15396. The [2|international Aluminium EA 15394] runs on 230 V."],
    setup: ["Left, right or both","Make the first coffee with one hopper","Imagine a dark roast in the left hopper and decaf in the right. [4|Arne Preuss] found the GIGA 6 he reviewed started at 50/50. A new owner who simply fills both containers could end up drinking a blend long before starting to experiment.","On the US NAA, hold a drink icon for about two seconds to open its settings. Look at the grinder choice. [7|JURA’s earlier North American description] shows quarter steps, from all left through three possible blends to all right. Check the selections on the actual machine, particularly on one with somebody else’s drinks saved.","I’d make a coffee from each side on its own first. If I liked the decaf, I’d use Copy product and name the right-hand version clearly. The [11|GIGA 6 settings table] ties grinder selection to the recipe. A hopper percentage describes the coffee mix. It won’t tell you how much caffeine reaches the cup."],
    espresso: ["What two grinders let you taste","One bag is a good way to try both sides","Preuss tried the same coffee at two nearby grind settings. The finer shot brought out chocolate and won his team’s vote. The coarser shot was brighter. [9|Sarah Brandon at Finder] liked both espresso and long black coffee enough to rethink her view of automatic machines.","A bag you know well is useful at a demonstration. Set both grinders to comparable settings and ask for identical short coffees. If one side struggles to produce a drink, a mixed order can be a poor way to find out."],
    milk: ["Two fluid systems","Why the latte macchiato pauses","Two pumps and two thermoblocks let coffee and hot milk flow together. The GIGA also knows when to keep them apart. For a latte macchiato, it dispenses milk and foam, pauses for the layers to separate and then adds the coffee.","Some of the milk settings are in seconds. Preuss estimated about 0.2 fluid ounces per second on his machine. I’d time one serving in a measuring glass at home before filling a tall glass to the brim with a new recipe."],
    workflow: ["The breakfast round","Two cups still share a recipe","Choose 2 x Espresso for a pair of matching shots. For one regular and one decaf, use the two individual drinks you saved. That way you know which grinder each order calls for.","Brandon sometimes ran out of beans or water in the middle of a double and found her machine didn’t resume after a refill. Check both hopper levels as well as the water before starting a run of coffees."],
    build: ["A permanent spot","Leave room to lift the grounds bin","The US factory-serviced listing gives a weight just shy of 40 lb. Add 2.6 liters of water and two lots of beans and this is a machine I’d want to leave in place. Check the listed 18.9 inches of depth against the counter with room for the tray to slide forward.","Brandon found getting the grounds container out more awkward than sliding out the tray. That distinction matters after a few rounds of drinks. [6|The North American manual] puts the maximum at 20 portions."],
    features: ["Recipe counts","Why one page says 16 and another says 28","JURA’s US refurbished specification counts 16 individually programmed specialties. The EA listing gives 28 specialties and includes paired drinks. I wouldn’t budget for a particular recipe on the strength of either total. Ask the seller to scroll through the selection on the actual machine.","I’d also ask to see the product and maintenance counters. Page 25 of the NAA instructions lists both, along with the software version. Match the numbers with the service receipts. A counter can tell you that cleaning cycles ran, but it can’t show how well the owner washed the milk parts."],
    value: ["Two bags or a blend","When a J8 twin is enough","The [12|J8 twin] already offers two grinders and holds 180 g on each side. The GIGA 6 holds 280 g in each and has the dual fluid system. For two people who make a drink each before work, I’d take the smaller hoppers quite happily. They give you less incentive to leave a lot of coffee sitting out.","For someone regularly serving a table, the GIGA’s capacity starts to pay. I’d price the machine, immediate servicing and missing parts together. If the total gets close to a [13|GIGA 10] with coverage, its cold brew recipes make the newer machine worth a look."],
    ownership: ["The evening cleanup","The rinse you hear is only the first job","[owners]","After a milk drink the GIGA automatically rinses the milk system 15 minutes later. Leave a container under the outlet. On every day you use milk, JURA also requires the milk cleaner program and disassembly and rinsing of the dual spout. The [6|instructions on pages 28–31] show where the separate pieces go.","For a used unit I’d watch this routine before paying. A missing connector or worn milk part can be easy to overlook in a demonstration that stops at black coffee."],
  },
  owners: ["A grinder check and a reason to try the controls","Ok_Seaworthiness3634 described recurring stalls on fine and very fine settings. A medium setting worked with their medium roast. That didn’t establish the cause of the problem.","In a discussion about the successor, Adorable-Price4231 still preferred the GIGA 6. Spend a minute copying a recipe on the display before assuming a newer screen will suit you better."],
  table: [
    "Which two-grinder JURA would I buy?",
    "US specifications. The GIGA 6 figures refer to the NAA model. Verify condition and coverage for every individual listing.",
    "Beans per side",
    ["j8","Check US price","Keep two roasts available in a smaller machine.","12.2 in wide","180 g","Two conical grinders","Sweet foam choices"],
    ["giga","Check condition","Serve a crowd and make your own blends.","12.6 in wide","280 g","Two ceramic disc grinders","Coffee and milk can run together"],
    ["g10","Check US price","Add a dedicated cold extraction menu.","12.6 in wide","280 g","Two ceramic disc grinders","Cold Brew milk recipes"],
  ],
  cards: [
    "Other bean routines",
    "What do you want in the second hopper?",
    ["j8","Regular and decaf","For ordinary daily switching, the J8 twin has smaller hoppers and two grinders."],
    ["g10","A second roast for cold brew","The GIGA 10 adds cold recipes while keeping two large bean containers."],
    ["z10","Just one favorite coffee","Choose a Z10 if hot and cold drinks matter more than holding a second bag."],
    ["cm7","Three different coffees","Miele CoffeeSelect can switch between three whole-bean containers."],
  ],
  faq: [
    "JURA GIGA 6 questions",
    ["Does it accept preground coffee?","Yes. The separate ground coffee funnel can serve occasional decaf while both hoppers hold other beans."],
    ["What happens if a guest wants a longer coffee?","While a drink runs, use the touchscreen or Rotary Switch to adjust the amount for that serving. For a permanent change, open Product settings and save it."],
    ["How is an Americano different from a very long espresso?","The GIGA adds hot water separately to the coffee. The amount of extra water is a recipe setting."],
    ["Does it make a jug?","JURA’s US listing describes a jug program that grinds and brews up to five shots. Check the serving vessel and clearance."],
    ["Is Wi-Fi Connect included?","JURA specifically excludes it from the 15396.99 factory-refurbished package. Ask the seller about the accessory if you plan to use J.O.E."],
    ["Can I adjust the two grinds separately?","Yes. The NAA programming menu lets you choose the grind consistency of each grinder independently."],
  ],
  close: ["Leave the tasting with three cups","I’d ask for the same drink three times, first left, then right, then an even split. If you prefer that blend and can see yourself changing it for different orders, there’s a good reason to own a GIGA 6.","If all you want is two separate bags, compare the J8 twin. On either machine, check the saved grinder choice before handing somebody a cup you’ve promised is decaf."],
  method: ["Coffeedant used JURA’s US NAA manual, the separately identified NA and EA specifications, the manufacturer’s refurbished offer, tests by Arne Preuss and Sarah Brandon and owner accounts. We did not handle the machine.","The Amazon listing does not establish a factory refurbishment, exact article number or warranty. We have no measurements of residual coffee between recipes or long-term service incidence."],
  video: "ECS Coffee demonstrates the GIGA 6 interface and drink preparation. It predates the marketplace offer checked here and cannot establish that machine’s condition.",
};

export function applyAuto13(review: Review): Review {
  if (review.slug === route('prestige')) return refresh(review, 'prestige', prestige);
  if (review.slug === route('plus')) return refresh(review, 'plus', plus);
  if (review.slug === route('giga')) return refresh(review, 'giga', giga);
  return review;
}
