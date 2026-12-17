import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, internalHref, type ComparisonInput } from '../batch-review-builder';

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


const linkedReview = (slug: string, name: string) =>
  '<a href="' + internalHref(path(slug)) + '">' + name + '</a>';

export function applyRegional14(review: Review): Review {
  if (review.slug === path('gaggia-espresso-evolution-eg2115')) return evolution(review);
  if (review.slug === path('la-pavoni-mini-cellini')) return cellini(review);
  return review;
}

function evolution(review: Review): Review {
  const disclosure = 'Coffeedant did not bench-test the Espresso Evolution. We compared Gaggia’s European and North American documents, Whole Latte Love’s demonstration, Kev’s Coffee Blog review of the related models and an Evolution owner’s experience.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ["Gaggia’s Espresso Evolution specifications","https://www.gaggia.com/manual-machines/espresso-evolution/","The 230 V machine has a steel cup plate, metal tray grid, a PID and two 53 mm double-wall filters. The larger filter takes up to 16 g."],
    ["Gaggia’s 230 V operating instructions","https://www.gaggia.com/app/uploads/2023/10/6420-010-00629-ESPRESSO-230V-EVOLUTION-IT-EN-Rev.03.pdf#page=38","Pages 38 and 47 describe the single saved brew time, 76 and 102 mm cup limits and location of the rating plate."],
    ["Gaggia Direct UK’s black EG2115/01 listing","https://www.gaggiadirect.com/anima-range.html?store-page=Gaggia-Espresso-Evolution-Black-EG2115-01-p607440649","The UK product card showed £199 including VAT and out of stock on December 15, 2026. The page can open on a different range. Check the selected item."],
    ["Kev at Coffee Blog on the Espresso Style and Deluxe","https://coffeeblog.co.uk/gaggia-espresso-style-deluxe-evolution-review/","Kev describes using the lower shelf with scales and distinguishes the pressurized basket from its holder. The test covers the related range."],
    ["Whole Latte Love’s Espresso Evolution demonstration","https://www.youtube.com/watch?v=5S3_93Qlg1c","Retailer chapters cover espresso at 3:49 and milk at 5:26. Both red and black versions appear in the description."],
    ["Gaggia’s North American instructions","https://www.gaggia.com/app/uploads/2025/01/6420-010-04367-ESPRESSO-120V-EVOLUTION-EN-FR-ES-Rev.01-1.pdf#page=17","Pages 17 and 18 cover residual water, the pause before unlocking, saving a brew time and switching Memo off."],
    ["Gaggia’s Espresso Style specifications","https://www.gaggia.com/manual-machines/espresso-style/","The Style shares the PID, pre-brewing, Memo and 53 mm filters. It has a plastic cup plate and tray."],
    ["enc_cat’s Espresso Evolution report and follow-up","https://www.reddit.com/r/espresso/comments/190sxry/gaggia_espresso_styledeluxeevolution_2023_first/","An owner of the 1,900 W model comments on steaming space, macchiatos and the fit of aftermarket baskets."],
    ["Gaggia’s EG2115/03 product record","https://www.gaggia.com/product-search/eg2115-03-espresso-evolution-red/","Lava Red comes with separate European and US or Canadian instructions."],
    ["Gaggia North America’s Classic Pro E24","https://www.gaggia-na.com/products/gaggia-classic-pro","A 58 mm stainless portafilter, brass boiler and two-hole wand distinguish the E24."],
    ["Gaggia’s Crema XL insert guide","https://www.gaggia.com/accessories/crema-xl-system/","This piece goes into the empty holder below the basket. The paper pod has a separate fitting."],
    ["Gaggia Espresso service manual","https://cdn.shopify.com/s/files/1/0076/7649/3888/files/GAGGIA_ESPRESSO_REV01_EN_Service_Manual.pdf","The first page distinguishes European and American red machines. Heater material descriptions vary between service and sales documents."],
    ["Gaggia Espresso Evolution parts drawing","https://cdn.shopify.com/s/files/1/0076/7649/3888/files/Gaggia_Espresso_Evolution_Parts_Diagram_Exp.EG1004_Rev.01_-_301123.pdf#page=2","Page 2 separates the 1,300 W US and 1,900 W European heater assemblies and shows different pumps."],
    ["Gaggia North America’s Espresso Evolution","https://www.gaggia-na.com/collections/semi-automatic-espresso-machines/products/gaggia-espresso-evolution","North American appliance rating of 110–120 V and 1,425 W, with pre-infusion, PID and a removable tray."],
    ["Breville’s Bambino BES450","https://www.breville.com/en-us/product/bes450","The US Bambino includes single-wall and dual-wall 54 mm filters, one- and two-cup controls and manual steaming."],
    ["Breville’s Bambino Plus","https://www.breville.com/en-us/product/bes500","The BES500 adds hands-free milk texturing to the ThermoJet platform."],
    ["De’Longhi’s Dedica Arte dimensions","https://www.delonghi.com/en-ie/p/dedica-manual-espresso-makers-dedica-arte-manual-coffee-maker-ec885.m/EC885.M.html?pid=0132106257","The EC885.M case is 149 mm wide. De’Longhi quotes a maximum cup height of 120 mm."],
    ["Gaggia’s EG2115/01 Stone Black record","https://www.gaggia.com/product-search/eg2115-01-espresso-evolution-black/","The black machine also has instructions for multiple regions. Pick the booklet matching the rating plate."],
  ]);
  const models: ComparisonInput[] = [
    {name:'Gaggia Espresso Evolution',priceClass:'£199 UK reference, unavailable at last check',quickDecision:'Choose the steel grid and cup shelf if the premium is small.',dimensions:'199 mm wide',heating:'Factory PID',coffeeSetup:'53 mm double-wall, timed stop',milkWorkflow:'Manual Pannarello',bestFor:'A daily double with ground coffee'},
    {name:'Gaggia Espresso Style',priceClass:'Check the local saving',quickDecision:'Keep the PID and spend the difference on coffee.',dimensions:'199 mm wide',heating:'Factory PID',coffeeSetup:'53 mm double-wall, timed stop',milkWorkflow:'Manual Pannarello',bestFor:'The same brewing controls with simpler trim'},
    {name:'Breville Bambino',href:path('breville-bambino-bes450'),priceClass:'Check the BES450 filter set',quickDecision:'Switch to single-wall filters when you get a grinder.',dimensions:'11.9 × 6.1 × 13.5 in, US spec',heating:'ThermoJet',coffeeSetup:'54 mm, two basket types in the US kit',milkWorkflow:'Manual wand',bestFor:'Moving beyond pressurized baskets'},
    {name:'Gaggia Classic Pro E24',href:path('gaggia-classic-evo'),priceClass:'Allow for a grinder and tamper',quickDecision:'Start with a heavy 58 mm portafilter and learn to steam by hand.',dimensions:'8 inches wide',heating:'Single brass boiler',coffeeSetup:'58 mm and a manual switch',milkWorkflow:'Two-hole steam tip',bestFor:'Learning to adjust the grind'},
  ];
  return {
    ...review, updated:'2026-12-15',
    title:'Gaggia Espresso Evolution Review – The Style Has PID Control Too',
    description:'The EG2115 adds stainless trim. See how its timed coffee button handles a new bag, which cups fit and how to identify the US Lava Red version.',
    verdictLabel:'For someone who buys espresso already ground',
    verdict:'I’d take the Espresso Style if it costs less. Both Gaggias control the heat, wet the coffee before brewing and remember when to stop the shot. At the same price I’d take the Evolution for the steel tray grid and the rails that keep cups in place. If a grinder is already on your shopping list, the Breville Bambino gives you more room to experiment with the baskets in the box.',
    assessment:'The EG2115/01 stores one brew time. That’s handy if everyone makes the same drink from the same bag.',
    author:{...review.author,note:'I compared the two Gaggia manuals to find out what the coffee button remembers. A timer makes quite a difference when one person likes a double and the other uses paper pods.'},
    price:{label:'UK Stone Black EG2115/01',msrp:'Check price',numeric:'',currency:'GBP',checked:'December 15, 2026',typical:'Gaggia Direct UK’s £199 reference was out of stock. Check the matching voltage and warranty.'},
    links:[
      {label:'Check the Stone Black EG2115/01',href:sources[17].href,primary:true,note:'Choose the 230 V booklet for the reviewed machine.'},
      {label:'Compare the Gaggia Espresso Style',href:sources[6].href,note:'Check the matching controls and simpler tray.'},
    ],
    bestFor:['Someone who buys espresso ground by a roaster','A kitchen with a low shelf and free space beside the machine','One regular drink that suits a timed stop'],
    avoidIf:['You want a different saved button for singles and doubles','You own a set of 58 mm baskets','You want to set a brewing temperature in degrees'],
    pros:['Double-wall filters let you start before buying a grinder','The side tank comes out without disturbing the cups above','The lower shelf adds 26 mm of cup space'],
    cons:['Only one brew time stays in memory','The Style offers the same core controls','A tall cup and a scale compete for space under the spouts'],
    facts:facts([
      ['Scored machine','Stone Black EG2115/01, European 230 V and 1,900 W version'],
      ['US version','Lava Red EG2115/03 discussed separately. Verify the 110–120 V plate.'],
      ['Body','199 mm wide, 255 mm deep, 303 mm tall and 3.7 kg'],
      ['Water','Removable 1.2 L side tank'],
      ['Filters','Two 53 mm double-wall filters. Up to 16 g in the double.'],
      ['Paper pods','44 mm ESE format with the small basket and pod fitting'],
      ['Shot control','Automatic pre-brewing and one optional timed stop'],
      ['Temperature','PID control with a factory setting'],
      ['Milk','Articulated Pannarello for manual frothing after brewing'],
      ['Cup room','76 mm with the tray or 102 mm without it on the 230 V version'],
    ]),
    quickAnswers:questions([
      ['What changes from the Style?','The Evolution adds a stainless grid and a steel cup plate with rails. Both machines have PID control.'],
      ['Can I use pre-ground coffee?','Yes. Choose an espresso grind and match the basket to the dose.'],
      ['Can I use 58 mm accessories?','The supplied baskets measure 53 mm. Check any replacement against EG2115.'],
      ['Does Memo save a volume?','It repeats a brewing time. A change of grind can change how much lands in the cup.'],
      ['Does the Gaggia steam automatically?','You hold the jug and stop the steam. The sleeve helps introduce air.'],
      ['Is Lava Red the US model?','Gaggia sells red in more than one market. Check the rating label inside the tank opening.'],
    ]),
    alternatives:alternatives(models),
    evaluation:evaluation(disclosure,{
      espresso:['The supplied filters suit a consistent dose of espresso-ground coffee.','A thicker layer of foam alone tells you little about the taste.',[1,2,4,11],
        ['Small basket','Takes one dose or a paper pod.','Use this basket for a single.'],
        ['Large basket','Gaggia allows up to 16 g.','An 18 g recipe may overfill it.'],
        ['First pause','The pump wets the grounds before the main pour.','Wait for the flow to resume.']],
      milk:['The pivoting Pannarello helps make foam in a small jug.','A different wand makes sense if you want to decide exactly how much air enters.',[1,5,8,10],
        ['Position','The wand pivots away from the tray.','Check clearance beside the machine.'],
        ['Timing','Steam has its own mode.','Finish the espresso before frothing.'],
        ['Practice','One owner found the wand useful for a macchiato.','Try your own jug size before choosing it for large lattes.']],
      workflow:['A short cup leaves room for a scale on the lower platform.','You can check the saved time without pouring into a second cup.',[2,4,6],
        ['Upper tray','Gaggia lists 76 mm.','Measure the whole stack.'],
        ['Lower shelf','The maximum rises to 102 mm.','Replace the tray to catch drips.'],
        ['Button','Programming a new time replaces the previous one.','Leave Memo off for mixed orders.']],
      build:['The steel pieces sit above and below the brewing area. The group itself is plastic.','Spend a little for the finish if those details matter on your counter.',[1,7,12,13],
        ['Body','The shell is ABS.','Try locking in the holder on a stable worktop.'],
        ['Tank','It slides out sideways.','Avoid placing a grinder tight against it.'],
        ['Parts','The pump and heater vary by market.','Quote the full service code when ordering.']],
      features:['Temperature control works automatically and Memo is optional.','These are convenient controls to have on a first machine, and the Style shares them.',[1,2,6,7,14],
        ['PID','The controller regulates heat internally.','No brew temperature menu to learn.'],
        ['Paper pods','Gaggia supplies a fitting for the small filter.','Keep it with the pod supply.'],
        ['Drink size','The machine uses elapsed time.','Weigh a shot after a change of beans.']],
      value:['The Evolution is most attractive close to the price of the Style.','Include the cost of any replacement basket before comparing it with a Bambino.',[3,7,10,15],
        ['UK reference','The £199 listing was sold out.','Get a price for an available unit.'],
        ['First purchase','The standard baskets work with ground coffee.','A grinder can wait.'],
        ['Later purchase','The US Bambino includes both styles of filter.','Compare the full cost if you already grind fresh.']],
    }),
    article:{
      ...review.article,
      methodology:'<p>' + disclosure + '</p><p>The scores cover the 230 V Stone Black EG2115/01. The red US version has a different electrical specification. The two markets share the timed Memo instructions. We found no controlled taste comparison with the Style and no matching warm-up test across voltages.</p>',
      sections:sections({
        orientation:['Evolution or Style','What the extra money buys on the Espresso Evolution',`
          <p>Put a cup on top of each machine. The ${cite(1,'Espresso Evolution')} has a stainless shelf with raised rails. Under the spouts you get another piece of steel, the grid over the drip tray. On the ${cite(7,'Espresso Style')} both places are plastic. The Evolution still has a plastic shell and brew group.</p>
          <p>Now take the cup down and make coffee. Both machines wet the grounds, pause and resume the pour. Both regulate heat with a PID, the electronic controller that keeps the heater near its factory setting. You can save one shot time on either machine. I’d happily pay a few pounds for the steel grid on a machine I use every morning. I’d draw the line at paying extra in expectation of better espresso.</p>
          <p>Look for <strong>EG2115</strong> on the box. The Espresso Evolution takes 53 mm baskets. The similarly named Classic Evo Pro and the ${linkedReview('gaggia-classic-evo','Classic Pro E24')} are different machines with 58 mm hardware.</p>`],
        setup:['Counter space','The scale can take up a third of the room under the spouts',`
          <p>A 65 mm espresso cup looks like a comfortable fit. Add a 20 mm scale and the stack reaches 85 mm. ${cite(2,'Gaggia’s 230 V manual')} allows just 76 mm over the tray. Slide the tray out and you get 102 mm, enough to move that cup in and out with 17 mm to spare.</p>
          <p>${cite(4,'Kev at Coffee Blog')} found the lower platform particularly useful with scales on the related Style and Deluxe line. That observation changes how much I’d pay for the Evolution’s metal grid. If the scale lives under the spouts, you’ll set that grid aside for most shots. Put the tray back afterward to catch drips.</p>
          <p>The other measurement is sideways. The machine is just under 20 cm wide, but the 1.2 L tank slides out of the side. Leave enough room to get a hand around it without moving the grinder. The 230 V instructions also place the rating label inside that opening.</p>`],
        espresso:['Coffee and baskets','Where a bag of ground espresso works well',`
          <p>Start with an espresso grind from a roaster and the supplied double basket. The second wall adds resistance as the coffee leaves the basket. That gives you some latitude when you can’t change the grind yourself. Gaggia puts the limit at 16 g. For a single, switch to the smaller basket. The company warns that half filling the double can leave you with a watery shot and a soggy puck.</p>
          <p>The easiest pieces to mix up are the two little inserts. ${cite(11,'Crema XL')} sits in the empty holder <em>under</em> the basket. If you use a 44 mm paper pod, the Pod System goes <em>over</em> the pod in the small basket. When buying used, ask the seller to lay out the two filters and both fittings.</p>
          <p>A double-wall filter and Crema XL can put a handsome cap of foam on a drink that still tastes thin. Stir it and taste it. Try stopping the shot a little earlier before you decide that the missing ingredient is a grinder.</p>`],
        milk:['The Pannarello','How much work goes into a macchiato?',`
          <p>For a spoonful of foam I’d keep the sleeve on the wand. You choose when to turn the side knob and the Pannarello helps draw air into the milk. Finish brewing first. Gaggia suggests starting with a jug about a third full of cold milk so the foam has somewhere to go.</p>
          <p>${cite(5,'Whole Latte Love’s milk demonstration')} starts at 5:26. Watch the space the jug needs beside the drip tray, especially if a wall will sit close to the wand. Leave room to reach the knob with your free hand and clean the sleeve and tube after use.</p>
          <p>For a flat white with a thin, glossy layer of milk I’d prefer to practice with the ${cite(10,'E24’s two-hole tip')}. If you want the machine to decide when the milk is hot enough, the ${linkedReview('breville-bambino','Bambino Plus')} has an ${cite(16,'automatic wand')}.</p>`],
        workflow:['The middle button','What happens when the next bag is ground coarser?',`
          <p>Say you like the double that weighs 32 g in your cup. On the next one, hold the steady coffee button until Memo starts brewing. Release it when the drink reaches the amount you like. The lights flash twice. From then on the machine repeats the elapsed time.</p>
          <p>Open a bag ground a little coarser and coffee can flow faster. The same button might give you a much longer drink. This is why I’d put the scale back under the first cup from a new bag. ${cite(2,'The European instructions')} and ${cite(6,'the US manual')} both describe a timer. Repeating the programming sequence replaces the old time.</p>
          <p>For two people alternating between a paper pod and a double, I’d disable Memo. Tap once to start and once to stop. If you both drink doubles from the same bag, the saved time starts earning its keep.</p>`],
        build:['Cleaning','A wet basket is easier to live with if you expect it',`
          <p>Leave the holder in place for about ten seconds after the pour. Gaggia warns that some hot water can remain above the grounds. Unlock slowly, keep your hands clear and expect a few drops after the holder comes away. That extra water explains why a tidy knock into the bin can be harder than a demonstration makes it look.</p>
          <p>Empty and rinse the filter and clean the insert beneath it. The small outlet in a double-wall basket needs attention when the pour slows down. ${cite(1,'Gaggia’s care instructions')} separate cleaning coffee residue from descaling the water circuit. The machine signals when the manual descaling cycle is due.</p>`],
        features:['Two markets','How to tell which EG2115 you’re buying',`
          <p>The scored ${cite(18,'EG2115/01 in Stone Black')} is the 230 V, 1,900 W version. ${cite(9,'EG2115/03 identifies Lava Red')}. Gaggia supplies red machines on both sides of the Atlantic, so color alone won’t tell you which plug or heater is inside.</p>
          <p>${cite(14,'Gaggia North America')} gives 110–120 V and 1,425 W for the appliance. The 1,300 W figure in the ${cite(13,'US parts drawing')} covers just the heater. I wouldn’t use a UK warm-up time to plan a US breakfast. The ${cite(12,'service manual')} also distinguishes US red code 688001000530 from the European red version.</p>
          <p><strong>US option.</strong> Ask the seller to confirm the North American rating, condition and included filters. Coffeedant may earn a commission from this link. <a href="https://www.amazon.com/dp/B0D3FJZ3QP?tag=coffeedant03-20" rel="nofollow sponsored noopener">Check the US Lava Red Espresso Evolution EG2115/03 on Amazon</a>.</p>`],
        value:['Price and upgrades','When I’d start with the Bambino instead',`
          <p>The ${cite(3,'Gaggia Direct UK card')} for the black EG2115/01 showed £199 and no stock on December 15, 2026. I’d compare available prices for the Evolution and Style with the same warranty. The US red machine needs a separate local quote.</p>
          <p>If you plan to grind your own beans next month, price a compatible single-wall basket as well. This is the type where the coffee supplies most of the resistance, so a small change at the grinder becomes easier to taste. The ${cite(15,'US Breville Bambino kit')} already includes both types of basket, plus separate buttons for one cup and two. That’s a more useful upgrade for a curious espresso drinker than a steel cup shelf.</p>`],
        comparisons:['At a glance','Which upgrade will you use every morning?',comparisonTablesHtml('Gaggia Espresso Evolution',models,'UK reference checked December 15, 2026. The Bambino kit and E24 specifications refer to North America. Check the exact filter set before comparing local prices.')],
        ownership:['Owner experience','A short jug and a question about spare baskets',`
          <aside class="review-community-evidence" aria-labelledby="value-reddit-title"><h3 id="value-reddit-title">What changed after the first few drinks</h3><ul>
          <li><strong>enc_cat</strong> found it easier to steam with the higher tray out of the way and got enough foam for a macchiato on a 1,900 W Evolution.</li>
          <li>Later in the discussion the same owner described using the basket that came with an aftermarket holder. Matching the 53 mm inside diameter left the fit of the outer rim in doubt.</li></ul></aside>
          <p>The ${cite(8,'owner’s follow-up')} adds a useful qualification to Kev’s enthusiasm for a basket swap. You can change the basket, but the rim still has to seat properly and the body has to clear the bottom of the holder. Ask the seller to confirm the exact EG2115 combination before buying a new set of tools.</p>`],
        recommendations:['Four alternatives','What would you like to change first?',recommendationCardsHtml([
          card('breville-bambino-bes450','Breville Bambino','The grind','Try the same coffee through both supplied filter types as you learn to dial in.'),
          card('gaggia-classic-evo','Gaggia Classic Pro E24','The hardware','Move to a 58 mm steel portafilter and a two-hole steam tip.'),
          card('breville-bambino','Breville Bambino Plus','The milk','Let the automatic wand handle a regular morning latte.'),
          card('delonghi-dedica-arte','De’Longhi Dedica Arte','The footprint','The European EC885.M narrows the case to 149 mm and allows a taller cup.'),
        ])],
        faq:['Practical questions','Filters, controls and cup sizes',faqHtml(questions([
          ['Can I set the PID to 93 °C?','The buttons offer no temperature selection. The PID regulates the heat automatically.'],
          ['Is the pause just after pressing Coffee normal?','Yes. The machine wets the grounds, briefly pauses and then continues brewing.'],
          ['Does it take Nespresso capsules?','It takes flat 44 mm paper espresso pods. A rigid capsule won’t fit the small basket.'],
          ['Will a 110 mm glass fit?','The 230 V Evolution tops out at 102 mm. Brew into a smaller cup or consider the European Dedica Arte, rated for a 120 mm cup.'],
          ['Can I split a double between two cups?','Yes. Put one under each spout, use the two-cup filter and allow enough room for both rims.'],
          ['Can I replace a missing Pod System with Crema XL?','Each has a different job. Order the fitting that sits on top of the paper pod. Crema XL sits under the filter.'],
        ]))],
      }),
      sources,
      finalTitle:'A better reason to buy the Evolution than the PID',
      finalVerdict:['If the two Gaggias cost about the same, I’d pick the Evolution for a kitchen where the cups stay on top and the grid gets used all day. Ground coffee, one regular drink and a small jug suit it well.','If you take the tray off for a scale and store your cups in a cupboard, you’ve just set aside most of the upgrade. Buy the Style and put the saving toward your first grinder.'],
    },
    video:{...review.video,note:'Whole Latte Love sells these machines. Skip to 3:49 for the espresso sequence and 5:26 for milk. Check the rating plate separately for your market.'},
  };
}

function cellini(review: Review): Review {
  const disclosure = 'Coffeedant did not bench-test the Mini Cellini. We used La Pavoni’s instructions and service drawings, Olivia Wolfe’s in-store evaluation for Livingetc, Alternative Brewing’s demonstration and reports from two Mini owners.';
  const { sources, cite, sections, evaluation } = evidence(review, [
    ["La Pavoni’s Mini Cellini LPSMCS01EU","https://lapavoni.com/en/products/domestic-machines/mini-cellini","La Pavoni lists the 0.8 L single boiler, E61 group, Schuko plug and €1,247 price on the EU model page. Checked December 15, 2026."],
    ["La Pavoni’s factory sheet for LPSMCS01EU","https://pi-exchange.smeg.it/catalog/LPSMCS01EU/en-TT","The case measures 240 mm across, 420 mm deep and 370 mm high. The net weight is 18 kg."],
    ["La Pavoni’s operating manual","https://www.lapavoni.com/media/usermanual/110#page=23","Item 6 identifies the pump gauge. Sections 5.2 to 5.5 cover dose, pressure, steaming and the return to brewing. Section 6 covers the wand, blind filter and tank."],
    ["La Pavoni’s Mini Cellini parts diagram","https://www.lapavoni.com/media/spareparts/110#page=5","Page 5 specifies a 0–16 bar pump gauge. The drawings also distinguish 120 V heater, pump and lead variants."],
    ["Olivia Wolfe’s Livingetc evaluation","https://www.livingetc.com/reviews/la-pavoni-mini-cellini-espresso-machine-review","January 2026. Wolfe used a Kube Mill and a black Mini Cellini in a shop for about eight shots and milk work."],
    ["Coffeeness on E61 warm-up","https://www.coffeeness.de/en/la-pavoni-mini-cellini-review/","The author describes the time the heavy group needs to heat and identifies the article as a preview written before testing."],
    ["LELIT’s MaraX PL62X","https://www.lelit.com/product/marax-pl62x/","LELIT lists 225 mm width, 520 mm depth and a 1.8 L heat exchanger with coffee and steam modes."],
    ["Alternative Brewing’s Mini Cellini demonstration","https://www.youtube.com/watch?v=XH5sQfqhdIU","The retailer explains the switch from brewing to steam on the single boiler."],
    ["Epegos on choosing a Mini Cellini in Germany","https://www.reddit.com/r/espresso/comments/1qs5erw/la_pavoni_mini_cellini/","A solo owner using a Eureka Mignon Zero 55s describes a one- or two-coffee day."],
    ["CorrectAd5817 on thin espresso from a new Mini","https://www.reddit.com/r/LaPavoniLovers/comments/1sb864v/tips_on_using_mini_cellini/","A new Mini owner reported thin espresso. Replies disagreed on the meaning of the gauge, which the manual resolves."],
    ["European Gift & Houseware’s silver Mini Cellini","https://europeangift.com/products/mini-cellini-stainless-steel","The supplier names LPSMCS01US and a pump gauge. Its combination of 110 V, 50 Hz and Schuko plug calls for confirmation."],
    ["The Kitchen Barista’s North American listing","https://thekitchenbarista.com/products/la-pavoni-mini-cellini-espresso-machine-stainless-steel","A North American seller quotes 110/120 V for the stainless version."],
    ["Germain Larivière’s LPSMCS01US listing","https://germainlariviere.com/en/products/la-pavoni-mini-cellini-semi-professionnelle-machine-espresso-lpsmcs01us","The US suffix appears beside a 220–240 V rating, inconsistent with another North American listing."],
    ["La Pavoni’s Mini Cellini X","https://www.lapavoni.com/en/products/domestic-machines/mini-cellini-x","La Pavoni specifies a heat exchanger on the X. The original Mini uses one boiler that changes temperature for steam."],
    ["Édika’s MaraX dimensions","https://www.edika.com/en/products/machine-espresso-manuelle-marax-lelit","The Canadian dealer reports 410 mm depth, while LELIT publishes 520 mm."],
    ["Home Barista Corner’s MaraX V2 demonstration","https://www.youtube.com/watch?v=Xt-BGeso6qw","The creator describes simultaneous espresso and steam on a white PL62X V2 in brew priority mode."],
    ["ECM’s Classika PID","https://www.ecm.de/en/products/classika-pid/","The 250 mm Classika has a single boiler, adjustable temperature and a shot timer. Confirm separately whether a dealer includes a flow kit."],
    ["Profitec’s current GO","https://www.profitec-espresso.com/en/products/go","The newer GO has a 210 mm body, OLED display, PID and timed brewing buttons."],
    ["LELIT’s Elizabeth PL92T","https://www.lelit.com/product/elizabeth-pl92t/","Two boilers let the 320 mm Elizabeth steam while espresso is pouring."],
  ]);
  const models: ComparisonInput[] = [
    {name:'La Pavoni Mini Cellini',priceClass:'€1,247 EU reference',quickDecision:'Buy it for the E61 if you usually stop after espresso.',dimensions:'240 mm wide',heating:'0.8 L single boiler',coffeeSetup:'Manual lever and pump gauge',milkWorkflow:'Heat for steam, then cool for coffee',bestFor:'One or two straight shots'},
    {name:'LELIT Mara X PL62X',href:path('lelit-mara-x'),priceClass:'Compare the delivered price with the Mini',quickDecision:'Save 15 mm of width and steam during the pour.',dimensions:'225 mm wide',heating:'1.8 L heat exchanger',coffeeSetup:'Lever and temperature selector',milkWorkflow:'Separate steam supply while brewing',bestFor:'A narrow bar serving cappuccinos'},
    {name:'ECM Classika PID',href:path('ecm-classika-pid-flow-control'),priceClass:'Check whether the flow kit costs extra',quickDecision:'Use the display to change temperature and time a shot.',dimensions:'250 mm wide',heating:'0.75 L single boiler',coffeeSetup:'PID and shot counter',milkWorkflow:'Switch to steam temperature',bestFor:'Comparing light and darker roasts'},
    {name:'Profitec GO 2.0',href:path('profitec-go-2-0'),priceClass:'Price the two-button revision',quickDecision:'Free up 30 mm and save the shot time.',dimensions:'210 mm wide',heating:'0.3 L single boiler',coffeeSetup:'PID and timed brew buttons',milkWorkflow:'Manual steam in a separate step',bestFor:'Making space for the grinder'},
    {name:'LELIT Elizabeth PL92T',href:path('lelit-elizabeth'),priceClass:'Compare the two-boiler option',quickDecision:'Let a separate boiler look after the milk.',dimensions:'320 mm wide',heating:'Two independent boilers',coffeeSetup:'Push-button brewing',milkWorkflow:'Simultaneous espresso and steam',bestFor:'Two different drinks at breakfast'},
  ];
  return {
    ...review, updated:'2026-12-15',
    title:'La Pavoni Mini Cellini Review – The LELIT Mara X Is 15 mm Narrower',
    description:'A 24 cm E61 with a manual shot lever and pump gauge. See what happens after frothing milk, how much depth to allow and which US model to check.',
    verdictLabel:'For a short run of straight espressos',
    verdict:'I’d buy the Mini Cellini for a morning double and the pleasure of ending the shot with a flick of the lever. Its 24 cm steel case makes room for a full E61 group. For two cappuccinos I’d choose the LELIT Mara X at a similar price. It fits into 22.5 cm of width and can steam while you brew. The Mini has to heat up for milk and cool down for the next coffee.',
    assessment:'The strongest case for the Mini is a good local price on a traditional E61 for someone who rarely reaches for the steam knob.',
    imageAlt:'Stainless La Pavoni Mini Cellini with an E61 brew lever, pump pressure gauge and steam wand',
    author:{...review.author,note:'I checked the gauge against La Pavoni’s operating manual and parts diagram. The label in the catalog can send you looking at the dial for the wrong thing.'},
    price:{label:'La Pavoni EU list price',msrp:'€1,247',numeric:'1247',currency:'EUR',checked:'December 15, 2026',typical:'Stainless LPSMCS01EU with Schuko plug. The US option has its own price and electrical specification.'},
    links:[
      {label:'Check the stainless EU Mini Cellini',href:sources[0].href,primary:true,note:'LPSMCS01EU, 220–240 V.'},
      {label:'Read La Pavoni’s operating instructions',href:sources[2].href,note:'See the pump gauge and instructions for brewing after steam.'},
    ],
    bestFor:['A household that usually orders espresso first and last','A buyer who already owns an espresso grinder and 58 mm tools','Someone who likes to control each shot by hand'],
    avoidIf:['You alternate cappuccinos and espressos all morning','You need to choose a brew temperature in degrees','The machine must slide out from under a shelf every day'],
    pros:['A chromed brass E61 group in 240 mm of width','The dial helps you compare pump pressure and flow','A 2.9 L tank leaves water for rinsing as well as brewing'],
    cons:['The return from steaming takes several steps','Temperature and elapsed seconds stay off the panel','The 18 kg body is awkward to move for refills'],
    facts:facts([
      ['Scored machine','Silver LPSMCS01EU, 220–240 V, 1,400 W and Schuko plug'],
      ['US version','Silver LPSMCS01US discussed separately. Check the plate and plug.'],
      ['Body','240 mm wide, 420 mm deep, 370 mm tall and 18 kg'],
      ['Group','Chromed brass E61 and a 58 mm double-spout holder'],
      ['Heating','One 0.8 L stainless boiler with separate brew and steam settings'],
      ['Gauge','Pump pressure, 0–16 bar scale'],
      ['Water supply','Removable 2.9 L tank with a low-water alert and no plumbing option'],
      ['Steam and water','Shared stainless wand with a rotary valve'],
      ['Included','Single, double and blind filters, brush, scoop and ABS tamper'],
    ]),
    quickAnswers:questions([
      ['Is the Mini smaller than the Mara X?','The Mini is 15 mm wider. Compare working depth with both handles fitted.'],
      ['What does the lever do?','It starts and stops the pump. Your hand decides when the shot is finished.'],
      ['Does the Mini have a PID?','The original Mini has a ready light. There is no temperature menu or shot timer.'],
      ['What does the dial read?','It follows pump pressure during brewing. It cannot tell you when the boiler is ready for steam.'],
      ['Can I use 58 mm tools?','Yes. La Pavoni specifies 58 mm inside the holder. Check depth and lug fit for a replacement assembly.'],
      ['Can I steam while brewing?','No. For two cappuccinos, pull the shots together before switching to steam.'],
    ]),
    alternatives:alternatives(models),
    evaluation:evaluation(disclosure,{
      espresso:['A lever, a scale and a view of the pump gauge give you enough information to repeat a favorite shot.','Choose a PID machine if changing temperature is part of every new bag.',[1,3,4,5],
        ['Group','The E61 uses a pump.','Stop at the weight you enjoy.'],
        ['Dose','The manual covers 7–16 g across the supplied baskets.','Check the double before adapting a larger recipe.'],
        ['Cup','Olivia Wolfe reported consistent crema over a short session.','Taste the coffee before drawing conclusions from appearance.']],
      milk:['The wand made smooth milk in a short shop trial. Waiting for the next espresso is the bigger concern.','Plan around the order of the drinks.',[3,5,8,16],
        ['Preparation','The machine has to heat for steam.','Finish the espresso first.'],
        ['Milk','Wolfe found the steam forceful.','Ask to try a small pitcher.'],
        ['Next shot','The manual describes a refill and cooling sequence.','For alternating orders compare a heat exchanger.']],
      workflow:['The front lever gives direct control over the end of each pour.','Expect to keep a scale or timer in sight.',[1,2,3,9],
        ['Heat','The ready lamp cycles.','Build the same warm-up into breakfast.'],
        ['Water','The 2.9 L tank lifts out.','Allow room above the cup shelf.'],
        ['Weight','The steel machine weighs 18 kg.','Check access without sliding it forward.']],
      build:['A stainless boiler and chromed brass group sit inside a narrow, heavy machine.','A regional parts source matters if you keep it for years.',[1,2,4,11,13],
        ['Cabinet','The EU depth is 420 mm.','Allow for the plug and the handle.'],
        ['Service','La Pavoni shows distinct 120 V parts.','Send the serial number with a service inquiry.'],
        ['Cleaning','A brush and blind filter are included.','Keep them with the machine when buying used.']],
      features:['The pump dial and ready light answer two different questions.','They help you work by feel but give no numerical brew temperature.',[1,3,4,17],
        ['Gauge','The drawing identifies a 0–16 bar instrument.','Read it while the shot runs.'],
        ['Heating','A light signals readiness.','Wait for it after changing modes.'],
        ['Timing','There is no built-in shot clock.','Use a scale with a timer.']],
      value:['The Mini makes sense when you want an E61 and the local offer leaves money for a suitable grinder.','A narrow milk station can fit a Mara X in less width.',[1,7,15,16,18,19],
        ['Width','The Mara X is 225 mm across.','Measure the remaining space for the grinder.'],
        ['Drink order','The Elizabeth separates brewing and steaming.','Allow another 80 mm over the Mini.'],
        ['Space','The newer GO is 210 mm wide.','Choose it if timed buttons appeal more than the lever.']],
    }),
    article:{
      ...review.article,
      methodology:'<p>' + disclosure + '</p><p>The scores refer to the stainless European LPSMCS01EU. Wolfe used a black regional version for a short session. Neither the shop trial nor the manufacturer supplies a timed comparison of cold starts or steam recovery against the Mara X. The US listing needs its own electrical check.</p>',
      sections:sections({
        orientation:['Mini Cellini or Mara X','The width comparison favors the Mara X',`
          <p>If you have 23 cm left beside the grinder, the Mini Cellini won’t go in. The ${linkedReview('lelit-mara-x','LELIT Mara X PL62X')} measures 22.5 cm across, so its case might. A gap that tight still calls for a check of the steam wand, handles and clearance around the machine.</p>
          <p>The bigger difference is what fits <em>inside</em>. The Mini has a 0.8 L stainless boiler that heats water for espresso and then climbs to a higher temperature for steam. The ${cite(7,'Mara X')} runs brew water through a heat exchanger inside its 1.8 L boiler. ${cite(16,'Home Barista Corner’s Mara X V2 demonstration')} shows coffee and milk underway together. That helps even if you prefer to do one job at a time. You can start the next espresso without taking the machine out of steam mode.</p>
          <p>Check the full name on a La Pavoni listing. The silver machine here is <strong>LPSMCS01EU</strong>. La Pavoni also makes a ${cite(14,'Mini Cellini X with a heat exchanger')}. That last letter changes the advice about making two drinks.</p>`],
        setup:['Counter depth','Ask for two measurements with the handle fitted',`
          <p>${cite(2,'La Pavoni’s EU sheet')} gives a depth of 420 mm. LELIT publishes 520 mm for the Mara X, while ${cite(15,'Canadian dealer Édika')} lists 410 mm. It’s tempting to call the Mini a full 10 cm shallower. The sources don’t identify the same endpoints, so I wouldn’t order on that assumption.</p>
          <p>Ask the dealer to measure from the back of the cabinet to the front feet, then to the end of the locked handle. The first measurement tells you whether the machine can stand securely. The second tells you how far the handle may stick out over a walkway. Allow room for the cable behind it.</p>
          <p>Finally check the shelf above the 370 mm body. The 2.9 L tank comes out from the top and there’s no water line. Sliding 18 kg of steel forward each time you need to reach the tank takes some of the charm out of that narrow case.</p>`],
        espresso:['The first double','A lever for choosing when to stop',`
          <p>Lift the short E61 lever and the vibration pump runs. Lower it and the pour ends. The pump supplies the force. If you know La Pavoni from its tall piston machines, this is a much smaller movement and a different way to make a shot.</p>
          <p>${cite(3,'Section 5.2 of the manual')} allows 7 to 16 g across the supplied filters. I’d try 16 g in the double and stop near 32 g in the cup as a first taste. That’s an example to help you compare shots. La Pavoni’s own recipe uses milliliters, and crema makes it hard to convert a mark on a glass into a weight.</p>
          <p>${cite(5,'Olivia Wolfe at Livingetc')} used La Pavoni’s Kube Mill and pulled about eight shots on a black Mini in a shop. She liked the consistency of the crema. She didn’t measure the temperature at the coffee or compare those cups against a Mara X. If your favorite light roast usually needs a change of temperature, I’d try it on the Mini before giving up an adjustable PID.</p>`],
        milk:['A second cappuccino','Brew both doubles before you reach for the milk',`
          <p>For two cappuccinos I’d pull both doubles, switch to steam once and then froth the milk. The first cup waits a little longer, but you spare yourself a trip back down to brewing temperature between cups. Two smaller drinks can share a double from the twin spouts if you like less coffee in each.</p>
          <p>Wolfe found it easy to get silky milk and warned that the wand felt powerful. That answers a different question from how soon you can make another espresso. ${cite(8,'Alternative Brewing')} describes the climb to steam temperature. Section 5.5 of the manual covers the return journey. After steaming, the Mini needs the boiler refilled, a cooling flush and the ready light before another shot.</p>
          <p>At a demonstration, order a cappuccino and then a straight espresso <em>after</em> the milk is poured. Time the gap yourself. If someone regularly joins you halfway through breakfast, that wait will tell you more than the steam power on the first drink.</p>`],
        workflow:['From a cold start','What the ready light can tell you',`
          <p>The operating light tells you when the machine has reached its working temperature. La Pavoni then calls for about ten seconds of water through the group with the holder in place to bring those parts up to temperature. A cold handle and a cold cup can still take heat from a small espresso.</p>
          <p>La Pavoni describes a quick warm-up. ${cite(6,'Coffeeness')} points out how much metal an E61 has to heat, but the author was still waiting to test this machine. I wouldn’t put a fixed number of minutes on either claim. For a shop visit ask them to leave one machine cold. Try the first espresso after the prescribed warm-up and another a little later with the same dose and grind. If you prefer the second, plan breakfast around that one.</p>`],
        build:['Care and access','Keep the blind filter and the brush',`
          <p>The third basket in the box has no holes. It’s for cleaning the group. ${cite(3,'Section 6')} describes brushing around the seal, using the blind basket with cleaner and rinsing the group afterward. That job is separate from emptying the tray and cleaning the wand after milk. On a used machine I’d ask the owner to show me the cleaning kit.</p>
          <p>A new handle can lock a little off center. La Pavoni even illustrates how the final position changes as the seal settles. A handle sitting at an angle on its own would worry me less than a seller who can’t show a dry seal during a shot.</p>`],
        features:['Reading the dial','Why the needle moves when you brew',`
          <p>The front dial shows <strong>pump pressure</strong>. La Pavoni’s general specification calls it a boiler gauge, which is confusing if you’re watching it while waiting for steam. Item 6 in the ${cite(3,'operating manual')} names the pump. The ${cite(4,'factory parts drawing')} agrees and specifies a 0–16 bar scale.</p>
          <p>La Pavoni suggests looking for roughly 8 to 9 bar during extraction. If the needle stays low and the coffee races through, keep the dose steady and try a finer grind. If the gauge climbs high and the pour barely moves, try a coarser setting. The useful information is how the reading changes alongside the flow.</p>
          <p>The 15 bar figure on the sales page describes the pump’s rating. The dial can’t tell you the exact pressure at the bed of coffee or how hot the water is. For steam, watch the ready light.</p>`],
        value:['Two electrical versions','What I’d check before paying for a silver Mini',`
          <p>${cite(1,'La Pavoni')} listed the stainless LPSMCS01EU at €1,247 on December 15, 2026. It comes with a Schuko plug, a double-spouted holder and an ABS tamper. I’d put the rest of the budget toward a grinder that can make small changes and a scale that fits beneath the spouts.</p>
          <p>For North America, ${cite(11,'European Gift &amp; Houseware')} identifies the silver model as <strong>LPSMCS01US</strong>, but its table pairs 110 V with 50 Hz and a Schuko plug. ${cite(12,'The Kitchen Barista')} lists 110/120 V. ${cite(13,'Germain Larivière')} prints 220–240 V beside the US code. La Pavoni’s drawings confirm that 120 V parts exist. Only the actual unit’s label settles what will arrive.</p>
          <p><strong>US option.</strong> Ask for photos of the rating plate and plug, plus written confirmation of local service, condition and returns. I’d pass if the seller can’t verify the electrical rating. Coffeedant may earn a commission from this link. <a href="https://www.amazon.com/dp/B0D5JTCGVK?tag=coffeedant03-20" rel="nofollow sponsored noopener">Check the silver Mini Cellini LPSMCS01US on Amazon US</a>.</p>`],
        comparisons:['Five machines','What fits beside the grinder?',comparisonTablesHtml('La Pavoni Mini Cellini',models,'Widths refer to the machine bodies. Leave working room for the wand, portafilter and refills. The EU reference was checked on December 15, 2026.')],
        ownership:['At home','Who has time to wait?',`
          <aside class="review-community-evidence" aria-labelledby="mini-cellini-owner-title"><h3 id="mini-cellini-owner-title">Two Mini Cellini owners on getting started</h3><ul>
          <li><strong>Epegos</strong> paired the Mini with a Eureka Mignon Zero 55s in Germany. Making one or two coffees a day for one person left little reason to worry about the warm-up or the single boiler.</li>
          <li><strong>CorrectAd5817</strong> found the first coffees watery. An attempt to use the gauge to help prompted a debate about which pressure it measured.</li></ul></aside>
          <p>The ${cite(9,'solo setup')} is where I’d most happily recommend the Mini. The ${cite(10,'second discussion')} shows why I’d ask for a grinder demonstration with the machine. Watch two pours at different grind settings and the same dose. You’ll learn how to read the dial with the cup in front of you, even though the cause of that owner’s thin coffee remains unknown.</p>`],
        recommendations:['Where to spend the difference','Which part of the Mini would you change?',recommendationCardsHtml([
          card('lelit-mara-x','LELIT Mara X','More milk drinks','A heat exchanger allows steam during the shot in a slightly narrower case.'),
          card('ecm-classika-pid-flow-control','ECM Classika PID','Adjustable temperature','Keep the lever routine and add a temperature display. Check if the flow valve comes fitted.'),
          card('profitec-go-2-0','Profitec GO 2.0','More grinder space','The two-button GO leaves 30 mm more space beside the grinder.'),
          card('lelit-elizabeth','LELIT Elizabeth','A shared morning','Separate boilers and a programmable shot let you turn to the milk while coffee pours.'),
        ])],
        faq:['Before you order','Accessories and other versions',faqHtml(questions([
          ['Does it come with a bottomless portafilter?','La Pavoni lists one double-spouted holder in the EU kit. Check the bundle if a seller shows a second handle.'],
          ['How much water can I draw for an Americano?','Section 5.4 recommends a maximum of 200 ml. For a large mug I’d use a kettle and keep the Mini ready for espresso.'],
          ['Can I plumb it in later?','The standard Mini uses a removable tank. La Pavoni lists no direct supply connection.'],
          ['Can I time a shot on the machine?','The dial measures pressure. Put a timer on your scale or consider the Classika PID if you want seconds on the panel.'],
          ['Is a Mini Cellini X just another color?','The X adds a heat exchanger. Black, white and stainless finishes also exist on the original single-boiler design. Check the full model name.'],
          ['Can I use an existing 18 g basket?','Check its depth against the double-spouted holder and the clearance above the grounds. The stock dose guide ends at 16 g.'],
        ]))],
      }),
      sources,
      finalTitle:'Order an espresso after the milk',
      finalVerdict:['If you can finish a cappuccino, refill the boiler and get back to espresso at a pace you enjoy, the Mini makes a lovely case for keeping the short lever and simple controls. A good price from a dealer who services it would settle the decision for me.','At similar prices I’d take the Mara X for mixed orders. It saves 15 mm beside the grinder and the second drinker can change their order without holding up breakfast.'],
    },
    video:{...review.video,note:'Alternative Brewing is a retailer. Its demonstration covers the exposed E61 and the change to steam mode on the single-boiler Mini.'},
  };
}
