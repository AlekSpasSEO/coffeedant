import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], Triple, Triple];
type Option = 'brera' | 'plus' | 'milk' | 'prestige' | 'anima';
type Route = Exclude<Option, 'prestige' | 'anima'>;
const catalog: Record<Option, [string, string]> = {
  brera: ['gaggia-brera-ri9305', 'Gaggia Brera'],
  // This permanent URL predates the correction to RI9601/47.
  plus: ['gaggia-cadorna-barista-plus-ri9603-47', 'Gaggia Cadorna Barista Plus'],
  milk: ['gaggia-cadorna-milk', 'Gaggia Cadorna Milk'],
  prestige: ['gaggia-cadorna-prestige', 'Gaggia Cadorna Prestige'],
  anima: ['gaggia-anima', 'Gaggia Anima'],
};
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
  const ownerBlock = '<aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">' +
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
    // Brera's existing comparison is inside #value.
    return set(label, title, body + (key === 'brera' && section.id === 'value' ? '<h3>' + question + '</h3>' + table : ''));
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
      { label: 'Open the North American manuals', href: sources[helpRef - 1].href, note: copy.sku },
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

const brera: Copy = {
  title: "Gaggia Brera RI9305 Review – Why I’d Shorten the Small Cup First",
  sku: "RI9305 family / SUP 037RG",
  description: "Switch from a large cup to a small one, save a shorter espresso and see how often the Brera’s little water tank interrupts a morning of doubles.",
  verdictLabel: "Two regular pours and a small kitchen",
  verdict: "I’d buy the Gaggia Brera for someone who wants the same short espresso before work and a longer coffee after lunch. Each cup button remembers its own pour. If the espresso tastes thin, try stopping it sooner before you touch the grinder. For a household that wants four different versions of that same espresso, I’d choose a Cadorna.",
  assessment: "The Brera makes a stronger case for a pair of small cups than a travel mug. Every extra dose takes another grinding cycle and another space in the eight-puck drawer.",
  note: "What caught my eye was how little one reviewer gained from the finest grind, and how much he gained by taking half an ounce out of the cup.",
  facts: [
    ["Identity","Gaggia Brera, RI9305 family, SUP 037RG"],
    ["Size","25.6 cm wide, 31.5 cm high, 44.7 cm deep"],
    ["Water and grounds","1.2 L tank and eight spent coffee pucks"],
    ["Coffee controls","Two saved lengths and three strength levels"],
    ["Grinder","Five ceramic burr settings"],
    ["Milk and water","Manual Pannarello with a hot water position"],
    ["Decaf","Separate chute for pre-ground coffee"],
  ],
  answers: [
    ["How do I switch from a large cup to a small one?","Tap the small espresso cup once. The large cup button keeps its own saved amount."],
    ["Why did the Brera grind a second time?","Two presses call for two coffees from beans. Each gets a fresh grind and brew cycle."],
    ["Does the bean icon change how full my cup gets?","It selects the coffee dose. To change the volume, program the cup button."],
    ["Can the Brera make a cappuccino?","Yes. Brew the espresso and use the dial and Pannarello to froth milk in a pitcher."],
    ["Can it go under a wall cabinet?","The body is about 12.4 inches high. Water goes in at the front, but the bean lid opens on top."],
    ["Will it remember my partner’s settings?","You share the two pours. There are no separate profiles for different people."],
  ],
  bestFor: [
    "One short espresso and one longer coffee on repeat",
    "A low shelf with room above the bean hopper",
    "Someone who likes a generous cap of milk foam",
  ],
  avoidIf: [
    "Three people want different versions of the small cup",
    "You fill a large insulated bottle with doubles",
    "You expect a latte from one press",
  ],
  pros: [
    "Each cup button has its own memory",
    "A double grinds fresh beans twice",
    "Water and used coffee come out at the front",
  ],
  cons: [
    "Only five grind positions",
    "A small tank also supplies rinse water",
    "Fine latte texture can be hard to achieve",
  ],
  sources: [
    ["Gaggia Brera specifications and espresso advice","https://www.gaggia.com/automatic-machines/brera/","Two drinks, three strengths, five grinder positions and the manufacturer’s 30 ml espresso suggestion."],
    ["Gaggia Brera operating instructions, English pages 28–32","https://cronusequip.gr/files/GAG.-BRERA-EN-Rev-00.pdf","SUP 037RG guide, reproduced by Cronus. See separate volume memories, double brewing, steam and the grounds drawer."],
    ["Gaggia North America Brera support","https://www.gaggia-na.com/pages/gaggia-brera-manuals","Manuals and descaling instructions to match to the version at home."],
    ["Whole Latte Love, Brera parts diagram ER0286","https://www.wholelattelove.com/products/gaggia-brera-part-diagram-er0286","Reference for identifying a part before ordering. Availability depends on the part and revision."],
    ["Whole Latte Love, black US Brera","https://www.wholelattelove.com/products/gaggia-brera-espresso-machine-in-black","Price observed December 15, 2026, and the rotary selector for hot water and steam."],
    ["Max Mutter at GearLab, January 2017","https://www.techgearlab.com/reviews/kitchen/espresso-machine/gaggia-brera","A tasting panel, a timed cappuccino and a distinction between stiff froth and smooth milk."],
    ["Arne Preuss at Coffeeness, updated January 2025","https://www.coffeeness.de/en/gaggia-brera-review/","He compared two serving lengths and tried a finer grind."],
    ["Coffee Kev’s Brera review","https://coffeeblog.co.uk/gaggia-brera-review/","Practical account of using the buttons for volume and double shots."],
    ["Brera instructions, page 28 on ManualsLib","https://www.manualslib.com/manual/2091818/Gaggia-Brera.html?page=28","Second copy of the programming sequence for readers looking for the five-second hold."],
    ["Gaggia North America, Cadorna Barista Plus","https://www.gaggia-na.com/products/gaggia-cadorna-barista-plus","Four profiles and a manually controlled steel wand."],
    ["Whole Latte Love, Brera first-use demonstration","https://www.youtube.com/watch?v=dUACiKlQ2OU","Retailer video covering unboxing and first use."],
    ["OldSalt on Coffee Forums, March 2014","https://www.coffeeforums.com/threads/gaggia-brera-review.11970/","An unusually heavy morning of repeated doubles and frequent emptying."],
    ["veryheavybertation on a secondhand Brera, r/espresso","https://www.reddit.com/r/espresso/comments/yjtoao/used_gaggia_brera_199_worth_it/","An account covering about two years with a used machine."],
    ["Gaggia North America, Anima","https://www.gaggia-na.com/products/gaggia-anima","Narrower body, larger water reservoir and a Pannarello."],
    ["Gaggia North America, Cadorna Milk","https://www.gaggia-na.com/products/gaggia-cadorna-milk","One-touch milk choices and four user profiles."],
    ["Gaggia North America, Cadorna Prestige","https://www.gaggia-na.com/products/gaggia-cadorna-prestige","The current US carafe version and its expanded drinks list."],
  ],
  shop: [
    5,
    3,
    "See the black Brera at Whole Latte Love",
    "Match the voltage and exact rating plate to the seller’s listing.",
  ],
  ratings: {
    espresso: [
      "A shorter pour brought out more of the coffee for Preuss.",
      "Try the small button with less water before adjusting the burrs.",
      [1,2,6,7],
      ["Body","GearLab liked the flavor but wanted more weight in the cup.","Taste the espresso before adding milk."],
      ["Length","Preuss went from roughly 59 ml to 44 ml at high strength.","Keep whichever pour tastes better with your beans."],
    ],
    milk: [
      "The Pannarello makes an airy layer of foam readily.",
      "A dry cappuccino is a better reason to buy it than a flat white.",
      [1,2,6],
      ["Texture","GearLab’s testers struggled to make fine latte foam.","Try the Cadorna Barista Plus for finer manual control."],
      ["Time","A complete cappuccino took the team a little over four minutes.","Allow time for the pitcher as well as the coffee."],
    ],
    workflow: [
      "A tap selects a stored amount and a second tap orders another brew.",
      "Give each button a job before you make a double.",
      [2,8,9],
      ["Cup size","A long press changes memory independently.","Use a short tap to keep the recipe."],
      ["Double","Two portions use two grinding cycles.","Wait for the second pour before taking the cup."],
    ],
    build: [
      "Easy front access offsets a small reservoir.",
      "Check the service side as well as the front.",
      [1,4,12],
      ["Refills","The front tank holds 1.2 liters.","Keep a jug nearby on busy mornings."],
      ["Removal","The brew group slides out through a side door.","Leave clearance to take it out for a rinse."],
    ],
    features: [
      "Coffee dose and cup length are separate controls.",
      "There is enough adjustment to change a regular espresso without navigating a menu.",
      [1,2],
      ["Strength","Three bean levels change the amount ground.","Keep volume fixed when comparing strengths."],
      ["Pre-ground","A scoop goes into its own chute.","Keep the regular beans in place for an occasional decaf."],
    ],
    value: [
      "The two memorized servings cover a simple routine at a lower listed price than the Cadorna.",
      "A larger tank may matter more than another drink icon.",
      [5,10,14,15],
      ["Long mornings","The Anima carries another 0.6 liter of water.","Compare it for a run of doubles."],
      ["Shared use","The Cadorna Milk can store choices for four people.","Consider it if one person keeps overwriting the other’s pour."],
    ],
  },
  sections: {
    orientation: [
      "The two cup buttons",
      "How to switch from a large coffee to a small espresso",
      "With the Brera ready, put your small cup under the spouts, lower them toward the rim and <strong>press and release the small cup button once</strong>. Next time you want the long coffee, tap the large cup. You can go back and forth all day without changing either recipe.",
      "If the small button fills your cup to the brim, a previous user may have taught it a longer pour. [2|Gaggia’s Brera manual] explains how to give that button a new stopping point. The adjustable spout changes how far the coffee falls. It has no effect on how much comes out.",
    ],
    setup: [
      "Cup memory",
      "Save the amount you like in your everyday cup",
      "Place the cup under the spouts. Hold the small cup button for about five seconds, until its icon flashes quickly and brewing starts. Release it. When the espresso reaches the level you want, press the same button again. Your next quick press recalls that amount.",
      "Repeat with the large cup button if you want to change the longer drink too. [8|Coffee Kev] points out the price of having such a simple panel. If you like to change the volume every morning, turning a dial would be quicker than teaching the Brera a new recipe.",
    ],
    espresso: [
      "The short shot",
      "What happens if you take half an ounce out?",
      "[7|Arne Preuss at Coffeeness] selected all three bean lights and initially got about 2 ounces, or 59 ml. Going to the finest grind did little for him. Shortening the pour to around 1½ ounces, or 44 ml, gave him the crema and complexity he was looking for.",
      "[6|Max Mutter’s GearLab team] enjoyed the flavor but found the espresso a little watery. Their test was years earlier, and we don’t know that they used the same beans or volume. Still, if you recognize that thin finish, the shorter pour is easy to try. [1|Gaggia] suggests 30 ml for a traditional espresso.",
      "I’d keep the beans and strength the same for the first comparison. If both shots still taste weak, the hopper has five grind positions. Adjust by a single step while the grinder runs, then give it two or three coffees before deciding what changed.",
    ],
    milk: [
      "Cappuccino",
      "How much time does a pitcher add?",
      "GearLab needed a little over four minutes to make a whole cappuccino. That included the coffee. Their testers liked the dry foam they got from the Pannarello but couldn’t get the finer texture they wanted in a latte.",
      "The selector dial has two jobs. Turn left for steam to froth cold milk in a pitcher. Turn right for hot water to stretch a short espresso into a longer black coffee. For milk, [2|the instructions] start with a pitcher about one-third full. Clean the frother promptly after use.",
    ],
    workflow: [
      "Double shots",
      "The second grind is part of the order",
      "Press the same coffee button twice for two portions from beans. The Brera grinds and brews twice, so a pause after the first pour is normal. Put two cups under the spouts to share them or use a cup big enough for twice your saved volume.",
      "With a 44 ml setting that’s about 88 ml in one cup. If you want a larger drink with just one dose of coffee, use the long button once or add hot water. That choice also determines how soon you have to empty the grounds.",
    ],
    build: [
      "Counter fit",
      "A low machine with a long body",
      "The Brera measures about 10.1 inches wide and 12.4 inches high, yet reaches 17.6 inches back. Mark out the depth if your counter ends just in front of a row of canisters. You’ll want space to slide a full tray straight toward you.",
      "The tank and grounds drawer also pull forward. Leave room at the side for the removable brew group and above for beans. [3|Gaggia’s North American manuals] cover care for the group. Wash it with water and leave the detergent for the cups.",
    ],
    features: [
      "Strength",
      "Why a third bean won’t fill a larger mug",
      "The bean symbols select light, medium or strong dosing. For an espresso that tastes right but barely covers the bottom of your new cup, change the saved length instead. To make the same size taste stronger, try another bean level.",
      "The pre-ground symbol is a separate choice. Select it before adding a single scoop of ground coffee through the bypass chute. That lets you make one evening decaf without emptying the hopper.",
    ],
    value: [
      "Ownership",
      "Who will outgrow the tank?",
      "[owners]",
      "Those accounts cover very different mornings. [12|OldSalt] was filling a thermos, while [13|the secondhand buyer] valued a few lattes. My dividing line is the eight-puck drawer. Four doubles from beans can fill it from empty, and the tank also supplies the rinse cycles.",
      "On December 15, 2026, [5|Whole Latte Love] showed $389 for a black Brera. I’d compare the Anima first if you like the manual frother but plan to make several coffees before leaving. It’s narrower and its 1.8-liter reservoir holds half as much again.",
    ],
  },
  owners: [
    "Two very different morning routines",
    "OldSalt reported making about nine doubles to fill a 750 ml thermos. Water and grounds needed attention two or three times during that routine.",
    "After about two years with a used Brera, veryheavybertation still found it convenient for lattes but saw the appeal of a bigger tank and hopper.",
  ],
  table: [
    "What would you change about the Brera?",
    "US prices viewed December 15, 2026 at Whole Latte Love for the black Brera and Gaggia North America for both Cadornas. Dimensions are body measurements.",
    "Water tank",
    ["brera","$389","Keep a short espresso and a longer coffee ready on two buttons.","10.1 in wide","1.2 L","Three strength levels","Manual Pannarello"],
    ["anima","Check current price","Move up in tank size while saving a little width.","8.7 in wide","1.8 L","Five strengths","Pannarello"],
    ["plus","$899","Save several versions of the same coffee.","10.2 in wide","1.5 L","Four user profiles","Two-hole steam wand"],
    ["milk","$849","Order a cappuccino without working a wand.","10.2 in wide","1.5 L","Four user profiles","External jug and tube"],
  ],
  cards: [
    "Other Gaggias",
    "If your second drink needs something different",
    ["anima","A narrower counter","The Anima saves over an inch of width and takes more water."],
    ["plus","Milk by hand","Switch to a pivoting commercial-style tip for learning latte texture."],
    ["milk","Automatic cappuccino","Let the machine draw cold milk from a separate jug."],
    ["prestige","A larger milk menu","Try the integrated carafe if one person wants a flat white and another a cortado."],
  ],
  faq: [
    "Gaggia Brera RI9305 questions",
    ["Do I need a measuring glass to set the volume?","No. You stop the programming pour by eye. A marked glass helps if you want to compare two specific amounts."],
    ["Can I save the small cup without changing the large cup?","Yes. Only the button you hold down and press again takes the new amount."],
    ["Can I fit two espresso cups?","Slide the dispensing head to a suitable height and center one cup under each spout. Choose two portions from whole beans."],
    ["Why does water come out as I switch it off?","The Brera rinses at shutdown after coffee has been brewed. Give the water somewhere to go and check the tray."],
    ["When should I empty the grounds drawer?","Gaggia calls for daily emptying and cleaning with the machine on. Clear it sooner if prompted."],
    ["What number should I use for parts?","Read the full code on your machine’s label. RI9305 names a family. Compare your revision with the SUP 037RG documentation and the parts diagram before ordering."],
  ],
  close: [
    "Which two cups would you leave beside it?",
    "If you can point to both of them now, the Brera is easy to recommend. Give the smaller one a short, concentrated pour and leave the other for a longer coffee.",
    "A family lining up four travel mugs has a different problem. I’d make room for more water and a bigger grounds drawer before spending money on another grind setting.",
  ],
  method: [
    "Coffeedant did not brew on the Brera. We checked the control sequence against Gaggia’s manual and compared GearLab’s cappuccino and espresso notes with Arne Preuss’s shorter pour and Coffee Kev’s button advice.",
    "Separate owners supplied the thermos and secondhand examples. Their experiences cannot predict service life. We did not verify an individual regional suffix from a storefront photo.",
  ],
  video: "Whole Latte Love walks through its first Brera setup. This is a retailer demonstration. The independent cup assessments come from the written reviews.",
};

const plus: Copy = {
  title: "Gaggia Cadorna Barista Plus Review – Automate the Shot, Keep the Steam Wand",
  sku: "RI9601/47 North America",
  description: "The RI9601/47 pairs four coffee profiles with a two-hole wand. A flat white recipe shows how to keep the espresso from disappearing into the milk.",
  verdictLabel: "For someone who enjoys making the milk",
  verdict: "I’d pick the Cadorna Barista Plus if you would gladly give up weighing beans and tamping but want to keep pouring your own flat whites. Save the double espresso in a profile and the machine can repeat it. The angle of the pitcher, the heat of the milk and the pour are yours. If that sounds like a chore, the Cadorna Milk makes more sense.",
  assessment: "I’d put the Barista Plus on the shortlist for flat whites. The grinder and brew group handle the puck while the two-hole tip leaves milk texture to you.",
  note: "I wanted to know what happens to a saved shot once four ounces of milk go in. An owner who wrote down the beans, grind, dose setting and cup size gave us a useful starting point.",
  facts: [
    ["US model","Cadorna Barista Plus RI9601/47"],
    ["Milk","Pivoting stainless steel wand with two holes and 3.75 inches of usable length"],
    ["Personalization","Four profiles, five coffee strengths and three temperature levels"],
    ["Grinder","Ten ceramic burr settings"],
    ["Water","1.5 L tank"],
    ["Cup height","2.7 to 6.1 inches with the adjustable arrangement"],
    ["Dimensions","10.2 inches wide, 15 high and 17.3 deep"],
  ],
  answers: [
    ["Does the Barista Plus make a latte automatically?","It prepares the espresso. Choose Steam, hold the pitcher and stop the steam yourself."],
    ["What does RI9601/47 identify?","The North American Cadorna Barista Plus with a manual wand. RI9603/47 identifies the Cadorna Milk with a tube."],
    ["Can I save a double espresso?","Yes. Select two cups on the espresso screen, adjust the coffee and save with the heart icon."],
    ["Can each person save a different grind?","The grinder has a physical dial in the hopper. Everybody shares that setting."],
    ["Does the menu include an Americano?","Yes. It adds water to espresso, which gives you a different drink from an espresso lungo."],
    ["Will a tall glass fit?","The US specification tops out at 6.1 inches. Check the glass rim with the small espresso tray out of the way."],
  ],
  bestFor: [
    "A flat white drinker who likes to pour by hand",
    "Several people who use the same beans at different strengths",
    "A kitchen that wants espresso and Americanos without loose grounds",
  ],
  avoidIf: [
    "You want to press Cappuccino and walk away",
    "You switch the hopper between different coffees several times a day",
    "You want to set the exact brew temperature in degrees",
  ],
  pros: [
    "A pivoting two-hole wand",
    "Four profiles for coffee preferences",
    "Dedicated espresso tray for a small cup",
  ],
  cons: [
    "No programmed stop for milk temperature",
    "A single grinder setting for the whole household",
    "A saved recipe can be easy to lose from the wrong menu",
  ],
  sources: [
    ["Gaggia North America, Cadorna Barista Plus","https://www.gaggia-na.com/products/gaggia-cadorna-barista-plus","US price, six listed drinks, dimensions, two-hole tip and cup clearance."],
    ["Gaggia, Cadorna Plus Barista","https://www.gaggia.com/automatic-machines/cadorna-plus-barista/","International grinder scale and access to the tank, tray and brew group. Menus vary by region."],
    ["Gaggia North America Barista Plus manuals","https://www.gaggia-na.com/pages/gaggia-cadorna-barista-plus-manuals","Documentation for the US market. Confirm the label before you buy parts."],
    ["Jess at Gadgets, Gear, Coffee, November 2020","https://www.gadgetsgearcoffee.com/gaggia-cadorna-barista-plus-unboxing-features-review-superautomatic-espresso-latte-art-steam-wand","The original page for the Barista Plus review and demonstration."],
    ["Jess’s Cadorna Barista Plus video","https://www.youtube.com/watch?v=66liV-9I5-U","The same reviewer linked this demonstration from the written recipe."],
    ["Gaggia US operating manual for Cadorna Style and Plus","https://www.gaggia.com/app/uploads/2023/07/DFU_CADORNA_STYLEPLUS_US120.pdf","See the Plus wand on page 20, recipe storage on pages 21–23 and cleaning on page 26."],
    ["jessi-poo’s flat white recipe and follow-up on r/Coffee","https://www.reddit.com/r/Coffee/comments/juxp3u/gaggia_cardorna_barista_plus_review_recipe_so_far/","The author of the linked video recorded the beans, grind, drink volume and four ounces of milk."],
    ["triodefan38 on a refurbished Barista Plus","https://www.reddit.com/r/superautomatic/comments/1buyys7/gaggia_cadorna_barista_plus_user_experience/","One early temperature comparison with and without a warmed cup. Several things changed between readings."],
    ["guzzijason on using the Cadorna and Accademia profiles","https://www.reddit.com/r/superautomatic/comments/1pf219m/my_comparison_of_gaggia_accademia_vs_cadorna/","An owner who wanted two espresso sizes under separate names in one profile."],
    ["RI9601/47 manual reproduced by ManualsFile","https://manualsfile.com/product/p08p0v4x4c.html","A second route to the North American instructions, including the grinder adjustment sequence."],
    ["Sasha Muller’s UK Cadorna Plus test for The Guardian","https://www.theguardian.com/thefilter/2026/apr/05/best-bean-cup-coffee-machines-tested-uk","Useful for the controls. The UK wand configuration was not confirmed as this US two-hole version."],
    ["Gaggia North America, Cadorna Milk","https://www.gaggia-na.com/products/gaggia-cadorna-milk","The tube-fed option with three one-touch milk specialties."],
    ["Gaggia North America, Cadorna Prestige","https://www.gaggia-na.com/products/gaggia-cadorna-prestige","An integrated carafe and a flat white button on the current US version."],
    ["Whole Latte Love, black Gaggia Brera","https://www.wholelattelove.com/products/gaggia-brera-espresso-machine-in-black","US comparison price for a two-button machine with a Pannarello."],
    ["Gaggia Brera specifications","https://www.gaggia.com/automatic-machines/brera/","Body depth, dose choices and traditional frother on the simpler model."],
    ["Gaggia North America, Anima","https://www.gaggia-na.com/products/gaggia-anima","Five strength choices in a narrower body."],
  ],
  shop: [
    1,
    3,
    "See the Barista Plus at Gaggia North America",
    "Look for the manual steel steam wand on the RI9601/47.",
  ],
  ratings: {
    espresso: [
      "The five dose levels and adjustable volume make a short double practical.",
      "Get the concentration right in your usual milk drink.",
      [1,6,7],
      ["Recipe","Jess tried roughly an ounce per shot at maximum strength.","Compare a short double with your regular single."],
      ["Grind","Grind 3 tasted too bitter to Jess with Super Crema.","Finer isn’t automatically better for this bag."],
    ],
    milk: [
      "The two-hole steel tip gives you direct control over how much air goes into the pitcher.",
      "This score rewards a skilled hand at the wand.",
      [1,6,7],
      ["Movement","The wand pivots and has an insulated grip.","Set the tip near one side of the pitcher."],
      ["Stopping","Start/Stop ends the steam.","Choose the Milk if you want automatic frothing."],
    ],
    workflow: [
      "Grinding and puck disposal happen inside the machine.",
      "Allow time to texture milk after brewing.",
      [1,6,9],
      ["Drinks","Four people can save their own choices.","Give each regular drinker a color."],
      ["Navigation","An owner found the default menu reappeared after a drink.","Check which screen you’re on before repeating the order."],
    ],
    build: [
      "The integrated espresso shelf is useful if mugs and tiny cups share the counter.",
      "Try your cup under the spout at the position you actually use.",
      [1,2,11],
      ["Clearance","Gaggia lists 2.7 to 6.1 inches for cups.","Use the shelf to bring a demitasse closer."],
      ["Access","The tray and tank slide forward and the brew group comes out at the side.","Keep room for all three."],
    ],
    features: [
      "Coffee volume, dose and temperature can vary by drink.",
      "Grind changes still affect every profile.",
      [1,6,10],
      ["Strength","There are five steps when using beans.","Try a higher dose in a milk drink."],
      ["Temperature","The menu offers low, medium and high.","Warm a cold cup before judging a level."],
    ],
    value: [
      "The price buys control of the milk by hand.",
      "Automatic frothing actually cost less at the direct price check.",
      [1,12,13],
      ["Cadorna Milk","The US Milk listing was $50 lower.","Take it for a one-touch latte macchiato."],
      ["Prestige","Its current US menu includes flat white.","Choose it if the pitcher is the part you want to skip."],
    ],
  },
  sections: {
    orientation: [
      "Model check",
      "Find the two small holes in the tip",
      "The US <strong>RI9601/47</strong> is the Cadorna Barista Plus. A steel wand pivots out for your pitcher. The [1|US specifications] give it two holes and 3.75 inches of usable length. The very similar RI9603/47 is the Cadorna Milk, which draws milk through a tube.",
      "Check the full name and the wand in the listing photo. [11|Sasha Muller at The Guardian] got thick, stiff foam from a UK Cadorna Plus. His review doesn’t establish that he used this American two-hole tip. Even [6|Gaggia’s shared manual] gives the Style’s frothing sleeve and the Plus wand separate instructions. Follow the Plus section on page 20.",
    ],
    setup: [
      "First recipe",
      "Save the double before you fill the pitcher",
      "Choose Espresso from Home. Select the two cups, adjust the coffee amount and choose an aroma level. The picture in the middle of the screen should now show two cups. Put a wide cup under both spouts for a double.",
      "To keep those changes, press the heart beside the drink on the screen and pick one of the four profile colors. [6|Gaggia flags an easy mistake] here. Pressing the separate My Favourites button from Home takes you away from the recipe you just edited. The little heart on the drink screen saves it.",
    ],
    espresso: [
      "A flat white recipe",
      "What does it take to taste the espresso through four ounces of milk?",
      "[7|Jess, writing as jessi-poo on r/Coffee], liked the idea of an automatic shot and a manual wand but wanted more coffee flavor in the finished cup. One combination that came close used Lavazza Super Crema at grind 5, maximum aroma and a double with each portion set to about an ounce. Jess textured 4 ounces of milk for it.",
      "The finer setting of 3 left a bitter aftertaste. Even with the better recipe, Jess eventually decided against keeping the machine. If you drink a much larger latte, test your usual amount of milk with the coffee first. The wand can give you a beautiful pour even when you’d prefer a stronger base.",
      "Try a little less milk in the same cup before changing the grinder. If the espresso itself needs work, adjust one notch while the grinder runs and let two or three coffees pass before you judge it.",
    ],
    milk: [
      "Manual steaming",
      "What the wand lets you change halfway through",
      "Start with a pitcher about a third full of cold milk and choose Steam from Home. Press Start/Stop. [6|The Plus instructions] put the nozzle just below the surface, a little off center, to get the milk moving in a circle.",
      "For a thin layer of foam, raise the pitcher as soon as you’ve introduced enough air. That puts the tip a little deeper so the milk keeps rolling without taking in as much air. Keep the tip in the liquid as the foam rises. Press Start/Stop when you’re happy with the texture and heat.",
      "That last decision is why I’d pay for this wand. I can stop early for a small drink I want to sip right away. Someone who wants a preset milk temperature would be standing there waiting for a step the Barista Plus leaves to them.",
    ],
    workflow: [
      "Four profiles",
      "Can I keep a single and a double in the same profile?",
      "I’d put them in two colors if you want both available without editing. An owner who compared the Cadorna with the Accademia, [9|guzzijason], couldn’t save two different drinks named Espresso in one profile. Their machine also returned to the default screen after brewing.",
      "For a family using all four slots, save the version you order most and change the cup count for the occasional single. Your partner’s strength and volume can stay in another profile. Everyone shares the physical grinder dial.",
    ],
    build: [
      "Kitchen fit",
      "Bring the espresso cup up to the spouts",
      "The little espresso tray is worth keeping. It shortens the drop into a demitasse and helps keep coffee off the surrounding tray. For a latte glass, clear the small tray out of the way and check the 6.1-inch upper limit.",
      "The case is only 10.2 inches across, but make room to swing the wand and tilt your pitcher. A solid wall tight against the service door would also make it awkward to slide out the brew group.",
    ],
    features: [
      "Black coffee",
      "An Americano gives the house a second long coffee",
      "The six US choices are ristretto, espresso, espresso lungo, coffee, Americano and hot water. Steam lives on the menu too. You won’t find a finished cappuccino among those choices.",
      "If a lungo tastes too bitter, try an Americano. The lungo runs more water through the grounds. The Americano combines espresso with hot water, so you can have a longer drink without asking the same coffee bed for the whole mug.",
    ],
    value: [
      "What the wand costs",
      "Would you pay $50 more to steam by hand?",
      "On December 15, 2026, Gaggia North America listed the [1|Barista Plus at $899] and the [12|Cadorna Milk at $849]. Someone who loves pouring a flat white gains control of the texture for that extra $50. Someone who just wants a cappuccino has a good reason to spend less.",
      "The [13|Cadorna Prestige] adds a dedicated flat white choice and an integrated carafe. If no one wants to hold a pitcher, compare its drink list with the Milk before you step up.",
    ],
    ownership: [
      "Cup temperature",
      "Try a warmed cup before you commit to a refurbished machine",
      "[owners]",
      "The readings from [8|triodefan38] come from a single refurbished machine. The cup, order of preparation and possibly the measurement point changed. I’d repeat a short espresso into the same preheated cup before deciding whether a particular machine gets hot enough.",
      "When you finish a milk drink, wipe the wand. [6|The manual] calls for a brief one- or two-second steam purge to clear the nozzle holes. For the removable brew group, use lukewarm water and let it air dry.",
    ],
  },
  owners: [
    "Two owners on the parts they wanted to control",
    "triodefan38 enjoyed steaming milk by hand but reported coffee around 135°F on high. After warming the cup and steaming first, the owner reported 142°F and ultimately returned that refurbished unit.",
    "Jess preferred grind 5 to 3 with a bag of Lavazza Super Crema and kept experimenting with how much coffee came through in a flat white.",
  ],
  table: [
    "How much milk work do you want to keep?",
    "December 15, 2026 US listings from Gaggia North America for the three Cadornas and Whole Latte Love for the black Brera. Width excludes room to move a pitcher.",
    "Milk controls",
    ["plus","$899","Keep the milk pour and automate the puck.","10.2 in wide","Manual steam stop","Four profiles","Two-hole steel wand"],
    ["milk","$849","Set the milk amount in a saved recipe.","10.2 in wide","Automatic frothing","Ten listed choices","External carafe and tube"],
    ["prestige","$1,099","Choose a flat white on the current US menu.","10.2 in wide","One-touch milk","Four profiles","Carafe docks on the front"],
    ["brera","$389","Make a quick espresso and an occasional foamy cappuccino.","10.1 in wide","Selector dial","Two length buttons","Pannarello sleeve"],
  ],
  cards: [
    "Alternative machines",
    "Which part would you hand over?",
    ["milk","The whole cappuccino","Capp-in-Cup sends milk straight to the cup."],
    ["prestige","A flat white preset","The current US Prestige includes cortado and flat white."],
    ["brera","A simpler frother","Try a Pannarello if you favor a tall cap of foam."],
    ["anima","Less counter space","An 8.7-inch body with five strengths and a traditional frother."],
  ],
  faq: [
    "Cadorna Barista Plus settings",
    ["Can I order two Americanos together?","The two-cup option is unavailable for Americano and hot water. Make each Americano separately."],
    ["What happens to the aroma control with pre-ground coffee?","You supply the dose through the bypass chute, one level scoop for a single coffee. The strength selector becomes unavailable."],
    ["Can I change a recipe after saving it?","Open your color in My Favourites, select the saved drink and use Edit. Delete removes it from that profile."],
    ["Which direction makes the grind finer?","Gaggia marks 1 as the finest and 10 as the coarsest. Move only one step at a time with the grinder running."],
    ["Why does the grounds message stay on after emptying?","The machine needs to be on when you empty the puck container for the count to reset."],
    ["Where can I check the model if the box is gone?","Read the full code on the machine’s rating label before ordering a steam nozzle. The manual covers multiple Cadorna configurations."],
  ],
  close: [
    "Would you miss the pitcher?",
    "If the part you enjoy is watching milk roll and pouring a shape into the cup, this is the Cadorna I’d take home. Save a short double, then leave the last few ounces of the drink up to your hand.",
    "If you’d love to retire the pitcher, the Milk was the cheaper machine at our price check. It can finish the cappuccino for you.",
  ],
  method: [
    "We compared Gaggia’s North American wand specifications and instructions with Jess’s published recipe and the experiences of two other owners. The linked video and recipe come from the same person.",
    "Coffeedant did not make a flat white or measure temperature. The UK Plus test is useful for the buttons. We could not confirm a matching US wand on that machine.",
  ],
  video: "Jess shows the Barista Plus setup and controls. The linked flat white recipe tells the rest of the story, including the decision to return the machine.",
};

const milk: Copy = {
  title: "Gaggia Cadorna Milk Review – Do You Need the Prestige Carafe for Cappuccino?",
  sku: "RI9603/47 North America, 120 V",
  description: "The RI9603/47 froths milk from a freestanding jug. See which parts need rinsing, why two cappuccinos take two starts and when I’d choose the Prestige.",
  verdictLabel: "One-touch cappuccino with a separate jug",
  verdict: "No. The Gaggia Cadorna Milk can put coffee and foam into the same cup while you butter your toast. The milk comes through a tube from a jug beside the machine. I’d save the $250 difference at the US prices I checked unless I wanted a carafe that clips onto the front or a dedicated flat white button.",
  assessment: "The important part of this purchase is what stays on the counter. The Milk handles the pour, but you need a spot for the jug and a sink nearby for the spout.",
  note: "I checked the ten drink names against the manual because only three combine milk and coffee. The instructions for the rinse after a latte were as useful to me as the recipe list.",
  facts: [
    ["US model","RI9603/47, Cadorna Milk"],
    ["Milk system","Capp-in-Cup with a 0.5 L freestanding carafe"],
    ["Milk coffees","Cappuccino, café au lait and latte macchiato"],
    ["Saved drinks","Four user profiles"],
    ["Water and waste","1.5 L reservoir and ten coffee pucks"],
    ["Body size","10.2 inches wide, 15 high, 17.3 deep"],
    ["Cup clearance","2.7 to 6.1 inches"],
  ],
  answers: [
    ["Does the Cadorna Milk come with a carafe?","Yes. Its half-liter jug stands beside the machine. The Prestige carafe attaches to the machine."],
    ["Do I have to move the cup for the milk?","No. Capp-in-Cup directs the foam to the cup under the coffee outlets."],
    ["Can I make two cappuccinos in one cycle?","No. Milk recipes run one at a time even though some black coffees have a two-cup setting."],
    ["What does the Cadorna Style do differently?","You froth the milk by hand with a Pannarello on the Style. The Milk draws it through a tube."],
    ["Can I save a less milky cappuccino?","Yes. Choose the milk amount separately from coffee volume and save the result to your profile."],
    ["Where does the tube go after coffee?","The manual shows how to park it with the jug for refrigeration. The dispensing spout still needs rinsing."],
  ],
  bestFor: [
    "A household that regularly orders cappuccino or latte macchiato",
    "Two people who like different coffee-to-milk ratios",
    "A counter with a clear spot beside the machine for the jug",
  ],
  avoidIf: [
    "You want a flat white on the menu",
    "A freestanding milk container would block a drawer or another appliance",
    "You want two finished milk coffees from one start",
  ],
  pros: [
    "Coffee and milk reach one stationary cup",
    "Separate control of the amount of milk",
    "The jug lifts away for storage",
  ],
  cons: [
    "The spout needs hands-on rinsing",
    "Hot water requires taking the frother off",
    "The coffee temperature setting leaves milk heat to the machine",
  ],
  sources: [
    ["Gaggia North America, Cadorna Milk","https://www.gaggia-na.com/products/gaggia-cadorna-milk","US ten-drink list, cup clearance, 1.5 L water reservoir and half-liter carafe."],
    ["Gaggia, Cadorna Milk and Capp-in-Cup","https://www.gaggia.com/automatic-machines/cadorna-milk/","Milk path, removable parts and water capacity. The international drinks list differs from the US page."],
    ["Gaggia North America Cadorna Milk manual library","https://www.gaggia-na.com/pages/gaggia-cadorna-milk-manuals","The regional starting point for operating and service information."],
    ["Coffee Kev’s Gaggia machine comparison","https://coffeeblog.co.uk/gaggia-coffee-machines/","Kev distinguishes the tube-fed Milk from the Prestige and discusses what café au lait means to different buyers."],
    ["Coffee Kev on the Cadorna range","https://www.youtube.com/watch?v=COIJ6d0Gqew","A family overview. The RI9603 instructions below govern this review’s cleaning sequence."],
    ["Gaggia US and Canada Cadorna Milk instructions, RI9603","https://img.kavosdraugas.lt/edb4d854-e4b7-4029-b778-f8a788a41e80/original/4219-450-08051-manual-gag-cad-milk-en-fr-120us-rev-01compressedpdf.pdf","The 120 V manual reproduced by Coffee Friend. Pages 20–25 cover the tube, recipe controls and maintenance."],
    ["Gaggia RI9603 instructions on Manuals+","https://manuals.plus/m/8a840657d7c307ea5c353a3898f3a995f91bb6f511a9ca43e62e0b158d36e882_optim.pdf","Illustrated breakdown of the spout, suction tube, connector and body. A second edition of manufacturer guidance."],
    ["ChaosReality69 on the first weeks with a Cadorna Milk, r/superautomatic","https://www.reddit.com/r/superautomatic/comments/1gimjzm/gaggia_cadorna_milk_takes_its_place_on_the_counter/","Notes on Americanos and a change of beans. The milk attachments had yet to be tried."],
    ["Gaggia North America, Cadorna Prestige","https://www.gaggia-na.com/products/gaggia-cadorna-prestige","Current US machine with a docked carafe, flat white, cortado and over-ice options."],
    ["Gaggia Cadorna Style specifications","https://www.gaggia.com/automatic-machines/cadorna-style/","The Style has a classic Pannarello for manual milk."],
    ["Gaggia North America, Cadorna Barista Plus","https://www.gaggia-na.com/products/gaggia-cadorna-barista-plus","The manual two-hole wand alternative, US version."],
    ["Whole Latte Love, Gaggia Brera in black","https://www.wholelattelove.com/products/gaggia-brera-espresso-machine-in-black","Comparison price for those primarily making black coffee."],
    ["Gaggia Brera features","https://www.gaggia.com/automatic-machines/brera/","Two separately adjustable coffee lengths and a manual frother."],
    ["Gaggia North America, Anima","https://www.gaggia-na.com/products/gaggia-anima","A compact manual frother option with a larger reservoir."],
  ],
  shop: [
    1,
    3,
    "See the Cadorna Milk at Gaggia North America",
    "Confirm RI9603/47 with the jug, cap, hose and dispensing head.",
  ],
  ratings: {
    espresso: [
      "Coffee concentration and the quantity of milk can be adjusted separately.",
      "Change one amount at a time to find a useful balance.",
      [1,2,6,8],
      ["Dose","Five aroma choices are available with whole beans.","Keep the coffee volume fixed when comparing strengths."],
      ["Beans","One owner preferred the espresso base after switching bags.","Try the plain coffee before committing a recipe to memory."],
    ],
    milk: [
      "Capp-in-Cup gets both ingredients into the cup automatically.",
      "Budget for a separate jug and a rinse after use.",
      [1,2,6],
      ["Menu","Three recipes combine coffee with milk.","Check for your particular drink before buying."],
      ["Texture","The recipe lets you change the amount of milk.","Choose a manual wand for direct control of aeration."],
    ],
    workflow: [
      "One start covers a whole cappuccino, one cup at a time.",
      "A second order needs another cycle.",
      [4,6],
      ["Two cups","The manual excludes milk combinations from the two-cup option.","Make the smaller order first if one person is leaving."],
      ["Hot water","The frother comes off to expose the hot water outlet.","Think about how often someone switches from lattes to tea."],
    ],
    build: [
      "A separate jug changes how much counter space this body really needs.",
      "Measure beside the machine as well as underneath the cabinet.",
      [1,2,7],
      ["Machine","Gaggia lists a 10.2-inch width.","Keep the tank and drip tray accessible from the front."],
      ["Frother","The hose and spout separate for cleaning.","Inspect both small pieces on an open-box purchase."],
    ],
    features: [
      "Four profiles can hold different amounts of milk for the same drink.",
      "A short cappuccino and a large one can coexist.",
      [1,4,6],
      ["Heat","Three temperature settings apply to the coffee.","Pick the Barista Plus for manual control of milk heat."],
      ["Frothed milk","Milk alone gets a separate menu choice.","Add a little extra without another espresso."],
    ],
    value: [
      "The Milk covers automatic cappuccinos below the listed price of the Prestige.",
      "Pay more for the attached jug or a specific extra recipe.",
      [1,9,10,11],
      ["US Prestige","The current model adds flat white and cortado.","Check the exact menu on older stock."],
      ["Style","A manual sleeve replaces the automatic milk path.","Consider it if the jug would stay in the cupboard."],
    ],
  },
  sections: {
    orientation: [
      "Two types of carafe",
      "What does the $250 difference buy?",
      "Gaggia North America listed the [1|Cadorna Milk at $849] and the [9|Cadorna Prestige at $1,099] on December 15, 2026. Both can make a cappuccino without you holding a pitcher. Look at the path from the fridge to your cup before you spend the difference.",
      "With the Milk, set the half-liter jug beside the machine and put the suction tube into it. The Prestige has a removable carafe that docks directly on the machine. Both can go back in the fridge. The Prestige frees up the patch of counter beside the brewer.",
      "The current US Prestige also has dedicated flat white and cortado choices. If either is your first order every morning, that’s a better reason to step up than the total number of icons. Check the menu on the actual machine if you’re considering an earlier Prestige.",
    ],
    setup: [
      "The first cappuccino",
      "Check where the hose ends",
      "Look for <strong>RI9603/47</strong> and the Capp-in-Cup assembly on the US Cadorna Milk. With an open box, check for the small spout and tube as well as the lidded jug. A photo of the black machine on its own gives you very little to go on.",
      "Fill the jug with cold milk between its marks and make sure the suction tube reaches the bottom. Place the cup under the coffee outlets and choose Cappuccino. Press Start/Stop. Once the assembly is in position, [2|Capp-in-Cup] directs the foam into the same cup without you sliding it sideways.",
      "Keep an empty container nearby for the rinse prompt. It arrives just as you’re ready to carry the coffee away.",
    ],
    espresso: [
      "Coffee first",
      "Make the same cappuccino taste more like coffee",
      "If the first sip is mostly milk, I’d keep the espresso as it is and shorten the Milk setting. The [6|RI9603 instructions] let you change the amount of each ingredient separately. Use the green adjustment buttons, confirm the quantity and taste the next cup before making another change.",
      "If the plain coffee itself is light, try one higher aroma level with whole beans. There are five. Once you have a drink you like, save it to your color. Someone who prefers a bigger cup can save more milk under another profile without changing yours.",
    ],
    milk: [
      "Three milk recipes",
      "Cappuccino, café au lait or latte macchiato?",
      "Those are the three US presets that combine coffee and milk. Gaggia also counts frothed milk by itself among the ten choices. It’s useful if you want to top up a coffee already in the cup.",
      "[4|Coffee Kev] singles out café au lait as an unusual choice on a one-touch machine. Depending on where you learned to order one, the name might suggest a bowl of strong filter coffee and hot milk. Here the coffee comes from the Cadorna’s bean-to-cup brew group. I’d judge the recipe by the proportions in your usual mug.",
      "The international Gaggia page also mentions coffee over ice. I’d rely on the ten options on the [1|North American Milk page] for this purchase. Ask to see the menu if an iced preset matters to you.",
    ],
    workflow: [
      "The second cup",
      "What happens when two people want cappuccinos?",
      "Run the drinks separately. The two-cup control is unavailable for milk drinks, Americano and hot water. The dual coffee spouts can be deceptive when the whole family is waiting for breakfast.",
      "A tea drinker adds another step. For hot water, [6|the manual] has you remove the Capp-in-Cup unit and put a container under the exposed outlet. If tea is the first order, I’d get that out of the way before fitting the milk system.",
    ],
    build: [
      "Water and counter space",
      "Allow a little more than the body width",
      "Gaggia lists the case at 10.2 inches wide and 17.3 inches deep. Put a jug beside a rectangle that size on your counter, then try opening the cabinet and pulling a tray straight forward. That’s the space test I’d use. We don’t have a measured width with the jug attached by its hose.",
      "You may see 60.8 fluid ounces in the Amazon US listing title. Both [1|Gaggia North America] and [2|Gaggia’s international specification] give the water tank as 1.5 liters, about 51 US fluid ounces. I’d plan around that figure. The separate 0.5-liter number is for milk.",
    ],
    features: [
      "Prestige or Style",
      "Two directions you could go instead",
      "The [10|Cadorna Style] is the one I’d consider for an espresso household where someone makes a cappuccino on Sundays. A classic Pannarello introduces air into the milk as you hold a pitcher. The Style keeps the profiles and does away with the suction tube.",
      "For more control over the pour, the [11|Barista Plus] has a pivoting two-hole steam wand. It’s a useful alternative if you want to decide how warm the milk gets. The Milk’s temperature selector controls coffee, and the milk control changes how much goes in.",
    ],
    value: [
      "Who benefits",
      "How often will you actually fit the jug?",
      "[owners]",
      "That [8|early owner account] makes a useful buying test. List the last five coffees you made. If most were long black drinks, you might be better off spending less on a simpler automatic and keeping a kettle close. If most were cappuccinos, a single start for both coffee and milk changes the whole routine.",
    ],
    ownership: [
      "The rinse prompt",
      "What Quick Clean leaves for the sink",
      "After a milk drink, Gaggia recommends starting Quick Clean within ten seconds. Those ten seconds refer to the prompt. Gaggia doesn’t specify a ten-second rinse time. If you miss the prompt, go to Clean/Setting, choose Clean, then Quick Clean.",
      "The hot water rinse handles the internal milk path. The [6|maintenance chart] also calls for taking the dispensing spout apart and rinsing it under running water after use. Wash the jug daily or refrigerate it with the tube positioned as shown in the guide.",
      "Once a month the manual calls for a deeper milk circuit clean and a wash of the separated parts. There’s a separate weekly rinse for the removable coffee brew group. If you’re deciding between this and the Style, picture which parts you’d rather handle after breakfast.",
    ],
  },
  owners: [
    "What one owner used before trying the milk system",
    "ChaosReality69 reported making two Americanos some mornings and three for a travel mug. The milk attachments were still off the machine at the time.",
    "That same owner noticed more cherry and chocolate in a new Guatemalan blend after the first bag. The beans had changed, so the improvement is hard to attribute to the machine settling in.",
  ],
  table: [
    "Which Cadorna fits your milk routine?",
    "Gaggia North America prices on December 15, 2026. These are body widths. The Milk uses a freestanding jug. The Prestige row describes the current US menu.",
    "Milk container",
    ["milk","$849","Make a cappuccino from a jug you set down beside the machine.","10.2 in wide","External 0.5 L jug","Ten selections","Tube to dispensing head"],
    ["prestige","$1,099","Move the container onto the machine and add flat whites.","10.2 in wide","Docked carafe","15 listed selections","Automatic milk delivery"],
    ["plus","$899","Control texture and heat with a steam wand.","10.2 in wide","Your own pitcher","Six listed choices","Pivoting two-hole tip"],
  ],
  cards: [
    "Other ways to make breakfast",
    "If a tube beside the machine isn’t a good fit",
    ["prestige","No loose jug beside the brewer","Clip the milk container into the machine and select a flat white."],
    ["plus","Hand-poured lattes","Use the commercial-style wand to decide when the milk is ready."],
    ["brera","Mostly black coffee","Give espresso and a longer coffee one button each."],
    ["anima","Fewer water refills","A 1.8-liter tank and a Pannarello suit a household with occasional milk orders."],
  ],
  faq: [
    "Cadorna Milk questions",
    ["Can I use soy milk?","Gaggia lists soy among the options. Start with cold milk. The manual suggests around 41°F and at least 3% protein for good foam."],
    ["Can I skip the automatic drink and get just foam?","Select Frothed Milk on the third screen of the US menu. You still need to clean the milk path afterward."],
    ["Why did the milk arrive before the coffee?","The order depends on the selected recipe. Leave the cup in place for the full cycle."],
    ["Can I make decaf in the evening?","Use the pre-ground option for one coffee. Add the grounds for each serving. A saved profile cannot switch the beans inside the hopper."],
    ["How tall can a latte glass be?","Gaggia specifies up to 6.1 inches. Check that your glass fits beneath both outlets and leaves room to lift it out full."],
    ["How soon should I judge a grinder change?","Gaggia suggests waiting two or three brews after moving one step while the grinder runs. The setting affects every profile."],
  ],
  close: [
    "What earns the extra $250?",
    "I’d keep the difference for beans if a jug fits beside the machine and my usual order is a pair of cappuccinos. The Milk handles those drinks, one at a time, without anyone picking up a steam pitcher.",
    "For a crowded counter or a household that orders flat whites every day, I’d look at the current Prestige. Those are differences you’ll notice long after the first week.",
  ],
  method: [
    "We compared the US RI9603 manual with the Cadorna Milk, Prestige and Style specifications. Coffee Kev supplied the family comparison. One owner described black coffees before trying the frother.",
    "Coffeedant did not measure foam or run a rinse cycle. The owner’s comments support the coffee routine only. We used the manufacturer’s tank capacity where it differed from the retailer title.",
  ],
  video: "Coffee Kev introduces the Cadorna family. For the exact tube and spout arrangement on the Milk, use the RI9603 manual linked below.",
};

export function applyGaggia08(review: Review): Review {
  if (review.slug === route('brera')) return refresh(review, 'brera', brera);
  if (review.slug === route('plus')) return refresh(review, 'plus', plus);
  if (review.slug === route('milk')) return refresh(review, 'milk', milk);
  return review;
}
