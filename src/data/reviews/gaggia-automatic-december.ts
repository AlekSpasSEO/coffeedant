import type { MachineReviewData, ReviewDimensionId } from '../reviews';
import { comparisonTablesHtml, faqHtml, recommendationCardsHtml, type ComparisonInput } from '../batch-review-builder';

type Key = 'anima' | 'velasca' | 'prestige';
type Pair = [string, string];
type ReviewCopy = Pick<MachineReviewData, 'title' | 'description' | 'verdict' | 'verdictLabel' | 'assessment' | 'pros' | 'cons' | 'bestFor' | 'avoidIf'> & {
  facts: Pair[];
  answers: Pair[];
  opening: Pair;
  setup: Pair;
  owner: Pair;
  ratings: Record<ReviewDimensionId, {
    title: string;
    copy: string;
    finding: string;
    consequence: string;
    evidence: string;
    sources: number[];
    table: string;
    rows: [string, string, string][];
  }>;
  comparison: Pair;
  choices: Record<Key, string>;
  suggestions: [string, string, string, string][];
  questions: Pair[];
  method: string;
  close: [string, string, string];
};

const models: Record<Key, ComparisonInput & { id: string; official: string; manual: string }> = {
  anima: {
    id: 'CD-EM-000165', name: 'Gaggia Anima', href: '/espresso-machine/gaggia-anima/',
    official: 'gaggia-anima', manual: 'gaggia-anima-manuals',
    dimensions: '8.7 W × 13.4 H × 16.9 D in', heating: '4.33–5.9 in',
    coffeeSetup: '5 grind positions, top-fill 1.8 L tank', milkWorkflow: 'Pannarello wand',
    bestFor: 'Lungo in a taller mug', quickDecision: '', priceClass: '$699',
  },
  velasca: {
    id: 'CD-EM-000180', name: 'Gaggia Velasca', href: '/espresso-machine/gaggia-velasca-ri8260-3/',
    official: 'gaggia-velasca', manual: 'gaggia-velasca-manuals',
    dimensions: '10.3 W × 13.5 H × 17 D in', heating: '2.75–4.5 in',
    coffeeSetup: '10 grind positions, front-loading 1.6 L tank', milkWorkflow: 'Pannarello wand',
    bestFor: 'Short cups below a wall cabinet', quickDecision: '', priceClass: '$699',
  },
  prestige: {
    id: 'CD-EM-000179', name: 'Gaggia Velasca Prestige', href: '/espresso-machine/gaggia-velasca-prestige-ri8263/',
    official: 'gaggia-velasca-prestige', manual: 'gaggia-velasca-prestige-manuals',
    dimensions: '10.3 W × 13.5 H × 17 D in', heating: '2.75–4.5 in',
    coffeeSetup: '10 grind positions, front-loading 1.6 L tank', milkWorkflow: 'Detachable 0.5 L carafe',
    bestFor: 'A saved cappuccino recipe', quickDecision: '', priceClass: '$799',
  },
};

const anima: ReviewCopy = {
  title: 'Gaggia Anima Review – I’d Buy It for the Lungo',
  description: 'A light-roast test explains where the Anima’s five-step grinder runs out of room. See how the tall spouts, top-fill tank and manual wand fit your morning.',
  verdictLabel: 'For a longer black coffee',
  verdict: 'I’d choose the standard Anima for a mug of black coffee before work. It remembers how long you like your lungo, takes cups up to 5.9 inches tall and leaves you with no milk system to wash on espresso-only days. If your favorite coffee is a short shot of a delicate light roast, I’d want more control over the grind.',
  assessment: 'The best reason to keep the basic model is the separate hot-water button. With the same beans you can compare a lungo with a short espresso topped up to the same level. That tells you more about the Anima’s fit than the size of its drink menu.',
  facts: [['US version', 'Black Anima with manual pannarello, 110–120 V'], ['Body', models.anima.dimensions], ['Spout height', '4.33–5.9 in'], ['Grinder', 'Flat ceramic burrs, 5 positions'], ['Adjustments', '5 strengths, 3 temperatures, saved volumes'], ['Water and beans', '1.8 L tank, 8.8 oz hopper, both on top'], ['Waste capacity', 'Up to 15 pucks']],
  answers: [
    ['What can I make with one press?', 'Espresso and espresso lungo. The wand supplies hot water or steam separately.'],
    ['Can it fill my travel cup?', 'Measure from the base to the rim. The spouts rise to 5.9 inches and the cup still needs to sit flat on the tray.'],
    ['Will it brew light roasts?', 'Yes. A UK reviewer wanted a finer setting for straight espresso even at the end of the dial.'],
    ['Is a lungo an Americano?', 'A lungo runs more water through the grounds. For an Americano, add hot water separately.'],
    ['Does it make cappuccino?', 'You have to steam and pour the milk yourself. The Anima Prestige has a carafe.'],
    ['Which Gaggia suits low cupboards?', 'The Velasca lets you pull its water tank straight out the front.'],
  ],
  bestFor: ['One familiar bag of beans and a favorite mug', 'A narrow space with plenty of room above it', 'An occasional afternoon decaf'],
  avoidIf: ['You change single-origin espresso beans every few days', 'You steam a large pitcher for several people each morning'],
  pros: ['Separate saved lengths for espresso and lungo', 'Raising the outlet makes room for tall mugs', 'Ground coffee chute keeps decaf out of the hopper'],
  cons: ['Only five stops on the grinder', 'Water tank lifts up under the cabinet', 'A short swivel wand limits the angle of a pitcher'],
  opening: ['What happens when you press the second coffee button?', 'The Espresso Lungo button changes how the water meets the coffee. Leave the pump running longer through the same grounds and the last part of the brew can fill out a short, sharp shot. Take it too far and it can leave a dry finish. That makes the Anima’s two length memories particularly useful. You can keep the short button as a reference while you find a longer cup you actually want to drink.'],
  setup: ['Measure above the Anima as well as beside it', 'At 8.7 inches wide this is the slimmest of the three Gaggias here. A narrow gap can still be a lousy home for it. Both the water tank and the bean lid need room above the machine, and the brew group comes out through a side door. Check that you can lift a full tank past the cupboard lip. If the machine has to move every morning, try the front-loading Velasca instead.'],
  ratings: {
    espresso: {
      title: 'Where the five grind settings ran out',
      copy: 'Sasha Muller at Expert Reviews tried a UK Anima with lightly roasted Square Mile beans. Even at the fine end of the grinder, with strength and temperature high, the 40 ml espresso tasted a little under-extracted to him. He preferred the balance of the longer drink. That result tells me to try the lungo before buying another bag. A darker roast could change the preference completely.',
      finding: 'The longer pour won a light-roast taste test.', consequence: 'Taste both buttons with the same beans.', evidence: 'Sasha Muller, UK Anima', sources: [12, 1],
      table: 'Two ways to make a longer black coffee', rows: [
        ['Lungo', 'More water passes through the puck.', 'Try it if your short shot tastes sharp or unfinished.'],
        ['Americano', 'Water from the wand dilutes the finished espresso.', 'Use this when you like the short shot but want to linger over a bigger cup.'],
      ],
    },
    milk: {
      title: 'How much milk would you steam at once?',
      copy: 'The pannarello draws in air while you hold the jug. Muller found the wand short enough that he pulled the machine forward to see the milk. With bigger batches he sometimes had to press steam a second time. That sounds manageable for a weekend cappuccino. Making drinks for the whole table would be reason enough for me to move up to the Anima Prestige.',
      finding: 'The wand helps foam milk in a separate jug.', consequence: 'Allow room to see into a small pitcher.', evidence: 'Gaggia and Expert Reviews', sources: [1, 12],
      table: 'Which Anima milk system makes sense?', rows: [
        ['Standard', 'You hold the pitcher and decide when to stop.', 'A good fit for occasional foam.'],
        ['Deluxe', 'A tube draws milk from a separate container.', 'Consider it if holding the jug is the chore.'],
        ['Prestige', 'A detachable carafe feeds the drink.', 'Worth considering if you make cappuccino every day.'],
      ],
    },
    workflow: {
      title: 'Set the volume with your own mug',
      copy: 'Use the cup you actually carry to the breakfast table and stop the saved pour a little shy of the rim. It is easy to forget the walk across the kitchen. Leave the other button short for someone who drinks espresso or for adding hot water to taste.',
      finding: 'Two physical keys remember different lengths.', consequence: 'A second drinker can keep a shorter serving.', evidence: 'Gaggia controls and reviewer use', sources: [1, 5],
      table: 'A practical way to share the buttons', rows: [
        ['Morning mug', 'Espresso Lungo has its own volume.', 'Save your usual level and leave space for a splash of milk.'],
        ['After dinner', 'Espresso can stay short.', 'Use the grounds chute for a single decaf.'],
      ],
    },
    build: {
      title: 'A generous tank comes out through the top',
      copy: 'The 1.8 L reservoir and 15-puck bin are both larger than the Velasca equivalents. The rinse at startup and shutdown still sends water through the machine. Put an empty cup beneath the outlet and see how much collects over a morning before deciding how often the tray will need attention.',
      finding: 'A narrow case houses a 1.8 L tank.', consequence: 'Access above the machine matters at every refill.', evidence: 'US dimensions and UK handling', sources: [1, 12],
      table: 'What to leave within reach', rows: [
        ['Top', 'Water, whole beans and ground coffee enter here.', 'Avoid a shelf directly over the lids.'],
        ['Side', 'The brew group slides out for a weekly rinse.', 'Leave enough space to remove it for cleaning.'],
      ],
    },
    features: {
      title: 'Keep the grind steady for the first comparison',
      copy: 'Choose one strength and one temperature, then compare the two lengths. If both cups taste thin, try a stronger dose and taste again. If only the longer one loses its sweetness, shorten that recipe. Moving the grinder immediately changes both cups, including the one you already liked.',
      finding: 'Strength and temperature offer separate adjustments.', consequence: 'Save grinder changes for issues affecting both recipes.', evidence: 'US specification and editorial guidance', sources: [1, 2],
      table: 'Controls worth learning first', rows: [
        ['Aroma', 'Five strength choices affect the amount of coffee ground.', 'Check this before deciding you need a different roast.'],
        ['Temperature', 'Three levels apply to coffee brewing.', 'Keep your cup and serving size constant when comparing them.'],
      ],
    },
    value: {
      title: 'Would I pay more for another Anima?',
      copy: 'For someone drinking coffee black, I would keep the money for beans. A carafe upgrade does little for a grinder already at its finest stop. At the same direct price as the basic Anima, the wider Velasca offers ten positions. That gives you more steps between settings, though it tells you nothing about how fine the last one goes.',
      finding: 'The standard Velasca offers twice the grind positions for the same list price.', consequence: 'Pick the Anima for mug height or width.', evidence: 'US maker listings, Dec 14, 2026', sources: [3, 14],
      table: 'Two measurements that can decide the purchase', rows: [
        ['A 5-inch mug', 'Fits under the raised Anima outlets on height.', 'Too tall for either Velasca.'],
        ['A 10-inch recess', 'The Anima body fits across it.', 'The 10.3-inch Velasca requires more width. Allow side access either way.'],
      ],
    },
  },
  comparison: ['Anima or Velasca for black coffee?', 'Put your mug on a ruler. If the rim is over 4.5 inches, both Velascas drop out unless you plan to transfer drinks. For a small espresso cup, their spouts descend much closer to the rim.'],
  choices: { anima: 'Keep the tall mug and save a lungo.', velasca: 'Gain finer steps on the dial and easier refills.', prestige: 'Pick this only if the household also wants automatic cappuccinos.' },
  owner: ['Two regular orders and the odd custom cup', 'In a customer comment selected by Gaggia, Michael M. liked keeping two regular coffees while still varying a shot now and then. That is the distinction I’d make for a shared kitchen. Two people who want different volumes can get along here. Two people who each want a different bean and grind still have one hopper between them.'],
  suggestions: [
    ['More grind steps', 'Velasca', 'Use a smaller cup and fill the tank from the front.', 'gaggia-velasca-ri8260-3'],
    ['A milk tube', 'Anima Deluxe', 'Draw milk from a vessel you already own.', 'gaggia-anima-deluxe'],
    ['Daily cappuccino', 'Anima Prestige', 'Store the detachable milk container in the fridge.', 'gaggia-anima-prestige'],
    ['Separate recipes', 'Cadorna Barista Plus', 'Save preferences in four profiles and use a manual steam wand.', 'gaggia-cadorna-barista-plus-ri9603-47'],
  ],
  questions: [
    ['How low do the spouts go?', 'Gaggia specifies 4.33 inches at the lowest setting. A very short espresso cup will leave quite a gap.'],
    ['Can I keep regular beans in the hopper and make a decaf?', 'Yes. Select the ground-coffee option and use a single measured portion in the separate chute.'],
    ['Which Anima is the black model here?', 'This review covers the standard US pannarello version. Match the front wand and voltage plate before relying on an Anima XL or Prestige listing. Confirm the regional suffix before ordering parts.'],
    ['Do I need to rinse the brew unit?', 'Yes. Take it out for the weekly rinse described in the manual. The automatic flush only handles part of the cleaning.'],
    ['What happens after steaming?', 'Clean the removable frothing attachment after use. A day spent drinking only black coffee skips that job entirely.'],
    ['Would this replace a filter brewer for a crowd?', 'I’d keep the filter brewer. The Anima suits individual servings, and making each guest a separate long coffee adds up.'],
  ],
  method: 'Gaggia North America supplied dimensions and controls. Sasha Muller’s UK review supplied the tasting and pitcher observations. Gaggia selected the customer comments on its store. The exact results with a different roast in a US unit remain open.',
  close: ['I’d keep the standard Anima for the long button', 'If you can reach the tank and your favorite mug fits, the Anima makes a persuasive case for a two-button morning. Save a lungo, keep the espresso short and decide for yourself whether adding water separately tastes better.', 'For a cupboard that gets in the way every day, I’d take the Velasca. For a light-roast espresso enthusiast who already knows exactly how fine they want to grind, I’d look at a separate grinder and a manual machine.'],
};

const velasca: ReviewCopy = {
  title: 'Gaggia Velasca Review – The Tank Slides Out Under Low Cabinets',
  description: 'The US Velasca puts water and waste drawers up front. Check its 4.5-inch cup limit, ten grind settings and manual milk routine against the Anima and Prestige.',
  verdictLabel: 'Easy refills under a wall cabinet',
  verdict: 'I’d pick the Velasca over the slimmer Anima if the coffee machine lives under a cupboard. You pull the water tank and grounds drawer toward you, so the machine can stay put at refill time. There’s one catch for mug drinkers. The coffee spouts stop at 4.5 inches.',
  assessment: 'Check the path of the water drawer, the height of your cup and the space above the bean lid. If all three work, the basic Velasca gives you the Prestige’s ten grinder positions while letting you decide how much milk to steam in a pitcher.',
  facts: [['US model', 'Black Velasca with steam wand, 110–120 V'], ['Case', models.velasca.dimensions], ['Cup range', '2.75–4.5 in'], ['Water', 'Front-loading 1.6 L tank'], ['Beans', '10.58 oz hopper, 10 grind positions'], ['Waste bin', '10 pucks'], ['Coffee', '5 strengths and 3 temperatures']],
  answers: [
    ['Does the water tank come out the front?', 'Yes. You can also slide out the grounds drawer from the front.'],
    ['Can I put a shelf right over it?', 'Leave space above for pouring beans and reaching the grind adjuster.'],
    ['Is this the RI8260-3?', 'That number appears in older listings. Gaggia’s US page names the Velasca without a suffix. Verify the plate on the unit for sale.'],
    ['How do I make a latte?', 'Steam milk with the pannarello and combine it with espresso yourself.'],
    ['Can I change pre-infusion?', 'The basic model handles it automatically. The Prestige adds a choice of settings.'],
    ['Which is better for a travel mug?', 'The Anima has an extra 1.4 inches of maximum spout clearance.'],
  ],
  bestFor: ['Refilling water beneath a wall cabinet', 'An espresso cup that sits low on the tray', 'Milk drinkers who like to pour their own'],
  avoidIf: ['The space is too shallow for a 17-inch body', 'You want the machine to portion milk automatically'],
  pros: ['Easy access to water and spent coffee', 'Ten grind positions for small adjustments', 'A wand for both steam and hot water'],
  cons: ['Little room for tall glassware', 'Bean refills still happen from above', 'No separate personal drink profiles'],
  opening: ['The most useful drawer is the one you open every day', 'A machine can fit perfectly under a shelf and still have to move every time it needs water. With the Velasca, the 1.6 L reservoir comes out toward you. Whole Latte Love’s comparison shows why the arrangement works so well with a small espresso cup. You can refill the tank, empty the grounds and drop the spouts to 2.75 inches with the machine tucked back on the counter.'],
  setup: ['Try the drawer test before ordering', 'Mark a rectangle 10.3 inches wide and 17 inches deep on the counter. Check the 13.5-inch height against the lowest edge of the cabinet, then imagine drawing a full tank straight toward you. A dish rack or raised counter lip can interfere. Leave room for the cord and make sure you can still tip beans into the top.'],
  ratings: {
    espresso: {
      title: 'How to get something useful from ten grinder positions',
      copy: 'The first change I’d make is to save an espresso length in a familiar cup. With that fixed, the Aroma Strength key varies the amount ground. If the taste still needs work, the manual calls for a single notch at a time and two or three coffees before judging it. Picking a new setting after every shot makes it difficult to tell which one worked.',
      finding: 'The dial offers twice as many stops as the Anima.', consequence: 'Allow several cups for each adjustment.', evidence: 'Gaggia manual, pp. 11–12', sources: [15, 4],
      table: 'Which setting changes what?', rows: [
        ['Volume', 'Hold the drink key for MEMO and confirm the level with OK.', 'Keep the same yield while comparing strengths.'],
        ['Dose', 'Five bean symbols mark the strength range.', 'Change this before opening the hopper.'],
        ['Grind', 'Use the tool supplied with the machine.', 'Note the old position so you can return to it.'],
      ],
    },
    milk: {
      title: 'Why the latte still needs a pitcher',
      copy: 'Gaggia mentions cappuccinos and lattes on the product page. On this version you supply the jug, swirl the milk and press OK to stop steaming. The sleeve introduces air for you. I like that arrangement for someone who wants a splash of steamed milk on one coffee and a generous cap of foam on the next.',
      finding: 'The pannarello aerates milk under your control.', consequence: 'You handle the pitcher for every drink.', evidence: 'Gaggia steaming instructions', sources: [1, 15],
      table: 'The two jobs of the wand', rows: [
        ['Steam', 'The manual starts with a jug one-third full of cold milk.', 'Leave space for the foam to expand.'],
        ['Hot water', 'Water comes from the same side of the machine.', 'You can top up an espresso without attaching another spout.'],
      ],
    },
    workflow: {
      title: 'A five-inch mug changes the answer',
      copy: 'A cup that clears the shelf may still be half an inch too tall to brew into. Measure your everyday mug on a flat surface, including its foot. For a five-inch mug I’d choose the Anima. If you drink espresso from thick little porcelain cups, the lower reach of the Velasca puts the outlet closer to the rim and reduces how far the coffee falls.',
      finding: 'The dispensing range starts at 2.75 inches.', consequence: 'Short cups benefit most.', evidence: 'Gaggia US and Whole Latte Love', sources: [1, 4],
      table: 'Cup fit by height', rows: [
        ['3 inches', 'Within the Velasca’s adjustment range.', 'Lower the spouts to just above the rim.'],
        ['4.5 inches', 'Exactly at the published maximum.', 'Try the actual mug before relying on the fit.'],
      ],
    },
    build: {
      title: 'What you can clean from the front',
      copy: 'The grounds bin holds about ten pucks. I’d empty the tray and check the drawer together, especially in a kitchen where several people use the machine. The brew group also comes out for its weekly rinse. That job takes more access than sliding out the drawers, so I’d avoid boxing in the sides.',
      finding: 'Both everyday drawers face the user.', consequence: 'Keep the counter in front clear.', evidence: 'Manufacturer layout and manual', sources: [1, 15],
      table: 'Three different cleaning jobs', rows: [
        ['Milk residue', 'The frothing sleeve contacts milk.', 'Clean it after steaming.'],
        ['Coffee residue', 'Grounds collect around the removable brew unit.', 'Follow the weekly rinse and lubrication schedule.'],
        ['Scale', 'The machine prompts for descaling.', 'Set local water hardness during installation.'],
      ],
    },
    features: {
      title: 'Which Velasca lets you change pre-infusion?',
      copy: 'Whole Latte Love compared both machines and found that the standard model wets the ground coffee automatically before brewing. The Prestige adds off, on and extra settings. I’d pay for the upgrade if I wanted the milk carafe too. For black coffee I’d rather spend a week learning what the strength and volume buttons can do.',
      finding: 'Pre-infusion runs automatically on this version.', consequence: 'Buy the Prestige if you need to vary it.', evidence: 'Whole Latte Love side-by-side review', sources: [4],
      table: 'Two useful options beyond the beans in the hopper', rows: [
        ['Ground coffee', 'The bypass accepts one measured scoop.', 'Make a single decaf without disturbing the regular beans.'],
        ['Brew temperature', 'The menu has three levels.', 'Compare identical servings before settling on one.'],
      ],
    },
    value: {
      title: 'What the standard Velasca saves you',
      copy: 'Gaggia North America listed this machine and the Anima at the same price when I checked. The Prestige cost $100 more. If you already enjoy steaming, the basic Velasca gets you the same size cabinet, front drawers and grinder range as the Prestige without buying a carafe to store and wash.',
      finding: 'The Prestige premium buys automatic milk in the same footprint.', consequence: 'Keep the wand if you enjoy pouring.', evidence: 'Gaggia US, Dec 14, 2026', sources: [3, 12, 13],
      table: 'What to ask a seller', rows: [
        ['New US stock', 'The official listing omits the older RI8260-3 suffix.', 'Check voltage and regional warranty against the rating plate.'],
        ['Used machine', 'The wand sleeve and grind tool are easy to overlook.', 'Ask to see both, plus a full drawer and tank removal.'],
      ],
    },
  },
  comparison: ['Three ways to fit a Gaggia into a small kitchen', 'The Velasca saves overhead space when you refill water. The Anima saves 1.6 inches across the counter. Moving up to the Prestige keeps the same space for cups and adds a spot in the fridge for the milk container.'],
  choices: { velasca: 'Refill from the front and steam by hand.', anima: 'Save counter width and gain room for taller cups.', prestige: 'Keep the front drawers and automate the milk pour.' },
  owner: ['When one latte becomes the family order', 'Tony G., in a customer comment Gaggia features on its store, started making lattes for his wife and son too. That is the question I’d ask before buying the wand version. Will you still enjoy steaming when the single latte you had in mind becomes three?'],
  suggestions: [
    ['Same footprint', 'Velasca Prestige', 'Keep the drawers and let the carafe dispense into the cup.', 'gaggia-velasca-prestige-ri8263'],
    ['Taller cups', 'Anima', 'Make space above the tank in exchange for a higher outlet.', 'gaggia-anima'],
    ['Different tastes', 'Cadorna Barista Plus', 'Keep manual milk and give four people their own profiles.', 'gaggia-cadorna-barista-plus-ri9603-47'],
    ['More milk recipes', 'Cadorna Prestige', 'Save different milk drinks for several members of the family.', 'gaggia-cadorna-prestige'],
  ],
  questions: [
    ['Can the grinder take pre-ground coffee?', 'Use the separate chute. The manual warns that excess grounds can land in the waste drawer.'],
    ['Can I change the lungo without changing espresso?', 'Yes. Program the Espresso Lungo key separately.'],
    ['How much water does the tank hold in ounces?', 'Gaggia’s 1.6 liters works out to about 54 US fluid ounces. Allow some for rinsing.'],
    ['How do I spot the basic model in a listing?', 'Look for a black front and pivoting steam wand. The Prestige has a brushed steel face and a detachable carafe.'],
    ['What does the float in the tray do?', 'It rises as water collects. Empty the tray when the indicator comes up.'],
    ['Would you buy this for a pair of decaf drinkers?', 'If both of you drink decaf, use whole decaf beans in the hopper. The bypass handles only one serving at a time.'],
  ],
  method: 'I compared Gaggia’s US specifications and operating instructions with Whole Latte Love’s side-by-side demonstration. Gaggia published the customer anecdote. The listing leaves the exact RI8260-3 suffix unresolved, and none of this establishes a failure rate.',
  close: ['Buy it for the spot where you make coffee', 'A low cabinet, a small espresso cup and the occasional pitcher of milk make a good case for the Velasca. The part you will appreciate for years could simply be the drawer you can pull out without shifting the machine.', 'I’d check the mug before ordering. An extra pour into a tall cup every morning could cancel out all the convenience of that front tank.'],
};

const prestige: ReviewCopy = {
  title: 'Gaggia Velasca Prestige Review – Is One-Touch Cappuccino Worth $100 More?',
  description: 'The RI8263/47 saves milk and espresso portions separately. See the six-ounce cup test, how Quick Clean works and what you still wash by hand.',
  verdictLabel: 'Best for a regular cappuccino order',
  verdict: 'Yes, I’d pay the $100 difference in Gaggia’s US store if I made the same cappuccino every morning. The Velasca Prestige remembers when to stop pouring milk and when to stop brewing coffee. For one weekend latte, I’d keep the standard Velasca and rinse a steam wand instead.',
  assessment: 'The best feature is being able to save a smaller portion of milk without shortening the espresso. That can fix a cappuccino that tastes mostly of foam. Before buying, make sure your favorite cup fits beneath both outlets and you’re happy to take the carafe lid apart.',
  facts: [['Version', 'RI8263/47, North America'], ['Size', models.prestige.dimensions], ['Cup height', '2.75–4.5 in'], ['Carafe', 'Removable, 0.5 L'], ['Water and coffee', '1.6 L tank, 10.58 oz hopper'], ['Grinder', '10 ceramic burr settings'], ['Pre-infusion', 'Off, on or extra']],
  answers: [
    ['What does the extra $100 buy?', 'At the December 14 US direct prices, the upgrade adds automatic milk, selectable pre-infusion and a brushed steel front.'],
    ['Does it pour milk or coffee first?', 'The cappuccino program dispenses frothed milk first and brews espresso over it.'],
    ['How hot is the finished drink?', 'Whole Latte Love measured about 150°F in a room-temperature six-ounce cup. Your cup and recipe will affect that.'],
    ['Can I put the jug in the fridge?', 'Yes. The carafe detaches for refrigerated storage.'],
    ['Is Quick Clean enough?', 'It flushes the spout. Gaggia also requires daily washing after use and a more thorough weekly cleaning.'],
    ['Can I make an Americano?', 'Yes. Fit the hot-water outlet in place of the milk carafe and select hot water.'],
  ],
  bestFor: ['A regular cappuccino in a low, wide cup', 'Adjusting the milk portion independently of coffee', 'Two people who share a recipe'],
  avoidIf: ['You switch between milk and hot water all morning', 'You want to steam by hand or pour latte art', 'Each drinker needs a separate profile'],
  pros: ['One button repeats the saved cappuccino', 'Dedicated carafe rinse button', 'Front access to water and grounds'],
  cons: ['A 4.5-inch ceiling for cups', 'Milk dispenser needs regular disassembly', 'Hot water requires swapping attachments'],
  opening: ['The upgrade earns its keep on the second morning', 'Imagine the first cappuccino tastes good until the milk drowns out the coffee. On the Prestige you can teach the machine exactly where to stop each pour. Tomorrow the cappuccino button repeats the balance you chose. On the standard Velasca you have to judge that amount yourself each time you tip the pitcher.'],
  setup: ['Choose a cup that catches both pours', 'Start with a wide cappuccino cup. It needs to sit under both the milk outlet and the coffee spouts, with no more than 4.5 inches of height. A narrow glass can clear the spouts and still miss one of the streams. For a North American purchase check the RI8263/47 plate and local voltage, especially on a refurbished unit.'],
  ratings: {
    espresso: {
      title: 'Taste the espresso before changing the cappuccino',
      copy: 'Start with a plain espresso at the strength you expect to use in milk. If the coffee tastes good on its own, leave the ten-position grinder alone and adjust the amount of foam first. That preserves a recipe you can also drink after dinner. When the espresso itself needs changing, give each new grind setting two or three coffees to settle.',
      finding: 'Five aroma levels and ten grind positions give you several ways to adjust a shot.', consequence: 'Change one setting before tasting again.', evidence: 'Gaggia instructions, pp. 12–13', sources: [1, 15],
      table: 'Two different causes of a mild cappuccino', rows: [
        ['Thin espresso', 'The coffee already tastes weak before milk.', 'Try another aroma level with the same cup volume.'],
        ['Good shot, milky drink', 'The coffee disappears once the carafe pours.', 'Save a shorter milk portion.'],
      ],
    },
    milk: {
      title: 'What the thermometer showed in a six-ounce cup',
      copy: 'Whole Latte Love reported foam at 150–155°F and a finished cappuccino around 150°F in a room-temperature six-ounce cup. Those are useful numbers because the reviewer reported both temperatures and the vessel. A heavy cold mug, a different milk volume or a longer pause before the first sip could easily change your result.',
      finding: 'The finished drink reached about 150°F in one retailer test.', consequence: 'Compare with a similar cup before judging heat.', evidence: 'Whole Latte Love, 2020 comparison', sources: [4],
      table: 'Reading the temperature test', rows: [
        ['Milk alone', '150–155°F as measured by the reviewer.', 'This is the foam temperature before the coffee lands.'],
        ['Standard cappuccino', 'About 150°F at the end of the recipe.', 'The more useful reference for the first sip.'],
      ],
    },
    workflow: {
      title: 'How to save the milk and espresso separately',
      copy: 'Whole Latte Love describes holding Cappuccino until MEMO appears. Confirm once when the milk reaches the level you like. The espresso follows. Confirm again to save the coffee quantity. I’d use a clear cup the first time so you can see how much space you’ve left for the second pour.',
      finding: 'Two stops set the balance of a single drink.', consequence: 'Use the same cup for repeat orders.', evidence: 'Retailer programming demonstration', sources: [4, 5],
      table: 'What to expect from the buttons', rows: [
        ['Cappuccino', 'Milk and coffee run in sequence.', 'Keep the cup in place for both.'],
        ['Milk Froth', 'Dispenses milk separately.', 'Top an espresso you brewed first if you prefer that order.'],
        ['Special Drinks', 'Includes baby cappuccino and hot water.', 'Keep the water attachment handy for tea.'],
      ],
    },
    build: {
      title: 'What still goes to the sink after Quick Clean?',
      copy: 'The dedicated rinse button sends hot water through the milk spout into a spare cup. Gaggia’s manual then gives a separate daily job. Remove the lid, line up the dispenser with the dot and lift it out to wash away milk residue. The weekly routine goes further into the lid and tubing. Reading those pages before paying for automation is time well spent.',
      finding: 'The detachable half-liter carafe needs more than a hot-water flush.', consequence: 'Allow for regular lid cleaning.', evidence: 'Gaggia care instructions, pp. 18–21', sources: [15],
      table: 'The carafe cleaning calendar', rows: [
        ['Between drinks', 'Quick Clean rinses the dispensing path.', 'Put a receiving cup under the spout.'],
        ['After a day of use', 'Milk can remain in the removable dispenser.', 'Wash the dispenser with lukewarm water.'],
        ['Weekly and monthly', 'The manual separates a weekly strip-down from the milk cleaner cycle.', 'Budget for milk cleaner alongside descaler.'],
      ],
    },
    features: {
      title: 'The overlooked cost of switching to hot water',
      copy: 'An Americano drinker sharing the machine with a cappuccino fan has to remove the carafe and fit the separate hot-water outlet. I’d group the milk drinks together, rinse the spout and put the jug away before making tea or Americanos. The plain Velasca makes switching easier because the steam wand already dispenses water.',
      finding: 'The water outlet and carafe share a connection.', consequence: 'Changing drink types can mean changing hardware.', evidence: 'North American product and manual', sources: [1, 15],
      table: 'Other differences from the wand model', rows: [
        ['Pre-infusion', 'Off, on and extra vary how grounds are wetted.', 'Try this after deciding on the coffee strength.'],
        ['Finish', 'The Prestige has a brushed steel front.', 'The housing still uses plastic.'],
      ],
    },
    value: {
      title: 'When I’d keep the $100',
      copy: 'At Gaggia’s December 14 direct prices the extra cost works out to about 27 cents per daily cappuccino over a year, or $1.92 per drink if you make one every Sunday. That arithmetic covers the purchase difference alone. It leaves out milk cleaner, service and any discount you find. I’d compare both sellers’ totals before treating those figures as my own.',
      finding: 'Frequency changes the cost of automatic milk per serving.', consequence: 'Base the comparison on milk drinks alone.', evidence: 'US direct prices and arithmetic', sources: [3, 14],
      table: 'One year of paying for the carafe upgrade', rows: [
        ['Daily', '$100 divided by 365 drinks', 'About $0.27 per cappuccino.'],
        ['Weekly', '$100 divided by 52 drinks', 'About $1.92 per cappuccino.'],
      ],
    },
  },
  comparison: ['Where the Prestige premium goes', 'Both Velascas accept the same cup heights and hold the same amount of water. The standard model makes sense for anyone happy to control the pitcher. The Anima offers a better fit for black coffee in tall mugs.'],
  choices: { prestige: 'Repeat a milk-to-coffee ratio automatically.', velasca: 'Steam your own milk and skip the carafe routine.', anima: 'Choose the narrowest case for mostly black coffee.' },
  owner: ['A shared recipe can be a shared compromise', 'Christina B., in a customer review published by Gaggia, singled out the ability to adjust the ratio of coffee to milk. I’d ask a second drinker to try the same saved recipe. If one of you wants a small intense cup and the other expects a tall milky one, a model with personal profiles earns a closer look.'],
  suggestions: [
    ['Occasional milk', 'Velasca', 'Use a pitcher instead of taking apart a milk dispenser.', 'gaggia-velasca-ri8260-3'],
    ['Narrow counter', 'Anima Prestige', 'Keep a carafe in a slimmer machine with fewer grind positions.', 'gaggia-anima-prestige'],
    ['Individual orders', 'Cadorna Prestige', 'Save different preferences in four profiles.', 'gaggia-cadorna-prestige'],
    ['Manual option', 'Accademia', 'Use the carafe on weekdays and a steam wand when you want to pour.', 'gaggia-accademia-ri9781-01'],
  ],
  questions: [
    ['Is the RI8263/01 the US model?', 'Check the voltage label before buying. The US version reviewed here is RI8263/47. The /01 documentation covers a different regional package.'],
    ['Can I use a very small amount of milk?', 'The manual specifies filling between the MIN and MAX marks. Consider a pitcher machine if you regularly want just a spoonful.'],
    ['Is the carafe refrigerated while attached?', 'No. Remove it and use the refrigerator for storage.'],
    ['Can I use ground decaf for one coffee?', 'Yes. Follow the single-portion instructions for the bypass chute.'],
    ['What should come with a used machine?', 'Ask for photos of the complete lid, pickup tube, dispenser and separate hot-water outlet. Request a demonstration of both functions.'],
    ['Does the coffee side also need cleaning?', 'Yes. Gaggia gives the brew group a weekly rinse routine and recommends descaling when prompted.'],
  ],
  method: 'I used the North American manual for drink setup and maintenance, Whole Latte Love’s retailer test for temperatures and a Gaggia-published customer account for recipe use. One six-ounce test cannot predict the result with every cup and milk.',
  close: ['The deciding question is how often you repeat that order', 'If you already know exactly how much milk you want, the Prestige lets you teach it once and return to the same button. For a household making several similar cappuccinos each morning, I’d pay the premium.', 'For occasional foam, the wand version leaves fewer pieces at the sink. For two people who never agree on a drink, I’d spend the extra money on personal profiles.'],
};

const copy: Record<Key, ReviewCopy> = { anima, velasca, prestige };
const keys = Object.keys(models) as Key[];
const pairs = (items: Pair[]) => items.map(([question, answer]) => ({ question, answer }));

export function applyGaggiaAutomaticDecember(review: MachineReviewData): MachineReviewData {
  const key = keys.find(item => models[item].href === review.slug);
  if (!key) return review;
  const model = models[key];
  if (review.productId !== model.id) throw new Error(`Unexpected identity for ${review.slug}`);
  const article = copy[key];
  const prefix = review.slug.split('/')[2];
  const sourceId = (i: number) => `${prefix}-source-${i}`;
  const refs = (ids: number[]) => ids.map(i => `<a href="#${sourceId(i)}">[source]</a>`).join(' ');
  const sources = review.article.sources.map(item => item.id === sourceId(3)
    ? { ...item, note: `${model.priceClass} direct from Gaggia North America on December 14, 2026. Retail offers vary.` }
    : item);
  const add = (number: number, label: string, href: string, note: string) =>
    sources.push({ id: sourceId(number), label, href, note });
  if (key === 'anima') {
    add(12, 'Sasha Muller, Expert Reviews', 'https://www.expertreviews.co.uk/home-garden/small-appliances/coffee-machines/gaggia-anima-review-is-this-the-best-mid-range-bean-to-cup-coffee', 'UK Anima test with Square Mile coffees, June 21, 2019. Includes shot length, extraction, steaming and access observations.');
  } else {
    add(12, 'Gaggia North America, Anima', 'https://www.gaggia-na.com/products/gaggia-anima', 'Alternative mug height, counter width and US direct price checked December 14, 2026.');
  }
  const others = keys.filter(item => item !== key);
  for (const item of others.filter(item => item !== 'anima')) {
    const other = models[item];
    add(item === 'velasca' ? 14 : 13, other.name, `https://www.gaggia-na.com/products/${other.official}`, 'US comparison of milk hardware, dimensions and direct pricing on December 14, 2026.');
  }
  add(15, `${model.name} operating instructions`, `https://www.gaggia-na.com/pages/${model.manual}`, 'Select Full Manual for the North American operating sequence, adjustments and care.');
  const compare = [key, ...others].map(item => ({
    ...models[item], href: item === key ? undefined : models[item].href, quickDecision: article.choices[item],
  }));
  const block = ([title, body]: Pair, ids: number[]) => ({ title, html: `<p>${body} ${refs(ids)}</p>` });
  const edits: Record<string, { title: string; html: string }> = {
    orientation: block(article.opening, key === 'anima' ? [1, 12] : [1, 4]),
    setup: block(article.setup, [1, 15]),
    ownership: block(article.owner, [1]),
    comparisons: {
      title: article.comparison[0],
      html: `<p>${article.comparison[1]} ${refs([1, ...others.map(other => other === 'anima' ? 12 : other === 'velasca' ? 14 : 13)])}</p>`
        + comparisonTablesHtml(model.name, compare, 'Gaggia North America direct prices on December 14, 2026. Retail prices can differ.', { heating: 'Spout height', coffeeSetup: 'Grinder and tank' }),
    },
    recommendations: {
      title: `When to choose a different Gaggia`,
      html: recommendationCardsHtml(article.suggestions.map(([kicker, name, text, slug], index) => ({
        kicker, title: `Gaggia ${name}`, text, href: `/espresso-machine/${slug}/`, linkLabel: `Read the ${name} review`, featured: index === 0,
      }))),
    },
    faq: { title: `${model.name} questions`, html: faqHtml(pairs(article.questions)) },
  };
  const dimensions = review.evaluation.dimensions.map(dimension => {
    const detail = article.ratings[dimension.id];
    edits[dimension.id] = block([detail.title, detail.copy], detail.sources);
    return {
      ...dimension, reason: detail.finding, buyerMeaning: detail.consequence, evidenceStatus: detail.evidence,
      sourceIds: detail.sources.map(sourceId),
      deepDive: {
        title: detail.table, intro: [],
        table: {
          ...dimension.deepDive.table, caption: `${model.name} · ${dimension.label}`,
          rows: detail.rows.map(([signal, evidence, decision]) => ({ signal, evidence, decision })),
        },
      },
    };
  });
  return {
    ...review, updated: '2026-12-14', title: article.title, description: article.description,
    verdict: article.verdict, verdictLabel: article.verdictLabel, assessment: article.assessment,
    author: { ...review.author, note: article.assessment },
    price: { ...review.price, checked: 'December 14, 2026', typical: 'Gaggia North America direct listing before tax' },
    quickAnswers: pairs(article.answers), facts: article.facts.map(([label, value]) => ({ label, value })),
    pros: article.pros, cons: article.cons, bestFor: article.bestFor, avoidIf: article.avoidIf,
    alternatives: others.map(item => ({ name: models[item].name, reason: article.choices[item], href: models[item].href! })),
    evaluation: { ...review.evaluation, dimensions },
    article: {
      ...review.article, sources, sections: review.article.sections.map(section => ({ ...section, ...edits[section.id] })),
      methodology: `<p>Coffeedant did not bench-test the ${model.name}. ${article.method}</p>`,
      finalTitle: article.close[0], finalVerdict: article.close.slice(1),
    },
  };
}
