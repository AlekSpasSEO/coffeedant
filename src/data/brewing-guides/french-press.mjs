const coffeePress = { text: 'Starbucks Coffee at Home’s four-minute coffee press method', href: 'https://athome.starbucks.com/brewing-guide/how-brew-coffee-press' };
const longerSteep = { text: 'Counter Culture Coffee’s French press recipe with a settling stage', href: 'https://counterculturecoffee.com/pages/quick-easy-french-press' };

export default {
  slug: 'how-to-use-a-french-press',
  photo: 'french-press',
  title: 'How to use a French press without a gritty last sip',
  seoTitle: 'How to Use a French Press and Scale the Coffee Ratio',
  intro: 'For two small mugs, weigh 30 g of coffee and 480 g of hot water. Steep for four minutes, lower the plunger gently and pour the whole batch. The last splash in the pot is where most of the sediment collects.',
  description: 'Brew a French press with a four-minute steep and a 1-to-16 ratio. Scale the recipe for your pot and troubleshoot a stiff plunger, thin coffee or sediment.',
  sections: [
    { id: 'measure', title: 'Measure the water your pot can hold', paragraphs: [
      'A “cup” printed on a press can be much smaller than your breakfast mug. Put the empty carafe on a scale, zero it and fill with cold water to the maximum line. If there is no mark, leave room under the spout for the plunger and the grounds. Empty the pot and choose a recipe below that fits comfortably.',
      'The amounts are brew water going in. You will pour out a little less because the grounds hold some water. Use a coarse, even grind to start. A powdery espresso grind can make the mesh hard to press and give the cup a dusty finish.'
    ], table: { headers: ['Batch', 'Ground coffee', 'Hot water'], rows: [['Small mug', '15 g', '240 g'], ['Two small mugs', '30 g', '480 g'], ['Larger press', '45 g', '720 g']] } },
    { id: 'brew', title: 'Steep, press and pour', steps: [
      'Set the press on a level, heat-safe surface. Check that the glass is intact, the filter sits squarely on the rod and the handle is secure. Warm the carafe with hot water, empty it and add the ground coffee.',
      'Bring fresh water to about 200°F (93°C). Start the timer as you pour 480 g over the 30 g of grounds. Gently stir just enough to wet any dry patches with a spoon safe for your carafe.',
      'Rest the lid on top with the mesh above the coffee. At four minutes, hold the handle and lower the rod slowly with light, steady pressure. Stop if it jams. Forcing a blocked mesh can send hot coffee up around the lid.',
      'Pour into both mugs or a prewarmed serving jug straight away. Slow down at the end. When a dark, silty ribbon reaches the spout, leave that last spoonful behind.'
    ], links: [coffeePress] },
    { id: 'taste', title: 'Adjust the second pot by taste', paragraphs: [
      'Taste a sip after it has cooled a little. Use the same beans, water volume and four-minute steep next time so you can tell what the change did.'
    ], table: { headers: ['What you notice', 'What to try next time'], rows: [
      ['A balanced flavor that feels diluted', 'Raise the dose from 30 g to 32 g for the same 480 g of water.'],
      ['Thin and sharply sour, with large chips in the grounds', 'Keep the dose fixed and grind a little finer.'],
      ['A gritty final sip', 'After steeping, gently break the floating crust and give the loose grounds another minute or two to settle. Pour gently and leave the dregs.'],
      ['The plunger fights your hand', 'Stop pressing. Let the pot cool, clean the mesh, then check the filter assembly and try a coarser grind on the next brew.']
    ] } },
    {id:'afterwards',title:'Clean the mesh while the pot is still easy to rinse', paragraphs:['When the press is cool, scoop the grounds into a compost or waste container. Rinse the carafe and mesh. If grounds cling between the filter layers, disassemble them as your brewer’s manual shows and put the stack back in the same order. A stale smell around yesterday’s filter will show up in a fresh pot.'] }
  ],
  questions: [
    ['Can I make half a pot?', 'Yes. A 15 g dose with 240 g of water keeps the same starting ratio. Check that the plunger can approach the grounds without forcing it, then decant as usual.'],
    ['Does the plunger have to squeeze the grounds?', 'Lower it slowly until the grounds are held below the mesh. Compressing the bed can push a cloud of fines back into the drink. The steep has already done the brewing.'],
    ['Why do some recipes take six minutes?', 'They may include a settling pause. Counter Culture’s version breaks the crust during the brew and waits before pressing. That extra pause is worth trying if sediment bothers you.']
  ],
  sources: [coffeePress, longerSteep],
  related: [{text:'Choose beans for a French press by the flavor you enjoy',href:'/coffee-beans/best-coffee-beans-for-french-press/'},{text:'Make an overnight batch of cold brew in the same press',href:'/guide/how-to-make-cold-brew-coffee/'}]
};
