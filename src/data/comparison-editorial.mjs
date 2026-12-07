// These details come from the linked US model reviews. Keep generation and market boundaries with the fact.
export const modelDetails = {
  'breville-bambino-plus': {
    'Heating system': 'ThermoJet heater',
    'Milk preparation': 'Hands-free steam with adjustable temperature and texture, or manual steaming',
    'Grinder': 'Separate espresso grinder for whole beans',
    'Brewing and steaming': 'Pull the shot, then steam the milk',
  },
  'breville-barista-express': {
    'Puck preparation': 'Grind into the portafilter and tamp by hand',
    'Brewing and steaming': 'Pull the shot, then steam the milk',
  },
  'delonghi-magnifica-evo-with-lattecrema': {
    'Milk cleanup': 'Run the LatteCrema clean step after milk drinks and take the carafe apart for washing',
    'Reviewed version': 'US ECAM29084SB with automatic LatteCrema carafe',
  },
  'philips-3200-series-lattego': {
    'Milk cleanup': 'Separate and rinse the two LatteGo parts. There is no milk tube to flush.',
    'Reviewed version': 'US EP3241/54, listed as discontinued by Philips',
  },
  'rancilio-silvia-pro-x': {
    'Brewing and steaming': 'Pull espresso and steam milk at the same time using separate boilers',
    'Temperature control': 'PID control for the brew and steam boilers',
    'Counter depth': '16.5 in',
  },
  'rancilio-silvia-v6': {
    'Brewing and steaming': 'Pull the shot, switch the boiler to steam, then cool and refill it for the next shot',
    'Temperature control': 'Thermostat with no factory brew-temperature setting',
    'Counter depth': '11.4 in',
  },
  'kitchenaid-kf7': {'Milk preparation': 'Automatic frothing and heating for milk drinks'},
  'kitchenaid-kf8': {'Milk preparation': 'Automatic frothing with a dedicated plant-based milk mode'},
  'gaggia-classic-pro': {
    'Heating system': 'One boiler shared by brewing and steaming',
    'Reviewed version': '2019 Classic Pro RI9380',
    'Brewing and steaming': 'Pull the shot first, then switch the boiler to steam',
  },
  'gaggia-classic-pro-e24': {
    'Reviewed version': 'Classic Pro E24 with the 3.5 oz lead-free brass boiler',
    'Brewing and steaming': 'Pull the shot first, then switch the boiler to steam',
  },
  'ascaso-steel-duo-pid': {'Temperature control': 'PID-controlled brewing temperature'},
  'wacaco-picopresso': {
    'Heating system': 'Add hot water from a kettle or flask',
    'Coffee input': 'Ground coffee in a nonpressurized basket',
    'Grinder': 'A separate grinder capable of dialing in espresso',
    'Pressure source': 'Hand-operated pump',
  },
  'flair-pro-2': {
    'Coffee input': 'Ground coffee in a detachable brew head',
    'Buying condition': 'Discontinued complete machine. Confirm the listing includes the lever frame and brew head.',
  },
  'flair-classic': {
    'Grinder': 'The Flow-Control basket accepts suitable preground coffee. For the Bottomless 2-in-1 basket, use an adjustable espresso grinder.',
  },
  'nespresso-vertuo-next': {'Drink sizes': 'Espresso through carafe, depending on the Vertuo capsule'},
  'nespresso-essenza-mini': {'Drink sizes': 'Espresso and lungo with Original capsules'},
  'delonghi-dedica-deluxe-ec685': {'Milk preparation': 'Manually froth milk with the adjustable cappuccino wand'},
};

export const editorialComparisons = [
  {
    ids: ['breville-bambino-plus','breville-barista-express'],
    summary: 'Already own an espresso grinder you like? The Bambino Plus lets you keep it and can steam your milk hands-free. The Barista Express puts the grinder in the machine and leaves the milk pitcher in your hands.',
    choices: [
      'Choose it for automatic milk or to keep upgrading your grinder separately. Budget for a grinder if this is your first setup.',
      'Choose it for one coffee station. Grind into the portafilter, tamp by hand and learn to steam with the manual wand.',
    ],
    keys: ['Grinder','Milk preparation','Heating system'],
  },
  {
    ids: ['delonghi-magnifica-evo-with-lattecrema','philips-3200-series-lattego'],
    summary: 'Both grind beans and make milk drinks at a touch. The Magnifica Evo gives you a LatteCrema carafe and an over-ice recipe. The Philips has a particularly simple two-piece carafe, but the US 3200 reviewed here is discontinued.',
    choices: [
      'Choose the ECAM29084SB for seven direct recipes including over ice. Run the carafe clean cycle after milk drinks and wash its removable parts.',
      'Choose the EP3241/54 if a tube-free carafe you can take apart at the sink is the priority. Check the seller, condition and warranty on remaining units.',
    ],
    keys: ['Milk cleanup','Drink menu','Reviewed version'],
  },
  {
    ids: ['rancilio-silvia-pro-x','rancilio-silvia-v6'],
    summary: 'For two lattes in a row, the Silvia Pro X can steam while the espresso pours. The Silvia V6 uses one boiler for both jobs, so you switch to steam and bring the boiler back to brewing temperature before the next shot. The V6 saves about five inches of counter depth.',
    choices: [
      'Choose it when several milk drinks go out together or you want to set the brew temperature. Allow 16.5 inches of depth for the machine itself.',
      'Choose it for mostly straight espresso and the occasional cappuccino. The single-boiler routine takes more time between milk drinks.',
    ],
    keys: ['Brewing and steaming','Counter depth','Temperature control'],
  },
  {
    ids: ['breville-bambino-plus','delonghi-dedica-maestro-plus'],
    summary: 'Both machines can steam milk automatically. With the Bambino Plus you can also take over the wand by hand. The Dedica Maestro Plus is the EC950 with automatic steaming, so check the model number when comparing offers for the similar-looking manual Maestro.',
    keys: ['Milk preparation','Grinder','Portafilter'],
  },
  {
    ids: ['kitchenaid-kf7','kitchenaid-kf8'],
    summary: 'The KF8 gives a household that switches between dairy and oat or almond milk a dedicated plant-milk setting. If everyone uses dairy, the KF7 already handles automatic milk and saved preferences.',
    keys: ['Milk preparation','Reviewed version'],
  },
  {
    ids: ['gaggia-classic-pro','gaggia-classic-pro-e24'],
    summary: 'Choose the E24 for its identified brass-boiler revision. When shopping for the 2019 Classic Pro, ask for a photo of the rating plate before comparing prices. Both switch the same boiler between espresso and steam.',
    keys: ['Reviewed version','Heating system','Brewing and steaming'],
  },
  {
    ids: ['nespresso-essenza-mini','nespresso-vertuo-next'],
    summary: 'Choose by the cup you fill each morning. The Essenza Mini makes espresso and lungo with Original capsules. The Vertuo Next takes a different capsule family and can fill a larger mug or a carafe with the matching Vertuo capsule.',
    keys: ['Coffee input','Drink sizes'],
  },
  {
    ids: ['wacaco-minipresso-gr','wacaco-minipresso-ns'],
    summary: 'Pack the GR if you want to bring ground coffee and rinse a basket after the shot. Pack the NS if you prefer to drop in an Original-compatible capsule. Both need hot water from somewhere else.',
    keys: ['Coffee input','Heating system'],
  },
  {
    ids: ['flair-pro-2','wacaco-picopresso'],
    summary: 'The Flair gives you a lever and gauge for a shot at a table. The Picopresso fits a hand-pumped brewer around a nonpressurized basket. Both need ground coffee and hot water. Check that a PRO 2 offer includes the complete discontinued machine before buying.',
    keys: ['Pressure source','Heating system','Coffee input'],
  },
  {
    ids: ['ascaso-steel-duo-pid','rocket-espresso-appartamento-tca'],
    summary: 'Check the outlet before choosing the US Steel Duo PID. Its separate brew and steam thermoblocks are designed for a 20 A circuit. The Rocket uses a heat-exchange boiler and a group lever, with boiler-pressure presets for adjustment.',
    keys: ['Heating system','Temperature control','Electrical connection'],
  },
  {
    ids: ['jura-giga-10','outin-nano'],
    summary: 'These solve different problems. The GIGA 10 stays on the counter and keeps two beans ready for household drinks. The battery-powered OutIn heats water for a shot on the road. Start with where you will make coffee and how often you need to switch beans.',
    keys: ['Workflow','Coffee input','Heating system'],
  },
  {
    ids: ['delonghi-all-in-one-combination-com530m','delonghi-all-in-one-combination-com532m'],
    summary: 'Both put drip coffee and portafilter espresso on one counter. The US model number matters when checking an included carafe, buying a replacement or finding the right manual. Compare the exact package and the condition of each offer.',
    keys: ['Reviewed version','Milk preparation'],
  },
];
