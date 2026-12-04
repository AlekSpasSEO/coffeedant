const parts = {text:'Moccamaster USA’s instructions for cleaning the brewer and removable parts',href:'https://us.moccamaster.com/blogs/blog/cleaning-your-moccamaster-brewer'};
const eightCup = {text:'OXO 8-Cup Coffee Maker owner’s manual, cleaning and descaling sections',href:'https://www.oxo.com/media/wysiwyg/Brew_8718800_8CupCoffeeMaker_Manual_M03.pdf'};
const moccamaster = {text:'Moccamaster USA’s descaling procedure and rinse count',href:'https://us.moccamaster.com/blogs/blog/how-to-descale-your-moccamaster-coffee-brewer-a-step-by-step-guide'};

export default {
  slug:'how-to-clean-a-coffee-maker',photo:'drip-maker',
  title:'How to clean a drip coffee maker, from the basket to the water lines',
  seoTitle:'How to Clean a Coffee Maker and When to Descale It',
  intro:'If yesterday’s coffee smell lingers in the empty pot, start with the carafe, lid and brew basket. If the machine brews more slowly than usual or its clean light comes on, check the descaling directions for that model. The two jobs use different supplies.',
  description:'Clean an automatic drip coffee maker’s carafe, basket and lid, recognize scale symptoms, and follow the correct rinse cycle for your model.',
  sections:[
    {id:'identify',title:'Work out which part needs attention',paragraphs:['This guide covers domestic automatic drip brewers with a basket and carafe. Look on the base or rear label for the model number before choosing a descaler. A brewer’s clean button, reservoir markings and recommended cleaner can differ even among machines from the same brand.'],table:{headers:['What you notice','Where to start'],rows:[['Old-coffee smell or a brown film in the empty carafe','Wash coffee-contact parts, including under the lid and around the spout.'],['Water runs more slowly or the descale indicator appears','Consult the model’s descaling cycle and recommended product.'],['Grounds in the carafe or overflow at the basket','Check the filter fit, coffee dose, basket outlet and seating of the carafe.'],['Water leaking from the base or a damaged cord','Disconnect the brewer and contact the manufacturer before using it again.']]}},
    {id:'wash',title:'Wash what the coffee touches after each use',steps:[
      'Switch the brewer off, unplug it and let the hot plate, grounds and carafe cool. Empty the basket. Sudden cold water can crack a hot glass pot.',
      'Take off the basket, carafe lid and other parts that the manual says are removable. Use warm water, mild dish soap and a soft brush on washable parts. Pay attention to the lip of the carafe, the underside of the lid and the basket outlet.',
      'Rinse until the soap is gone. Check the carafe under good light for a remaining oily ring. Follow the manual before putting a thermal carafe, lid or basket in a dishwasher.',
      'Wipe the exterior and accessible surfaces with a damp cloth. Keep the electrical base out of the sink. Let the removable pieces air-dry, then refit the lid, basket and carafe in their normal brewing positions.'
    ],links:[parts,eightCup]},
    {id:'descale',title:'Follow the water path with the cleaner your brewer specifies',paragraphs:['Minerals from water can build up inside parts you cannot reach with a brush. Descaling runs a solution through that internal path. Dish soap belongs on washable removable parts. Keep it out of the reservoir, and use only the cleaner and dilution the manufacturer specifies.'],steps:[
      'Read the directions for your exact brewer and the matching descaler. Note the fill level, instructions for any water cartridge, the proper cycle and the required clean-water rinses before you begin.',
      'Prepare the solution as directed. Clear the used filter and grounds, position the empty carafe under the basket, then run the specified program. Some machines pause during the cycle. Allow it to finish.',
      'Discard the spent solution, rinse the carafe and run the required fresh-water cycles. Use new water each time. Only resume brewing coffee when the full rinse procedure is complete.'
    ]},
    {id:'models',title:'Why a model number matters',paragraphs:['Moccamaster USA recommends descaling around every 100 brews, sooner in hard-water areas. Its published procedure calls for three clean-water cycles after the solution has run through. It advises against vinegar for its machines.','OXO provides a dedicated cleaning sequence for its 8-Cup model. Read the section headed “Descaling” for the reservoir mark and controls on that brewer. For a machine from another brand, take the same information from its own manual before choosing a cleaner or running a cycle.'],links:[moccamaster,eightCup]}
  ],
  questions:[
    ['Can I clean every coffee maker with vinegar?', 'Check the specific manual. Moccamaster advises against it. A general kitchen recipe cannot tell you which cleaner the maker approved for your brewer’s internal parts.'],
    ['The coffee still tastes stale after descaling. What next?', 'Smell the empty, cool carafe and its lid separately. Wash any piece that still smells of old coffee. Then check the basket outlet for trapped grounds before brewing a small fresh batch.'],
    ['Why did a fresh paper filter overflow?', 'Check that the filter sits flat, the basket is locked in place and the carafe opens its drip stop. A folded filter edge or an oversized dose can send grounds around the paper even in a clean brewer.']
  ],
  sources:[parts,eightCup,moccamaster],
  related:[{text:'Understand how your brewing water affects the cup',href:'/guide/water-hidden-ingredient/'},{text:'Choose beans for an automatic drip brewer',href:'/coffee-beans/best-coffee-beans-for-automatic-drip/'}]
};
