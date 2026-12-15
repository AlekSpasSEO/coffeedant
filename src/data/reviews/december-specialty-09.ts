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


function steelDuo(review: Review): Review {
  const { sources, cite, sections } = evidence(review, [
    ["Ascaso USA black Steel DUO PID V3","https://ascaso-usa.com/products/steel-duo-pid-programmable-espresso-machine-w-volumetric-conrtroller-dual-thermoblock-120v-black","US 120 V, 2,000 W, NEMA 5-20, two depths, warm-up and black model list price. Reviews can span linked products."],
    ["Ascaso Canada Steel DUO","https://ascaso-canada.ca/collections/ascaso-home/products/steel-duo-pid","Canadian 15 A and 20 A choices illustrate why the market matters."],
    ["Espresso Parts V3 DUO and PLUS guide","https://www.espressoparts.com/blogs/news/whats-new-in-the-ascaso-steel-duo-v2-5-and-duo-plus-v2-5","The article compares the current V3 pair despite the older revision in the URL. Display, gauge, steam controls and tip count."],
    ["Ascaso Steel range","https://ascaso.com/en/steel/","Global overview of thermoblocks, extraction timer and volumetric dosing."],
    ["Ascaso documentation library","https://ascaso-usa.com/pages/tech-dossier","Choose the instructions for your version before changing a setting."],
    ["Ascaso USA home parts diagrams","https://support.ascaso-usa.com/home-machine-part-diagrams","Use the DUO PLUS / Rev3 diagram to identify the correct assembly for service."],
    ["Ascaso USA warranty conditions","https://ascaso-usa.com/pages/warranty-terms-and-conditions","Check residential terms, proof of purchase and the route for a claim."],
    ["Ascaso USA Steel DUO PLUS in black","https://ascaso-usa.com/products/ascaso-steel-duo-plus-pid-automatic-espresso-machine-black","US price and walnut joystick on the PLUS."],
    ["Ascaso USA DUO PID support","https://support.ascaso-usa.com/ascaso-steel-duo-pid-faqs","Flowmeter, elapsed time and the weekly backflush recommendation for two to three coffees daily."],
    ["Benjamin Hohlmann at Kaffeemacher","https://kaffeemacher.ch/en/blogs/kaffeewissen/ascaso-steel-duo-pid","The earlier wheel model’s milk pace, purging and water diversion. The August 2026 note says newer testing was under way."],
    ["Lance Hedrick’s Steel Duo PID review","https://www.youtube.com/watch?v=ZKHVjOqGPIA","Long-term ownership of an earlier Duo. The controls have since moved."],
    ["Lelit Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Brew duration controls and separate boilers for coffee and steam."],
    ["Lelit USA Elizabeth","https://www.lelit.com/en-us/product/elizabeth-pesel01","US maker price displayed on December 15, 2026."],
  ]);
  return {
    ...review,
    title: "Ascaso Steel Duo PID V3 Review – Do Two Cappuccinos Call for the PLUS?",
    description: "The US Steel Duo PID V3 already lets you steam during a shot. Compare its walnut knob with the PLUS joystick, the 20 A circuit and the Lelit Elizabeth.",
    updated: '2026-12-15',
    author: { ...review.author, note: "I compared Ascaso’s specifications for the two V3 steam controls and checked the US power and counter requirements against the black model. Earlier steam tests concern different machines." },
    verdictLabel: "I’d keep the standard V3 and its walnut knob",
    verdict: "No. The standard Ascaso Steel Duo PID V3 can already steam milk while the second espresso pours. The upgrade to the PLUS buys a joystick, another steam tip and a different set of accessories. I’d keep the knob unless I knew I wanted that lever. Before ordering either, check the power supply. Ascaso specifies a 20 A circuit for the black US Duo reviewed here.",
    assessment: "Two independent heaters and a saved water dose let you concentrate on the pitcher during the second shot.",
    price: { ...review.price, checked: "December 15, 2026", typical: "Confirm the standard black V3, voltage and included steam tip." },
    bestFor: ["Two cappuccinos on a US counter with a verified 20 A circuit"],
    avoidIf: ["You need the PLUS joystick or lack the required circuit"],
    pros: ["Brew and steam together on the standard V3.", "Save a water volume for each direction of the brew switch.", "A high display leaves the timer in sight above the working area."],
    cons: ["The adapter leaves circuit capacity unchanged.", "A taller scale and mug can outgrow the 3.5-inch cup space.", "The flowmeter can’t weigh the drink in your cup."],
    facts: facts([
      ["Reviewed model","Black US Steel Duo PID V3, rotary steam knob"],
      ["Power","120 V, 2,000 W, NEMA 5-20 plug, 20 A circuit"],
      ["Heating","Separate thermoblocks for espresso and steam"],
      ["Counter space","11⅛ in wide, 14¾ in high, 16½ in deep with handle"],
      ["Coffee setup","58 mm portafilter, two saved water volumes"],
    ]),
    quickAnswers: [],
    evaluation: {
      ...review.evaluation,
      dimensions: review.evaluation.dimensions.map(d => {
        const refs: Record<ReviewDimensionId, number[]> = {
          espresso: [1,4,9,10], milk: [1,3,10], workflow: [1,3,9,11],
          build: [1,2,6,7], features: [1,3,4,9], value: [1,3,8,12,13],
        };
        return { ...d, sourceIds: refs[d.id].map(n => sources[n - 1].id) };
      }),
    },
    links: [
      { label: "Check the standard V3 at Ascaso USA", href: sources[0].href, primary: true },
      { label: "Compare the black PLUS at Ascaso USA", href: sources[7].href },
    ],
    article: {
      ...review.article,
      sections: sections({
        setup: ["US version", "Look at the display, the steam control and the plug", `
          <p>Start with a front photo. On the V3, Ascaso moved the display higher and changed the analog gauge. ${cite(3,"Espresso Parts")} also reports a quieter pump. Look to the side for the trim level. The standard Duo has a round walnut knob. The PLUS has a wooden joystick, which also appeared on earlier PLUS machines. A joystick alone can’t date a used Duo.</p>
          <p>The ${cite(1,"US black V3")} takes 120 V and 2,000 W. Its NEMA 5-20 plug comes with an adapter. The adapter changes which socket it fits. It leaves the 20 A circuit requirement in place. Ask an electrician to confirm the circuit if you’re unsure. ${cite(2,"Ascaso Canada")} lists distinct 15 A and 20 A machines, a useful distinction when shopping across the border.</p>
          <p>Measure depth twice. The case is only 12⅜ inches deep. Lock in the portafilter and you need 16½ inches. Check that the tank has room to slide out at the side. On a 15-inch cart the handle can stick out into the aisle even when the case looks comfortably tucked away.</p>`],
        milk: ["Two cappuccinos", "When does the second heater earn its keep?", `
          <p>Once the steam heater is ready, the knob lets you choose the moment milk starts moving. Pull the first espresso, then start the second shot and steam while it runs. If that feels like a juggling act, finish the second shot first. You can still go straight to the wand without waiting for the coffee heater to change jobs.</p>
          <p>On an earlier Duo with the wooden wheel, ${cite(10,"Benjamin Hohlmann’s team")} saw milk reach temperature in roughly 30–35 seconds. They found that purging the initial burst helped avoid large bubbles. Their article flags newer testing as still under way. I’d take the purge advice and time my own pitcher before counting on a 30-second finish with a V3.</p>
          <p>The PLUS comes with one-hole and three-hole tips. The standard V3 has a single-hole tip. If you already like a slower roll in a small pitcher, I’d try the round knob before paying for a second tip and a faster way to open the valve.</p>`],
        espresso: ["Brew switch", "What happens if the timer says 30 seconds twice?", `
          <p>You can still get two different amounts of coffee. The ${cite(9,"US support guide")} explains that the timer shows elapsed seconds. A flowmeter counts water to decide when to stop. On the earlier Duo that Kaffeemacher examined, some of that counted water could divert away from the coffee when pressure rose.</p>
          <p>Weigh the second double after changing the grind. A shot that finishes right on schedule can leave a noticeably smaller drink in the cup. Try this with your regular mug and scale too. Ascaso allows 3½ inches under the spouts.</p>
          <p>Ascaso’s ${cite(4,"global Steel page")} advertises a one-minute start. The US V3 specification gives 3½ minutes for brew warm-up. I’d use the longer local figure to plan breakfast, then warm the handle and cup before evaluating a new bag.</p>`],
        ownership: ["Care and resale", "Can you still get the right steam parts?", `
          <p>For a secondhand machine, ask for the serial label and a picture of the steam control. ${cite(6,"Ascaso USA’s diagram index")} has a separate PLUS / Rev3 entry. Send both photos when requesting a quote. On a new machine, keep the invoice and ask who handles ${cite(7,"home warranty work")}.</p>
          <p>Wipe and purge the wand after each pitcher. For two or three coffees a day, US support recommends a weekly backflush. Match the cleaning steps to the revision in the ${cite(5,"technical library")}.</p>`],
        comparisons: ["US prices", "Steel Duo V3, PLUS or Lelit Elizabeth?", `
          <p>Ascaso USA lists a premium for the ${cite(8,"black PLUS")}. Both already let you work on milk and espresso at once. I’d buy the PLUS if I preferred the lever in a side-by-side demo and wanted its competition shower screen and extra tip.</p>
          <p>${cite(13,"Lelit USA")} listed the <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/lelit-elizabeth/">Lelit Elizabeth</a> below both US models when we checked on December 15, 2026. The Elizabeth has two boilers and saves ${cite(12,"brew time")}. The Duo saves water volume and heats on demand. I’d take the Elizabeth if I set a timer for the same blend every morning. The Duo is more appealing if I decide on a cappuccino five minutes before heading out.</p>
          <p>If steam is something you use only on weekends, the <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/ascaso-steel-uno/">Steel Uno PID</a> gives you the same basket size with one heater. You’ll wait for that heater to switch jobs on milk days.</p>`],
      }),
      methodology: `<p>Coffeedant did not bench-test the V3. We compared Ascaso’s US sheets with the Espresso Parts revision guide and checked earlier tests by Kaffeemacher and ${cite(11,"Lance Hedrick")}. The US store combines reviews across related products. Richard Schafer liked going straight to steam, but his review doesn’t establish which version he owned. We have no controlled US V3 pitcher time. <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/testing/">How we review coffee gear</a>.</p>`,
      sources,
      finalTitle: "Where to buy the Steel Duo PID V3",
      finalVerdict: ["For a pair of cappuccinos, I’d put the standard V3 on the counter and put the savings toward a grinder. Confirm the high display, round steam knob and US plug on the machine the seller will actually ship."],
    },
  };
}

function seriesOne(review: Review): Review {
  const disclosure = "Coffeedant hasn’t pulled a shot on the Series 1. We checked Fellow’s US setup and firmware guidance against tests by Erin Bashford, Matthew Korfhage, Jamie Ueda and James Hoffmann and read owner accounts about service.";
  const { sources, cite, sections, evaluation } = evidence(review, [
      ["Fellow US Espresso Series 1","https://fellowproducts.com/products/espresso-series-1","Black machine alone and the dated price. Promotions can have a shorter window than a product page."],
      ["Fellow’s standard box","https://help.fellowproducts.com/hc/en-us/articles/36130702672667-What-s-included-with-Espresso-Series-1","Both 18 g baskets, 58 mm bottomless handle, splitter, tamper, pitcher and care supplies."],
      ["Fellow’s clearance drawings","https://help.fellowproducts.com/hc/en-us/articles/36130711169947-What-are-Espresso-Series-1-s-dimensions","Body, depth with portafilter, lid height and space above the reservoir."],
      ["Fellow’s temperature and pressure limits","https://help.fellowproducts.com/hc/en-us/articles/36349692275739-What-are-Espresso-Series-1-s-temperature-and-pressure-ranges","Published settings, pump rating and intended extraction pressure."],
      ["Fellow’s Series 1 maintenance schedule","https://help.fellowproducts.com/hc/en-us/articles/46896098420635-When-How-to-Maintain-Your-Series-1","Rinsing, wand cleaning, tray care and reminders."],
      ["Fellow on testing water","https://help.fellowproducts.com/hc/en-us/articles/46849956661147-Water-Hardness-Testing-Your-Water-Descaling","Hardness strip procedure and how the result affects reminders."],
      ["Series 1 material information","https://help.fellowproducts.com/hc/en-us/articles/47054727934491-Espresso-Series-1-Material-Information","Tank, water lines, dispersion block and steam tip."],
      ["Fellow US product warranty","https://help.fellowproducts.com/hc/en-us/articles/115001709811-Fellow-Product-Service-Warranty","Two-year Series 1 coverage and eligibility terms."],
      ["Matthew Korfhage at WIRED","https://www.wired.com/review/fellow-series-1-espresso-machine/","February 2026 test unit. Timed heating, shot profiles and variation in programmed volume."],
      ["Erin Bashford at Tom’s Guide","https://www.tomsguide.com/home/coffee-makers/fellow-espresso-series-1-review","Guided flat white with occasional 35 g finishes, a 4 oz milk prompt and a 140°F steam stop."],
      ["Jamie Ueda at Good Housekeeping","https://www.goodhousekeeping.com/what-to-buy/a70872164/fellow-espresso-machine/","Guided drink, startup, whole milk and oat milk, plus the learning curve in custom menus."],
      ["Series 1 owners in r/espresso","https://www.reddit.com/r/espresso/comments/1w3j25l/fellow_espresso_series_1_owners_anyone_else/","msantiram, SuspiciousRice24 and Fellow’s coffee team in one discussion. Individual units and histories differ."],
      ["James Hoffmann’s Series 1 test","https://www.youtube.com/watch?v=mAYbmcqPphc","August 13, 2026. See 10:05 for measured pressure and 17:39–18:37 for the pressure decline."],
      ["Series 1 firmware release log","https://help.fellowproducts.com/hc/en-us/articles/41646457316123-What-is-the-latest-firmware-version-for-Series-1-what-did-it-update-and-what-s-next","October 8 release notes for 2.5.15. Two calibration choices, manual steam purge and guidance after a manual stop."],
      ["Fellow on scales and Bluetooth","https://help.fellowproducts.com/hc/en-us/articles/36267132994331-Does-Espresso-Series-1-have-an-integrated-scale-and-if-not-can-you-pair-a-bluetooth-scale-with-it","No integrated scale or paired scale control. Usable tray depth is just under six inches."],
      ["Fellow’s volumetric dosing guide","https://help.fellowproducts.com/hc/en-us/articles/46995762999707-Volumetric-Dosing-on-Series-1","Calibration order, shot duration, repeat errors and the firmware note."],
      ["Fellow Series 1 and grinder kit","https://fellowproducts.com/products/the-series-1-grinder-kit","The Opus 2 is a separate conical burr grinder. Check bundle pricing against the machine alone."],
      ["Breville US Barista Touch BES880","https://www.breville.com/en-us/product/bes880","Integrated grinder, 54 mm handle, ThermoJet, adjustable automatic texture and US price."],
      ["Lelit Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Brew duration controls and separate boilers for coffee and steam."],
      ["Lelit USA Elizabeth","https://www.lelit.com/en-us/product/elizabeth-pesel01","US maker price displayed on December 15, 2026."],
    ]);
  const models: ComparisonInput[] = [
      {"name":"Fellow Series 1","priceClass":"$1,499.95 alone","quickDecision":"Guide a first drink, then design your own shot.","dimensions":"12.4 in wide","heating":"Boiler, thermoblock and heated group","coffeeSetup":"58 mm, grinder separate","milkWorkflow":"Temperature stop","bestFor":"Shared skill levels"},
      {"name":"Barista Touch BES880","href":"/espresso-machine/breville-barista-touch-bes880bss/","priceClass":"$799.95","quickDecision":"Get the grinder and automatic texture in one case.","dimensions":"12.68 in wide","heating":"ThermoJet","coffeeSetup":"54 mm, built-in grinder","milkWorkflow":"Eight texture settings","bestFor":"A simpler shopping list"},
      {"name":"Lelit Elizabeth","href":"/espresso-machine/lelit-elizabeth/","priceClass":"$1,799.95","quickDecision":"Save shot time and work the wand yourself.","dimensions":"32 cm wide","heating":"Two boilers","coffeeSetup":"58 mm class, separate grinder","milkWorkflow":"Dedicated steam boiler","bestFor":"Back-to-back cappuccinos"},
    ];
  return {
    ...review,
    updated: "2026-12-15",
    title: "Fellow Espresso Series 1 Review – How Close Does It Get to 36 Grams?",
    description: "A guided flat white came within a gram in one test. See when to calibrate, how the wand stops and whether the US Series 1 and Opus 2 kit is worth buying.",
    verdictLabel: "A good teacher for your first flat white",
    verdict: "Erin Bashford aimed for 36 g of espresso in a guided flat white and got 35 g once or twice. I’d happily pour milk over that shot. I’d buy the Fellow Espresso Series 1 if someone in the kitchen wants help from the first scoop through the final pour and someone else wants to design a pressure curve. For an exact stop by weight, keep a scale under the cup and a finger on the button.",
    assessment: "The screen helps choose a dose, the wand watches milk temperature and you can take over the shot whenever you like.",
    bestFor: ["One kitchen shared by a first-time espresso maker and a curious tinkerer","Milk drinkers who switch between dairy and oat","Someone who already owns a good grinder and can buy the machine alone"],
    avoidIf: ["You want to set a finished weight and walk away","You prefer a grinder built into the machine","You have low cabinets and nowhere to slide the machine for tank removal"],
    pros: ["Guided drinks give both coffee and milk quantities.","You can stop the shot yourself and still get feedback on recent software.","The included single-wall basket leaves room to experiment."],
    cons: ["Volume can miss the target when the flow changes.","There’s a substantial difference between opening and removing the tank.","The more advanced settings take some hunting."],
    author: { ...review.author, note: "I compared what three reviewers actually got in their cups, then checked the calibration instructions against Fellow’s software notes. The US Amazon link includes an Opus 2 grinder." },
    price: { ...review.price, msrp: "Check price", numeric: "", checked: "December 15, 2026", label: "Black US Espresso Series 1", typical: "The Amazon offer includes an Opus 2. Compare the kit against Fellow’s machine-only price." },
    links: [
      {"label":"Check the machine alone at Fellow","href":"https://fellowproducts.com/products/espresso-series-1","note":"US black, 120 V. Select Espresso Series 1.","primary":true},
      {"label":"Compare Fellow’s Opus 2 kit","href":"https://fellowproducts.com/products/the-series-1-grinder-kit","note":"Includes a separate grinder. Check both finishes and current total.","primary":false},
    ],
    facts: facts([
      ["Reviewed machine","Black US Espresso Series 1, 120 V"],
      ["Amazon package","Machine plus separate Opus 2 grinder"],
      ["Coffee","58 mm bottomless handle, two 18 g baskets and a splitter"],
      ["Milk","Assisted steam wand and a 10 oz pitcher"],
      ["Shot control","Adjustable pressure profiles, volume stop or stop by hand"],
      ["Working depth","About 21.5 in with the portafilter fitted"],
      ["Tank clearance","24 in above the counter for complete removal"],
    ]),
    quickAnswers: questions([
      ["Is there a built-in scale?","No. The volume stop estimates the drink from water delivered. A separate scale lets you check it."],
      ["Can I pair my Bluetooth scale?","Fellow currently offers no scale connection. Read the weight yourself and stop early if needed."],
      ["Do I still have to tamp?","Yes. Fellow supplies the metal tamper. You fill, distribute and press the coffee."],
      ["Does the Amazon link include a grinder?","Yes. The linked US kit includes a freestanding Opus 2. The Series 1 itself has no grinder."],
      ["Does the wand stop on its own?","Yes, it can stop at your chosen milk temperature. You position the pitcher and manage how much air goes in."],
      ["How soon can I brew?","WIRED clocked heat-up within two minutes. Good Housekeeping reported about two and a half. Allow time to prepare the coffee."],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["A guided double landed close to 36 g in one reviewer’s kitchen.", "Keep your scale for coffees that run faster or slower.", [4,9,10,13,16],
        ["Cup weight","Bashford saw 35 g on a couple of attempts.","Taste before making adjustments."],
        ["Pressure","Hoffmann measured about 10 bar on a 9 bar profile.","Use the profile as a starting point."]],
      milk: ["A temperature stop helps a new user end steaming consistently.", "How much air you introduce still shapes the foam.", [2,5,10,11],
        ["Flat white","The guided drink asked Bashford for 4 oz of milk.","The supplied pitcher has room to roll that portion."],
        ["Milk choice","Ueda liked the texture with both whole and oat milk.","Try your preferred carton before changing temperature."]],
      workflow: ["The dial walks you through a recipe and lets you leave the guide.", "A familiar drink takes fewer decisions in plain espresso mode.", [9,10,11,14],
        ["First use","Good Housekeeping found the guided steps easy to follow.","Use a named drink to learn proportions."],
        ["Experienced use","Bashford often went straight to espresso.","Skip the extra instructions once you know your recipe."]],
      build: ["The low case hides a surprisingly tall tank-removal path.", "Check your shelf and your reach before ordering.", [3,7,8,12],
        ["Working space","Fitting the handle adds about 4.3 inches of depth.","Leave space in front of the group."],
        ["Water path","Fellow uses reinforced silicone lines and a plastic tank.","Check the materials sheet for the parts that matter to you."]],
      features: ["Volumetric calibration and manual stopping serve different routines.", "Check the installed menus before planning around either guide.", [14,15,16],
        ["Calibration","The espresso adjustment uses a real shot.","Keep the coffee and dose stable."],
        ["Pressure profiles","The menu can change pressure over a shot.","Verify results by taste before adding more stages."]],
      value: ["The grinder in the linked kit matters most to a first-time buyer.", "Compare a complete kit with the machine alone at checkout.", [1,2,17,18,20],
        ["Already own a grinder","The standard package has both baskets, a tamper and a pitcher.","Check the separate machine price."],
        ["Starting fresh","The Barista Touch puts the grinder in the same case.","Choose which parts you may want to upgrade separately."]],
    }),
    article: {
      ...review.article,
      methodology: "<p>" + disclosure + "</p><p>" + "The reviewers used different coffees and software. The published test of the flat white gives a useful example, but there is no controlled series of final weights across machines or firmware versions." + "</p>",
      sections: sections({
        orientation: ["A guided drink", "What did the machine do for that flat white?", `
          <p>${cite(10, "Erin Bashford at Tom’s Guide")} selected a flat white on the screen. The Series 1 suggested the coffee dose and stopped the extraction close to the intended 36 g. Next it asked for 4 oz of milk and stopped steaming at 140°F. She still had to grind, tamp, position the jug and pour.</p>
          <p>Those two stops work differently. The wand responds to milk temperature. The coffee program counts water dispensed and estimates how much espresso will reach the cup. Fellow says there’s ${cite(15, "no scale under the tray")} and no way to connect a Bluetooth scale. That explains how the recipe can finish on its own and miss by a gram.</p>`],
        setup: ["What you need", "Buy the grinder once", `
          <p>The Amazon US offer linked here pairs the black Espresso Series 1 with a separate <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/grinder/fellow-opus-2/">Fellow Opus 2</a>. Leave a second spot on the counter. If you already like the espresso you grind at home, check the ${cite(1, "machine alone")} before paying for another grinder.</p>
          <p>The ${cite(2, "standard machine box")} includes two 18 g baskets, a bottomless handle, a metal tamper, a 10 oz pitcher and a water test strip. I’d add a compact scale that fits the tray, which Fellow says is just under six inches deep.</p>
          <p>Use the strip on the water you’ll actually pour into the tank. ${cite(6, "Fellow’s instructions")} call for a one-second dip and a minute lying flat. Match the squares on the dial. That reading helps determine when the descale reminder appears.</p>`],
        espresso: ["Weighing the drink", "Is 35 g close enough?", `
          <p>For Bashford’s flat white, I’d leave it alone. ${cite(9, "Matthew Korfhage at WIRED")} also saw stops about a milliliter either side of target as flow changed. He reported volume and Bashford reported weight. They were looking at different drinks, and crema can change the volume without much change in weight.</p>
          <p>For a straight espresso, taste a couple of drinks at that setting. If the 35 g shot suits you, I’d keep the recipe as it stands. If the scale keeps reading around 31 g when you want 36 g, ${cite(16, "Fellow’s calibration guide")} gives you a reason to investigate. A recurring miss of about five grams is its example of when to try Precise Calibration.</p>
          <p>With the correct weight in the cup but a very fast or slow pour, work on grind size first. For complete control, turn Brew Stop off and watch the scale yourself.</p>`],
        milk: ["Texture and temperature", "What do you still do with the pitcher?", `
          <p>You decide how much air to draw in. Listen as the tip sits near the milk surface, then bring it a little deeper to keep the milk rolling. The temperature stop leaves you free to watch the texture.</p>
          <p>${cite(11, "Jamie Ueda at Good Housekeeping")} liked the silky results with whole and oat milk. In Bashford’s guided drink the screen asked which milk she was using. Try your usual milk with the suggested quantity first. A small splash for a cortado changes where the tip sits.</p>
          <p>Let the wand complete its purge and wipe it down after each drink. ${cite(5, "Fellow’s care guide")} also covers the group, tray and shower screen.</p>`],
        workflow: ["Calibration", "Which calibration changes the coffee?", `
          <p>Start with <strong>System Calibration</strong> in Settings, under Setup. That first run uses a cup and scale under the hot-water spout. Fellow says it initially affects both hot water and espresso. Repeating it later adjusts hot water alone.</p>
          <p><strong>Precise Calibration</strong> uses a real espresso. Set the cup on a zeroed scale under the group and use your regular coffee. The routine wants a shot lasting 25–45 seconds. A fast Turbo profile can send you back to choose another recipe.</p>
          <p>Fellow’s ${cite(14, "release notes")} introduce both options with version 2.5.15. The separate dosing guide asks for a later version. Check what’s actually available in Setup. If an option is missing after an update, ask Fellow before changing offsets.</p>`],
        build: ["Cabinet clearance", "The lid opens. Can the tank come out?", `
          <p>A shelf 18 inches above the counter will clear the open lid at about 14½ inches. It still falls six inches short of the ${cite(3, "24 inches Fellow recommends")} to lift the tank clear. Plan to fill in place or pull the machine forward.</p>
          <p>The case measures 12.4 inches across and 17.24 inches front to back. With the handle locked in, allow about 21½ inches of depth. Mark that front edge before choosing which side gets the Opus 2.</p>`],
        features: ["Pressure profiles", "How closely does the shot follow the graph?", `
          <p>${cite(4, "Fellow")} specifies a 50–94°C temperature range and a 15 bar pump set up for extraction up to 9 bar. On his review unit, ${cite(13, "James Hoffmann")} measured about 10 bar at the coffee on a nine-bar profile. He also saw pressure fall abruptly where he expected a gentler slope.</p>
          <p>I’d start with the roast profiles Korfhage tried. The medium setting adds a wetting stage. The light setting reduces pressure toward the finish. Taste one change before building a series of smaller steps. Ueda found the custom menus took longer to learn than the drink guide.</p>
          <p>The Series 1 heated within two minutes in Korfhage’s trial and around two and a half in Ueda’s. Those are reasonable windows for grinding and tamping. Neither tells you how closely a complex profile will track its target.</p>`],
        value: ["US pricing", "What if guided milk is all you want?", `
          <p>Fellow showed $1,499.95 for the black machine on December 15, 2026. Check the ${cite(17, "grinder kit")} separately. The machine page’s free-grinder banner gave December 12–14 dates, so I’d use the current cart for the pair.</p>
          <p>${cite(18, "Breville")} showed $799.95 for the <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/breville-barista-touch-bes880bss/">Barista Touch</a> that day, with the grinder built in and eight texture settings. That’s $700 less before adding a grinder to the Fellow. I’d choose Breville for a short list of saved lattes. I’d choose Fellow to keep an existing grinder and try different pressure curves.</p>`],
        comparisons: ["Alternatives", "Who gets to control the shot and the milk?", comparisonTablesHtml("Fellow Espresso Series 1", models, "US maker prices checked December 15, 2026. The Fellow price is for the machine alone. Add a grinder to the Fellow and Lelit totals if needed.")],
        ownership: ["Support", "What should a used seller demonstrate?", `
          <aside class="review-community-evidence" aria-labelledby="fellow-series-1-owner-title"><h3 id="fellow-series-1-owner-title">Two Series 1 owners on daily use</h3><ul><li><strong>msantiram</strong> reported repeated steam-mode problems and a boiler-fill error despite updates and resets. A member of Fellow’s coffee team offered help in the thread.</li><li><strong>SuspiciousRice24</strong> said their machine had given them almost no trouble since launch.</li></ul></aside>
          <p>Those ${cite(12, "individual experiences")} make a demonstration more useful than a photo of the welcome screen. Ask to see a full milk drink, the automatic purge and a return to the menu. Check the software version and ask whether the seller has ever needed a repair.</p>
          <p>Fellow lists a ${cite(8, "two-year standard warranty")} for the machine. Check eligibility and proof of purchase before counting on coverage for a resale. The ${cite(7, "materials list")} is useful if you’re replacing a damaged reservoir or steam tip.</p>`],
        recommendations: ["More reviews", "Which part of the drink would you like to take over?", recommendationCardsHtml([
          card("breville-barista-touch-bes880bss", "Breville Barista Touch", "Built-in grinder", "Choose a milk texture alongside a saved drink."),
          card("lelit-elizabeth", "Lelit Elizabeth", "Two boilers", "Steam by hand while a timed shot finishes."),
          card("rancilio-silvia-pro-x", "Rancilio Silvia Pro X", "Manual finish", "Watch the scale and stop the shot with a switch."),
          card("turin-legato-v2", "Turin Legato V2", "Adjustable soak", "Set wetting and rest time with a simpler control panel."),
        ])],
        faq: ["Details", "Baskets, software and cleaning on the Series 1", faqHtml(questions([
      ["Is the second basket for single shots?","Both baskets take 18 g. The double-wall basket adds resistance, which can help with pre-ground coffee. The single-wall basket makes changes to your grind easier to judge."],
      ["Can I split the espresso between cups?","Fellow includes a 58 mm shot splitter for the bottomless portafilter. Check clearance again if you plan to put both cups on one scale."],
      ["Where do I find the software version?","Open Settings, then About, then Version. Record it before contacting support about missing calibration options."],
      ["Can I purge the wand on demand?","Fellow’s 2.5.15 notes describe a long press of the steam button for a quick purge. Automatic purging after use stays active."],
      ["Does water touch plastic?","Yes. Fellow lists a BPA-free tank, reinforced silicone lines and PPS for the water dispersion block and steam tip."],
      ["How do I find the steam tip tool?","Lift the silicone top pad. Fellow stores the cleaning tool underneath. Follow the care guide for a blocked tip."],
    ]))],
      }),
      sources,
      finalTitle: "Keep the lesson, then skip it",
      finalVerdict: ["Bashford’s most useful observation may be how little she needed the guide once she knew the machine. She could go straight to espresso and steam by hand. Someone making their first flat white the next morning could still follow the dial.","That’s the combination I’d pay for. If everyone at home already knows their dose and stops on a scale, I’d spend less on the screen."],
    },
    video: { ...review.video, note: "James Hoffmann measured pressure on his review unit in August 2026. The later calibration notes cover volume and provide no new measurement of the pressure curve." },
  };
}

function unica(review: Review): Review {
  const disclosure = "Coffeedant hasn’t operated the Unica. We compared Bezzera’s specifications, instructions and parts list with Whole Latte Love’s retailer demonstration, the 1st-line support index and Unica owners’ accounts.";
  const { sources, cite, sections, evaluation } = evidence(review, [
      ["Bezzera Unica model page","https://www.bezzera.it/en/machines/unica","Manual group, PID ranges, 0.5 L boiler, US electrical range, tank and case."],
      ["Bezzera PID display brochure","https://www.bezzera.it/uploads/prod_images/Unica/Unica%20PID-Display.pdf","Coffee and steam ranges, lever operation, gauge and reservoir."],
      ["Whole Latte Love’s US Unica","https://www.wholelattelove.com/products/bezzera-unica-pid-espresso-machine","Retailer’s E61, joystick and refill notes, plus the December 15 list price. This page showed sold out."],
      ["1st-line Bezzera technical index","https://www.1st-line.com/technical-support/bezzera-technical-support/","US support uses the Unica MN PID label. Match the production plate for service."],
      ["Whole Latte Love’s Unica demonstration","https://www.youtube.com/watch?v=cvwFHWPRMH4","2020 retail video. Watch the lever and controller. The seller’s text and video represent the same shop."],
      ["Bezzera Unica parts catalogue","https://www.bezzera.it/uploads/Catalogo-ricambi-macchine/unica-9942055.04-rev.00-ed.01_26.pdf","January 2026 edition, reference 9942055.04. Identify the assembly before asking for an estimate."],
      ["Bezzera company background","https://www.bezzera.it/en/bezzera","Manufacturer and service context. The company’s history gives no measure of one machine’s lifespan."],
      ["Unica owners on the PID display","https://www.reddit.com/r/espresso/comments/1euhriu/bezzera_unica_pid/","bullking8 and disherbr encountered different prompts from the ones they expected. Check the exact controller."],
      ["Bezzera Unica instructions, English pages 25–28","https://www.kaffee24.de/media/a5/5b/59/1677586430/W883127%20Bedienungsanleitung%20Bezzera%20Unica.pdf?ts=1677586430#page=26","Startup, PID programming, manual shot stop, hot water and the refill required after steaming."],
      ["DieCrema’s Unica PID MN","https://www.diecrema.de/en/products/bezzera-unica-pid-mn","European naming and E61 group identification. Leave electrical details to the US plate."],
      ["Whole Latte Love’s original Profitec GO","https://www.wholelattelove.com/products/profitec-go-espresso-machine","US listing for a 400 mL single boiler with a PID timer and ring group."],
      ["Lelit Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Brew duration controls and separate boilers for coffee and steam."],
      ["Lelit USA Elizabeth","https://www.lelit.com/en-us/product/elizabeth-pesel01","US maker price displayed on December 15, 2026."],
      ["Turin Legato V2 US owner’s manual","https://cdn.shopify.com/s/files/1/0564/3288/5835/files/Turin-Legato-V2-User-Manual.pdf?v=1796336324","Espresso Outlet’s G3007Z, 120 V. Pages 3–6 cover shot modes, steam and settings. Pages 7–11 cover care and diagnostics."],
      ["Turin Grinders US Legato V2 PID","https://www.turingrinders.com/products/turin%E2%84%A2-legato%E2%84%A2-v2-espresso-machine","Stainless SKU TCRM3007LSS-100, 120 V supply, adjustable flow, tank, current box list and heat-up estimate."],
    ]);
  const models: ComparisonInput[] = [
      {"name":"Bezzera Unica PID","priceClass":"$1,389 listed","quickDecision":"Work the E61 lever and steam occasionally.","dimensions":"25 cm wide","heating":"0.5 L single boiler","coffeeSetup":"PID and manual stop","milkWorkflow":"Change modes and refill","bestFor":"Straight espresso"},
      {"name":"Profitec GO","href":"/espresso-machine/profitec-go/","priceClass":"$1,099","quickDecision":"Trade the lever for a timer and push button.","dimensions":"8.25 in wide","heating":"0.4 L single boiler","coffeeSetup":"Ring group and shot timer","milkWorkflow":"Change boiler mode","bestFor":"A narrower gap"},
      {"name":"Turin Legato V2","href":"/espresso-machine/turin-legato-v2/","priceClass":"$479","quickDecision":"Keep a manual wand and add separate steam heating.","dimensions":"8.75 in wide","heating":"0.55 L boiler plus thermoblock","coffeeSetup":"Timed or manual shot","milkWorkflow":"Dedicated thermoblock","bestFor":"One coffee and one latte"},
      {"name":"Lelit Elizabeth","href":"/espresso-machine/lelit-elizabeth/","priceClass":"$1,799.95","quickDecision":"Use the milk boiler whenever the next order arrives.","dimensions":"32 cm wide","heating":"Dual boiler","coffeeSetup":"Programmable brew time","milkWorkflow":"Separate steam boiler","bestFor":"Staggered milk drinks"},
    ];
  return {
    ...review,
    updated: "2026-12-15",
    title: "Bezzera Unica PID Review – The Boiler Needs Refilling After You Steam",
    description: "The Unica PID MN gives you an E61 lever and a 0.5 L boiler. See why a pair of espressos is easy and the next shot after steaming takes extra work.",
    verdictLabel: "I’d choose the Unica for the lever, then count the milk orders",
    verdict: "An espresso followed by another espresso makes a good case for the Bezzera Unica PID. A cappuccino followed by an espresso makes a good case for changing the order. Bezzera’s manual asks you to switch the half-liter boiler back to coffee mode and refill it after steaming. I’d buy the Unica for straight shots and the occasional weekend pitcher. For two people making lattes ten minutes apart, I’d choose separate heaters.",
    assessment: "The Unica gives you an E61 lever in 25 cm of counter width. The job that takes practice is getting the boiler back to coffee after using the wand.",
    bestFor: ["An espresso drinker who enjoys using an E61 lever","A narrow but deep counter","A household that can brew all its espresso before steaming"],
    avoidIf: ["Your second milk drink usually arrives as a separate order","You want an automatic stop at a saved dose","You’d rather skip the refill after the last pitcher"],
    pros: ["A slim case houses a full-size lever group.","The controller stores separate brew and steam temperatures.","A 3 L tank leaves room for rinsing and boiler fills."],
    cons: ["The pump refill is an extra job after milk.","The hot-water outlet and steam wand are the same part.","A hot boiler display can get ahead of the brass group."],
    author: { ...review.author, note: "I checked the English operating instructions against Whole Latte Love’s demonstration and US listing. Their advice on when to refill differs, so I’ve used Bezzera’s instructions for the routine below." },
    price: { ...review.price, msrp: "Check price", numeric: "", checked: "December 15, 2026", label: "Bezzera Unica PID MN, US version", typical: "Confirm the 110–120 V plate, current seller and service coverage." },
    links: [
      {"label":"Confirm the Unica at Bezzera","href":"https://www.bezzera.it/en/machines/unica","note":"Choose the US electrical range for a US order.","primary":true},
      {"label":"Check the US retailer listing","href":"https://www.wholelattelove.com/products/bezzera-unica-pid-espresso-machine","note":"Whole Latte Love showed sold out when checked. Confirm current stock.","primary":false},
    ],
    facts: facts([
      ["Identity","Bezzera Unica PID, also listed as Unica MN PID"],
      ["US electrical range","110–120 V, 1,200–1,300 W"],
      ["Coffee","Manual E61 lever group and vibration pump"],
      ["Boiler and tank","One 0.5 L boiler fed by a 3 L reservoir"],
      ["PID programs","Coffee 80–100°C and steam 105–120°C"],
      ["Hot water","Shared steam and water wand"],
      ["Cabinet","250 mm wide × 425 mm deep × 375 mm high"],
      ["Weight","18.5 kg"],
    ]),
    quickAnswers: questions([
      ["What does Unica MN PID refer to?","That’s the manual lever Unica in the 1st-line support index. Check the Unica name on the plate and the voltage on imported machines."],
      ["Does my arm make the pressure?","Raising the lever starts a vibration pump. Lower the lever when you want to end the shot."],
      ["Can it brew and steam together?","No. The two PID programs share a single boiler."],
      ["Do I pour water into the boiler after steaming?","No. The reservoir feeds it. The manual calls for a pump refill using the shared wand after switching back to coffee."],
      ["Can I see brew pressure?","The front gauge shows coffee pressure. Use the digital controller for temperature."],
      ["Does the Unica remember a double?","It remembers temperature settings. You stop the extraction, so leave room for a cup and scale."],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["One boiler can stay in coffee mode through a run of straight shots.", "Let the metal group heat before judging a change in the PID.", [1,2,3,9],
        ["Temperature","The coffee range is 80–100°C at the boiler.","Treat the number as a repeatable setting."],
        ["Dose","The lever stays up until you lower it.","Watch the cup or scale."]],
      milk: ["The Unica changes boiler temperature for the wand.", "Finish espresso orders before moving to milk.", [1,3,5,9],
        ["Preparing steam","The manual describes a short discharge to make steam space.","Keep a spare heatproof jug beside the milk."],
        ["After the pour","The instructions call for a pumped refill.","Include that step even after the final drink."]],
      workflow: ["The order of drinks matters more than the number of cups.", "One milk order at the end involves one return to coffee mode.", [3,5,9],
        ["Two espressos","Leave the same PID program active.","Prepare another basket."],
        ["A late espresso","The boiler must come back down from the steam setting.","Check the temperature before brewing again."]],
      build: ["The slim body still needs depth for the group and handle.", "Check your counter with the handle in the working position.", [1,3,6,10],
        ["Chassis","Bezzera specifies AISI 304 stainless steel.","Allow for 18.5 kg before lifting."],
        ["Service","The parts catalogue identifies individual assemblies.","Get a local price for parts and labor."]],
      features: ["Two temperature memories and a coffee gauge keep the controls simple.", "Check the display sequence for your production version.", [2,4,8,9],
        ["PID","Coffee and steam values have different ranges.","Confirm which program you are editing."],
        ["Wand","The same outlet delivers hot water.","Plan Americanos before milk."]],
      value: ["Whole Latte Love priced the lever above its original Profitec GO.", "Compare what each machine asks of you after steaming.", [3,11,12,13,14,15],
        ["Same heating layout","The original GO also has to switch boiler modes.","Buy the Unica if you prefer the E61."],
        ["Different heating layout","The Elizabeth has a separate steam boiler.","Pay more to make staggered orders easier."]],
    }),
    article: {
      ...review.article,
      methodology: "<p>" + disclosure + "</p><p>" + "The dealer video illustrates the controls. We have no independent stopwatch test of US steam recovery or measurements at the coffee. The order-of-drinks advice follows the manual’s refill sequence." + "</p>",
      sections: sections({
        orientation: ["Drink order", "One espresso and one cappuccino. Which comes first?", `
          <p>Pull both espressos before you touch the steam control. Serve the straight one, then work on the milk for the second. That way, the coffee drinker never waits for the machine to cool down.</p>
          <p>The ${cite(1, "Bezzera Unica")} has a 3 L tank and a half-liter boiler. They do different jobs. The tank can look nearly full while the boiler needs water after steaming. That’s where the pump switch beside the group earns its place.</p>
          <p>The part I’d ask to see in a dealer test is the return to espresso. A beautifully textured pitcher tells you very little about how soon the next person can use the lever.</p>`],
        setup: ["US model", "Unica, Unica PID and Unica MN PID", `
          <p>Bezzera calls this machine the Unica. The ${cite(4, "1st-line support index")} lists Unica MN PID and ${cite(10, "DieCrema")} reverses those last two terms. Look for the exposed E61 group, a manual brew lever, the small digital controller and a separate coffee pressure gauge. For the US, confirm the 110–120 V rating on the actual machine.</p>
          <p>At first setup, leave space to reach the tank lid. Make sure the intake tube reaches the bottom as shown in ${cite(9, "section 5.1 of the instructions")}. The first boiler fill uses the wand and pump switch. Follow the sequence in the booklet before allowing the machine to heat.</p>
          <p>Keep an empty heatproof pitcher nearby. You’ll use it when filling the boiler, drawing hot water and getting ready to steam.</p>`],
        espresso: ["Manual brewing", "What do you get from that big chrome lever?", `
          <p>You decide exactly when to end the pour. Lift the lever and a vibration pump drives the shot. Lower it when the espresso reaches your target. You can try a shorter drink from the same bag without reprogramming a button.</p>
          <p>The ${cite(2, "PID’s coffee program")} spans 80–100°C. A thermosyphon circulates hot water through the heavy group. That brass has to heat up too. Bezzera’s instructions mention about five minutes to reach temperature in the context of running roughly 500 mL of water through the group after the boiler heats.</p>
          <p>I wouldn’t plan on five minutes from the power switch to a hot espresso. Ask for a cold-start demonstration with the handle fitted and see when the first shot tastes as good as the next one. We found no timed US test that settles that interval.</p>`],
        milk: ["Steam mode", "The refill comes after the pitcher", `
          <p>On the controller in Bezzera’s instructions, holding plus until <strong>c → s</strong> appears tells the one boiler to heat for steam. Its steam program runs from 105 to 120°C. Follow section 5.5 for the initial discharge into a suitable container and wait for the heating indicator before texturing milk.</p>
          <p>Afterward, wipe and purge the wand as directed. Switch back with <strong>s → c</strong>. The manual then calls for running the pump with the water tap open into a container until the wand produces a continuous stream of water. Stop the pump, close the tap and check the coffee temperature before another shot.</p>
          <p>You may have seen different advice. ${cite(3, "Whole Latte Love")} mentions a manual refill after steaming more than 20 oz of milk. Bezzera’s ${cite(9, "English instructions on page 28")} call for it after each steam delivery. I’d follow the booklet for the exact machine and ask the dealer to show the complete sequence before purchase.</p>`],
        workflow: ["A practical test", "Try asking for an espresso after the latte", `
          <p>Start with the ${cite(5, "Whole Latte Love demonstration")} to see where your hands go. The store sells the Unica, and the video dates to 2020. I’d take a slightly different order to a showroom today.</p>
          <p>Ask the seller to make your usual latte. Start timing when the milk is ready and stop when the machine is ready for the next espresso. Include the refill, the return to coffee temperature and any water the seller runs through the group. That’s the wait you’ll notice if one person comes down for breakfast late.</p>
          <p>If both orders arrive together, you can usually work around the wait. If they arrive separately most mornings, a second heater buys you more than a quicker steam tip.</p>`],
        build: ["Counter and service", "The Unica is narrow. How deep is the shelf?", `
          <p>The stainless case is 250 mm wide and 425 mm deep, about 9.8 by 16.7 inches. A shelf 16 inches deep is already short of the published depth. Leave room for the lever to move freely, the handle to swing into place and the pitcher to reach the wand.</p>
          <p>The machine weighs 18.5 kg. Pick a spot where you can get water into the tank without sliding it forward every day. For a secondhand Unica, match the serial label and group to ${cite(6, "Bezzera’s January 2026 drawings")} before ordering seals or asking for a labor quote.</p>`],
        features: ["Controller", "Where did the brew temperature menu go?", `
          <p>On the illustrated controller, <strong>CoF</strong> is the coffee setting and <strong>StE</strong> is the steam setting. The manual gives you a three-second window to choose the value after bringing up the label. Leave the buttons alone and the display returns to normal.</p>
          <p>Changing the saved steam temperature and asking the machine to start heating for steam are separate operations. Ask a used seller to demonstrate both. If the screen shows different abbreviations, get the matching instructions before assuming a fault.</p>`],
        value: ["Price check", "Would you pay $290 for the E61?", `
          <p>On December 15, 2026, Whole Latte Love showed the Unica at $1,389 and marked it sold out. The same shop listed the ${cite(11, "original Profitec GO")} at $1,099. Both machines ask you to switch one boiler between jobs. For me, the Unica’s strongest argument at that gap is using the exposed lever group every morning.</p>
          <p>For a milk drinker, I’d look in both directions. ${cite(15, "Turin Grinders")} showed $479 for the stainless <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/turin-legato-v2/">Legato V2</a>. Its ${cite(14, "separate steam heater")} avoids the Unica’s boiler change. At $1,799.95 from ${cite(13, "Lelit USA")}, the <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/lelit-elizabeth/">Elizabeth</a> gives you ${cite(12, "two boilers and programmable shot time")}.</p>`],
        comparisons: ["Other machines", "How much does each milk order change breakfast?", comparisonTablesHtml("Bezzera Unica PID", models, "US prices checked December 15, 2026. Whole Latte Love listed the Unica as sold out and priced the original GO. Turin Grinders and Lelit USA supplied the other prices. Check current stock and service.")],
        ownership: ["Buying used", "Ask for a close-up of the controller", `
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">What two Unica owners saw on the display</h3><ul><li><strong>bullking8</strong> moved from a superautomatic and struggled to find the temperature setting with the minus button.</li><li><strong>disherbr</strong> could switch between coffee and steam but didn’t see the expected transition messages.</li></ul></aside>
          <p>The ${cite(8, "owner discussion")} leaves the controller revision unresolved. A short video of that particular machine changing modes is worth asking for. Record the model and serial number when you contact service.</p>
          <p>After use, rinse the baskets and clear spent grounds around the group seal. Follow section 6 for cleaning the group and shared wand. Ask when the seller last serviced the steam tap and how they managed water hardness.</p>`],
        recommendations: ["Further reading", "What would you keep from the Unica?", recommendationCardsHtml([
          card("profitec-go", "Profitec GO", "Compact alternative", "See how a ring group and a shot timer change the routine."),
          card("lelit-elizabeth", "Lelit Elizabeth", "Staggered drinks", "Keep the espresso boiler at its own temperature through a milk order."),
          card("turin-legato-v2", "Turin Legato V2", "Separate steam heater", "Use a smaller budget to avoid the single-boiler temperature change."),
          card("lelit-mara-x", "Lelit MaraX", "Keep the lever", "Compare a heat exchanger for a busier milk schedule."),
        ])],
        faq: ["Practical details", "Bezzera Unica PID setup and care", faqHtml(questions([
      ["Does the Unica take a direct water line?","The standard machine uses the internal 3 L tank. If a used seller claims a conversion, ask who carried it out and who can service it."],
      ["Can it make an Americano?","Yes. Section 5.4 covers hot water from the shared wand using the pump switch. Finish the hot-water order while the machine is in coffee mode."],
      ["What’s the red dot on the controller?","On the controller shown in the instructions, it indicates heating. It goes out when the boiler reaches the selected temperature."],
      ["Is 15°F in the water instructions a temperature?","The manual is using French degrees of hardness in that passage. Ask your supplier to match the unit on your water test."],
      ["How much coffee goes in the stock baskets?","The manual gives 10 g and 20 g for the original filters. Check the markings if a retailer or previous owner has substituted a basket."],
      ["What happens after a long period in storage?","Bezzera calls for its initial boiler-fill procedure again after prolonged inactivity. Use section 5.1 before starting the normal heat-up routine."],
    ]))],
      }),
      sources,
      finalTitle: "Think about the order that arrives late",
      finalVerdict: ["If someone asks for an espresso as you set down your own, the Unica is a pleasure to consider. You’re already in the right mode and the group is warm.","If that request usually arrives halfway through your latte, spend the money on separate heaters. You’ll appreciate them every time the second person walks in."],
    },
    video: { ...review.video, note: "Whole Latte Love sells the Unica. Its 2020 demonstration is useful for seeing the lever and wand in motion. Check the manual supplied with your machine for refill instructions." },
  };
}

export function applySpecialty09(review: Review): Review {
  if (review.slug === path("ascaso-steel-duo-pid")) return steelDuo(review);
  if (review.slug === path("fellow-espresso-series-1")) return seriesOne(review);
  if (review.slug === path("bezzera-unica-pid")) return unica(review);
  return review;
}
