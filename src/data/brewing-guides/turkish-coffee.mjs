const cezveMethod = {text:'Kurukahveci Mehmet Efendi’s cezve brewing instructions',href:'https://www.mehmetefendi.com/eng/brew-guide/turkish-coffee/with-cezve'};
const serving = {text:'Mehmet Efendi on Turkish coffee’s grind, serving size and grounds',href:'https://www.mehmetefendi.com/eng/turkish-coffee/characteristics'};

export default {
  slug:'how-to-make-turkish-coffee', photo:'turkish-coffee',
  title:'How to make Turkish coffee in a cezve',
  seoTitle:'How to Make Turkish Coffee in a Cezve, One Cup or Two',
  intro:'For one small cup, start with 6 g of powder-fine coffee and 65 ml of cold water. Stir them in the cezve before heating. Watch the foam at the narrow neck of the pot and lift it off the burner as the foam rises.',
  description:'Brew one or two small cups of Turkish coffee. Measure coffee and water, add sugar at the right point and control the rising foam in a cezve.',
  sections:[
    {id:'measure',title:'Use the serving cup to measure the water',paragraphs:['A cezve is a small, long-handled pot with a pouring lip. Choose one that holds your batch with room above the coffee for rising foam. If you are using a gas stove, make sure the base sits securely on the grate and set the handle clear of the flame.','Use coffee labeled for Turkish brewing, or grind beans as fine as your grinder is designed to go. The coffee should feel powdery. If your grinder stops at an espresso setting, a small packet of Turkish-ground coffee gives you a reliable starting point.'],table:{headers:['Servings','Cold water','Fine coffee','Sugar'],rows:[['One demitasse','65 ml','6 g','To taste, before brewing'],['Two demitasses','130 ml','12 g','Agree on the sweetness or brew separate pots']]}},
    {id:'foam',title:'Follow the foam as it climbs',steps:[
      'Measure the water into the cold cezve. Add the coffee and any sugar. Stir to wet the powder and break up dry clumps, sweeping the spoon along the bottom.',
      'Set the cezve over gentle heat and stay beside it. A ring of little bubbles forms at the edge. The surface then swells into a cap that can climb the narrow neck quickly.',
      'Lift the pot off the heat as the cap rises, before it spills over. With two cups, spoon a little foam into each. If the liquid has barely warmed through after dividing the foam, briefly return it to low heat and lift it as it rises again.',
      'Hold the lip near the rim and pour gently into the cups. Let the grounds settle for a minute or so before the first sip. Stop drinking when the thick grounds collect at the bottom.'
    ],links:[cezveMethod]},
    {id:'troubleshoot',title:'Read the foam and the bottom of the cup',paragraphs:['A small cap is enough to serve. Flavor and a clean pour matter more than the height of the foam. Watch how the pot behaved and change one thing on the next cup.'],table:{headers:['What happened','Next time'],rows:[
      ['The pot boiled over suddenly','Choose a cezve with more headroom or make a smaller batch. Use a lower flame and stay beside the pot once the edge starts bubbling.'],
      ['A rolling boil broke the foam','Lift the pot when the entire surface begins to rise. The next stage happens fast in a narrow neck.'],
      ['The very first sip felt sandy','Check the fineness of the grind, pour more gently and give the cup time to settle.'],
      ['One cup got all the foam','Share the first spoonfuls of foam before pouring the liquid into either cup.']
    ]}},
    {id:'serve',title:'Leave the grounds in the cup',paragraphs:['Turkish coffee is served unfiltered. Adding sugar after pouring usually means stirring the sediment back through the drink, so decide on sweetness at the start. If people want different levels, brew the unsweetened cup first, rinse the pot and make the sweet one next.','When the cezve is cool, empty out the grounds and rinse it. Follow its care directions, particularly for lined copper. A soft cloth is a better starting point than an abrasive pad on a delicate lining.'],links:[serving]}
  ],
  questions:[
    ['Can I make this with an espresso grind?', 'A fine espresso grind often still feels gritty beside Turkish-ground coffee. Use coffee ground for a cezve for the first few cups so you can learn the heat and foam cues.'],
    ['How long does heating take?', 'A small pot heats more quickly than a two-cup batch, and burners differ. Watch for the foaming surface to rise. The visual cue travels better between kitchens than a fixed time.'],
    ['Does the foam have to rise three times?', 'One controlled rise can be enough for a small batch. Mehmet Efendi’s method portions the foam, then reheats briefly before filling the cups. Repeated rolling boils make the surface difficult to preserve.']
  ],
  sources:[cezveMethod,serving],
  related:[{text:'Read about Turkish coffee traditions and how the cup is served',href:'/journal/turkish-coffee-traditions/'},{text:'Compare the stovetop routine of a moka pot',href:'/guide/how-to-use-a-moka-pot/'}]
};
