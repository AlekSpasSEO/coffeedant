import type { MachineReviewData, ReviewDimensionId } from '../reviews';
import { buildUpgradeReview, type UpgradeReviewProfile } from './upgrade-next-ten-factory';

type Dimension = UpgradeReviewProfile['dimensions'][ReviewDimensionId];
const dim = (score:number,claim:string,consequence:string,status:string,signals:[string,string,string],label?:string):Dimension => ({score,claim,consequence,status,signals,label});
const official = 'https://www.baratza.com/en-us/product/sette-270wi-230v-coffee-grinder-zcg1279';
const catalog = 'https://www.baratza.com/en-us';
const manual = 'https://assets.breville.com/ZCG1279/manual-sette270wi-v2.4-EN.pdf';
const kaffeemacher = 'https://kaffeemacher.de/en/blogs/coffee-knowledge/baratza-sette-270';
const coffeeness = 'https://www.coffeeness.de/en/baratza-sette-270-review/';
const craft = 'https://craftcoffeespot.com/grinder/baratza-sette-270-270wi-review/';
const owner = 'https://www.reddit.com/r/espresso/comments/1vfrki0/250_for_sette_270wi_worth_it/';
const repair = 'https://www.reddit.com/r/espresso/comments/1mikzbk/weak_sound_during_grind_then_shut_down_fully/';
const hero = 'https://assets.breville.com/cdn-cgi/image/width%3D902%2Cformat%3Dauto%2Cquality%3D80/ZCG1279/ZCG1279BLK1BUC1A.png?pdp=';

const profile: UpgradeReviewProfile = {
  excludeSelfFromAlternatives:true,
  key:'baratza-sette-270wi-us-20261215', slug:'/grinder/baratza-sette-270wi/', productId:'CD-GR-000010',
  brand:'Baratza', model:'Sette 270Wi', sku:'US 120 V, visible product model ZCG1279BLK1BUC1A; catalog SKU 11279Wi-120V-B',
  category:'Weight-dosing conical-burr espresso grinder', brandPath:'/grinder/',
  title:'Baratza Sette 270Wi review: weigh the dose, plan for the noise',
  description:'Research-led US Baratza Sette 270Wi review: exact 120 V identity, integrated weight dosing, hopper routine, independent noise and cup evidence, care and alternatives.',
  overview:'The Sette 270Wi is for someone who repeats espresso doses from a hopper and wants the grinder to stop at a saved weight. Its integrated Acaia scale removes one weighing step, while the open vertical path and convertible fork keep the grounds close to the basket. The purchase turns on two less glamorous facts: Baratza’s manual says the weight mode works best with beans left in the hopper rather than true single dosing, and an independent sample was conspicuously loud. If you weigh each new coffee before loading, much of the Wi premium buys a feature you have already bypassed.',
  verdictLabel:'A fast hopper grinder for repeated weighted doses, with a loud and serviceable tradeoff',
  verdict:'Buy the US Sette 270Wi when direct-to-portafilter weight dosing is a task you will repeat daily. Baratza documents three gram-based presets, a 40 mm conical burr set and a convertible holder. Coffeeness found two chosen output weights close to target on one sample; Kaffeemacher measured high sound and preferred other grinders’ espresso cups in its separate European comparison. Those results differ by method and coffee. The official US page displays $599.95 before tax, but a category page showed a promotion; verify the exact 120 V unit and actual cart rather than assuming the list display is the checkout total.',
  assessment:'An unusually direct weight-dosing workflow, supported by manufacturer instructions and mixed independent use; no Coffeedant grinding or durability test.',
  image:hero, imageAlt:'Official Baratza image of the black Sette 270Wi conical-burr grinder', published:'2026-12-15', updated:'2026-12-15',
  price:{label:'Baratza US exact product detail, checked December 15, 2026',msrp:'$599.95 listed',numeric:'',currency:'USD',typical:'Catalog promotions and checkout may differ; base grinder before tax, shipping and accessories.',checked:'December 15, 2026'},
  links:[{label:'Check exact US Sette 270Wi at Baratza',href:official,note:'Confirm visible 100–120 VAC specification, model label, stock and checkout',primary:true},{label:'Read the 270Wi manual',href:manual,note:'Weight dosing, holder adjustment, duty cycle and care'}],
  facts:[
    {label:'Exact US identity',value:'Sette 270Wi, 100–120 VAC product detail; catalog lists 11279Wi-120V-B. The product URL itself misleadingly contains 230v.'},
    {label:'Burr and adjustment',value:'40 mm S1 conical burr; 31 macro positions plus stepless micro ring with nine indicators'},
    {label:'Dosing',value:'Integrated scale at 0.1 g display resolution, three saved weight presets and convertible portafilter/bin holder'},
    {label:'Capacity and size',value:'Maker lists 300 g hopper, 120 g grounds bin and 13 × 25 × 41 cm body'},
    {label:'Duty cycle',value:'Manual describes short home-use bursts and rest periods; not a café-volume grinder'},
    {label:'Independent sample',value:'Kaffeemacher measured 89 dB and 2.7 g retention in its own European test; not universal US results'},
    {label:'US listed price',value:'Baratza exact product detail displayed $599.95 on December 15; verify the actual cart and promotion'}
  ],
  quickAnswers:[
    {question:'Is this the timed Sette 270?',answer:'No. The 270Wi has an integrated weight stop. The 270 uses time. Check the 270Wi on the product label.'},
    {question:'Can I use it as a single-dose grinder?',answer:'You can load a measured portion, but Baratza’s 270Wi manual recommends hopper-fed operation for its adaptive weight dosing. A single-dose habit reduces the value of the Wi scale.'},
    {question:'Is the official US page really 230 V?',answer:'The URL contains 230v, but the visible US page says 100–120 VAC and its US catalog lists a 120 V SKU. Verify the delivered label before use.'},
    {question:'Does it measure into a portafilter?',answer:'Yes, if the holder and hook securely fit that portafilter and keep it suspended. Baratza says to adjust the hook and confirm level support with a test grind.'},
    {question:'Is it quiet?',answer:'No quiet claim is supported. Kaffeemacher measured 89 dB under its setup; owners disagree about tolerance. Hear a unit if early-morning sound matters.'},
    {question:'Can it grind for filter?',answer:'Baratza’s manual gives V60 and drip starting ranges. Kaffeemacher found a different filter and espresso balance on one sample. Treat settings as starts, not cup guarantees.'}
  ],
  bestFor:['Household repeating espresso doses from the same hopper','Buyer who wants the grinder to stop at a saved gram target','Home station with room and sound tolerance for a fast, open grind path'],
  avoidIf:['You single-dose each coffee and already weigh every input','You need a quiet grinder before other household members wake','You need several kilograms per day without the manual’s rest periods'],
  pros:['Three programmed weight presets remove repeated manual weighing','Convertible holder can grind directly into a properly supported portafilter','Macro and stepless micro adjustments cover an espresso dial-in','Baratza publishes a detailed care and repair procedure'],
  cons:['Independent testing reported substantial sound in one setup','The adaptive scale is less useful when the hopper is emptied for every dose','Maker and independent retention figures should not be treated as zero carryover','One older owner’s repair experience warrants a service plan, not a reliability rate'],
  architecture:'a 40 mm conical-burr grinder with 31 macro positions, a stepless micro ring, vertical grounds path, 300 g hopper, integrated Acaia weight module and convertible portafilter/bin holder',
  identityBoundary:'The US catalog labels the Sette 270Wi 11279Wi-120V-B, while the exact product detail names ZCG1279BLK1BUC1A and says 100–120 VAC. Its URL contains 230v, so a buyer should use visible electrical specifications and the delivered base label, not the URL token. This is not the timed 270, earlier 270W or a 230 V import.',
  primaryStrength:'It weighs grounds as they fall into a supported portafilter and stops at a saved gram target.',
  primaryLimit:'The scale benefits a hopper routine, while high sound in one independent test and variable owner repair accounts complicate the value.',
  setupNote:'Before adding beans, inspect the base label for US voltage and the Wi suffix. Baratza asks owners to wash and fully dry the hopper, lid, grounds bin and tray, but not the burr assembly. Seat the hopper with its shutoff knob and align its tabs. Adjust the fork and hook until your own portafilter stays level, then run a small test grind. Start the micro ring around E and use the maker’s broad 9E espresso suggestion as a starting reference, never as an exact recipe. Keep the portafilter off the countertop while weighing so the scale can read it.',
  espressoNote:'Baratza’s 31 macro positions and stepless micro ring give two levels of control. The manual recommends turning adjustments while the motor runs and warns that bean, roast, humidity and oil change the correct setting. Set a basket-appropriate dose, weigh the beverage and alter grind one variable at a time. Coffeeness got near-target output in two selected tests with its calibrated external scale. Kaffeemacher, however, preferred other grinders’ espresso cups at the same price and published a broad particle peak from its test. Neither result can be transferred as Coffeedant tasting or a universal particle distribution. The 270Wi is worth paying for if repeat weighted dosing matters even after that cup-quality uncertainty.',
  milkNote:'This dimension evaluates the grinder’s use beside milk drinks, not a milk system. A latte household often pulls several similar espresso portions, where three saved gram targets can be more useful than weighing new beans every time. The fast vertical path may reduce transfer steps, but the user still needs to distribute, tamp and brew correctly. Baratza’s manual sets a 10% home duty cycle and illustrates roughly a minute of rest after one 18 g espresso dose; a household serving a long queue should plan those pauses. An external sample’s speed does not override the maker’s rest instruction.',
  workflowNote:'The Wi’s scale tares the supported portafilter or bin, counts to a programmed weight and stops. It can pause without losing the target or stop and reset. Baratza says several cycles may be needed for the adaptive stop after a change, and specifically advises against single dosing in its weight-based mode. A new bean or changed grind can alter density and flow; check output independently until the new routine settles. A hopper with one daily coffee gives the algorithm a consistent feed. If you alternate regular and decaf all day, the need to empty the hopper and clear retained coffee may favor a separate single-dose grinder instead.',
  buildNote:'The manufacturer specifies a 300 g hopper, 120 g bin, 13 × 25 × 41 cm body and one-year US warranty. Kaffeemacher described a light, plastic-heavy construction and measured 89 dB on its European sample. It also highlighted available spare parts, but its broad comments about defects do not provide a denominator for a fleet-wide failure rate. One older owner reported repeated part replacements; other owners in the August 2026 discussion still valued years of use. Ask the seller about warranty and current parts before treating either story as predictive.',
  featuresNote:'Three weight presets are the signature difference from the timed 270. The holder changes between a portafilter and grounds bin, but the hook needs adjustment and the scale needs an unsupported, level vessel. The open grind path is a plausible reason for a short ground-coffee route, not proof of zero retention. Kaffeemacher reported 2.7 g under its protocol. Bluetooth and software options in the manual should be checked on the delivered revision rather than used as the primary reason to buy. The grinder has no milk equipment; the features score is about controls useful to coffee preparation.',
  valueNote:'The exact Baratza US detail displayed $599.95 on December 15, 2026, before tax and shipping, while its grinder category displayed a promotion. We do not count an unverified cart discount. Compare the real delivered price with the timed Sette 270 and published Vario W+ and Specialità reviews. The Wi premium earns its keep only if weight dosing replaces a repeated separate-scale task. If a buyer is already weighing each input and single dosing, the weight stop can be redundant while the sound and duty-cycle constraints remain. Budget for a scale to verify recipes even with integrated dosing.',
  ownerPattern:'Owners in an August 2026 discussion disagree sharply about loudness: one found the short grind tolerable after years, another found the morning sound jarring, and another valued the Wi’s weight function. An older owner reported several repairs over years. These are individual, self-selected histories, not a defect rate. Kaffeemacher supplies a measured sound result under its own conditions; Coffeeness was less troubled by the same model. The shared evidence says to hear the sound and check the service path before buying, not to predict every unit’s lifespan.',
  ownerCaution:'Do not equate a 0.1 g display with independent 0.1 g accuracy on every dose. Test the actual grounds output with an external scale after changing coffee or grind, and keep other objects off the supported vessel during dosing. If the adjustment ring moves, the unit stalls or unusual noise develops, use Baratza’s documented support and parts route.',
  maintenanceNote:'Unplug before removing cleaning parts. The manual allows warm soapy water for the hopper, lid, bin and tray, followed by complete drying, while the cone burr and grind-adjustment assembly must stay dry. It documents removal, brushing, clog clearing and shimming separately. Follow its sequence rather than forcing a ring or washing a burr. The hopper shutoff helps contain beans during removal, but retained grounds can still remain in the path. Check the manual version supplied with the exact US unit.',
  dimensions:{
    espresso:dim(7.4,'Fine control and weight dosing support repeated espresso recipes.','Kaffeemacher preferred other cups in its sample comparison.','Maker controls plus two independent samples; no Coffeedant shots',['40 mm S1 conical burr and stepless micro ring.','Three saved gram targets.','Cup quality depends on coffee and independent method.']),
    milk:dim(7.2,'Weight presets help a repeated milk-drink queue.','The manual still requires home-use rest and separate milk preparation.','Research-led workflow judgment; no Coffeedant drink prep',['Direct-to-portafilter holder.','Manual 10% duty-cycle guidance.','No milk system in a grinder.'],'Milk-drink workflow'),
    workflow:dim(7.7,'The integrated scale removes a repeated weighing step.','Hopper changes and single dosing reduce that benefit.','Manual dosing guidance plus independent output checks',['Three presets and adaptive stop.','Hopper-fed operation preferred in the manual.','Confirm each changed coffee on an external scale.']),
    build:dim(6.6,'Documented parts and care make support possible.','Sound and owner repair reports deserve a pre-purchase check.','One measured sample and anecdotes; no failure-rate dataset',['13 × 25 × 41 cm manufacturer size.','89 dB in Kaffeemacher’s setup.','One-year US maker warranty.']),
    features:dim(7.6,'Weight dosing and convertible holder have clear jobs.','Fork fit and scale setup matter for each portafilter.','Maker specification and manual; no Coffeedant fit test',['Three saved weights.','Adjustable portafilter hook.','Vertical open grind path.']),
    value:dim(6.8,'The listed US premium buys weigh-and-stop convenience.','It is weak value if an existing single-dose routine ignores the scale.','Dated official list display; checkout may differ',['$599.95 exact-detail display.','Timed 270 and other grinders remain alternatives.','No validated promotional cart total.'])
  },
  sources:[
    {label:'Baratza Sette 270Wi US product',href:official,note:'Exact visible 100–120 VAC model, burr, capacity, dimensions, Acaia claim and listed price checked December 15, 2026; URL contains misleading 230v token.'},
    {label:'Baratza Sette 270Wi operating manual v2.4',href:manual,note:'Macro/micro settings, three presets, adaptive dosing, hopper advice, duty cycle, fork setup, cleaning and warranty.'},
    {label:'Baratza US grinder catalog',href:catalog,note:'Lists Sette 270Wi 11279Wi-120V-B and distinguishes timed Sette 270; category promotional display is not the cart.'},
    {label:'Kaffeemacher 270Wi sample test',href:kaffeemacher,note:'Independent European sound, speed, retention, cup and particle observations under its own method; not a US-unit guarantee.'},
    {label:'Coffeeness 270Wi hands-on review',href:coffeeness,note:'Independent selected weight outputs and a different sound/cup perspective; sample-specific.'},
    {label:'Craft Coffee Spot 270/270Wi review',href:craft,note:'Independent family comparison and noise/weight-dosing discussion; distinguish Wi from timed 270.'},
    {label:'Baratza Sette 270Wi official support manual',href:manual,note:'Manufacturer cleaning, shimming and warranty procedures; do not infer a lifetime reliability rate.'},
    {label:'August 2026 Sette 270Wi owner discussion',href:owner,note:'Self-selected owners differ on noise tolerance and value the weight mode; used price is not a new-unit offer.'},
    {label:'One older 270Wi repair account',href:repair,note:'Individual repeated repair report; not a fleet-wide failure estimate.'},
    {label:'Kaffeemacher Sette 270Wi video and test',href:kaffeemacher,note:'Independent visual sample context for the linked video and written method.'},
    {label:'Baratza support and parts',href:'https://www.baratza.com/en-us/parts',note:'Current official US service and parts route, checked December 15, 2026.'},
    {label:'Eric the Coffee Guy Sette series visual review',href:'https://www.youtube.com/watch?v=-MX8LshAZ7Y',note:'February 20, 2025 external family video; model-specific findings in this article are attributed to written sources and exact maker documentation.'}
  ],
  comparisons:[
    {name:'Baratza Sette 270Wi',quickDecision:'Choose for hopper-fed, direct-to-portafilter grind by weight.',priceClass:'$599.95 detail display',dimensions:'13 × 25 × 41 cm maker',heating:'200 W maker',coffeeSetup:'40 mm conical, macro plus micro',milkWorkflow:'Three weight presets',bestFor:'Repeated espresso dosing'},
    {name:'Baratza Vario W+',href:'/grinder/baratza-vario-w-plus/',quickDecision:'Choose its weight-based bin workflow when batch coffee matters.',priceClass:'Check current US price',dimensions:'Counter grinder',heating:'Check exact unit',coffeeSetup:'Flat burr, broad brew range',milkWorkflow:'Weight dosing into bin',bestFor:'Filter and batch coffee'},
    {name:'Eureka Mignon Specialità',href:'/grinder/eureka-mignon-specialita/',quickDecision:'Choose a timed espresso routine if the integrated scale is optional.',priceClass:'Check current US price',dimensions:'Compact Mignon',heating:'Check exact voltage',coffeeSetup:'55 mm flat burrs, stepless',milkWorkflow:'Timed portafilter dosing',bestFor:'Espresso station'},
    {name:'Baratza Encore ESP Pro',href:'/grinder/baratza-encore-esp-pro/',quickDecision:'Choose stepless control with timer and single-dose modes.',priceClass:'Check current US price',dimensions:'Compact counter grinder',heating:'Check exact unit',coffeeSetup:'40 mm M2 conical, stepless',milkWorkflow:'Hopper or measured dose',bestFor:'Espresso and filter switching'}
  ],
  comparisonNote:'These grinders differ in dose measurement, burrs, grind range and holding vessel. There is no shared Coffeedant taste, noise, carryover or durability trial; compare exact US variants and current carts.',
  recommendations:[
    {kicker:'Weight for filter',title:'Baratza Vario W+',text:'Use its bin-based weight routine if a batch brewer, not a portafilter, leads the day.',href:'/grinder/baratza-vario-w-plus/',linkLabel:'Read Vario W+ review'},
    {kicker:'Timed espresso',title:'Eureka Mignon Specialità',text:'Consider timed dosing when the Wi scale is unnecessary and sound matters.',href:'/grinder/eureka-mignon-specialita/',linkLabel:'Read Specialità review'},
    {kicker:'Single-dose switcher',title:'Baratza Encore ESP Pro',text:'Its alternative dosing modes may suit a different bean at each brew.',href:'/grinder/baratza-encore-esp-pro/',linkLabel:'Read ESP Pro review'},
    {kicker:'Brew-method comparison',title:'Espresso and pour-over grinders',text:'Compare how one grinder handles two distinct recipes before buying.',href:'/grinder/best-grinders-for-espresso-and-pour-over/',linkLabel:'Read the grinder guide'}
  ],
  faqs:[
    {question:'What makes the 270Wi different from the Sette 270?',answer:'The Wi has an integrated Acaia-based weight stop and three gram presets. The 270 uses a timed dose; confirm the printed suffix.'},
    {question:'Is a US 270Wi 230 volts?',answer:'The official detail URL says 230v in its path, but the visible US specification says 100–120 VAC and the catalog lists a 120 V SKU. Read the actual base label before plugging in.'},
    {question:'Does the Wi replace a scale?',answer:'It can stop a dose by its built-in scale, but an external scale is still useful to verify output and beverage yield after recipe changes.'},
    {question:'Can I grind one weighed dose at a time?',answer:'Yes physically, but the 270Wi manual says not to single dose in weight mode because its adaptive stop expects a steady feed. Consider whether you need the Wi feature.'},
    {question:'How loud is it?',answer:'Kaffeemacher recorded 89 dB in one European test. Coffeeness and owners differ about how bothersome the short sound is. It is not a Coffeedant measurement.'},
    {question:'Can it grind for drip or V60?',answer:'The manual offers starting ranges for both. Adjust for the actual coffee and cup; its espresso and filter results are not guaranteed by the settings alone.'},
    {question:'Can I wash the burr ring?',answer:'No. The manual says to keep the cone burr and adjustment assembly dry; unplug and follow its brushing and removal instructions.'},
    {question:'What is the current US price?',answer:'The exact product detail displayed $599.95 on December 15, 2026, while a category view showed a promotion. Verify the 120 V cart, tax and delivery.'}
  ],
  finalTitle:'Choose the scale only if you will use it',
  finalVerdict:['The Sette 270Wi makes most sense when one coffee stays in the hopper and several repeat espresso doses need a programmed weight stop. Its 120 V identity, fork adjustment and duty cycle should be checked before the first grind.','Kaffeemacher’s sound and cup results make the Wi less automatic as a recommendation than its feature list suggests. Coffeeness and owners offer different preferences, so do not turn one sample into a universal score.','At the dated US list display, compare the timed Sette 270 and published alternatives. A single-dose household may prefer to pay for a grinder whose core workflow matches measured individual portions.'],
  video:{id:'-MX8LshAZ7Y',title:'Baratza Sette Series Grinders In-Depth Review | 30, 270 & 270wi',creator:'Eric the Coffee Guy',published:'2025-02-20',note:'External Sette-family visual discussion; exact Wi identity and independent test claims in this article come from the linked manufacturer and written sources.'}
};

const cite=(n:number)=>`<a href="#${profile.key}-source-${n}">[source]</a>`;
profile.sectionOverrides={
  setup:`<p>${profile.setupNote} ${cite(1)} ${cite(2)}</p><p>Program one target at a time, then check the actual output after several runs. Do not mistake the screen’s decimal resolution for an always-exact delivered dose. The portafilter must hang clear of the worktop while the module weighs it.</p>`,
  espresso:`<p>${profile.espressoNote} ${cite(1)} ${cite(2)} ${cite(4)} ${cite(5)}</p><p>The espresso score judges adjustment and repeated dosing beside the conflicting external cup accounts. It is not a Coffeedant tasting score.</p>`,
  milk:`<p>${profile.milkNote} ${cite(1)} ${cite(2)}</p><p>A grinder cannot texture milk. This score describes repeat espresso dosing for a milk-drink household, with Baratza’s rest guidance included.</p>`,
  workflow:`<p>${profile.workflowNote} ${cite(2)} ${cite(5)}</p><p>Do not buy a Wi expecting its adaptive scale to be equally valuable when every portion begins with an empty hopper.</p>`,
  build:`<p>${profile.buildNote} ${cite(1)} ${cite(2)} ${cite(4)} ${cite(9)}</p><p>${profile.maintenanceNote}</p><p>${profile.ownerCaution}</p>`,
  features:`<p>${profile.featuresNote} ${cite(1)} ${cite(2)} ${cite(4)}</p><p>Check the fit of the actual portafilter, not just its nominal basket diameter, before trusting a hands-free dose.</p>`,
  value:`<p>${profile.valueNote} ${cite(1)} ${cite(3)}</p><p>The value judgment changes with a real cart total, the cost of alternative grinders and how often the weight stop is used.</p>`,
  ownership:`<p>${profile.ownerPattern} ${cite(4)} ${cite(5)} ${cite(8)} ${cite(9)}</p><p>${profile.ownerCaution}</p>`
};

const review = buildUpgradeReview(profile);
review.article.authorNote='I checked the US maker page and catalog, the Wi manual, three independent accounts and bounded owner reports on December 15, 2026. Coffeedant has not ground, weighed, tasted, measured sound or owned this grinder.';
review.article.basisDisclosure='Research-led US grinder assessment. Six dimension scores are editorial judgments from documented controls, independent samples, owner context and dated price. They are not Coffeedant taste, particle, dose, sound, retention or reliability measurements.';
export const weekdayBaratzaSette270WiReviews: MachineReviewData[] = [review];
