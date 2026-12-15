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


export function applyLegato08(review: Review): Review {
  if (review.slug !== path('turin-legato-v2')) return review;
  const disclosure = "Coffeedant hasn’t used a Legato V2. I checked the 120 V manual against both US sales pages, then compared Kaffeemacher’s European AVX measurements with Coffee Kev’s UK Apex trials and three owner accounts.";
  const { sources, cite, sections, evaluation } = evidence(review, [
    ["Turin Grinders US Legato V2 PID","https://www.turingrinders.com/products/turin%E2%84%A2-legato%E2%84%A2-v2-espresso-machine","Stainless SKU TCRM3007LSS-100, 120 V supply, adjustable flow, tank, current box list and heat-up estimate."],
    ["Benjamin Hohlmann at Kaffeemacher","https://kaffeemacher.ch/en/blogs/kaffeewissen/avx-db1-hero-x-test","January 2026. Purchased AVX DB1 Hero X. Includes Scace 2 readings, a second flush, pre-infusion behavior and a 300 mL milk test."],
    ["Coffee Kev’s Apex V2 review","https://coffeeblog.co.uk/mii-coffee-apex-v2-review/","UK 220 V sample. Pre-wetting, heat-up, clearance and multiple 170 mL milk trials."],
    ["Coffee Kev’s V2 comparison on video","https://www.youtube.com/watch?v=cYtvsYuFgxM","The related MiiCoffee machine and Turin design discussed together. Same reviewer as the written account."],
    ["Lance Hedrick on the Legato and Apex V2","https://www.youtube.com/watch?v=UN0Qs7zSGk8","Video comparison with the Gaggia Classic Pro. Check the current US package separately."],
    ["Turin warranty terms","https://www.turingrinders.com/pages/warranty-terms","US seller eligibility, packing and shipping conditions for a covered claim."],
    ["Turin direct returns","https://www.turingrinders.com/policies/refund-policy","Packaging, condition and possible fees apply to a direct return. Check marketplace terms separately."],
    ["First week with a Legato V2","https://www.reddit.com/r/espresso/comments/1g52s0w/turin_legato_v2_1_week_review/","One owner’s display reading after about seven minutes. The original poster’s account has since been deleted."],
    ["Dachshund-longboi on pressure buildup","https://www.reddit.com/r/espresso/comments/1qtellg/pressure_issues_with_new_machine_turin_legatto_v2/","Two attempts with the same blind disc and a follow-up about support and later shots."],
    ["AlephByte and Espresso Outlet on a return","https://www.reddit.com/r/espresso/comments/1s3jydk/experience_with_turin_grindersespresso_outlet/","A purchase through another retailer, the owner’s follow-up and the importer’s response in the same thread."],
    ["Turin Legato V2 US owner’s manual","https://cdn.shopify.com/s/files/1/0564/3288/5835/files/Turin-Legato-V2-User-Manual.pdf?v=1796336324","Espresso Outlet’s G3007Z, 120 V. Pages 3–6 cover shot modes, steam and settings. Pages 7–11 cover care and diagnostics."],
    ["Espresso Outlet’s US Legato V2 package","https://espressooutlet.com/products/turin-legato-espresso-machine","Tamper and backflush supplies differ from Turin’s list. Includes the V2 manual and US warranty information."],
    ["Espresso Outlet on the V2 changes","https://espressooutlet.com/blogs/news/turin-legato-v2","Pressure limit, separate temperature controls and what changed from the original Legato."],
    ["Gemilai Ele G3028A US specifications","https://www.gemilai.com/products/g3028a-espresso-machine","Machine-only configuration. Two steam modes, milk temperature probe, heating system and price."],
    ["Profitec GO fast heat-up instructions","https://links.imagerelay.com/cdn/2615/ql/65d2739f6f3b4c91a2bf1b4bce0a097c/Profitec-GO-Espresso-Machine_FLU-Fast-Heat-Up.pdf#page=3","English page for the original GO with the FLU prompt. Timing changes with voltage."],
    ["Whole Latte Love’s US Profitec GO","https://www.wholelattelove.com/products/profitec-go-espresso-machine","Original 0.4 L single boiler, shot timer, case dimensions and US asking price."],
    ["Breville US Bambino BES450","https://www.breville.com/en-us/product/bes450","ThermoJet startup and 54 mm portafilter."],
    ["Rancilio Group North America Silvia Pro X","https://www.ranciliogroupna.com/equipment/rancilio-silvia-pro-x/","Independent boilers, PID controls and brewing with the steam wand running."],
  ]);
  const models: ComparisonInput[] = [
    { name: "Turin Legato V2", priceClass: "$479", quickDecision: "Set a soak time, then watch the scale for your cutoff.", dimensions: "14.625 in high", heating: "550 mL boiler and steam thermoblock", coffeeSetup: "58 mm, timed or manual", milkWorkflow: "Turn the steam knob yourself", bestFor: "Dialing in one coffee several ways" },
    { name: "Gemilai Ele G3028A", priceClass: "$699.99", quickDecision: "Let the wand stop at a chosen milk temperature.", dimensions: "14.8 in high", heating: "550 mL boiler and steam thermoblock", coffeeSetup: "58 mm, adjustable wetting and pause", milkWorkflow: "Automatic or manual steam", bestFor: "Sharing lattes with a less confident steamer" },
    { name: "Profitec GO", href: path("profitec-go"), priceClass: "$1,099", quickDecision: "Follow a guided warm-up and make mostly straight espresso.", dimensions: "14.9 in high", heating: "400 mL brass boiler", coffeeSetup: "58 mm, PID and shot timer", milkWorkflow: "Switch the boiler to steam mode", bestFor: "An espresso before work, milk now and then" },
  ];
  return {
    ...review,
    updated: '2026-12-15',
    title: "Turin Legato V2 Review – The Manual Button Skips Pre-Infusion",
    description: "The US Legato V2 lets you stop a timed shot early. See how to keep the pre-soak, what the PID tells you and when the Gemilai Ele or Profitec GO makes sense.",
    verdictLabel: "Use Automatic to keep the soak and still stop by hand",
    verdict: "If you weigh every espresso, the obvious button on the Turin Legato V2 is the one with the little hand. That button ignores both of your pre-infusion settings. I’d buy the V2 to experiment with how long the coffee sits wet before the shot gets going. Start with the plain cup button and press it again when the scale says you’re done. If the part you’d really like to automate is steaming the milk, I’d spend the extra on the Gemilai Ele.",
    assessment: "Two separate timers make it easy to try a longer soak without sending more water through the coffee first. The scale still has a job.",
    author: { ...review.author, note: "I went back to the button diagrams in the US manual because the V2 offers two ways to end a shot by hand. Only one keeps the soak." },
    price: { ...review.price, label: "US stainless Legato V2", msrp: "Check price", numeric: "", typical: "Check the shipping date for the selected color. Turin lists preorder batches separately.", checked: "December 15, 2026" },
    links: [
      { label: "Check the stainless Legato V2", href: sources[0].href, note: "Select Stainless and confirm TCRM3007LSS-100, 120 V and box contents.", primary: true },
      { label: "Read the US V2 manual", href: sources[10].href, note: "See the button guide on page 3 and the settings on page 6." },
    ],
    facts: facts([
      ["US selection", "Stainless TCRM3007LSS-100, 120 V"],
      ["Body", "8.75 in wide × 12.5 in deep × 14.625 in high, excluding the handle"],
      ["Heating", "550 mL stainless brew boiler and a separate steam thermoblock"],
      ["Reservoir", "1.7 L removable tank at the rear"],
      ["Portafilter", "58 mm, two spouts, single and double baskets"],
      ["Temperature control", "Independent brew and steam PID settings in °C"],
      ["Pre-infusion", "Two stages of 0–10 seconds each in Automatic"],
      ["Pressure and flow", "Adjustable overpressure valve and a separate flow screw"],
    ]),
    quickAnswers: questions([
      ["Does Manual remember the soak?", "Manual bypasses it. Switch back to Automatic to use the saved wetting and pause times."],
      ["Will it stop at 36 g?", "You can stop it there yourself. Automatic remembers seconds, so its final yield can drift when you change the grind."],
      ["What does 95 on the display mean?", "It’s the factory brew setting in Celsius. Water reaching the grounds can be cooler while the group warms."],
      ["Does it have two boilers?", "One boiler supplies the group. A thermoblock heats water for the wand separately."],
      ["Can I steam during the shot?", "The US G3007Z manual says yes. It recommends brewing first so you can follow the scale."],
      ["Is the tamper included?", "Turin Grinders leaves it out. Espresso Outlet lists one. Check your seller’s package before ordering a 58 mm tamper."],
    ]),
    bestFor: ["A scale user curious about pre-infusion", "A narrow counter with room to lift the rear tank", "Someone who likes working a manual wand between shots"],
    avoidIf: ["You’d like the machine to weigh each pour", "You need the wand to stop at a chosen milk temperature", "You plan to brew the moment you switch on"],
    pros: ["Wetting time and rest time can change independently.", "The cup button accepts an early stop.", "Steam has its own heat setting."],
    cons: ["Changing brew buttons can change your recipe.", "The first hot boiler reading leaves some metal still warming.", "The US sellers disagree about two useful accessories."],
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso: ["Temperature control helps most once the group is warm.", "Compare the first two cups before changing the setpoint.", [1,2,3,11],
        ["First pour", "The related AVX gained over 5°C on its first reading with a second flush.", "Try a longer warm-up if only the first shot tastes sharp."],
        ["Repeated pours", "Kaffeemacher saw less than 0.1°C between AVX shots three through five.", "Later results can hide a cold start."]],
      milk: ["A separate heater lets the brew boiler stay at its espresso setting.", "Take your hand off the brew button before picking up the pitcher if you weigh shots.", [1,2,3,11,14],
        ["One drink", "Coffee Kev found steady steam on an Apex V2.", "His smaller pitcher took about 40 seconds."],
        ["Milk temperature", "The Turin knob leaves the stopping point to you.", "Gemilai’s Ele offers a probe in the wand."]],
      workflow: ["The hand icon changes the start of the shot as well as the finish.", "Pick your button before comparing two recipes.", [11,12],
        ["Tap", "A second tap ends Automatic early.", "Weigh the drink and leave the saved time alone."],
        ["Hold", "Programming measures the entire cycle.", "Allow for both wetting and rest time."]],
      build: ["The narrow case puts the reservoir behind the warming tray.", "Check that your cabinet leaves enough access to refill it.", [1,3,6,11,12],
        ["Clearance", "The box includes a two-spout handle.", "Allow for a scale under the cup and space to swing the handle."],
        ["Support", "The importer limits coverage to authorized purchases.", "Check which business is selling the unit."]],
      features: ["Separate temperature and soak controls reward small recipe changes.", "Keep a note of the values you liked before experimenting.", [1,2,3,11,13],
        ["H settings", "The two heaters have independent ranges.", "Change steam strength without raising the brew setting."],
        ["P settings", "The pump runs for P-1 and pauses for P-2.", "Try changing the pause alone."]],
      value: ["The Turin was the least expensive of the three US listings checked.", "Price the missing tools before spending the difference.", [1,6,7,12,14,16],
        ["Milk", "The Ele adds a temperature probe.", "Its premium pays for a task a confident steamer can do by feel."],
        ["Espresso", "The original GO provides an explicit flush prompt.", "Consider it if you want a guided start and seldom steam."]],
    }),
    article: {
      ...review.article,
      methodology: '<p>' + disclosure + '</p><p>Benjamin Hohlmann’s team used a measuring portafilter on the AVX. Coffee Kev timed milk on the Apex V2. Neither test establishes the US machine’s first-shot temperature or its steaming time. Where controls differ, the US G3007Z manual guides this review.</p>',
      sections: sections({
        orientation: ["The two cup buttons", "Want a 36 g shot with a soak? Start on Automatic.", `
          <p>Say you have 18 g of coffee in the basket and want 36 g in the cup. Your favorite shot usually takes 30 seconds. On the US Legato V2, the ${cite(11, "factory Automatic program")} ends at 25 seconds. That’s an awkward time for the pump to quit while the scale is still climbing.</p>
          <p>Save a little more time than you usually need. Tap the plain cup button to start. You’ll hear the pump run briefly, go quiet while the grounds soak, then start again. Press that same button a second time to finish early. Allow for the last drips.</p>
          <p>The button with the hand is handy for a different reason. You can skip the soak for one espresso without erasing the recipe you just saved.</p>`],
        setup: ["US version", "Which Legato does the manual describe?", `
          <p>Look for the V2 name, an accessible pressure adjustment and the two pre-infusion settings. ${cite(1, "Turin Grinders")} calls the stainless US selection <strong>TCRM3007LSS-100</strong>. ${cite(12, "Espresso Outlet")} links a 120 V manual marked G3007Z. Its cover says 1,450 W, while the sales pages say 1,500 W. Use the rating plate on the machine for its electrical requirements.</p>
          <p>Before filling the rear tank, check the water. The manual specifies hardness of 50 ppm or less and advises against distilled water. Follow page 2 for the initial fill and rinse. Wait for both coffee lights to stay on, then give the handle and cup time to warm.</p>`],
        espresso: ["PID and warm-up", "Why taste the second espresso before changing the PID?", `
          <p>Five minutes is Turin’s estimate for heating up. Coffee Kev saw just under five on a ${cite(3, "220 V MiiCoffee Apex V2")} in the UK. Neither figure tells you what temperature the coffee will see on the first pour.</p>
          <p>${cite(2, "Benjamin Hohlmann’s team at Kaffeemacher")} bought a European AVX DB1 Hero X, a relative of the Legato. After 15 minutes and a flush through the handle, their Scace 2 measuring portafilter read <strong>87.65°C on shot one and 93.09°C on shot two</strong>. By shots three through five it was holding close to 94.5°C.</p>
          <p>They tried a 25-second flush, paused for 10–15 seconds and flushed again for 5–10 seconds. The first reading rose to 93.07°C. That’s close to what the <em>second</em> shot had been before.</p>
          <p>I’d borrow the comparison. If the second espresso tastes sweeter at the same dose and yield, allow more warm-up time tomorrow. Raising the brew setting to fix the first cup might spoil the second. We don’t have a matching temperature series for the 120 V Turin.</p>`],
        milk: ["Steam and espresso", "Can the US V2 brew and steam together?", `
          <p>Yes, according to page 5 of the ${cite(11, "120 V owner’s manual")}. It recommends pulling the espresso first. That gives you a free hand to stop the shot, and a separate thermoblock means you can leave the brew boiler at espresso temperature.</p>
          <p>Kaffeemacher could only do those jobs in sequence on the single-pump AVX. If you count on doing both for a round of cappuccinos, ask for a demonstration on the US version you’re buying.</p>
          <p>How long might one pitcher take? Coffee Kev timed 170 mL to 60°C in about 38–40 seconds on the Apex V2. Kaffeemacher took about a minute to bring 300 mL from 6°C to 60°C on the AVX. The larger drink accounts for a good deal of extra work. Neither test timed the US wand.</p>`],
        workflow: ["Programming", "Where do the wetting seconds go?", `
          <p>Into the total. At the factory settings, two seconds of wetting and a two-second pause use four of the 25 seconds on the clock. That leaves about 21 seconds after the pump restarts. Stretch the pause to eight seconds and you’re down to about 15. A smaller drink could simply mean you ran out of time.</p>
          <p>To change those settings on the warm, idle machine, hold minus for about three seconds. Choose <strong>P-1</strong> for wetting or <strong>P-2</strong> for the pause. Adjust the flashing number, then leave it alone for about five seconds to save.</p>
          <p>To save a longer total, prepare a shot and hold Automatic. Keep holding through the pause and release at the total you want. Page 6 gives a range of 10–120 seconds. On the next shot, a brief tap runs that program.</p>`],
        build: ["Counter fit", "Will your usual cup fit above a scale?", `
          <p>Turin’s 12.5-inch depth ends at the case. The double-spout handle projects beyond it and takes up room below the group. Coffee Kev found the space tight on his Apex, so I’d ask for one measurement before buying a tall mug. How far is it from the tray to the bottom of the spouts?</p>
          <p>Measure the mug on your scale and leave room to slide it out. Behind the machine, make sure you can reach the reservoir without dragging the whole setup forward. That matters more on a morning when you’re flushing twice.</p>`],
        features: ["Pressure and temperature", "Which setting should you leave alone first?", `
          <p>I’d leave the pressure valve where it is while learning the buttons. The ${cite(13, "V2 pressure adjustment")} limits how high pressure can climb. It can’t slow down an espresso that’s pouring too quickly through a coarse grind. The separate flow screw changes how much water the group delivers.</p>
          <p>For temperature, hold plus to get to H-1 for coffee or H-2 for steam. The US manual gives 80–102°C for the boiler and 135–147°C for the thermoblock. The latter is a heater setting. You still decide when the milk is hot enough.</p>
          <p>Coffee Kev liked the way pre-wetting worked on his Apex V2. Hohlmann found liquid draining into the tray during the pause on his AVX. An adjustable pause can work exactly as programmed and still let liquid escape. Taste a shot from each button before deciding the extra step earns its place.</p>`],
        value: ["US prices", "Is the Gemilai Ele worth another $221?", `
          <p>On December 15, 2026, Turin Grinders showed $479 for stainless and ${cite(14, "Gemilai")} showed $699.99 for the Ele G3028A alone. Both have a 550 mL brew boiler and a steam thermoblock. The Ele has a temperature probe in its wand. In automatic steam mode it can stop at your chosen milk temperature. I’d pay for that if two people make lattes and only one likes steaming.</p>
          <p>Mostly espresso? ${cite(16, "Whole Latte Love")} showed $1,099 for the original <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/profitec-go/">Profitec GO</a>. Its ${cite(15, "120 V fast heat-up guide")} gives you a cue the Turin lacks. At about eight and a half minutes, depending on the starting temperature, the display asks for a flush. After about ten seconds it tells you when to stop. I like the clear signal, though you’ll switch its single boiler to steam mode for every cappuccino.</p>
          <p>There’s a smaller difference worth settling before checkout. Turin Grinders lists backflush powder and excludes a tamper. Espresso Outlet lists a tamper and excludes the powder. Ask for the packing list and put the grinder and scale in the budget either way.</p>`],
        ownership: ["Care and service", "When should you contact the seller?", `
          <p>If the gauge barely rises, page 9 of the US manual distinguishes low resistance from the coffee and a problem that persists with a blind disc. It also warns that leaving the pressure valve set to nine bar against a blocked basket can slow the next shot. Film the gauge and tray together for support if the check fails.</p>
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Three owners on reading the display and gauge</h3><ul><li>One first-week owner saw 95°C after seven minutes and had no way to check the water at the coffee.</li><li><strong>Dachshund-longboi</strong> saw a slower pressure rise on the first try than on the second. Later shots reached nine bar and the owner reported a quick reply from Espresso Outlet.</li><li><strong>AlephByte</strong> bought through another retailer and found the handoff to Turin frustrating. Espresso Outlet replied in the thread that it had sent a return label.</li></ul></aside>
          <p>Those ${cite(8, "display")}, ${cite(9, "pressure")} and ${cite(10, "service accounts")} are good reasons to keep the box while you learn the machine. Check the ${cite(6, "importer’s coverage")} for your seller and the ${cite(7, "return conditions")} for the store you actually use.</p>`],
        comparisons: ["The shortlist", "Legato V2 vs Gemilai Ele and Profitec GO", comparisonTablesHtml("Turin Legato V2", models, "US prices shown December 15, 2026 at Turin Grinders, Gemilai and Whole Latte Love. Check the selected finish, package and dispatch date. The GO here is the original model.")],
        recommendations: ["More reviews", "What would you change about the Legato?", recommendationCardsHtml([
          card("profitec-go", "Profitec GO", "A guided flush", "Follow the display through the first warm-up on the original GO."),
          card("breville-bambino-bes450", "Breville Bambino", "Less waiting", "Get the heater going in seconds if early starts matter most."),
          card("rancilio-silvia-pro-x", "Rancilio Silvia Pro X", "Busy mornings", "Give the steam wand a boiler of its own for a round of cappuccinos."),
          card("gaggia-classic-evo-pro", "Gaggia Classic Evo Pro", "Fewer settings", "Keep the 58 mm basket and work with switches instead of a settings menu."),
        ])],
        faq: ["Practical questions", "Legato V2 settings, parts and cleaning", faqHtml(questions([
          ["Can I change the display to Fahrenheit?", "The G3007Z manual specifies Celsius only. The default brew setting of 95°C is 203°F."],
          ["Why does the portafilter point left?", "A new gasket can stop the handle before it reaches the center. It can move farther right as the gasket wears. Avoid forcing it straight."],
          ["Can I reuse an E61 handle?", "Some fit, but 58 mm describes the basket. Confirm that the handle’s locking tabs suit the Legato V2 before ordering."],
          ["How do I get hot water for an Americano?", "After the shot, wait for pressure to release and remove the portafilter. Run water through the bare group into a heatproof cup with Manual. Press again to stop."],
          ["What does ECO mean?", "The US manual gives a 28-minute idle period before sleep. Press Power and wait for the brew lights to stay on again."],
          ["Does CLN mean I need to backflush?", "On versions with this reminder, CLN calls for the descaling program after 500 combined brew and steam cycles. See page 8. Backflushing takes coffee residue out of the group. Its cleaner belongs in the blind basket, never in the water tank."],
        ]))],
      }),
      sources,
      finalTitle: "Try the same coffee both ways",
      finalVerdict: [
        "I’d give the Legato counter space if I could see myself making two espressos from the same bag just to taste what a longer soak does. The two buttons let you make that comparison without digging through the menu between cups.",
        "If your favorite recipe is settled and the milk is still hit or miss, I’d choose the Ele. It puts the extra control at the end of the wand."
      ],
    },
    video: { ...review.video, note: "Coffee Kev’s review features the UK MiiCoffee Apex V2. Use the US Turin manual for the buttons and the seller’s current list for accessories." },
  };
}
