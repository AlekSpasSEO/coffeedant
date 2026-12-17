import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { tagVerifiedAmazonUsListing } from '../../lib/amazon-affiliate';
import { comparisonTablesHtml, internalHref, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], Triple, Triple];
const catalog = {
  connected: ['delonghi-dinamica-plus-ecam370', 'De’Longhi Dinamica Plus ECAM370.95.T'],
  start: ['delonghi-magnifica-start', 'De’Longhi Magnifica Start ECAM220.22.GB'],
  dedica: ['delonghi-dedica', 'De’Longhi Dedica EC685M'],
  current: ['delonghi-dinamica-plus-ecam38085sb', 'De’Longhi Dinamica Plus ECAM38085SB'],
  magnifica: ['delonghi-magnifica-plus', 'De’Longhi Magnifica Plus'],
  evo: ['delonghi-magnifica-evo', 'De’Longhi Magnifica Evo'],
  eletta: ['delonghi-eletta-explore-ecam450', 'De’Longhi Eletta Explore'],
  evomanual: ['delonghi-magnifica-evo-manual-milk-frother', 'De’Longhi Magnifica Evo with Manual Frother'],
  classic: ['philips-2200-classic-milk-frother', 'Philips 2200 Classic Milk Frother'],
  arte: ['delonghi-dedica-arte', 'De’Longhi Dedica Arte'],
  maestro: ['delonghi-dedica-maestro-plus', 'De’Longhi Dedica Maestro Plus'],
  early: ['delonghi-dedica-ec680m', 'De’Longhi Dedica EC680M'],
  bambino: ['breville-bambino-bes450', 'Breville Bambino'],
} as const;
type Option = keyof typeof catalog;
type Route = 'connected' | 'start' | 'dedica';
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
    label, note, href: href.startsWith('https://www.amazon.com/dp/') ? tagVerifiedAmazonUsListing(href) : href,
    affiliate: href.startsWith('https://www.amazon.com/dp/'),
  }));
  const linkEvidence = (text: string) => text
    .replace(/\[offer\|([^\]]+)\]/g, (_, label: string) => '<a data-us-review-buying href="' + sources.find(s => s.affiliate)!.href + '" target="_blank" rel="sponsored nofollow noopener">' + label + '</a>')
    .replace(/\[model:([a-z]+)\|([^\]]+)\]/g, (_, other: Option, label: string) => '<a href="' + internalHref(route(other)) + '">' + label + '</a>')
    .replace(/\[(\d+)\|([^\]]+)\]/g,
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
  const ownerId = key === 'dedica' ? 'owners-reddit-title' : 'value-reddit-title';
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
      { label: key === 'dedica' ? 'Read the US quick guide' : 'Check official support', href: sources[helpRef - 1].href, note: copy.sku },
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


const connected: Copy = {
  title: "De’Longhi Dinamica Plus ECAM370 Review – Three People Can Save a Latte Without the App",
  sku: "ECAM370.95.T",
  description: "The ECAM370.95.T remembers three sets of drink settings. See what Coffee Link adds, how the US ECAM37095TI differs and what to test on a used machine.",
  verdictLabel: "For a family with three different orders",
  verdict: "I’d buy a well-kept ECAM370.95.T at a discount if two or three people make the same drink differently. Each can teach the machine where to stop the milk and coffee, right at the screen. I’d pass at the price of a newer Dinamica Plus with full local support, even if the seller promises phone control.",
  assessment: "A latte glass with a narrow rim and a wide breakfast mug call for different pours. The ECAM370 remembers each person’s pour. Everyone still shares the beans, the grind dial and the foam setting on the lid.",
  note: "I compared De’Longhi’s regional manuals with Norbert Loose’s household records, Tom’s Coffee Corner and owners’ accounts of Coffee Link. I have not tested this machine or paired a phone with it.",
  facts: [
    ["Model","ECAM370.95.T, titanium"],
    ["Power","220–240 V, 1,450 W"],
    ["Controls","3.5-inch color touchscreen and MY"],
    ["Profiles","Three plus Guest"],
    ["Milk","LatteCrema Hot with a foam dial"],
    ["Drinks","12 advertised regional recipes"],
    ["Water tank","1.8 L"],
    ["Dimensions","236 W × 429 D × 348 H mm"],
  ],
  answers: [
    ["Does it work without a phone?","Yes. Select a profile and use MY on the screen to teach it a drink."],
    ["Can I save a different grind for each person?","No. All three use the same grinder dial."],
    ["What is the US Connected model?","ECAM37095TI. It runs on 120 V and adds TrueBrew Over Ice."],
    ["Is it good for two cappuccinos?","Yes, if you can wait for the second cup. The milk spout serves one at a time."],
    ["What would I pay extra for?","A complete carafe, verified milk delivery and a return window before I’d pay extra for Bluetooth."],
    ["Who can spend less?","A household that agrees on one espresso recipe can get by with the simpler Magnifica Start."],
  ],
  bestFor: ["A couple who like the same beans in very different milk drinks.","Someone who wants a short, strong coffee in a particular cup every day.","A buyer able to check a used carafe and try a saved recipe before committing."],
  avoidIf: ["Each person expects a different grinder setting at a tap.","Cold foam is a regular part of the order.","You need a guarantee that the app works with your phone today."],
  pros: ["The MY routine saves coffee strength and portions under each user.","Guest lets a visitor use standard recipes.","The carafe gives a choice of textures at the lid."],
  cons: ["The foam dial stays where the last person left it.","Each milk drink needs its own cycle.","The US and international menus differ despite similar names."],
  sources: [
    ["De’Longhi ECAM370.95.T support","https://www.delonghi.com/en/s/ECAM370.95.T","Original international model with instructions, setup and maintenance material."],
    ["De’Longhi Dinamica Plus ECAM370.95.T","https://www.delonghi.com/en/p/dinamica-plus-ecam370.95.t-dinamica-plus-automatic-coffee-machine/ECAM370.95.T.html?pid=0132215332","Titanium model, local menu, dimensions, power, Coffee Link and Smart One Touch."],
    ["Amazon US ECAM37095TI Connected, used, Very Good","https://www.amazon.com/dp/B08TGCTT6C?tag=coffeedant03-20","Separate US version. The December 15 offer was used and the headline advertised 18 recipes. Check current condition and accessories."],
    ["Norbert Loose at Kaffeevollautomat Berater","https://www.kaffeevollautomat-berater.de/delonghi-dinamica-plus-test/","His household used the ECAM370.95.T from 2019 through 2022. The report documents foam comparisons, rinsing, MY and app issues."],
    ["Tom’s Coffee Corner, Dinamica Plus review","https://www.youtube.com/watch?v=SnL9Tj9hpj4","Independent 2022 video for the older touchscreen layout and carafe routine."],
    ["ECAM370.95.T instructions, page 37","https://www.manualslib.com/manual/3211663/Delonghi-Dinamica-Plus-Ecam370-95-T.html?page=37","Section 11 covers the profile, accessory, aroma and stop point for a custom recipe."],
    ["ECAM370.95.T instructions, page 38","https://www.manualslib.com/manual/3211663/Delonghi-Dinamica-Plus-Ecam370-95-T.html?page=38","The three profiles retain strength and quantity. Guest recalls defaults."],
    ["Owners comparing ECAM370.95.T with ECAM380.95.TB","https://www.reddit.com/r/superautomatic/comments/1b3yi26/delonghi_dinamica_plus_38095tb_vs_37095t/","Regional model confusion in a buyer discussion. The newer suffix here differs from the US 380."],
    ["An owner’s Coffee Link and screen comparison","https://www.reddit.com/r/superautomatic/comments/16lfcpe/delonghi_dinamica_phone_app_and_machine_drink/","The posted settings show coffee volume and milk time on a connected Dinamica Plus."],
    ["Owners discussing Coffee Link startup","https://www.reddit.com/r/superautomatic/comments/196vej4","An Android user describes startup rinsing and another reader describes waiting for the connection."],
    ["ECAM370.95.T instructions, page 35","https://www.manualslib.com/manual/3211663/Delonghi-Dinamica-Plus-Ecam370-95-T.html?page=35","Grinder adjustment, delay between changes and the pre-ground funnel."],
    ["De’Longhi US ECAM37095TI support","https://www.delonghi.com/en-us/s/ECAM37095TI","Identifies the North American Dinamica Plus Connected."],
    ["De’Longhi ECAM37095TI instructions","https://m.media-amazon.com/images/I/C1bDFcT2KAL.pdf#page=1","US rating, TrueBrew Over Ice in section 8 and the North American profiles. Manufacturer manual hosted by Amazon."],
    ["Whole Latte Love ECAM37095TI","https://www.wholelattelove.com/products/delonghi-dinamica-plus-ecam37095ti-espresso-machine","US retail description counts 16 recipes. Confirm the actual drink you want against the manual."],
    ["De’Longhi US Dinamica Plus ECAM38085SB","https://www.delonghi.com/en-us/p/dinamica-plus-dinamica-plus-espresso-machine/ECAM38085SB.html?pid=0132250027","The 24-recipe US successor used for the replacement decision."],
    ["De’Longhi US Magnifica Plus","https://www.delonghi.com/en-us/p/magnifica-plus-magnifica-plus-espresso-machine/ECAM32070SB.html?pid=0132250052","Automatic hot milk and 18 recipes in a different touchscreen model."],
    ["De’Longhi US Eletta Explore","https://www.delonghi.com/en-us/p/eletta-explore-eletta-explore-espresso-machine/ECAM45086S%2BEX%3A4.html?pid=0132250196","Cold extraction and separate hot and cold milk carafes."],
  ],
  shop: [2,1,"Check ECAM370.95.T at De’Longhi","Original 220–240 V titanium model. The US Connected version is covered separately below."],
  ratings: {
    espresso: [
      "The strength and quantity controls make a short espresso easy to repeat. Every user shares the burr setting.",
      "Start with the person who drinks it straight before adding milk to the equation.",
      [4,6,11],
      ["Adjustments","The manual calls for a single click during grinding.","Taste at least two coffees before moving again."],
      ["Evidence","Loose records a broad flavor impression with few espresso tasting details.","Treat recipe control as the advantage."],
    ],
    milk: [
      "The carafe can keep two very different coffee-to-milk ratios on file and offers useful control over the foam.",
      "Remember to move the lid dial if you follow a foamy cappuccino with a flatter coffee.",
      [4,6,7],
      ["Foam comparison","The test household found coarser bubbles at the higher of two settings.","Use the middle position as a starting point."],
      ["Repeat drinks","Milk comes from one outlet for one cup.","Allow two cycles for a couple."],
    ],
    workflow: [
      "Selecting an icon before brewing spares regular users another trip through the quantity settings.",
      "Give each person their own profile before changing the defaults.",
      [2,6,7],
      ["Memory","Each profile stores favorite strength and portions.","Teach it with the cup you plan to use."],
      ["Visitors","Guest retrieves standard settings.","Give a visitor a clean starting point."],
    ],
    build: [
      "The slim body has room for a substantial tank, though the carafe needs space at the front.",
      "Include a glass and the jug when checking your counter.",
      [2,4],
      ["Clearance","Loose measured up to 13.5 cm below the spouts.","Check the height of a latte glass."],
      ["Connection","That household also reported water at the carafe coupling.","Inspect the joint on a used unit."],
    ],
    features: [
      "Coffee Link once offered numerical recipe editing. The machine already handles the settings most households need.",
      "Test the app yourself if that extra precision is the attraction.",
      [2,4,7,9],
      ["Screen","MY works directly on the display.","Save a drink even if a phone cannot connect."],
      ["App","One owner showed milk time in seconds.","Judge the fill in your glass as well."],
    ],
    value: [
      "Three saved routines justify paying more than for a basic shared preset. Used condition can erase the advantage.",
      "Compare the total after replacing missing milk parts with a supported alternative.",
      [3,12,13,15],
      ["US offer","The Connected unit checked was used.","Confirm seller terms and original parts."],
      ["Alternative","The later US 380 advertises 24 recipes.","Favor it at a similar all-in price with better coverage."],
    ],
  },
  sections: {
    orientation: ["Model check","Which Dinamica Plus is on the counter?","Look for the full number on the rating label. [2|De’Longhi’s titanium ECAM370.95.T] is the 220–240 V, 1,450 W machine reviewed and scored here. Its regional menu includes Long, Doppio+ and Coffee Pot. De’Longhi advertises 12 recipes.","US buyers should look for [12|ECAM37095TI Connected]. Its [13|North American manual] gives 120 V, 60 Hz and 1,250 W and describes TrueBrew Over Ice. That drink is absent from the original regional list. Whole Latte Love counts 16 recipes on the US unit and Amazon advertises 18. I’d ask for a picture of the actual drink screen before paying for a particular preset.","The [offer|US ECAM37095TI Connected on Amazon, used, Very Good] was a separate regional offer at our December 15 check. Confirm the label, carafe, water spout and return terms. A similarly named ECAM35075SI belongs to the earlier Dinamica line."],
    setup: ["First drinks","Teach it two versions of the same latte","Start with the smaller glass. Pick your profile icon, attach the carafe and open MY. Select latte macchiato and set the strength. Stop the milk where you want it, then stop the coffee. Leave headroom for that second pour. Accept the prompt to save.","Switch profiles before repeating this with the large mug. [6|De’Longhi describes the controls] and [4|Norbert Loose describes the two stops] in his household’s account. To check a used machine, go back to the first profile and repeat the drink in the small glass. You’ll learn considerably more from that refill than a photo of a lit screen."],
    espresso: ["Coffee","Where the three profiles meet","The grinder is the compromise. If a short espresso runs too quickly and tastes thin, the temptation is to go finer straight away. First check how much coffee you’re asking it to deliver. Loose lists a 40 ml factory espresso. Try a shorter pour at the same strength before changing everyone’s grind.","If you still need a change, [11|the instructions] call for one click while the mill runs. Allow at least two coffees before judging. Loose’s team recorded a favorable general impression of the coffee but kept little detail on espresso flavor or temperature. I’d choose this machine for repeating a recipe over chasing a particular tasting note."],
    milk: ["LatteCrema Hot","The dial has no memory","Milk quantity and foam texture are two separate decisions. The screen takes care of how long the pour lasts. The person making the drink chooses how much air to add with the dial on the carafe.","Loose’s household made matching latte macchiatos at settings two and three. Both held their foam well after five minutes, with larger bubbles at three. I’d leave it at two if everybody can agree. Otherwise check the lid before pressing the drink button, especially if the last person made a tall cappuccino."],
    workflow: ["At breakfast","A guest can keep the family settings intact","The [7|Guest profile] serves factory recipes. It’s a good place to start if somebody asks what a standard flat white tastes like or you want to compare the original with your own. Frequently chosen drinks move forward on the display, so look for the name before tapping by habit.","For two milk coffees, finish one and move the second cup under both spouts. The 2x Espresso option helps with two black coffees. It won’t send milk to both cups. Run the carafe cleaning cycle after the last round."],
    build: ["Counter space","Will a tall glass fit under both outlets?","The case measures 23.6 cm across and 42.9 cm deep. Loose measured the coffee spouts from 8.4 to 13.5 cm above the tray. Measure the glass with its base included, then check that the milk tube reaches inside the rim. A flared mug with a thick handle can be awkward beside the carafe.","During a secondhand demonstration, watch the socket when the jug comes away. Loose’s team saw water escape from the connection. Ask the seller to make a milk drink and show the rinse so you can see where the water goes on that particular machine."],
    features: ["Coffee Link","What a phone adds to a drink you can already save","One [9|owner’s screenshots] show the difference nicely. The phone allowed coffee settings in milliliters and milk in seconds. On the screen you watch the drink rise and tap stop. The app is handy for a small change to a recipe you already like. Seconds still won’t tell you how high a layer of foam will sit in a narrow glass.","Loose’s testers paired over Bluetooth but had trouble switching language and user profiles. That was during their 2019–2022 ownership. If app control matters, try pairing, changing a drink and recalling it on your own phone while you can still return the machine. A Bluetooth symbol alone can’t tell you whether all three steps work."],
    value: ["Buying used","What would make the older 370 a good deal?","Put a price on any missing jug, lid, intake tube or hot water spout. Then compare the total with a locally supported [model:current|Dinamica Plus ECAM38085SB]. The US 380 offers 24 recipes. At similar money I’d take a newer unit with clear return and warranty terms.","A complete 370 for appreciably less makes sense if the drinks you want are on its screen. I’d put the saving toward beans instead of a longer menu. For a household split between hot cappuccinos and cold foam, the [model:eletta|Eletta Explore] adds a second carafe that changes what you can make.","[owners]"],
    ownership: ["Upkeep","Where the other water in the tank goes","Loose measured about 60 ml for a carafe rinse on his unit. That’s more water than the default espresso uses. Keep a small cup by the machine for the rinse and empty the tray when the float rises. A 1.8 L tank goes quicker than a count of espresso shots suggests.","The rinse clears the milk path after serving. Take the lid, pickup tube and outlet apart for washing as the [1|care guide] shows. For a secondhand unit, ask to see inside the lid before buying. Dried milk there is a good reason to budget for parts or walk away."],
  },
  owners: ["How owners used the phone","One owner kept the app for its detailed drink descriptions and the ability to make numerical changes.","An Android user reported a rinse when starting remotely. Another described waiting to connect. Leave a rinse cup in place if you try this.","These accounts describe individual setups. Phone software and regional versions may differ today."],
  table: [
    "Which machine earns the extra money?",
    "The ECAM370.95.T is the regional reference. The other two rows use US specifications. Compare local versions and coverage before comparing prices.",
    "Drink choices",
    ["connected","Check local stock","Save three household orders on the machine.","23.6 cm wide","12 advertised","One hopper, MY recipes","Hot milk with a lid dial"],
    ["current","Check US price","Choose a wider hot menu and current local support.","9.3 in wide","24 advertised","One hopper, Coffee Pot","LatteCrema Hot"],
    ["eletta","Check US price","Make cold foam as well as hot cappuccinos.","10.25 in wide","Hot and cold","One hopper, Cold Brew","Hot and Cool carafes"],
  ],
  cards: [
    "Other households",
    "Where I’d spend the difference",
    ["current","More hot drinks","Look at the newer US model if a complete 370 costs nearly as much."],
    ["magnifica","An automatic milk alternative","Check the 18-recipe Magnifica Plus if you want a touchscreen and local retail support."],
    ["eletta","Iced milk drinks","Choose separate carafes for hot and cold foam."],
    ["start","One shared coffee","The manual-frother Start makes sense if most cups are black."],
  ],
  faq: [
    "Living with the ECAM370",
    ["Can you use a scoop of decaf?","Yes. Switch the machine on, select pre-ground and add one level measure through the funnel. Make one cup at a time."],
    ["Can a visitor get the original espresso?","Select Guest to try the standard version without altering someone’s saved drink."],
    ["Why did a favorite move on the screen?","The display takes recent use into account and brings frequently selected drinks forward. Check the drink name before pressing."],
    ["Can it make a hotter espresso?","Try a rinse before brewing and warm a thick cup with hot water. See the coffee temperature setting in the machine’s menu as well."],
    ["Does the Coffee Pot option froth a pitcher of milk?","No. Coffee Pot is a black coffee program. Use individual milk recipes for a group."],
    ["Can I keep unused milk in the carafe?","The guide allows the carafe to go back into the refrigerator. Run the milk circuit clean cycle first and keep up with full disassembly and washing."],
  ],
  close: ["A good 370 should earn its keep with your phone in a drawer","I’d want to see a small latte, a large one and the small one again. If the 370 remembers all three pours correctly and the jug rinses cleanly, the useful part of this machine is right there on the counter.","Pay for a complete, locally compatible example at a saving. If an app is the sole reason to buy, hold off until you can prove the exact function you need on your phone."],
  method: ["Coffeedant compared De’Longhi’s ECAM370.95.T and US ECAM37095TI documents with Norbert Loose’s home records, Tom’s Coffee Corner and owner discussions. This is desk research.","The score covers the regional ECAM370.95.T. We have not brewed on either version, verified present phone compatibility or inspected the used listing’s accessories."],
  video: "Tom’s Coffee Corner demonstrates the earlier Dinamica Plus. Watch for the screen and jug controls. The model label and your local manual settle the menu.",
};

const start: Copy = {
  title: "De’Longhi Magnifica Start Review – The Fourth Button Is Steam, So Bring a Pitcher",
  sku: "ECAM220.22.GB",
  description: "The manual-frother Magnifica Start makes espresso, coffee and Americano. Here’s how to spot the right version and decide whether a milk carafe is worth extra.",
  verdictLabel: "For weekday Americanos and weekend cappuccinos",
  verdict: "If you drink an Americano most mornings and enjoy frothing milk on Saturday, I’d buy the manual Magnifica Start. The ECAM220.22.GB grinds and pours three black coffees. The fourth choice heats the machine for steam. For a weekday latte you want ready while you pack lunch, choose a LatteCrema model.",
  assessment: "The Americano button is the reason I’d pick this Start over a basic two-coffee automatic. It adds water for you. To add warm milk, you still stand at the machine, turn the dial and wash the frother.",
  note: "I checked the gray ECAM220.22.GB against De’Longhi’s drink charts and compared it with reports on the silver North American version. This is a research review.",
  facts: [
    ["Model","ECAM220.22.GB, gray and black"],
    ["Coffee","Espresso, Coffee and Americano"],
    ["Milk","Manual steam frother"],
    ["Water tank","1.8 L"],
    ["Bean hopper","250 g"],
    ["Grounds bin","Up to 14 portions"],
    ["Cup clearance","Up to 140 mm"],
    ["Dimensions","240 W × 440 D × 350 H mm"],
    ["Weight","8.8 kg"],
    ["Power","220–240 V, 1,450 W"],
  ],
  answers: [
    ["What does the fourth icon make?","It selects steam. You need a jug of milk and the dial on the machine."],
    ["Does it have an Americano button?","Yes on ECAM220.22.GB and the US ECAM22022SB. Check the suffix on other Starts."],
    ["Can it fill a large mug?","The spouts allow up to 140 mm on the gray model. The standard Americano is only about 150 ml."],
    ["Can I change the pour size?","Yes. Hold the drink control to enter programming, then press it again at the amount you want."],
    ["Which US model has the same menu?","Silver and black ECAM22022SB has all three coffees, manual steam and a 120 V rating."],
    ["What would justify an upgrade?","A daily one-touch latte or a regular Over Ice order. Different Evo versions solve those two needs."],
  ],
  bestFor: ["Americano drinkers who want one button from beans to cup.","People who share a favorite mug size.","Someone happy to steam milk for the occasional cappuccino."],
  avoidIf: ["The first job of the day is making three lattes.","You want separate drink settings saved under different names.","You are buying specifically for the Long or Over Ice program."],
  pros: ["Coffee and Americano are separate choices.","The drink buttons can remember the level in your cup.","There is no milk container to clean on black coffee days."],
  cons: ["Steam still means handling the jug, dial and nozzle.","A tall cup may fit even though one recipe fills only part of it.","The Start name appears on machines with different milk controls."],
  sources: [
    ["De’Longhi Philippines ECAM220.22.GB","https://delonghi.ph/products/delonghi-automatic-coffee-machine-magnifica-start-ecam220-22-gb","The regional page identifies all four selections, gray body, 1.8 L tank, cup height and electrical rating."],
    ["De’Longhi Magnifica Start ECAM220.22.GB support","https://www.delonghi.com/en/s/ECAM220.22.GB","Exact instructions, quick guide, water hardness setting and cleaning steps."],
    ["De’Longhi UK ECAM220.22.GB","https://www.delonghi.com/en-gb/p/magnifica-start-magnifica-start-automatic-coffee-machine---grey-black/ECAM220.22.GB.html","The drinks table lists Americano. A feature paragraph mentions Long, which conflicts with the table."],
    ["Claire at Better Coffee Days, May 2026","https://bettercoffeedays.com/delonghi-magnifica-start-ecam22022sb-review/","A two-year owner account for the US ECAM22022SB with shorter espresso settings and infrequent manual milk use."],
    ["Mr.Coffee Reviews, Magnifica Start walkthrough","https://www.youtube.com/watch?v=w9A5ZaHnRgQ","Independent video overview of version differences, settings and care. Confirm the controls against your own manual."],
    ["De’Longhi ECAM22X.2Y and 22X.3Y operating instructions","https://www.delonghi.com/medias/ECAM22031SB-320153?context=bWFzdGVyfGRhbV9tYW51YWxzfDg4OTQ4NTd8YXBwbGljYXRpb24vcGRmfGFHTmhMMmcxTVM4NE1UYzRPVEl5TXpjek1USXpNQzlGUTBGTk1qSXdNekZUUWkwek1qQXhOVE18NmYzZGE5NGY3NTgwNWNjZWI5MGEwN2I1MjI5OWMxYTBlOWRhY2ZlMmNjMDcyYWIwMTlkZTUzODZmNTg0NjkwNA","Family guide, sections 7 to 9, for quantity memory, grinding, steaming and hot water. Drink selection varies by suffix."],
    ["Magnifica Start ECAM220.22.GB manual, section 7.1","https://api.cenoteka.rs/uploads/2023/03/uputstvo-za-upotrebu-delonghi-aparat-za-kafu-ecam220-22-gb-magnifica-start-641042af81b92.pdf","Regional copy of the manufacturer’s volume table with separate coffee and water quantities for Americano."],
    ["An ECAM220.22 owner with unexpected labels","https://www.reddit.com/r/superautomatic/comments/1hdi2sc","One reported mismatch between a manual machine and its icons. The owner says De’Longhi arranged a replacement."],
    ["Owners comparing the Start, Evo and Philips","https://www.reddit.com/r/superautomatic/comments/16xvt0o/delonghi_magnifica_evo_vs_delonghi_magnifica/","Discussion of the ECAM220.22.GB menu alongside other manual-frother machines."],
    ["De’Longhi US silver ECAM22022SB support","https://www.delonghi.com/en-us/s/ECAM22022SB","US code and guides for the manual-frother silver version."],
    ["De’Longhi Canada ECAM22022SB","https://www.delonghi.com/en-ca/p/magnifica-start-magnifica-start-espresso-machine/ECAM22022SB.html?pid=0132240002","North American drink list, steam and hot water, 120 V rating and 60.87 oz tank."],
    ["De’Longhi North America milk demonstration","https://www.youtube.com/watch?v=Q6h5hGTpGIg","Manufacturer video for ECAM22022B and ECAM22022SB showing hands-on frothing."],
    ["Amazon US Magnifica Start ECAM22022SB, silver","https://www.amazon.com/dp/B0CWCHHDK5?tag=coffeedant03-20","Separate US listing checked December 15. Confirm condition, package and model before ordering."],
    ["TechRadar’s Magnifica Start test","https://www.techradar.com/home/coffee-machines/delonghi-magnifica-start-review","The Australian ECAM220.61.W used a LatteCrema carafe. Its automatic milk results apply to that version."],
    ["De’Longhi US Magnifica Evo ECAM29043SB","https://www.delonghi.com/en-us/p/magnifica-evo-magnifica-evo-espresso-machine/ECAM29043SB.html","Manual-frother alternative with Long and Over Ice."],
    ["De’Longhi US Magnifica Evo ECAM29084SB","https://www.delonghi.com/en-us/p/magnifica-evo-magnifica-evo-espresso-machine--automatic-milk-frother/ECAM29084SB.html","The carafe alternative used in the milk comparison."],
    ["Philips 2200 EP2220/14 specifications","https://www.documents.philips.com/assets/20211224/987a5ff030c048739a99ae080101c0de.pdf","Two black coffee presets with the Classic Milk Frother."],
    ["Machine & Bean on ECAM220.22.GB","https://machineandbean.com/catalogue/reviews/uk/delonghi-magnifica-start/","An independent document review of the UK machine that distinguishes manual and automatic versions."],
  ],
  shop: [1,2,"Check the gray ECAM220.22.GB","De’Longhi Philippines. See the US section below for the separate silver 120 V option."],
  ratings: {
    espresso: [
      "A short espresso and two ways to make a longer black coffee cover the orders I’d expect from a small household.",
      "Start by comparing the two longer drinks before settling on a bean or grind change.",
      [1,4,6,7],
      ["Portion","The factory espresso is about 40 ml in the regional chart.","Try stopping sooner if you want a more concentrated sip."],
      ["Preference","A US owner liked a shorter espresso and left Americano alone.","Taste each drink before programming all three."],
    ],
    milk: [
      "The sleeve helps build foam but leaves the timing, pouring and cleanup to the person making coffee.",
      "A useful extra if you already own a pitcher and enjoy using it.",
      [4,6,12],
      ["Steam","A button and a dial start the flow.","Stay with the jug."],
      ["Afterward","Milk touches the removable frother parts.","Allow time to flush, cool and wash them."],
    ],
    workflow: [
      "The two longer coffees have buttons of their own. You can walk away during an Americano.",
      "Milk turns it into a different breakfast routine.",
      [1,3,6],
      ["Black coffee","The machine grinds and stops the drink.","Place the cup and select a strength."],
      ["Saved volume","The drink button remembers the programmed amount.","Agree on a standard cup size with anyone sharing it."],
    ],
    build: [
      "A 24 cm body leaves room for a jug on many counters, though the 44 cm depth merits measuring.",
      "Set out your mug and pitcher before committing to a corner.",
      [1,2],
      ["Spouts","The maximum cup height is 14 cm.","Measure a travel cup without the lid."],
      ["Beans","The top hopper takes 250 g.","Leave room above the lid to tip in beans."],
    ],
    features: [
      "A dedicated Americano has more everyday value here than a long list of milk recipes would for a black coffee drinker.",
      "Buy the three coffees you can identify on the panel.",
      [1,3,7,11],
      ["Coffee and water","The Americano chart lists two portions.","Try it beside Coffee with the same beans."],
      ["Different versions","The UK feature copy also mentions Long.","Use the exact recipe chart to check the menu."],
    ],
    value: [
      "The manual model makes sense if the steam wand will sit idle most days.",
      "Spend on a carafe only when it will replace work you actually do.",
      [4,13,15,16],
      ["Weekend milk","One owner’s milk use settled at about weekly.","Estimate what you will make on a busy day."],
      ["Upgrades","The two US Evos differ in both recipes and frothing hardware.","Choose the suffix before looking at the price."],
    ],
  },
  sections: {
    orientation: ["Before ordering","Find the wand beside the coffee spouts","The manual Magnifica Start has a narrow frother and a steam dial. The automatic version has a milk jug that clips to the front. A product photo with a cappuccino next to the machine tells you very little about who made the foam.","The score here covers the gray and black [1|ECAM220.22.GB], rated at 220–240 V and 1,450 W. De’Longhi counts Steam alongside Espresso, Coffee and Americano. The [3|UK technical table] agrees on the three coffees, although another paragraph says Long. I would buy this version for Americano and expect no separate Long button.","The [11|silver and black ECAM22022SB] is the 120 V, 1,250 W North American option. It keeps those three coffees, manual steam and hot water. The [offer|US ECAM22022SB in silver on Amazon] had an offer at our December 15 check. Confirm the condition and accessories with the seller."],
    setup: ["First morning","Put your regular mug under the spouts","Set the water hardness as shown in the [2|Start instructions] and complete the first rinse. Use beans you already know. Make Coffee and Americano at the same intensity in similar mugs. You can do this before touching the grinder.","The [7|regional drink chart] explains why a mug might look surprisingly empty. Coffee starts around 180 ml. The Americano combines roughly 40 ml of espresso with 110 ml of water. That makes about 150 ml, only half a 300 ml mug. Start with the one you prefer, then decide how much more you actually want."],
    espresso: ["In the cup","What if the Americano tastes better than Coffee?","That would settle my order. With Americano, much of the water goes straight into the cup after the espresso. Coffee makes its longer drink through the grounds. Changing the recipe can do more for the flavor than moving the grinder a notch.","[4|Claire at Better Coffee Days] writes that after two years with the North American manual model she kept the standard Americano and shortened her espresso to about 30 ml. That’s a useful experiment if you find the last part of an espresso watery. Her preferred grind belongs to her beans.","If even a short espresso runs too slowly, adjust the grinder one step toward 7 while it runs. Give it at least two coffees to take effect. De’Longhi specifies one step toward 1 for a fuller cup. Change one thing at a time so you know which helped."],
    milk: ["Manual frother","What happens when you press Steam?","Brew the coffee first. Put cold milk in a jug with plenty of room above it. De’Longhi suggests about 100 ml per cappuccino and warns that the milk can double or triple in volume. A half-full pitcher can already be too full.","With the sleeve in the milk, press Steam. Wait for the light to blink rapidly, open the dial and watch the milk rise. Close the dial before removing the pitcher, then pour. The [12|North American demonstration] shows the silver model in action.","Claire describes thick foam with cold whole milk and found herself using the frother about once a week. By contrast, [14|TechRadar’s Australian review] describes oat milk from an automatic ECAM220.61.W. A glowing report on that carafe tells us little about what this sleeve can do."],
    workflow: ["Shared kitchen","Save a size without handing over your morning mug","For a permanent change, hold the drink button until the indicator starts flashing rapidly. Let it pour and press the same button at the level you want. The [6|family instructions] explain how to save the quantity. Mark your ideal fill with a strip of tape on the outside of a clear glass if it helps.","For one smaller cup, start the drink normally and press again to stop early. Everyone else gets the familiar amount next time. If each of you wants your own stored recipe, a machine with profiles earns its extra cost."],
    build: ["Fit","Check depth before width","The body is 24 cm wide, 44 cm deep and 35 cm high. An overhead shelf can leave enough height for the case but very little for pouring beans into the 250 g hopper. Leave room alongside the machine to turn the pitcher and in front to pull the tray out.","The coffee spouts take cups up to 14 cm tall. Measure your travel mug with its lid off. A cup can fit under the spouts and still require a second brew to fill it."],
    features: ["The control panel","Which extra buttons would you actually use?","A separate Americano saves the step of moving your cup across to the hot water outlet. That pays off every morning for somebody who normally tops up a shot by hand. The simple [model:classic|Philips 2200 Classic] already covers Espresso and Coffee if those are your only orders.","For an iced afternoon drink, the [model:evomanual|US Magnifica Evo ECAM29043SB] has an Over Ice program and keeps manual milk. It also gives Long a button of its own. Paying for it just to get out of steaming would leave you standing in exactly the same place."],
    value: ["Cost","Count the pitchers in a typical week","One on a Sunday makes the manual Start a sensible buy. Ten before Friday makes a stronger case for the [model:evo|ECAM29084SB Evo with LatteCrema]. Compare the local prices and include a pitcher if you need one. The automated model still leaves a milk container and lid to wash.","[owners]"],
    ownership: ["Cleaning","Black coffee days are the easy ones","Catch the startup rinse in a spare cup. Keep an eye on the tray even when the 14-portion grounds bin looks nearly empty. The machine rinses with water from the 1.8 L tank and that water has to go somewhere.","After milk, follow the steam cleanup sequence in the manual. Run a little water through the outlet, close the dial and let the parts cool. Take off the sleeve and clean the nozzle underneath. A wipe around the outside misses the places that pull in air.","The infuser comes out for rinsing once the machine has shut down correctly. Use the normal power button first and follow the care section for removal. Descale when prompted, using the sequence for your panel."],
  },
  owners: ["A photo is worth asking for","An ECAM220.22 buyer reported that the panel showed the wrong icons even though the controls delivered the expected drinks. The buyer said De’Longhi would replace the machine.","A separate discussion compared the manual Start with a manual Evo and Philips 3200. An Evo in a different market can come with a jug, so ask for the suffix as well as the family name.","These are individual reports. One unusual panel tells us where to look, without establishing a recurring defect."],
  table: [
    "Do you need a fourth coffee or automatic milk?",
    "The gray Start uses the international specification. The Evo rows identify US models. Confirm the model number and voltage in your market.",
    "Extra recipe",
    ["start","Check regional price","Press once for an Americano and steam milk yourself.","24 cm wide","Americano","Espresso and Coffee","Manual steam"],
    ["evomanual","Check US price","Keep the pitcher and add an iced option.","9.4 in wide","Over Ice and Long","Includes Americano","Manual steam"],
    ["evo","Check US price","Let the carafe serve a latte.","9.45 in wide","Latte macchiato","Grinds for each drink","Automatic carafe"],
  ],
  cards: [
    "Other options",
    "If a different button would matter more",
    ["classic","Two regular black coffees","The Philips Classic keeps the wand and covers Espresso and Coffee."],
    ["evomanual","Iced afternoons","ECAM29043SB adds Over Ice for a drink you would otherwise have to improvise."],
    ["evo","Weekday lattes","ECAM29084SB adds automatic milk for anyone tired of holding a jug."],
    ["connected","Individual orders","The older Dinamica Plus stores recipes under three profiles, useful if you can find a complete local example."],
  ],
  faq: [
    "Questions about the manual Start",
    ["Can it make two espressos?","Yes. Place a cup under each coffee outlet and use the two-cup selection with Espresso. The option doesn’t double every recipe."],
    ["Can I make decaf without changing the beans?","Yes. Select pre-ground and follow the one-cup directions for a level scoop in the separate funnel."],
    ["Where does hot water come out?","Use the steam and hot water outlet with a cup underneath. Close the dial once you have enough."],
    ["Is the Start name enough to order a replacement frother?","Use the full model and the service information on the rating plate when ordering a sleeve or nozzle. The Start family also includes carafe machines."],
    ["What if the grinder sounds busy but the coffee drips?","With beans in the hopper, check the grind setting and follow the manual’s single-step adjustment. Clean the spouts and infuser if the problem continues."],
    ["Is a pitcher included?","Check the box contents for the exact offer. A photo of steamed milk doesn’t establish that a pitcher comes with the machine."],
  ],
  close: ["The best reason to buy this Start is your Americano","If your normal order is a shot topped up with hot water, this little panel saves you a step every morning. The steam sleeve gives you the option of a cappuccino when there’s time for it.","For a family that reaches for the milk before it reaches for the beans, I’d put the money toward a carafe version from the start."],
  method: ["This desk review uses De’Longhi’s regional guides, Claire’s report on the US manual model, Mr.Coffee Reviews, TechRadar’s separate carafe test and owner discussions.","We did not brew on the ECAM220.22.GB. The score applies to that model. The silver ECAM22022SB is a North American alternative, and its milk results and bundle may differ."],
  video: "Mr.Coffee Reviews walks through the Magnifica Start range. Match the controls to the frother and model code before following a setting.",
};

const dedica: Copy = {
  title: "De’Longhi Dedica EC685 Review – Two Small Upgrades Make Room for a Taller Latte",
  sku: "EC685M",
  description: "The EC685M adds a lower cup tray and a choice of hot milk or foam over the EC680. Check both on a used Dedica before paying extra for the DeLuxe.",
  verdictLabel: "A slim pick for a tall latte glass",
  verdict: "I’d choose the Dedica EC685M over an EC680 if your favorite glass is almost 4½ inches tall or you prefer hot milk with very little foam. The lower tray and adjustable frother earn their keep every morning. For straight espresso in a small cup, I’d buy the better-kept machine at the lower price.",
  assessment: "At 5.9 inches wide, this Dedica has room for one tall glass or a pair of small espresso cups. The supplied baskets make it easy to start with pre-ground coffee. If you want to practice pouring patterns, compare the cost of a Dedica Arte before buying extras.",
  note: "I checked the US DeLuxe against De’Longhi’s EC680 comparison, GearLab’s EC685M test and Helen McCue’s experience with the white EC685. This is a desk review of the stock machine.",
  facts: [
    ["Model","US Dedica DeLuxe EC685M"],
    ["Type","Semi-automatic espresso machine"],
    ["Width","5.9 inches"],
    ["Cup clearance","Up to 4.68 inches with the lower tray"],
    ["Coffee","51 mm pressurized baskets and E.S.E. pod filter"],
    ["Milk","Manual sleeve with Hot Milk and Cappuccino settings"],
    ["Heating","Thermoblock, brew then steam"],
    ["Water tank","37.2 fl oz on the US product sheet"],
    ["Power","120 V, 60 Hz"],
  ],
  answers: [
    ["What changed from the EC680?","A second cup level and a frother with Hot Milk and Cappuccino positions."],
    ["Does my glass fit?","The US chart gives a maximum of 4.68 inches. Leave room to slide the rim past the spouts."],
    ["Does it grind the beans?","No. Use espresso-ground coffee, a separate grinder or compatible flat paper pods."],
    ["Can I stop the shot early?","Yes. Press the active brew button again, or program a shorter portion for next time."],
    ["Will it steam during a shot?","No. Brew first, switch to steam, then cool the machine before the next espresso."],
    ["What was available on Amazon US?","The metallic EC685M we found was used, graded Like New. Verify the included filters and tray pieces."],
  ],
  bestFor: ["A narrow kitchen where the morning drink goes into a tall glass.","A household that alternates hot milk and airy cappuccino foam.","A beginner who prefers to start with ground coffee or E.S.E. pods."],
  avoidIf: ["You own a well-kept EC680 and only drink small espressos.","You want precise control over milk texture for latte art.","Several people want fresh shots and individually steamed milk at once."],
  pros: ["Two cup levels let you brew close to a small cup or directly into a taller glass.","The adjustable sleeve can heat milk with less foam.","The original double-wall baskets are forgiving with pre-ground espresso."],
  cons: ["The tray leaves little room for two wide cups.","Brew temperature needs to come down after steaming.","A missing lower tray or frother sleeve takes away a reason to choose this model."],
  sources: [
    ["De’Longhi US EC685M support","https://www.delonghi.com/en-us/s/EC685M","Model-specific guide, preparation videos and cleaning information for the Dedica DeLuxe."],
    ["De’Longhi EC685M quick guide","https://library.delonghigroup.com/assetbank-delonghi/action/directLinkImage?assetId=282348&download=true","The US support center’s illustrated reference for baskets, controls, milk and care."],
    ["De’Longhi US spare parts","https://www.delonghi.com/en-us/customer-service/spare-parts","Use the model and production details to request the correct tray or frother assembly."],
    ["De’Longhi US coffee accessories","https://www.delonghi.com/en-us/c/coffee-e-espresso/accessories-e-maintenance","Accessory catalog for pricing optional items. Confirm individual compatibility."],
    ["De’Longhi US warranty information","https://www.delonghi.com/en-us/customer-service/warranty","General terms and contact route. Check a used offer’s coverage directly."],
    ["Max Mutter at GearLab, April 2018","https://www.techgearlab.com/reviews/kitchen/espresso-machine/delonghi-ec685m","US EC685M espresso, cappuccino foam, cleaning and a timed descale."],
    ["Arne Preuss at Coffeeness","https://www.coffeeness.de/en/delonghi-dedica-review/","Dedica DeLuxe thermoblock, three heat choices, stock 51 mm baskets and adjustable sleeve."],
    ["Kev at Coffee Blog on the EC685","https://coffeeblog.co.uk/delonghi-dedica-coffee-machine-review/","Explains how the grinder requirement changes when moving away from the supplied pressurized baskets."],
    ["Tom’s Coffee Corner, Dedica guide","https://tomscoffeecorner.com/delonghi-dedica-the-ultimate-review/","Preparation, warmup, steam recovery and the implications of changing the basket."],
    ["Whole Latte Love, Dedica Arte EC885M","https://www.wholelattelove.com/products/delonghi-ec885m-dedica-arte-espresso-machine","The alternative machine’s manual My LatteArt wand."],
    ["Tom’s Coffee Corner, Dedica video","https://www.youtube.com/watch?v=G-GeZ9fbajw","Independent July 2022 demonstration for the portafilter and milk routine."],
    ["An EC685M owner’s beginner guide","https://www.reddit.com/r/espresso/comments/1o4nsoh/delonghi_dedica_ec685m_a_beginners_guide_by_an/","One user’s approach to the three-button settings menu."],
    ["Dedica owner Q&A","https://www.reddit.com/r/espresso/comments/197qgzr/delonghi_dedica_reviewama/","Compares the original sleeve and baskets with a modified machine and a separate grinder."],
    ["An older Dedica owner’s repair question","https://www.reddit.com/r/espresso/comments/1j7p0pz/is_my_machine_repairable_delonghi_dedica/","The writer could not confirm the exact model. The account suggests a flow check and gives no model-specific failure rate."],
    ["Best Buy US metallic Dedica EC685M","https://www.bestbuy.com/product/delonghi-dedica-espresso-machine-with-15-bars-of-pressure-and-milk-frother-metal/6307958","Retail model and finish cross-check. User reviews can include other colors."],
    ["Walmart US white Dedica listing","https://www.walmart.com/ip/De-Longhi-15-Bar-Stainless-Steel-Espresso-and-Cappuccino-Machine/40440289","A similarly presented white machine. Seller descriptions and owner feedback may cover several variants."],
    ["Amazon US EC685M metallic, used, Like New","https://www.amazon.com/dp/B072WZL4ZT?tag=coffeedant03-20","December 15 condition check. The listing calls it automatic and says 35 oz. Confirm the label and contents."],
    ["De’Longhi US Dedica DeLuxe EC685M","https://www.delonghi.com/en-us/p/dedica-manual-espresso-makers-dedica-deluxe-espresso-machine/EC685M.html?pid=0132106179","US product chart for maximum cup height, tank, voltage and the manual milk system."],
    ["De’Longhi Canada on an incomplete Dedica descale","https://www.delonghi.com/en-ca/faqs/I-am-having-difficulty-on-descaling-Dedica-pump-espresso.-What-can-I-do/a/585897","Special follow-up for a still-flashing reminder after the rinse."],
    ["De’Longhi on the difference between EC680 and EC685","https://www.delonghi.com/en-us/faqs/Which-is-the-difference-between-Dedica-EC680-and-EC685/a/82179","The maker identifies the two-position frother and additional cup level."],
    ["Helen McCue at TechRadar, August 2021","https://www.techradar.com/reviews/delonghi-dedica-style-ec685","White EC685.W test with E.S.E. pods and grounds, 150 ml of milk, cup fit and cooling between drinks."],
    ["De’Longhi US on two lights blinking after frothing","https://www.delonghi.com/en-us/faqs/Why-are-the-control-panel-lights-flashing-after-I-used-the-frother-on-my-Dedica/a/82729","How to cool the Dedica through the steam outlet and return the dial to its closed position."],
    ["De’Longhi EC685 family operating instructions","https://www.delonghi.com/medias/EC685M-296210?context=bWFzdGVyfGRhbV9tYW51YWxzfDIyNTcxMDV8YXBwbGljYXRpb24vcGRmfGFESTJMMmczWmk4NE1EWTJOamMxTnpFd016WTBOaTlGUXpZNE5VMHRNamsyTWpFd3wzZWFlZjczYTM1YjQ0ZDRlNTBlNDdiZGY4NWI4NDJlZTUwMDZjMWUxZTM4NzYzYWI5YjQ4MGYyYzYwZjJmZmRk","Sections on programming cup quantities, hot milk, purging and cleaning the frother."],
    ["De’Longhi US Dedica Maestro Plus EC950M","https://www.delonghi.com/en-us/p/dedica-maestro-dedica-maestro-plus-espresso-machine-with-automatic-steam-wand/EC950M.html","Automatic steaming alternative with temperature and texture choices."],
    ["De’Longhi US authorized retailers","https://www.delonghi.com/en-us/customer-service/where-to-buy","Why the seller and proof of purchase matter for warranty questions."],
  ],
  shop: [18,2,"Check EC685M at De’Longhi","US DeLuxe reference. The Amazon example checked was used, graded Like New."],
  ratings: {
    espresso: [
      "Ground coffee and paper pods both have a place here. The pressurized filters leave less scope to shape extraction with a grinder.",
      "Judge the stock setup by the coffee you plan to buy.",
      [6,7,8,21],
      ["US test","GearLab found a fairly robust shot that was thinner than its top performers.","Try a shorter portion before changing filters."],
      ["Pod comparison","McCue liked the E.S.E. espresso about as much as the ground coffee on a white EC685.","Pods can cover an occasional second coffee."],
    ],
    milk: [
      "The hot milk setting is useful for a latte with less foam. The sleeve still limits how finely you can control the bubbles.",
      "For a tall latte, make a small amount of milk first and check how much it expands.",
      [6,7,20,21],
      ["Cappuccino","McCue heated 150 ml to 59°C in 30 seconds on her EC685.W.","This was a milk-only timing."],
      ["Texture","GearLab liked the foam but wanted creamier steamed milk.","Choose the Arte if you want to practice free pouring."],
    ],
    workflow: [
      "A programmed stop makes the shot easy to repeat once you have filled and locked in the basket.",
      "The extra step comes between steaming one drink and pulling the next shot.",
      [1,22,23],
      ["Brew controls","Two buttons remember their own quantities.","Save the stop point that suits your glass."],
      ["After milk","Both coffee lights can blink while the heater is too hot.","Brew two bases first if both drinks will use the same milk."],
    ],
    build: [
      "The narrow case makes good use of vertical space with a second cup level.",
      "Check the rim and the base of your glass, especially if it has a handle.",
      [18,20,21],
      ["Height","De’Longhi US lists 4.68 inches with the tray lowered.","A little headroom makes removal easier."],
      ["Width","McCue found two cups a tight fit.","Use narrow espresso cups for a split double."],
    ],
    features: [
      "The sliding collar, pod basket and two programmable doses make the machine flexible without adding a screen.",
      "You can switch drinks quickly, though choosing a precise temperature remains limited.",
      [7,12,20,23],
      ["Milk settings","The sleeve changes how much air enters.","Choose Hot Milk for less head on a latte."],
      ["Brew heat","Three levels are available.","Use the same warm cup to compare settings."],
    ],
    value: [
      "The used price has to leave room for missing hardware. A good EC680 can still win for a small black coffee.",
      "Price the complete setup before deciding between a used DeLuxe and the next model.",
      [3,10,17,20,25],
      ["Offer","The US listing carried a used grade.","Ask for actual photos and return terms."],
      ["Upgrade","Arte includes a different milk wand from the factory.","Compare it before budgeting for modifications."],
    ],
  },
  sections: {
    orientation: ["EC680 or EC685","Ask for two close-ups of a used Dedica","The first is the milk attachment. On the EC685 the sleeve has a sliding collar with Hot Milk and Cappuccino markings. The second is the base under the portafilter. Ask the seller to lift the upper tray so you can see the lower cup support. Those are [20|the two changes De’Longhi identifies] when comparing the EC685 with the EC680.","Check the rating plate too. This review covers the metallic US [18|Dedica DeLuxe EC685M], a 120 V machine. The [offer|Amazon US EC685M, used, Like New] we found on December 15 was described as automatic. You still fill the filter, lock in the handle and steam the milk. The automatic part most people notice is that the shot stops on its own.","The same listing says 35 oz, while the US manufacturer chart says 37.2 fl oz. Both point to a fairly small removable tank. I’d use De’Longhi’s figure for this model and check the tank itself for cracks and a working valve on a used example."],
    setup: ["Cup fit","Take your glass to the machine","Measure from the counter to the top of the rim. De’Longhi US quotes 4.68 inches at the lower level. A glass that stands 4½ inches tall leaves less than a quarter of an inch to maneuver it. Check whether you can slide it back out full without tipping it past the spouts.","For espresso, put the upper tray back. That shortens the drop into a small cup. [21|Helen McCue at TechRadar] could split a double evenly on her white EC685.W, but found space tight with two cups side by side. Two demitasses are a safer bet than two wide flat white cups."],
    workflow: ["Two milk drinks","Why I’d pull both shots before steaming","If you’re making a pair of lattes with the same milk, brew the two espresso bases first. Steam one suitable pitcher and divide it. The first espresso will sit for a moment, but you avoid a trip back down from steam temperature between the shots.","If you need separate milk, finish the first drink and watch the coffee lights. Two blinking together after steaming mean the heater is too hot to brew. Put an empty container under the wand. [22|De’Longhi’s US guidance] says to open the dial, let the hot water run until it stops and close the dial again. Now you can start the next espresso."],
    espresso: ["Stock filters","How far can a bag of ground coffee take you?","Far enough to try the Dedica before buying a grinder. Turn over the supplied double-wall basket and look at its restricted outlet. It helps build pressure with coffee that would otherwise flow through quickly. Start with an espresso grind, a level bed and an even tamp. Keep the rim clean so the handle seals.","[6|Max Mutter’s GearLab team] found a fairly robust shot from the EC685M, a little thin beside the best machines they compared. McCue found the espresso from a flat E.S.E. paper pod surprisingly close to her ground coffee. Different coffee, test machines and comparisons leave room for both experiences.","A single-wall basket changes the shopping list. As [8|Kev at Coffee Blog] explains, the grind and your puck preparation then have to provide the resistance. Add the cost and counter space of a capable grinder and a compatible holder before judging that route against a different machine."],
    milk: ["The sliding collar","How much space should you leave for foam?","Start on Hot Milk for a taller latte with a shallow cap. Switch to Cappuccino for more air. The setting changes how the sleeve draws in air. You still decide when to close the dial and pour.","McCue timed 150 ml of milk on Cappuccino at 30 seconds to reach 59°C, about 138°F. She liked the stability of the bubbles with dairy and oat milk. That measures the steaming step on her EC685.W. A complete drink also includes brewing, switching modes and cleaning.","GearLab liked the EC685M’s cappuccino foam but wanted silkier steamed milk. A firm cap that holds for an entire breakfast is a different result from glossy milk that flows into a rosetta. If you want the latter, I’d compare the [model:arte|Dedica Arte] with its manual My LatteArt wand."],
    build: ["A narrow counter","Mark out more than six inches","The body is 5.9 inches wide. Put a glass where the coffee will land, swing an imaginary portafilter handle into place and leave space on the steam side for the pitcher. A wall tight against the dial can spoil an otherwise excellent fit.","On a used machine, watch the joint above the filter during a shot. A little dripping from the outlets after brewing is something McCue saw. Water escaping around the edge of a locked handle deserves a closer look at the rim, dose and seal."],
    features: ["Three buttons","Get one recipe right before buying accessories","Warm the cup and empty portafilter first. Tom’s Coffee Corner suggests running water through without grounds. [7|Arne Preuss at Coffeeness] preferred the highest of the three temperature choices. Compare it with the middle one using the same coffee and preheated cup. These are broad settings.","To teach a button a smaller pour, [23|hold the desired brew button] and release it when the cup reaches your target. I’d set the double for the espresso you actually want under the milk. You can always add more hot milk, and it’s much harder to get a watery shot back out of your latte."],
    owners: ["Secondhand checks","What came off the machine before the photo?","Ask the seller to show the underside of the coffee filters and the entire frother. A bottomless handle or bare steam tip in an attractive listing can mean the original setup is gone. If you wanted the forgiving baskets or the two milk settings, check whether the stock pieces come in the box.","[owners]","Price the missing parts through [3|De’Longhi’s US parts service] using the full model number. The words Like New describe a seller’s condition grade. Ask who accepts returns and what coverage applies before you order. If a complete [model:early|EC680] costs less and your morning espresso fits the upper tray, I’d keep the difference."],
    ownership: ["Care","A quick rinse and a longer appointment with the sink","After steaming, clear the outlet as shown in the guide. Once the parts have cooled, remove the outer sleeve and wash the nozzle underneath. Check the little air opening if the collar moves but both settings suddenly give you the same milk. Rinse the filters after use so the small exit stays clear.","GearLab spent 27 minutes on a descale and found it needed attention for much of that time. Save it for when you can stay nearby. If the reminder still flashes after the full rinse, [19|De’Longhi Canada explains how to finish the cycle], including a further rinse and returning the steam dial to off. That is a different warning from the two brew buttons blinking after a latte."],
  },
  owners: ["What to learn from individual Dedica owners","An EC685M owner’s beginner guide walks through the three-button settings. Try changing a setting and brewing a cup before assuming a used panel works.","One owner described better control after replacing the basket and steam wand. Those results came from changed hardware and a separate grinder.","Another owner sought help for an older machine that stopped brewing and was unsure of its model. Ask to see water flow and a loaded shot. That single account cannot establish an EC685 lifespan."],
  table: [
    "Which Dedica should you look for?",
    "These are US models. Check used machines for the original tray, filter holder and milk hardware before comparing prices.",
    "Milk adjustment",
    ["early","Check used price","Keep it simple for espresso in small cups.","Slim original Dedica","Original sleeve","Portafilter","Manual steam"],
    ["dedica","Check used condition","Make a taller drink with less foam.","5.9 in wide","Hot Milk or Cappuccino","Pressurized filters or E.S.E.","Adjustable sleeve"],
    ["arte","Check US price","Learn to texture milk by hand.","5.9 in wide","Wand position and technique","Ground coffee or E.S.E.","My LatteArt wand"],
    ["maestro","Check US price","Let the machine stop steaming.","8.15 in wide","Temperature and foam targets","Separate portafilter","Automatic or manual"],
  ],
  cards: [
    "What else fits?",
    "A different choice for each milk routine",
    ["early","A small black coffee","A well-kept EC680 can save money if neither EC685 addition changes your order."],
    ["arte","Pouring patterns","The Arte gives you a manual wand in the same narrow body width."],
    ["maestro","Automatic milk","The Maestro Plus adds milk temperature and texture targets if you have room for a wider machine."],
    ["bambino","Another compact option","Compare the Bambino if you want a manual steam wand and plan to grind your own coffee."],
  ],
  faq: [
    "Practical questions about the EC685M",
    ["Does the EC685 take Nespresso capsules?","No. The pod filter takes flat E.S.E. paper pods. Check that the dedicated filter is present if you buy used."],
    ["Can I use only one side of the double spout?","For one cup, center it under both outlets. For two small cups, use the appropriate basket and put one under each spout."],
    ["Can I stop an espresso without changing the saved volume?","Yes. Start with a normal press, then tap the active button again to cut that pour short."],
    ["Why do I get hot water when I want steam?","Select steam and let the heater reach steam temperature before opening the dial. Clear the initial water into a separate container following the guide."],
    ["Will every 51 mm basket fit?","No. Depth and the shape of the stock holder matter as well as diameter. Check compatibility with the EC685M before ordering."],
    ["Does used, Like New include a factory warranty?","The grade alone gives no assurance of warranty coverage. Confirm seller eligibility, proof of purchase and return terms for that individual offer."],
  ],
  close: ["Buy the EC685 for the glass you already own","The best case for this Dedica is a morning latte in a glass that only fits once the top tray comes off. Slide the collar to Hot Milk and you can leave more of that glass for the drink itself.","If both pieces are missing or you’re planning to replace the wand on day one, the DeLuxe premium loses its appeal. I’d choose a complete EC680 for espresso or move straight to the Arte for more control of the milk."],
  method: ["Coffeedant compared De’Longhi’s US documentation and EC680 guidance with GearLab, TechRadar, Coffeeness, Coffee Blog, Tom’s Coffee Corner and individual owner accounts. This review is desk research.","The score covers the stock US EC685M. We did not time an extraction or inspect the used offer. McCue’s milk timing came from the white EC685.W and cannot predict the performance of a used machine."],
  video: "Tom’s Coffee Corner shows how the Dedica uses a portafilter. Pay attention to the installed basket and wand before comparing results with a standard EC685M.",
};

export function applyDelonghi14(review: Review): Review {
  if (review.slug === route('connected')) return refresh(review, 'connected', connected);
  if (review.slug === route('start')) return refresh(review, 'start', start);
  if (review.slug === route('dedica')) return refresh(review, 'dedica', dedica);
  return review;
}
