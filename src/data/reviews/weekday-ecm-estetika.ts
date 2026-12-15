import type { MachineReviewData, ReviewDimensionId } from '../reviews';
import { buildUpgradeReview, type UpgradeReviewProfile } from './upgrade-next-ten-factory';

type Dimension = UpgradeReviewProfile['dimensions'][ReviewDimensionId];
const dim = (score: number, claim: string, consequence: string, status: string, signals: [string,string,string]): Dimension => ({score,claim,consequence,status,signals});
const official = 'https://www.ecm.de/en/products/estetika/';
const manual = 'https://www.ecm.de/wp-content/uploads/2025/09/ECM-BA-Estetika.pdf';
const test = 'https://kaffeemacher.de/en/blogs/coffee-knowledge/ecm-estetika';
const dealer = 'https://www.wholelattelove.com/products/ecm-estetika-espresso-machine';
const dealerReview = 'https://www.wholelattelove.com/blogs/reviews/ecm-estetika-review';
const videoUrl = 'https://www.youtube.com/watch?v=vj244UbJ408';

const profile: UpgradeReviewProfile = {
  excludeSelfFromAlternatives: true,
  key: 'ecm-estetika-us-20261215', slug: '/espresso-machine/ecm-estetika/', productId: 'CD-EM-000259',
  brand: 'ECM', model: 'Estetika', sku: 'CM100022-00',
  category: 'Heated-group dual-boiler manual espresso machine', brandPath: '/ecm/',
  title: 'ECM Estetika review: fast group, but verify the US first shot',
  description: 'Research-led US ECM Estetika CM100022-00 review: heated group, volumetric dosing, European warmup and steam measurements, US power and pre-order checks.',
  overview: 'The Estetika gives a manual espresso station three programmable flow-meter buttons, a separately heated brew group and a two-litre steam boiler. This is a practical upgrade for someone pulling repeat shots for a household: a saved water dose can stop the pump while you prepare the next cup. The tempting six-minute ready line needs restraint. Kaffeemacher found its European sample too hot at six minutes and preferred an eight-to-ten-minute first-shot interval; ECM’s manual gives the US unit much lower electrical power. I would buy for the dosing and heated-group design only after a US dealer confirms the actual first-shot routine, shipping date and service terms.',
  verdictLabel: 'A premium repeat-shot machine whose US warmup remains a question',
  verdict: 'ECM documents a 0.5 L brew boiler, 2 L steam boiler, controlled group heater, rotary pump, tank or direct water, and three programmable volumetric buttons. An independent European test measured excellent repeat-shot temperature and forceful steam on its sample. Its 230 V / 2800 W supply differs from the manual’s US 110 V / 1700 W, so those heat and milk times are context, not US specifications. The dated US dealer listing showed a pre-order, not a machine ready to ship. Confirm the delivered voltage plate and package, then judge whether saved water dosing is more valuable to you than Synchronika II’s E61 platform or Bianca’s flow control. Coffeedant has not operated the Estetika.',
  assessment: 'Strong documented control and European sample results, with unresolved US first-shot, steam and delivery evidence.',
  image: 'https://www.ecm.de/wp-content/uploads/2025/09/ECM_Estetika-frontal-768x504-1.jpg',
  imageAlt: 'Official ECM front photograph of the matte-black Estetika espresso machine with three illuminated brew buttons',
  published: '2026-12-15', updated: '2026-12-15',
  price: {label: 'US anthracite / no-accents dealer display', msrp: '$4,849.00 pre-order display, not a completed order', numeric: '', currency: 'USD', typical: 'Check chosen finish, ship date, tax, grinder, water equipment and service at checkout.', checked: 'December 15, 2026'},
  links: [{label: 'Check exact US Estetika listing',href:dealer,note:'Confirm CM100022-00, US electrical plate, selected finish, price and pre-order date',primary:true},{label:'Read ECM specifications and manual',href:official,note:'Factory group, boilers, controls and included equipment'}],
  facts: [
    {label:'Exact identity',value:'ECM Estetika CM100022-00; manual lists US 110 V / 1700 W, versus European 230 V / 2800 W'},
    {label:'Brewing',value:'0.5 L stainless brew boiler, heated group with its own control, three flow-meter dose buttons'},
    {label:'Milk',value:'2 L stainless steam/hot-water boiler and double-walled manual steam wand'},
    {label:'Water',value:'2.8 L tank or direct-water line with rotary pump; follow manual for mode and water care'},
    {label:'Footprint',value:'336 × 487 × 408 mm body; 585 mm depth with portafilter, per manual'},
    {label:'Weight conflict',value:'Manual says 28 kg; current product page says 29.4 kg; confirm delivered configuration'},
    {label:'US buying status',value:'Whole Latte Love showed $4,849 and Pre-Order on December 15; no completed checkout or ship confirmation'},
  ],
  quickAnswers: [
    {question:'Is this the Synchronika II?',answer:'No. Estetika CM100022-00 uses ECM’s heated non-E61 group and three programmable volumetric buttons. Synchronika II is a separate E61 dual boiler.'},
    {question:'Is the US Estetika 230 volts?',answer:'The English ECM manual lists the US/JP configuration at 110 V and 1700 W, and EU/UK/CN/AU at 230 V and 2800 W. Confirm the delivered rating plate.'},
    {question:'Does a button stop at a set cup weight?',answer:'No. It programs a water volume, not beverage mass. Puck retention and grind changes can alter the weight in the cup.'},
    {question:'Is the first espresso ready in six minutes?',answer:'That is ECM’s headline. Kaffeemacher preferred eight to ten minutes on a European unit under its hot-first-shot test; we found no equivalent US measurement.'},
    {question:'Can it steam while brewing?',answer:'ECM says its separate boilers heat simultaneously and support parallel brew and steam. The exact US steam pace was not independently established here.'},
    {question:'Can it connect to a water line?',answer:'Yes, ECM lists direct-water capability and includes a metal hose; have the actual water and drain setup checked against its manual.'},
  ],
  bestFor: ['A manual espresso household repeating calibrated shots across several cups','A buyer wanting a controlled group heater and substantial separate steam boiler','An owner prepared for a large counter footprint, grinder and maintenance routine'],
  avoidIf: ['You want weight-based automatic stops without a separate scale','A guaranteed six-minute US hot first shot is essential','You want an E61 group or user-controlled flow profile above volumetric repeatability'],
  pros: ['Three programmable water-dose buttons serve a repeat-shot routine','Group heating plus separate brew and steam boilers provide distinct temperature controls','Rotary pump supports tank or plumbed water','Two portafilters and cleaning tools are listed by ECM'],
  cons: ['European warmth and steam measurements cannot predict 110 V US performance','Water-volume dosing still needs recalibration when coffee or grind changes','Dated US listing was a pre-order, with a high full-station cost','Early owner reports flag menu-dial feel; long-term reliability data are absent'],
  architecture: '0.5 L stainless brew boiler, 2 L stainless steam boiler, separate heated brew group, three programmable volumetric buttons, rotary pump and tank or direct-water operation',
  identityBoundary: 'This review covers ECM Estetika item CM100022-00 for the US. The shared manual explicitly distinguishes US 110 V / 1700 W from European 230 V / 2800 W. The European tester’s measurements, German owner reports and EU retail terms are not US electrical, timing, steam or warranty evidence. The Estetika is not the E61 Synchronika II.',
  primaryStrength: 'A calibrated water dose can stop each repeat shot without asking the barista to watch a timer.',
  primaryLimit: 'The six-minute maker headline and European measured first-shot curve do not establish the US unit’s thermal readiness.',
  setupNote: 'Measure 585 mm of usable depth with the portafilter fitted, not only the 487 mm machine body. Check 336 mm width, 408 mm height and access to the top tank under cabinets. Read the delivered US rating plate and manual before filling, priming or plumbing. ECM supplies a hose for direct water, but water quality, drain arrangement and installation remain the owner’s responsibility. Use the basket and grinder that will actually live beside this machine before programming a button.',
  espressoNote: 'Kaffeemacher used five consecutive 27-second shots at one-minute intervals on a European sample and reported an average 92.9 °C with 1.29 °C spread across that protocol. That is unusually helpful evidence of the tested configuration, not Coffeedant measurement or a US guarantee. Its flow-meter dosing held output closely in controlled shots, though one coarser-grind stress shot overshot the target cup by about 2.5 g. Program the water amount with your actual coffee and check the resulting beverage mass after changing grind or beans. A button can stop repeat shots; it cannot know how much water remains in a puck.',
  milkNote: 'ECM’s separate two-litre steam boiler allows a milk drink without turning the brew boiler into steam mode. Kaffeemacher heated 300 ml of milk from 8 to 60 °C in 24 seconds on its European 2800 W test unit, and advised lowering steam for smaller jugs. That sample also adds water while steaming, as any steam wand does. The US manual lists 1700 W, so a US buyer should ask the dealer to demonstrate the amount of milk they actually texture. Purge and wipe the double-walled wand after use; do not assume the European number carries over.',
  workflowNote: 'The upper display shows brew status; the lower display and dial hold volume, temperature, offset, schedule and cleaning settings. Three brew buttons can be calibrated for daily recipes, but a new bean may retain a different fraction of programmed water. One early owner liked repeatability while finding the menu dial prone to skipping items on that individual unit. Try the control in person if programming often matters. A first morning includes reservoir or line check, warmup, a weighed calibration shot, milk, wand care and tray care. The manual allows two on/off schedules per day; that is useful only for a predictable routine.',
  buildNote: 'ECM specifies stainless boilers, a rotary pump, matte-black housing and a heated group. The shared manual lists 28 kg, while the current factory product page lists 29.4 kg. Neither figure proves durability or lift safety for a particular configuration. Kaffeemacher measured a 57.7 dB(A) sound level on its European sample and 9.5 cm from spout to tray; use these as sample dimensions and measurements, not universal US values. Ask the US seller about parts, service, warranty and the exact finish before ordering a heavy machine that will need periodic care.',
  featuresNote: 'The useful distinction is volumetric water dosing: calibrate a button once, then let the flow meter stop repeated brew water. This is not brew-by-weight, and the machine has no grinder or automatic milk system. ECM also lists active and passive preinfusion, shot timer and Shot Observer, barista lights, schedule, reminders and cleaning mode. Its manual recommends passive preinfusion under direct-water line pressure and describes active pump prewetting for tank operation. Kaffeemacher preferred leaving pump-pause preinfusion off for many coffees; that is a tester recommendation, not a universal setting.',
  valueNote: 'The default Whole Latte Love anthracite/no-accents page displayed $4,849 and Pre-Order on December 15, with tax and shipping calculated later. No completed cart, discount or guaranteed arrival was verified. Add an appropriate grinder, scale, water treatment, installation if plumbing and future service when comparing the full station. Synchronika II offers ECM’s E61 route at a different price; Lelit Bianca offers flow-control choices. Estetika earns its premium when the buyer will repeatedly use calibrated volumetric stops and values the heated group, not simply because it is newer.',
  ownerPattern: 'A German owner moving from a Linea Micra described repeatable volumetric output after learning the water retained by pipes and puck. A newer owner enjoyed the strong steam but disliked the menu dial’s skips on an early unit. These are self-selected reports from different European households with short ownership; they suggest useful questions for a US demonstration, not a representative failure or satisfaction rate.',
  ownerCaution: 'Check the actual dial, button programming, pressure and first-shot behavior during the return window. Record a repeatable problem with the rating plate and firmware shown, then use authorized dealer service. Do not open a pressurized or energized machine from a forum suggestion.',
  maintenanceNote: 'Follow the exact manual for initial fill, water filtration, group cleaning, steam purge and boiler draining when stored. The automatic group-clean function and reminder do not replace wand care or water management. Keep the drip tray and reservoir clean; if plumbed, verify hose and drain connections with the installer. Avoid assuming any filter makes all source water suitable.',
  dimensions: {
    espresso: dim(8.2,'Heated group and volumetric water stops support repeat manual espresso.','A calibrated volume is not a fixed cup mass, and US temperature data are missing.','ECM factory/manual and European independent protocol; no Coffeedant shots',['0.5 L brew boiler and heated group.','Five-shot European sample averaged 92.9 °C.','One coarse-grind test shot overshot cup target by about 2.5 g.']),
    milk: dim(8.0,'Two-litre steam boiler supports a queue of milk drinks.','European 24-second sample cannot promise US 1700 W steam pace.','ECM architecture and Kaffeemacher 230 V sample; no US milk measurement',['2 L separate steam/hot-water boiler.','300 ml heated 8 to 60 °C in 24 s on European sample.','US supply is 110 V / 1700 W per manual.']),
    workflow: dim(7.7,'Three programmable volume buttons reduce repeated shot watching.','Menu-dial feel and coffee-change calibration still require attention.','ECM manual and two self-selected European owner accounts',['Water-volume stop, not beverage weight.','Two daily on/off schedules.','One owner reports menu skipping.']),
    build: dim(7.7,'Stainless boilers, rotary pump and documented service access form a substantial station.','Heavy footprint and absent long-term population data limit certainty.','ECM product/manual, European sample and owners',['Manual 28 kg versus product page 29.4 kg.','585 mm fitted depth.','No verified failure-rate denominator.']),
    features: dim(8.4,'Group heater, volumetrics and dual-water modes each solve a defined task.','There is no variable-flow profiling or brew-by-weight here.','Current ECM controls and manual',['Triple temperature control.','Tank or direct water.','Active/passive preinfusion and cleaning menu.']),
    value: dim(6.9,'Premium price buys a distinct automated stop on a manual dual boiler.','US pre-order, complete station and service need checking.','Dated US retailer display; no finished order',['$4,849 default display on December 15.','Grinder and scale extra.','Pre-Order shown; ship date not guaranteed.']),
  },
  sources: [
    {label:'ECM Estetika product and gallery',href:official,note:'CM100022-00 hardware, controls, factory six-minute claim, included parts and official hero image; checked December 15, 2026.'},
    {label:'ECM Estetika user manual v1.0',href:manual,note:'English pages 103–185; regional 110 V/1700 W versus 230 V/2800 W, fitted depth, programming, preinfusion, cleaning and water setup.'},
    {label:'Whole Latte Love US Estetika listing',href:dealer,note:'December 15 default anthracite/no-accents $4,849 display and Pre-Order; US retailer page also gives a different 15-minute heat-up line.'},
    {label:'Kaffeemacher independent Estetika test',href:test,note:'May 2026 European sample, firmware and protocol; eight-to-ten-minute first-shot guidance, five-shot temperature, volumetric stress, steam and sound measurements.'},
    {label:'Whole Latte Love Estetika review',href:dealerReview,note:'September 2026 retailer hands-on feature and workflow context; commercial interest and no independent US thermal protocol.'},
    {label:'Kaffeemacher Estetika video',href:videoUrl,note:'July 11, 2026 independent European visual test; not US hardware proof or Coffeedant footage.'},
    {label:'ECM manufacturer technology notes',href:'https://www.ecm.de/en/our-technology/',note:'Maker distinguishes the Estetika Active Core group from the Synchronika II ECM-61 Core Heat group; feature context only.'},
    {label:'Early Estetika owner and menu report',href:'https://www.reddit.com/r/espresso/comments/1y57dif/ecm_upgrade_day/',note:'November 2026 self-selected owner liked steam and buttons but reported dial/menu skips; not a defect rate.'},
    {label:'German Estetika owner after Linea Micra',href:'https://www.reddit.com/r/espresso/comments/1u87npr/ecm_estetika_has_arrived_at_home/',note:'June 2026 personal volumetric repeatability and puck-water learning; explicitly bought in Germany.'},
    {label:'ECM Synchronika II product page',href:'https://www.ecm.de/en/products/synchronika-ii/',note:'Separate current E61 ECM dual-boiler identity for a like-brand alternative.'},
  ],
  comparisons: [
    {name:'ECM Estetika',quickDecision:'Choose programmable water doses and a heated non-E61 group.',priceClass:'$4,849 dated US display',dimensions:'336 × 487 × 408 mm; 585 mm fitted depth',heating:'0.5 L brew + 2 L steam + group heater',coffeeSetup:'Three volumetric buttons; separate grinder',milkWorkflow:'Manual wand and large steam boiler',bestFor:'Repeat calibrated manual drinks'},
    {name:'ECM Synchronika II',href:'/espresso-machine/ecm-synchronika/',quickDecision:'Keep ECM’s E61 group and its established manual lever route.',priceClass:'Check current US price',dimensions:'Large dual boiler',heating:'Dual boiler with E61',coffeeSetup:'Manual shot; separate grinder',milkWorkflow:'Dedicated steam',bestFor:'Traditional E61 handling'},
    {name:'Lelit Bianca V3',href:'/espresso-machine/lelit-bianca-pl162t/',quickDecision:'Choose control over the flow of each shot.',priceClass:'Check current US price',dimensions:'Large dual boiler',heating:'Dual boiler',coffeeSetup:'Manual paddle and separate grinder',milkWorkflow:'Dedicated steam',bestFor:'Hands-on flow profiling'},
    {name:'Profitec Drive',href:'/espresso-machine/profitec-drive/',quickDecision:'Compare a different dual boiler with an E61 workflow.',priceClass:'Check current US price',dimensions:'Prosumer footprint',heating:'Dual boiler',coffeeSetup:'Manual lever; separate grinder',milkWorkflow:'Dedicated steam',bestFor:'E61 and alternate control set'},
  ],
  comparisonNote: 'Compare the exact US 110 V Estetika and dated dealer invoice with rivals. Kaffeemacher’s European 2800 W output is not a directly comparable US performance row.',
  recommendations: [
    {kicker:'ECM E61 alternative',title:'ECM Synchronika II',text:'Choose the traditional group and manual lever if those matter more than saved water-dose buttons.',href:'/espresso-machine/ecm-synchronika/',linkLabel:'Read Synchronika II review'},
    {kicker:'Flow-control option',title:'Lelit Bianca V3',text:'Consider a paddle when changing the shot’s flow is the part of espresso you enjoy.',href:'/espresso-machine/lelit-bianca-pl162t/',linkLabel:'Read Bianca review'},
    {kicker:'Another dual boiler',title:'Profitec Drive',text:'Compare its E61 station and US service path against the Estetika pre-order.',href:'/espresso-machine/profitec-drive/',linkLabel:'Read Drive review'},
    {kicker:'Finish the station',title:'Espresso grinders',text:'Reserve a real share of the budget and counter for the grinder that will set every shot.',href:'/grinder/',linkLabel:'Compare grinders'},
  ],
  faqs: [
    {question:'Which ECM Estetika does this review cover?',answer:'CM100022-00 in the US 110 V / 1700 W configuration listed by ECM’s manual. Verify the delivered rating plate.'},
    {question:'Is its brew group an E61?',answer:'No. ECM identifies a newly heated brew group. Its Synchronika II is the separate E61 route.'},
    {question:'Does it stop when 36 grams reach the cup?',answer:'No. The programmable buttons stop by measured water volume. Puck retention and grind can change beverage mass, so recalibrate with a scale.'},
    {question:'Can a US buyer expect the measured 24-second milk time?',answer:'No. That was Kaffeemacher’s European 230 V / 2800 W sample; ECM lists US power at 110 V / 1700 W.'},
    {question:'Is the machine ready for a hot first shot at six minutes?',answer:'ECM advertises six minutes; Kaffeemacher preferred eight to ten on a European sample. No equivalent US hot-first-shot test is established here.'},
    {question:'How far must the counter extend?',answer:'The manual lists 487 mm body depth and 585 mm with portafilter fitted. Add practical access space for filling and cleaning.'},
    {question:'Can I use a direct water line?',answer:'Yes. ECM lists a metal hose and direct-water connection; follow the manual and plan a proper water and drain setup.'},
    {question:'Is the $4,849 display a verified final purchase?',answer:'No. It was a December 15 US dealer pre-order display for the default finish. Confirm chosen finish, availability, taxes and full checkout.'},
  ],
  finalTitle: 'Buy the repeat-shot controls after a US demonstration',
  finalVerdict: [
    'The Estetika turns a dual boiler into a disciplined repeat-shot station: a heated group, two substantial boilers and three programmed water-dose buttons solve identifiable daily tasks.',
    'The strongest independent thermal and steam data come from a European 2800 W unit. ECM’s shared manual gives the US unit 1700 W, so a six-minute US first shot and European milk time are not verified here.',
    'If the US dealer can demonstrate your actual morning routine, confirm the rating plate and service package, and give a credible delivery date, the premium may be justified. Otherwise compare the published Synchronika II, Bianca and Drive reviews before paying for a pre-order.',
  ],
  video: {id:'vj244UbJ408',title:'Neues ECM-Flaggschiff: Estetika überzeugt auf ganzer Linie!',creator:'Kaffeemacher',published:'2026-07-11',note:'Independent European sample and corresponding written protocol; visual context only, not a US unit or Coffeedant test.'},
};

const cite = (n: number) => `<a href="#${profile.key}-source-${n}">[source]</a>`;
profile.sectionOverrides = {
  setup: `<p>${profile.setupNote} ${cite(1)} ${cite(2)}</p><p>Before programming a saved dose, make a manual shot with the actual grinder and measure beverage mass. Keep that number alongside the water-volume setting, because the two are not the same quantity.</p>`,
  espresso: `<p>${profile.espressoNote} ${cite(1)} ${cite(2)} ${cite(4)}</p><p>Try the same coffee, dose and basket after a six-minute start and after a longer rest if the delivered machine permits it. A different first cup can also come from grind and preparation; the European test gives a question to test, not an automatic diagnosis of a US unit.</p>`,
  milk: `<p>${profile.milkNote} ${cite(1)} ${cite(2)} ${cite(4)}</p><p>For a two-cappuccino household, the useful measurement is time from power-on through both finished drinks, including the first espresso and wand cleanup. Ask to see that sequence on the actual US model if speed is a purchase condition.</p>`,
  workflow: `<p>${profile.workflowNote} ${cite(2)} ${cite(4)} ${cite(8)} ${cite(9)}</p><p>If the menu dial skips on a shop sample, ask whether that is firmware, input technique or the individual unit before accepting a programmed workflow. Do not infer all machines share one owner's issue.</p>`,
  build: `<p>${profile.buildNote} ${cite(1)} ${cite(2)} ${cite(4)}</p><p>${profile.maintenanceNote}</p><p>${profile.ownerCaution}</p>`,
  features: `<p>${profile.featuresNote} ${cite(1)} ${cite(2)} ${cite(4)}</p><p>Shot Observer compares extraction time with the programmed reference; it is feedback, not proof of the cup’s taste or a replacement for weighing yield.</p>`,
  value: `<p>${profile.valueNote} ${cite(3)} ${cite(10)}</p><p>The dealer display may change before the pre-order ships. Compare written invoices for the same US configuration and do not count a European machine’s steam time as an included feature.</p>`,
  ownership: `<p>${profile.ownerPattern} ${cite(8)} ${cite(9)}</p><p>${profile.ownerCaution}</p>`,
};

const review = buildUpgradeReview(profile);
review.author.note = 'I compared ECM’s current product and regional manual, a dated US pre-order listing, Kaffeemacher’s measured European sample and two early owner accounts on December 15, 2026. Coffeedant has not owned, brewed, measured or steamed with the Estetika.';
review.evaluation.basis.disclosure = 'Research-led US CM100022-00 buying assessment. Six dimension scores are editorial judgments from manufacturer documentation and bounded independent European evidence, not Coffeedant measurements. European 230 V results do not certify the US 110 V machine.';
export const weekdayEcmEstetikaReviews: MachineReviewData[] = [review];
