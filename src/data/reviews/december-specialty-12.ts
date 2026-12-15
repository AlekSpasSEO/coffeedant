import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], Triple, Triple];
const catalog = {
  dual: ['espresso-machine/breville-dual-boiler-bes920xl', 'Breville Dual Boiler BES920XL'],
  prest: ['espresso-machine/delonghi-la-specialista-prestigio', 'De’Longhi La Specialista Prestigio'],
  luxe: ['coffee-machine/breville-luxe-brewer-thermal-bdc465', 'Breville Luxe Brewer Thermal'],
  lelit: ['espresso-machine/lelit-elizabeth', 'Lelit Elizabeth'],
  silvia: ['espresso-machine/rancilio-silvia-pro-x', 'Rancilio Silvia Pro X'],
  barista: ['espresso-machine/breville-barista-pro-bes878', 'Breville Barista Pro'],
  oracle: ['espresso-machine/breville-oracle-dual-boiler-bes995', 'Breville Oracle Dual Boiler'],
  arte: ['espresso-machine/delonghi-la-specialista-arte', 'De’Longhi La Specialista Arte'],
  opera: ['espresso-machine/delonghi-la-specialista-opera', 'De’Longhi La Specialista Opera'],
  impress: ['espresso-machine/breville-barista-express-impress-bes876', 'Breville Barista Express Impress'],
  bambino: ['espresso-machine/breville-bambino-bes450', 'Breville Bambino BES450'],
  duo: ['coffee-machine/k-duo-plus', 'Keurig K-Duo Plus'],
  combo: ['espresso-machine/delonghi-all-in-one-combination-com532m', 'De’Longhi All-in-One COM532M'],
  encore: ['grinder/baratza-encore-esp', 'Baratza Encore ESP'],
  ultra: ['grinder/1zpresso-k-ultra', '1Zpresso K-Ultra'],
} as const;
type Option = keyof typeof catalog;
type Route = 'dual' | 'prest' | 'luxe';
const route = (key: Option) => '/' + catalog[key][0] + '/';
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
    id: review.article.sources[i]?.id ?? catalog[key][0].split('/')[1] + '-source-' + (i + 1),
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
  const table = comparisonTablesHtml(catalog[key][1], options, caption, key === 'luxe' ? { heating: heading, coffeeSetup: 'One drink', milkWorkflow: 'Serving a group' } : { heating: heading });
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
      { label: 'Read the US operating guide', href: sources[helpRef - 1].href, note: copy.sku },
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


const dual: Copy = {
  title: "Breville Dual Boiler BES920XL Review – Set the Shot to Stop While You Steam",
  sku: "BES920XL",
  description: "The BES920XL double runs for 30 seconds by default. See when to switch to volume, when to use a scale and what a separate grinder adds to the bill.",
  verdictLabel: "For the barista with both hands full",
  verdict: "I’d buy the Breville Dual Boiler BES920XL if you make back-to-back flat whites and already own an espresso grinder you like. Once you have a good shot, you can program the button to stop it while you concentrate on the pitcher. The catch is what the button remembers. A new machine times the shot, and even its volume setting can’t weigh the coffee in your cup.",
  assessment: "The useful part of this Breville is how little you give up when you switch from experimenting on Saturday to making two drinks before work. You can control how gently the water hits the grounds, save a stopping point and still take over by hand.",
  note: "I checked the shot buttons against the US instructions because the digital timer and the option to brew by volume can make this machine sound more automatic than it is.",
  facts: [
    ["US model","BES920XL standalone Dual Boiler with a 58 mm stainless steel portafilter"],
    ["Heating","Separate stainless steel boilers, a heated group and electronic temperature control"],
    ["Shot buttons","1 CUP and 2 CUP default to 25 and 30 seconds. Selectable volume mode plus MANUAL"],
    ["Temperature","190–205°F brew range with a 200°F factory setting"],
    ["Milk","Three-hole manual wand and a separate 950 ml steam boiler"],
    ["Water tank","84 fl oz, removable with a top fill opening"],
    ["Counter space","Breville lists 14.9 × 15.9 × 14.6 inches, W × D × H. Allow extra room for the handle and a grinder"],
  ],
  answers: [
    ["Can it stop the espresso automatically?","Yes. It can stop by elapsed time or measured volume. Use a scale and MANUAL for a specific weight in the cup."],
    ["Can I steam milk during extraction?","Yes. The separate steam boiler lets you begin the milk as the coffee starts flowing. You set the pitcher angle and decide when to close the steam lever."],
    ["Does it have a built-in grinder?","No. Budget for one with small espresso adjustments unless you already have it. The BES920XL is the standalone machine."],
    ["How early should I turn it on?","Breville recommends setting Auto Start 15 minutes ahead with the portafilter locked in so the metal warms through."],
    ["Is the BES920XL still sold in the US?","On December 15, 2026, Breville US listed it at $1,599.95 with an Add to cart option. Amazon US also had a matching offer in our check."],
    ["Would I choose it over a Silvia Pro X?","For a programmed stop during milk work, yes. If you weigh and stop every shot yourself, the Silvia Pro X can also brew and steam together."],
  ],
  bestFor: ["A household making several milk drinks in succession","Someone upgrading the brewer around a favorite grinder","A barista who wants to vary pre-infusion time and power"],
  avoidIf: ["Your budget has to cover a grinder as well as the machine","You want automatic milk texturing or brewing by weight","Your local technician only works on traditional espresso machines"],
  pros: ["Selectable time or volume stopping for both shot buttons","Manual control over when pre-infusion ends","Heated group and independent steam supply","Top filling and retractable wheels for access"],
  cons: ["A timed double can change weight as the beans age","No grinder or automatic milk sensor","The handle and grinder need space beyond the listed dimensions","Descaling requires a long cool-down and a separate cycle"],
  sources: [
    ["Breville US Dual Boiler BES920","https://www.breville.com/en-us/product/bes920","US package, dual boilers, heated group, portafilter, listed dimensions and December 15 direct price."],
    ["Breville North American BES920 instructions","https://assets.breville.com/BES920/BES920_USCM_IB_Y23_LR.pdf","Pages 11–17 explain the two default durations, MANUAL, programmed volume, temperature and pre-infusion."],
    ["Breville BES920 product support","https://www.breville.com/en-us/producthub/bes920","Registration, model-specific documentation and support."],
    ["Breville North American warranty terms","https://www.breville.com/en-us/support/warranty","Confirm the seller, country and proof of purchase for the machine you plan to buy."],
    ["Breville US BES920 parts and accessories","https://www.breville.com/en-us/shop/espresso/parts/bes920","Official parts route. Component availability varies."],
    ["Home-Barista BES920XL comparison","https://www.home-barista.com/breville-dual-boiler-bes920xl-review.html","Earlier comparison with the Gaggia Baby and La Spaziale S1. Retained as historical context only."],
    ["Asser Christensen at Coffee Chronicler, December 2021","https://coffeechronicler.com/breville-dual-boiler-review/","Secondhand Dual Boiler, manual ratio control, steam and the choice to watch flow during extraction."],
    ["Coffee Kev’s Sage Dual Boiler review","https://coffeeblog.co.uk/sage-dual-boiler-review/","UK owner on warm-up, Auto Start and programming from the LCD."],
    ["Max Mutter at GearLab, November 2019","https://www.techgearlab.com/reviews/kitchen/espresso-machine/breville-the-dual-boiler","Comparative espresso tasting, milk texture and what the hidden wheel control does."],
    ["Whole Latte Love BES920XL review, February 2021","https://www.wholelattelove.com/blogs/reviews/breville-bes920xl-review","Retailer explanation of how the 920’s programming and descale access changed from the 900."],
    ["Home-Barista Dual Boiler maintenance discussion","https://www.home-barista.com/espresso-machines/breville-dual-boiler-mods-and-maintenance-t61421.html","Long-running community discussion of mixed revisions and modified machines."],
    ["Dual Boiler owners on r/espresso","https://www.reddit.com/r/espresso/comments/1kkt67v/breville_dual_boiler_owners_how_long_have_you_had/","ThaDaddy and dausone describe different first 18 months with their machines."],
    ["Australian Dual Boiler discussion on Whirlpool","https://forums.whirlpool.net.au/archive/3xv650vj","gaweleczek reported steam trouble after six and a half years. Australian repair pricing is local."],
    ["Coffee Coach RYDE, March 2021","https://www.youtube.com/watch?v=mHhibRx8CJY","UK Sage BES920 demonstration of shot controls and milk preparation."],
    ["BES920 guide to setting water hardness","https://assets.breville.com/BES920/BES920_USCM_IB_Y23_LR.pdf#page=10","Page 10 covers the test strip and five settings."],
    ["BES920 descaling instructions","https://assets.breville.com/BES920/BES920_USCM_IB_Y23_LR.pdf#page=25","Pages 24–27 contain the cool-down, preparation, draining and rinse instructions."],
    ["Lelit Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Manufacturer description of the programmable brew time and switchable steam boiler."],
    ["Rancilio Silvia Pro X user manual","https://www.ranciliogroupna.com/wp-content/uploads/2026/03/Manual-User-Silvia-Pro-X-2026-01.pdf#page=22","Page 22 shows the user pressing the coffee button to end delivery."],
    ["Breville Barista Pro BES878","https://www.breville.com/en-us/product/bes878","Integrated grinder, ThermoJet and December 15 US price."],
    ["Breville Oracle Dual Boiler BES995","https://www.breville.com/en-us/product/bes995?sku=BES995BSS1BNA1","Automatic preparation and milk options on a different machine. December 15 US listing."],
  ],
  shop: [1,2,"Check the Dual Boiler at Breville","Breville US listed $1,599.95 on December 15, 2026. The standalone BES920XL needs a separate grinder."],
  ratings: {
    espresso: [
      "You can vary the start of extraction and choose how the shot ends.",
      "Work out your target weight by hand before saving a preset.",
      [1,2,7,9],
      ["Extraction","GearLab favored the sweetness and balance of its espresso.","Use a familiar coffee to judge the result."],
      ["Pre-infusion","Both the duration and the pump power are adjustable.","Keep one constant while changing the other."],
    ],
    milk: [
      "The independent steam supply lets you work on the milk immediately.",
      "The second flat white is where the saved time begins to add up.",
      [1,2,7,9],
      ["Capacity","A dedicated 950 ml boiler feeds the manual wand.","You can keep the pitcher moving as the shot finishes."],
      ["Technique","Christensen liked the swiveling wand but preferred to watch the shot.","Learn the two tasks separately before combining them."],
    ],
    workflow: [
      "Auto Start and the two shot buttons take routine jobs off your hands.",
      "How much time you save depends on whether you trust a preset.",
      [2,8,9],
      ["Schedule","Breville allows 15 minutes for warming metal and water.","Set the clock the night before."],
      ["Refilling","GearLab found it easy to top up from above.","Make sure the upper cabinet leaves room."],
    ],
    build: [
      "Useful access features make this heavy machine easier to live with.",
      "Check local parts and service before buying an older one.",
      [3,5,9,12,13],
      ["Access","A wheel control hides behind the drip tray.","Use it to reach the tank when the counter allows."],
      ["Service","Owner accounts range from early repairs to years of use.","Ask about the history of the particular unit."],
    ],
    features: [
      "Time, volume and manual delivery make the controls genuinely versatile.",
      "You can start with a timer and return to the scale when a recipe changes.",
      [2,8,10],
      ["Defaults","2 CUP runs 30 seconds from the factory.","Verify the output when opening a bag."],
      ["Volume","The advanced menu offers FLo alongside SEc.","Program the shot again in the new mode."],
    ],
    value: [
      "The price makes the most sense as a brewer upgrade.",
      "Include a grinder in any comparison with an all-in-one machine.",
      [1,19,20],
      ["Included equipment","The Barista Pro costs less and includes grinding.","Compare the total cost of a first setup."],
      ["Automation","The Oracle Dual Boiler can also prepare the grounds and milk.","Pay extra only if those are the jobs you want help with."],
    ],
  },
  sections: {
    orientation: ["The 30-second double","What happens when the pitcher needs your attention?","Say yesterday’s double weighed 36 g. You press 2 CUP this morning, pick up the milk and hear the pump stop right on cue. Today you have 45 g in the cup. The button has done exactly what you asked. The coffee ran faster for the same 30 seconds.","Those weights are an example. The timing comes straight from [2|Breville’s US instructions]. The factory single runs for 25 seconds and the double for 30. You can change both or switch the machine to volume. On a [18|Rancilio Silvia Pro X] you’d reach back to press the coffee button yourself."],
    grinder: ["The first purchase","A faster shot is a reason to look beside the machine","The BES920XL has no grinder. If successive settings on your current one take you from a trickle to a pale rush, a programmable stop won’t fill in the missing step. I’d put the next purchase toward a grinder that lets you move a little finer or coarser.","Breville supplies single-wall and dual-wall baskets for the 58 mm handle. Use the single-wall double with fresh grounds when judging a grinder. Hold the dose steady, weigh what lands in the cup and watch how long that takes."],
    espresso: ["Teaching the buttons","Three ways to end an extraction","For a new bag, put a scale under the cup and press MANUAL. Press again to stop when you’re near the weight you want. Note how much drips through afterward. Once the coffee tastes right, repeat the recipe a couple of times before saving it.","To save the time, use SHOT VOL in the menu with the button you want to change. Start it and press it again at the chosen time, then confirm with EXIT. The label can be misleading. Check the advanced setting vOL for SEc or FLo before you program it.","FLo is the volume option. Breville instructs you to program it with a loaded, tamped basket in place. Use the same scale to check the result. If your last two shots agree closely enough for your taste, that’s the morning to try steaming at the same time.","[9|Max Mutter’s GearLab team] particularly liked the balance and sweetness in its comparative tasting. The feature I’d explore once the recipe settles is pre-infusion. The machine starts at low pump power to wet the coffee. You can change how long that lasts and how hard the pump works."],
    milk: ["One pitcher at a time","Why a second boiler still helps if you wait","[7|Asser Christensen] liked the freedom of the swiveling steam wand but usually watched the espresso flow and the pressure gauge. He wanted control over the ratio. Even working in sequence, he could go straight from coffee to milk without heating the brew boiler to steam temperature.","That’s a sensible first week with the Breville. Start the milk after the first espresso and have the second basket ready to fill. Once you trust the cutoff, you can spend those last seconds of the next extraction keeping a whirlpool moving under the three-hole tip."],
    workflow: ["Before breakfast","Five minutes or fifteen?","[8|Coffee Kev] describes about five minutes of warm-up on his UK Sage. Breville recommends scheduling Auto Start a quarter of an hour before use. One figure describes a reviewer’s wait and the other gives the whole assembly time to heat.","I’d put the empty portafilter in place the night before and use the longer allowance. You still have to grind, tamp and brew. The advantage is that the heavy handle is warm when you reach for it."],
    design: ["Counter fit","Try the handle with the drawer open","[1|Breville lists] a depth of 15.9 inches. That leaves the important measurement open. How far does the locked handle project over the edge of your particular counter? Check that reach and make room for a pitcher to the side.","GearLab found a practical answer to the rear tank problem. You can pour water in from above. To turn the machine for better access, pull out the drip tray and use the knob behind it to engage the wheels."],
    value: ["What the price buys","Three Brevilles, three different jobs","On December 15, 2026, Breville US listed this machine at $1,599.95, exactly $750 above the [19|Barista Pro] with its built-in grinder. For a first machine making a single morning latte, I’d keep that $750.","The [20|Oracle Dual Boiler] cost $1,400 more than the BES920XL. It can adjust the grind, prepare the basket and texture the milk. Someone who already enjoys those jobs gets remarkably little from that extra spending."],
    owners: ["Buying used","Ask for a second drink in the demonstration","[owners]","The [12|two shorter accounts] cover similar ownership periods with very different outcomes. Ask the seller to pull two shots, use the steam lever between them and show the service receipts. A clean exterior tells you little about the steam circuit."],
    ownership: ["Water and service","Set the water hardness while the strip is handy","The [15|first-use routine] asks you to test the water you’ll put in the tank. Read the strip after a minute and select Hrd1 through Hrd5. Wait five minutes without answering and the machine assumes Hrd3. That choice affects maintenance reminders.","The cleaning cycle for coffee residue and the descale prompt are different jobs. For descaling, [16|Breville specifies] at least an hour of cooling before you begin and about an hour and a half for the process. Use the guide that matches your machine.","Check [3|local support] and [4|warranty eligibility] before buying a used or imported machine. The [5|parts page] is useful for accessories. For an internal repair I’d ask a local technician specifically about the BES920XL."],
  },
  owners: ["Steam service over three different ownership periods","ThaDaddy reported three Breville repairs in roughly 18 months, all involving the steam wand, followed by a replacement machine.","dausone had owned one for about as long and reported only some variation between consecutive shots.","In Australia, gaweleczek described a failure of the steam function after six and a half years. A local quote from 2022 says little about today’s US repair bill."],
  table: [
    "Which Breville should handle breakfast?",
    "US direct prices and manufacturer body dimensions, December 15, 2026. The handle and a separate grinder need additional room.",
    "Heating",
    ["barista","$849.95","Start with a grinder in the machine.","16.1 × 13.8 × 13.1 in","ThermoJet","Built-in grinder, 54 mm handle","Steam after brewing"],
    ["dual","$1,599.95","Keep the grinder and let the shot stop itself.","14.9 × 15.9 × 14.6 in","Dual boilers","Separate grinder, 58 mm handle","Manual steam during extraction"],
    ["oracle","$2,999.95","Let the machine prepare the basket as well.","17.9 × 14.6 × 14.8 in","Dual boilers","Integrated dosing and tamping","Automatic milk option"],
  ],
  cards: [
    "Other paths",
    "Which task do you want to keep?",
    ["lelit","Steam on demand","The classic Elizabeth PL92T keeps timed dosing and lets you switch off the steam boiler on espresso days."],
    ["silvia","Manual stopping","Pick the Silvia Pro X if you already keep a finger on the switch and watch the scale."],
    ["barista","A first grinder","The Barista Pro fits the grinder in the same housing for someone making drinks in sequence."],
    ["oracle","Automatic milk","Take a look at the BES995 for hands-free milk and automatic puck preparation."],
  ],
  faq: [
    "Breville BES920XL questions",
    ["Can I extend pre-infusion just once?","Hold MANUAL for the low-pressure stage and release it to start full pressure. Press MANUAL again to stop the shot."],
    ["Which pre-infusion numbers will I see after a reset?","The North American defaults are Pd07 and PP60. Pd is duration in seconds. PP controls pump power and is separate from the pressure gauge reading."],
    ["Can I change the brew temperature independently?","Yes. SHOT TEMP covers 190–205°F with a 200°F default. The steam boiler has its own setting."],
    ["Does the machine include a tamper and milk jug?","Breville US lists an integrated tamper and a 16 oz stainless pitcher. Check both on an open-box offer."],
    ["Is a secondhand BES900 equivalent?","No. Whole Latte Love documents changes in the 920 including user descaling and the choice of shot time or volume. Look at the label underneath before committing."],
    ["Can I use a Sage video to learn the controls?","Yes, for the related BES920 layout. For the electrical rating, warranty and cleaning procedure, follow the documentation for your own unit."],
  ],
  close: ["Give the preset one job","For two flat whites before work, I’d check the first shot on a scale. If it lands where it should, I’m happy to let the button finish the second while I watch the milk.","If you prefer following every gram, keep MANUAL within reach. You’ll still have steam the instant you finish brewing. The programmed cutoff is the reason I’d favor this machine over another dual boiler at a similar price."],
  method: ["Coffeedant reviewed Breville’s US materials, the North American BES920 guide, independent accounts from GearLab, Coffee Kev and Coffee Chronicler, and owner discussions. We did not operate this machine.","The weights in the opening illustrate a timing problem. No Coffeedant extraction or service-life measurements are implied. The independent reports cover different years, grinders and markets."],
  video: "Coffee Coach RYDE uses a UK Sage BES920 to demonstrate the controls and milk workflow. Check US specifications and service terms for the BES920XL.",
};

const prest: Copy = {
  title: "De’Longhi La Specialista Prestigio Review – Check the Basket Before the Gauge",
  sku: "US EC9355M, stainless steel. EC9355.M in regional documentation",
  description: "The EC9355M tamps in place. Learn what the mark inside the filter tells you, why X2 can make a long espresso and when a different grinder is worth it.",
  verdictLabel: "An easier tamp for a regular bag of beans",
  verdict: "Choose the La Specialista Prestigio EC9355M if you like making espresso but hate sweeping loose grounds off the counter. The lever packs the coffee inside the machine. You still have to check the level against a little line inside the basket and adjust the next dose. If you want the machine to make that correction for you, I’d pick the Barista Express Impress.",
  assessment: "The mark inside the filter is more useful on day one than the big dial on the front. It tells you whether to change the amount of coffee before you start chasing pressure. The limitation I’d worry about later is having just eight grind positions.",
  note: "I followed the EC9355M guide from the grinder to the cup and compared the manufacturer’s dose check with two independent reviews and owners’ weighed shots.",
  facts: [
    ["US model","La Specialista Prestigio EC9355M, stainless steel with Smart Tamping Station"],
    ["Grinder","Integrated burr grinder with eight steps. The US guide starts at 5"],
    ["Tamping","Side lever with a reference mark inside the nonpressurized basket"],
    ["Heating","Separate coffee and steam heating with three brew temperature choices"],
    ["Drinks","Espresso, Americano and Coffee. X2 quantities can be saved separately"],
    ["Milk","Manual My LatteArt wand and pitcher"],
    ["Water tank","67.6 fl oz, about 2 L, in De’Longhi’s US comparison chart"],
    ["Counter fit","About 15 inches wide, 14.5 deep and 17.5 high with the hopper"],
  ],
  answers: [
    ["Does it weigh and tamp for me?","You pull the lever and inspect the compressed grounds. The machine has no readout of the dose in grams."],
    ["What should I set first?","Start at grind setting 5. Check the fill mark after tamping and use the dose dial to correct the level before adjusting grind size."],
    ["Why is my double so long?","X2 also changes the programmed drink volume. The US guide lists 70 ml for the default double espresso. Check what you actually get on a scale."],
    ["Can it make a cappuccino automatically?","No. The steam circuit heats separately, but you froth and pour the milk."],
    ["Does it have enough grind settings?","Eight can work well with a familiar bag. If the right speed frequently falls between clicks, a more adjustable grinder will help."],
    ["Which model has a similar tamping lever and more grind choices?","The US La Specialista Opera EC9555M has 15 settings and adds Cold Brew."],
  ],
  bestFor: ["A cook who wants to keep loose grounds off the worktop","A cappuccino drinker who enjoys pouring milk","A household buying the same espresso blend regularly"],
  avoidIf: ["You want automatic feedback on the dose after tamping","You often change coffees and need fine grinder adjustments","You want a milk drink from a single button"],
  pros: ["Grinds and compresses the coffee in the same station","Basket mark separates dose adjustments from grind changes","Separate quantities for single and X2 drinks","Dedicated steam heating for the hand wand"],
  cons: ["Only eight grind steps","The lever gives no digital dose correction","The enclosed grounds path needs brushing","You still move the portafilter and texture the milk"],
  sources: [
    ["De’Longhi US Prestigio EC9355M support","https://www.delonghi.com/en-us/s/EC9355M","US model with Smart Tamping Station, dual heating and links to the instructions."],
    ["De’Longhi EC9355M US instructions via Williams Sonoma","https://www.williams-sonoma.com/netstorage/pdf/DeLonghi-La-Specialista-Prestigio-EC9355M-User-Manual.pdf","Pages 8–11 cover X2, tamping, the basket mark, temperature and milk. Pages 15 and 18 cover programming and cleaning."],
    ["Amazon US La Specialista Prestigio","https://www.amazon.com/dp/B0934BNSXX","ASIN B0934BNSXX identifies EC9355M. The title’s tank figure differs from the manufacturer chart."],
    ["Arne Preuss at Coffeeness, November 2023","https://www.coffeeness.de/delonghi-la-specialista-prestigio-ec9355m-test/","German EC9355.M test with 19 g of coffee, comments on taste, the lack of tamp feedback and wand reach."],
    ["Currys Prestigio EC9355.M demonstration, May 2023","https://www.youtube.com/watch?v=kZrMstqbu_M","Retailer walkthrough of the grinder, lever, filter transfer and steam controls."],
    ["De’Longhi La Specialista Prestigio EC9355.M","https://www.delonghi.com/en/p/la-specialista-prestigio-ec9355.m-la-specialista-prestigio-manual-espresso-maker/EC9355.M.html?pid=0132126017","Regional technical record for 380 × 370 × 445 mm, two liters and three temperature choices."],
    ["De’Longhi US comparison chart at Crate & Barrel","https://www.crateandbarrel.com/assets/VendorBonus/DeLonghiManual_CompChart_Dec23.pdf","EC9355M column specifies eight settings, basket type, hopper, 67.6 oz water, dimensions and milk system."],
    ["An EC9355 owner weighing a long espresso","https://www.reddit.com/r/espresso/comments/1ewrdv5","themindbreaker1995 describes about 11 g in and 54 g out after an earlier repair."],
    ["Kiwibird_24 on adjusting a Prestigio","https://www.reddit.com/r/espresso/comments/1lgxi5z/help_dialing_in_delonghi_la_specialista_prestigio/","Follow-up with the original handle, separate weighing and a different tamping routine."],
    ["Williams Sonoma US EC9355M listing","https://www.williams-sonoma.com/products/delonghi-la-specialista-prestigio-espresso-machine/","120 V, 67.6 oz water and 17.5 inches high. Retailers differ on the footprint."],
    ["Marko Lazarevic at Craft Coffee Spot, October 2023","https://craftcoffeespot.com/espresso/delonghi-la-specialista-prestigio-review/","In-use comments on milk circulation, wand travel, the Americano water spout and drip tray."],
    ["De’Longhi US La Specialista Arte","https://www.delonghi.com/en-us/s/EC9155MB","Related EC9155MB with a separate tamper."],
    ["De’Longhi US La Specialista Opera","https://www.delonghi.com/en-us/p/la-specialista-opera-la-specialista-opera-espresso-machine-with-cold-brew/EC9555M.html","EC9555M with Smart Tamping, 15 grind choices and a dedicated Cold Brew program."],
    ["Breville US Barista Express Impress","https://www.breville.com/en-us/product/bes876","25 settings and correction of the next dose using the previous tamp."],
    ["Breville US Bambino BES450","https://www.breville.com/en-us/product/bes450","Compact machine with manual steaming and no built-in grinder."],
  ],
  shop: [1,2,"Check the EC9355M at De’Longhi","Confirm the Prestigio model and included baskets. De’Longhi lists this US machine under EC9355M."],
  ratings: {
    espresso: [
      "The dose mark helps isolate one variable, but eight grind positions can leave gaps.",
      "Judge the cup before treating the gauge as a target.",
      [2,4,7,11],
      ["Taste","Preuss liked the appearance more than the flavor of his shots.","Use a familiar blend for the first comparison."],
      ["Settings","Three temperatures work independently of the grind dial.","Keep the middle temperature while finding the dose."],
    ],
    milk: [
      "A separate heater and a real steam wand reward pitcher practice.",
      "Check the room for your hand as well as the wand tip.",
      [2,4,11],
      ["Power","Lazarevic got the milk circulating and finished in about a minute.","Start with cold milk and leave space for expansion."],
      ["Reach","Preuss liked the wand movement. Lazarevic wanted a wider angle.","Try your preferred pitcher under the wand."],
    ],
    workflow: [
      "The lever keeps the grounds inside while the puck takes shape.",
      "You can leave a tamping mat off the counter.",
      [1,2,5],
      ["Transfer","The filter still moves from the grinder to the brew group.","Practice releasing it with the lever held down."],
      ["Portion","The machine saves X2 beverage quantities separately.","Check which size is selected when changing baskets."],
    ],
    build: [
      "A broad frame keeps both coffee stations accessible.",
      "Take the hopper into account under a low cupboard.",
      [6,7,10,11],
      ["Height","US references agree on about 17.5 inches.","Leave room to lift the lid and pour beans."],
      ["Drip tray","Lazarevic emptied the tray frequently.","Allow room to pull it straight out."],
    ],
    features: [
      "The machine does more to help you tamp than it does to correct the quantity.",
      "The printed basket mark is the feedback you need to read.",
      [2,4,14],
      ["Dose","The built-in station presses what the grinder delivered.","Check the level after pulling the handle free."],
      ["Brew length","My saves the quantity in the cup independently of the grind dose.","Adjust it if the pour tastes good at a shorter length."],
    ],
    value: [
      "The enclosed station is worth paying for if you intend to use it every day.",
      "Compare the US offer with models that involve you more or less in preparation.",
      [3,7,13,14],
      ["More control","The Opera offers nearly twice the number of grind positions.","Compare current prices before buying an older Prestigio."],
      ["More assistance","The Impress uses the previous tamp to correct the next dose.","Consider it if you dislike checking the basket."],
    ],
  },
  sections: {
    orientation: ["The Prestigio lever","What’s missing after you pull the lever?","The first espresso can run too quickly even when you’ve tamped exactly as instructed. The temptation is to give the lever a harder pull or add more coffee until the needle lands in the marked zone. I’d turn the portafilter toward the light first.","Inside the basket is a line showing where the surface of the compressed coffee should sit. If you’re short of it, you have a dose question. Once you reach it, a fast shot becomes a grind question. [2|De’Longhi explains the distinction on page 9]."],
    setup: ["From beans to basket","Keep the lever down when you take the handle out","Choose the single or double filter first. Press X2 with the double. The US guide starts the grinder at 5 and the dose dial at its minimum. Lock the handle into the grinding station and it starts automatically. Expect to adjust the amount as you get to know the beans.","Pull the lever all the way down after grinding. De’Longhi allows a second pull. Keep the lever down as you remove the handle, then release it. You can see why in the [5|Currys demonstration]. The compressed coffee comes out of the station ready to inspect.","Use small changes on the dose dial until you reach the line. Then, if the espresso races through, go finer. If it barely drips, go coarser. Move the grinder setting while it’s running and check the level again after a change."],
    espresso: ["What the gauge misses","A handsome espresso can still disappoint","[4|Arne Preuss] weighed 19 g of coffee for about 40 ml of double espresso on the European Prestigio. Most shots looked good, with even flow and attractive crema. He was much less enthusiastic about drinking them. He also missed the feedback he’d had from the Breville Impress.","His numbers describe one coffee. I’d start in the middle of the three temperature settings, taste the shot and weigh what reached the cup. If one grinder click gives a sour rush and the next a slow dribble, the eight choices are a real constraint. There’s only so much room to move the dose within that mark."],
    milk: ["A question of reach","Bring the pitcher you like using","[11|Marko Lazarevic] got a strong swirl of milk and took about a minute to froth his pitcher. He found the wand reluctant to swing far enough outward. Preuss liked its length and flexibility. Neither report establishes how it will sit in your hand.","Try holding a pitcher under the right side with the handle facing your usual way. Can you tilt it and still see the surface? There’s a separate heater for steam, so the transition after the espresso is short. You’ll spend most of the milk step finding that angle."],
    workflow: ["The double button","X2 changes more than the grind dose","When you fit the larger filter and press X2, you also select a different amount of finished coffee. [2|Page 15 of the US manual] lists 35 ml for a standard espresso and 70 ml for X2. Those are nominal volumes. Crema makes a scale a better way to compare consecutive pours.","If you like the first part of a shot and find the finish watery, try saving a shorter drink with My. Choose the recipe and size, press My, start with OK, press OK at the chosen amount and save with My. The double has its own memory. Your change leaves the amount of ground coffee alone."],
    build: ["US model check","One tank, two very different numbers","The [3|Amazon title for EC9355M] said 1.3 L when checked on December 15, 2026. [7|De’Longhi’s US chart] and [10|Williams Sonoma] give 67.6 fl oz, about two liters. The [6|regional EC9355.M sheet] also lists two liters. I’d use the chart for planning and ask for a photograph of the model label if the listing is unclear.","Allow roughly 15 inches of width before you start moving the pitcher. The hopper takes the height to about 17.5 inches. Leave a little more above it to lift the lid."],
    features: ["Americano drinkers","The water goes into the same cup","Lazarevic liked the position of the separate hot water outlet. Set a cup under both outlets and the machine adds water after the espresso in the Americano program. It saves an awkward shuffle with a hot cup on the drip tray.","My also lets you stop each ingredient in turn for a custom Americano. That’s the recipe I’d spend time saving if one person in the house takes a long black coffee and the other drinks espresso."],
    value: ["A grinder you’ll keep","Compare the price of two other levers","Breville US listed the [14|Barista Express Impress] at $649.95 on December 15, 2026. It has 25 grind positions and uses the previous tamp to correct the next dose. De’Longhi showed the [13|La Specialista Opera] at the same price, with 15 positions and Cold Brew.","At similar prices I’d pick the Impress for a beginner who wants more guidance. The Prestigio makes a better buy at a clear discount for someone who likes its physical controls and buys a regular blend."],
    ownership: ["Cleaning behind the lever","Where the stray grounds go","[owners]","Those [8|long-shot numbers] and [9|the second owner’s follow-up] point to several variables. If you’re already planning to weigh into another container, distribute the grounds and tamp by hand, you could save space with the [12|La Specialista Arte].","The Prestigio still collects coffee inside. Section 8.5 of the guide covers brushing the attachment, pulling down the lever to reach the pressing cylinder and using the tube brush in the grounds channel. Wipe and purge the wand after milk. Lazarevic found the tray filled quickly enough to need frequent trips to the sink."],
  },
  owners: ["Two attempts to slow a fast shot","themindbreaker1995 reported about 11 g of grounds at the mark and 54 g in the cup on an EC9355 after an earlier repair. The post leaves questions about basket and program selection.","Kiwibird_24 reported a better-tasting 18 g in and 36 g out after returning to the original handle, weighing separately and using another tamper. Several things changed together."],
  table: [
    "How much feedback do you want after tamping?",
    "The US Arte and Prestigio dimensions and capacities come from De’Longhi’s comparison chart. The Impress price is Breville’s December 15, 2026 listing.",
    "Tamping",
    ["arte","Check US price","Keep the grounds accessible for distribution.","11.2 in wide","Separate tamper","Eight grind settings","Manual wand"],
    ["prest","Check US price","Compress the coffee in the machine and inspect the level yourself.","15 in wide","Built-in lever","Eight grind settings","Manual wand"],
    ["impress","$649.95","Have the grinder compensate on the next dose.","16.6 in listed width","Lever and dose feedback","25 grind settings","Manual wand"],
  ],
  cards: [
    "Other ways to prepare the basket",
    "Which part of espresso do you enjoy?",
    ["arte","Hand tamping","Take the handle to the counter to level and tamp each dose yourself."],
    ["impress","A correction after each tamp","Use the assisted dose system if you’d prefer a machine to decide the next adjustment."],
    ["opera","More grinder steps","The Opera keeps the tamping station, adds seven grind settings and offers cold extraction."],
    ["bambino","Independent grinder","Choose the BES450 if you’d rather select your own grinder and replace it separately."],
  ],
  faq: [
    "Prestigio EC9355M questions",
    ["What does the 19-bar figure mean?","It describes the pump’s maximum rating. De’Longhi’s chart lists 9-bar extraction. Trying to push the needle as high as possible is a poor way to judge a shot."],
    ["Can I change the steam quantity with My?","No. The memory covers coffee recipes. Standalone hot water and steam remain manual."],
    ["Does the water temperature setting tell me what reaches my cup?","No. The instruction booklet describes water inside the heating system. Coffee cools on the way through the portafilter and into the cup."],
    ["Do the baskets use pressurization?","De’Longhi’s US chart specifies nonpressurized baskets for the Prestigio. Check that the correct single and double filters are present on a used offer."],
    ["Does it have a milk carafe?","The Prestigio uses a hand wand. The related US La Specialista Maestro EC9665M adds a LatteCrema carafe."],
    ["Can I have a finer grinder while keeping the lever?","On this machine the lever sits inside the grinding station. For independent grinding and convenient access to the grounds, I’d use a separate grinder and a hand tamper."],
  ],
  close: ["Buy the lever if you’ll keep using it","Try to picture what you’ll do with the first basket tomorrow. If you’ll glance at the coffee level, make a small adjustment and get on with breakfast, the Prestigio saves a particularly messy step.","If you’d immediately tip the grounds out to weigh and distribute them elsewhere, I’d spend the money on a better grinder. You’ve just taken the part you paid for out of the routine."],
  method: ["This research review follows De’Longhi’s US instructions and comparison chart, the European EC9355.M test by Arne Preuss, Marko Lazarevic’s account and two owner discussions. Coffeedant did not brew on this machine.","The two testers describe wand movement differently. The owner reports involve different accessories and preparation choices. We have no controlled pressure readings or failure statistics."],
  video: "Currys shows the EC9355.M grinding, lever and brewing sequence. The retailer’s demonstration illustrates hand movements. The US model and package are identified separately.",
};

const luxe: Copy = {
  title: "Breville Luxe Brewer Thermal BDC465 Review – Why the Lid Comes Off for One Mug",
  sku: "US BDC465BSS1BNA1, brushed stainless steel with the thermal carafe",
  description: "For a small coffee, the Luxe changes how water drains. Here’s when to switch baskets, how much a full batch takes and who will use the $349.95 brewer.",
  verdictLabel: "One mug on weekdays, a pot on Sundays",
  verdict: "I’d choose the Breville Luxe Brewer Thermal BDC465 for a kitchen that goes from one mug to a tableful of people. A small brew can steep before it drains. Lock the lid onto the carafe for a full pot and the coffee flows straight through. If you only brew the same six cups each day, you can spend less and leave one basket in place.",
  assessment: "The removable tank is what I’d appreciate on a crowded counter. The reason to spend $349.95 is being able to give a small handful of grounds enough time in the water and still brew a full thermal carafe for guests.",
  note: "I checked the US BDC465 against the shared guide for the Thermal and Glass models. The water level controls the brewing method, while the carafe lid changes how the basket drains.",
  facts: [
    ["Exact brewer","US BDC465 Thermal with insulated steel carafe. The BDC415 Glass has a warming plate"],
    ["Capacity","Removable 60 fl oz tank marked for 12 small cups, about 1.8 L"],
    ["Hot coffee","Brew for the standard recipe or Custom for bloom time, bloom volume, temperature and flow"],
    ["Filters","Cone insert and paper for smaller batches. Flat paper or included mesh for more than eight cups"],
    ["Single serve","Below the 20 fl oz line, use a mug or remove the carafe lid"],
    ["Cold brew","Up to 600 ml of water, adjustable steep from 30 minutes to 36 hours"],
    ["Timer","Delayed start up to 24 hours ahead"],
  ],
  answers: [
    ["Can it brew directly into a mug?","Yes. Start with no more water than the mug holds and stay below the Single Serve line. Use the cone insert with a paper filter."],
    ["Why does it ask me to remove the carafe lid?","The lid opens the basket outlet. For a small brew or a cold steep, the brewer needs to control when the liquid drains."],
    ["How many mugs make a full pot?","The 12 marks add up to roughly 60 fl oz of water. That’s five 12 oz mugs before the grounds retain any water."],
    ["Does the thermal model have a hot plate?","No. The steel carafe holds the heat. The plate and Keep Warm function belong to the BDC415 Glass."],
    ["Where did Gold mode go?","Start with Brew. The Specialty Coffee Association lists the Luxe Thermal as certified. You don’t need to find a separate Gold button."],
    ["Can I set it up the night before?","Yes. Program a delayed start up to 24 hours ahead. For a pot, leave the empty carafe in position with its lid locked."],
  ],
  bestFor: ["A household switching between a single coffee and a full breakfast pot","Someone who wants to fill the water tank at the sink","A cold brew drinker who wants the steep to end automatically"],
  avoidIf: ["You want a full tank to dispense just one measured mug","You prefer glass and a warming plate","You want a built-in coffee grinder or espresso pump"],
  pros: ["Automatic small-batch detection and controlled draining","Removable tank with a wide filling opening","Choice of cone, flat paper and reusable mesh","Programmable cold steep with automatic release"],
  cons: ["Lid position and filter setup change with batch size","Cone papers are a separate purchase","A small light-roast brew can need adjustment","Coffee cools as the thermal carafe empties"],
  sources: [
    ["Breville US Luxe Brewer Thermal BDC465","https://www.breville.com/en-us/product/bdc465","Capacity, timer, heat retention claim, Custom settings and December 15 direct price."],
    ["Breville BDC415 and BDC465 North American guide","https://assets.breville.com/BDC465/Documents/BDC415_465_USCM_IB_B25_LR.pdf","Pages 9–16 explain standard Brew, filters, the carafe lid, cold brew and Custom. Page 19 covers cleaning."],
    ["Williams Sonoma Luxe Brewer Thermal","https://www.williams-sonoma.com/products/breville-the-luxe-brewer-with-thermal-carafe_0/","US retail dimensions for the thermal model including the brushed stainless finish."],
    ["Coffee Kev on the Luxe and Precision Brewers","https://coffeekev.com/breville-luxe-brewer-review/","Side-by-side account of the removable tank and the changing program names."],
    ["Coffee Kev Luxe Brewer video, August 2025","https://www.youtube.com/watch?v=elK_P8BGMTg","Demonstration of the controls, tank, filter basket and carafe by the same reviewer."],
    ["Breville US product support","https://www.breville.com/en-us/support","Confirm model-specific showerhead and seal availability before ordering."],
    ["Sage UK Luxe Brewer Thermal","https://www.sageappliances.com/en-gb/product/bdc465","Regional reference for the insulated carafe and related control layout."],
    ["sweeneytimm on losing the showerhead screen","https://www.reddit.com/r/BrevilleCoffee/comments/1qawz32/i_accidentally_threw_out_my_luxe_brewers/","A European owner found parts in the grounds. Compatibility and supply depend on model and country."],
    ["nberardi’s BDC465 Thermal owner review","https://www.reddit.com/r/BrevilleCoffee/comments/1kewptv/luxe_brewer_thermal_bdc465_review/","The removable tank made refilling practical under low cabinets."],
    ["Specialty Coffee Association certified home equipment","https://sca.coffee/certified-home-brewer","Directory entry names both Luxe Brewer Thermal and Luxe Brewer Glass."],
    ["Matthew Korfhage at WIRED, January 2026","https://www.wired.com/review/breville-luxe-brewer-drip-coffeemaker/","Small-batch speed, residual water, default coffee flavor and automatic cold brew release."],
    ["Erin Bashford at Tom’s Guide, August 2025","https://www.tomsguide.com/home/coffee-makers/breville-luxe-brewer-review","Thermal brewer test including a one-hour cold steep with 17 g of coffee and about 10 oz of water."],
    ["Keurig K-Duo Plus","https://www.keurig.com/Home-Coffee-Makers/K-Duo-Plus%E2%84%A2-Single-Serve-%26-Carafe-Coffee-Maker/p/K-Duo-Plus-Single-Serve-Carafe-Coffee-Maker","Single-serve and carafe selections, moveable reservoir and thermal pot."],
    ["De’Longhi All-in-One COM532M","https://www.delonghi.com/en-us/p/all-in-one-coffee-makers-all-in-one-espresso-machine--stainless-steel/COM532M.html","Separate drip and espresso functions for different breakfast orders."],
    ["Williams Sonoma COM532M","https://www.williams-sonoma.com/products/485757/?fromrgl=1&wlid=7br8qbdvkr&wlitemid=WS%3A485757","US product dimensions and 10-cup glass carafe."],
    ["Baratza Encore ESP instructions","https://assets.breville.com/ZCG495/manual-encoreesp-v1-0-en-010923.pdf","The electric grinder reserves its second range for filter brewing."],
    ["1Zpresso K-Ultra specifications","https://1zpresso.coffee/product/kultra/","The hand grinder’s grounds cup holds about 35–40 g."],
  ],
  shop: [1,2,"Check the thermal model at Breville","The BDC465 Thermal was $349.95 at Breville US on December 15, 2026. Check that the selected model includes the steel carafe."],
  ratings: {
    espresso: [
      "The brewer can change the contact time for a small dose and still handle a full basket.",
      "Try standard Brew with your usual coffee before changing flow.",
      [2,10,11],
      ["Small batches","Korfhage saw brews under three minutes below four cups.","If the coffee tastes thin, try slower flow."],
      ["Full batch","Breville suggests 99 g for 1.8 L of water.","Check that your grinder can handle that much comfortably."],
    ],
    milk: [
      "The insulated pot is a good fit for a table where people come back for another cup.",
      "Use a separate mug for a single drink and save the carafe for company.",
      [1,2,12],
      ["Heat","Breville claims up to four hours above 150°F.","Avoid assuming a nearly empty pot will last that long."],
      ["Lid","The lid physically opens the outlet during a hot batch.","Check the display before placing the carafe."],
    ],
    workflow: [
      "Filling at the sink helps more often than the extra brew settings.",
      "Make sure the reservoir has clearance to come off.",
      [1,2,9],
      ["Access","nberardi stopped having to pull the brewer out to refill.","Test the space below your cupboard."],
      ["Quantity","The brewer responds to the water in the tank.","Measure the intended batch before pressing Brew."],
    ],
    build: [
      "The tank, basket and showerhead can be removed for cleaning.",
      "Check that the locking ring is seated after washing.",
      [2,6,8],
      ["Screen","An EU owner found the screen in the wet coffee bed.","Look before throwing out the grounds."],
      ["Carafe","The thermal jug needs rinsing after use.","Use a soft brush to reach the base."],
    ],
    features: [
      "Cold brew has its own fill limit and timed release.",
      "The long steep is useful when you want concentrate ready while you’re away.",
      [1,2,11,12],
      ["Steep","The US guide covers 30 minutes to 36 hours.","Pick a duration to suit the strength of the recipe."],
      ["Custom","Bloom and delivery speed are independently adjustable.","Try changing only the flow on a small brew."],
    ],
    value: [
      "The premium buys flexibility between very different quantities.",
      "Count how often you use both ends of the water scale.",
      [1,4,13,14],
      ["Large pot","The thermal carafe can come to the table.","Prioritize this if guests often refill their cups."],
      ["Single coffee","The K-Duo Plus can also prepare one serving from a pod.","Choose according to whether you want to grind and filter a single portion."],
    ],
  },
  sections: {
    orientation: ["A mug or a pot","What the lid does before you pour","Put a closed thermal carafe under a filter basket and the lid pushes the outlet open. That’s exactly what you want when 60 ounces of water are about to pass through it. Try the same setup for a single mug and the water can run through a shallow bed of coffee too quickly.","The [2|US instructions] solve that problem with a setup step that’s easy to miss. Below the Single Serve line, use an empty mug or put the carafe in place without its lid. The brewer can then hold water in the basket before letting the coffee out."],
    setup: ["Two marks to remember","The lid changes at four cups and the filter at eight","For a single coffee, measure the water with the mug you plan to use. Pour that amount into the tank, staying below the 20 fl oz line. Fit the cone insert with a cone paper and put the now-empty mug under the outlet. The brewer uses the water in the tank, so a full reservoir and one mug are a bad combination.","For a six-cup morning, leave the cone and paper in place but use the empty thermal carafe with the lid locked on. This is the middle ground people miss. You’re making a pot but the cone still suits the amount of coffee.","For more than eight cups, remove the cone. Use a large flat-bottom paper or the supplied mesh. Breville warns against stacking paper inside the mesh. For the full 1.8 liters, its starting recipe is 99 g of medium-coarse coffee."],
    espresso: ["From the first sip","Where to look for the Gold setting","Start with Brew. Both Luxe models appear in the [10|Specialty Coffee Association directory]. The older Precision Brewer’s Gold label can lead you to search for an extra preset on the Luxe. [4|Coffee Kev’s comparison] shows how the menu has changed.","[11|Matthew Korfhage at WIRED] liked the aromatics and even wetting on the standard setting. Below four cups he saw brews finish in under three minutes and found very light roasts more challenging. If a small brew tastes hollow, I’d keep the same dose and use Custom to move the flow from Medium to Slow. Taste that before going finer."],
    milk: ["The thermal carafe","The second round happens at the table","The BDC465 has no warming plate. [1|Breville quotes] up to four hours above 150°F in the double-wall carafe. It’s an upper limit, and a pot that’s nearly empty after the first round is a poor test of it.","I’d choose the insulated pot for a long breakfast away from the counter. If you want to see at a glance how much coffee remains and leave it on a heater, the glass BDC415 is the model to look for."],
    workflow: ["Water at the sink","Why I’d keep the filter in for a small batch","Korfhage found about 40–50 ml left in the tank after a brew. Breville says some residual water is normal. He also found the level markings were off by an ounce or two with the water filter removed. You’re much more likely to notice that on a mug than on a pot for six.","I’d keep the filter arrangement consistent and make the first few cups with the same mug. For a full pot the delayed start is particularly useful. Set out the filter, measured coffee, water and empty lidded carafe before choosing the start time."],
    build: ["Cabinet clearance","Leave a path for the reservoir","[3|Williams Sonoma] gives roughly 14¾ inches wide, 7 deep and 16 high for the thermal brewer. Breville’s US web dimensions differ. If you have only a fraction of an inch to spare, check the actual machine and tank movement at a store.","A fixed brewer can fit perfectly and still need dragging forward for every refill. The removable tank on the Luxe is a real improvement if there’s room to lift it clear. The [5|video] is useful for judging that movement."],
    features: ["Cold brew","An hour in the basket can taste surprisingly light","[12|Erin Bashford at Tom’s Guide] steeped 17 g in about 10 oz of water for an hour. She could taste the fruit in the beans but found the result pale and weak. Korfhage loved being able to let a concentrated brew steep and then drain automatically. Those two uses ask very different things of the brewer.","For concentrate, Breville suggests two to three times the normal coffee ratio. Stop at the Cold Brew Max line, 600 ml. Take out the cone and mesh, use a large paper filter and put the carafe underneath with the lid off. Select a steep from 30 minutes to 36 hours. I’d start with a long steep if the goal is coffee to dilute over ice."],
    value: ["The real batch cost","Do you want to grind 99 grams by hand?","A full pot takes nearly three fills of a [17|K-Ultra hand grinder] with its 35–40 g grounds cup. I’d happily turn the crank for a morning mug and want an electric grinder on Sunday. That’s a cost to include alongside Breville’s $349.95 US price on December 15, 2026.","If your idea of a single coffee is dropping in a pod, the [13|K-Duo Plus] makes a stronger case. The Luxe pays off for someone who wants to use the same bag of beans for one mug, a shared pot and an occasional cold concentrate."],
    ownership: ["When the filter comes out","Check the grounds before you empty the basket","[owners]","The [8|missing screen report] is one reason to look at the underside of the brewer after washing. Page 19 of the manual shows the removable showerhead assembly. Check the screen and locking ring before discarding the grounds or starting another brew.","Rinse the carafe and lid after use. For a deeper wash, Breville recommends warm soapy water and a soft brush. If a ring or screen is missing, ask [6|Breville support] for the part matching your BDC465."],
  },
  owners: ["Two details from owners","nberardi reported that the removable reservoir solved a clearance problem. The brewer could stay under the cabinets while the water went in at the sink.","sweeneytimm found the showerhead screen and ring in the spent grounds more than once and eventually threw the screen away by mistake. That account concerns a European Sage machine."],
  table: [
    "What else do you need from the same counter?",
    "Approximate dimensions use US retailer or manufacturer listings. Cup marks differ by brewer. Breville and De’Longhi direct prices checked December 15, 2026.",
    "Water and coffee",
    ["luxe","$349.95","Keep the fresh grounds and vary the batch.","14¾ × 7 × 16 in","Removable 60 oz tank","Cone and paper","12-cup thermal carafe"],
    ["duo","Check US price","Use a pod for one and grounds for the pot.","7.68 × 15.88 × 14.19 in","60 oz adjustable tank position","K-Cup pod","12-cup thermal carafe"],
    ["combo","$269.95","Make espresso as the drip coffee runs.","17½ × 14 × 12¼ in","Two brewing systems","Portafilter espresso","10-cup glass carafe"],
  ],
  cards: [
    "Also worth considering",
    "Which other job belongs on the counter?",
    ["duo","One pod before work","The K-Duo Plus combines single pods with a thermal carafe for a group."],
    ["combo","An espresso alongside the pot","The COM532M has a separate espresso side and a manual frother."],
    ["encore","Grinding a full batch","The electric Encore ESP has a filter range and can switch back to espresso duty."],
    ["ultra","A quiet hand grinder","The K-Ultra suits a mug or two when the morning starts before anyone else is awake."],
  ],
  faq: [
    "Luxe Brewer Thermal questions",
    ["Why did the Cold Brew option disappear?","Above 600 ml the program becomes unavailable. Reduce the water to the marked cold brew limit before selecting it."],
    ["Can I put ice in the water tank?","No. Use cold water in the tank and add ice to the serving glass."],
    ["What makes the mesh brew look cloudy?","Very fine coffee particles can pass through the reusable mesh. Switch to a paper filter by itself for a clearer pot."],
    ["Are the cone papers in the box?","The North American instructions say cone-shaped paper filters are sold separately. Check the included flat papers and mesh before ordering supplies."],
    ["Can I adjust how the grounds get wet at the start?","Yes. Custom lets you choose the amount of water for the first wetting and the length of that pause, as well as brewing temperature and flow."],
    ["Can I use espresso grounds?","Breville advises a medium-coarse grind. Fine espresso grounds can slow the drain enough for the basket to overflow."],
  ],
  close: ["Picture the six-cup morning","For six cups you’d leave the cone in place and put the lid back on the carafe. It’s a small change, and it gets to the reason I like the Luxe. The brewer can serve several people without giving up a good setup for one.","If changing a paper filter and moving the carafe lid sounds like one decision too many, I’d keep the simpler drip machine. The greatest return here goes to someone whose breakfast table changes size."],
  method: ["Coffeedant compared the North American guide, Breville and SCA records, independent reviews by Matthew Korfhage, Erin Bashford and Coffee Kev, and owner reports. We did not brew or measure heat retention ourselves.","The two cold brew accounts use different ratios and durations. The manufacturer’s heat claim and an owner’s loose screen cannot predict what will happen in every kitchen."],
  video: "Coffee Kev compares Luxe and Precision Brewer controls and shows the physical setup. The US BDC465 includes a thermal carafe. Regional packages can differ.",
};

export function applySpecialty12(review: Review): Review {
  if (review.slug === route('dual')) return refresh(review, 'dual', dual);
  if (review.slug === route('prest')) return refresh(review, 'prest', prest);
  if (review.slug === route('luxe')) return refresh(review, 'luxe', luxe);
  return review;
}
