const latteRecipe = 'https://athome.starbucks.com/recipe/caffe-latte';
const milkGuide = 'https://assets.breville.com/BES840/BES840_USC_IB_M23_LR.pdf#page=18';
const mokaGuide = 'https://www.bialetti.com/us_en/learn-and-brew/post/ground-coffee-for-moka-should-never-be-pressed';
const whiskGuide = 'https://athome.starbucks.com/how-to-guide/how-froth-milk-whisk';
const photo = 'https://commons.wikimedia.org/wiki/File:Decaf_latte_-_Trading_Post_Coffee_Roasters_2025-03-09.jpg';
const videoUrl = 'https://www.youtube.com/watch?v=gTC3dJvwgUI';

export default {
  slug: 'latte-at-home',
  title: 'How to make a latte at home with or without an espresso machine',
  seoTitle: 'How to Make a Latte at Home, With or Without a Machine',
  description: 'Make one latte with an espresso machine and steam wand, or use a moka pot and whisk. Get starting amounts, milk temperatures, and fixes for weak coffee or stiff foam.',
  intro: 'Start with a small cup. A double espresso can hold its own in 5 ounces of milk and practically disappear in a travel mug. Use an espresso machine and steam wand for a café latte, or make a stovetop version with strong moka coffee and a whisk.',
  image: {
    src: '/journal/documentary/decaf-latte-trading-post-coffee-roasters-2025-03-09-jpg.webp',
    alt: 'A finished decaf latte at Trading Post Coffee Roasters in Brighton.',
    caption: 'A decaf latte in Brighton, photographed by Andy Li. Wikimedia Commons, CC0 1.0. Resized and converted to WebP.',
    width: 1500,
    height: 1129,
    sourceUrl: photo,
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  sections: [
    {
      id: 'choose-your-base',
      title: 'Choose the coffee base before measuring the milk',
      paragraphs: ['For either recipe, use a mug that holds at least 8 fl oz (240 ml). The amounts below are starting portions for one person. Pour in about two-thirds of the milk first, taste, then add as much as you like.'],
      table: {
        headers: ['What you have', 'Coffee for one cup', 'Milk to start with', 'What to expect'],
        rows: [
          ['Espresso machine and steam wand', 'One double shot, about 36 g of espresso', '150 ml (about 5 fl oz) cold milk', 'A concentrated base with fine-textured milk throughout.'],
          ['Moka pot and whisk', '60 ml (2 fl oz) brewed moka coffee', '120 ml (4 fl oz) milk', 'A stovetop coffee-and-milk drink with a lighter body and a frothier top.'],
          ['A drip brewer and a saucepan', '90 ml (3 fl oz) of your usual brewed coffee', '90 ml (3 fl oz) milk', 'A café au lait. Equal parts preserve more coffee flavor than filling the mug with milk.'],
        ],
      },
      links: [{ text: 'Starbucks Coffee at Home’s caffè latte recipe and moka option', href: latteRecipe }],
    },
    {
      id: 'espresso-and-steam',
      title: 'Make a latte with an espresso machine',
      steps: [
        'Pull a double into the mug. If you already have a shot you enjoy, use it here. For an 18 g basket, 18 g of ground coffee yielding 36 g of espresso is one starting recipe. Match the dose to your own basket. Taste a spoonful before adding milk.',
        'Pour cold milk into a clean steaming pitcher with room to expand. Use enough to cover the steam tip at a workable angle. Set the machine to steam and purge the wand over the drip tray according to its manual.',
        'With the steam paused, place the tip just below the surface, slightly off-center. Turn steam on. A soft tearing sound brings in air. Once the milk has grown a little, raise the pitcher slightly so the tip sits deeper. Keep the milk rolling until it looks glossy.',
        'For dairy milk, aim for 140–149°F (60–65°C) with a thermometer. Turn the steam off before removing the tip. Wipe the wand right away with a clean damp cloth, point it into the drip tray and purge as your manual directs.',
        'Swirl the pitcher until the foam moves together with the milk. Pour into the espresso immediately. A drinkable latte has enough fine foam for a thin cap even if the pattern on top looks like absolutely nothing.',
      ],
      links: [{ text: 'Breville’s illustrated milk-texturing instructions, page 18', href: milkGuide }, { text: 'Counter Culture Coffee’s 18 g double-shot recipe', href: 'https://counterculturecoffee.com/pages/quick-easy-espresso' }],
    },
    {
      id: 'stovetop-and-whisk',
      title: 'Make the stovetop version with a moka pot and whisk',
      steps: [
        'Fill the moka pot with water to the lower edge of its safety valve. Fill the funnel level with coffee ground for moka, brush loose grounds off the rim and assemble. Leave the grounds loose. Tamping or using a fine machine-espresso grind can restrict flow.',
        'Brew over low heat following the pot’s directions. Remove it from the heat when brewing finishes. Stir the brewed coffee and measure 60 ml into your mug. Make the pot’s normal batch and portion what comes out. The pot’s marked cup size is much smaller than a latte mug.',
        'Gently warm 120 ml of milk in an open saucepan, stirring until it reaches about 140°F (60°C) for dairy. Pour it into a tall heatproof jug with plenty of headroom. Whisk until small bubbles appear and the milk is still easy to pour. Switch an electric whisk off before lifting it out.',
        'Swirl the jug, pour some warm milk into the coffee and taste. Add the rest as needed and finish with a spoonful of foam. A whisk introduces air but supplies no steam. Expect a looser drink than the espresso-machine version.',
      ],
      links: [{ text: 'Bialetti’s moka pot preparation instructions', href: mokaGuide }, { text: 'Starbucks Coffee at Home’s whisk method', href: whiskGuide }],
    },
    {
      id: 'troubleshoot',
      title: 'Fix the next cup by changing one thing',
      table: {
        headers: ['What happened', 'What to try next'],
        rows: [
          ['The coffee vanished once I added milk.', 'Taste the espresso or moka coffee on its own. If you like it, keep the same brew and hold back 30 ml (1 fl oz) of milk.'],
          ['The foam sits in a stiff pile.', 'Introduce less air. With a wand, move the tip deeper sooner and keep the milk turning. With a whisk, stop while the milk still pours easily.'],
          ['The steam wand makes a loud screech and the milk barely grows.', 'When starting with cold milk, bring the tip a little closer to the surface until you hear a gentle hiss. Keep it submerged once enough air has entered.'],
          ['There is a puddle of milk under dry foam.', 'Swirl and pour as soon as you finish texturing. Letting the pitcher stand gives the foam time to separate.'],
        ],
      },
    },
    {
      id: 'different-orders',
      title: 'What if the order is oat, iced or two lattes?',
      paragraphs: ['For oat milk, start with a barista-style carton and follow its heating advice. Warm a small portion first. Brands behave differently and extra heat can make a smooth pour harder.', 'For an iced latte, skip the steaming. Put ice and cold milk in a tall glass and add the double espresso. If the last sip tastes watery, cut back the milk or use less ice that has already started melting.', 'For two hot lattes on a machine that switches between brewing and steaming, set out both cups first. Follow the sequence in your manual. Rancilio recommends steaming first on the Silvia Classic, then cooling and refilling the boiler before pulling shots. Where the maker specifies brewing first, pull both shots before switching to steam. Steam a shared pitcher only if it fits within the pitcher and machine capacities. Otherwise texture one serving at a time. Use fresh cold milk for the next batch.'],
      links: [{ text: 'Breville’s hot and iced latte methods', href: 'https://www.breville.com/en-us/blog/coffee-and-espresso/how-to-make-a-latte' }],
    },
  ],
  video: {
    title: 'How to Steam Milk for Latte Art',
    url: videoUrl,
    creator: 'Lance Hedrick',
    caption: 'At 2:33, watch the angle between the wand and the pitcher. At 5:51, look at how little the depth changes between adding air and rolling the milk. Skip to 12:25 for dairy and oat milk demonstrations.',
    published: '2021-03-19T12:53:41-07:00',
    duration: 'PT21M1S',
  },
  sources: [
    { text: 'Starbucks Coffee at Home — caffè latte with espresso or moka coffee', href: latteRecipe },
    { text: 'Breville Infuser manual — steaming, temperature and wand care, page 18', href: milkGuide },
    { text: 'Counter Culture Coffee — double-espresso starting recipe', href: 'https://counterculturecoffee.com/pages/quick-easy-espresso' },
    { text: 'Bialetti — water level, grind and filling the moka funnel', href: mokaGuide },
    { text: 'Starbucks Coffee at Home — warming and whisking milk', href: whiskGuide },
    { text: 'Lance Hedrick — independent steaming demonstration', href: videoUrl },
    { text: 'Andy Li — original Brighton latte photograph and CC0 dedication', href: photo },
  ],
  related: [
    { text: 'Do you need a grinder for espresso?', href: '/guide/do-you-need-an-espresso-grinder/' },
    { text: 'Machines for back-to-back milk drinks', href: '/espresso-machine/best-espresso-machines-for-back-to-back-milk-drinks/' },
    { text: 'Coffee beans for a moka pot', href: '/coffee-beans/best-coffee-beans-for-moka-pot/' },
  ],
};
