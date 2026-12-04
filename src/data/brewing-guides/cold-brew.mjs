const jarMethod = {text:'Counter Culture Coffee on the jar method, refrigerator steep and dilution',href:'https://counterculturecoffee.com/blogs/counter-culture-coffee/guide-to-cold-brew'};
const pressMethod = {text:'Starbucks Coffee at Home’s cold brew coffee press instructions',href:'https://athome.starbucks.com/brewing-guide/how-brew-cold-brew-coffee-press'};

export default {
  slug:'how-to-make-cold-brew-coffee', photo:'cold-brew',
  title:'How to make cold brew coffee in a jar',
  seoTitle:'How to Make Cold Brew Coffee in a Jar or French Press',
  intro:'Put 75 g of coarsely ground coffee and 600 g of cold water in a clean jar tonight. Refrigerate for about 14 hours, strain, then mix equal parts concentrate and water for your first glass.',
  description:'An overnight cold brew recipe with a 1-to-8 coffee-to-water ratio, instructions for filtering a jar or French press, and a three-glass dilution test.',
  sections:[
    {id:'batch',title:'Choose a batch that fits your refrigerator',paragraphs:['You need coffee, cold drinking water, a covered container and a way to separate the grounds. A one-liter jar gives the 600 g batch room for stirring. A French press works too if it fits on the shelf. Clear space before mixing so the jar goes straight into the refrigerator.','These weights make concentrate. The grounds absorb some of the water, so 600 g of starting water will give you less than 600 g to pour.'],table:{headers:['Container', 'Coarsely ground coffee', 'Cold water'],rows:[['Small jar with room to stir', '40 g','320 g'],['One-liter jar', '75 g','600 g'],['Large jug, at least 1.5 liters', '125 g','1,000 g']]}},
    {id:'steep',title:'Wet every pocket of coffee, then steep overnight',steps:[
      'Wash the jar, lid and strainer and rinse them well. Grind just before mixing if you can. Aim for fairly even coarse grains, with little powder.',
      'Add the coffee to the jar. Pour in about half the measured water and stir down to the bottom, where a dry lump can hide. Add the remaining water and stir once more.',
      'Cover the jar, refrigerate and note the time. A batch started at 6 p.m. is ready to strain around 8 a.m. With a French press, keep the plunger raised during the steep or cover the vessel separately.',
      'Set a fine sieve over a clean jug and pour slowly. For a clearer glass, pass the strained liquid through a rinsed paper coffee filter. With a press, lower the plunger gently and transfer the liquid to a clean bottle. Cover, date and refrigerate it.'
    ],links:[jarMethod,pressMethod]},
    {id:'dilute',title:'Find your dilution before filling the glass',paragraphs:['Taste the concentrate mixed with water before adding ice or milk. It takes only 30 g of concentrate to compare these three samples. Pick one and use the same proportions for a full serving.'],table:{headers:['Sample','Concentrate','Cold water'],rows:[['Fullest flavor','10 g','5 g'],['Middle starting point','10 g','10 g'],['Lighter cup','10 g','15 g']]}},
    {id:'correct',title:'Fix a cloudy, weak or rough batch',paragraphs:['If the drink tastes weak even before dilution, check the two starting weights and for dry clumps. For the next batch keep the 14-hour steep and grind slightly finer. If the concentrate tastes good and the glass turns watery halfway through, reduce the added water or start with colder water and less serving ice.','If a dusty layer forms at the bottom, let it settle before pouring or use the paper-filter pass. A filter that clogs immediately is catching a heavy load of fines. Decant the clearer portion first and filter the sediment separately. Make a batch you can finish within a few days, and add milk or sweetener only to the serving glass.']}
  ],
  questions:[
    ['Can I use preground coffee?', 'Yes. Medium drip-ground coffee can work. It produces more sediment than a coarse grind, so strain through a sieve first and finish with paper. Taste the first batch before changing its steep time.'],
    ['Can I make it in the morning for lunch?', 'This recipe needs an overnight steep. For a cold drink in minutes, brew hot coffee directly over a measured portion of ice.'],
    ['How much milk belongs in a serving?', 'Try 90 g concentrate and 90 g cold milk in a small glass. Stir, taste and add more milk a spoonful at a time. Ice will dilute the drink further as it melts.']
  ],
  sources:[jarMethod,pressMethod],
  related:[{text:'Brew iced coffee in minutes with hot water and ice',href:'/guide/how-to-make-iced-coffee/'},{text:'Choose coffee beans for cold brew',href:'/coffee-beans/best-coffee-beans-for-cold-brew/'}]
};
