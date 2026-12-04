const flash = {text:'Counter Culture Coffee’s flash-brew recipe and water-to-ice split',href:'https://counterculturecoffee.com/pages/flash-brew'};
const icedPour = {text:'Starbucks Coffee at Home’s iced pour-over demonstration',href:'https://athome.starbucks.com/brewing-guide/how-make-iced-pour-over-coffee'};

export default {
  slug:'how-to-make-iced-coffee',photo:'iced-coffee',
  title:'How to make iced coffee in one brew',
  seoTitle:'How to Make Iced Coffee With Hot Water and Ice',
  intro:'Weigh ice into the server before you brew. For a generous glass, use 18 g of ground coffee, 200 g of hot water and 100 g of ice. The first drops hit the ice, and the finished drink is ready as soon as the filter drains.',
  description:'Make same-day iced coffee with a pour-over cone. Weigh the brewing ice, follow a one-glass recipe and adjust for an iced coffee that gets watery halfway through.',
  sections:[
    {id:'water-budget',title:'Count the ice as part of the recipe',paragraphs:['A mug of regularly brewed coffee already contains its full dose of water. A handful of melting ice adds more. Here you reserve a third of the total water as ice, then use the hot two-thirds to brew the coffee. You can weigh both on the same kitchen scale.','Choose a heatproof server or mug approved for hot liquids. Use a paper-filter cone or flat-bottomed pour-over brewer that sits securely on top. For a first try, grind just a little finer than you usually would for hot filter coffee.'],table:{headers:['Batch','Ground coffee','Hot water','Ice in the server'],rows:[['One generous glass','18 g','200 g','100 g'],['Two smaller glasses','30 g','335 g','165 g']]}},
    {id:'brew',title:'Brew hot onto cold ice',steps:[
      'Fit the paper in the dripper. Rinse it over the sink or a second cup, then empty the rinse water. If it lands on the brewing ice it will melt part of your measured portion before the coffee arrives.',
      'Put 100 g of ice in the heatproof server. Place the cone on top and add 18 g of ground coffee. Level the surface with a gentle shake. Set the whole assembly on the scale and zero it.',
      'Start a timer and pour 40 g of hot water, around 200°F (93°C), over the grounds. Check the edges for dry patches. After about 30 seconds, slowly pour up to 120 g on the scale.',
      'Once the water level falls, pour again until the display reaches 200 g total. Let the cone finish draining, lift it off and swirl the server to melt the remaining brewing ice. Taste before pouring over extra ice.'
    ],links:[flash,icedPour]},
    {id:'change',title:'Keep the first and last sips closer together',paragraphs:['A good first sip followed by a watery finish points to ice melting in the serving glass. Chill that glass first, add less serving ice or pour a smaller portion and keep the rest cold. These changes leave the brewing recipe intact.','A sharp, hollow first sip needs a different adjustment. Keep the two water weights fixed, grind a touch finer next time and wet the entire bed during the first pour. If the brew turns harsh and drains painfully slowly, reverse that adjustment and pour gently enough to keep the bed from churning.']},
    {id:'milk',title:'Add milk or sugar at the right moment',paragraphs:['For sweetened iced coffee, dissolve sugar in a spoonful of the hot coffee first, or stir syrup into the finished drink. Taste the black coffee, then add cold milk in small splashes. Milk contributes volume just as melting ice does.','For a second glass, divide the finished brew between two cups before adding milk to either. One drinker can keep it black while the other changes just their own portion.']}
  ],
  questions:[
    ['Is this the same as cold brew?', 'This cup extracts with hot water in minutes and cools on contact with ice. Cold brew steeps grounds in cold water for hours and can be made ahead as a concentrate.'],
    ['Why is there still ice after the filter drains?', 'Swirl the server before judging strength. Ice that is especially cold or in large pieces takes longer to melt. The measured brewing ice belongs in the drink.'],
    ['Can I make this stronger without grinding more finely?', 'Yes. If it tastes balanced but lighter than you like, raise the dose slightly on the next batch while keeping the water and ice the same. Make one change at a time.']
  ],
  sources:[flash,icedPour],
  related:[{text:'Set up a hot pour-over with the same dripper',href:'/guide/how-to-make-pour-over-coffee/'},{text:'Make overnight cold brew concentrate',href:'/guide/how-to-make-cold-brew-coffee/'}]
};
