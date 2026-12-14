import type { MachineReviewData, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, type ComparisonInput } from '../batch-review-builder';

type Review = MachineReviewData;
type Source = Review['article']['sources'][number];
type Answer = [string, string];
type Evidence = [string, string, string];
type RatingCopy = [string, string, Evidence, Evidence, Evidence];
type Edit = {
  title: string;
  description: string;
  verdictLabel: string;
  verdict: string;
  assessment: string;
  scope: string;
  quick: Answer[];
  facts?: Answer[];
  bestFor: string[];
  avoidIf: string[];
  pros: string[];
  cons: string[];
  ratings: Record<ReviewDimensionId, RatingCopy>;
  sections: Record<string, [string, string]>;
  compare: [string, string, ComparisonInput[], string];
  questions: Answer[];
  sources: Record<string, Partial<Source>>;
  methodology: string;
  finalTitle: string;
  finalVerdict: string[];
};

const questions = (items: Answer[]) => items.map(([question, answer]) => ({ question, answer }));
const specifications = (items: Answer[]) => items.map(([label, value]) => ({ label, value }));
const machine = (slug: string) => `/espresso-machine/${slug}/`;
const bosch300: ComparisonInput = {
  name: 'Bosch 300 TIU20307', href: machine('bosch-300-series-verocafe-tiu20307'),
  quickDecision: 'Pour milk straight into one cup and lower the wand.', priceClass: 'Entry Bosch',
  dimensions: '9¾ W × 16½ D × 14⅞ H in', heating: 'Adjustable frothing time', coffeeSetup: 'Five strengths and a ceramic grinder',
  milkWorkflow: 'Rinse and remove the frother after use', bestFor: 'A single morning cappuccino',
};
const bosch500: ComparisonInput = {
  name: 'Bosch 500 TPU40109', href: machine('bosch-500-series-verocafe-tpu40109'),
  quickDecision: 'Let a hose draw milk for successive drinks.', priceClass: 'Middle Bosch tier',
  dimensions: '9½ W × 16⅝ D × 14¾ H in', heating: 'Flat white, Americano and Red Eye', coffeeSetup: 'Strength, cup size and Double Cup',
  milkWorkflow: 'Milk hose and automatic steam rinse', bestFor: 'A round of familiar drinks',
};
const bosch800: ComparisonInput = {
  name: 'Bosch 800 TPU60309', href: machine('bosch-800-series'),
  quickDecision: 'Save individual versions of a drink to recall on the touchscreen.', priceClass: 'Connected Bosch',
  dimensions: 'About 12.2 W × 18.4 D × 15 H in', heating: 'Ten drink favorites', coffeeSetup: 'AromaSelect and adjustable cup size',
  milkWorkflow: 'Flexible hose and adjustable milk ratio', bestFor: 'Several regulars with different recipes',
};
const evo: ComparisonInput = {
  name: 'Magnifica Evo ECAM29084SB', href: machine('delonghi-magnifica-evo'),
  quickDecision: 'Fill the carafe for one custom drink with My Latte.', priceClass: 'Automatic milk version',
  dimensions: '9.4 W × 17.3 D × 14.2 H in', heating: 'Direct icons and Over Ice', coffeeSetup: '13 grinder positions and a preground option',
  milkWorkflow: 'Detachable LatteCrema carafe', bestFor: 'Varying the milk in one latte',
};
const fiveSheet = {
  label: 'Bosch US • TPU40109 specifications',
  href: 'https://media3.bosch-home.com/Documents/25986740_TPU40109_Spec_Sheet.pdf',
  note: 'The 500’s drink options, dimensions, flexible hose and Double Cup setting.',
};
const threeSheet = {
  label: 'Bosch US • TIU20307 specifications',
  href: 'https://media3.bosch-home.com/Documents/24474896_TIU20307_Spec_Sheet.pdf',
  note: 'Five strength levels, cup clearance, 45 oz water reservoir and in-cup frother on the silver US machine.',
};
const eightSheet = {
  label: 'Bosch US • TPU60309 specifications',
  href: 'https://media3.bosch-home.com/Documents/24474898_TPU60309_Spec_Sheet.pdf',
  note: 'Ten drink favorites, adjustable milk ratio, Coffee World, hose in the box and optional glass container.',
};

const three: Edit = {
  title: 'Bosch 300 Series VeroCafe Review – One Cappuccino, No Milk Carafe',
  description: 'The Bosch TIU20307 froths milk in your cup. See how much to pour, what needs washing and when the 500’s hose makes more sense for a second drink.',
  verdictLabel: 'For one milk drink at a time',
  verdict: 'I’d buy the Bosch 300 Series VeroCafe if I made one cappuccino before leaving for work. Pour the milk into the mug you’ll drink from, lower the frother and let the machine take it from there. Nothing goes back in the fridge except the carton. If somebody else is already waiting for a latte, I’d take the Bosch 500. Its hose saves you measuring milk into each cup.',
  assessment: 'The in-cup frother saves a carafe, but it still needs a wash after each drink.',
  scope: 'I checked how much of a cappuccino the TIU20307 makes for you, right down to the glass of water Bosch asks you to bring back for cleaning.',
  quick: [
    ['Which US model?', 'Silver TIU20307 with Milk Express. Look for a sliding frother beside the coffee outlet.'],
    ['How much milk goes in?', 'About 100 ml for a cappuccino or 150 ml for latte macchiato. Leave room for foam and coffee.'],
    ['Does it pour the milk?', 'You do. The wand froths it where it sits, then the machine adds coffee.'],
    ['What fits under the outlet?', 'Bosch lists up to 5½ inches. Check that the wand can reach the milk in a wide mug.'],
    ['What can I change?', 'Coffee strength, grind, cup volume and frothing time are the useful adjustments.'],
    ['What gets washed?', 'Run the frother in water and clean the removable part after use. The brew unit needs regular rinsing too.'],
  ],
  facts: [
    ['US model', 'TIU20307, silver'], ['Menu', 'Four coffee drinks plus milk foam'], ['Grinder', 'Ceramic discs, adjustable'],
    ['Strength', 'Five levels'], ['Water / beans', '45 fl oz / 9 oz'], ['Body', bosch300.dimensions], ['Outlet', 'Up to 5½ in'],
    ['Milk', 'In-cup Milk Express'], ['US limited warranty', '2 years or 7,000 cups, whichever comes first'],
  ],
  bestFor: ['One cappuccino followed by black coffees', 'A kitchen with little fridge space for a milk jug', 'Anyone who wants to see and rinse the brew unit'],
  avoidIf: ['You serve a line of latte drinkers', 'A flat white button is essential', 'Your favorite travel mug stands over 5½ inches tall'],
  pros: ['Milk goes straight into the cup', 'Frothing time can be saved', 'The coffee buttons work without a phone', 'Narrow body at 9¾ inches'],
  cons: ['Milk for each serving must be measured', 'The frother needs attention after every use', 'Few options beyond the four coffee drinks'],
  sections: {
    orientation: ['Would you rather wash a wand or fill a jug?', `<p>That’s the easiest way to choose between this Bosch and a machine with a milk container. The 300 makes particular sense if you’re the only person who puts milk in coffee. You can use the carton that’s already open, put it away and finish your cappuccino without finding a second vessel for leftover milk.</p>
      <p>There is a catch. The <a href="#bosch300-source-3">TIU20 manual</a> calls for another trip to the sink with a glass of water. If the attraction is being able to walk out of the kitchen as soon as the coffee stops, read the cleaning steps before ordering.</p>`],
    milk: ['Why a cappuccino starts with 100 ml in the cup', `<p>For cappuccino, Bosch suggests pouring about 3.4 fl oz (100 ml) of milk into a large cup. For latte macchiato it’s 5.1 fl oz (150 ml). Those are starting quantities. Foam expands, then coffee runs into the same vessel. A glass that holds exactly 150 ml is much too small for the second drink.</p>
      <p>Lower the outlet and frother, choose a strength and tap the recipe. On the related European VeroCup 100, <a href="#bosch300-source-4">Arne Preuss at Coffeeness</a> liked the texture but thought the cappuccino had too much foam. He recommended starting with a glass no more than a third full. His observation gives me a reason to use a tall glass and try a shorter frothing time before changing milk brands.</p>`],
    setup: ['Try your usual mug with water first', `<p>Measure 100 ml of water into a straight-sided cup and then a broad breakfast bowl. The same amount sits much shallower in the bowl. That difference matters to a wand that has to reach into the liquid. Check both the depth and the <a href="#bosch300-source-7">5½-inch clearance</a> before you settle on your daily cup.</p>
      <p>Set water hardness at installation. Allow space above the 14⅞-inch body to replenish beans, and a clear path in front to pull out the drip tray. An outlet under a cabinet can be easy to reach even when the hopper is awkward to fill.</p>`],
    espresso: ['What to change if the coffee disappears in milk', `<p>Taste a short espresso first. If you like it plain but lose it in a latte macchiato, try the smaller cappuccino milk quantity or move up one strength level. The difference between the two recommended pours alone is 50% more milk. Adding more water to a weak shot makes the problem worse.</p>
      <p>If espresso itself runs thin, Bosch recommends a finer grind. Move the dial a step while the grinder runs and give the change two cups to show up. A drip instead of a steady flow calls for a coarser setting. The <a href="#bosch300-source-3">grinder instructions</a> are a better starting point here than a universal dial number.</p>`],
    workflow: ['A second cappuccino adds more than a button press', `<p>Two black coffees can share the double-cup function. For milk, you have one wand and one cup underneath it. Measure another portion, position the cup and lower the frother again. The 500 can pull the next portion through its hose from the same container. For two people who take breakfast together, that’s the upgrade I would actually notice.</p>`],
    build: ['The glass of water comes after the coffee', `<p>In <a href="#bosch300-source-3">section 10.5</a>, Bosch asks you to half-fill a glass with water, lower the frother and run its cleaning step after use. Raise it, allow it to cool, then remove and wash it. The detachable frother is dishwasher-safe. A quick wipe of the outside misses what’s inside.</p>
      <p>The coffee side has its own schedule. Empty the tray and grounds bin, rinse the removable brewing unit as directed and run Calc’n Clean when prompted. Allow for cleaning and descaling tablets when you compare running costs.</p>`],
    features: ['Five selections include plain milk foam', `<p>The <a href="#bosch300-source-1">US panel</a> offers espresso, coffee, cappuccino and latte macchiato. Milk foam takes the fifth place. It’s handy if you’d like to foam a little milk separately and then add a longer coffee. The panel has no dedicated flat white, Americano or hot water button.</p>`],
    value: ['The 500 takes up about the same counter space', `<p>Check the <a href="#bosch300-source-10">TPU40109 measurements</a> before buying the 300 to save space. At 9½ inches wide the 500 is actually a quarter inch narrower, and only an eighth of an inch deeper. The space that matters is beside the 500, where you need somewhere to set the milk container.</p>`],
    ownership: ['What a short owner report can tell us', `<p>A Sam’s Club buyer in the <a href="#bosch300-source-8">300 Series discussion</a> found the wand easy to clean after two weeks. The thread links to the TIU20109, a sibling. I’d take the owner’s description of lowering the wand seriously and check the exact model code before expecting the same accessories or cup warmer.</p>
      <p>On a used TIU20307, ask to see the wand in place and watch it froth in a cup. Check the tray and brew unit as well. A video of two black coffees won’t tell you whether the part you want most is present.</p>`],
  },
  ratings: {
    espresso: ['Five strengths give you room to balance espresso against milk.', 'Choose your coffee volume before touching the grinder.',
      ['Short cup', 'Espresso and coffee have separate volumes.', 'Taste the shorter drink plain first.'],
      ['Grinding', 'The ceramic discs can be adjusted as they turn.', 'Wait two cups to judge a change.'],
      ['Milk quantity', 'Latte macchiato starts with 50 ml more milk.', 'Keep the shot constant to compare recipes.']],
    milk: ['Milk Express lets you make a cappuccino without filling a carafe.', 'Container shape affects how the wand sits in the milk.',
      ['Narrow glass', 'The same pour sits deeper.', 'Make sure the tip reaches the milk.'],
      ['Froth time', 'The machine can remember a different duration.', 'Shorten it if foam takes over the drink.'],
      ['Milk foam button', 'Milk can be frothed on its own.', 'Add coffee separately for a different balance.']],
    workflow: ['A single mug handles the frothing and the finished drink.', 'Only black coffee gets the full two-cup advantage.',
      ['One cappuccino', 'Coffee follows milk automatically.', 'No need to pour finished foam.'],
      ['Second cup', 'The frother serves one vessel at a time.', 'Expect another measured pour.'],
      ['Water supply', 'Bosch lists 45 oz.', 'Rinsing also uses water.']],
    build: ['The steel frother comes off for washing.', 'Easy access matters every time you use milk.',
      ['Cabinets', 'Height is just under 15 inches.', 'Leave clearance to load beans.'],
      ['Used machine', 'The frother detaches.', 'Check that it comes with the machine.'],
      ['Brew unit', 'Owners can take it out to rinse.', 'Inspect behind the door for dried grounds.']],
    features: ['A short menu puts the four coffee recipes within easy reach.', 'There is little benefit for someone who loves exploring recipes.',
      ['Drink selection', 'The fifth choice is foam.', 'Count the coffee buttons separately.'],
      ['Controls', 'The panel works locally.', 'No phone to hand over to a guest.'],
      ['Drink memory', 'Volume and frothing time can be set.', 'Agree on a cup size with anyone sharing it.']],
    value: ['A good choice if you want to avoid a separate milk container.', 'Compare the cost of the 500 if you regularly make a pair.',
      ['Package', 'The TIU20307 uses a sliding wand.', 'A spare carafe is unnecessary.'],
      ['Care', 'Calc’n Clean uses consumables.', 'Include tablets in your budget.'],
      ['Coverage', 'The US warranty has a 7,000-cup cap.', 'Frequent users can reach it inside two years.']],
  },
  compare: ['Which Bosch would I put on a small counter?', 'The 300 is the one I’d pick for a single milk drink with no room beside the machine. The 500 wins if I can set a carton next to it and want a flat white button.', [bosch300, bosch500, bosch800], 'The dimensions describe the body. Check overhead access and leave a place for the milk supply on the hose models.'],
  questions: [
    ['Can I foam oat milk?', 'Bosch allows plant alternatives. Try a small amount first, since changing cartons can change the amount of foam.'],
    ['Does the 300 have a built-in milk tank?', 'No. The only milk container you need is the cup you plan to drink from.'],
    ['Can I foam milk without coffee?', 'Yes. Use the milk foam button with the wand lowered into a suitable glass.'],
    ['Do I need Home Connect?', 'No. The drink controls are all on the TIU20307’s front panel.'],
    ['Is the stainless frother dishwasher-safe?', 'Yes. Bosch advises rinsing off any residual detergent before refitting it.'],
    ['When can the cup limit matter?', 'At ten cups every day, 7,000 cups takes 700 days. That is just inside the two-year US warranty period. Check the terms if this is a busy shared machine.'],
  ],
  sources: {
    'bosch300-source-1': { note: 'US menu, in-cup hardware and limited warranty for TIU20307.' },
    'bosch300-source-3': { label: 'Bosch TIU20 use and care manual', href: 'https://media3.bsh-group.com/Documents/8001286401_C.pdf', note: 'Pages 18–20 and 24 give starting milk quantities, frothing time, grinding and cleaning instructions.' },
    'bosch300-source-4': { note: 'Arne Preuss tested a European VeroCup 100. His comments on foam and glass size provide context for the US wand.' },
    'bosch300-source-7': threeSheet,
    'bosch300-source-8': { note: 'A two-week owner liked cleaning the removable wand. The discussion starts with TIU20109, a different US 300 Series model.' },
    'bosch300-source-10': fiveSheet,
    'bosch300-source-11': eightSheet,
  },
  methodology: 'I used Bosch’s US TIU20307 sheet and TIU20 instructions for measurements and cleaning, SharpEye Reviews for the controls and Arne Preuss for the related European machine. The owner thread covers other 300 versions. Cup temperature and milk texture on the exact US model remain unmeasured here.',
  finalTitle: 'Choose the 300 if the milk stops at one cup',
  finalVerdict: ['For one cappuccino and a household of black-coffee drinkers, I like how little has to live beside the Bosch 300. Just keep a second glass handy for cleaning.', 'If you already measure out several servings of milk every morning and wish someone else would do it, the 500’s hose is worth pricing first.'],
};

const eight: Edit = {
  title: 'Bosch 800 Series VeroCafe Review – I’d Upgrade for the Ten Favorites',
  description: 'The US TPU60309 saves ten drinks. See how far that goes in a shared kitchen, how Cold Brew works and what the Bosch 500 already does.',
  verdictLabel: 'For people who order the same coffee differently',
  verdict: 'I’d pay extra for the Bosch 800 if two people in my kitchen ordered a cappuccino and meant two different things. The TPU60309 lets you save a short, strong version and a larger, milkier one, then call up either from the screen. If everyone likes the same recipe, I’d buy the 500. It already draws milk through a hose and makes a flat white.',
  assessment: 'Ten custom drinks go a long way in a shared kitchen until each person wants a whole menu.',
  scope: 'I checked what the US black TPU60309 actually saves and what you get with the 500 before spending extra on the touchscreen.',
  quick: [
    ['Ten of what?', 'Ten favorite beverages on the US TPU60309. Two people saving three drinks each use six slots.'],
    ['Do I need the app?', 'You can brew from the screen. Home Connect adds remote controls, Coffee Playlist and connected recipes.'],
    ['What’s in the milk kit?', 'Bosch lists a flexible hose. The glass milk container is an optional accessory for the black model.'],
    ['Can I adjust milk?', 'Yes. You can change the milk ratio on compatible drinks. The machine handles frothing.'],
    ['Will my tall glass fit?', 'Bosch specifies a maximum outlet height of 5 11/16 inches. Measure the glass without its lid.'],
    ['Why buy the 500 instead?', 'It already handles milk from a carton and can make a flat white, Americano and Red Eye.'],
  ],
  facts: [
    ['US version', 'Black TPU60309'], ['Favorites', '10 saved drinks'], ['Screen', '5-inch color touchscreen'], ['Menu', '35 options including milk, foam and hot water'],
    ['Milk supply', 'Hose included, glass container optional'], ['Water / beans', '81.15 fl oz / 11.28 oz'], ['Grinder', 'Adjustable ceramic discs'],
    ['Body', bosch800.dimensions], ['US limited warranty', '2 years or 7,000 cups, whichever comes first'],
  ],
  bestFor: ['Two people with different ideas of a cappuccino', 'A kitchen where several cup sizes get used every day', 'Hosts who want to queue different drinks in the app'],
  avoidIf: ['You only need the 500’s familiar drinks', 'Your family expects separate menus with ten recipes each', 'You want to swap beans whenever you tap another favorite'],
  pros: ['Favorite recipes are easy to recall', 'You can vary the milk ratio', 'The hose works with your own container', 'Generous 81.15 oz water tank'],
  cons: ['Ten favorites are shared across the machine', 'Some menu options depend on connected services', 'The hose still needs cleaning', 'More than 18 inches deep'],
  sections: {
    orientation: ['How quickly would you use all ten slots?', `<p>Try writing down what everybody drank yesterday. Count a large latte for the commute and a small one for home separately. Count identical coffees only once. In a home where three people each want three versions saved, nine of the ten slots are already spoken for.</p>
      <p>There’s an important distinction in the <a href="#bosch800-source-3">black TPU60309 specification</a>. A favorite holds a drink. It doesn’t give each of ten people their own library. If your list fits on a sticky note with one line to spare, the 800 has a good chance of earning its place.</p>`],
    workflow: ['Set up two cappuccinos side by side', `<p>Start with the cups you actually reach for. Use the five-inch display to get the first cappuccino’s size and strength right, adjust the milk share, then save it. Build the other version separately. Use a <a href="#bosch800-source-2">different color</a> for each regular so nobody has to remember a set of numbers before breakfast.</p>
      <p>Do this before connecting a phone. If finding those two coffees saves a daily argument with the controls, you’ve located the reason to own the machine. If you never leave the standard menu, the <a href="#bosch800-source-10">500’s drink buttons</a> cover plenty of ground.</p>`],
    setup: ['Check the carton as well as the counter', `<p>Allow roughly 18.4 inches front to back for the body. Add room to reach the tray and load beans, then stand your usual milk carton where you plan to run the hose. The 500 is almost two inches shallower. That can decide the purchase on a counter with a deep backsplash.</p>
      <p>Check for TPU60309 on the listing. Bosch’s <a href="#bosch800-source-3">packing list</a> includes the connecting hose and puts the TCZ8008US glass vessel among optional accessories. Photos of a different 800 Series package can easily give the wrong impression.</p>`],
    espresso: ['What does AromaSelect change?', `<p>Bosch offers mild, balanced and distinctive. Try the same coffee twice, keeping size and strength fixed and changing only AromaSelect. Then decide which version to save. In an <a href="#bosch800-source-9">owner discussion</a>, even regular users wanted to know what was happening inside the machine. Bosch’s US sheet gives no dose or brew-time conversion for those labels.</p>
      <p>One hopper feeds both drinks. If your real disagreement is dark beans versus bright, lightly roasted ones, a second favorite won’t solve it. Agree on the coffee first. The grind dial is also shared.</p>`],
    milk: ['A milkier latte and a hotter latte are different requests', `<p>Changing the milk ratio can soften a strong drink. If the problem is warmth, try the same recipe in a prewarmed cup first. Bosch’s <a href="#bosch800-source-11">quick-start guide</a> points to the starting temperatures of the water, room and milk. A larger dose of cold milk changes another variable at the same time.</p>
      <p>The hose can draw from a carton. Automatic milk cleaning helps between drinks, but put the carton away and clean the milk components as instructed. If two people need strict separation of ingredients, they would still share the outlet and milk path.</p>`],
    features: ['Does the Bosch 800 make cold brew?', `<p>Yes. Bosch lists <a href="#bosch800-source-1">Cold Brew and Cold Brew Macchiato</a> for the US TPU60309. In section 7.4 of the <a href="#bosch800-source-2">800 Series manual</a>, the cold program dispenses in pulses over several minutes. Pauses in the stream are normal. It makes a single drink on demand, so keep your pitcher if you like steeping a batch overnight.</p>
      <p>Start with fresh cold water in the tank. For a colder result, Bosch suggests adding ice to the finished drink. Leave room in the glass for it. If you normally pour hot coffee over ice, try the Cold Brew program side by side before assuming you’ll prefer the slower method.</p>
      <h3>How much of the menu uses Home Connect?</h3><p>Bosch counts warm milk, milk foam and hot water, and lists 20 Coffee World choices in its specification. Avoid adding those 20 to the advertised total. Check the <a href="#bosch800-source-7">Home Connect features</a> for a particular international recipe before you pay for it.</p>
      <p>Coffee Playlist makes most sense when friends are over. Queue their choices on a phone and stay beside the machine to change cups. Remote start is less persuasive for the first latte of the day when you still need to get the milk out of the fridge.</p>`],
    build: ['A large water tank still leaves the tray to empty', `<p>The 81.15 oz reservoir helps when guests want seconds. Water also goes through rinses, so the drip tray and grounds bin can need attention before the tank looks low. Empty both before starting a long round. Look up the <a href="#bosch800-source-6">full model suffix</a> for the brew-unit cleaning instructions and parts.</p>`],
    ownership: ['What an early TPU60309 owner noticed', `<p>In a <a href="#bosch800-source-8">first-day account</a>, eman3316 liked how well the foam held up in a 12 oz glass but found the froth less hot than the espresso. Reddit marks the post as a brand affiliate contribution. I’d use that observation to choose what to try during a demo. Take your everyday glass and taste the whole drink before assuming a hot espresso means a hot latte.</p>`],
    value: ['What would you miss from the 800?', `<p>Cross the hose, automatic milk rinse and double-cup setting off your upgrade list. The 500 has those too. Compare the two delivered prices with the same accessories, adding a glass milk vessel only if you need one. The case for spending the difference gets stronger every time a saved drink spares you resetting the milk ratio or size.</p>`],
  },
  ratings: {
    espresso: ['The screen lets you adjust aroma and size without changing beans.', 'A shared grinder still ties everyone to one grind setting.',
      ['AromaSelect', 'Three choices from mild to distinctive.', 'Compare the extremes first.'],
      ['Cup size', 'You can adjust the volume.', 'Use a short drink to test strength.'],
      ['AromaDouble Shot', 'A separate option on the TPU60309.', 'Check its availability on your usual recipe.']],
    milk: ['A flexible hose and adjustable milk share make it easy to serve different lattes.', 'The glass jug is optional on the US black package.',
      ['Carton', 'The supplied tube draws milk externally.', 'Allow space beside the machine.'],
      ['Milk proportion', 'Compatible recipes let you adjust the ratio.', 'Save the smaller version separately.'],
      ['Cleaning', 'A jet of steam runs after a milk drink.', 'Include dismantling and washing in the day’s routine.']],
    workflow: ['Ten shared favorites spare you resetting each drink.', 'Color coding helps when two drinks have the same name.',
      ['Favorites', 'Each entry stores a beverage.', 'Count custom drinks across the household.'],
      ['Tall glass', 'Maximum outlet clearance is 5 11/16 inches.', 'Check the rim of your travel mug.'],
      ['Playlist', 'The app queues a sequence of drinks.', 'Keep someone nearby to change cups.']],
    build: ['The large tank suits longer rounds of coffee.', 'Measure the depth and check how you’ll access the water tank.',
      ['Water', 'The removable tank holds 81.15 oz.', 'Allow for rinse water.'],
      ['Bean supply', 'One 11.28 oz container feeds the grinder.', 'Choose a roast everybody likes.'],
      ['Spare parts', 'TPU60309 has several production suffixes.', 'Use the full rating plate when ordering.']],
    features: ['Cold Brew and a customizable menu separate this Bosch from the 500.', 'The cold programs take several minutes.',
      ['Cold Brew', 'Flow comes in pulses.', 'Use cold water and allow time.'],
      ['Coffee World', 'The sheet lists 20 selections.', 'Check your local menu for the recipe you want.'],
      ['Home Connect', 'Includes remote control and reminders.', 'Verify app compatibility before buying for remote use.']],
    value: ['The strongest upgrade is recalling a personal drink every morning.', 'Buy the 500 if a hose and everyday recipes cover the order.',
      ['Shared equipment', 'Both models draw milk through a hose.', 'No need to upgrade for the hose alone.'],
      ['Extra drinks', 'The 500 already makes an Americano.', 'Check its shorter menu before paying more.'],
      ['Care costs', 'Filters and tablets are ongoing expenses.', 'Budget for supplies alongside the machine.']],
  },
  compare: ['Bosch 800 vs 500 vs 300', 'For two standard lattes I’d start with the 500. Add the 800 to the shortlist when the drinks differ every morning, or when you’ll actually wait for its Cold Brew cycle.', [bosch800, bosch500, bosch300], 'Body measurements are rounded. Verify the counter and room for the hose with your own milk carton.'],
  questions: [
    ['Can I use the same color for my drinks?', 'Bosch lets you mark favorites by color and sort them. Give each person a color so a guest can spot the right entry.'],
    ['Is slow, intermittent flow normal on Cold Brew?', 'Yes. Both Slow Brew and Cold Brew run in pulses. Troubleshoot a slow espresso separately.'],
    ['Does it make ice?', 'No. Add your own ice to the glass if you want a colder coffee.'],
    ['Can I serve two cups?', 'Bosch lists a double-cup setting. Check that the option appears for the specific drink before planning a round.'],
    ['Is the silver 800 the same package?', 'Check the code. The black TPU60309 includes a hose. Don’t assume accessories or favorite capacity from a TPU60501 listing.'],
    ['What limits the warranty?', 'Bosch US covers the appliance for two years or 7,000 cups, whichever comes first. Ask for original delivery details if buying open box.'],
  ],
  sources: {
    'bosch800-source-1': { note: 'US 800 Series black model, Cold Brew and Cold Brew Macchiato programs, screen, favorites and warranty.' },
    'bosch800-source-2': { label: 'Bosch US • 800 Series TPU6 operating instructions', href: 'https://media3.bosch-home.com/Documents/8001324419_E.pdf', note: 'Sections 7.4, 7.5 and 11 explain cold dispensing, milk rinsing and saving a drink by color. Page 30 covers cold drink temperature.' },
    'bosch800-source-3': eightSheet,
    'bosch800-source-8': { note: 'First impressions from eman3316 cover foam stability and warmth. Reddit marks the contribution as a brand affiliate post.' },
    'bosch800-source-10': fiveSheet,
    'bosch800-source-11': { label: 'Bosch • 800 Series quick-start guide', href: 'https://media3.bsh-group.com/Documents/8001364990_A.pdf', note: 'Initial setup and factors affecting beverage temperature.' },
  },
  methodology: 'I compared Bosch’s US TPU60309 and TPU40109 sheets with the 800 Series instructions. The Wolf of Williamsburg shows the interface in use. Owner impressions help identify what to try in person, especially milk temperature. Connected recipes can change with region and software.',
  finalTitle: 'Buy it for the drinks you’ll save',
  finalVerdict: ['I’d choose the 800 if two people kept changing the same cappuccino settings or one of them also wanted cold brew by the glass. Both are good reasons to use the screen daily.', 'For the household that wants two ordinary flat whites and gets on with breakfast, I’d keep the difference and take the 500.'],
};

const magnifica: Edit = {
  title: 'De’Longhi Magnifica Evo Review – My Latte Lets You Pick the Milk Ratio',
  description: 'The ECAM29084SB lets you choose how much milk goes into one latte. See how the coffee holds up, which drinks you get and what the carafe takes to clean.',
  verdictLabel: 'For lattes that still taste like coffee',
  verdict: 'I’d choose the Magnifica Evo with LatteCrema if most automatic lattes taste like a glass of milk with a little coffee in it. On the US ECAM29084SB, My Latte froths the portion you put in the carafe. Start at the minimum mark and work up. If you want less foam as well as less milk, look at a steam wand. This carafe gives you no texture dial.',
  assessment: 'You get to choose how much milk goes in. LatteCrema decides how it foams.',
  scope: 'I followed the My Latte button through the US instructions and compared it with Cat DeLaus’s test of both Magnifica Evo versions.',
  quick: [
    ['Which Magnifica Evo?', 'ECAM29084SB. Look for the detachable LatteCrema container and the My Latte icon. The manual wand package works differently.'],
    ['Does My Latte use all the milk?', 'Yes. Add only what you want in this cup, staying between the marked limits.'],
    ['Can I make two custom lattes?', 'Make them separately and refill the carafe between My Latte cycles.'],
    ['Can I reduce the foam?', 'There’s no foam dial. Start with less milk if you want to taste more coffee.'],
    ['Does it brew cold?', 'Over Ice brews coffee to serve over ice. It’s a different process from a cold extraction.'],
    ['What needs cleaning?', 'Rinse the milk spout after a round, wash the separate carafe parts and periodically remove and rinse the infuser.'],
  ],
  bestFor: ['Someone who likes a small, coffee-forward latte', 'A household switching from capsules to fresh beans', 'Anyone who wants milk dispensed into the cup automatically'],
  avoidIf: ['You like pouring a flat white by hand', 'Everyone wants their own saved drink library', 'Nobody wants to dismantle a milk lid at the sink'],
  pros: ['A measured milk portion for My Latte', 'Marked lines for the regular recipes', 'A preground option for occasional decaf', 'Removable infuser'],
  cons: ['No independent foam control', 'One shared set of drink buttons', 'The quick rinse leaves parts to wash', 'A deep body behind the narrow front'],
  sections: {
    orientation: ['Why I’d look for the My Latte icon', `<p>A cheaper Magnifica Evo can look almost identical in a small listing photo. Zoom in on the left side of the machine. The <a href="#magnifica-product">US ECAM29084SB</a> accepts a milk carafe that clips to the front. A model with a projecting steam wand leaves the frothing to you. Check the code on the box before you compare prices.</p>
      <p>What you’re buying here is a useful shortcut for one person. With a regular cappuccino you follow the fill marks for the recipe. With My Latte you choose your own amount, and the machine works through that milk before it delivers the coffee. Filling for two and hoping it will stop halfway is an excellent way to discover how small your cup is.</p>`],
    milk: ['What Cat DeLaus found at the minimum line', `<p>In her <a href="#magnifica-wll">Whole Latte Love comparison</a>, Cat DeLaus tried the drinks on the ECAM29084SB and preferred the minimum carafe marking for a single espresso with milk. She liked the light, airy foam and also pointed out that the machine gives you no way to dial it down.</p>
      <p>I’d take that as a starting recipe. Keep the beans, strength and glass the same tomorrow and pour a little higher. Once the balance is right, remember the line on the carafe. Making the same drink in a wide ceramic cup can hide how much of it is foam, so a clear glass helps for the first few tries.</p>
      <p><a href="#magnifica-home">Home Coffee Expert</a> liked the results with dairy and oat milk. If you change brands, repeat the small-portion test. Another oat blend can behave very differently under the same lid.</p>`],
    espresso: ['Does the espresso stand up to milk?', `<p>DeLaus preferred the milk drinks to the plain coffee in her side-by-side test. That tells me more about who should buy this version than the number of settings on the grinder. I’d make an espresso on its own first. If it tastes balanced before you add milk, shorten the milk pour first and leave the beans alone.</p>
      <p>If the plain shot also tastes watery, try a higher intensity at the same volume. Give the grinder a small adjustment only if needed, while it is running, and allow a couple of coffees for the effect to come through. Keep track of the original dial position. Thirteen settings are plenty of ways to forget where you started.</p>`],
    workflow: ['One custom drink or two regular cappuccinos?', `<p>For a pair of ordinary cappuccinos, use the carafe’s marked quantity for the pair and make the drinks in turn. For two different My Lattes, measure each separately. A second person can choose their own milk portion without changing the first person’s coffee settings.</p>
      <p>Set a spare cup under the outlets to catch rinse water between sessions. If the tray fills faster than the grounds bin, some of that water got there without anyone spilling a drink.</p>`],
    setup: ['Make space to the right of the water tank', `<p>The machine is about 9.4 inches wide and 17.3 inches deep. Before settling it against a wall, check that you can pull the tank out and reach the infuser door on the right. Leave enough height to tip beans into the hopper. The <a href="#magnifica-product">US page</a> puts maximum cup height at 5.46 inches.</p>
      <p>Set the hardness to match the water you’ll use. For a first bag, choose familiar unflavored beans. It’s much easier to judge a new machine if you already know what the coffee should taste like.</p>`],
    features: ['What the seven icons actually make', `<p>Espresso and Coffee are the plain choices. Cappuccino and Latte Macchiato give you two standard milk recipes. My Latte handles a custom portion. Over Ice is for a glass prepared with ice. Hot water takes the seventh spot, which is worth knowing if you expected seven different coffees.</p>
      <p>For an evening decaf, the preground funnel lets you leave the regular beans in place. Use the single measure specified in the <a href="#magnifica-manual">instructions</a>. For two people who constantly alternate between fresh beans, a single hopper is the more important limitation.</p>`],
    build: ['The part I’d inspect on an open-box Evo', `<p>Ask to see the underside of the milk lid, the intake tube and the outlet. A complete carafe sitting on the counter should have more than a clear container with a nice handle. Request a milk cycle and the rinse afterward. If a piece is missing, check <a href="#magnifica-parts">parts availability</a> against ECAM29084SB before accepting a discount.</p>`],
    owners: ['Why another owner’s descaling schedule won’t tell you much', `<p>In the <a href="#magnifica-owner-reddit">Cafelista discussion</a>, greyoldguy58 described moving from Nespresso to roughly six coffees a day on an Evo. The first descale came sooner than expected even with a filter. The owner liked the coffee once adjusted but would have preferred hotter milk drinks.</p>
      <p>That’s one household, with its own water and no confirmed US suffix. I’d check the water setting before assuming a fault and try a warmed cup before deciding the milk is too cool.</p>`],
    ownership: ['The last latte leaves two cleaning jobs', `<p>After the last milk drink, put a cup under the milk spout and use the carafe clean control. The rinse clears the spout. Take apart and wash the lid, intake tube, outlet and container following the <a href="#magnifica-guide">model guide</a>. My Latte can leave you with an empty container that still needs a wash.</p>
      <p>The coffee infuser has separate instructions. Switch off properly before removing it, soak for five minutes and rinse under the tap with water alone. Keep it out of the dishwasher. When reinstalling, press PUSH until it seats and check that both colored tabs return outward. The <a href="#refresh-20261013">manual</a> treats descaling as a different job.</p>
      <p>Include filters if used, descaler and the time to clean the milk lid in your budget. If most of your cups are black, check a manual-frother Evo before paying for automatic milk.</p>`],
  },
  ratings: {
    espresso: ['Coffee intensity and cup volume matter more here than chasing a dial number.', 'Taste a plain shot before changing the milk portion.',
      ['Burr grinder', '13 positions.', 'Record the starting setting.'],
      ['Intensity', 'Separate from cup volume.', 'Try more coffee before asking for more water.'],
      ['Automatic brew group', 'The machine handles puck preparation.', 'Leave basket experiments to a portafilter.']],
    milk: ['My Latte uses the portion you measure out.', 'You can change the balance of the drink but have no foam dial.',
      ['Minimum line', 'DeLaus preferred it with one espresso.', 'Start there for a coffee-forward cup.'],
      ['LatteCrema', 'The carafe dispenses frothed milk.', 'Leave headroom in the glass.'],
      ['Two servings', 'The ordinary recipes have carafe markings.', 'Use those when both people want a standard drink.']],
    workflow: ['Each person can change the milk pour without reprogramming the coffee.', 'A custom round needs a refill between My Lattes.',
      ['Direct keys', 'The icons light for available options.', 'Choose a recipe before looking for modifiers.'],
      ['Rinse water', 'Some cycles send water through the outlets.', 'Keep a spare cup nearby.'],
      ['Pucks', 'Spent grounds collect inside.', 'Empty the bin as prompted.']],
    build: ['You can remove and rinse the infuser at home.', 'The right side needs room for access.',
      ['Counter', 'A narrow face hides a 17.3-inch body.', 'Measure from the backsplash.'],
      ['Milk lid', 'Several parts come off for washing.', 'Check for a complete set on a used Evo.'],
      ['Parts', 'Milk systems vary across Evo codes.', 'Order by ECAM29084SB.']],
    features: ['The seven shortcuts cover the morning basics, including hot water.', 'There is no personal menu for each drinker.',
      ['Over Ice', 'Brewed for a glass of ice.', 'Expect dilution as the ice melts.'],
      ['Decaf', 'A preground funnel bypasses the grinder.', 'Handy for one evening coffee.'],
      ['My Latte', 'Milk quantity follows the fill.', 'Use the same mark for a repeat order.']],
    value: ['Frequent cappuccinos justify spending more for the carafe.', 'A steam wand makes more sense if you seldom drink milk.',
      ['Package', 'Several Evo versions share a name.', 'Compare matching model codes.'],
      ['Grinder', 'Included inside the machine.', 'No need to budget for a separate grinder.'],
      ['Upkeep', 'Milk care follows each round.', 'Count cleaning time alongside supplies.']],
  },
  compare: ['Would a Bosch suit your milk routine better?', 'The Bosch 300 lets you put the same measured portion directly in a mug. I’d stay with LatteCrema if I wanted milk dispensed for me, or choose the 500 if I wanted to draw from a carton.', [evo, bosch300, bosch500], 'Put a milk carton, a carafe and the usual mug on the counter before deciding which arrangement will be easiest to live with.'],
  questions: [
    ['Is this the Magnifica Evo Next?', 'No. ECAM29084SB has direct drink icons. Check the exact code before relying on a feature from another Evo.'],
    ['Can I use preground decaf for a single coffee?', 'Yes. Select the preground setting and use one level measure in the funnel.'],
    ['Does LatteCrema give me a steam wand?', 'This version uses a carafe. Choose the manual-frother model if you prefer a pitcher.'],
    ['Can I make milk foam by itself?', 'There is no dedicated milk-only icon among the seven US choices.'],
    ['Can I put the infuser in the dishwasher?', 'No. De’Longhi specifies a water soak and tap rinse without detergent.'],
    ['Can I keep the milk left after a cappuccino?', 'Follow the carafe rinse and refrigeration instructions promptly. My Latte is the recipe to use when you want to portion out just one serving.'],
  ],
  sources: {
    'magnifica-product': { note: 'Seven US choices, dimensions, tank, hopper and maximum cup height.' },
    'magnifica-wll': { note: 'Cat DeLaus tested both packages. Her minimum-fill preference and foam observations apply to the LatteCrema version.' },
    'magnifica-owner-reddit': { note: 'In the comments, greyoldguy58 describes roughly six coffees a day, milk warmth and the first descale after switching from capsules.' },
    'magnifica-guide': { label: 'Seattle Coffee Gear • ECAM29084SB guide', href: 'https://www.seattlecoffeegear.com/pages/product-resources/delonghi-magnifica-evo-ecam29084sb-superautomatic-espresso-machine-product-guide', note: 'Model-specific manual links, carafe markings, My Latte sequence and infuser care.' },
    'evo-bosch-300': threeSheet,
    'evo-bosch-500': fiveSheet,
  },
  methodology: 'I matched the US ECAM29084SB panel and care instructions to Cat DeLaus’s two-machine comparison for Whole Latte Love. Home Coffee Expert adds a second milk test. Cafelista and reader reports supply context for daily use. Starting temperature, carton and beans can change the result.',
  finalTitle: 'The minimum line is the reason I’d try this Evo',
  finalVerdict: ['If an automatic latte usually buries the espresso, I’d start with My Latte at the lowest marked fill and work up from there. You can change the balance in the time it takes to pour the milk.', 'If your complaint is a thick cap of foam, measuring less milk only gets you partway. I’d choose a machine that lets you texture the milk yourself.'],
};

const edits: Record<string, Edit> = {
  [bosch300.href!]: three,
  [bosch800.href!]: eight,
  [evo.href!]: magnifica,
};

export function applyBoschEvoDecember(review: Review): Review {
  const edit = edits[review.slug];
  if (!edit) return review;
  const { title, description, verdictLabel, verdict, assessment, bestFor, avoidIf, pros, cons, finalTitle, finalVerdict } = edit;
  const [heading, lead, comparisons, note] = edit.compare;
  const rows = comparisons.map(item => item.href === review.slug ? { ...item, href: undefined } : item);
  const sources = review.article.sources.map(source => ({ ...source, ...edit.sources[source.id] }));
  for (const [id, update] of Object.entries(edit.sources)) {
    if (!sources.some(source => source.id === id) && update.label && update.href && update.note) {
      sources.push({ id, label: update.label, href: update.href, note: update.note });
    }
  }
  const sections = review.article.sections.map(section => {
    const rewrite = edit.sections[section.id];
    if (rewrite) return { ...section, title: rewrite[0], html: rewrite[1] };
    if (section.id === 'comparisons' || section.id === 'compare') {
      return { ...section, title: heading, html: `<p>${lead}</p>` +
        comparisonTablesHtml(rows[0].name, rows, note, { heating: 'Standout controls' }) };
    }
    if (section.id === 'faq') return { ...section, title: `Questions about the ${review.sku}`, html: faqHtml(questions(edit.questions)) };
    if (section.id === 'recommendations' && edit === three) {
      return { ...section, html: section.html.replace('a color screen, profiles, Home Connect', 'a color screen, ten drink favorites, Home Connect') };
    }
    return section;
  });
  const dimensions = review.evaluation.dimensions.map(dimension => {
    const [reason, buyerMeaning, ...evidence] = edit.ratings[dimension.id];
    const deepDive = dimension.deepDive;
    return {
      ...dimension, reason, buyerMeaning,
      sourceIds: edit === magnifica ? dimension.sourceIds : [...new Set([...dimension.sourceIds, ...[3, 7].map(n => `bosch${edit === three ? 300 : 800}-source-${n}`)])],
      deepDive: {
        title: `${dimension.label} evidence`, intro: [],
        table: { ...deepDive.table, rows: evidence.map(([signal, observation, decision]) => ({ signal, evidence: observation, decision })) },
      },
    };
  });
  return {
    ...review, title, description, verdictLabel, verdict, assessment, bestFor, avoidIf, pros, cons, updated: '2026-12-14',
    price: { ...review.price, label: 'US retail price', msrp: 'Check price', numeric: '', typical: `Compare offers for ${review.sku}`, checked: 'December 14, 2026' },
    facts: edit.facts ? specifications(edit.facts) : review.facts,
    author: { ...review.author, note: edit.scope + ' This is a research-led review. I have not physically tested this machine.' },
    alternatives: rows.flatMap(item => item.href ? [{ name: item.name, href: item.href, reason: item.quickDecision }] : []),
    quickAnswers: questions(edit.quick),
    evaluation: { ...review.evaluation, dimensions },
    article: {
      ...review.article, sections, sources, finalTitle, finalVerdict,
      methodology: `<p>${edit.methodology}</p><p>Coffeedant did not bench-test this machine. Scores reflect editorial judgments based on the sources below.</p>`,
    },
  };
}
