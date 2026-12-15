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


export function applyLever13(review: Review): Review {
  if (review.slug !== '/espresso-machine/bezzera-strega/') return review;
  const disclosure = "Coffeedant did not bench-test the Strega. We compared Bezzera’s manual and variant guide with Whole Latte Love’s demonstration, Julia Bobak’s assessment and accounts from two long-term owners.";
  const { sources, cite, sections, evaluation } = evidence(review, [
  [
    "Bezzera’s Strega technical sheet",
    "https://www.bezzera.it/en/machines/strega",
    "Heated group, paired springs and 2 L boiler. The 710 mm height applies to the maker’s drawing."
  ],
  [
    "Bezzera’s S, R and TOP brochure",
    "https://www.bezzera.it/uploads/prod_images/Strega/STREGA%20AL-Depliant.pdf#page=2",
    "Water paths differ between the three versions. The TOP accepts both sources."
  ],
  [
    "Whole Latte Love’s US Strega listing",
    "https://www.wholelattelove.com/products/bezzera-strega-lever-espresso-machine",
    "The US dealer lists a 29-inch height, 3.5-inch cup space and a price of $2,699 on December 15, 2026."
  ],
  [
    "Whole Latte Love’s Strega demonstration",
    "https://www.wholelattelove.com/blogs/reviews/bezzera-strega-lever-espresso-with-a-pump-twist",
    "August 2023 article. The pump can contribute to the beginning of a shot. The retailer describes 45 seconds of steam before recovery."
  ],
  [
    "Whole Latte Love’s earlier Strega video",
    "https://www.youtube.com/watch?v=MXlzUW_bfII",
    "A dealer demonstration of the lever and steam controls. Follow Bezzera’s safety instructions for the machine you buy."
  ],
  [
    "Bezzera’s Strega parts drawings",
    "https://www.bezzera.it/uploads/Catalogo-ricambi-macchine/strega-9942051.04-rev00-ed.07_26.pdf",
    "Model drawings and electrical variants, July 2026."
  ],
  [
    "Bezzera Strega manual hosted by 1st-line",
    "https://www.1st-line.com/wp-content/uploads/2017/03/9941081.03-Bezzera-Strega-manual.pdf",
    "Sections 4.4 and 5.3 cover the TOP water connection, tray, continuous delivery, loaded portafilter and lever precautions."
  ],
  [
    "Pinkpotatopew on five years with a Strega",
    "https://www.reddit.com/r/espresso/comments/1v2fm7s/considering_a_bazerra_strega_what_should_i_know/",
    "A long-term owner describes quieter extraction after filling and moving the cup at the desired yield."
  ],
  [
    "Koffee_Kosmo’s two-year Strega report",
    "https://www.coffeeforum.org.au/discussion/4803/bezzera-strega-lever-machine-2-year-review",
    "June 2013. An Australian owner involved in an early evaluation used home roasts and a BNZ grinder."
  ],
  [
    "Profitec PRO 800 specifications",
    "https://www.profitec-espresso.com/en/products/pro800",
    "Dipper group, boiler PID and a pump that stays off when plumbed in. A drain connection is possible."
  ],
  [
    "La Pavoni’s lever machine instructions",
    "https://www.lapavoni.com/media/usermanual/154",
    "The Professional uses direct hand pressure on the lever."
  ],
  [
    "Rancilio’s Silvia Pro X",
    "https://www.ranciliogroup.com/rancilio/silvia-pro-x/",
    "Independent brew and steam boilers with digital control."
  ],
  [
    "LELIT Elizabeth PL92T",
    "https://www.lelit.com/product/elizabeth-pl92t/",
    "Separate boilers and programmable brew time on the push-button model."
  ],
  [
    "Julia Bobak’s Home Grounds Strega review",
    "https://www.homegrounds.co/bezzera-strega-review/",
    "Independent commentary on how pump assistance and a heated group affect the learning curve."
  ]
]);
  const models: ComparisonInput[] = [
    {name:'Bezzera Strega TOP',priceClass:'$2,699 at Whole Latte Love',quickDecision:'Move the cup to end the serving.',dimensions:'About 28–29 in high',heating:'2 L heat exchanger',coffeeSetup:'Pump fills the group, springs finish',milkWorkflow:'Manual steam wand',bestFor:'Lever espresso and cappuccinos'},
    {name:'Profitec PRO 800',href:path('profitec-pro-800'),priceClass:'Check the installed price',quickDecision:'Connect a water line for pump-free operation.',dimensions:'339 mm wide',heating:'3.5 L boiler with PID',coffeeSetup:'Dipper lever group',milkWorkflow:'Manual steam valve',bestFor:'A quiet plumbed bar'},
    {name:'La Pavoni Professional',href:path('la-pavoni-professional'),priceClass:'Check the PC-16 kit',quickDecision:'Apply the pressure yourself.',dimensions:'Check space for the moving handle',heating:'Boiler and exposed group',coffeeSetup:'Direct lever',milkWorkflow:'Manual steam from the boiler',bestFor:'Feeling the resistance of the coffee'},
    {name:'LELIT Elizabeth PL92T',href:path('lelit-elizabeth'),priceClass:'Check the original PL92T',quickDecision:'Let a timer end the pour.',dimensions:'32 cm wide',heating:'Two boilers',coffeeSetup:'Programmable brew time',milkWorkflow:'Dedicated steam boiler',bestFor:'Sharing a recipe with a partner'},
  ];
  return {
    ...review, updated: '2026-12-15',
    title: "Bezzera Strega Review – The Lever Keeps Going After Your Cup Is Full",
    description: 'How to end a Strega shot at the weight you want, why the pump falls quiet and what changes between the S, R and switchable TOP versions.',
    verdictLabel: 'A lever for someone who wants to follow the whole shot',
    verdict: 'When the scale says 36 grams, move the cup. The springs in the Bezzera Strega will carry on pushing water through the coffee. I’d buy it if that sounds like a satisfying way to make espresso and you also want steam for a pair of cappuccinos. If you’d rather turn to the milk and let a timer end the pour, I’d choose the LELIT Elizabeth.',
    assessment: 'The pump on the US TOP fills the group. Two springs take over the pour. You decide how much of it to keep.',
    author: { ...review.author, note: 'I checked the US switchable listing against Bezzera’s instructions because the Strega name alone leaves out how the group fills and where the water goes.' },
    price: { ...review.price, label: 'US dealer price', msrp: '$2,699', numeric: '2699.00', checked: 'December 15, 2026', typical: 'Whole Latte Love listing. Confirm the water connection and freight.' },
    bestFor: ['An espresso drinker who enjoys working with a lever', 'A cappuccino drinker with open counter space'],
    avoidIf: ['The only available spot is under wall cabinets', 'You want the machine to stop at your usual yield'],
    pros: ['Pump assistance fills the TOP group before the spring stroke','A large boiler supplies steam while coffee brews','The TOP gives you two ways to supply water'],
    cons: ['The cup has to move if you want a shorter serving','The lever needs vertical space and a firm grip','Plumbing the TOP still leaves you with a tray to empty'],
    facts: facts([
      ['Reviewed offer','US switchable Strega TOP'],['Brew system','Pump fill and twin springs on the TOP'],['Boiler','2 L heat exchanger'],['Water tank','4 L'],['Pump','Vibration on S and TOP, line pressure on R'],['Steam','Manual wand'],['Height','710 mm in Bezzera’s table, 29 inches at the US dealer'],['Body','330 mm wide and 450 mm deep'],['Power','1,350 W for the 110–120 V version'],['Shot stop','Move the cup at the desired yield'],
    ]),
    links: [
      { label: 'Check the US Strega at Whole Latte Love', href:sources[2].href, primary:true, note:'Verify the fittings, warranty and delivered price.' },
      { label:'Compare the three Strega versions', href:sources[1].href, note:'Bezzera’s version guide.' },
    ],
    quickAnswers: questions([
      ['What does the pump do?', 'On a tank-fed Strega the pump fills the group. Two springs then drive the lever back up and press water through the puck.'],
      ['Can I steam during the pour?', 'Yes. The boiler supplies steam while the springs drive the shot. Keep an eye on the cup as the lever returns.'],
      ['Which version works from a tank?', 'The S runs from a reservoir and the TOP can switch water sources. The R needs a water line.'],
      ['How do you stop at 36 g?', 'Move the cup at your target weight. Let the rest drain into the tray.'],
      ['Can you plumb it in later?', 'The TOP supports both water sources. Check that the seller includes the parts for both.'],
      ['Does it fit below a cabinet?', 'The US retailer lists 29 inches of height. I’d plan on an open spot with room for your hand.'],
    ]),
    alternatives: alternatives(models),
    evaluation: evaluation(disclosure, {
      espresso:['The first drops can arrive under pump pressure. The springs carry the rest of the shot.','Taste a few cups at the same yield before changing the fill.',[1,2,4,7,9],
        ['First drops','The TOP can start wetting the coffee before the lever rises.','Pick a consistent point to time.'],
        ['Cup weight','Delivery continues after the dose you want.','Allow room to move the cup off the scale.'],
        ['Flavor','One early owner found more definition with home roasts.','Try a familiar blend at the dealer.']],
      milk:['The heat exchanger lets steam and espresso overlap.','A short espresso still needs someone to watch the cup.',[1,4,8],
        ['Steam supply','A 2 L boiler supplies the wand.','No change to steam mode after espresso.'],
        ['Large pitchers','Whole Latte Love describes 45 seconds before recovery.','Try your usual volume of milk.'],
        ['Timing','The shot has no automatic stop.','Finish the serving first if you work alone.']],
      workflow:['This is a machine for someone who wants to watch the pour to the end.','Every regular user must be comfortable with the return force.',[3,4,7,8],
        ['Start','The group needs a loaded portafilter.','Read the model-specific precautions before a demonstration.'],
        ['Finish','The springs complete the stroke.','Let the tray catch the remaining liquid.'],
        ['Reset','The tray on the documented TOP lacks a drain line.','Empty it even with a plumbed supply.']],
      build:['The tall lever, heated group and boiler all need a permanent home.','Arrange installation and local service before delivery.',[1,3,6,7,9],
        ['Height','Dealer and manufacturer dimensions differ by about an inch.','Allow space above the higher figure.'],
        ['Placement','The case is 450 mm deep before working room.','Check the handle and tray at the front.'],
        ['Parts','Bezzera publishes revision-specific drawings.','Match the version before requesting a repair quote.']],
      features:['The useful choice is how water enters the group.','Order the TOP for a future water line or the S for tank use.',[1,2,7,10],
        ['S','Water comes from a reservoir.','Leave room to fill it.'],
        ['R','The water line fills the chamber.','Have a dealer confirm the supply requirements.'],
        ['TOP','Pump assistance works with either feed.','Keep the conversion parts.']],
      value:['The reason to pay for this large machine is the combination of spring brewing and steam.','For saved pours or fully manual pressure there are better fits.',[3,10,11,12,13],
        ['Strega TOP','One US dealer price covers the machine.','Add the grinder and any plumbing.'],
        ['Direct lever','La Pavoni gives the hand a different job.','Compare the two actions in person.'],
        ['Timed brew','The Elizabeth stores a time.','Choose it if taking the cup away is a nuisance.']],
    }),
    article: {
      ...review.article,
      methodology: '<p>' + disclosure + '</p><p>The manufacturer’s S, R and TOP guide and the manual supplied with the unit take priority over demonstrations. Neither a repeatable pressure curve nor a comparative flavor test is available for the exact US offer. The dealer’s article and video describe the same approach.</p>',
      sections: sections({
        orientation: ['Water and pressure', 'Why the pump goes quiet halfway through making coffee', `
          <p>On the switchable Strega TOP, the first sound you hear is a vibration pump filling the chamber above the coffee. Water reaches the grounds while the lever is down. You may see espresso drip into the cup before the pump goes quiet.</p>
          <p>As the lever rises, ${cite(1, 'two springs take over')}. They push the piston through the rest of the stroke. Your hand has a very different job here from the one it has on a La Pavoni Professional, where you supply the brewing force. With the Strega you load the springs and guide the lever. They’ll finish the job whether you want a short drink or a long one.</p>
          <p>That makes the sound a useful clue when watching a dealer make a shot. Ask when they start the timer. Thirty seconds from the first pump noise and thirty seconds from the first drops can give you quite different cups.</p>`],
        setup: ['Counter fit', 'Mark 29 inches up the wall before ordering', `
          <p>Bezzera lists a body 330 mm wide and 450 mm deep. That’s about 13 by 17.7 inches. The vertical measurement is the one I’d check twice. ${cite(1, 'The factory table')} gives 710 mm, just under 28 inches. ${cite(3, 'Whole Latte Love')} lists 29 inches. Neither figure tells you how comfortably your fingers will clear a shelf.</p>
          <p>Mark the higher figure above the counter, then check the path in front of it. A projecting shelf, a pendant lamp or a second person walking past can be a problem even on an open island. I’d ask the dealer to measure from the feet to the top of the fitted handle and demonstrate its travel on a loaded machine.</p>
          <p>At the other end of the lever, the same dealer gives 3.5 inches of cup space. Stack your espresso cup on your scale and measure them together. Leave space beside the scale for a second cup or a clear path to the tray.</p>`],
        espresso: ['In the cup', 'Taste the last few grams separately', `
          <p>Suppose the coffee you like starts with 18 g in a suitable double basket and tastes good at 36 g out. Keep that familiar recipe for the first comparison. When the scale reaches your target, slide the cup away and let the remaining drops go into the tray. On another shot, catch that last part in a second cup. Taste it before deciding how much of it belongs in your espresso.</p>
          <p>The reason to do this is right in ${cite(7, 'section 5.3 of the manual')}. Water keeps coming until the lever reaches the end of its travel. The roughly 75 cc maximum in those instructions describes what the chamber can deliver. It would be a strange reason to keep watering down a double you already like.</p>
          <p>${cite(14, 'Julia Bobak at Home Grounds')} sees the pump as a useful way into lever espresso. ${cite(4, 'Whole Latte Love')} shows how the pump can even start extraction. I’d keep the fill routine steady while adjusting the grinder. If the cup fills too quickly to taste the difference between two yields, work on the grind before adding another timing decision.</p>`],
        milk: ['Two cappuccinos', 'You have steam while the shot runs. Do you have a free hand?', `
          <p>The 2 L heat exchanger gives you steam without waiting for a brew boiler to heat up again. Whole Latte Love describes roughly 45 seconds of steam before recovery. It gives no matching milk weight, starting temperature or pitcher size for a home comparison. Ask for a demonstration with the volume you actually pour.</p>
          <p>I’d still finish the espresso before reaching for the pitcher at first. If you’re watching the milk roll when the scale reaches your target, the Strega will happily send the rest of the shot into your cup. Two cappuccinos are easier once you know when you can step away and how much room the lever needs.</p>`],
        workflow: ['Handling', 'What to watch during a demonstration', `
          <p>Watch where the person making coffee puts their hand and where their face is in relation to the handle. The return force is considerable. Bezzera instructs users to keep a firm grip, guide the return and operate the lever only with the loaded portafilter locked in place. Keep the handle’s path clear.</p>
          <p>Some older videos show a rinse with an empty group. Follow the manual supplied with your Strega. Its warning about an uncontrolled return is a good reason to skip that demonstration at home. Leave the portafilter in place throughout operation. If you’ve only used a pump machine, include a supervised introduction in the purchase.</p>`],
        build: ['Water supply', 'The TOP can take a water line and still need its tray emptied', `
          <p>Plumbing a machine usually appeals to the person who keeps getting stuck with the water jug. With the TOP that person gets a break. Whoever empties the drip tray may see very little change.</p>
          <p>${cite(7, 'Bezzera’s TOP instructions')} describe a machine with no drain tube. The extra liquid from those short doubles ends up in the tray. If you’re budgeting for installation, have the seller identify the drain arrangement on the exact machine and include the parts needed to return to tank use. Those parts matter if you move house or buy secondhand.</p>`],
        features: ['Version check', 'Strega S, R or TOP?', `
          <p>Ask for a picture of the plate. A listing that says “Strega AL” still leaves a water question open. ${cite(2, 'Bezzera’s version guide')} separates the three configurations.</p>
          <ul><li><strong>S.</strong> The pump draws from a 4 L reservoir. I’d choose it for a kitchen where a permanent water line is out of the question.</li>
          <li><strong>R.</strong> The water main supplies the group. Bezzera specifies a minimum line pressure of 2 bar. Have an installer check the supply before buying.</li>
          <li><strong>TOP.</strong> The pump can draw from the tank or a direct connection. This is the switchable machine in the US listing we checked. I’d pay for that flexibility if a kitchen remodel were already on the calendar.</li></ul>`],
        value: ['The total cost', 'Where I’d spend the first part of the budget', `
          <p>Whole Latte Love listed the Strega at $2,699 on December 15, 2026. I’d get a second number from a local technician before ordering. Ask for the cost of a visit, whether they service this group and which seals they keep on hand. ${cite(6, 'Bezzera’s parts book')} helps identify components. It won’t tell you how long you’ll be without coffee.</p>
          <p>For hand pressure, compare the ${cite(11, 'La Pavoni instructions')}. For a manual switch or a timer, start with the ${cite(12, 'Silvia Pro X')} and ${cite(13, 'Elizabeth')} controls respectively.</p>
          <p>If you’re coming from a machine with a built-in grinder, allow for a separate espresso grinder as well. I’d take a tank-fed machine with good local support over a plumbed bargain that has to travel for every repair.</p>`],
        comparisons: ['Side by side','Where does the brewing pressure come from?', comparisonTablesHtml('Bezzera Strega TOP',models,'The Strega price is a US dealer observation from December 15, 2026. Compare the cost of installation and a grinder separately.')],
        ownership: ['Long-term use','Which habits stayed with owners?',`
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">Two owners on the end of a shot</h3><ul><li><strong>Pinkpotatopew</strong> described a quieter pour after the pump stopped and the habit of switching cups when the drink was ready, after more than five years with a Strega.</li><li><strong>Koffee_Kosmo</strong> preferred the softer cup and clearer flavors from an early Australian Strega compared with a BZ40 and Domus Galatea. The machine still had its first group seal after two years.</li></ul></aside>
          <p>The ${cite(8, 'five-year account')} is useful because it tells you which small job never goes away. The ${cite(9, 'Australian owner')} helped evaluate the machine locally and used home-roasted coffee with a BNZ MD74. I’d take that tasting note as a reason to try my own beans. One early machine tells us very little about how often a seal will need changing on yours.</p>
          <p>If quiet brewing is the attraction, listen from the next room through a full cycle. A few seconds of pump noise before the first drops could matter more at six in the morning than a long quiet pour. The ${cite(10, 'PRO 800')} leaves its pump off with a fixed water connection.</p>`],
        recommendations: ['Alternatives','Which part of the Strega would you keep?',recommendationCardsHtml([
          card('profitec-pro-800','Profitec PRO 800','Keep the lever','Get boiler temperature control and a plumbed option with a drain connection.'),
          card('la-pavoni-professional','La Pavoni Professional','Feel the puck','Supply the pressure by hand and feel the resistance change.'),
          card('lelit-elizabeth','LELIT Elizabeth','Save the stop time','Program a pour for someone who makes coffee while preparing milk.'),
          card('rancilio-silvia-pro-x','Rancilio Silvia Pro X','Keep the manual stop','End the shot with a switch and steam on a separate boiler.'),
        ])],
        faq: ['Before ordering','The cup, the water line and the alternatives',faqHtml(questions([
          ['Can I set the Strega to stop after a double?','A stock Strega has no programmable dose cutoff. Remove the cup at the weight you like. The lever completes the stroke.'],
          ['Does the TOP work before a plumber visits?','A TOP set up for its reservoir can run from the tank. Confirm which configuration the seller is shipping and keep the conversion hardware.'],
          ['Is the 710 mm height enough for installation?','That is Bezzera’s published machine height. Ask for the assembled measurement and leave additional space for a hand on the lever.'],
          ['What’s the difference between the Strega and a direct lever?','On a La Pavoni Professional your hand drives the extraction. On the Strega you load the springs and guide the return. Try both movements before committing.'],
          ['Would a Silvia Pro X be easier for milk drinks?','Yes, if you want to stop the espresso with a switch. Its two boilers let you steam at the same time. You still decide when to stop the pour.'],
          ['Which machine would you share with someone who likes a timed shot?','I’d choose the push-button Elizabeth PL92T. You can save the brewing time and still work the steam wand yourself.'],
        ]))],
      }),
      sources, finalTitle: 'The second cup is the test I’d take to the dealer',
      finalVerdict: ['Bring your usual cup, scale and beans. See how easily you can move the cup at the weight you want, then make one more drink. If you enjoy the second go as much as the first, the Strega has a strong case.','I’d buy the TOP for a future water line. If I wanted the coffee to stop itself while I poured milk, I’d put the Elizabeth on that counter.'],
    },
    video: {...review.video, note:'Whole Latte Love shows the Strega’s controls and pump-assisted fill on an earlier machine. For handling the lever, follow the supplied manual and its loaded-portafilter precautions.'},
  };
}
