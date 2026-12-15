import type { MachineReviewData as Review, ReviewDimensionId } from '../reviews';
import { faqHtml } from '../batch-review-builder';

const disclosure = 'Coffeedant has not brewed with this machine. We compared the original EC9155 instructions with independent espresso and milk tests, then checked how owners handled the eight grinder positions.';
const questions = (items: string[][]) => items.map(([question, answer]) => ({ question, answer }));
const facts = (items: string[][]) => items.map(([label, value]) => ({ label, value }));

export function applyArte08(review: Review): Review {
  if (review.slug !== '/espresso-machine/delonghi-la-specialista-arte/') return review;
  const ratings: Record<ReviewDimensionId, [string, string, string, string[]]> = {
    espresso: ['When one click changes the pour', 'The Arte produced sweet espresso in GearLab’s test, though the shots felt a little thin. The eight grind positions can leave a gap between a fast pour and a stalled one.', 'A familiar medium roast makes a good starting point.', ['Start with the double basket and record what goes in and what lands in the cup.','Save the three temperature choices for a later taste comparison.']],
    milk: ['A little more time with the jug', 'GearLab’s baristas poured latte art with fine foam from the manual wand. They also found steaming slow.', 'The gentler pace gives you time to correct the position of the tip.', ['Watch the surface as you lower the pitcher to introduce air.','For two drinks have both cups ready before switching to steam.']],
    workflow: ['How to keep the dose in the basket', 'The clip-on funnel keeps loose coffee inside the rim as you move the handle from the grinder to the mat.', 'The kit makes sense if you enjoy the preparation and dislike sweeping up grounds.', ['Choose the one- or two-cup basket before grinding.','Remove the funnel after tamping and check the level inside the basket.']],
    build: ['One body for two appliances', 'The grinder sits beside the group. That saves a second power cable and ties the burrs to the same appliance you use for espresso.', 'Check hopper clearance and leave space for the mat.', ['Look at the height under any cabinet with the bean lid open.','For a used unit, ask the seller to grind coffee as well as pull a shot.']],
    features: ['Three ways to use hot water', 'Espresso, Americano and hot water have their own positions. Cold extraction arrived with the Arte Evo.', 'Check for EC9255 on the box if you want the cold recipe.', ['For a longer cup, compare the automatic Americano with an espresso diluted to taste.','A glass full of ice gives you an iced espresso with either model.']],
    value: ['What else would you buy?', 'A tamper, milk jug, mat and dosing guide are already part of the original package.', 'Owning an espresso grinder already takes away much of that advantage.', ['Include the cost of any missing accessories when you price a used machine.','Compare with a Bambino Plus and your own grinder if you would prefer automatic milk.']],
  };
  const sections: Record<string, [string, string, string]> = {
    orientation: ['Buying the original Arte', 'The number I’d write on the coffee bag', `
      <p>Imagine finding a bag of espresso you like and wanting to buy it again. I’d write two numbers on the bag. The first is the setting on the grinder. The second is the position of the dose dial on the front. That second number can easily fool someone who’s used to weighing coffee.</p>
      <p>In his <a href="#arte-techlicious">home test for Techlicious</a>, Josh Kirschner kept coming back to dial positions between 15 and 20 with his medium and medium-dark roasts. He was recording a position on a scale that goes to 40. He hadn’t weighed out 15 to 20 grams. Your beans could fill the basket at a different number.</p>
      <p>That’s the appeal of the original <a href="#arte-support">La Specialista Arte EC9155MB</a> for someone leaving capsules behind. Once you’ve found a pair of settings you like, you can make the same order tomorrow without setting a separate grinder on the counter. The trouble comes when the coffee needs a setting halfway between two clicks.</p>`],
    setup: ['The first bag', 'Let the basket tell you when it’s full', `
      <p>Start with one basket. I’d pick the double, match it with the 2x button and leave it in the 51 mm handle for the week. The single gives you a second recipe to learn, and Kirschner found the baskets fiddly to swap.</p>
      <p>Fit the dosing guide before you slide the handle into the grinder. Keep it in place when you take the handle to the mat. The rim gives the mound of loose coffee somewhere to go as you press the tamper down. Lift the guide away and look inside the basket.</p>
      <p>The <a href="#arte-manual">EC9155 instructions</a> show a fill mark. Coffee that sits well below the mark after tamping calls for more grounds. If it’s piled above, back the front dial off. A scale will tell you what that position delivers with the beans in your hopper. Check it again when you open a different bag.</p>
      <p>If the hopper is nearly empty, look before you tamp. Kirschner found the grinder could finish its cycle after the beans ran out. A visibly short dose in the handle can explain a sudden fast shot even if the dials haven’t moved.</p>`],
    grinder: ['Eight settings', 'How close can two clicks get you?', `
      <p><a href="#arte-owner-dial">An Arte owner writing as iAttackNoobs</a> supplied a particularly useful example. On the third-finest setting, 15 grams in the basket gave them 40 grams in the cup in about 20 seconds. They found the shot sour. One step finer often stopped the flow. They had better luck at 16 or 17 grams, with uneven results.</p>
      <p>That account also mentions two temperatures and several doses. It’s impossible to pick a winning combination from it. What you can take away is a way of deciding whether you’ll enjoy the machine.</p>
      <p>Pick a weight for the finished espresso and keep it steady. If one click gives you a fast, sharp shot and its neighbor barely drips, go back to the faster setting and try a little more coffee, staying within the basket’s fill guide. Record the taste and how long it took to reach the same weight. If the basket is already full, leave the dose alone.</p>
      <p>I’d be happy doing that once for a regular house blend. If your idea of a good Saturday is opening three different bags and comparing them, a separate grinder with smaller steps will make the experiment easier.</p>`],
    espresso: ['In the cup', 'A sweet finish and a lighter body', `
      <p><a href="#arte-gearlab">GearLab’s tasting panel</a> found a little bitterness up front, sweetness afterward and less body than the testers expected. They liked the espresso overall. If thick, syrupy shots are the whole reason you’re buying a machine, I’d try one straight before you judge the Arte by a cappuccino.</p>
      <p>The standard baskets rely on the grounds to slow the water down. Watch the gauge during a pour, then look at how much espresso reached the cup. A needle in the marked range can’t tell you whether you kept the shot running past the point where it tasted good.</p>
      <p>Once the same coffee pours at a similar pace twice, try one of the other two temperature settings. With the dose and finished weight written down you’ll have a fair chance of tasting what that change did.</p>`],
    milk: ['Learning the wand', 'Slow steam can help with the first few lattes', `
      <p>The part of GearLab’s test that would sell me on this machine is the milk. Their baristas found the wand slow and steady, made fine, glossy foam and poured latte art with it. They already knew how to move a pitcher. A beginner gets the same time to react, plus a little practice to do.</p>
      <p>For the first drink, aim for milk that still moves as one when you swirl the jug. A stiff cap of foam drifting on top is a reason to spend less time adding air next time. The <a href="#arte-video">Home Coffee Solutions demonstration</a> is useful for seeing how much space the pitcher needs beside the machine.</p>
      <p>The <a href="#arte-uk-support">EC9155 family guidance</a> describes a single heating system. Pull your espresso first, then move to steam. If you make a pair of flat whites together, try brewing both shots before you pick up the jug. You avoid switching back to coffee halfway through.</p>`],
    workflow: ['Daily use', 'An Americano without the kettle', `
      <p>The grinder stops on its own. From there you tamp, remove the funnel, fit the portafilter and start the drink. Pick Americano and the machine adds hot water, saving you the kettle and the trip to the milk jug. For a shorter cup I’d use Espresso and add hot water until it tastes right.</p>
      <p>A latte adds a pitcher, a cloth for the wand and a stop at the sink. Leave a spot for the damp handle and another for the dry dosing guide. Anyone sharing a narrow counter with a dish rack will appreciate the difference on the second coffee.</p>`],
    build: ['At the counter', 'Leave room for the handle and your hands', `
      <p>Allow about 11.2 inches across for the machine itself. Then put your tamping mat where you expect to use it, with the handle pointing out over the edge. Check that you can move it from the grinder to the mat and back into the group without knocking a cup off the tray. The mat belongs in that measurement.</p>
      <p>There’s another measurement above the machine. Can you open the hopper lid and tip coffee in with a cabinet overhead? I’d rather use a small scoop than slide the entire machine forward every two days. Ask for a photo of the lid open if the gap looks close.</p>
      <p>If you already have a separate espresso grinder, lay out the footprint of a <a href="${import.meta.env.BASE_URL.replace(/\/$/, '')}/espresso-machine/breville-bambino-bes450/">Breville Bambino</a> next to it. The Arte saves a plug. A small machine beside a grinder you like could save you the cost of buying a second set of burrs.</p>`],
    features: ['Original or Evo', 'Which Arte gets the cold recipe?', `
      <p>For this review I used the US EC9155MB. Look for the eight-position grinder, the front dose dial and the Espresso, Americano and hot water choices. You get three brewing temperatures, a separate hand tamper and the My LatteArt steam wand.</p>
      <p>Some listings group multiple generations under one name. If you see a cold extraction recipe in the photos, check the carton. The <a href="#arte-evo">EC9255 Arte Evo</a> has that program. With the original Arte you can brew espresso and pour it over ice, which is how I’d make an iced latte anyway.</p>
      <p>Choose the Evo if the cold recipe is the reason you’re interested. If all you want is a flat white, compare the price for a complete kit before paying extra for a program you may never use.</p>`],
    owners: ['Two kitchens', 'How often do you switch coffee?', `
      <p>The most revealing difference between two owners is what happened after they finished experimenting. One settled on favorite beans. The other was still working through the settings.</p>
      <aside class="review-community-evidence" aria-labelledby="owners-reddit-title"><h3 id="owners-reddit-title">What changed after the first bag</h3><ul>
      <li>AbeRod1986 described about a year with the machine. Finding the right beans and grind took some work, then the same setup delivered espresso they liked every day.</li>
      <li>iAttackNoobs tried doses from 15 to 18 grams and several grind settings. Even the best combination was hard to repeat.</li>
      </ul></aside>
      <p>The <a href="#arte-owner-long">first discussion</a> includes another buyer coming from Nespresso who wanted to keep everything in one appliance. The <a href="#arte-owner-dial">second owner</a> was already weighing shots. I’d be comfortable recommending the Arte to someone trying to repeat a favorite café order. A person who enjoys changing origins every few days has more to gain from a separate grinder.</p>`],
    ownership: ['Buying used', 'Ask for a second grind', `
      <p>A seller can demonstrate the pump with an empty basket. I’d ask for two doses of coffee as well. Use the same beans and front dial position for both and look at the fill level after tamping. Two very different fills are worth investigating before money changes hands. They don’t tell you which part, if any, needs replacing.</p>
      <p>Count the small pieces in the photos. I’d want both filter baskets, the dosing guide, the tamper, the mat and the jug. A replacement guide needs to fit the handle and the space under the grinder. Use the model code on the label when you check <a href="#arte-parts">parts availability</a>.</p>
      <p>On <a href="#arte-owner-grinder">r/espresso</a>, access to the hopper and burrs came up as a concern. Inspect the cleaning routine in the manual before buying, especially if you regularly switch to oily dark roasts. For a grinder problem beyond routine cleaning, check the <a href="#arte-support">US service options</a> for the entire machine. With separate units, you can take a grinder in for service and keep making espresso with coffee ground at the shop.</p>`],
    faq: ['Questions before buying','La Specialista Arte EC9155MB questions',faqHtml(questions([
      ['Does 18 on the front dial mean 18 grams?', 'The number is a repeatable position. Weigh the grounds with your beans and chosen grind setting if you need a dose in grams.'],
      ['Can I use preground decaf?', 'Yes. Load the basket yourself, tamp and brew. You can leave the regular beans in the hopper.'],
      ['Can I make a long black?', 'Add hot water to your cup first and brew espresso over it. Use the Americano program when you want the machine to handle the water portion.'],
      ['Does the Arte tamp the coffee?', 'You press down with the supplied hand tamper. The guide keeps loose coffee inside the basket while you work.'],
      ['Is there a setting for automatic milk?', 'Milk texture is up to you. For automatic milk with a removable handle, consider the Bambino Plus.'],
      ['Will accessories from a 54 mm Breville fit?', 'Check compatibility with the Arte’s 51 mm basket and handle. A 54 mm tamper is too wide.'],
    ]))],
  };

  return {
    ...review,
    updated: '2026-12-15',
    title: 'De’Longhi La Specialista Arte Review – Eight Grind Settings and a Dial That Goes to 40',
    description: 'The EC9155MB has two controls for ground coffee. Learn which one changes the grind, how to read the dose dial and when a separate grinder makes more sense.',
    verdictLabel: 'A good fit for a regular house blend',
    verdict: 'The La Specialista Arte gives you eight choices for how fine to grind. The big dial that goes to 40 changes how much coffee lands in the basket. I’d buy the EC9155MB to learn flat whites with one favorite blend. For a different bag every weekend, I’d spend more of the budget on a grinder with smaller steps.',
    assessment: 'Josh Kirschner found the dosing funnel reduced the mess between grinder and tamper. The steam wand gives you time to learn how to move the milk. Neither can help when your ideal grind falls between two clicks.',
    author: {...review.author,note:'I compared the dose settings in Josh Kirschner’s kitchen with weighed shots from an Arte owner and checked which controls belong to the original EC9155MB.'},
    price:{...review.price,label:'Original US EC9155MB',msrp:'Check price',numeric:'',typical:'Check the model plate and included dosing kit.',checked:'December 15, 2026'},
    facts:facts([['US model','EC9155MB'],['Grind size','Eight settings'],['Front dial','Dose reference from 0 to 40'],['Portafilter','51 mm, hand tamped'],['Temperature','Three brewing settings'],['Milk','Manual My LatteArt wand']]),
    quickAnswers:questions([
      ['Which control changes grind size?', 'Turn the selector at the hopper. The front dial adjusts the dose.'],
      ['Is 20 a weight?', 'It’s a dial position. The actual weight varies with your coffee.'],
      ['How do I check the dose?', 'Tamp, lift the guide away and check the line inside the basket.'],
      ['Can I steam while brewing?', 'Finish your espresso first, then switch to steam.'],
      ['Which model has cold extraction?', 'Look for the EC9255 Arte Evo.'],
      ['Who should buy the original?', 'A regular latte drinker who wants to learn the wand and stick with one blend.'],
    ]),
    bestFor:['A first portafilter after a capsule machine','Flat whites made with the same beans most mornings','Learning manual milk with a steady wand'],
    avoidIf:['You compare several coffees every week','You already have a grinder you like','You want the machine to pour the milk'],
    pros:['The dosing guide stays on for tamping','A gentle wand gives beginners time to adjust','An Americano needs no separate kettle'],
    cons:['One grinder click can change the pour considerably','A nearly empty hopper can leave a short dose','Coffee and steam take turns'],
    evaluation:{...review.evaluation,basis:{...review.evaluation.basis,disclosure},dimensions:review.evaluation.dimensions.map(d=>{
      const [title,reason,buyerMeaning,intro]=ratings[d.id];
      return {...d,reason,buyerMeaning,evidenceStatus:reason,deepDive:{...d.deepDive,title,intro}};
    })},
    article:{
      ...review.article,
      methodology:'<p>'+disclosure+'</p><p>Kirschner’s dial positions describe his beans. The weighed doses come from an individual owner. GearLab supplied the tasting and steaming results. We used the US listing for the model and package and excluded the Arte Evo cold extraction program.</p>',
      sections: review.article.sections.map(s=>{
        if(s.id==='compare')return {...s,title:'When the Barista Pro or Bambino Plus makes more sense',html:s.html
          .replace('Legacy/current-retailer EC9155 stock','Original Arte with grinder')
          .replace('Choose for an included grinder, manual milk and a compact guided station at a strong sale price.','Choose the Arte if you want to move from capsules to grinding and steaming your own coffee.')
          .replace('$499.95 machine plus grinder','Allow for a grinder')
          .replace('$899.95 official US price','Compare LatteCrema models')
          .replace('One heating system; quick sequential coffee and steam use','Espresso first, then steam')
          .replace('EC9155 and EC9255 are not interchangeable. Dimensions and bundles should be checked against the exact US listing before purchase.','Check the US model label, body dimensions and included kit. Allow room for the handle and tamping mat.')};
        if(s.id==='related')return {...s,title:'If the eight settings give you pause'};
        if(!sections[s.id])return s;
        const [eyebrow,title,html]=sections[s.id];return {...s,eyebrow,title,html};
      }),
      finalTitle:'Would I buy the original Arte?',
      finalVerdict:['I would for a morning flat white with one reliable blend. The steam wand and funnel are the two parts I’d miss most on a cheaper setup. If the coffee changes every few days, I’d buy a smaller espresso machine and keep the grinder separate.'],
    },
    video:{...review.video,note:'Watch how the handle moves from the grinder to the tamping mat in this EC9155 demonstration by retailer Home Coffee Solutions.'},
  };
}
