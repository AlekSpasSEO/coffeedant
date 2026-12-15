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


function ecp3420(review: Review): Review {
  const disclosure = "Coffeedant reviewed the US ECP3420 instructions, Tom’s Coffee Corner’s written review and demonstration, and two owner discussions. We haven’t brewed with this machine.";
  const { sources, cite, sections, evaluation } = evidence(review, [
      ["De’Longhi US ECP3420 support","https://www.delonghi.com/en-us/s/ECP3420","Manuals and support for the black North American machine."],
      ["De’Longhi ECP3420 instructions","https://www.delonghi.com/medias/ECP3420-222491?context=bWFzdGVyfGRhbV9tYW51YWxzfDEwNjAzMTd8YXBwbGljYXRpb24vcGRmfGFEQTNMMmcxTlM4NE5EQXhNVFkwTXpVd01qWXlNaTlGUTFBek5ESXdMVEl5TWpRNU1RfGQxODk3MDM4ZDcwNTk4ZTk3MDM5OGJiYWJiYTQ1MWQyN2Y2NzJkNWNjMjczYjI5MDE5OTcwZDU0YmY0MmY2ZmY#page=4","Pages 8 to 10 cover warming, the 7 g and 6 + 6 g doses, pod filter, milk and cooling."],
      ["BrickSeek ECP3420 product record","https://brickseek.com/products/de-longhi-15-bar-pump-espresso-machine/4278054","Cross-check on the model behind the general US listing title. Confirm the box before ordering."],
      ["Tom’s Coffee Corner on the ECP3420","https://tomscoffeecorner.com/delonghi-ecp-3420-review/","Independent preparation notes and the change from the supplied baskets to single-wall brewing."],
      ["Tom’s ECP3420 walkthrough","https://www.youtube.com/watch?v=au92VvBYLrA","The same reviewer demonstrates the controls, handle and frother."],
      ["De’Longhi ECP help center","https://support.delonghi.com/en/manual-espresso-maker-ecp3630-ecp3420-ecp3220","Common care questions for the 3220, 3420 and 3630. Follow the 3420 branch for the frother."],
      ["Tom’s ECP model comparison","https://tomscoffeecorner.com/delonghi-ecp-whats-the-difference/","Filter size and model differences within the ECP range."],
      ["A basket and tamper fit question","https://www.reddit.com/r/espresso/comments/1ar32us/which_51mm_basket_should_i_get_for_delonghi/","One owner’s experience combining a nominal 51 mm tamper with a replacement basket."],
      ["Sharing an ECP3420 at home","https://www.reddit.com/r/espresso/comments/1lur285/upgrade_from_delongi_ecp3420_500/","One household kept both pressurized and conventional baskets in use."],
      ["De’Longhi US Stilosa EC260BK","https://www.delonghi.com/en-us/p/stilosa-stilosa-espresso-machine/EC260BK.html","A separate machine with a manual frother and its own filter set."],
      ["Breville US Bambino BES450","https://www.breville.com/en-us/product/bes450","The 54 mm alternative with a stated 18 g dose and ThermoJet heating."],
    ]);
  const models: ComparisonInput[] = [
      {"name":"De’Longhi ECP3420","priceClass":"Check current offer","quickDecision":"Keep the small basket and make a short cappuccino.","dimensions":"About 7¼ in wide","heating":"Single boiler","coffeeSetup":"12 g double or ESE pod","milkWorkflow":"Sleeved frother","bestFor":"A first milk drink"},
      {"name":"De’Longhi Stilosa","href":"/espresso-machine/delonghi-stilosa/","priceClass":"Entry level","quickDecision":"Pick it if the full kit costs less and you use ground coffee.","dimensions":"About 8 in wide","heating":"Single boiler","coffeeSetup":"One or two cups","milkWorkflow":"Manual frother","bestFor":"A tight equipment budget"},
      {"name":"Breville Bambino","href":"/espresso-machine/breville-bambino-bes450/","priceClass":"$249.95","quickDecision":"Start with 18 g and save the pour size.","dimensions":"About 6¼ in wide","heating":"ThermoJet","coffeeSetup":"54 mm handle","milkWorkflow":"Manual steam wand","bestFor":"Larger doubles"},
    ];
  return {
    ...review,
    updated: "2026-12-15",
    title: "De’Longhi ECP3420 Review – Its Double Shot Starts With 12 Grams",
    description: "De’Longhi calls for 12 g in the ECP3420 double basket. How to make a stronger cappuccino with preground coffee and when to buy a Bambino instead.",
    verdictLabel: "A good first machine for a small cappuccino",
    verdict: "I’d buy the ECP3420 for a morning cappuccino made with preground coffee. De’Longhi suggests just 12 g in the double basket. Keep the cup small and you can taste the coffee through the milk. For an 18 g double every morning, I’d start with the Bambino.",
    assessment: "Three filters let you get started with whatever coffee is in the cupboard. The biggest adjustment is the size of the drink.",
    bestFor: ["A small cappuccino before work","Someone starting with preground espresso","Two people who alternate between ground coffee and ESE pods"],
    avoidIf: ["You want an 18 g double with the supplied equipment","You want to save a shot volume","You serve four or five lattes in a row"],
    pros: ["The double basket suits one small milk drink","Three filters cover two ground coffee doses and paper pods","A removable tray makes room for tall glasses","You can buy an espresso grinder later"],
    cons: ["The dial needs your attention until the shot ends","The boiler has to cool after steaming","The frother favors a cap of foam","Nominally matching accessories can fit poorly"],
    author: { ...review.author, note: "I’d use the two-cup basket to make one cappuccino and put off buying accessories until I knew what I wanted to change." },
    price: { ...review.price, msrp: "Check price", numeric: "", checked: "December 15, 2026", label: "US ECP3420", typical: "Check for the two ground coffee filters, the paper pod filter and the removable frother." },
    links: [
      {"label":"Find the ECP3420 manual","href":"https://www.delonghi.com/en-us/s/ECP3420","note":"Choose the 3420 instructions for the steam nozzle.","primary":true},
      {"label":"Check the basket doses","href":"https://www.delonghi.com/medias/ECP3420-222491?context=bWFzdGVyfGRhbV9tYW51YWxzfDEwNjAzMTd8YXBwbGljYXRpb24vcGRmfGFEQTNMMmcxTlM4NE5EQXhNVFkwTXpVd01qWXlNaTlGUTFBek5ESXdMVEl5TWpRNU1RfGQxODk3MDM4ZDcwNTk4ZTk3MDM5OGJiYWJiYTQ1MWQyN2Y2NzJkNWNjMjczYjI5MDE5OTcwZDU0YmY0MmY2ZmY#page=4","note":"See the ground coffee directions on page 8.","primary":false},
    ],
    facts: facts([
      ["Two-cup filter","About 12 g of ground coffee"],
      ["Single filter","About 7 g"],
      ["Pod filter","ESE paper espresso pods"],
      ["Portafilter","Nominal 51 mm, pressurized ground coffee baskets"],
      ["Heat","One boiler for brewing and steaming"],
      ["Milk","Sleeved manual frother"],
      ["Water","Removable tank, about a liter"],
      ["Pump","15 bar maximum"],
      ["Tall mugs","Lower cup support under the drip tray"],
      ["Stopping a shot","Turn the selector back to ON"],
    ]),
    quickAnswers: questions([
      ["Can you start with preground coffee?","Yes. The supplied ground coffee filters create resistance even if you don’t own an espresso grinder."],
      ["How much coffee goes in a double?","The manual suggests two loose measures of about 6 g each. That’s 12 g total."],
      ["Is this the Stilosa?","No. Look for ECP3420 on the box. The US black Stilosa is EC260BK."],
      ["Does the coffee stop automatically?","You stop the pour with the dial. There’s no saved shot size."],
      ["Can you use pods?","Yes, with the dedicated filter for ESE paper pods. Capsules won’t fit."],
      ["Can it make two cappuccinos?","Pull both shots first, then switch to steam and prepare the milk."],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["The small pressurized baskets let preground coffee work with a modest dose.", "The two-cup basket makes a sensible starting point for one espresso.", [2,4,5],
        ["Coffee dose","De’Longhi suggests 7 g for one and 6 g twice for two.","Measure a double separately instead of doubling the single scoop."],
        ["First shot","The manual calls for two warm rinses through the empty handle.","Warm the cup and handle before judging a new bag."]],
      milk: ["A sleeve helps draw air into the milk, and the user controls the heat.", "A small foamy cappuccino is easier to aim for than a fine layer of pouring milk.", [2,5,6],
        ["Starting amount","De’Longhi describes roughly 100 g of cold milk.","Use a jug with room for expansion."],
        ["Machine versions","The milk selector ring belongs to the ECP3630.","Check the 3420 drawing before cleaning your frother."]],
      workflow: ["One selector manages heating, brewing and steaming. Each change needs attention.", "A pair of drinks goes faster if you brew both coffees first.", [2,5],
        ["End of extraction","Returning the selector to ON cuts the flow.","Stay near the cup while the pump runs."],
        ["Next coffee","After steam, the manual calls for water through the boiler outlet.","Finish the espresso orders before tackling milk."]],
      build: ["The compact housing holds a removable reservoir and two levels of cup support.", "Allow extra height for filling and a place to set the tray.", [1,2,4],
        ["Reservoir","The tank lifts out for cleaning.","Leave room under the cabinet."],
        ["Tall cup","Removing the main tray exposes a lower rest.","Put the tray back before rinsing."]],
      features: ["The supplied filters cover three ways to use coffee. All share a manual stop.", "Switch to a paper pod for occasional decaf without changing a grinder setting.", [2,4,7],
        ["Pod standard","The filter takes ESE portions.","Check the logo on the packet."],
        ["Temperature","The light indicates readiness for the selected function.","Use the same warm-up sequence each time."]],
      value: ["The original baskets make the machine useful before you have money for a grinder.", "The case for buying it weakens with every accessory you plan to replace immediately.", [3,8,9,10,11],
        ["Keeping costs down","The supplied pressurized filters accept preground coffee.","Price a complete ECP package against the Stilosa."],
        ["Larger dose","Breville designs the Bambino around an 18 g dose.","Include replacement baskets and a grinder when comparing costs."]],
    }),
    article: {
      ...review.article,
      methodology: "<p>" + disclosure + "</p><p>" + "The doses come from De’Longhi’s directions for the original filters. The cup sizes and tasting comparisons below are suggestions for home use. Tom’s article and video count as one reviewer." + "</p>",
      sections: sections({
        orientation: ["The double basket", "Why two scoops can taste weak in a tall latte", `
          <p>A lot of espresso recipes begin with 18 g of coffee. For the ECP3420, ${cite(2, "De’Longhi’s directions")} call for two loosely filled scoops of about 6 g each. If you’ve been trying to squeeze an 18 g recipe into the supplied double, you’ve been asking the basket to hold 50 percent more coffee than the suggested dose.</p>
          <p>That matters more in a latte than it does in a tiny espresso cup. Pour the same amount of milk over a smaller dose and the coffee has a much harder time coming through. I’d try the double in a small cappuccino cup before buying stronger beans.</p>`],
        setup: ["The first morning", "Warm the cup you’re going to drink from", `
          <p>After the initial setup rinse, lock in the empty filter holder and set your cup underneath. When the READY light comes on, run water through until the light goes out. Turn the selector back to ON, empty the cup, wait for READY and repeat. Dry the basket before adding coffee.</p>
          <p>${cite(4, "Tom’s Coffee Corner")} particularly liked how the boiler above the group warms the handle. Leaving the handle on the drying rack while the machine heats up misses that benefit. You can see the arrangement in ${cite(5, "Tom’s walkthrough")}.</p>`],
        espresso: ["Adjusting the shot", "Change the amount in the cup first", `
          <p>For the two-cup filter, add the coffee gradually, level it, press lightly and clear the rim. Run both spouts into one cup. De’Longhi leaves the stopping point up to you. Turn the dial back to ON when you have enough.</p>
          <p>If you own a scale, try 12 g in and 24 g out once. That’s a convenient tasting experiment. If the coffee tastes sharp and concentrated, leave everything else alone and let the next cup run a few grams longer. If it finishes thin and dry, try a shorter pour.</p>
          <p>With a bag of preground coffee, that stopping point is the easiest adjustment available. The pressurized basket adds resistance of its own, so a handsome layer of foam tells you less than a sip does.</p>`],
        milk: ["Cappuccino", "A hundred grams of cold milk goes a long way", `
          <p>The ${cite(2, "cappuccino instructions")} start with about 100 g of refrigerator-cold milk. Leave room for it to expand. The sleeve draws air near the surface. Once the volume doubles, De’Longhi says to lower the frother deeper into the milk to finish heating, with 60°C as its guide.</p>
          <p>Pour a little at a time and taste before emptying the jug. You can easily add more. If you want just a thin skin of glossy milk for a flat white, I’d give the <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/delonghi-dedica-arte/">Dedica Arte</a> a closer look.</p>`],
        workflow: ["Two drinks", "Take both espresso orders before you steam", `
          <p>Pull the two coffees while the boiler is at brewing temperature. Then turn to steam, wait for the light and prepare the milk. De’Longhi recommends steam runs of up to 60 seconds and a maximum of three consecutive frothing sessions.</p>
          <p>If someone asks for a late espresso, put a container under the boiler outlet and follow the manual’s cooling step. Run water through until READY turns off, return to ON and wait for brewing readiness. That extra trip back down to coffee temperature is why I’d make the espresso drinker’s cup first.</p>`],
        build: ["Counter space", "A tall glass fits one level down", `
          <p>Lift out the drip tray and the glass can sit directly on the lower support. It’s a useful trick for an iced latte. Restore the tray before the next rinse.</p>
          <p>The plastic case keeps things compact, but check the cabinet above it. De’Longhi wants at least 15 cm of space overhead. You’ll also need access to the removable water tank.</p>`],
        features: ["Three filters", "The little paper pod earns its place at night", `
          <p>The one-cup filter takes about 7 g. The third filter accepts an ESE paper pod. If one person drinks decaf after dinner, a box of individually wrapped pods spares you an extra open bag and a grinder adjustment.</p>
          <p>The ${cite(7, "ECP family comparison")} helps explain the similar-looking machines. Some share a manual, yet the hot milk selector ring shown in the 3630 instructions is absent on the 3420. Use the ${cite(6, "3420 cleaning directions")} for the sleeve and nozzle after frothing.</p>`],
        value: ["What to buy", "How much would you spend to change the basket?", `
          <p>The ${cite(3, "US listing identifier")} matches the ECP3420. Check the carton against ${cite(1, "De’Longhi’s model page")} if a seller only calls it a 15 bar espresso machine. The ${cite(10, "Stilosa EC260BK")} is a different model. I’d take the less expensive complete kit if I only wanted an occasional short coffee with foam.</p>
          <p>The calculation changes if your shopping list already includes a deep single-wall basket, a handle to fit it and a tamper. The ${cite(11, "Breville Bambino")} comes ready for an 18 g dose. It also lets you save the pour size. Both machines benefit from an espresso grinder when you move to single-wall baskets.</p>`],
        comparisons: ["At a glance", "Three ways to start making cappuccinos", comparisonTablesHtml("De’Longhi ECP3420", models, "US comparisons checked December 15, 2026. Breville’s price applies to the BES450. Check De’Longhi model codes and the included filters before comparing offers.")],
        ownership: ["Accessories", "What can you keep when you buy a grinder?", `
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Two owners on changing baskets</h3><ul><li><strong>TubaDude114</strong> used a bottomless handle and IMS basket while their spouse kept using preground coffee in the original pressurized setup.</li><li><strong>Whole_Roof_2017</strong> found that a tamper sold as 51 mm didn’t fit the chosen IMS basket.</li></ul></aside>
          <p>The ${cite(9, "shared machine")} makes a good case for hanging on to the original handle. The ${cite(8, "fit problem")} is a reason to check the basket maker’s suggested tamper diameter and the handle’s locking tabs before ordering. Two households can tell you where to look for trouble, though they can’t tell you how common it is.</p>`],
        recommendations: ["Alternatives", "Which part of breakfast would you change?", recommendationCardsHtml([
          card("delonghi-stilosa", "De’Longhi Stilosa", "Lower starting cost", "Compare the complete EC260BK kit if you only plan to use ground coffee."),
          card("breville-bambino-bes450", "Breville Bambino", "Bigger basket", "Start with the 18 g recipe you see in many espresso guides."),
          card("delonghi-dedica-arte", "De’Longhi Dedica Arte", "Milk practice", "Try a slimmer machine with a wand that gives you more say over texture."),
          card("turin-legato-v2", "Turin Legato V2", "More control", "Choose a temperature setting and work with a 58 mm basket."),
        ])],
        faq: ["Practical questions", "Doses, pods and replacement parts", faqHtml(questions([
      ["Can I put 18 grams in the original double basket?","I’d start at 12 g. An 18 g dose adds half as much coffee again and may leave too little space above the puck. Follow the rating of any replacement basket separately."],
      ["Why does the manual give 7 g for one cup and 12 g for two?","It describes a level scoop in the single filter and two loosely filled scoops in the double. The different filters have separate recipes."],
      ["Why is my latte weak even with a full double basket?","First taste the coffee before adding milk. If the espresso tastes good, use less milk in the next drink. Running more water through the same grounds can leave a thinner base."],
      ["Does a 15 bar pump make stronger espresso?","That figure describes the pump’s maximum rating. The amount of coffee, how far you let it run and how much milk you add affect the strength you taste."],
      ["Will a 51 mm bottomless portafilter fit?","Diameter alone won’t tell you. Check the locking tabs, basket depth and the vendor’s ECP3420 compatibility list. A single-wall basket also needs a suitable grind."],
      ["Why doesn’t my frother have a hot milk switch?","De’Longhi shares instructions across several machines. The selector for hot milk without froth belongs to the ECP3630."],
    ]))],
      }),
      sources,
      finalTitle: "I’d spend the first few mornings with one small cup",
      finalVerdict: ["The ECP3420 makes sense if you’d like a short cappuccino with coffee you can buy already ground. Warm the handle, fill the double basket with 12 g and go easy on the milk.","If your usual order starts with an 18 g double, price the Bambino before you order a larger basket and a new handle for the De’Longhi."],
    },
    video: { ...review.video, note: "Tom shows how the supplied handle locks in, how he starts and stops a shot and how the frother behaves in a pitcher. Watch which basket he’s using when you compare recipes." },
  };
}

function evoClassic(review: Review): Review {
  const disclosure = "Coffeedant reviewed the original North American Classic Evo Pro using Gaggia’s manual, the 2023 launch record, Mark Prince’s First Look for CoffeeGeek, Lifestyle Lab’s video and owner accounts. We haven’t tested the machine or inspected the boiler in the current bundle.";
  const { sources, cite, sections, evaluation } = evidence(review, [
      ["Gaggia US Classic Evo manual","https://www.gaggia.com/app/uploads/2023/07/4219-465-10461-MANUAL-GAG.-CLASSIC-USA-Rev-00_New_Classic_Evo.pdf","Filter combinations, rocker switches, steaming, cleaning and returning to brew temperature."],
      ["Whole Latte Love’s EG1003 parts diagram","https://www.wholelattelove.com/collections/semi-automatic-espresso-machines/products/gaggia-classic-evo-pro-part-diagram-eg1003","A reference for identifying parts with a service shop."],
      ["Whole Latte Love on the 2023 North American Evo Pro","https://www.wholelattelove.com/blogs/reviews/introducing-the-gaggia-classic-evo-pro","August 2023 account of the nine-bar valve, group, portafilter and original boiler coating."],
      ["Mark Prince at CoffeeGeek","https://coffeegeek.com/reviews/firstlooks/gaggia-classic-evo-pro-espresso-machine-first-look/","His First Look covers the shot recipe, thermostat cycle, wand motion and clearance."],
      ["Lifestyle Lab’s 2023 Evo Pro review","https://www.youtube.com/watch?v=LSTzXjZ4fW0","Independent demonstration of the original machine and its controls."],
      ["Gaggia North America manuals","https://www.gaggia-na.com/pages/product-manuals","Look up the correct generation before operating a secondhand Classic."],
      ["Gaggia regional contacts","https://www.gaggia.com/contacts/","Find local support for a serial number or a service record."],
      ["Misenk0’s service question","https://www.reddit.com/r/gaggiaclassic/comments/1ikhxej/gaggia_classic_evo_pro_boilergate_any_fix_this_is/","One family’s description of visible particles and a request to a Czech service center."],
      ["An Amazon buyer’s North American support exchange","https://www.reddit.com/r/gaggiaclassic/comments/19dzwng/","A January 2024 report of an unlined replacement offer for one machine."],
      ["Gaggia North America Classic Pro E24","https://www.gaggia-na.com/products/gaggia-classic-pro","Current solid brass boiler model and its US price."],
      ["Gaggia’s brass boiler assembly","https://www.gaggia-na.com/products/gaggia-2024-brass-boiler-120-230v-gag-classic-assy-ga-642001010420","The manufacturer lists this assembly separately, with part number GA-642001010420."],
      ["Espresso Manual’s Classic generation guide","Secondary context on early coated and later aluminum Evo variants. It can’t identify a particular machine.","https://espressomanual.com/gaggia/classic-e24/"],
      ["Whole Latte Love’s US Profitec GO","https://www.wholelattelove.com/products/profitec-go-espresso-machine","Original 0.4 L single boiler, shot timer, case dimensions and US asking price."],
      ["Rancilio Silvia","https://www.ranciliogroupna.com/equipment/rancilio-silvia/","The classic single-boiler alternative for a buyer prioritizing espresso."],
    ]);
  const models: ComparisonInput[] = [
      {"name":"Classic Evo Pro","priceClass":"Check exact offer","quickDecision":"Buy with documentation and a real saving.","dimensions":"About 8 in wide","heating":"Aluminum at launch","coffeeSetup":"58 mm, manual stop","milkWorkflow":"Two-hole tip","bestFor":"Value with records"},
      {"name":"Classic Pro E24","href":"/espresso-machine/gaggia-classic-evo/","priceClass":"$549","quickDecision":"Get the brass boiler in a new Classic.","dimensions":"About 8 in wide","heating":"Brass","coffeeSetup":"58 mm, manual stop","milkWorkflow":"Manual steam","bestFor":"Familiar controls"},
      {"name":"Profitec GO","href":"/espresso-machine/profitec-go/","priceClass":"$1,099","quickDecision":"Set the brew temperature and see shot time.","dimensions":"8¼ in wide","heating":"0.4 L single boiler","coffeeSetup":"58 mm, shot timer","milkWorkflow":"Manual steam","bestFor":"Temperature adjustments"},
    ];
  return {
    ...review,
    updated: "2026-12-15",
    title: "Gaggia Classic Evo Pro Review – Which Boiler Is in That RI9380/46?",
    description: "The 2023 Gaggia Classic Evo Pro already had a brass group. Here’s how to check boiler history, get a steadier shot and weigh a used RI9380/46 against the E24.",
    verdictLabel: "Worth buying with a service history and a discount",
    verdict: "I’d buy a Classic Evo Pro if the seller can document the boiler and the price leaves room for service. The 2023 North American machine gives you a 58 mm handle and a nine-bar valve straight out of the box. Close to the price of a new E24, I’d take the E24.",
    assessment: "It takes a keen eye to spot the difference between a bargain Classic and one that could cost you more after a visit to the shop.",
    bestFor: ["An espresso drinker with a grinder and scale","A used buyer who can verify the service work","Someone happy to start each shot at the same point in the heating cycle"],
    avoidIf: ["The seller can’t identify the installed boiler","You’d like a digital temperature setting","Your breakfast order alternates between espresso and steamed milk"],
    pros: ["Nine-bar valve on the original North American version","Standard 58 mm format and a substantial stainless handle","A conventional steam tip lets you choose how much air to add","A three-way valve releases pressure after the shot"],
    cons: ["The boiler inside an older machine can be hard to identify","Shot timing takes attention to the thermostat light","The spouts leave little room for a scale and tall cup","One boiler needs cooling after milk"],
    author: { ...review.author, note: "I’d ask for the model plate and the service invoice before I asked for a video of a shot. A clean pour can’t tell me which boiler is in the case." },
    price: { ...review.price, msrp: "Check price", numeric: "", checked: "December 15, 2026", label: "US machine and coffee bundle", typical: "The Amazon listing pairs RI9380/46 with Lavazza Super Crema whole beans. Confirm boiler, condition and warranty with the seller." },
    links: [
      {"label":"Read the 2023 changes","href":"https://www.wholelattelove.com/blogs/reviews/introducing-the-gaggia-classic-evo-pro","note":"The original US group, portafilter and boiler.","primary":true},
      {"label":"Compare the new E24","href":"https://www.gaggia-na.com/products/gaggia-classic-pro","note":"Gaggia’s current brass boiler Classic.","primary":false},
    ],
    facts: facts([
      ["Reviewed version","2023 North American Classic Evo Pro RI9380/46"],
      ["Original boiler","Coated aluminum, one boiler for coffee and steam"],
      ["Group","Brass under a polished steel cover"],
      ["Portafilter","58 mm polished stainless steel"],
      ["Pressure control","North American nine-bar valve and three-way solenoid"],
      ["Brew controls","Thermostat, ready light and manual pump switch"],
      ["Milk","Traditional two-hole steam wand"],
      ["Water and waste","About 72 oz tank and 16 oz drip tray"],
      ["Case","About 8 × 9½ × 14¼ in, before knob and cord"],
      ["Amazon package","Machine and whole beans, grinder separate"],
    ]),
    quickAnswers: questions([
      ["Is this the E24?","The score covers the 2023 coated-aluminum Evo Pro. Gaggia specifies a solid brass boiler in the E24."],
      ["What does a brass group tell me?","The original Evo Pro already had one. The boiler is a separate part."],
      ["What’s in the US bundle?","The listing pairs RI9380/46 with Lavazza Super Crema whole beans. Plan for an espresso grinder."],
      ["Does it brew at nine bar?","The North American launch version has the nine-bar valve. Actual pressure depends in part on the coffee bed."],
      ["Can I set brew temperature?","The stock machine uses a thermostat and a ready light. You decide when to start the shot."],
      ["When would you buy one used?","With records for the boiler, a working brew and steam cycle and a meaningful saving over a new E24."],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["The nine-bar valve and 58 mm double basket give a capable grinder room to work. Shot timing still matters.", "Learn the brew light’s cycle before adjusting the grind again.", [1,3,4],
        ["Pressure","Whole Latte Love documented the revised valve on its US version.","Confirm the market before assuming an imported Classic has it."],
        ["Repeatability","CoffeeGeek found the point in the thermostat cycle affected the shot.","Start soon after the brew light comes back on."]],
      milk: ["The two-hole tip leaves texture in your hands. One boiler slows the next espresso.", "One cappuccino is easier to fit into a morning than a mixed round of orders.", [1,4,5],
        ["Wand movement","The wand swings through one plane.","Leave room for a tilted pitcher on the right."],
        ["Cooling","Gaggia describes flushing the group after steaming.","Make any straight shots before you heat the milk."]],
      workflow: ["Three switches make the sequence clear. You still manage every transition and the final drink weight.", "Check that your scale and favorite cup fit together.", [1,4,5],
        ["Scale","CoffeeGeek found little space below the spouts.","Test with a short cup."],
        ["Shot end","The center rocker controls the pump.","Stand by to stop at your chosen weight."]],
      build: ["The heavy handle and exposed brass group are appealing. The original coated boiler deserves an individual condition check.", "Ask a service shop to identify a replacement part from the invoice.", [2,3,7,11],
        ["Exterior","A steel cover surrounds the brass group.","A photo from below can identify the group only."],
        ["Inside","The boiler has its own service part number.","Match any repair invoice to the seller’s machine."]],
      features: ["A conventional basket, a pressurized option and the three-way valve cover the everyday essentials.", "A different machine makes more sense if you want to enter a temperature.", [1,3,6,13],
        ["Filters","The Crema Perfetta setup includes a small jet device.","Ask for it when buying a used set."],
        ["Thermostat","The light signals a heating cycle.","Compare the GO if you want a digital setting and timer."]],
      value: ["The new E24 gives a clear reference price. A service bill can consume the entire saving on an Evo.", "Include inspection costs before giving the seller a number.", [8,9,10,12],
        ["New alternative","Gaggia listed the E24 at $549 in the US.","Compare at the same tax and delivery terms."],
        ["Coverage","Owners describe different support experiences across markets.","Verify coverage for this serial number and buyer."]],
    }),
    article: {
      ...review.article,
      methodology: "<p>" + disclosure + "</p><p>" + "The score applies to the 2023 coated-boiler version. We compare later service options and the E24 separately. Owner reports can suggest questions for a seller, but they can’t establish how often a problem occurs." + "</p>",
      sections: sections({
        orientation: ["Generation guide", "A brass group can fool you", `
          <p>Look up under the front of a 2023 Gaggia Classic Evo Pro and you may see brass. That’s the brew group, where the handle locks in. The boiler sits above it. The ${cite(3, "original North American Evo Pro")} paired a brass group with a coated aluminum boiler.</p>
          <p>That distinction matters when a seller describes a Classic as having brass parts. The ${cite(10, "Classic Pro E24")} has a solid brass boiler. The two machines look similar enough that I’d want the model plate, original receipt and any service invoice before I priced one against the other.</p>
          <p>The Amazon US bundle names the RI9380/46 and includes Lavazza Super Crema whole beans. The listing title leaves the installed boiler open. Ask for that detail in writing, along with the machine’s condition and return terms.</p>`],
        setup: ["What’s in the box", "Check for the small piece under the basket", `
          <p>A secondhand Classic can arrive with a beautiful stainless steel handle and a tiny missing part that spoils the first morning. The pressurized Crema Perfetta filter needs the little frothing jet device underneath it. ${cite(1, "Gaggia’s manual")} shows both pieces and warns that the coffee can spray if you leave the insert out.</p>
          <p>If you have an espresso grinder, I’d start with the traditional double basket. Take out the Crema Perfetta basket and the insert together. Keep them in a drawer for preground coffee. The bag in the US bundle needs grinding whichever basket you use.</p>`],
        espresso: ["The first double", "Watch the light under the middle switch", `
          <p>The best part of the 2023 US update was a nine-bar pressure valve fitted at the factory. That leaves you free to learn the grinder and the thermostat. One can easily disguise a problem with the other.</p>
          <p>In ${cite(4, "CoffeeGeek’s First Look")}, Mark Prince used Social Coffee’s People’s Daily, dosing 18.5 g for a 45 g drink with a Baratza Sette 270Wi as his main grinder. Some shots came out sour when he ignored the heating cycle. He got better results by flushing until the light beneath the middle rocker went out, preparing the coffee and starting within a few seconds of the light returning.</p>
          <p>His recipe gives you a way to investigate a frustrating pair of shots. If yesterday’s sweet coffee tastes sharp today, try repeating the point in the heating cycle before you turn the grinder finer. Use a scale and stop the pump yourself at the same weight.</p>`],
        milk: ["Cappuccinos", "The pitcher needs room to move", `
          <p>The traditional two-hole steam tip lets you decide how much air to add. Prince found that the wand swung sideways but couldn’t angle freely toward the pitcher. Leave space on the right for your hand, the jug and the steam knob. ${cite(5, "Lifestyle Lab’s demonstration")} gives a good sense of the working space.</p>
          <p>For a cappuccino and an espresso, pull both coffees before turning on the steam switch. If you need coffee after steaming, Gaggia’s cooling routine calls for removing the handle and running a cup of water through the group. Wipe and purge the wand after each use.</p>`],
        workflow: ["Daily routine", "Try a scale under the spouts before you buy", `
          <p>The case measures about eight inches wide before the knob, but cup height can be the bigger constraint. CoffeeGeek found the standard spouts sit low over the tray. A thin scale and a squat cup make life easier. You can transfer the shot into a tall latte glass afterward.</p>
          <p>Once you stop the pump, the three-way valve releases pressure into the tray. That makes the next basket easier to prepare. It also means the tray collects water even when you haven’t spilled a drop.</p>`],
        build: ["Service records", "What counts as proof of a boiler change?", `
          <p>A useful work order identifies the machine, service date and part fitted. If it only says “boiler replaced,” ask the shop which assembly it used. The ${cite(2, "Evo parts drawing")} and ${cite(11, "Gaggia’s separately numbered brass boiler")} illustrate why the name of the component matters.</p>
          <p>${cite(12, "Later Evo histories")} also describe aluminum boilers without the original lining. A replacement described as uncoated doesn’t make the machine an E24. Check with ${cite(7, "regional support")} if the dates or parts don’t line up. I’d leave internal inspection to a qualified shop.</p>`],
        features: ["Controls", "What the E24 still asks you to do", `
          <p>You have three rockers for power, brewing and steam. The Classic lets you choose when to cut the shot but gives you no temperature readout. An E24 changes the boiler material and keeps the familiar manual controls.</p>
          <p>If you want to compare two temperature settings on the same light roast, I’d put that money toward the ${cite(13, "Profitec GO")}. If you enjoy timing the light and want another simple single boiler, the ${cite(14, "Rancilio Silvia")} belongs on your list.</p>`],
        value: ["Used prices", "How much is the service visit going to cost?", `
          <p>Gaggia North America listed a new E24 at $549 when we checked. Suppose someone offers you a used Evo for $400. That leaves a $149 gap before delivery, inspection or any needed work. The $400 is an example you can replace with your own offer.</p>
          <p>Ask a local technician for an inspection price and subtract it from the gap. Then ask what warranty or return window you would give up. A bag of beans wouldn’t persuade me to accept a deal that’s close either way.</p>`],
        comparisons: ["The alternatives", "Keep the switches or add a temperature setting?", comparisonTablesHtml("Gaggia Classic Evo Pro", models, "US prices checked December 15, 2026 at Gaggia North America and Whole Latte Love. The Evo Pro bundle includes coffee. Compare delivered machine prices and distinct warranty terms.")],
        ownership: ["Buying secondhand", "What the boiler reports can tell you", `
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Two owners who contacted support</h3><ul><li>In January 2024, a North American Amazon buyer with a September 2023 machine said Gaggia offered an unlined replacement after a serial number check. The owner hadn’t seen flakes.</li><li><strong>Misenk0</strong> described particles and a flow problem on a family member’s machine and contacted a Czech service center. The owner was unsure what caused the blockage.</li></ul></aside>
          <p>The ${cite(9, "North American exchange")} and ${cite(8, "Czech account")} concern different machines and support arrangements. They can’t establish a failure rate, an affected serial range or a remedy available today. If you find particles in the water, pause use and ask Gaggia or an authorized service center to inspect it.</p>
          <p>For a used purchase, ask for a demonstration from a cold start through brewing, steaming and another coffee. Match the unit to the ${cite(6, "correct regional instructions")}. That tells you how the switches and water path work today. Keep the service paperwork for the question a demo can’t answer.</p>`],
        recommendations: ["Other Classics and rivals", "What would you like to keep about the Evo?", recommendationCardsHtml([
          card("gaggia-classic-evo", "Gaggia Classic Pro E24", "Brass boiler", "Keep the Classic’s rocker switches with a documented factory brass boiler."),
          card("gaggia-classic-pro", "Gaggia Classic Pro", "Older generation", "Check the earlier machine if you’re shopping used and have its service history."),
          card("profitec-go", "Profitec GO", "Temperature control", "Use the digital controller and a built-in timer to dial in a new bag."),
          card("rancilio-silvia", "Rancilio Silvia", "Another manual choice", "Compare how a different single boiler and wand fit your kitchen."),
        ])],
        faq: ["Buyer questions", "Model names, replacement parts and the US bundle", faqHtml(questions([
      ["Does RI9380/46 guarantee a particular boiler?","It identifies the model in this listing. It can’t tell you whether someone has replaced the boiler. Ask the seller or service center to document the installed part."],
      ["Is the Classic Pro the same as the Evo Pro?","The name spans several generations. The 2023 North American Evo added the revised pressure valve, a stainless handle and a coated boiler. The E24 uses a solid brass boiler."],
      ["What was the Gaggia Evo Pro boiler issue?","Some owners reported particles in the water and questioned the original coating. There’s no reliable failure rate in those reports. If you see debris, pause use and contact Gaggia or an authorized technician with the serial number."],
      ["Can I use the Lavazza coffee in the bundle straight away?","It’s whole bean coffee. You’ll need to grind it first. A grinder with small espresso adjustments helps with the traditional basket."],
      ["Does the Evo Pro need a nine-bar modification?","The documented North American launch version already came with a nine-bar valve. Confirm the market and prior changes on any secondhand machine."],
      ["Would you upgrade a working Evo Pro to the E24?","If your unit has a documented boiler, makes good drinks and has no unresolved service issue, I’d keep it. The E24 still asks you to work around one boiler."],
    ]))],
      }),
      sources,
      finalTitle: "A documented Evo can still be a rewarding first Classic",
      finalVerdict: ["I like what the 2023 North American upgrade did for espresso. You can take the standard double basket, a good grinder and the factory valve straight to work. Pay attention to the brew light and you have a routine worth learning.","I’d want the same clarity about the boiler as I have about the valve. If the seller can’t provide it, or if the saving vanishes after an inspection, I’d spend the money on the E24."],
    },
    video: { ...review.video, note: "Lifestyle Lab demonstrates the 2023 controls and shot routine. Watch the room under the spouts and how the pitcher sits by the wand. The boiler in another machine needs its own records." },
  };
}

function musica(review: Review): Review {
  const disclosure = "Coffeedant assessed the US black-trim reservoir Musica using Simonelli’s documents, Espresso Outlet’s illustrated review, Arne Preuss’s assessment, Seattle Coffee Gear’s demonstration and owner accounts. We haven’t measured this machine’s output or steam performance.";
  const { sources, cite, sections, evaluation } = evidence(review, [
      ["Nuova Simonelli Musica","https://nuovasimonelli.com/machine/musica/","Standard and illuminated trim, water options, heat exchanger and case dimensions."],
      ["Simonelli USA Musica electrical diagram","https://www.simonelliusa.com/PDFs/Musica/Musica-Electrical-All.pdf#page=1","The manufacturer identifies the flow meter that supplies the brew control."],
      ["Musica operating manual","https://www.simonelliusa.com/PDFs/Musica/Musica-Manual-All.pdf","Sections 6 and 7 describe saving coffee doses, timing hot water and using the two outlets. The tank description says 2.3 L."],
      ["Musica brochure","https://www.simonelliusa.com/PDFs/Musica/Musica-Brochure-All.pdf","The brochure lists a 3 L reservoir, a 2 L copper boiler and volumetric dosing."],
      ["Simonelli USA Musica installation sheet","https://www.simonelliusa.com/PDFs/Musica/Musica-SpecSheet-All.pdf","US voltage range, power, receptacle and plumbed installation requirements."],
      ["Seattle Coffee Gear’s standard reservoir model","https://www.seattlecoffeegear.com/products/nuova-simonelli-musica-standard-version-black-lining","Black trim, the reservoir and plumbed price comparison and retailer warranty wording."],
      ["Espresso Outlet on the two water options","https://espressooutlet.com/blogs/news/nuova-simonelli-musica-in-depth-review","A retailer’s photos and account of the top hatch, temperature routine and manual steam lever."],
      ["Arne Preuss at Coffeeness","https://www.coffeeness.de/en/nuova-simonelli-musica-review/","His assessment of the angled handle, boiler gauge, steam control and included accessories."],
      ["Seattle Coffee Gear’s Crew Review","https://www.seattlecoffeegear.com/blogs/scg-blog/crew-review-nuova-simonelli-musica","The retailer’s impressions of steam power and the 58 mm portafilter."],
      ["Gail demonstrates the Musica","https://www.youtube.com/watch?v=iOMgcvGHm1s","Video accompanying the same Crew Review. Watch the hand movements at the wand."],
      ["Two Musica owners on shot weight","https://www.reddit.com/r/espresso/comments/16cgz9f/nuova_simonelli_musica_from_2020_for_560_would/","A discussion of a used machine includes results with coffee and a water-only rinse."],
      ["Simonelli USA Musica options and warranty","https://www.simonelliusa.com/musica?quantity=1","Regional water requirements, document links and warranty terms to clarify with the dealer."],
      ["Simonelli USA Oscar II","https://www.simonelliusa.com/Oscar-II","Timed single and double keys on the lower-priced alternative."],
      ["Musica parts book","https://www.simonelliusa.com/PDFs/Musica/Musica-PartsBook-Current.pdf","Exploded drawing for the later production series. Confirm year and water connection with service."],
      ["US Silvia Pro X specifications","https://www.ranciliogroupna.com/wp-content/uploads/2024/09/SPEC-HL_SPX.pdf","Two PID controls, simultaneous brewing and steaming, case width and depth."],
      ["Rancilio North America Silvia Pro X","https://www.ranciliogroupna.com/equipment/rancilio-silvia-pro-x/","US list price, brew timer and 58 mm baskets."],
      ["Lelit Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Brew duration controls and separate boilers for coffee and steam."],
      ["Oscar II manufacturer brochure","https://www.simonelliusa.com/PDFs/Oscar%20II/OscarII-Brochure-All.pdf","Heat exchanger, temperature-compensated group and timed controls."],
      ["Lelit MaraX PL62X","https://www.lelit.com/product/marax-pl62x/","Narrow body, three thermal settings and two operating modes."],
    ]);
  const models: ComparisonInput[] = [
      {"name":"Musica Reservoir","priceClass":"$2,950","quickDecision":"Save water volume for the coffee and time for the hot water.","dimensions":"32 cm wide","heating":"2 L heat exchanger","coffeeSetup":"58 mm, volume keys","milkWorkflow":"Steam lever","bestFor":"Repeat cappuccinos"},
      {"name":"Oscar II","href":"/espresso-machine/nuova-simonelli-oscar-ii/","priceClass":"$1,995","quickDecision":"Keep simultaneous steam and let a timer end the shot.","dimensions":"32 cm wide","heating":"2 L heat exchanger","coffeeSetup":"58 mm, timed keys","milkWorkflow":"Steam lever","bestFor":"Milk drinks for less"},
      {"name":"Silvia Pro X","href":"/espresso-machine/rancilio-silvia-pro-x/","priceClass":"$2,195","quickDecision":"Set brew temperature and stop on your scale.","dimensions":"About 10 in wide","heating":"Two PID boilers","coffeeSetup":"58 mm, manual stop","milkWorkflow":"Separate steam boiler","bestFor":"Changing coffees"},
    ];
  return {
    ...review,
    updated: "2026-12-15",
    title: "Nuova Simonelli Musica Review – What Does the Double Button Remember?",
    description: "The Musica saves water volume while the Oscar II saves time. Is that worth $955 more if you steam milk during every shot? A look at the US reservoir machine.",
    verdictLabel: "At its best with one coffee and a steady line of cappuccinos",
    verdict: "I’d choose the Musica for a kitchen that makes the same double several times each morning. It can stop the water while you finish the milk. If you weigh every shot and stop it by hand, I’d save the $955 difference we found and buy the Oscar II.",
    assessment: "The double key remembers how much water to deliver. Your scale still gets the last word on how much espresso made it to the cup.",
    bestFor: ["A household that keeps a favorite blend in the grinder","Someone who wants the shot to stop while both hands are busy with milk","A cappuccino drinker who also makes Americanos"],
    avoidIf: ["You change beans and recipes between shots","You want the machine to weigh espresso in the cup","You need a digital brew temperature setting"],
    pros: ["The coffee keys save a water dose with coffee in the basket","The lever puts strong steam within easy reach","A separate hot water outlet can remember a run time","Continuous delivery leaves room to experiment"],
    cons: ["The final drink weight can vary on the same key","No digital control of brew temperature","Top access can be awkward under cabinets","The Oscar II covers much of the same milk routine for less"],
    author: { ...review.author, note: "The easiest way to decide between the two Simonellis is to look at what your hands are doing when a double finishes." },
    price: { ...review.price, msrp: "Check price", numeric: "", checked: "December 15, 2026", label: "US standard reservoir version", typical: "Seattle Coffee Gear listed the black-trim reservoir machine at $2,950 on December 15, 2026. Confirm water supply and coverage with your seller." },
    links: [
      {"label":"Check the US reservoir model","href":"https://www.seattlecoffeegear.com/products/nuova-simonelli-musica-standard-version-black-lining","note":"Black lining with a refillable tank.","primary":true},
      {"label":"See the Musica options","href":"https://nuovasimonelli.com/machine/musica/","note":"Compare water connections and trim.","primary":false},
    ],
    facts: facts([
      ["Machine reviewed","US pour-over reservoir, standard black trim"],
      ["Coffee keys","Two programmable water volumes and continuous delivery"],
      ["Hot water","Separate timed outlet"],
      ["Brew system","Thermoregulated group and 2 L copper heat exchanger boiler"],
      ["Portafilter","58 mm with angled handle"],
      ["Steam","Articulated wand and push-pull lever"],
      ["Pre-infusion","Selectable, approximately three seconds"],
      ["Water tank","Manual says 2.3 L, brochure says 3 L"],
      ["Dimensions","32 W × 40 D × 43 H cm, about 20 kg"],
      ["Power","110–125 V, 1,200 W, 10 A, NEMA 5-15"],
    ]),
    quickAnswers: questions([
      ["Will the double key stop at 36 g?","It measures water volume. Check the finished espresso on a scale if you want a particular weight."],
      ["How does the Oscar II differ?","Its keys save time. The Musica measures water and adds a dedicated hot water outlet."],
      ["Can I steam while brewing?","Yes. The heat exchanger lets you use the wand as the coffee pours."],
      ["Can I pour hot water during a shot?","No. The manual calls for those two deliveries to run separately."],
      ["What does the gauge show?","Boiler pressure. You can’t read brew temperature or pressure at the coffee from that dial."],
      ["Does pour-over mean I can plumb it later?","It means you fill a tank from above. Buy the direct-connect version if you want a water line."],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["A 58 mm basket and optional pre-infusion give you a useful starting point. Water metering can’t account for every change in the puck.", "Keep a scale handy when opening a fresh bag.", [2,3,4,8],
        ["Brew volume","A flow meter tracks water in the machine.","Check finished shot weight after a grind change."],
        ["Pre-infusion","The manual describes a roughly three-second option.","Choose it before saving your coffee dose."]],
      milk: ["The boiler supplies steam while the group brews. A short lever movement opens the wand.", "The saved espresso stop is most useful when you’re busy with a pitcher.", [7,8,9,10],
        ["Steam control","Preuss describes a short range of lever travel.","Practice with a familiar amount of milk."],
        ["Simultaneous use","Seattle Coffee Gear demonstrates the steam system on a working machine.","Learn the two steps separately, then overlap them."]],
      workflow: ["Two programmed coffee stops and a timed water outlet save attention during familiar orders.", "You can make the milk during a shot but have to wait to add hot water.", [3,4,7],
        ["Coffee keys","The single and double positions store separate quantities.","Save the two recipes you make most."],
        ["Americano","The hot water outlet runs after or before the coffee.","Program it with your usual mug."]],
      build: ["A substantial case and copper boiler ask for real counter space and access from above.", "Check the hatch with a cabinet and cups above it.", [1,4,5,7,14],
        ["Placement","The case stands 43 cm tall before you open the hatch.","Leave space to lift out the reservoir."],
        ["Water supply","Tank and plumbed versions use different connections.","Take the exact model to an installer before ordering."]],
      features: ["Shot volume, hot water time and an optional soak cover common recipes. The gauge reads boiler pressure.", "Consider a dual boiler if you adjust brew temperature between beans.", [2,3,7,8,15],
        ["Gauge","Steam boiler pressure is visible on the front.","Keep your idle routine consistent."],
        ["Keypad","The manual lists nine light levels and a programming lock.","Set the brightness and protect your recipes in a shared kitchen."]],
      value: ["At one US dealer the Musica cost $955 more than the Oscar II. Both can steam through a shot.", "Buy the Musica when you would use the volume keys and water outlet every day.", [6,13,16,18],
        ["Oscar II","The less expensive Simonelli saves seconds.","Choose it if you normally finish the shot yourself."],
        ["Silvia Pro X","Separate boilers and digital temperature control cost less in the US comparison.","Choose it for temperature experiments."]],
    }),
    article: {
      ...review.article,
      methodology: "<p>" + disclosure + "</p><p>" + "The price comparison uses one US retailer for both Simonellis on December 15, 2026. The owners’ drink weights illustrate the difference between metering water and weighing coffee. They don’t establish a tolerance for every Musica." + "</p>",
      sections: sections({
        orientation: ["The price difference", "What does another $955 buy at the coffee bar?", `
          <p>Seattle Coffee Gear listed the black-trim ${cite(6, "Musica Reservoir at $2,950 and the Oscar II at $1,995")}. Both can steam milk while espresso pours. Both have buttons for one or two cups. Their difference starts to matter when you give the grinder a small turn.</p>
          <p>The ${cite(13, "Oscar II")} repeats a number of seconds. A finer grind can slow the coffee enough that the same time leaves you with a shorter drink. The Musica uses a ${cite(2, "flow meter")} to track water. It can take longer to deliver that dose if the shot slows down. Neither machine knows what the cup weighs.</p>
          <p>For someone who makes three cappuccinos before breakfast, that distinction buys a few useful moments to pay attention to the milk. For someone who already leans over a scale to end every shot, it’s an expensive convenience to leave unused.</p>`],
        setup: ["The first bag", "Save a double with coffee in the basket", `
          <p>Start on continuous delivery with the 58 mm double basket. Weigh a dose that fits it, put the cup on a scale and stop at a yield you like. If 18 g in and 36 g out tastes good with your coffee, use that as your reference.</p>
          <p>Now prepare a fresh basket. Following ${cite(3, "sections 6.1 and 6.2 of the manual")}, hold the continuous key for five seconds until the delivery lights flash. Start with the double key and press it again at the desired amount. Exit programming and weigh the next two doubles.</p>
          <p>You could catch the same amount of plain water in an empty cup much faster. The trouble is that you’d leave the coffee out of the very routine you’re trying to save.</p>`],
        espresso: ["Cup weight", "Where did the last few grams go?", `
          <p>Some water stays in the bed of coffee. Change the amount of dry coffee, the grind or how the puck sits in the basket and the scale can give you a different answer even though the meter has done its job. Keep the basket and dose steady while you find out what changed.</p>
          <p>The Musica also lets you switch on a short pre-infusion of about three seconds. Decide whether you like that initial wetting before programming the keys. I’d leave one key set for the house blend and use continuous delivery when someone opens a bag of decaf.</p>
          <p>Watch the first coffee after a long pause. ${cite(8, "Arne Preuss at Coffeeness")} expects the heated group to reduce the need for a cooling flush. ${cite(7, "Espresso Outlet")} draws attention to the idle routine. I’d compare that first cup with the next using the same dose and follow the instructions for your machine before adopting anyone else’s flush time.</p>`],
        milk: ["Steaming", "The shot can finish while you’re watching the swirl", `
          <p>A 2 L copper boiler supplies the steam. Brew water passes through a heat exchanger in that boiler, so you can start a shot and reach straight for the steam lever. ${cite(9, "Seattle Coffee Gear’s crew")} liked the amount of power available. In ${cite(10, "Gail’s demonstration")} the short movement of the lever is worth watching.</p>
          <p>Preuss describes some room to vary the steam over a fairly short travel. Get to know the lever with a familiar pitcher and milk quantity before trying to split your attention. Purge condensation first, close the steam before lifting the tip out, then wipe and purge the wand.</p>`],
        workflow: ["Americanos", "The water button keeps time", `
          <p>Here’s a second reason to pay for the Musica. You can teach the separate hot water outlet how long to run for your usual mug. A setting of zero seconds means it will keep running until you stop it. The ${cite(3, "standard coffee doses")} work differently again, with 40 cc and 60 cc listed for the two keys.</p>
          <p>The order matters. The machine can steam while coffee flows, but the manual rules out dispensing hot water and coffee together. I’d dispense the water first, then pull the double into the mug.</p>`],
        build: ["Choosing a version", "Can you open the hatch under your cabinets?", `
          <p>The US Amazon listing calls this version a pour-over with black lining. That means you fill it from above. ${cite(1, "Nuova Simonelli")} gives a height of 43 cm and a depth of 40 cm. Leave room to lift the tank behind the cup shelf. Espresso Outlet’s photos show how a row of cups can get in the way.</p>
          <p>The ${cite(4, "brochure")} gives the reservoir as 3 L. The ${cite(3, "US manual")} says 2.3 L. Until the dealer confirms your particular tank, I’d plan refills around the smaller figure. These numbers refer to the removable water tank, separate from the boiler.</p>
          <p>The ${cite(5, "US installation sheet")} specifies 110 to 125 V, 1,200 W and a NEMA 5-15 receptacle. Choose the direct-connect version up front if you need a permanent water line. The Lux lights are a separate trim choice.</p>`],
        features: ["Front panel", "What the gauge can’t tell you", `
          <p>The dial reports boiler pressure. It can’t tell you what temperature the coffee sees. Leaving the machine idle for half an hour and making two shots a minute apart are different conditions even if the dial looks familiar.</p>
          <p>Among the less obvious controls are nine keypad brightness levels and a lock for dose programming. The lock is especially useful in a shared kitchen where a long button press might undo someone else’s carefully saved double.</p>`],
        value: ["Other machines", "What if you care more about temperature?", `
          <p>The ${cite(18, "Oscar II’s heat exchanger")} already covers the busy part of cappuccino duty. I’d take the Musica if I also made Americanos and wanted a water dose to carry over between rounds. Otherwise the gap in price would buy a serious grinder.</p>
          <p>For straight espresso, ${cite(16, "Rancilio North America")} listed the Silvia Pro X at $2,195. Its ${cite(15, "two temperature controllers")} let you change brew temperature independently. The ${cite(17, "Lelit Elizabeth")} saves brew time on a dual boiler, while the ${cite(19, "MaraX")} fits a narrower counter.</p>`],
        comparisons: ["US prices", "Three machines that steam during a shot", comparisonTablesHtml("Nuova Simonelli Musica", models, "Prices checked December 15, 2026. Seattle Coffee Gear listed both Simonellis. Rancilio North America supplied the Silvia Pro X comparison. The plumbed Musica was a separate $3,150 listing.")],
        ownership: ["Living with the buttons", "What would you test on a used Musica?", `
          <aside class="review-community-evidence" aria-labelledby="musica-owner-title"><h3 id="musica-owner-title">Two owners compared the weights in their cups</h3><ul><li><strong>DetectiveAncient140</strong> reported a water-only rinse within about 3 g of the target, then described doubles weighing 36 g and 42 g with coffee in the basket.</li><li><strong>KenLama</strong> liked the espresso and steam on a used Musica but saw shots weigh 36 g, 42 g and 29 g on the programmed setting.</li></ul></aside>
          <p>These ${cite(11, "reports from one discussion")} leave the cause open. Ask the seller to show consecutive shots with the same beans, basket and dose. Weigh the drinks and taste them. A water-only demonstration misses the part you’re buying the machine to do.</p>
          <p>Ask about water treatment and service history. Use the ${cite(14, "parts book")} to check the version with a technician. For a new purchase, ${cite(12, "Simonelli USA")} describes two years of manufacturer coverage while Seattle Coffee Gear lists one year. Get your seller’s terms and water requirements in writing.</p>`],
        recommendations: ["Alternatives", "Which control would you use every morning?", recommendationCardsHtml([
          card("nuova-simonelli-oscar-ii", "Nuova Simonelli Oscar II", "Timed stop", "Keep the steam lever and swap water metering for a timer."),
          card("rancilio-silvia-pro-x", "Rancilio Silvia Pro X", "Two temperatures", "Change brew temperature between bags while the steam boiler stays hot."),
          card("lelit-elizabeth", "Lelit Elizabeth", "Timed dual boiler", "Save brew duration and steam while the shot runs."),
          card("lelit-mara-x", "Lelit MaraX", "Narrower case", "Use the lever and temperature modes if the Musica won’t fit."),
        ])],
        faq: ["Buyer questions", "Volumes, times and water connections", faqHtml(questions([
      ["Can the Musica remember my 18 g in, 36 g out recipe?","Use that recipe when setting the key, then check the next few pours. It remembers water delivery. You weigh the dry coffee and the drink yourself."],
      ["What are the factory coffee doses?","The manual lists standard settings of 40 cc and 60 cc. Those figures describe programmed volumes and can’t guarantee 40 g and 60 g of espresso."],
      ["Why won’t hot water stop automatically?","A setting of zero seconds means continuous delivery. Program the water key for your mug using section 6.3 of the manual."],
      ["What does the Musica Lux add?","The Lux or LED version has illuminated trim. Check tank versus direct connection separately. This review covers the standard black-trim tank model."],
      ["Does the Musica have a PID for brew temperature?","The reviewed machine uses a heat exchanger with a pressure-controlled boiler. There’s no front-panel brew temperature setting."],
      ["Is the Musica worth more than the Oscar II?","I’d pay extra for frequent milk drinks with a saved water dose and for regular use of the separate hot water outlet. If steam power is the attraction, start with the Oscar II."],
    ]))],
      }),
      sources,
      finalTitle: "Would you let the double button finish the shot?",
      finalVerdict: ["The Musica earns its place when you can press a coffee key, pick up the pitcher and concentrate on pouring a good cappuccino. Once you’ve checked that recipe with a scale, a run of the same drinks is exactly where the controls help.","If you’d keep a finger over the stop button anyway, the Oscar II offers much of the same pleasure at the wand. That leaves a substantial part of the budget for the grinder."],
    },
    video: { ...review.video, note: "Watch how Gail moves from the brew buttons to the steam lever in Seattle Coffee Gear’s Crew Review. The demonstration shows why the automatic stop helps when your hands are busy." },
  };
}

export function applyManual11(review: Review): Review {
  if (review.slug === path("delonghi-ecp3420")) return ecp3420(review);
  if (review.slug === path("gaggia-classic-evo-pro")) return evoClassic(review);
  if (review.slug === path("nuova-simonelli-musica")) return musica(review);
  return review;
}
