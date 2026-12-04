const whisk = {text:'Starbucks Coffee at Home’s whisk method for frothing milk',href:'https://athome.starbucks.com/how-to-guide/how-froth-milk-whisk'};
const coffeePress = {text:'Starbucks Coffee at Home on making milk foam with a coffee press',href:'https://athome.starbucks.com/how-to-guide/how-froth-milk-coffee-press'};
const steam = {text:'Breville Bambino owner’s manual, manual milk texturing and wand care',href:'https://assets.breville.com/BES450/BES450_USCM_IB_I21_FA_WEB.pdf'};

export default {
  slug:'how-to-froth-milk-at-home',photo:'milk-frother',
  title:'How to froth milk at home with a whisk or French press',
  seoTitle:'How to Froth Milk at Home With a Whisk, French Press or Steam Wand',
  intro:'Warm 150 ml of milk for one drink, introduce air near the surface, then work below the surface to break the larger bubbles. Swirl the milk until it pours as a single glossy stream. A whisk or clean French press will do the job.',
  description:'Froth enough milk for one coffee with a whisk, French press or steam wand. Use temperature and texture cues to fix dry foam, large bubbles or milk that will not pour.',
  sections:[
    {id:'choose',title:'Pick the tool for the texture you want',paragraphs:['Start with cold milk and a clean vessel. Whole dairy milk is an easy first reference. If you use a plant-based drink, choose one labeled for steaming or frothing and check its heating directions. Results vary by formulation.','For a whisk or press, heat the milk separately in an open saucepan over gentle heat, stirring occasionally. About 140–150°F (60–65°C) is a practical starting range for dairy milk. Remove it from the heat before it boils. For a steam wand, start with cold milk in the pitcher because the steam supplies the heat.'],table:{headers:['Tool','Starting quantity for one drink','Texture cue'],rows:[['Small balloon whisk','150 ml in a deep vessel','Fine foam still flows when the vessel tilts.'],['Clean French press','150 ml in a heat-safe press big enough to leave at least half empty','The mesh can pass through the milk and the foam has room to expand.'],['Steam wand','Enough cold milk to reach the pitcher’s working level for your machine','A rolling motion folds the air into the body of the milk.']]}},
    {id:'whisk',title:'Whisk for one mug',steps:[
      'Pour the warmed milk into a deep, stable bowl or jug. Allow ample room above the surface. A small balloon whisk that can move freely works better here than a large whisk wedged into a mug.',
      'Tilt the vessel slightly if that helps gather the milk. Whisk briskly back and forth at the surface until a thin foam layer forms. Keep your movements short to limit splashing.',
      'Lower the whisk a little and keep it moving through the milk. Stop when the larger bubbles shrink and the foam still runs out with the liquid. Swirl and pour into the coffee straight away.'
    ],links:[whisk]},
    {id:'press',title:'Use short strokes in a French press',steps:[
      'Wash and rinse the mesh so it carries no coffee oils or grounds. Pour warm milk into a heat-safe press, keeping the vessel at most half full. Check that the mesh actually reaches below the milk line.',
      'Set the press on a stable surface, fit the lid and hold it in position. Pump the plunger in short, controlled strokes, passing through the surface briefly to add air. Keep the lid in place and the spout pointed away from you.',
      'Once the volume increases, keep the mesh below the surface for several strokes. Remove the lid carefully, swirl the milk, and transfer it to a spouted pitcher if the press pours awkwardly. Rinse the mesh before the milk dries on it.'
    ],links:[coffeePress]},
    {id:'adjust',title:'Correct the texture while the coffee is still hot',table:{headers:['What you see','Adjustment'],rows:[['A cap of large, stiff bubbles','Shorten the time at the surface. Work the whisk or mesh below it sooner, then swirl before pouring.'],['Little foam and almost no change in volume','Let the whisk or mesh just cross the surface for the first strokes. A tool buried at the bottom moves milk without adding much air.'],['Warm liquid pours first and foam sticks to the side','Swirl immediately before pouring and use a little less aeration next time. Waiting lets the layers separate.'],['Milk tastes cooked','Start again with fresh cold milk and use a thermometer. Stop heating earlier.']]}},
    {id:'steam',title:'If you have a steam wand',paragraphs:['Use your machine’s purge and steam directions. Start with the tip just under the surface near one side of the pitcher. Once a little air has entered, keep the tip slightly deeper to establish a rolling motion. Stop steam before taking the tip out. Wipe the wand with a clean damp cloth and purge as the maker directs.','For latte art, aim for an even texture that still flows. A whisk can make pleasant foam for a morning cup, though a properly steamed pitcher generally makes fine pouring patterns easier.'],links:[steam]}
  ],
  questions:[
    ['Can I froth cold milk?', 'Yes. For iced coffee, use cold milk straight from the refrigerator and aerate it without the heating step. Pour promptly because the foam can separate as it stands.'],
    ['Can I shake hot milk in a closed jar?', 'Use an open vessel and whisk, or a heat-safe French press with a vented spout. Shaking hot liquid in a sealed jar can build pressure and spray it when opened.'],
    ['Why does my press make no foam from a small splash?', 'The plunger may stop above the milk. Use enough for the mesh to travel through it or switch to a narrower jug and a whisk.']
  ],
  sources:[whisk,coffeePress,steam],
  related:[{text:'Put the finished milk into a latte at home',href:'/guide/latte-at-home/'},{text:'Compare latte and cappuccino foam',href:'/blog/latte-vs-cappuccino/'}]
};
