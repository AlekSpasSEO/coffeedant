// Ordered shortlists use the exact model and workflow documented in each review.
// A fourth entry can supply an alternative family on a brand’s category-specific page.
export const brandPageSelections: Record<string, [string, string, string][]> = {
  '1zpresso': [
    ['1zpresso-k-ultra', 'Grind by hand', 'Use the numbered external dial to move between espresso and pour-over, then pack the grinder away.'],
  ],
  '9barista': [
    ['9barista-mk2', 'Espresso on the stove', 'A compatible hob supplies the heat for a single espresso. Allow time to cool and refill it between shots.'],
  ],
  'ascaso': [
    ['ascaso-steel-uno', 'Mostly straight espresso', 'Set the brew temperature and shot volume. When you want a latte, brew first and steam second.'],
    ['ascaso-steel-duo-pid', 'Two lattes together', 'Pull the next shot while you steam the first pitcher. Check the circuit required by the version you’re buying.'],
    ['ascaso-dream-pid', 'A small separate setup', 'Pair your own grinder with a compact machine that lets you adjust brew temperature.'],
  ],
  'baratza': [
    ['baratza-encore-esp', 'A first electric grinder', 'Use the fine steps for espresso, then turn the hopper to a coarser setting for filter coffee.'],
    ['baratza-encore-esp-pro', 'Finer espresso adjustments', 'A stepless collar lets you make small grind changes as an espresso ages.'],
    ['baratza-vario-w-plus', 'Repeat a filter dose', 'Set a target weight and let the grinder fill the grounds bin. Transfer the dose to your brewer.'],
  ],
  'bezzera': [
    ['bezzera-hobby', 'A compact first station', 'A single boiler keeps the footprint small. Brew the espresso before you heat it for steam.'],
    ['bezzera-unica-pid', 'Dial in straight shots', 'Set the brew temperature on the PID and work with an E61 group. Espresso and steaming take turns.'],
    ['bezzera-duo-mn', 'Steam as you brew', 'Separate boilers supply the group and the wand. Choose tank or plumbed operation to suit your counter.'],
  ],
  'bosch': [
    ['bosch-300-series-verocafe-tiu20307', 'One cup at a time', 'Direct controls keep a single morning order straightforward.'],
    ['bosch-500-series-verocafe-tpu40109', 'More milk drinks', 'A flexible milk hose and nine drink choices suit a kitchen where the order changes most mornings.'],
    ['bosch-800-series', 'A shared drink menu', 'Save different drink preferences on the machine and use the connected controls when they suit you.'],
  ],
  'breville': [
    ['breville-bambino', 'Keep your own grinder', 'The compact Bambino Plus leaves grinding and tamping to you. Automatic milk takes over when you make a latte.'],
    ['breville-barista-express-bes870xl', 'Grind and steam by hand', 'Set the built-in grinder, tamp the grounds and use the steam wand yourself, all at one station.'],
    ['breville-barista-touch-impress-bes881', 'Get help with each drink', 'The touchscreen guides the recipe, the lever assists the tamp, and the wand textures milk automatically.'],
    ['breville-luxe-brewer-thermal-bdc465', 'Brew a full carafe', 'Set a start time for your drip coffee and take the thermal carafe to the table.'],
  ],
  'cafe': [
    ['cafe-bellissimo-semi-automatic-espresso-machine', 'An all-in-one station', 'Set the built-in grinder, prepare the portafilter and steam the milk yourself.'],
  ],
  'cafelat': [
    ['cafelat-robot-barista', 'A quiet manual shot', 'Bring kettle water and freshly ground coffee. You control the pressure by pressing the arms.'],
  ],
  'casabrews': [
    ['casabrews-3700-essential', 'Start with preground coffee', 'Simple controls and a narrow footprint suit an occasional espresso on a small counter.'],
    ['casabrews-cm5418', 'Watch the shot pressure', 'The gauge gives you a visible reference as you change the grind for the next shot.'],
    ['casabrews-ultra', 'Change beans and temperature', 'Adjust brew temperature when you move from one coffee to another.'],
  ],
  'crem': [
    ['crem-one-hx-pid-wt-wc', 'Milk drinks on a narrow counter', 'The heat exchanger lets you brew and steam together, with a choice of reservoir or mains water.'],
  ],
  'dalla-corte': [
    ['dalla-corte-mina', 'Program the flow', 'Set how water reaches the puck during a shot. Plan a permanent water connection for this machine.'],
  ],
  'de-longhi': [
    ['delonghi-ecp3420', 'Start with preground coffee', 'Pressurized baskets make a first espresso practical before you buy a grinder. Steam your own milk.'],
    ['delonghi-magnifica-evo', 'A one-touch cappuccino', 'The grinder and LatteCrema carafe handle the shot and milk from one drink selection.'],
    ['delonghi-eletta-explore-ecam450', 'Hot and cold milk drinks', 'Separate hot and cold milk systems suit a household that orders iced drinks as often as hot ones.'],
  ],
  'diletta': [
    ['diletta-mio', 'Set the shot temperature', 'Choose a brew temperature for espresso and use the separate steam circuit for a guest’s milk drink.'],
    ['diletta-bello', 'A traditional milk routine', 'Work the brew lever and steam wand by hand on a familiar grind and dose.'],
  ],
  'ecm': [
    ['ecm-casa-v', 'Espresso on a narrow counter', 'The compact single boiler suits straight shots and an occasional pitcher of milk.'],
    ['ecm-classika-pid-flow-control', 'Fine-tune espresso', 'Use the PID to set brew temperature and compare changes at the E61 group.'],
    ['ecm-synchronika', 'Brew and steam together', 'Separate boilers let you work the wand while pulling the next espresso.'],
  ],
  'eureka': [
    ['eureka-mignon-specialita', 'Keep one espresso dialed in', 'Leave beans in the hopper and repeat a timed dose for your daily espresso.'],
    ['eureka-mignon-zero-65-all-purpose', 'Change beans between cups', 'Weigh each dose and use the bellows to clear grounds when switching between beans or brew methods.'],
  ],
  'fellow': [
    ['fellow-espresso-series-1', 'Learn to adjust a shot', 'Start with a guided recipe, then adjust pressure and temperature. Budget for a separate espresso grinder.'],
    ['fellow-opus-2', 'Grind a fresh dose', 'Weigh one portion of beans and use the stepless side dial to make small espresso adjustments.'],
  ],
  'flair': [
    ['flair-neo-flex', 'Learn the lever', 'Start with the pressurized basket, then switch to the open basket when your grinder and technique are ready.'],
    ['flair-classic', 'Pack a manual setup', 'Heat the brew chamber, fill the basket and apply the pressure yourself.'],
    ['flair-58', 'Pull several manual shots', 'The heated brew head simplifies the preheat routine while you keep control of the lever.'],
  ],
  'gaggia': [
    ['gaggia-brera-ri9305', 'Grind and brew automatically', 'Select the coffee at the front panel and use the manual wand when you want a milk drink.'],
    ['gaggia-classic-evo', 'Learn with a portafilter', 'The Classic E24’s 58 mm group and brass boiler suit someone who wants to grind, tamp and steam by hand.'],
    ['gaggia-classic-gt', 'Make lattes back to back', 'Separate boilers give you brew-temperature control and steam for the next drink.'],
  ],
  'illy': [
    ['illy-francis-francis-x7-1', 'Use illy capsules', 'Load an Iperespresso capsule into the holder and brew without grinding or tamping.'],
  ],
  'jura': [
    ['jura-e4', 'Mostly black coffee', 'Buy whole beans for espresso and coffee without adding a milk system to the cleaning routine.'],
    ['jura-e6', 'Daily cappuccinos', 'A guided front menu handles hot coffee and milk drinks for a familiar breakfast order.'],
    ['jura-z10', 'Add cold extraction', 'Cold extraction and saved profiles broaden the options when people in the house order different drinks.'],
  ],
  'keurig': [
    ['k-duo-plus', 'A pod or a full pot', 'Use a K-Cup for one person or ground coffee and the thermal carafe when everyone wants a cup.'],
  ],
  'kitchenaid': [
    ['kitchenaid-kf6', 'Simple automatic milk', 'Whole-bean espresso and automatic milk share a menu a guest can use.'],
    ['kitchenaid-kf7', 'Save everyone’s recipe', 'Store drink preferences so the next person can switch recipes without changing each setting.'],
    ['kitchenaid-kf8', 'Dairy and plant milk', 'The milk settings suit a kitchen that regularly alternates between dairy and plant-based drinks.'],
  ],
  'krups': [
    ['krups-arabica-manual-ea811040-ea811840', 'Simple black coffee', 'Set cup volume with a dial and let the machine grind and brew. Use the wand for occasional milk.'],
    ['krups-evidence-eco-design-ea897b40', 'Two cappuccinos together', 'The milk tube and paired cappuccino program serve two people from one drink selection.'],
    ['krups-intuition-preference-ea875u40', 'Save two drink profiles', 'Colour-coded profiles keep two people’s recipes separate. The automatic milk system also serves pairs.'],
  ],
  'la-marzocco': [
    ['la-marzocco-linea-micra', 'A compact dual boiler', 'Pull espresso and steam milk on separate boilers while keeping the station small enough for a home counter.'],
    ['la-marzocco-linea-mini', 'Serve a queue of lattes', 'A larger working area and three-litre steam boiler give you room for repeated pitchers.'],
  ],
  'la-pavoni': [
    ['la-pavoni-europiccola', 'Learn a piston lever', 'Supply the pressure yourself and manage heat between shots on the compact boiler.'],
    ['la-pavoni-new-domus-bar', 'Grind at the machine', 'The integrated grinder and 58 mm group keep grinding and manual brewing in one station.'],
    ['la-pavoni-cellini-classic', 'Steam while brewing', 'A heat exchanger serves a traditional group and a steam wand for espresso and milk at the same time.'],
  ],
  'lelit': [
    ['lelit-anna', 'A compact first setup', 'Set brew temperature on the PID and leave room for a separate grinder.'],
    ['lelit-elizabeth', 'Two morning milk drinks', 'Separate boilers let you brew and steam together. Plan the warm-up before the first cup.'],
    ['lelit-bianca-pl162t', 'Shape the shot by hand', 'Use the paddle to vary water flow during extraction and the separate steam boiler for milk.'],
  ],
  'londinium': [
    ['londinium-r24', 'A spring-lever ritual', 'Set preinfusion pressure, raise the lever and let the spring deliver the pull. Plan space for the full-size group.'],
  ],
  'mazzer': [
    ['mazzer-philos', 'Single-dose espresso', 'Choose the burr set for the coffee you drink. Front access makes it easier to clean between coffees.'],
  ],
  'melitta': [
    ['melitta-passione', 'Milk drinks in a small kitchen', 'A narrow body and direct milk recipes suit a smaller household. Check the tank capacity against your daily cups.'],
    ['melitta-barista-ts-smart', 'Switch beans and profiles', 'Two bean chambers and saved recipes help a household that alternates coffees or shares the machine.'],
  ],
  'melitta-professional': [
    ['melitta-cafina-xt6-bes870', 'Fit a narrow service counter', 'Match the configuration to the site’s expected drink volume and available counter width.'],
    ['melitta-cafina-xt7', 'Serve paired milk drinks', 'Choose the milk configuration with the installer around the drinks your customers order.'],
    ['melitta-cafina-ct8', 'Plan high-volume service', 'Specify grinders, milk, water and waste connections with the dealer before sizing the station.'],
  ],
  'meraki': [
    ['meraki-espresso-machine', 'Weigh shots at one station', 'Built-in weighing and grinding let you track a dose and shot while keeping the manual steam wand close.'],
  ],
  'miele': [
    ['miele-cm-5310-silence', 'Matching breakfast drinks', 'The two-cup function suits a pair ordering the same drink at breakfast.'],
    ['miele-cm6360-milkperfection', 'Share one coffee bean', 'Save different milk-drink preferences in profiles while everyone uses the same bean hopper.'],
    ['miele-cm7750-coffeeselect', 'Choose among three beans', 'CoffeeSelect switches between three bean containers, useful when regular and decaf are both daily orders.'],
  ],
  'mr-coffee': [
    ['mr-coffee-cafe-barista', 'Try an automatic cappuccino', 'Load the basket with ground coffee and leave the milk dispensing to the machine.'],
    ['mr-coffee-one-touch-coffeehouse', 'Prepare a pair of drinks', 'Fill the milk reservoir for a breakfast round and prepare each espresso basket by hand.'],
  ],
  'nespresso': [
    ['nespresso-essenza-mini', 'A small espresso or lungo', 'Use Original capsules for the two cup sizes. Its small footprint suits a tight counter.'],
    ['nespresso-vertuo-plus', 'Espresso and longer cups', 'Choose a Vertuo capsule for the cup size you want and brew with one button.'],
    ['nespresso-gran-lattissima', 'Capsules with automatic milk', 'Keep Original capsules for the shot and use the milk carafe for a one-touch drink.'],
  ],
  'ninja': [
    ['ninja-luxe-cafe-mini-es301', 'Steam milk yourself', 'Choose espresso or drip, follow the grind guidance and texture milk using the manual wand.'],
    ['ninja-luxe-cafe-premier-es601', 'Serve a mixed drinks order', 'Use the built-in grinder for espresso or brewed coffee and the assisted milk system for lattes.'],
    ['ninja-autobarista-pro-ae1051', 'Switch between two beans', 'Use the automatic station when two different beans and a varied drink menu earn their counter space.'],
  ],
  'nivona': [
    ['nivona-caferomatica-6xx', 'Black coffee most mornings', 'Choose the smaller automatic routine when you’re happy to take an extra step for milk.'],
    ['nivona-caferomatica-8xx', 'Two milk drinks together', 'The paired milk system suits people who want their cappuccinos at the same time.'],
  ],
  'nuova-simonelli': [
    ['nuova-simonelli-oscar-ii', 'Steam several pitchers', 'Timed shots and a strong steam wand suit a household that regularly makes milk drinks.'],
    ['nuova-simonelli-musica', 'Repeat a measured shot', 'Use volumetric buttons to repeat the shot while you work the wand for the next cup.'],
    ['nuova-simonelli-appia-life', 'Equip a café counter', 'Choose the group count and service setup around your busiest run of drinks.'],
  ],
  'outin': [
    ['outin-nano', 'Espresso away from a kettle', 'The battery-powered heater lets you start with cold water when hot water is hard to find.'],
  ],
  'philips': [
    ['philips-2200-lattego', 'A daily cappuccino', 'The small LatteGo milk assembly comes apart for rinsing after breakfast.'],
    ['philips-4400-lattego', 'Mix hot and iced drinks', 'A broader menu gives several people a choice of hot and iced recipes from the same machine.'],
    ['philips-baristina', 'Keep milk separate', 'The machine grinds into its portafilter and prepares the espresso. Use a separate frother for milk.'],
  ],
  'profitec': [
    ['profitec-go-2-0', 'Focus on straight espresso', 'Save two shot routines on the compact single boiler. Switch to steam when a milk drink is on the order.'],
    ['profitec-pro-400', 'Steam for a second drink', 'A narrow E61 heat exchanger keeps steam available while you work through milk drinks.'],
    ['profitec-drive', 'Adjust flow as you brew', 'Use the flow-control valve to shape shots and a separate steam boiler to texture milk.'],
  ],
  'quick-mill': [
    ['quick-mill-pippa-4100', 'Practice on a single boiler', 'Pull the shot and then heat for steam. A compact body leaves counter space for a separate grinder.'],
    ['quick-mill-silvano-evo', 'Steam as you pull a shot', 'A separate steam circuit lets you texture a small pitcher while the PID-controlled boiler brews.'],
    ['quick-mill-vetrano-2b-evo', 'Build a plumbed-in station', 'The dual boilers and rotary pump suit a permanent counter where you will use the steam capacity.'],
  ],
  'rancilio': [
    ['rancilio-silvia', 'Mostly straight espresso', 'Use the Silvia V6 with a separate grinder. Switch the single boiler to steam for an occasional latte.'],
    ['rancilio-silvia-pro-x', 'Back-to-back milk drinks', 'Pull shots and steam at the same time on separate boilers. You control the grind, shot stop and milk texture.'],
    ['rancilio-silvia-v5', 'Buy a used Silvia', 'Check the generation, condition and service history before choosing a used V5.'],
  ],
  'rocket-espresso': [
    ['rocket-appartamento-tca', 'A daily milk ritual', 'The heat exchanger supplies the group and wand as you prepare espresso and texture milk.'],
    ['rocket-giotto-cronometro-r', 'Shop a used rotary-pump model', 'Check the revision, service history and condition before buying this retired heat exchanger.'],
    ['rocket-r-nine-one', 'Repeat a pressure profile', 'Adjust the shot pressure and save the profile so you can repeat it with tomorrow’s coffee.'],
  ],
  'rok': [
    ['rok-espressogc', 'Pull espresso by hand', 'Bring a kettle, grinder and grounds. The two lever arms let you feel the resistance during the shot.'],
    ['rok-espresso-gc', 'Add a manual milk option', 'The Black PLUS package includes a manual frother and two baskets for different grinding routines.'],
  ],
  'saeco': [
    ['saeco-xelsis', 'Evaluate a used automatic', 'Saved profiles and milk recipes suit a shared kitchen. Confirm the legacy machine’s condition and support first.'],
  ],
  'siemens': [
    ['siemens-eq700-integral', 'Share a milk-drink menu', 'Use the touchscreen and integrated milk container to prepare family orders from the same beans.'],
    ['siemens-eq9-plus-s700', 'Shop for a two-bean machine', 'Two bean containers give regular and decaf their own place. Verify the condition of a used s700.'],
  ],
  'slayer': [
    ['slayer-single-group', 'Experiment with low flow', 'Work the brew actuator during extraction. Plan the water supply, power and service for a permanent installation.'],
  ],
  'solis': [
    ['solis-barista-perfetta-plus', 'Work on milk texture', 'Set brew temperature and practice manual steaming on a compact machine alongside your grinder.'],
  ],
  'terra-kaffe': [
    ['terra-kaffe-tk-02', 'Espresso and drip at breakfast', 'Choose between two brewing approaches when the people sharing your counter want different kinds of coffee.'],
  ],
  'timemore': [
    ['timemore-sculptor', 'Change a single dose', 'Set the stepless dial for your espresso, grind the weighed dose and use the knocker to clear the chute.'],
  ],
  'turin': [
    ['turin-legato-v2', 'Adjust a shot as you learn', 'The PID, preinfusion and external pressure adjustment give you variables to try once the machine is warm.'],
  ],
  'vbm': [
    ['vbm-domobar-single-boiler-digital', 'Dial in straight espresso', 'Adjust the brew temperature on the single boiler. Pull the shot before switching to steam.'],
    ['vbm-domobar-super-hx', 'Make a round of milk drinks', 'The heat exchanger keeps steam available and the rotary pump suits a more permanent station.'],
  ],
  'wacaco': [
    ['wacaco-minipresso-gr', 'Travel with ground coffee', 'Pack preground coffee and add hot water at your destination. The pump works by hand.'],
    ['wacaco-minipresso-ns', 'Pack travel capsules', 'Use Original-compatible capsules when it’s easier to carry and dispose of a capsule than wet grounds.'],
    ['wacaco-picopresso', 'Dial in a travel shot', 'The open basket rewards a capable grinder and careful puck preparation away from home.'],
  ],
};
