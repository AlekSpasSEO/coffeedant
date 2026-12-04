const hario = {text:'Hario USA’s one-cup V60 technique from James Hoffmann',href:'https://www.hario-usa.com/blogs/recipes-and-more-from-friends/james-hoffmann-1-cup-v60-technique'};
const counterCulture = {text:'Counter Culture Coffee’s two-serving V60 recipe',href:'https://counterculturecoffee.com/pages/quick-easy-v60'};

export default {
  slug:'how-to-make-pour-over-coffee',photo:'pour-over',
  title:'How to make pour-over coffee one mug at a time',
  seoTitle:'How to Make Pour-Over Coffee With a V60',
  intro:'Set a paper-lined V60 over your mug, weigh 15 g of ground coffee and pour 250 g of hot water in stages. Watch where the water goes and taste the cup before changing the grind.',
  description:'A one-mug V60 pour-over with 15 g of coffee, cumulative pour targets and practical fixes for a stalled filter, a sour cup or a weak brew.',
  sections:[
    {id:'set-up',title:'Set up the brewer before you start the clock',paragraphs:['Use a V60-style cone and a paper filter that fits it, a kitchen scale, a timer and a kettle you can pour from steadily. A narrow spout makes a small stream easier to aim. Choose a mug or server with room for at least 250 ml and set it on a level surface.','Start with a medium-fine grind. Rub a pinch between finger and thumb. The grounds should feel granular. If they coat your fingers in powder, the paper may drain too slowly. Make a note of the grinder setting so that the next change is repeatable.'],table:{headers:['Batch','Dry coffee','Total brew water','Suitable brewer'],rows:[['One mug','15 g','250 g','V60 size 01 or larger'],['Two small mugs','30 g','500 g','V60 size 02 or larger with a roomy server']]}},
    {id:'pour',title:'Read the scale as a running total',steps:[
      'Fold the paper along its seam and seat it inside the cone. Rinse the paper with hot water to settle it into place. Empty the rinse water from the mug before adding coffee.',
      'Add 15 g of ground coffee, level the bed and zero the scale. Bring drinking water to about 200°F (93°C). Start the timer and pour 40 g in a thin stream across the grounds. Wet any dry islands around the edge.',
      'After about 30 seconds, pour slowly to 125 g total. Use small circles over the coffee bed, keeping the spout low enough that the stream stays steady without touching the slurry.',
      'As the level falls and there is room in the cone, continue to 190 g, then to 250 g total. The final pour adds 60 g. Let the water drain, remove the cone and give the brewed coffee a stir before tasting.'
    ],links:[hario,counterCulture]},
    {id:'read-cup',title:'Use the drain and the flavor together',paragraphs:['Record how long the brew took from the first pour until the stream beneath the cone thinned to occasional drips. That time is a reference for your own brewer. Filter paper, grinder, roast and pour speed can all change it.'],table:{headers:['Cup and brewer clues','Next adjustment'],rows:[['Thin, sour cup and an unusually quick drain','Grind one small step finer. Keep the dose and total water fixed.'],['Dry finish and a slow, muddy drain','Grind a little coarser and use a lower, gentler stream.'],['Flavor is pleasant but the cup is weak','Try 16 g of coffee for the same 250 g of water.'],['Brew tastes uneven and you saw dry patches','Aim the first pour at every patch of grounds. Check the edges before adding the next pour.']]}},
    {id:'scale',title:'Make two servings without overflowing the cone',paragraphs:['Use a larger cone and server for 30 g of coffee and 500 g of water. Start by wetting the grounds with about 60 g, then add water in stages as the level drops. The deeper bed changes the drain time. Wait for room in the cone instead of pouring on a one-mug schedule.','Stir the finished server before sharing. If you plan to drink the second mug later, a prewarmed insulated carafe keeps it hot without leaving the coffee on a warming plate.'],links:[counterCulture]}
  ],
  questions:[
    ['What does a 1-to-16.7 ratio mean?', 'For each gram of coffee you add about 16.7 g of water. Fifteen grams of coffee and 250 g of water make that ratio. The finished drink weighs less because the bed retains some water.'],
    ['Can I use a normal kettle?', 'Yes. Practice pouring a narrow, steady stream into an empty mug over the sink first. During the brew, make short controlled pours and keep the water level within the paper.'],
    ['Does this work for a flat-bottomed dripper?', 'The ratio is a reasonable starting point, but the paper, bed shape and drain can differ. Use paper designed for your dripper and judge the grind and pours by the first cup.']
  ],
  sources:[hario,counterCulture],
  related:[{text:'Pick pour-over beans by the flavors you like',href:'/coffee-beans/best-pour-over-coffee-beans-by-flavor/'},{text:'Use the same dripper to make iced coffee',href:'/guide/how-to-make-iced-coffee/'}]
};
