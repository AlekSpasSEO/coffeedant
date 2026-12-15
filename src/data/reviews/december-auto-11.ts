import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], Triple, Triple];
const catalog = {
  eletta: ['delonghi-eletta-explore-ecam450', 'De’Longhi Eletta Explore'],
  miele: ['miele-cm6360-milkperfection', 'Miele CM 6360 MilkPerfection'],
  philips: ['philips-2200-lattego', 'Philips 2200 LatteGo'],
  dina: ['delonghi-dinamica-plus-ecam38085sb', 'De’Longhi Dinamica Plus'],
  evo: ['delonghi-magnifica-evo', 'De’Longhi Magnifica Evo'],
  opera: ['delonghi-la-specialista-opera', 'De’Longhi La Specialista Opera'],
  z10: ['jura-z10', 'JURA Z10'],
  cm5: ['miele-cm-5310-silence', 'Miele CM 5310 Silence'],
  cm7: ['miele-cm7750-coffeeselect', 'Miele CM 7750 CoffeeSelect'],
  kf7: ['kitchenaid-kf7', 'KitchenAid KF7'],
  classic: ['philips-2200-classic-milk-frother', 'Philips 2200 Classic Milk Frother'],
  p32: ['philips-3200-lattego', 'Philips 3200 LatteGo'],
  p54: ['philips-5400-lattego', 'Philips 5400 LatteGo'],
} as const;
type Option = keyof typeof catalog;
type Route = 'eletta' | 'miele' | 'philips';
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
  const ownerId = { eletta: 'owners-reddit-title', miele: 'miele-cm6360-owner-title', philips: 'philips-2200-owner-title' }[key];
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
      { label: key === 'miele' ? 'Read the North American manual' : 'Find instructions for this model', href: sources[helpRef - 1].href, note: copy.sku },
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


const eletta: Copy = {
  title: "De’Longhi Eletta Explore Review – Two Milk Jugs Don’t Guarantee Cold Brew",
  description: "Check the US ECAM45086S against the older ECAM45055S. The difference matters for a cold brew latte, while either jug system takes space in the fridge.",
  sku: "ECAM45086S EX:4",
  verdictLabel: "For a cold brew latte and a hot flat white",
  verdict: "I’d buy the Eletta Explore ECAM45086S if a cold brew latte is part of your regular order. Check for Cold Brew on the menu before paying. The older ECAM45055S also has two milk jugs and makes iced drinks, so the accessories alone can fool you. For the occasional iced coffee, I’d save the money and pour a Magnifica Evo over ice.",
  assessment: "The US machine can extract coffee with cool water and froth milk without heating it. Those are separate jobs. If you want both in the same glass, the 86S earns the room those two jugs take in the fridge.",
  note: "I’d take a photo of the Cold menu before I counted the drink icons. Cold Coffee and Cold Brew are separate choices on the version reviewed here.",
  facts: [
    ["US model","ECAM45086S EX:4, silver, 120 V"],
    ["Coffee","Cold Extraction, hot brewing and recipes over ice"],
    ["Milk","Separate LatteCrema Hot and Cool carafes"],
    ["Grinder","13 settings and a 300 g hopper"],
    ["Controls","3.5-inch touchscreen and four profiles"],
    ["Body","10.25 in wide, 17.5 in deep, 15.13 in high"],
    ["Water and cups","60.87 fl oz tank and 6.24 in maximum cup height"],
  ],
  answers: [
    ["Which US code should I look for?","ECAM45086S. De’Longhi’s US listing adds EX:4. Ask for a label photo if that revision is important."],
    ["What does the ECAM45055S leave out?","It can prepare iced drinks and cold foam. The dedicated Cold Brew program is the distinction to check."],
    ["Does it take all night?","De’Longhi quotes under three minutes for Cold Brew. Water flows through ground coffee instead of soaking it overnight."],
    ["Does the machine make ice?","You supply ice. The screen suggests how many cubes to add for the drink you choose."],
    ["Do I have to use both milk containers?","Fit the one for the temperature you want. A switch from hot to cold foam means changing the carafe."],
    ["Will a travel mug fit?","Check its height and opening. A tall narrow rim may catch the coffee stream and miss the milk."],
  ],
  bestFor: ["Cold brew with foam is a frequent order","Two people want hot and iced drinks from the same beans","You have space for the milk jugs and use a wide travel cup"],
  avoidIf: ["Your iced drink starts with regular espresso and a handful of ice","You’re short on refrigerator space","You mostly drink straight espresso"],
  pros: ["Cold extraction and cold milk foam can go into one glass","The screen suggests ice by recipe","Four profiles store different ways to make a drink"],
  cons: ["Moving from a hot latte to cold foam takes a carafe swap","The farther-forward milk nozzle can miss a slim cup","Each milk lid has parts to take apart and wash"],
  sources: [
    ["De’Longhi US Eletta Explore ECAM45086S EX:4","https://www.delonghi.com/en-us/p/eletta-explore-eletta-explore-espresso-machine/ECAM45086S%2BEX%3A4.html?pid=0132250196","Exact American menu, dimensions, water and beans, travel mug and December 15 direct price."],
    ["US support for the Eletta Explore ECAM45086S","https://www.delonghi.com/en-us/s/ECAM45086S","Cold extraction and the Hot and Cool milk systems on this model."],
    ["De’Longhi ECAM45086S instructions","https://library.delonghigroup.com/assetbank-delonghi/action/directLinkImage?assetId=293486&download=true","Manufacturer download from the support center. A readable copy is also listed below."],
    ["De’Longhi Eletta Explore quick guide","https://library.delonghigroup.com/assetbank-delonghi/action/directLinkImage?assetId=293485&download=true","Manufacturer reference for setup and parts supplied."],
    ["De’Longhi US parts support","https://www.delonghi.com/en-us/customer-services/spare-parts","Use the rating label to check compatibility and locate service."],
    ["De’Longhi coffee care accessories","https://www.delonghi.com/en-us/c/coffee-e-espresso/accessories-e-maintenance","Maintenance products and replacement supplies. Check fit by model."],
    ["De’Longhi US warranty information","https://www.delonghi.com/en-us/warranty-information","Regional coverage reference for purchases from a retailer."],
    ["Josephine Watson at TechRadar, June 2024","https://www.techradar.com/home/coffee-machines/delonghi-eletta-explore-review","Month-long test covering rapid cold extraction, milk nozzle position, cup fit and carafe changes."],
    ["Matt Woodburn-Simmonds at Home Coffee Expert, August 2025","https://homecoffeeexpert.com/delonghi-eletta-explore-review/","Household preferences for coffee strength and iced recipes. His figures for iced coffee describe the hot coffee over ice route."],
    ["Tom’s Coffee Corner, Eletta Explore review","https://tomscoffeecorner.com/delonghi-eletta-explore-espresso-machine-review/","Doppio+ dose estimate and observations on milk texture from his machine."],
    ["LB Tech Reviews, Eletta Explore","https://www.lbtechreviews.com/test/delonghielettaexplore","Regional comparison retained for context. The US specifications control model and package details."],
    ["Ideal Home, Eletta Explore","https://www.idealhome.co.uk/kitchen/delonghi-eletta-explore-coffee-machine-review","Household coverage of the range. Excluded from precise US model and temperature claims."],
    ["Tom’s Coffee Corner video review, April 2024","https://www.youtube.com/watch?v=pZF0VneC56I","Visual companion to the written review by the same creator."],
    ["Eletta Explore owners on r/superautomatic","https://www.reddit.com/r/superautomatic/comments/18q0e46/delonghi_eletta_explore_experiences/","BistitchualBeekeeper, SnowWest and Montecatini on temperature and routine upkeep. Drink settings differ."],
    ["Whirlpool Forums, Eletta owner discussion","https://forums.whirlpool.net.au/archive/9l10qym8","Australian thread also covers older Eletta machines. No US service-rate inference."],
    ["Walmart Eletta buyer feedback","https://www.walmart.com/reviews/product/1730917044","Retail review pool retained separately from tests of the specific US model."],
    ["Amazon US Eletta Explore listing","https://www.amazon.com/dp/B0CGL7878G","B0CGL7878G identified ECAM45086S. Confirm the revision and included carafes with the seller."],
    ["ECAM45086S operating instructions reproduced on ManualsFile","https://manualsfile.com/product/k45auepjhop.html","Sections 9 and 10 cover ice and the milk dial. Section 16.10 covers carafe disassembly."],
    ["De’Longhi US ECAM45055S support","https://www.delonghi.com/en-us/s/ECAM45055S","Older US machine with its own model and support documentation."],
    ["De’Longhi ECAM450.86.T regional support","https://www.delonghi.com/en-gb/s/ECAM450.86.T","International cold brew version. Check local rating plate, package and warranty."],
    ["Espresso Ciao comparison of 55S and 86S","https://espressociao.com/delonghi-eletta-explore-review/","Separates two-temperature milk and iced coffee from the newer US cold brew program."],
    ["De’Longhi US Dinamica Plus ECAM38085SB","https://www.delonghi.com/en-us/p/dinamica-plus-dinamica-plus-espresso-machine/ECAM38085SB.html","LatteCrema Hot and 24 recipes. December 15 direct price."],
    ["De’Longhi US Magnifica Evo ECAM29084SB","https://www.delonghi.com/en-us/p/magnifica-evo-magnifica-evo-espresso-machine--automatic-milk-frother/ECAM29084SB.html","Over Ice and hot milk carafe. December 15 direct price."],
    ["JURA US Z10 Aluminium Black","https://us.jura.com/en/homeproducts/machines/z10-aluminium-black-nab-15702","Cold extraction option for a buyer comparing different milk arrangements."],
    ["De’Longhi US La Specialista Opera","https://www.delonghi.com/en-us/p/la-specialista-opera-la-specialista-opera-espresso-machine-with-cold-brew/EC9555M.html","Cold Brew and Espresso Cool with a hand-prepared basket."],
  ],
  shop: [1,2,"Check the US Eletta Explore at De’Longhi","The direct listing showed $1,699.95 on December 15, 2026. Confirm ECAM45086S and the Cold Brew selection."],
  ratings: {
    espresso: [
      "A strong short coffee is available if the default tastes mild.",
      "Set one black coffee first and use it as a reference.",
      [8,9,10],
      ["Strength","Woodburn-Simmonds liked four out of five for aroma.","Compare with your normal setting on the same beans."],
      ["Dose","Tom estimates about 14–15 g for Doppio+ on his machine.","Try it for a more substantial base in milk."],
    ],
    milk: [
      "A separate nozzle for cool foam earns its place in an iced latte.",
      "Budget fridge space for two different lids and containers.",
      [8,9,18],
      ["Foam","Watson enjoyed cold cappuccino but preferred the hot foam texture.","Try both before settling on a froth setting."],
      ["Fit","The milk spout sits forward of the coffee outlet.","Test where each stream lands."],
    ],
    workflow: [
      "The drink prompts help more than the sheer number of recipes.",
      "Set aside ice and fit the right jug before choosing a favorite.",
      [1,8,18],
      ["Cubes","Watson found the screen’s cube counts useful with the included tray.","Scale back the count for larger freezer cubes."],
      ["Mugs","De’Longhi lists 15 compatible travel recipes.","Check the recipe as well as the mug."],
    ],
    build: [
      "Most of the counter space runs front to back.",
      "Check reach to the rear hopper and room beside the spout.",
      [1,8],
      ["Height","The body stands 15.13 inches tall before the lid opens.","Leave overhead pouring room."],
      ["Lids","Watson found the lids loose when lifting the carafes.","Carry a filled jug by its body."],
    ],
    features: [
      "Cold Brew and Cold Coffee solve different problems.",
      "Look for both in the seller’s menu photograph.",
      [1,2,19,21],
      ["Extraction","The 86S has a dedicated cold process.","Choose it if you want cold brew in the drink itself."],
      ["Foam","Both US variants accommodate a cold carafe.","A second jug is an unreliable model check."],
    ],
    value: [
      "The case for paying more rests on making cold milk drinks often.",
      "Compare the bill with your own weekly coffee order.",
      [1,22,23],
      ["Dinamica Plus","The direct price gap was $200 on our check date.","Keep the difference for a mostly hot routine."],
      ["Magnifica Evo","An iced option is already on the less expensive Evo.","Choose it if ice and regular coffee do the job."],
    ],
  },
  sections: {
    orientation: ["The label to check","ECAM45086S, ECAM45055S or ECAM450.86.T?","De’Longhi calls the current [1|US silver model] ECAM45086S EX:4. Open Cold and look for Cold Brew, Cold Brew Latte or Cold Brew Cappuccino. Cold Coffee has a separate entry. The [17|Amazon listing] identified the 86S, but a model field alone doesn’t establish the EX revision.","The [19|older 55S] also has two-temperature milk. A [21|comparison of the US models] identifies the missing Cold Brew recipe. For a used machine, a photograph of that menu is a better clue than a photo of the jugs.","The [20|ECAM450.86.T] is an international listing with cold extraction. Check voltage and [7|US service coverage] before assuming an imported machine will be supported locally."],
    setup: ["The first iced drink","Give the ice tray a chance","The display suggests a number of ice cubes. [8|Josephine Watson at TechRadar] found those counts worked well when she used the supplied tray over a month of testing. I’d start there. A pair of oversized freezer cubes can change how much room is left for the milk.","For Cold Brew, the [18|operating guide] also calls for fresh water. Fill the tank before you settle on a recipe. Having to stop midway is a particularly poor way to start a cold brew pot for guests."],
    workflow: ["A travel cup test","Can the same rim catch both streams?","Watson found the carafe nozzle sat well forward of the coffee spouts. A tall narrow mug could reach the coffee outlet without catching the milk. Place the open mug under both before brewing. If you can’t line them up, use a wider glass and transfer the drink.","The US listing quotes up to 16 ounces for compatible travel recipes. That volume limit tells you nothing about the mouth of the cup. Measure the height without its lid and compare it with the 6.24-inch clearance."],
    espresso: ["Before adding milk","Find a coffee that can stand up to a full glass","[9|Matt Woodburn-Simmonds] liked aroma four out of five with the grinder at its fifth-finest position. [10|Tom’s Coffee Corner] singled out Doppio+ for its larger dose. I’d try the strength control first because it changes one order and leaves the shared grinder alone.","Watson generally got rich coffee, with occasional sharp espresso after several drinks in a row. Her beans had also been sitting in the hopper. I’d work through smaller batches of one roast before blaming the grinder."],
    milk: ["Hot lid or Cool lid","The part you still have to swap","The black lid on Woodburn-Simmonds’s sample was for hot milk and the white one for cold. Different nozzles handle the two temperatures. Use the labels if your set looks different. Choose the froth level on the carafe dial when the screen prompts you.","De’Longhi suggests beginning with milk straight from the refrigerator, around 41°F. Watson liked the cold cappuccino and still preferred the texture of hot foam. If you always order hot milk, a second lid and jug may never get out of the cupboard."],
    features: ["Three ways to cool a drink","Where the three-minute claim applies","The [2|86S cold extraction program] passes water through ground coffee. De’Longhi quotes under three minutes. Watson tasted a little bitterness and liked the result. Expect a quickly extracted coffee with its own flavor, especially if you usually steep coarse grounds overnight.","For a regular iced coffee, Woodburn-Simmonds found the coffee reaching the glass was still hot. The cubes did real work cooling and diluting it. A third operation, LatteCrema Cool, adds foam without steaming the milk. You can like that foam and still prefer the flavor of an ordinary espresso over ice."],
    build: ["Where to put it","Measure from the backsplash","Allow 17.5 inches of body depth and room to reach the 300 g hopper toward the rear. The width is just over ten inches. Set a filled milk jug beside that footprint to see where it will go when you exchange carafes.","Watson noticed the lids could lift free of the jug. Hold the container itself on the trip to the fridge. For a secondhand machine, compare the dial, pickup tube and spout on each lid with the [3|manufacturer’s parts drawing] before checking [5|replacement parts]."],
    owners: ["Morning temperature","Why I’d order my own latte before buying","[owners]","These [14|reports in one owner thread] involve different drinks, milk volumes and home measurements. Averaging the temperatures would tell you very little. Ask to try your usual coffee in a cup of the size you use at home."],
    ownership: ["The last drink","When to turn the dial to Clean","If several people are having drinks from the same carafe, the [18|guide] lets you defer the Clean prompt until the last order. Then put a container under the milk outlet, turn the dial to Clean and return it to a foam setting when the rinse stops.","The dial rinses the milk path. An empty jug still comes apart for washing, including its milk pickup and spout. If you use both milk temperatures at breakfast you’ll do this for both assemblies. Keep the removable infuser, drip tray and [6|descaling supplies] on a separate care schedule.","De’Longhi’s US store showed $1,699.95 on December 15, 2026. For $200 less, the [22|Dinamica Plus] made a better case for a family ordering all its milk drinks hot."],
  },
  owners: ["Three accounts from Eletta kitchens","BistitchualBeekeeper reported milk drinks topping out near 110°F despite warming the cups. SnowWest replied that a flat white had reached 140°F.","Montecatini in Scotland liked the ease of removing and rinsing the brewing unit after roughly four months of use. The regional model may differ."],
  table: [
    "Do your usual drinks need both milk systems?",
    "De’Longhi US displayed prices on December 15, 2026 for ECAM45086S EX:4, ECAM38085SB and ECAM29084SB.",
    "Iced drinks",
    ["eletta","$1,699.95","Choose cold extraction and a separate cold foam option.","10.25 in wide","Cold Brew and Cold Coffee","Four user profiles","Hot and Cool carafes"],
    ["dina","$1,499.95","Keep a broad hot menu and one carafe.","Countertop","Use ice for a chilled cup","24 recipes","LatteCrema Hot"],
    ["evo","$599.95","Cover a hot cappuccino and occasional iced coffee.","Countertop","Over Ice","Direct drink icons","One hot milk carafe"],
  ],
  cards: [
    "Other coffee routines",
    "Which part could you do without?",
    ["evo","Occasional iced coffee","Get Over Ice and automatic hot milk in a simpler package."],
    ["dina","A hot flat white every day","Keep the variety of hot milk drinks and wash one carafe."],
    ["opera","Hand-prepared espresso","Use a portafilter and keep a separate cold brew selection."],
    ["z10","Cold black coffee","Compare JURA’s cold extraction if cold foam matters less."],
  ],
  faq: [
    "Eletta Explore questions",
    ["Does the light lid mean it makes cold brew?","That lid identifies the cold milk system on the reviewed samples. Confirm extraction by the model and Cold Brew recipe."],
    ["What can I change for another person?","Choose one of four profiles to keep drink preferences separate. Everyone shares the hopper and physical grind setting."],
    ["Do I need the phone to make a coffee?","The machine has a touchscreen. The Coffee Link app adds options such as Bean Adapt on the reviewed US version."],
    ["Can I make an evening decaf?","Use the ground coffee chute for an occasional decaf and follow the single-drink prompts."],
    ["Can I serve cold brew to a group?","The US menu includes Cold Brew Pot. Follow the screen for water, beans and a suitable container."],
    ["Can I leave a cup under the spout overnight for a remote start?","Watson found that the startup rinse got there first. Let the rinse finish and put a fresh cup under the outlet."],
  ],
  close: ["The menu entry worth checking","I’d pay for the 86S if my week regularly included both a hot flat white and a cold brew latte. The machine handles the coffee and foam for each. I’d also need room in the fridge to put the two jugs away.","If your cold order is espresso over ice, start with the Evo. That leaves a generous budget for beans and a very good ice tray."],
  method: ["We compared De’Longhi’s US EX:4 menu, support materials and ECAM45086S instructions with Josephine Watson’s month of use, Matt Woodburn-Simmonds’s iced coffees, Tom’s demonstration and owner accounts.","Coffeedant did not brew a timed sample or measure milk temperature. The speed claim belongs to De’Longhi and the home temperature readings come from different recipes."],
  video: "Tom’s Coffee Corner demonstrates drink controls and milk handling on his Eletta Explore. His article and video describe one reviewer’s experience.",
};

const miele: Copy = {
  title: "Miele CM 6360 MilkPerfection Review – Save One Cappuccino Before You Make Two",
  description: "Expert Mode lets you change one cup as it pours. See how to save that recipe for two, clean the milk valve and decide whether the CM 5310 would do.",
  sku: "Lotus white CM, US material 11648190, EAN 4002516380665, 120 V",
  verdictLabel: "Two matching cappuccinos before work",
  verdict: "I’d buy the Miele CM 6360 for a couple who agree on the coffee but use different cups throughout the day. You can adjust a single cappuccino as the milk pours. For two together, the machine needs the recipe settled in advance. I’d set it once with a favorite cup and let OneTouch for Two handle breakfast.",
  assessment: "Miele’s CM 5310 also makes two drinks at once and cost $800 less when we checked. The bigger tank, eight profiles and control over individual portions are what make me look twice at the 6360. The weekly wash of the little milk valve is the job I’d check before deciding.",
  note: "The distinction between a change for this cup and a change for every cup is tucked into two adjacent pages of Miele’s manual. It matters most when the second person turns up.",
  facts: [
    ["US finishes","Lotus White 11648190 pictured, Obsidian Black 11648200 at Amazon"],
    ["Body","251 mm wide, 359 mm high, 427 mm deep"],
    ["Coffee","One 300 g hopper and a ground coffee chute"],
    ["Milk","0.7 L glass flask, removable tubing and rinse valve"],
    ["Storage","1.8 L water, 0.8 L tray and ten spent portions"],
    ["Drink settings","Eight profiles, Expert Mode and OneTouch for Two"],
    ["Spout","Adjustable from 80 to 140 mm"],
  ],
  answers: [
    ["Can it make two cappuccinos at once?","Yes. Put one cup beneath each outlet. Two portions uses one recipe, so the drinks match."],
    ["Can I change one of those two cups mid-pour?","No. Expert Mode is unavailable for two portions and DoubleShot. Make separate drinks if the cups need different amounts."],
    ["Will it remember a change made in Expert Mode?","Only for the drink in progress. Use Portion size in Parameters for a lasting change."],
    ["Which color is the US offer?","The photographs show Lotus White. The checked Amazon listing is Obsidian Black with CleanSteel, material 11648200."],
    ["Does it rinse the milk line itself?","It can rinse with tank water. Miele still calls for weekly cleaning of the valve, hose and connectors."],
    ["Can I keep decaf beans ready for another profile?","There is one hopper. Use ground decaf for an occasional cup or consider the three-hopper CM 7750."],
  ],
  bestFor: ["Two people order the same milk drink at breakfast","Several regulars want saved portions from one bag of beans","You’re happy to take a small valve apart once a week"],
  avoidIf: ["You only want the least expensive Miele with paired drinks","Each person needs a different bean ready to grind","You want a milk cup that goes straight to the sink without hoses"],
  pros: ["A saved milk recipe can go into two cups","Expert Mode can resize just one drink","The brewing unit and milk line come out for cleaning"],
  cons: ["The paired setting locks out live volume changes","The valve and silicone insert need different cleaning methods","All eight profiles share one physical grinder"],
  sources: [
    ["Miele USA CM 6360 Lotus White, 11648190","https://www.mieleusa.com/product/11648190/countertop-coffee-machine-cm-6360-milkperfection-lotus-white-cm","Reviewed finish, current package and US direct price on December 15, 2026."],
    ["Miele CM 6x60 North American instructions","https://media.miele.com/downloads/7a/2a/01_7CED8D23BC481FE1A49ADBB4895F7A2A.pdf","Pages 30–31 separate saved portions from Expert Mode. Pages 42, 46, 51 and 59 cover recipes, readiness, care and valve cleaning."],
    ["Abt, Lotus White CM 6360","https://www.abt.com/Miele-CM-6360-MilkPerfection-Lotus-White-Clean-Steel-Metallic-Countertop-Coffee-Machine-11648190/p/167658.html","Retailer check on the pictured 11648190 finish."],
    ["Arne Preuss at Coffeeness, January 7, 2025","https://www.coffeeness.de/en/miele-cm-6360-milkperfection-coffee-maker-review/","His preferred espresso volume, grind position, coffee temperature and foam choice."],
    ["Seattle Coffee Gear CM 6360 walkthrough, March 2022","https://www.youtube.com/watch?v=7gkD2fPkqwM","Retailer demonstration of the spouts and milk workflow."],
    ["Miele USA coffee machine range","https://www.mieleusa.com/c/barista-coffee-machines-cm6-3206.htm","Context for the different US countertop models."],
    ["Miele support for a repeated Clean milk pipework message","https://www.mieleusa.com/support/customer-assistance/coffee-1318/all/clean_the_milk_pipeworkcleaning_carried_out_countertop_appliance-101391169675","Specifies 300 ml of water in the tank for the CM 6360 cleaning solution."],
    ["Miele US 11648190 specifications","https://media.miele.com/downloads/n-/us/FS_11648190_USE_US-en-US.pdf","Eight profiles, dimensions, spout clearance and capacities for Lotus White."],
    ["Evening-Nobody-7674 on r/superautomatic","https://www.reddit.com/r/superautomatic/comments/1bp9auz/miele_coffee_makers_review_cm5300_vs_cm6360_vs/","Direct comparison with the CM 5300 including temperature, tank lid and drip tray handling."],
    ["povlhp in the CM 6360 discussion on r/Miele","https://www.reddit.com/r/Miele/comments/1qfeivj/any_thoughts_on_miele_cm6360/","Two years of use reported with regular cleaning. Nearby replies about the 6350 describe another model."],
    ["New MilkPerfection owner on r/superautomatic","https://www.reddit.com/r/superautomatic/comments/13p3w15/new_owner_of_miele_cm6350_milk_perfection/","Thread title says 6350 and body says 6360. Used only to identify a milk rinse question."],
    ["Miele Canada CM 6360, material 11668950","https://www.miele.ca/en/Shop/products/detail/countertop-coffee-machines-cm-6360-milkperfection-11668950-p","Different regional reference retained to prevent confusion with US prices and model codes."],
    ["Miele USA CM 6360 Obsidian Black, 11648200","https://www.mieleusa.com/product/11648200/countertop-coffee-machine-cm-6360-milkperfection-obsidian-black-cs","US finish shown on the verified Amazon offer."],
    ["Miele US 11648200 data sheet","https://media.miele.com/downloads/n-/us/FS_11648200_USE_US-en-US.pdf","Cross-check on capacities and profiles in the black finish."],
    ["Miele USA CM 5310 Silence Obsidian Black","https://www.mieleusa.com/product/11648150/countertop-coffee-machine-cm-5310-silence-obsidian-black","Entry model with paired drinks, 1.3 L tank and December 15 direct price."],
    ["Miele USA CM 7750 CoffeeSelect","https://www.mieleusa.com/product/11106260/countertop-coffee-machine-cm-7750-coffeeselect-obsidian-black","Three selectable bean containers, ten profiles and current direct price."],
    ["KitchenAid USA fully automatic model comparison","https://www.kitchenaid.com/countertop-appliances/pinch-of-help/which-espresso-machine-is-right-for-me","KF7 dual milk delivery and four named profiles."],
    ["De’Longhi US Eletta Explore","https://www.delonghi.com/en-us/p/eletta-explore-eletta-explore-espresso-machine/ECAM45086S%2BEX%3A4.html?pid=0132250196","Cold milk option and dedicated Cold Brew menu."],
  ],
  shop: [1,2,"Check Lotus White at Miele USA","Miele showed $2,999 on December 15, 2026. The Amazon offer is for the black 11648200 finish."],
  ratings: {
    espresso: [
      "The 6360 gives you enough control to tame a dark roast.",
      "Try a smaller temperature change before moving the grinder.",
      [2,4,9],
      ["Heat","Preuss found the factory espresso too hot for his taste.","Check a lower temperature with the same dose."],
      ["Volume","His preferred espresso was about 35 ml.","Use your own cup when setting a permanent amount."],
    ],
    milk: [
      "Saved amounts for the individual ingredients are useful on a pair of drinks.",
      "Work through one cup until the foam fits beneath the rim.",
      [2,4,5],
      ["Order","Cappuccino Italiano starts with espresso.","Choose that recipe if you want the foam on top."],
      ["Texture","Preuss liked the maximum amount of froth.","Try a smaller amount for a milkier cup."],
    ],
    workflow: [
      "One-off changes and permanent changes take different routes.",
      "Use Expert Mode for a guest and Portion size for tomorrow.",
      [2,5],
      ["Single","Change only the ingredient currently coming out.","Wait for the milk stage before adding milk."],
      ["Pair","Two portions rules out the live adjustment.","Choose matching cups."],
    ],
    build: [
      "A narrow front is helpful, but the service door still needs room.",
      "Check side clearance and the path of the tank handle.",
      [2,8,9],
      ["Spout","The upper position is 140 mm.","Measure a tall glass before choosing a set."],
      ["Tray","The drip tray takes about 0.8 L.","Pull it out level while there’s still space at the rim."],
    ],
    features: [
      "The profiles can store different styles of coffee from one hopper.",
      "Use the separate chute when someone wants ground decaf.",
      [2,8,14],
      ["Personalization","Both US finishes list eight profiles.","Set up a shared breakfast drink and individual alternatives."],
      ["Readiness","Latte Mode speeds preparation and increases energy use.","Use it for repeated milk orders."],
    ],
    value: [
      "A cheaper Miele already covers two cups.",
      "Spend more if extra capacity and profiles will matter on weekdays.",
      [1,13,15,16],
      ["CM 5310","Its 1.3 L tank is half a liter smaller.","Consider it for two drinks followed by a quiet kitchen."],
      ["CM 7750","Three hoppers allow frequent bean changes.","Consider this jump only if one bag is a real limitation."],
    ],
  },
  sections: {
    orientation: ["One recipe for two","What would make me spend the extra $800?","Miele listed the [15|CM 5310 Silence] at $2,199 and the [1|CM 6360] at $2,999 on December 15, 2026. Both can make a pair of milk drinks. The 6360 has a 1.8-liter tank against the 5310’s 1.3 liters. That extra half liter goes toward rinses as well as coffees.","For two identical cappuccinos and nothing else, I’d start with the 5310. The 6360 makes a better case when breakfast turns into a succession of requests for a shorter coffee, less milk or a bigger cup."],
    setup: ["Your regular cup","How to store a cappuccino you can repeat","Start with one of the cups you intend to use as a pair. In Parameters, choose the drink, confirm with OK and select Portion size. The machine starts the drink. Once the minimum has flowed, Save appears on screen.","Tap OK when the first ingredient has reached the level you want. The next ingredient gets its own turn. Save that one too. [2|Page 30 of the US manual] describes the sequence. Give the result a taste before you set out both cups."],
    espresso: ["Choosing a base","Good reasons to turn the temperature down","Arne Preuss at [4|Coffeeness] liked an espresso of roughly 35 ml, with the grind at its second-finest position. The coffee had a pronounced chocolate aroma. The default temperature was high enough that he wanted to lower it.","One [9|owner moving from a CM 5300] also found the 6360 hotter and noticed bitterness with a dark roast. I’d take those accounts as a reason to try one step cooler with familiar beans. A grind change affects the other seven profiles too.","Miele also lets you wet the grounds briefly before brewing. Try pre-brewing on and off at the same volume if the coffee still seems a little flat."],
    milk: ["Foam first or coffee first","Two cappuccinos with the same ingredients","The CM 6360 offers Cappuccino and Cappuccino Italiano. Miele describes the same proportions for both, roughly two parts froth to one part espresso. The Italiano puts the espresso into the cup first and tops it with foam. It’s worth tasting both before you customize either.","For matching orders, put one cup under each outlet and select two portions. You get two copies of the chosen recipe. If the other person wants less foam, use their saved version separately."],
    workflow: ["A guest’s cup","Expert Mode is handy until you order the pair","Switch Expert Mode on in Settings. While a latte macchiato pours, you can use the arrow controls to change the amount of hot milk, foam or espresso during its own stage. That’s handy for a smaller glass from the back of the cupboard.","The change expires with the drink. [2|Page 31] also excludes DoubleShot and two portions from these adjustments. DoubleShot uses a second grind and brew within one order. It’s a way to strengthen one cup."],
    build: ["White or black","Match the material number to the photograph","The [8|Lotus White machine pictured here] is US material 11648190. The Amazon offer we checked identifies [13|Obsidian Black with CleanSteel, 11648200]. Both list the same 300 g bean capacity, 0.7-liter milk flask and eight profiles on their US sheets.","At 251 mm wide the cabinet looks easy to fit. Measure the 427 mm depth, then leave room to open the service door and remove the brew unit. The [5|Seattle Coffee Gear demonstration] gives a useful sense of the reach to the milk line and controls."],
    features: ["The second round","What Latte Mode changes","The default Eco mode waits to heat until someone asks for a drink. Barista Mode favors getting coffee out quickly. Latte Mode keeps the machine more ready for milk drinks and uses more energy than either of the others.","For several milk orders at breakfast I’d try Latte Mode before reaching for the phone. Miele@home adds connected features, but you’ll still be at the counter putting cups in place, attaching milk and dealing with the rinses."],
    value: ["Day-to-day fit","Are eight profiles enough for a house with two beans?","If one person always drinks decaf, a spare profile can remember their portion sizes. It can’t change what’s in the grinder. Use the ground coffee chute for an occasional serving. For whole-bean decaf every day alongside regular espresso, [16|CoffeeSelect on the CM 7750] puts three containers within reach.","I’d put the $1,500 difference toward coffee unless the bean change happens often. On both machines, coordinating the beans still matters when making two drinks at once."],
    ownership: ["After the automatic rinse","The little valve that still needs a brush","[owners]","A [11|question about when the line rinses] comes up even among new owners. The automatic rinse draws water from the tank. Once a week, take the rinse valve apart, remove the silicone plug and clean the valve body and connectors with the brush. Rinse the plug separately under running water. Miele specifically warns against brushing the plug.","The [2|care chart] puts the milk flask and siphon on the daily list. The spout, brew unit and space beneath it need weekly attention. Wash the brew unit by hand.","If Clean milk pipework returns right after a cleaning cycle, [7|Miele’s support note] says too much water can dilute the cleaner. The CM 6360 takes 300 ml of water in the tank for that solution. Follow the program for the remaining rinse steps."],
  },
  owners: ["Two things to check before choosing a spot","Evening-Nobody-7674 liked the bigger water supply after a CM 5300 but found the lid and handle awkward and the full drip tray easy to spill.","In a separate CM 6360 discussion, povlhp reported two years without trouble while following a cleaning routine. That’s one household’s experience."],
  table: [
    "Which Miele earns the space?",
    "US direct listings, December 15, 2026. Widths describe the body with the service door closed.",
    "Water tank",
    ["cm5","$2,199","Keep the paired-milk function for fewer daily orders.","241 mm wide","1.3 L","One 200 g hopper","OneTouch for Two"],
    ["miele","$2,999","Save different portions for a busy kitchen.","251 mm wide","1.8 L","One 300 g hopper","0.7 L flask and paired drinks"],
    ["cm7","$4,499","Switch whole beans between saved orders.","311 mm wide","2.2 L","Three containers, 540 g total","Automatic spout height"],
  ],
  cards: [
    "Different priorities",
    "Where I’d look next",
    ["cm5","Two drinks and done","Get paired drinks and live with a smaller tank."],
    ["cm7","More than one daily roast","Assign different beans to individual orders."],
    ["kf7","Four named profiles","Keep two milk outlets and a removable bean hopper."],
    ["eletta","A cold milk menu","Swap to the cool carafe when someone wants iced foam."],
  ],
  faq: [
    "CM 6360 questions",
    ["How many grounds fit in the drawer?","Miele estimates ten portions. A morning of doubles will use that space sooner."],
    ["Will a tall latte glass fit?","The outlet moves from 80 to 140 mm. Leave enough room to remove the filled glass."],
    ["Can I make a pot for visitors?","The coffee pot program brews several portions in succession, up to a liter. Fill the water and beans first."],
    ["Does the whole milk line have to stay out of the dishwasher?","Miele lists the milk pipework with rinse valve as dishwasher safe. The removable coffee brewing unit needs hand washing."],
    ["Can I add a DoubleShot to a ristretto?","Miele excludes ristretto from DoubleShot. Start with espresso if you want the extra brewing cycle."],
    ["What should I clean monthly?","The care chart lists the bean container, ground coffee chute, water container filter and steam jet. The jet has its own brush instruction."],
  ],
  close: ["The breakfast test","I’d choose the 6360 when two matching cups are just the first order. Save their portions once, then use the profiles and live adjustments for the different cups that follow.","If the machine goes quiet after those two cappuccinos, the CM 5310 leaves $800 in the budget at the prices we checked. That’s a lot to spend for an extra half liter of water."],
  method: ["We used Miele’s North American CM 6x60 manual, both US finish sheets and the milk cleaning bulletin. Arne Preuss supplied the tasting notes. Seattle Coffee Gear and owners supplied examples of controls, tank access and cleaning.","Coffeedant did not brew a timed pair or measure the coffee temperature. The linked milk-rinse question mixes model numbers, so the exact care advice comes from Miele."],
  video: "Seattle Coffee Gear shows the CM 6360 controls and milk drinks. The retailer demonstration illustrates the preparation sequence.",
};

const philips: Copy = {
  title: "Philips 2200 LatteGo Review – One Cappuccino Button Can Remember Your Cup",
  sku: "US EP2230/14, matte black, 120 V LatteGo trim",
  description: "The Philips EP2230/14 can save milk and coffee amounts separately for a favorite cappuccino. Here’s what happens when someone else wants a different cup.",
  verdictLabel: "Best for one favorite cappuccino",
  verdict: "Choose the US Philips 2200 LatteGo EP2230/14 if you reach for the same cappuccino cup every morning. You can teach the machine where to stop the milk and where to finish the coffee, then pop two pieces under the tap. A second person can change the strength easily. If they also want a different milk ratio saved under their name, I’d buy a model with profiles.",
  assessment: "Philips gives the large cappuccino setting a useful second job. It can store a smaller drink with more coffee relative to the milk. That makes this three-drink machine a stronger buy for one regular order than its short menu suggests.",
  note: "For the US panel and menu I used the EP2230/14 specification. I checked the programming sequence against the Philips guide and kept tasting notes from related machines separate.",
  facts: [
    ["Exact machine","US EP2230/14, matte black, 120 V with LatteGo"],
    ["Menu","Espresso, Coffee and Cappuccino plus hot water. Two cups at once for black drinks only"],
    ["Milk","0.26 L two-piece LatteGo container with no tube or manual steam wand"],
    ["Coffee controls","Three strengths, three amounts and three temperatures. The top amount can be reprogrammed per drink"],
    ["Grinder","12 ceramic grind settings, 275 g bean hopper and a single-serving ground coffee chute"],
    ["Capacity and fit","1.8 L front-loading tank, 12-serving grounds bin and a body 24.6 × 37.1 × 43.3 cm wide, high and deep"],
    ["Maintenance","Removable brew group, AquaClean filter support and a guided descaling cycle"],
  ],
  answers: [
    ["Can I make a stronger cappuccino?","Yes. Try a higher bean setting or end the milk stage early. The latter gives the same coffee less milk to compete with."],
    ["Will it remember less milk?","Yes. Program the top Cappuccino amount and set the milk and coffee stopping points in turn. The two lower amounts stay as supplied."],
    ["Does LatteGo make a latte?","The US 2200 has one milk recipe, Cappuccino. The 3200 LatteGo adds a Latte Macchiato button."],
    ["How hard is it to clean?","Separate and wash both LatteGo pieces after use. There’s no hose. The brew group still needs a weekly rinse."],
    ["Can two people use different settings?","Yes, by making choices at the panel. There are no named profiles, and you share the saved top amount for each drink."],
    ["What should I look for on the box?","EP2230/14 and a LatteGo container. The similarly named US EP2220/14 has a manual milk frother."],
  ],
  bestFor: ["A regular cappuccino in a favorite cup","A couple who differ mostly on coffee strength","Anyone tired of cleaning a milk hose"],
  avoidIf: ["Two people need separate saved milk recipes","You want to pour latte art from a pitcher","You want an Americano or latte macchiato button"],
  pros: ["Saves a custom milk and coffee balance on the top setting","Leaves two standard cup sizes available","Two dishwasher-safe milk pieces and no hoses","Front access to the tank and used grounds"],
  cons: ["Only one milk recipe on the US panel","No separate user memories or foam texture dial","Cappuccinos run one at a time","The brew group still needs regular attention"],
  sources: [
    ["Philips US 2200 LatteGo EP2230/14","https://www.usa.philips.com/c-p/EP2230_14/series-2200-fully-automatic-espresso-machines","US product identity and the three coffee drinks on this panel."],
    ["Philips EP2230/14 support","https://www.usa.philips.com/c-p/EP2230_14/series-2200-fully-automatic-espresso-machines/support","US instructions, parts help and model-specific support."],
    ["Philips 800, 1200, 2200 and 3200 operating guide","https://dam.versuni.com/m/43f5d99f5574a42e/original/CO_2025_800-Series_1200-Series_2200-Series_3200-Series_Manual-Philips_EU9.pdf","The shared English instructions on pages 5–12 cover initial adjustment, LatteGo, quantity programming, temperature and cleaning. Controls vary by model."],
    ["Philips Encompass EP2230/14 parts","https://philips.encompass.com/model/SAEEP2230%7C14","The model number to check before ordering a replacement."],
    ["Philips US extra LatteGo milk system","https://us.home-appliances.philips/products/extra-philips-lattego-milk-system","Check compatibility before buying an additional container."],
    ["Philips US automatic coffee offers","https://us.home-appliances.philips/pages/fully-automatic-coffee-deals-page","Current ranges and promotions can mix different automatic models."],
    ["Walmart Philips listings","https://www.walmart.com/browse/home/espresso-machines/philips/4044_90548_90546_1115306_7534756/YnJhbmQ6UGhpbGlwcwieie","Marketplace context only. Confirm the full model and seller."],
    ["Best Buy EP2230/14 owner reviews","https://www.bestbuy.com/site/reviews/philips-2200-series-fully-automatic-espresso-machine-with-lattego-black/6510792","DaveF’s incentivized verified purchase review after a year covers shared use, controls and noise."],
    ["Seattle Coffee Gear Grade B Carina LatteGo","https://www.seattlecoffeegear.com/products/philips-carina-lattego-superautomatic-espresso-machine-grade-b","Refurbished stock provides a separate price comparison from a new EP2230/14."],
    ["Arne Preuss at Coffeeness on the Philips 2200 Classic","https://www.coffeeness.de/en/philips-2220-series-review/","Light-roast test of the EP2220/14 with the manual frother. It cannot establish LatteGo milk quality."],
    ["MRM Reviews EP2230/10 walkthrough","https://www.youtube.com/watch?v=OLXbFTGL550","Video of the related regional machine and controls, January 18, 2024."],
    ["Owners discussing the Philips 2200 and 3200","https://www.reddit.com/r/superautomatic/comments/18576px/are_people_happy_with_the_philips_2200_and_3200/","Several machines and different frothers appear. Individual comments can be hard to assign to one variant."],
    ["Philips US descaling help","https://acc.usa.philips.com/c-f/XC000004201/how-to-descale-my-philips-espresso-machine","Philips instructions for the cleaning cycle, separate from daily milk care."],
    ["Philips US EP2230/14 specification sheet","https://www.documents.philips.com/assets/20221111/261d98ed9765421f8009af4a00e2faf8.pdf","120 V, drink list, adjustable lengths, size, capacities, removable brew group and double-cup limits."],
    ["Philips EP2220/14 Classic specifications","https://www.documents.philips.com/assets/20211224/987a5ff030c048739a99ae080101c0de.pdf","Manual milk frother on the other US 2200."],
    ["Philips EP3241/54 LatteGo specifications","https://www.documents.philips.com/assets/20211008/8679050819e4404e8301adbb008db1ea.pdf","The 3200 adds Americano and Latte Macchiato."],
    ["A new 2200 LatteGo owner on noise and coffee","https://www.reddit.com/r/superautomatic/comments/18we4ql","weareallalright describes a thin long coffee and a preference for espresso. The regional code is unspecified."],
    ["Philips 5400 LatteGo EP5447/94 specifications","https://www.documents.philips.com/assets/20220428/29cfa4cc805040418ff3ae8500f2357f.pdf","Four user profiles and a guest setting for households with different orders."],
    ["De’Longhi Magnifica Evo ECAM29084SB","https://www.delonghi.com/en-us/p/magnifica-evo-magnifica-evo-espresso-machine--automatic-milk-frother/ECAM29084SB.html","US model with My Latte and an Over Ice recipe."],
    ["Lennart Gotta at COMPUTER BILD on the 2200 LatteGo","https://www.computerbild.de/artikel/cb-Tests-Haushalt-Philips-EP2231-40-2200-Series-LatteGo-Test-Review-36172283.html","July 2023 tasting of the German EP2231/40. The reviewer preferred cappuccino to espresso and found large bubbles in the foam."],
  ],
  shop: [1,2,"Check the US model at Philips","Confirm EP2230/14, the two-piece LatteGo and the seller’s condition before comparing prices."],
  ratings: {
    espresso: [
      "The strength and amount buttons make it easy to try a shorter cup.",
      "Taste a short espresso before judging the longer Coffee recipe.",
      [3,10,14,20],
      ["Coffee length","Philips lets you vary the amount independently of strength.","Cut the volume first if the drink tastes thin."],
      ["Taste evidence","Gotta found the European EP2231/40 espresso weak.","Try the US version before buying chiefly for straight shots."],
    ],
    milk: [
      "One button and a tubeless pitcher suit daily cappuccinos.",
      "You get control over quantity, with little say over the bubbles.",
      [3,8,14,20],
      ["Custom balance","The high amount stores milk and coffee in two stages.","Save a ratio for your everyday cup."],
      ["Foam","Gotta found large bubbles on a related LatteGo.","Consider a manual wand for pouring patterns."],
    ],
    workflow: [
      "The panel is easy to share if you only disagree on strength.",
      "Families with different milk recipes must make more adjustments.",
      [3,8,14],
      ["Two users","DaveF taps the bean icon to make a stronger coffee than his wife.","Choose the strength as you go."],
      ["Two cups","The double option excludes milk drinks.","Make each cappuccino in turn."],
    ],
    build: [
      "Front access and a removable brew unit make routine care manageable.",
      "Leave extra room to the right for cleaning.",
      [3,4,14],
      ["Front access","The tank and grounds bin slide forward.","Allow space in front of the drip tray."],
      ["Side access","The brew group comes out behind the service door.","Leave enough clearance to pull it free."],
    ],
    features: [
      "There is more control over portions than the three drink icons suggest.",
      "A saved cappuccino is enough until you need a second regular order.",
      [3,14,16,18],
      ["Portions","Only the high setting can be rewritten.","Keep the two smaller presets for guests."],
      ["Profiles","The 5400 has four user profiles.","Move up if your household needs separate recipes."],
    ],
    value: [
      "Daily milk use makes the strongest case for the LatteGo version.",
      "Check the alternatives against the drinks you make every week.",
      [9,14,15,16],
      ["Occasional milk","The EP2220/14 froths milk manually.","Check its price if most of your cups are black."],
      ["Longer menu","The EP3241/54 has two additional recipes.","Pay extra for a drink you’ll order regularly."],
    ],
  },
  sections: {
    orientation: ["A smaller cappuccino","What if the machine fills your cup with milk?","Picture a little ceramic cup that looks nearly full before the first drop of espresso lands. On the Philips 2200 LatteGo you can tap Start/Stop while the milk is pouring. The machine moves on to the coffee. Hold the same button down and you’ll stop the whole drink.","That quick tap is a good way to try a stronger-tasting cappuccino without changing the beans. If the balance is right, [3|Philips has a way to save it]. The trick is that the setting with the most lights can become your small morning coffee."],
    setup: ["The first few coffees","Start with the cup you’ll actually use","The [14|US EP2230/14] comes with three drink buttons. Check for Cappuccino and the removable container on the front. Some other machines in the 2200 series have a metal frother in its place. The [11|EP2230/10 video] shows the related LatteGo controls, although US buyers should check the /14 label for 120 V.","Follow the initial rinse and water setup in the manual. Philips allows five coffees for the machine to adjust itself. After that, try an espresso in a small cup. You’ll have a much clearer idea of whether the coffee is weak or whether it gets lost in the milk."],
    espresso: ["Black coffee","A long cup can hide the strength you like","Try the same beans at two different Coffee lengths with the bean icon unchanged. If the shorter one wins, you can make a second short coffee for the rest of your mug. If both seem thin, try a higher strength. Moving two controls at once makes it hard to tell what helped.","On a related European 2200 LatteGo, [20|Lennart Gotta] found the espresso watery and the crema quick to disappear. [10|Arne Preuss] used a fairly light roast in the manual-frother 2200 and got a pale shot with little crema. He saw the roast as one possible reason. Neither cup tells us exactly how your beans will taste on the US /14."],
    milk: ["Saving the recipe","How to teach Cappuccino two stopping points","Click the container firmly into its frame, fill it with cold milk and put your cup under both outlets. Hold the Cappuccino icon for three seconds. Look for the top quantity light and Start/Stop to pulse. Tap Start/Stop to begin.","Wait for the start light to pulse again. Tap Start/Stop when you have enough milk. The coffee follows automatically. Tap again when you have enough coffee. The [3|guide on pages 9 and 10] explains how those amounts replace the top Cappuccino setting. Next time, select that amount. The other two stay the same.","The milk texture is another matter. Gotta liked the cappuccino better than the straight shot but found the foam a little coarse. You can shorten the pour to leave room for coffee. There’s no dial to make the bubbles finer."],
    workflow: ["Two people at breakfast","A difference in strength is easy to settle","Suppose you prefer a bold coffee and your partner likes a mild one. Each of you can pick a strength with the bean icon. Your partner can also take a standard cappuccino while you use the custom amount.","The trouble comes when each of you wants a different custom ratio. You’d have to stop one cup by hand or keep programming over the other person’s setting. The [18|5400 LatteGo] is the Philips I’d look at for that household."],
    build: ["Where it fits","Leave room for the service door","The body is just under ten inches wide, but it runs about 17 inches deep. A shelf above the machine needs room for you to pour beans into the hopper. You can still pull the 1.8-liter tank and grounds bin out toward you.","Before you put the machine against a wall, check the right side. You’ll need space there to remove the brew group. [4|The parts catalog] is also worth a look if you’re considering a used machine with missing pieces."],
    features: ["The menu","What the 3200 adds to breakfast","The [16|3200 LatteGo EP3241/54] has buttons for Americano and Latte Macchiato. On the 2200 you can make an espresso and add hot water yourself. That gives you a chance to taste as you go, particularly useful if the Coffee setting runs longer than you like.","For the milk drinker, a separate latte macchiato recipe is a better reason to upgrade. The 2200 can make your cappuccino milkier but you’ll give up the custom place you might already be using."],
    value: ["Choosing a 2200","How much of your week includes milk?","For a weekend cappuccino, I’d compare the [15|EP2220/14 with the classic frother]. Someone who enjoys working with a pitcher may prefer it even at a small price difference. For milk every morning, the two washable pieces on the EP2230/14 are the part I’d pay for.","Check the model and condition before comparing listings. A [9|Grade B Carina LatteGo] and a new US EP2230/14 can show up together in a search. Compare what comes in the box and who will cover a repair."],
    ownership: ["After the last cup","Two milk pieces today, a brew group on the weekend","Separate the container and frame after use. Wash both under the tap or in the dishwasher. Make sure the channel between them is clear, then click the pieces back together before the next cappuccino.","Rinse the brew group weekly and use Philips’ coffee oil remover monthly. Follow the guide for lubrication and the [13|descaling instructions] when prompted. An AquaClean filter can change that schedule, but coffee oils still build up.","[owners]","The [8|Best Buy review] and the [17|new owner’s thread] both mention noise. I’d keep this one away from the wall shared with a light sleeper’s bedroom. Neither account gives a measured sound level."],
  },
  owners: ["What two households noticed","In an incentivized Best Buy review after a year, DaveF described turning up the strength for his own coffee while his wife preferred a milder cup. He liked the foam but used LatteGo less often than he’d expected.","A new 2200 LatteGo owner, weareallalright, found the Coffee recipe watery and stuck to espresso. The post doesn’t identify the regional model or the beans."],
  table: [
    "Which Philips makes your regular order?",
    "US model numbers matter here. The 2200 name appears on two different milk systems.",
    "Milk drinks",
    ["classic","Check US price","Choose the wand if you like to froth your own milk.","EP2220/14 · 24.6 cm wide","By hand","Espresso and Coffee","Manual frother"],
    ["philips","Check US price","Save a favorite balance in your own cup.","EP2230/14 · 24.6 cm wide","Cappuccino","Espresso and Coffee","Two-piece LatteGo"],
    ["p32","Check US price","Give a second milk drink its own button.","EP3241/54 · 24.6 cm wide","Cappuccino and Latte Macchiato","Adds Americano","Two-piece LatteGo"],
  ],
  cards: [
    "Other morning orders",
    "When another coffee machine makes more sense",
    ["classic","Occasional milk","Use the Classic wand for a weekend cappuccino if most mornings start with black coffee."],
    ["p32","A latte macchiato","Choose the 3200 for a separate tall milk drink and a one-touch Americano."],
    ["p54","Several saved recipes","The 5400 keeps four people’s drink preferences apart and has a guest option."],
    ["evo","Iced coffee","The ECAM29084SB offers an Over Ice recipe and My Latte for using the milk you pour in."],
  ],
  faq: [
    "Philips 2200 LatteGo questions",
    ["Can I froth milk on its own?","There’s no milk-only button on the US EP2230/14. If you want a jug of hot foam for other drinks, the classic frother gives you more freedom."],
    ["Can I change coffee temperature?","Yes. With the machine off, hold the coffee quantity icon until its lights come on. Tap to select normal, high or maximum, then confirm with Start/Stop."],
    ["When should I change the grind?","Philips recommends waiting 100 to 150 cups. After that, move the adjustment one step while the grinder runs and give it two or three drinks before judging the change."],
    ["Can I have decaf while the hopper holds regular beans?","Yes. Choose the preground option for one serving and use the ground coffee chute as the manual directs."],
    ["Can I make two cappuccinos together?","No. The two-cup feature applies to black coffee. Leave the LatteGo attached for the second cappuccino, then wash it."],
    ["Can I replace the LatteGo separately?","Philips sells an extra milk system. Check the compatibility list against the full model number on the machine before ordering."],
  ],
  close: ["Keep the 2200 if you both like the same cup","A quick tap during the milk pour is the best test of whether this machine suits you. Once you find the point where you can taste the coffee through the milk, you can save that cup and make it again tomorrow.","I’d spend more for a second recipe or a second person who needs their own settings. If you only disagree on how strong to make the coffee, the bean button will do."],
  method: ["This is a research-based review of the US EP2230/14. We checked the Philips specification and operating guide against owner accounts and independent tests of related 2200 machines.","Coffeedant did not test this unit. The EP2231/40 tasting, EP2220/14 espresso test and regional video provide context. They do not establish US cup temperature, noise levels or service life."],
  video: "MRM Reviews shows the related EP2230/10. Use the walkthrough for the layout of the panel and container. The US version reviewed here is the EP2230/14.",
};

export function applyAuto11(review: Review): Review {
  if (review.slug === route('eletta')) return refresh(review, 'eletta', eletta);
  if (review.slug === route('miele')) return refresh(review, 'miele', miele);
  if (review.slug === route('philips')) return refresh(review, 'philips', philips);
  return review;
}
