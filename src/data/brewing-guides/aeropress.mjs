const instructions = {text:'AeroPress instructions for its coffee makers',href:'https://aeropress.com/pages/how-to-use'};
const dose = {text:'AeroPress on its recommended starting coffee dose',href:'https://help.aeropress.com/en-US/how-many-grams-of-coffee-for-aeropress-coffee-makers-123215'};
const questions = {text:'AeroPress guidance on grind size, pressing resistance and early dripping',href:'https://aeropress.com/pages/faq'};

export default {
  slug:'how-to-use-an-aeropress',photo:'aeropress',
  title:'How to use an AeroPress for one mug of coffee',
  seoTitle:'How to Use an AeroPress Upright With a Paper Filter',
  intro:'Set an upright AeroPress Original on a sturdy mug. Use 15 g of medium-fine coffee and 200 g of hot water, stir, then press slowly. Taste the result before adding a splash of hot water to stretch it into a longer cup.',
  description:'An upright AeroPress recipe in grams with a paper filter, gentle pressing and a taste-and-dilute finish. Diagnose fast drips, hard plunging and sharp coffee.',
  sections:[
    {id:'setup',title:'Start with the filter cap at the bottom',paragraphs:['For this recipe use a standard-size AeroPress Original or Clear, its regular perforated cap and one matching paper filter. The XL holds more, and a flow-control cap releases coffee differently. The quantities below work without turning a brewer full of hot water upside down.','Choose a sturdy, stable mug with a mouth that supports the brewer’s flange and enough room for the coffee. Press on a level counter. A thin glass, a cracked mug or a vessel that wobbles is a poor base. Measure 200 g of hot water in a separate heatproof pouring jug. The brewer and mug can then stay on the counter from the first pour to the end of the press.'],table:{headers:['For one serving','Starting amount or target'],rows:[['Medium-fine coffee','15 g'],['Hot water in the chamber','200 g at about 185°F (85°C)'],['Gentle stirring','About 10 seconds'],['Downward press','Roughly 20–40 seconds, with steady light pressure'],['Water after brewing','Add 15–30 g at a time to taste']]}},
    {id:'brew',title:'Stir upright and press gently',steps:[
      'Place one flat paper filter in the cap and twist the cap securely onto the chamber. Set the chamber cap-down on the mug. Check that all the tabs have engaged and the chamber sits level.',
      'Add 15 g of medium-fine ground coffee. Give the chamber a small shake to level the bed. Pour in 200 g of hot water, keeping below the top and leaving room to insert the seal.',
      'Stir gently for about 10 seconds to wet the grounds. A little coffee can pass into the mug while you stir. Insert the plunger straight into the top of the chamber.',
      'With the mug resting on the counter, press straight down using gentle pressure. If the plunger feels stuck, ease off. Finish when you reach the bed and hear air pass through.',
      'Lift the brewer clear and taste a spoonful after it has cooled slightly. For a longer cup, stir in 15–30 g of hot water, taste again, and repeat if needed.'
    ],links:[instructions,dose]},
    {id:'pressure',title:'Adjust the grind before pressing harder',paragraphs:['The time on the clock is a clue, not a target that justifies more force. A steady press that takes around half a minute gives you time to feel changes in resistance.'],table:{headers:['Symptom','What to check'],rows:[['Most of the water drains before you insert the plunger','Check that the paper lies flat and covers the holes. Use a slightly finer grind if the cup also tastes thin.'],['The plunger is very hard to move','Ease off and pause. For the next brew, grind slightly coarser and check that the cap is clean. Avoid leaning your body weight onto the brewer.'],['The cup tastes balanced but too intense','Keep the recipe and add hot water to the finished cup in measured splashes.'],['The cup tastes sharp and the coffee drained quickly','Try slightly finer grounds on the next cup. Compare at the same temperature, water weight and dilution.']]},links:[questions]},
    {id:'clean',title:'Eject the puck after the hot parts cool enough to handle',paragraphs:['Move the brewer over a bin or compost container. Allow it to cool enough to handle, twist off the cap and press the puck and paper out. Rinse the seal, chamber and cap, paying attention to the small holes. Keep your hands clear of the cap while removing it.','For a second cup, use fresh grounds and repeat the same recipe. Recording how much extra water you liked is especially useful if one person wants a short strong cup and another wants a full mug.']}
  ],
  questions:[
    ['Do I need to use the inverted method?', 'No. The recipe uses the maker’s upright orientation and the standard cap. A few early drips are expected and they remain part of the drink in your mug.'],
    ['Can I use preground coffee?', 'Yes. Medium-fine coffee is a good starting point. If a fine espresso grind makes pressing difficult, use a coarser bag on the next brew.'],
    ['Is the result an espresso shot?', 'It is concentrated filter coffee. It can make a short milk drink, and you can adjust the strength with hot water. For a traditional pump espresso, use an espresso machine and its basket recipe.']
  ],
  sources:[instructions,dose,questions],
  related:[{text:'Choose coffee beans for an AeroPress',href:'/coffee-beans/best-coffee-beans-for-aeropress/'},{text:'Compare a hot paper-filter pour-over',href:'/guide/how-to-make-pour-over-coffee/'}]
};
