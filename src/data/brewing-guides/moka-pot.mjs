const directions = {text:'Bialetti’s instructions for using a Moka Express',href:'https://www.bialetti.com/it_en/moka-express.html'};
const manual = {text:'Bialetti’s Moka Express instruction manual and safety guidance',href:'https://www.bialetti.com/media/manual/caffettiere/DAMA_0002271-manual.pdf'};
const basket = {text:'Bialetti explains why to leave the coffee loose in the basket',href:'https://www.bialetti.com/us_en/learn-and-brew/post/ground-coffee-for-moka-should-never-be-pressed'};

export default {
  slug:'how-to-use-a-moka-pot',photo:'moka-pot',
  title:'How to use a moka pot without guessing the fill level',
  seoTitle:'How to Use a Moka Pot, From Fill Level to First Pour',
  intro:'The pot measures the batch. Fill its lower chamber to just below the safety valve, loosely fill the funnel basket with moka-ground coffee and use gentle heat. Take it off the burner when the upper chamber fills and the flow begins to gurgle.',
  description:'Use a Bialetti-style moka pot with the correct water level, loose coffee bed and burner setting. Learn what to do about sputtering, seam leaks and a bitter cup.',
  sections:[
    {id:'fill',title:'Let the pot set the water and coffee quantities',paragraphs:['A three-cup moka pot makes three small moka servings. A large breakfast mug can hold the entire result. Different pot sizes have different boilers and baskets. The valve and the rim of the basket are more dependable measures than a scoop count from a different size.'],table:{headers:['Part','How to fill or check it'],rows:[['Lower chamber','Add room-temperature drinking water to just below the lower edge of the safety valve. Keep the valve opening clear.'],['Funnel basket','Fill loosely to its rim with moka-ground coffee. Level it with a finger or spoon without pressing.'],['Upper half','Check that the filter plate is clean and the gasket sits flat. Leave the coffee outlet clear.']]}},
    {id:'brew',title:'Assemble cold, then brew on gentle heat',steps:[
      'Begin with a cool pot. Check the valve, filter plate and gasket as your model’s manual describes. A damaged gasket, blocked valve or clogged funnel needs attention before another brew.',
      'Add water and fit the funnel. Fill it with coffee ground a little coarser than a typical fine espresso grind. Brush stray grounds from the boiler rim and the threads so the gasket has a clean surface to seal against.',
      'Screw the two metal halves together firmly by holding their bodies. Using the handle as a tightening lever can damage it. Close the lid and put the pot on a burner that matches the base. On gas, keep the flame beneath the base and away from the handle.',
      'Heat gently. Listen as coffee rises into the upper chamber. When the flow gives way to the first sustained gurgle and the collector has filled, switch off and move the pot to a heatproof surface using its handle. Avoid letting it sputter on the burner.',
      'Pour from the top chamber. For a longer drink, add hot water to your cup. Let the pot cool fully before unscrewing it, emptying the grounds or inspecting the seal.'
    ],links:[directions,manual]},
    {id:'troubleshoot',title:'Know when to stop and let it cool',table:{headers:['What you notice','What to do'],rows:[
      ['Steam leaking around the joint','Turn off the heat. Leave the pot closed until it has cooled. Check for grounds on the rim, a displaced gasket or a worn seal.'],
      ['The valve releases steam, or an unusually hot pot produces no coffee','Stop heating and allow it to cool fully. Check the valve, funnel and filter using the maker’s instructions before using it again.'],
      ['The coffee spits violently or tastes scorched','Reduce the burner setting next time. End the brew at the change in flow and keep the waiting cup nearby.'],
      ['A small amount of water remains in the base','Allow the pot to cool, then empty it. Further heating to drive out every drop can overheat the pot.']
    ]}},
    {id:'clean',title:'Rinse the cooled pot and dry the pieces separately',paragraphs:['For a classic aluminum Moka Express, Bialetti specifies rinsing with water and keeping it out of the dishwasher. Follow the directions for your own model, especially if its construction differs. Keep the funnel intact when tipping out the grounds.','If you buy ground coffee for the pot, ask for a moka grind. Tampers and the packed coffee beds used in an espresso machine do not belong in this funnel. The water needs a clear path through it.'],links:[basket,manual]}
  ],
  questions:[
    ['Can I fill a six-cup pot halfway?', 'For the classic Moka Express, brew the size the boiler and basket were designed for. Use a smaller pot for a smaller batch unless your model explicitly provides a reducer and instructions.'],
    ['Will my aluminum moka pot work on induction?', 'Check the base and the maker’s compatibility instructions. The classic aluminum Moka Express requires a suitable adapter for induction. Other moka models have an induction-compatible base.'],
    ['Can I use milk instead of water in the boiler?', 'Use drinking water in the lower chamber. Add milk to the finished coffee in your cup.']
  ],
  sources:[directions,manual,basket],
  related:[{text:'Choose beans for a moka pot',href:'/coffee-beans/best-coffee-beans-for-moka-pot/'},{text:'Use moka coffee as the base for a latte at home',href:'/guide/latte-at-home/'}]
};
