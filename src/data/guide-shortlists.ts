export interface GuidePick {
  path: string;
  name: string;
  fit: string;
  drawback: string;
}

interface GuideShortlist {
  label: string;
  heading: string;
  decision: string;
  picks: GuidePick[];
}

const pick = (slug: string, name: string, fit: string, drawback: string): GuidePick => ({
  path: `/espresso-machine/${slug}/`, name, fit, drawback,
});

export const guideShortlists: Record<string, GuideShortlist> = {
  '/espresso-machine/cheap-budget-under-500/': {
    label: 'Machines under $500', heading: 'What does $500 buy for your counter?',
    decision: 'Compare the machine price with the cost of brewing your first espresso from whole beans. The two lever machines also need a way to boil water.',
    picks: [
      pick('breville-bambino', 'Breville Bambino Plus', 'For daily lattes. Pull your shot, then let the wand texture the milk in the included jug.', 'A new grinder takes the whole-bean setup over $500.'),
      pick('delonghi-ecp3420', 'De’Longhi ECP3420', 'For a first electric setup. Its pressurized basket also accepts suitable preground coffee, so a grinder can wait.', 'You stop each shot yourself and switch the heater to steam for milk.'),
      pick('flair-classic', 'Flair Classic', 'For one straight espresso. The gauge shows how hard you are pressing while you pull.', 'You supply the hot water and rinse the removable head between shots.'),
      pick('rok-espresso-gc', 'ROK EspressoGC Black PLUS', 'For hands-on espresso with two lever arms. The included Smartshot basket gives you a preground option.', 'There is no built-in heater. The included hand frother needs milk heated separately.'),
    ],
  },
  '/espresso-machine/small/': {
    label: 'Small espresso machines', heading: 'Which machine fits your counter?',
    decision: 'Measure from your wall to the counter edge, then from the counter to the lowest cabinet. Allow space for the portafilter, water tank and grinder.',
    picks: [
      pick('breville-bambino', 'Breville Bambino Plus', 'For automatic milk on a narrow counter.', 'The removable tank sits behind the machine.'),
      pick('profitec-go', 'Profitec GO, original', 'For a narrow espresso station with adjustable brew temperature.', 'Locking in the portafilter increases the depth.'),
      pick('lelit-anna', 'Lelit Anna PID', 'For a compact single boiler with a temperature display.', 'Allow space at the side to reach the steam control and see the water level.'),
      pick('ascaso-steel-uno', 'Ascaso Steel Uno PID', 'For a low cabinet with space beside the machine to refill.', 'The projecting handle and side reservoir need room in two directions.'),
    ],
  },
  '/espresso-machine/beginners/': {
    label: 'Beginner espresso machines', heading: 'Which part of your first espresso do you want to learn?',
    decision: 'Choose by the job you want to do every morning, from preparing the grounds yourself to pressing one drink button.',
    picks: [
      pick('breville-bambino', 'Breville Bambino Plus', 'Learn to dose and tamp while the wand handles milk texture.', 'Budget for a grinder if you use fresh whole beans.'),
      pick('gaggia-classic-evo', 'Gaggia Classic Pro E24', 'Learn shot timing and steam technique on a traditional 58 mm machine.', 'You manage the boiler transition between espresso and milk.'),
      pick('breville-barista-express-bes870xl', 'Breville Barista Express', 'Grind, tamp and steam by hand on one appliance.', 'The grinder is part of the machine and bean changes take work.'),
      pick('delonghi-magnifica-evo', 'De’Longhi Magnifica Evo LatteCrema', 'Let the machine grind, brew and dispense milk for a shared household.', 'The milk carafe and removable brew unit need regular cleaning.'),
    ],
  },
  '/espresso-machine/prosumer-under-1000/': {
    label: 'Prosumer machines under $1,000', heading: 'Which espresso control will you actually use?',
    decision: 'These picks spend the machine budget on different parts of the shot. Set aside money for a grinder before choosing the brewer.',
    picks: [
      pick('gaggia-classic-evo', 'Gaggia Classic Pro E24', 'Use a 58 mm basket and manual switches on a brass single boiler.', 'The stock machine has no PID temperature display.'),
      pick('lelit-anna', 'Lelit Anna PID', 'Set brew temperature from the factory PID display.', 'Choose accessories for the less common 57 mm group.'),
      pick('rancilio-silvia', 'Rancilio Silvia V6', 'Learn manual steaming on a traditional 58 mm single boiler.', 'You manage brew temperature and the return from steam mode.'),
      pick('flair-58', 'Flair 58 Plus 2', 'Shape pressure directly with a lever and a gauge.', 'The heated group still needs a kettle. Milk needs its own equipment.'),
    ],
  },
  '/espresso-machine/built-in-grinder/': {
    label: 'Machines with a built-in grinder', heading: 'After grinding, who doses, tamps and steams?',
    decision: 'An integrated grinder can feed a portafilter you handle or a brew unit hidden behind a door. These are the steps you keep with each machine.',
    picks: [
      pick('breville-barista-pro-bes878', 'Breville Barista Pro', 'Grind into the portafilter, tamp by hand and steam your own milk.', 'You still adjust each new coffee when the shot runs fast or slow.'),
      pick('breville-barista-express-impress-bes876', 'Breville Barista Express Impress', 'Let the dosing feedback and tamp lever simplify puck preparation.', 'You still move the portafilter and steam the milk.'),
      pick('delonghi-magnifica-evo', 'De’Longhi Magnifica Evo LatteCrema', 'Choose a drink and let the internal grinder, brew unit and carafe make it.', 'Regular carafe and brew-unit care are part of the routine.'),
      pick('jura-e8', 'JURA E8 Midnight Silver NAD', 'Make one-touch drinks without handling a portafilter.', 'The brew unit stays inside. Plan for cleaning cycles and service.'),
    ],
  },
  '/espresso-machine/without-grinder/': {
    label: 'Machines without a grinder', heading: 'What should your separate grinder feed?',
    decision: 'Keep the grinder you like and choose the machine for the drinks you repeat. The biggest difference here is what happens between brewing and steaming.',
    picks: [
      pick('breville-bambino', 'Breville Bambino Plus', 'Pair a separate grinder with quick heating and automatic milk.', 'You pull espresso and texture milk in sequence.'),
      pick('gaggia-classic-evo', 'Gaggia Classic Pro E24', 'Build a 58 mm station for hands-on dosing, brewing and steaming.', 'The stock boiler has no user-set brew temperature.'),
      pick('profitec-go', 'Profitec GO, original', 'Dial in the grinder and change brew temperature with the PID.', 'Milk drinks still require a switch to steam mode.'),
      pick('lelit-elizabeth', 'Lelit Elizabeth', 'Pair an existing grinder with separate brew and steam boilers for latte rounds.', 'Grinding, tamping and texturing milk remain manual.'),
    ],
  },
  '/espresso-machine/single-boiler/': {
    label: 'Single-boiler machines', heading: 'How do you get from an espresso to a latte?',
    decision: 'All four share one boiler between coffee and steam. For two lattes, plan to pull both shots before heating the boiler for milk.',
    picks: [
      pick('profitec-go', 'Profitec GO, original', 'Set brew temperature with the PID and follow the boiler’s steam transition.', 'Tea and Americanos need another hot-water source on this generation.'),
      pick('gaggia-classic-evo', 'Gaggia Classic Pro E24', 'Brew, switch to steam and texture milk with a manual wand.', 'There is no factory PID to show the brew set point.'),
      pick('rancilio-silvia', 'Rancilio Silvia V6', 'Use the manual steam control after pulling your shots.', 'Refill and cool the boiler before the next espresso.'),
      pick('ecm-classika-pid-flow-control', 'ECM Classika PID with flow control', 'Adjust brew temperature and shape the flow during a straight espresso.', 'The E61 group needs time to warm and milk still waits for steam mode.'),
    ],
  },
  '/espresso-machine/superautomatic/': {
    label: 'Superautomatic machines', heading: 'What will you clean after a latte?',
    decision: 'Compare the milk parts at the sink and the brew unit inside the machine. They account for much of the work that follows a one-touch drink.',
    picks: [
      pick('delonghi-magnifica-evo', 'De’Longhi Magnifica Evo LatteCrema', 'Use the carafe clean function after milk and remove the brew unit for rinsing.', 'The automatic rinse leaves carafe parts to take apart and wash.'),
      pick('philips-5400-lattego', 'Philips 5400 LatteGo', 'Separate and rinse the two-piece milk system. There is no milk tube to brush.', 'The removable brew group also needs rinsing and scheduled lubrication.'),
      pick('jura-e8', 'JURA E8 Midnight Silver NAD', 'Use the milk-system cleaning cycle and the prompted brew-unit programs.', 'The brew unit stays inside for cleaning and service.'),
      pick('gaggia-accademia-ri9781-01', 'Gaggia Accademia RI9781/01', 'Use the carafe for automatic milk or texture a pitcher with the steam wand.', 'Clean the milk path you use and rinse the removable brew group.'),
    ],
  },
  '/espresso-machine/best-bean-switching-superautomatic-espresso-machines/': {
    label: 'Bean-switching superautomatics', heading: 'Which hopper swap fits your household?',
    decision: 'Both machines have interchangeable hoppers. Choose by what you make after the swap and how you handle grounds left in the grinder.',
    picks: [
      pick('delonghi-rivelia-exam44055b', 'De’Longhi Rivelia EXAM44055B', 'Swap hoppers and follow the Bean Switch prompts for the beans still inside.', 'Switching to decaf can leave traces of the previous coffee.'),
      pick('ninja-autobarista-pro-ae1051', 'Ninja AutoBarista Pro AE1051', 'Switch hoppers for a household that also makes drip and rapid cold coffee.', 'You need counter space for the appliance and the spare hopper.'),
    ],
  },
  '/espresso-machine/best-espresso-machines-for-back-to-back-milk-drinks/': {
    label: 'Machines for back-to-back milk drinks', heading: 'Who is making the second latte?',
    decision: 'Both machines can pull a shot and steam milk at the same time. The difference comes when someone has to grind, tamp and texture the next drink.',
    picks: [
      pick('lelit-elizabeth', 'Lelit Elizabeth PL92T', 'Steam the pitcher while the shot runs. Use your own grinder and tamp for the next cup.', 'The operator needs to handle both milk technique and puck preparation.'),
      pick('breville-oracle-dual-boiler-bes995', 'Breville Oracle Dual Boiler BES995', 'Let the integrated grinder and tamping system prepare the next dose. Auto milk helps when two people share the machine.', 'The larger integrated station takes up space and ties the grinder to the machine.'),
    ],
  },
  '/espresso-machine/best-espresso-machines-for-espresso-drip-cold-coffee/': {
    label: 'Espresso, drip and cold coffee machines', heading: 'What do you want beyond the three coffee modes?',
    decision: 'Both make portafilter espresso, drip and rapid cold coffee. Plain hot water and the way you tamp separate the two.',
    picks: [
      pick('ninja-luxe-cafe-premier-es601', 'Ninja Luxe Café Premier ES601', 'Choose the Premier for all three coffee modes and a separate assisted tamper.', 'It lacks an independent plain-hot-water outlet.'),
      pick('ninja-luxe-cafe-pro-es701', 'Ninja Luxe Café Pro ES701', 'Use the built-in lever tamper and dispense plain hot water for tea or an Americano.', 'You still move the portafilter and clean the frothing parts.'),
    ],
  },
  '/espresso-machine/best-espresso-machines-for-americanos/': {
    label: 'Machines for Americanos', heading: 'How does the hot water reach your cup?',
    decision: 'Choose between a programmed Americano, a guided portafilter workflow and a more adjustable assisted espresso station.',
    picks: [
      pick('delonghi-rivelia-exam44055b', 'De’Longhi Rivelia EXAM44055B', 'Select Americano and let the internal brewer prepare the drink.', 'The automatic brew unit gives you less control over puck preparation.'),
      pick('ninja-luxe-cafe-pro-es701', 'Ninja Luxe Café Pro ES701', 'Pull a guided portafilter shot and add water from its independent hot-water system.', 'You handle the portafilter between grinding, tamping and extraction.'),
      pick('breville-oracle-dual-boiler-bes995', 'Breville Oracle Dual Boiler BES995', 'Use the dedicated hot-water outlet with an assisted shot and adjustable brew settings.', 'A large dual-boiler station is a substantial commitment for a black coffee.'),
    ],
  },
  '/espresso-machine/best-manual-espresso-makers-no-plug/': {
    label: 'No-plug espresso makers', heading: 'Will the heat come from a kettle or a stove?',
    decision: 'Match the brewer to the heat source you can use every day. How it cools and resets matters if someone else wants the next shot.',
    picks: [
      pick('flair-classic', 'Flair Classic', 'Pour kettle water into the brew head and use the gauge to shape pressure with the lever.', 'Refilling and cleaning the head adds steps for a second shot.'),
      pick('9barista-mk2', '9Barista Mk.2 Standard', 'Use a compatible stove and the matching heat plate to drive the brew cycle.', 'Hot metal must cool before you can open the brewer for the next shot.'),
    ],
  },
};
