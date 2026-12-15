import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Pair = [string, string];
type Triple = [string, string, string];
type Rating = [string, string, number[], ...Triple[]];
const path = (slug: string) => '/espresso-machine/' + slug + '/';
const oscar = 'nuova-simonelli-oscar-ii';
const rocket = 'rocket-appartamento-tca';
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


function refreshOscar(review: Review): Review {
  const disclosure = "Coffeedant hasn’t pulled shots on the Oscar II. We checked the black US pour-over version against Nuova Simonelli’s documents, Seattle Coffee Gear’s reservoir review, Prima Coffee’s plumbed demonstration and two owner accounts.";
  const { sources, cite, sections, evaluation } = evidence(review, [
      ["Nuova Simonelli Oscar construction","https://nuovasimonelli.com/machine/oscar/","Steel and ABS body, the two water feeds and metric case dimensions."],
      ["Simonelli USA Oscar II","https://www.simonelliusa.com/Oscar-II","US model selector, timed dosing on both versions, removable tray and warranty terms."],
      ["Oscar II operating instructions","https://www.simonelliusa.com/PDFs/Oscar%20II/OscarII-Manual-All.pdf#page=24","The programming sequence and 30-second inactivity limit appear in section 3."],
      ["Oscar II manufacturer brochure","https://www.simonelliusa.com/PDFs/Oscar%20II/OscarII-Brochure-All.pdf","Heat exchanger, temperature-compensated group and timed controls."],
      ["US Oscar II installation sheet","https://www.simonelliusa.com/PDFs/Oscar%20II/OscarII-SpecSheet-All.pdf","Power, water hardness, direct connection and counter space. The gallon figure is daily use."],
      ["Nuova Distribution electrical drawing","https://www.simonelliusa.com/PDFs/Oscar%20II/OscarII-Electrical-All.pdf","US service reference for matching the installed model."],
      ["Nuova Simonelli Oscar quick guide","https://nuovasimonelli.com/ns-files/Oscar_QuickGuide.pdf#page=3","Diagrams of both coffee buttons, the five-second save and steam wand care."],
      ["Oscar II illustrated parts book","https://www.simonelliusa.com/PDFs/Oscar%20II/OscarII-PartsBook-All.pdf","Panel, group and service references for matching older units."],
      ["Black 110 V pour-over at WebstaurantStore","https://www.webstaurantstore.com/nuova-simonelli-oscar-ii-black-professional-espresso-machine-pourover-110v/238OSC2POBL.html","Item 238OSC2POBL identifies the refillable US version. Ask for the current service quote."],
      ["Pro Coffee Gear Oscar II configurations","https://procoffeegear.com/products/nuova-simonelli-oscar-ii-1-group","Separate choices for finish and water supply. Confirm the selected combination."],
      ["Ryan Felbinger at Prima Coffee","https://prima-coffee.com/blog/video-overview-nuova-simonelli-oscar-ii-espresso-machine/","Direct-plumb demonstration. Four-hole tip, steaming time and different temperatures with consecutive drinks."],
      ["Arne Preuss at Coffeeness","https://www.coffeeness.de/en/nuova-simonelli-oscar-ii-review/","Oscar II portafilter dimensions and competing single-boiler machines."],
      ["Seattle Coffee Gear’s Oscar II test","https://www.seattlecoffeegear.com/blogs/scg-blog/crew-review-nuova-simonelli-oscar-ii","Heater light at nine minutes, longer warm-up advice and milk results with a cold pitcher."],
      ["Seattle Coffee Gear Crew Review video","https://www.youtube.com/watch?v=tr0hp_m4W7s","The same review in motion. Watch the position of the steam lever and pitcher."],
      ["gedrap and xfreedomboix in r/Coffee","https://www.reddit.com/r/Coffee/comments/j5g2aj/any_thoughts_on_the_nuova_simonelli_oscar_2/","Two owners discuss first shots, flushing, grinder budget and practice."],
      ["US Silvia Pro X specifications","https://www.ranciliogroupna.com/wp-content/uploads/2024/09/SPEC-HL_SPX.pdf","Two PID controls, simultaneous brewing and steaming, case width and depth."],
      ["Rancilio North America Silvia Pro X","https://www.ranciliogroupna.com/equipment/rancilio-silvia-pro-x/","US list price, brew timer and 58 mm baskets."],
      ["Lelit Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Brew duration controls and separate boilers for coffee and steam."],
      ["Lelit USA Elizabeth","https://www.lelit.com/en-us/product/elizabeth-pesel01","US maker price displayed on December 15, 2026."],
      ["Rancilio Silvia","https://www.ranciliogroupna.com/equipment/rancilio-silvia/","The classic single-boiler alternative for a buyer prioritizing espresso."],
      ["Rocket Espresso Appartamento TCA","https://rocket-espresso.com/products/domestic-models/appartamento-tca","A lever-operated heat exchanger with a different approach to temperature adjustment."],
    ]);
  const models: ComparisonInput[] = [
      {"name":"Oscar II","priceClass":"Check black tank price","quickDecision":"Pick the lever wand if milk is the slow part of breakfast.","dimensions":"12 in wide","heating":"2 L heat exchanger","coffeeSetup":"Two timed buttons","milkWorkflow":"Four-hole wand with lever","bestFor":"Several familiar milk drinks"},
      {"name":"Silvia Pro X","href":"/espresso-machine/rancilio-silvia-pro-x/","priceClass":"$2,195","quickDecision":"Choose your brew temperature and stop the shot by hand.","dimensions":"9.8 in wide","heating":"Two PID-controlled boilers","coffeeSetup":"58 mm handle, shot timer","milkWorkflow":"Steam while watching the shot","bestFor":"Changing roast levels"},
      {"name":"Elizabeth PL92T","href":"/espresso-machine/lelit-elizabeth/","priceClass":"$1,799.95","quickDecision":"Keep a saved brew time and add a separate steam boiler.","dimensions":"32 cm wide","heating":"Dual boiler","coffeeSetup":"Programmable brewing and preinfusion","milkWorkflow":"Independent steam circuit","bestFor":"Sharing timed recipes"},
    ];
  return {
    ...review,
    updated: '2026-12-15',
    title: "Nuova Simonelli Oscar II Review – The Milk Can Be Ready Before the Shot",
    description: "Seattle Coffee Gear got foam in under ten seconds. Learn when to start steaming on the black reservoir Oscar II and why it pays to weigh the first shot.",
    verdictLabel: "A practiced hand can make two cappuccinos in quick succession",
    verdict: "The first thing I’d change on a Nuova Simonelli Oscar II is when I pick up the pitcher. Seattle Coffee Gear saw microfoam in under ten seconds. Start steaming as soon as you press the coffee button and you could be standing there with hot milk waiting for the espresso. Buy the Oscar II for a run of cappuccinos once you know your shot. If you’re still learning to texture a small splash of milk, that speed can work against you.",
    assessment: "A pair of timed buttons takes one job off your hands. The trick is knowing how long your usual coffee takes to reach the weight you want.",
    bestFor: ["Households making several cappuccinos with the same beans","Someone comfortable steaming by eye and touch","A counter with space above the rear tank"],
    avoidIf: ["You like a long, gentle window to learn milk texture","You want to set brew temperature by the degree","You switch coffees every shot and expect a repeatable weight automatically"],
    pros: ["The steam lever responds quickly once the pitcher is in place.","The shot can finish while both hands are on the jug.","A refillable version works without a dedicated water line."],
    cons: ["A small portion of milk can heat before you get the texture right.","A change of grind can upset a saved recipe.","The removable tray needs emptying even on the direct-connect version."],
    author: { ...review.author, note: "I compared two steam demonstrations, then went back to the US instructions to check exactly what the two coffee buttons remember." },
    price: { ...review.price, label: "Black US Oscar II, 110 V", msrp: 'Check price', numeric: '', typical: "Choose Pour Over and confirm the service terms in the quote.", checked: 'December 15, 2026' },
    links: [
      { label: "Check the black reservoir Oscar II", href: sources[8].href, note: "US 110 V, seller item 238OSC2POBL. Check the service plan before ordering.", primary: true },
      { label: "Compare Simonelli’s two water options", href: sources[1].href, note: "Choose Black and Pour Over for the machine reviewed here." },
    ],
    facts: facts([
      ["Reviewed version","US black Oscar II, refillable rear reservoir"],
      ["Size","12 in wide × 16 in deep × 16 in high"],
      ["Power","110 V, 1,200 W, NEMA 5-15 plug"],
      ["Boiler","2 L copper heat exchanger"],
      ["Group","58 mm portafilter"],
      ["Brew buttons","Two programmable times"],
      ["Steam","Lever control and a four-hole tip"],
    ]),
    quickAnswers: questions([
      ["Is Oscar 2 the same as Oscar II?","Sellers use both spellings. Look for two coffee buttons and confirm the Oscar II name and water source. Oscar Mood is a separate model."],
      ["Can it brew and steam together?","Yes. The heat exchanger lets water for espresso heat inside the steam boiler while the wand is in use."],
      ["Will it stop at 36 g?","The buttons stop the pump by time. Check the weight again after changing the coffee or grind."],
      ["Is the 2 L figure the tank size?","That’s the boiler capacity. Published reservoir figures disagree, so ask the seller about the refillable tank in the box."],
      ["Does it need a drain?","The US chart specifies a removable tray for both water options. You empty it yourself."],
      ["Can I set a brew temperature?","There’s no brew temperature menu on the Oscar II. Consider the Silvia Pro X for separate digital control."],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["The timed buttons work best with a familiar dose and grind.", "Weigh a fresh recipe before trusting a saved button.", [2,4,11,13],
        ["Warm group","Seattle Coffee Gear gave the machine about half an hour.","Allow the metal around the basket to heat through."],
        ["Drink sequence","Prima’s plumbed unit ran warmer when brewing and steaming repeatedly.","Compare the first straight shot with the one after milk service."]],
      milk: ["The four-hole tip brought cold milk to foam quickly in two demonstrations.", "Have the pitcher angled and ready before opening the lever.", [11,13,14],
        ["Fast start","Seattle Coffee Gear’s team saw microfoam in under ten seconds.","Keep an eye on how quickly the milk rises."],
        ["Learning curve","Newer users on that team struggled with the pace.","Practice on its own before steaming during a shot."]],
      workflow: ["Timed shutoff makes overlapping the two jobs practical.", "Start the coffee first when your shot takes longer than your milk.", [2,3,7,11],
        ["First cup","A scale tells you when your recipe is ready to save.","Set the button to match the pour you liked."],
        ["Refills","Both variants collect waste in a removable tray.","Check the tray before serving a group."]],
      build: ["The rear tank needs space beyond the 12-inch case width.", "Test your reach under the cabinet.", [1,2,5,8,12],
        ["Body","Simonelli uses steel and ABS with a 16-inch US height.","Allow room to lift the reservoir."],
        ["Service","The parts book breaks the Oscar II into replaceable assemblies.","Use the serial number when asking for a repair estimate."]],
      features: ["Two coffee buttons handle stopping time while the wand has its own lever.", "You control extraction through coffee preparation and time.", [2,3,7],
        ["Controls","Single and double can store different durations.","Keep a second recipe for a different drink."],
        ["Status lights","Heating and water warnings share the front panel with the buttons.","Use the lights to check machine status and a scale for your shot."]],
      value: ["Fast steaming earns its keep when making drinks for several people.", "Include a capable grinder and any water treatment in the comparison.", [5,9,15,17,19],
        ["Water","The US sheet limits hardness to 3 grains per gallon.","Check local hardness and cost out treatment if needed."],
        ["Competition","Two nearby dual boilers separate the brew and steam controls.","Compare delivered prices before paying for steam speed."]],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>The demonstrations used different setups. We could verify the timing controls on both water versions. Pitcher volume, final milk temperature and a common warm-up test remain unknown.</p>',
      sections: sections({
        orientation: ["Milk timing", "How much time does that wand actually save?", `
          <p>${cite(13, "Seattle Coffee Gear")} started with cold milk and saw microfoam in less than ten seconds. At Prima Coffee, ${cite(11, "Ryan Felbinger")} put a pitcher at about fifteen seconds. He was demonstrating a direct-connect Oscar II. Seattle reviewed the reservoir version.</p>
          <p>Neither account gives us matching milk quantities and finish temperatures. I’d use those times to decide <strong>when to start</strong>. If your double takes 28 seconds and your milk takes 15, the pitcher can wait about 13 seconds after you start brewing. Time your own milk once before juggling both jobs.</p>
          <p>That’s the attraction of the Oscar II. With the next shot programmed, you can give those final seconds of steaming your full attention.</p>`],
        setup: ["Black US model", "What does “pour-over” mean on an Oscar II?", `
          <p>It means you carry the water to the machine. Select <strong>Pour Over</strong> and <strong>Black</strong> on the ${cite(2, "US model selector")}. The water tank sits at the back. ${cite(9, "WebstaurantStore’s 110 V version")} is another way to check the combination if a seller uses only the name Oscar 2.</p>
          <p>The Direct Connect version needs a cold water line. In Prima’s demonstration you can see the supply hose at the back. Even that model has a tray you carry to the sink. Ask for a photo of the tank or hose if you’re shopping used.</p>
          <p>Check your water before filling up. ${cite(5, "Simonelli’s US sheet")} sets a hardness limit, and the distributor ties the warranty to meeting its water requirements. A filter chosen just to improve taste may leave hardness unchanged.</p>`],
        espresso: ["First shot", "The light went out after nine minutes. Is the machine ready?", `
          <p>Seattle Coffee Gear saw its heater light go out at nine minutes and still advised allowing about half an hour. ${cite(4, "The heat exchanger")} heats the brew water inside a larger boiler. The metal group and the handle need time to warm up too.</p>
          <p>I’d start with the portafilter locked in and check the coffee after the longer wait. Taste the espresso before adding milk. If the first shot tastes sharp and the second tastes fine, try the same warm-up again tomorrow before turning the grinder finer.</p>
          <p>Felbinger reported temperatures from 197°F to 204°F on Prima’s unit. Espresso alone tended toward the cooler end. Alternating brewing and steaming pushed it warmer. That makes a run of lattes a poor time to decide how a new bag tastes as a straight espresso.</p>`],
        milk: ["Four-hole tip", "Can a beginner learn on a wand this fast?", `
          <p>Yes, though I’d practice with the pitcher on its own first. Seattle Coffee Gear’s experienced staff got smooth milk quickly. Some beginners on the same team were still trying to position the tip by the time their milk was hot.</p>
          <p>Use the wand’s swivel to set the angle before opening the lever. Purge into the tray as directed in the ${cite(3, "Oscar II instructions")}. With four jets moving the milk, keep your attention on the surface. Once the milk has grown enough, let it roll until you reach the texture you want.</p>
          <p>Start with the amount you actually use for one cappuccino. Switching between a little cortado jug and a full latte pitcher changes the time you have to work.</p>`],
        workflow: ["Two cappuccinos", "When is it safe to trust the coffee button?", `
          <p>When the same dose and grind give you a finished weight you like. Simonelli specifies timed dosing. A slightly coarser grind can send more espresso into the cup before the same timer runs out.</p>
          <p>With coffee ready, follow the ${cite(7, "illustrated guide")}. Hold the two-cup button for five seconds to enter programming. Press the button you want to set, then press it again at your preferred cutoff. Hold the two-cup button for five seconds to save.</p>
          <p>Weigh the next shot, including the final drips. Once it lands close to the first, start working the steam lever during the pour. When you open a new bag, take one round off from multitasking and check the result again.</p>`],
        build: ["Counter space", "Can you reach the rear tank under a cabinet?", `
          <p>The ${cite(1, "steel and ABS case")} is about a foot wide. Simonelli USA rounds height and depth to 16 inches each. A cabinet 17 inches above the counter leaves very little room to get your hand over the top, and the 58 mm handle projects forward.</p>
          <p>The refill figures are unusually messy. Simonelli USA lists a 1 L tank, while ${cite(12, "Coffeeness")} lists 2.5 L. The gallon on the US installation sheet estimates daily water use. It doesn’t settle the disagreement. I’d verify the tank with the seller if frequent refills would rule it out.</p>`],
        features: ["Control panel", "What can you do with the second button?", `
          <p>Felbinger showed that the cup icons can stand for two different lengths of pour. You might keep a short recipe for milk on one and a longer espresso on the other. Mark the dose and grind somewhere by the machine because the buttons remember neither.</p>
          <p>The remaining lights help with heating and water supply. If you want to follow boiler pressure on a dial or adjust temperature from the front panel, you’ll run out of controls here.</p>`],
        value: ["US buying decision", "What if the Oscar costs as much as a dual boiler?", `
          <p>I’d ask for a total including service on the black pour-over version. The ${cite(10, "configuration choices")} matter. A price for a machine that needs a water line belongs in a different calculation.</p>
          <p>On December 15, 2026, ${cite(19, "Lelit USA")} showed $1,799.95 for the Elizabeth and ${cite(17, "Rancilio")} listed the Silvia Pro X at $2,195. Near the Elizabeth price, the Oscar has to win you over with the way that steam lever works. The Elizabeth already gives you programmable brew time and two boilers.</p>
          <p>If buying the Oscar means holding on to a grinder that jumps from too coarse to too fine, I’d put the money toward the grinder first. The saved time only helps once you can repeat the flow.</p>`],
        comparisons: ["Alternatives", "Which part of breakfast do you want the machine to handle?", comparisonTablesHtml("Nuova Simonelli Oscar II", models, "US maker prices checked December 15, 2026. Confirm the black reservoir option in a current Oscar II quote. Dimensions refer to the machine body.")],
        ownership: ["Owners", "Two different first shots", `
          <aside class="review-community-evidence" aria-labelledby="oscar-ii-owner-title"><h3 id="oscar-ii-owner-title">What Oscar II owners noticed</h3><ul><li><strong>gedrap</strong> After about three years, this owner still preferred the first shot in milk. The later shots tasted better straight.</li><li><strong>xfreedomboix</strong> This owner liked the first espresso after a short flush and found that a much longer flush could delay the first drops. Getting comfortable took a couple of months.</li></ul></aside>
          <p>The ${cite(15, "two accounts")} suggest a useful question for a used seller. Can you taste the first espresso after warm-up as well as the second? A demonstration on a machine that’s been making drinks all morning misses that difference.</p>
          <p>After steaming, purge and wipe the wand as the quick guide directs. Empty the tray, especially after practice. If the buttons stick or the tray doesn’t seat properly, use the ${cite(8, "illustrated parts book")} to describe the problem when asking for a service quote.</p>`],
        recommendations: ["Other reviews", "Four ways to spend the same stretch of time at the counter", recommendationCardsHtml([
          card("rancilio-silvia-pro-x", "Rancilio Silvia Pro X", "Temperature", "Set the coffee boiler separately when the next drink needs a different heat level."),
          card("lelit-elizabeth", "Lelit Elizabeth", "Timed shots", "Program brew time and preinfusion with a dedicated coffee boiler."),
          card("rancilio-silvia", "Rancilio Silvia", "One espresso", "A single boiler makes sense when you rarely need to steam while brewing."),
          card("rocket-appartamento-tca", "Rocket Appartamento TCA", "Lever brewing", "Stop the shot yourself and choose from four boiler settings."),
        ])],
        faq: ["Practical questions", "Oscar II setup and accessories", faqHtml(questions([
          ["Does the Oscar II have a pressure dial?","The standard two-button panel uses lights. There’s no front gauge to read during extraction."],
          ["How do I make an Americano?","Keep a kettle nearby. The Oscar II has a steam wand and no separate hot water tap."],
          ["Why did the lights stop flashing before I saved the shot?","The Oscar II manual gives you 30 seconds of inactivity in programming mode before it exits without saving. Have the basket ready first."],
          ["Does Direct Connect make steaming faster?","Simonelli gives both versions the same boiler size and wattage. Choose a water connection for the convenience of refilling."],
          ["How hard can the water be?","Simonelli’s US sheet gives a maximum hardness of 3 grains per gallon, about 50 ppm. Check hardness specifically when choosing a water treatment."],
          ["Can I use a 58 mm handle from another brand?","Verify the locking tabs against an Oscar II parts listing first. The basket diameter alone doesn’t establish that the handle will lock and seal."],
        ]))],
      }),
      sources,
      finalTitle: "Start with two drinks in mind",
      finalVerdict: ["If you can picture yourself weighing the first espresso and letting the next one stop while you work the steam lever, I’d shortlist the black reservoir Oscar II.","If you’d prefer to taste two roasts side by side and change the heat between them, compare the Silvia Pro X before ordering."],
    },
    video: { ...review.video, note: "Seattle Coffee Gear demonstrates the Oscar II controls and steam lever. This is the video companion to its 2016 review." },
  };
}

function refreshTca(review: Review): Review {
  const disclosure = "Coffeedant has not brewed on the TCA. We compared Rocket’s manual with Kaffeemacher’s measurements, Whole Latte Love’s US dealer tests, Stinson Carter’s experience and two owners’ reports.";
  const { sources, cite, sections, evaluation } = evidence(review, [
      ["Rocket Espresso Appartamento TCA","https://rocket-espresso.com/products/domestic-models/appartamento-tca","Heat exchanger, 115 V specification, tank capacity and dimensions for this generation."],
      ["Rocket TCA brochure","https://rocket-espresso-boutique.ch/wp-content/uploads/2025/11/Brochure_AppartamentoTCA.pdf#page=6","The four nominal pressure settings and the standard boiler setting."],
      ["Rocket Appartamento and TCA manual","https://links.imagerelay.com/cdn/2615/ql/8bec8d8781e54b59800b05a669fdb864/Rocket-espresso-appartamento-tca-user-manual.pdf#page=28","Follow the TCA sections for the LED, lever, standby behavior and cleaning."],
      ["Rocket dealer directory","https://rocket-espresso.com/dealers","Identify the dealer that will support a US machine before paying."],
      ["Whole Latte Love TCA parts diagram","https://www.wholelattelove.com/blogs/support-articles/32039120188051","Use the TCA drawing to identify a replacement assembly."],
      ["Clive Coffee US TCA listing","https://clivecoffee.com/products/rocket-appartamento-tca-espresso-machine","White inserts with stainless panels are one available finish. US price displayed December 15, 2026."],
      ["Espresso Outlet on the Appartamento TCA","https://espressooutlet.com/blogs/news/rocket-appartamento-tca-in-depth-review","A retailer’s look at the exterior and layout."],
      ["Coffeeness Appartamento TCA review","https://www.coffeeness.de/en/rocket-appartamento-tca-review/","Reports 58 mm and compares the TCA with other machines. Its advice on flushing differs from Whole Latte Love’s."],
      ["Stinson Carter at Men’s Journal","https://www.mensjournal.com/gear/rocket-appartamento-tca-review","Two spouted handles, warm-up advice, a change of roast and the steam wand in use."],
      ["Benjamin Hohlmann at Kaffeemacher","https://kaffeemacher.de/en/blogs/coffee-knowledge/rocket-appartamento-tca","Three TCA units, temperature curves, a long warm-up and two sizes of milk pitcher."],
      ["Nick Brown at Whole Latte Love","https://www.wholelattelove.com/blogs/reviews/rocket-espresso-appartamento-tca","US retailer test of the boiler settings, the effect of idle time and 5 oz of cold milk."],
      ["FewBuy1963 in r/espresso","https://www.reddit.com/r/espresso/comments/1attpzn/to_new_appartamento_tca_owners_critical_review/","Changed both the heat setting and the way the coffee was prepared."],
      ["Non-hive-mind in r/espresso","https://www.reddit.com/r/espresso/comments/1qvhn75/rocket_appartmento_tca_buyers_remorse_2500/","First heat exchanger, two weeks of use. Controls and steam pressure during a shot."],
      ["Kaffeemacher TCA test video","https://www.youtube.com/watch?v=3Tfu7Gk3-4w","The test behind Hohlmann’s article, in German."],
      ["Whole Latte Love’s TCA video","https://www.youtube.com/watch?v=duStXQ2aoKM","Dealer demonstration of the machine, controls and lever sequence."],
      ["Rocket’s separate Appartamento page","https://rocket-espresso.com/products/domesticmodels/appartamento","A similar side panel and an indicator light alone cannot confirm the TCA."],
      ["Rancilio Silvia Pro X in the US","https://www.ranciliogroupna.com/equipment/rancilio-silvia-pro-x/","Dual PID controls, separate brew boiler and maker pricing."],
      ["Silvia Pro X North American dimensions","https://www.ranciliogroupna.com/wp-content/uploads/2024/09/SPEC-HL_SPX.pdf","Width and depth from the manufacturer’s sheet."],
      ["Lelit MaraX PL62X","https://www.lelit.com/product/marax-pl62x/","Narrow body, three thermal settings and two operating modes."],
      ["Lelit USA MaraX","https://www.lelit.com/en-us/product/marax-pesmx02","Manufacturer’s US price on December 15, 2026."],
      ["Lelit Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Programmable brew duration on a dual boiler."],
      ["Simonelli USA Oscar II","https://www.simonelliusa.com/Oscar-II","Two timed brew keys and a steam lever on the reservoir model."],
    ]);
  const models: ComparisonInput[] = [
      {"name":"Appartamento TCA","priceClass":"$2,350","quickDecision":"Choose the lever and quick steam when you have time to heat the group.","dimensions":"27 cm wide","heating":"1.8 L heat exchanger","coffeeSetup":"Four presets with LED feedback","milkWorkflow":"Manual knob and simultaneous steam","bestFor":"One setting for a run of drinks"},
      {"name":"MaraX PL62X","href":"/espresso-machine/lelit-mara-x/","priceClass":"$1,699.95","quickDecision":"Pick a slimmer case with a choice of coffee or steam priority.","dimensions":"22.5 cm wide, 52 cm deep","heating":"1.8 L heat exchanger","coffeeSetup":"Three temperature bands","milkWorkflow":"Dedicated steam mode","bestFor":"A narrow, deep counter"},
      {"name":"Silvia Pro X","href":"/espresso-machine/rancilio-silvia-pro-x/","priceClass":"$2,195","quickDecision":"Set the coffee and steam boilers separately.","dimensions":"9.8 in wide","heating":"Dual boiler","coffeeSetup":"58 mm portafilter and digital controls","milkWorkflow":"Dedicated steam boiler","bestFor":"Fine changes between roasts"},
    ];
  return {
    ...review,
    updated: '2026-12-15',
    title: "Rocket Appartamento TCA Review – Is It Ready in 18 Minutes or 42?",
    description: "Rocket suggests 15–18 minutes. A three-machine test ran much longer. See what the four heat settings change, how the 58 mm portafilters fit and when to brew.",
    verdictLabel: "For a long breakfast with espresso and steamed milk",
    verdict: "I’d allow half an hour before the first espresso on the Rocket Appartamento TCA and make sure that wait suits you before buying. Rocket suggests 15–18 minutes to heat the group. One test team still wanted more heat after 42. The payoff comes once breakfast is underway, when you can steam a pitcher during a shot and go straight on to the next order.",
    assessment: "The TCA gives you four ways to set the boiler and no display of the water temperature at the coffee. The first cup takes more judgment than the fourth.",
    bestFor: ["A kitchen where you switch on the machine before breakfast","Two or more milk drinks in a sitting","A home barista who prefers a lever and an uncluttered front panel"],
    avoidIf: ["You need a predictable first espresso soon after switching on","You change temperature by a degree at a time","You want the pump to stop while you finish steaming"],
    pros: ["Useful steam at the factory Medium setting","Two spouted 58 mm handles in the standard kit","A choice of four boiler settings without a permanent screen"],
    cons: ["Reviewers disagreed on how quickly it delivered their preferred shot.","Programming requires counting flashes.","A raised shelf can block the tank even when the case fits."],
    author: { ...review.author, note: "I wanted to know why three different warm-up recommendations could all refer to the same Rocket. The important detail was what each reviewer wanted the first espresso to do." },
    price: { ...review.price, label: "US stainless TCA with white inserts", msrp: 'Check price', numeric: '', typical: "Check the selected finish, seller and local service coverage.", checked: 'December 15, 2026' },
    links: [
      { label: "Check the stainless TCA at Clive Coffee", href: sources[5].href, note: "Choose Stainless Steel with White to match the US offer.", primary: true },
      { label: "Find a Rocket dealer", href: sources[3].href, note: "Confirm support for your machine and country." },
    ],
    facts: facts([
      ["US finish","Stainless steel with white side inserts"],
      ["Portafilter","58 mm, single and double spouted handles"],
      ["Boiler","1.8 L heat exchanger"],
      ["Tank","1.9 L on Rocket’s current page"],
      ["Case","270 mm wide × 448 mm deep × 358 mm high"],
      ["Weight","22 kg (about 49 lb)"],
      ["US power","115 V, 60 Hz, 1,200 W"],
      ["Controls","Manual brew lever, four boiler presets"],
    ]),
    quickAnswers: questions([
      ["How much warm-up time should I plan for?","Start with 30 minutes and check earlier and later shots on separate mornings. Your preferred coffee may taste good sooner."],
      ["What size is the Appartamento TCA portafilter?","58 mm. Rocket supplies single and double handles, and the locking ears matter if you buy a replacement."],
      ["Can I set the brew water to 200°F?","Medium came close in Whole Latte Love’s test. You can choose the boiler setting but can’t enter an exact temperature."],
      ["Does it stop the shot for me?","No. Lower the lever when the cup reaches the weight you want."],
      ["Can I make a cappuccino in one pass?","You can brew and steam together. Set the pitcher up first because you also control the end of the shot."],
      ["Will it fit below a shelf?","The case is about 14.1 inches high. Add room to remove the tank from above."],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["The four settings leave room for a change of roast.", "Keep warm-up time consistent before you compare settings.", [2,3,9,10,11],
        ["Light roast","Carter raised the heat when he changed coffees.","Try one setting higher with the same dose and yield."],
        ["Cold start","Kaffeemacher still wanted more heat at 42 minutes.","Taste a second espresso before blaming the grinder."]],
      milk: ["The steam wand performed well on more than one pitcher size.", "Try Medium before moving to the highest boiler setting.", [9,10,11],
        ["Measured portion","Whole Latte Love heated 5 oz to 140°F in 19 seconds.","Remember that the shot may still be pouring."],
        ["Pitcher choice","Kaffeemacher liked the roll in both 0.3 and 0.6 L pitchers.","Choose a jug for the number of servings."]],
      workflow: ["The lever leaves the final yield in your hands.", "Set the cup on a scale where you can read it from the steam side.", [3,9,13],
        ["First drink","Carter allowed 20 minutes or more.","Start heating before preparing breakfast."],
        ["Long pause","With ECO enabled the heaters switch off after 30 idle minutes.","Check for standby between breakfast and a later coffee."]],
      build: ["The 27 cm case is narrow enough for a modest coffee station.", "The front lever and overhead reservoir need working room.", [1,3,5,6],
        ["Reservoir","The tank comes out vertically.","Check your shelf with the top cover raised."],
        ["Replacement parts","The TCA has its own diagram.","Order by generation and part number."]],
      features: ["The boiler presets affect steam as well as brewing.", "Use the dial for the boiler and a scale for the coffee.", [2,3,11],
        ["Programming","The red indicator flashes once through four times.","Count two for Medium."],
        ["Information","The front gauge covers boiler pressure.","You won’t see extraction pressure or a live brew temperature."]],
      value: ["A dual boiler with direct digital control can cost less.", "Decide whether the lever and the case are worth the price difference.", [4,6,17,20],
        ["US comparisons","The Silvia Pro X and MaraX both listed below Clive’s TCA price at the check.","Ask for current delivered totals."],
        ["Aftercare","Rocket lists dealers by location.","Confirm who will handle service before choosing a seller."]],
    }),
    article: {
      methodology: '<p>' + disclosure + '</p><p>Kaffeemacher worked with three machines. The retailer’s brew readings came from a separate test. We lack matching offsets, warm-up routines and measurement conditions for the two teams. No single time or temperature applies to every unit.</p>',
      sections: sections({
        orientation: ["Warm-up time", "Why three tests give you three different mornings", `
          <p>The ${cite(3, "Rocket manual")} recommends heating the group with the portafilter fitted for 15–18 minutes. That’s the first number I’d write down if I were trying the machine at home.</p>
          <p>At ${cite(9, "Men’s Journal")}, Stinson Carter preferred to give it at least 20 minutes. He was looking for flavor and a good layer of crema. Nick Brown at ${cite(11, "Whole Latte Love")} suggests 20–30 minutes for the boiler, group and handle to settle, followed by a quick flush.</p>
          <p>Then there’s ${cite(10, "Benjamin Hohlmann’s report for Kaffeemacher")}. His team checked two more machines after seeing the first unit’s temperature curves. Even at 42 minutes, they hadn’t quite reached the temperature they wanted.</p>
          <p>You can enjoy Carter’s kind of espresso before the machine reaches Hohlmann’s target. If the schedule matters, try the first shot at 20 minutes one day and at 30 the next. Keep the beans and finished weight alike. Check whether the later start actually improves your drink.</p>`],
        setup: ["Portafilter size", "What fits the Rocket Appartamento TCA’s 58 mm group?", `
          <p>The TCA uses a <strong>58 mm portafilter</strong>. Carter received two heavy handles, one with a single spout and one with a double. He could use either basket in either handle. The single spout makes sense when the espresso cup is small enough that two streams might miss the rim.</p>
          <p>Start with those handles. For a replacement or a bottomless version, ask the seller to confirm the locking tabs fit this Rocket group. Check basket depth against the handle too. ${cite(5, "The TCA parts diagram")} is a better reference for a match than a listing that stops at “58 mm.”</p>
          <p>The standard kit also includes a tamper, a blind filter and a cleaning brush. If you want to weigh shots under the spouts, try the cup and scale together before buying a taller cup.</p>`],
        espresso: ["Changing roasts", "What do you gain from turning up the heat?", `
          <p>Carter needed about four attempts to reach a 25-second shot with his medium-dark beans. As the bag aged, he kept adjusting the grinder finer to maintain the flow. He moved to a higher boiler setting when he switched to a lighter roast.</p>
          <p>I’d make those decisions in the same order. If the same coffee is suddenly racing through the basket, check the grind before entering the programming menu. If it’s running as usual and you want to see what a little more heat does to a new coffee, compare two adjacent settings.</p>
          <p>Allow for idle time as well. ${cite(8, "Coffeeness")} was comfortable dispensing with cooling flushes. Brown found very hot water could still flash into steam after a long pause. A machine that’s been sitting hot for an hour is a different starting point from the one you switched on for breakfast.</p>`],
        milk: ["Cappuccinos", "How much steam do you get on Medium?", `
          <p>Enough for a small latte in Brown’s test. On the second of four settings, he heated 5 oz of refrigerated milk to 140°F in 19 seconds. Carter described a full pitcher in under 30 seconds. He didn’t give a matching amount or final temperature, so I’d use Brown’s result to plan a single serving.</p>
          <p>Kaffeemacher also got a good roll in both 300 ml and 600 ml pitchers. Those are jug sizes. What matters at home is that the milk keeps circulating as you switch from a small cappuccino to a bigger serving.</p>
          <p>You can open the steam valve during the shot. Give yourself a clear view of the scale first. When the cup reaches your target, you still need a hand free to lower the lever.</p>`],
        workflow: ["Between drinks", "Why the second person might have to wait", `
          <p>With the factory ECO setting active, the TCA shuts its heaters off after 30 minutes of inactivity. The regular Appartamento has a different interval in the shared manual. If you come downstairs an hour after someone else, check the machine before grinding.</p>
          <p>The same point matters if you want to try a 42-minute warm-up. Check that the machine stayed hot throughout the wait. A clock on the wall keeps going during standby. We don’t have evidence that standby explains the difference between the published tests.</p>`],
        build: ["Space and finish", "Can you lift the tank out once it’s under the shelf?", `
          <p>${cite(1, "Rocket")} gives a body width of 27 cm, depth of 44.8 cm and height of 35.8 cm. The portafilter projects toward you and the tray comes out the front. Above the case, you need enough room to lift the tank by its handle. At 22 kg, this is a machine I’d want to fill where it sits.</p>
          <p>Rocket’s current page lists a 1.9 L water tank and 1,200 W for the 115 V machine. Carter reported 2.5 L. I’d plan refills around the smaller figure and confirm the tank and rating plate with the seller.</p>
          <p>The US offer here is stainless with white inserts behind the round cutouts. ${cite(16, "Other Appartamentos")} have a similar profile. For a used machine, ask for the full TCA designation and a demonstration of the four boiler choices.</p>`],
        features: ["Reading the LED", "Two red flashes mean Medium. What does that buy you?", `
          <p>The letters TCA stand for Temperature Control Adjustment. The ${cite(2, "Rocket brochure")} describes four boiler pressures from 0.9 to 1.2 bar in 0.1 bar steps. The default is 1 bar. In programming mode the red light flashes once for Low, twice for Medium, three times for High and four for Very High.</p>
          <p>Brown measured a different spread on his machine, from roughly 1 to 1.35 bar. Medium brought his average brew temperature closest to 200°F. I’d treat that as a starting point on his unit. The front dial measures boiler pressure, and the water that reaches the coffee has traveled through a heat exchanger and the group.</p>
          <p>The same boiler supplies steam. When your espresso tastes just right but you want more steam, a separate steam boiler has a real advantage.</p>`],
        value: ["Price and ownership", "What does the extra $155 buy?", `
          <p>On December 15, 2026, ${cite(6, "Clive Coffee")} listed the TCA at $2,350 and ${cite(17, "Rancilio North America")} listed the Silvia Pro X at $2,195. At those prices, picking the Rocket means spending $155 more for the machine with the lever, round inserts and four heat settings. The Rancilio already lets you brew and steam together.</p>
          <p>I’d make that choice if the feel of the lever matters every morning. If your frustration is having to guess what the brew water is doing, the Rancilio gives you separate digital controls for less money.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Two TCA owners on learning the controls</h3><ul><li><strong>FewBuy1963</strong> After some sour early shots, this owner went from Medium to High and improved how they prepared the coffee. They liked the later shots, but both things changed.</li><li><strong>Non-hive-mind</strong> Two weeks into a first heat exchanger, this owner disliked programming the machine and reported pressure drops while steaming and brewing together.</li></ul></aside>
          <p>Those ${cite(12, "setting changes")} and ${cite(13, "pressure observations")} suggest a good dealer demo. Ask to see a shot and a pitcher started together, then try finding Medium again yourself.</p>`],
        ownership: ["After breakfast", "What stays on the counter after the cups leave?", `
          <p>An espresso scale, grinder and pitcher need somewhere to live. Leave the brush and blind filter within reach for the group cleaning routine in section 8 of the manual. After steaming, wipe and purge the wand. Separate the basket from its handle to clear coffee oils underneath.</p>
          <p>If you shop secondhand, ask how the seller treated the water and which shop serviced the group. Call a ${cite(4, "local Rocket dealer")} with the serial number to check who can support that machine before counting on warranty work.</p>`],
        compare: ["Other machines", "Which controls will you use before your first espresso?", comparisonTablesHtml("Rocket Appartamento TCA", models, "Prices shown December 15, 2026 at Clive Coffee for the TCA and by Lelit and Rancilio in the US. Confirm finish and availability. Compare cabinet clearance as well as body width.")],
        related: ["More reviews", "Which part of the Rocket would you keep?", recommendationCardsHtml([
          card("lelit-mara-x", "Lelit MaraX", "Case width", "Keep the lever and heat exchanger on a narrower counter."),
          card("rancilio-silvia-pro-x", "Rancilio Silvia Pro X", "Heat adjustment", "Choose different coffee and steam settings on the front display."),
          card("lelit-elizabeth", "Lelit Elizabeth", "Save a recipe", "Program the brew time and let the machine finish while you steam."),
          card("nuova-simonelli-oscar-ii", "Nuova Simonelli Oscar II", "Steam lever", "Swap the rotary steam valve for a lever and the brew lever for timed buttons."),
        ])],
        faq: ["Everyday details", "Appartamento TCA controls and care", faqHtml(questions([
          ["What does TCA stand for?","Temperature Control Adjustment. Check the full name on the box, especially when a seller also stocks the regular Appartamento."],
          ["What do the green flashes mean during programming?","Green is for standby. One flash indicates inactive and two indicate active. Red is the boiler setting."],
          ["How do I wake it from standby?","Operate the dispensing lever as the manual directs and allow the machine to heat again before brewing."],
          ["Is a milk pitcher included?","Rocket’s standard accessories list leaves it out. Carter’s unit came without one. Check the seller’s bundle before ordering a jug."],
          ["Can I use distilled water?","Rocket specifies filtered drinking water and advises against distilled water. Check the hardness range in section 3.6 of the manual."],
          ["Does the front dial show nine bars at the coffee?","It reads boiler pressure. You can see what happens when you open the steam valve, but it won’t tell you the pressure at the grounds."],
        ]))],
      }),
      sources,
      finalTitle: "Work backward from the first cup",
      finalVerdict: ["If the kitchen fills up while you make toast, the TCA has time to heat and plenty of steam for the milk orders that follow. I’d start on Medium and learn that one setting well.","If the first thing you want to do is measure out a light roast and choose its exact brew temperature, put the Silvia Pro X beside it on the shortlist."],
    },
    video: { ...review.video, note: "Whole Latte Love shows how to use the TCA lever and indicator. The retailer also sells the machine." },
  };
}

export function applyHx08(review: Review): Review {
  if (review.slug === path(oscar)) return refreshOscar(review);
  if (review.slug === path(rocket)) return refreshTca(review);
  return review;
}
