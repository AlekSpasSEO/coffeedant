const basketManual = 'https://assets.breville.com/BES450/BES450_USCM_IB_I21_FA_WEB.pdf#page=10';
const espressoRecipe = 'https://counterculturecoffee.com/pages/quick-easy-espresso';
const adjustmentGuide = 'https://www.baratza.com/en-gb/blog/product-guides/switching-grind-settings-with-confidence';
const videoUrl = 'https://www.youtube.com/watch?v=er2voEn8ZDU';
const photo = 'https://commons.wikimedia.org/wiki/File:Portafilter_on_a_tamping_mat.jpg';
const license = 'https://creativecommons.org/licenses/by-sa/2.0/';

export default {
  slug: 'do-you-need-an-espresso-grinder',
  title: 'Do you need a grinder for espresso? Built-in, separate or pre-ground',
  seoTitle: 'Do You Need a Grinder for Espresso? Start With Your Basket',
  description: 'Identify your espresso basket, decide whether pre-ground coffee will work, and compare a built-in grinder with a separate burr grinder. Includes a simple two-shot test.',
  intro: 'Turn over the little metal coffee basket in your portafilter. Its underside tells you more about your grinder budget than the word “espresso” on a bag. A pressurized basket can make a perfectly useful morning shot from pre-ground coffee. A traditional basket asks the coffee itself to slow the water down. That is where an adjustable grinder earns its place.',
  image: {
    src: '/journal/documentary/americano-portafilter.webp',
    alt: 'A metal portafilter on a tamping mat.',
    caption: 'The basket sits inside the portafilter, the handle you lock into the machine. Photograph by massage-techniques via Wikimedia Commons, CC BY-SA 2.0. Resized and converted to WebP.',
    width: 1500,
    height: 1125,
    sourceUrl: photo,
    licenseUrl: license,
  },
  sections: [
    {
      id: 'identify-the-basket',
      title: 'Which basket came with the machine?',
      paragraphs: [
        'Remove the basket from the cool, empty handle. The top of either type can show a field of holes, so look underneath as well. On a typical single-wall basket, many holes run right through the floor. A dual-wall basket typically has a second base with a small outlet. Some machines pressurize the handle itself, so use the maker’s diagram if the underside is hard to read.',
        'In a single-wall basket, water meets resistance as it passes through the packed bed of coffee. Coarse grounds can let the shot rush through. Grind too fine and the machine may barely drip. A pressurized outlet supplies some resistance of its own, making one fixed grind size more forgiving. Breville’s Bambino manual labels its single-wall baskets for freshly ground beans and its dual-wall ones for pre-ground.',
      ],
      links: [{ text: 'Breville Bambino manual, basket diagrams on page 10', href: basketManual }],
    },
    {
      id: 'choose-a-setup',
      title: 'Match the grinder to the way you make coffee',
      table: {
        headers: ['Your morning', 'A workable setup', 'The tradeoff'],
        rows: [
          ['An occasional latte, small kitchen, compatible pressurized basket', 'Buy a small bag ground for your setup. Use the basket the manual recommends for pre-ground coffee.', 'No appliance to store. Once the whole bag is ground, you cannot make it finer or coarser for tomorrow’s shot.'],
          ['One household blend, several drinks a week, one coffee station', 'An integrated adjustable burr grinder can dose straight into the portafilter.', 'One machine contains both jobs. Check the actual grind steps and hopper clearance before committing counter space.'],
          ['You want to learn straight espresso or keep a grinder through future machine upgrades', 'Use an espresso-capable standalone burr grinder with a single-wall basket.', 'You can adjust and replace each appliance independently. Count the grinder’s footprint, price and cleanup as part of the setup.'],
          ['One drink at a time, little counter space, and you enjoy a hands-on routine', 'An espresso-capable hand grinder supplies adjustable burrs without a second plug.', 'Each dose takes work. Grinding for three people while the first cup cools is a different proposition.'],
        ],
      },
      paragraphs: ['A grinder built into a portafilter machine usually leaves you to prepare the basket and pull the shot. A bean-to-cup machine grinds internally and handles the brewing steps too. If you mainly want to press a button, check who actually has to tamp and clean up after the grind. A capsule machine uses a pre-portioned capsule and needs no household grinder.'],
      links: [{ text: 'Explore espresso machine types and their morning routines', href: '/guide/espresso-machine-types/' }],
    },
    {
      id: 'use-pre-ground',
      title: 'How to start with pre-ground coffee',
      steps: [
        'Check the manual for a pressurized basket or compatible pre-ground workflow. Ask a roaster to grind a small bag for your machine, naming the model and basket. A bag marked “espresso roast” can contain whole beans. Look for the grind information on the label.',
        'Use the dose meant for your basket. Spread it evenly and follow the maker’s tamp instructions. Leave enough space for the coffee when the handle locks in. Forcing an extra spoonful into an overfilled basket is a poor way to slow a fast pour.',
        'Taste your normal drink. If you like it, you already have a setup that works. If the same dose gushes every time or stalls repeatedly, tell the roaster what happened before they grind the next bag. Buy a grinder when you want to make that correction cup by cup.',
      ],
      links: [{ text: 'Breville’s guidance on using pre-ground coffee', href: basketManual }],
    },
    {
      id: 'two-shot-test',
      title: 'Can your current grinder handle a single-wall basket?',
      paragraphs: ['“Fine” on a dial is only a label. The useful question is whether the grinder can make small, repeatable changes in the range your espresso needs. Try this with the same beans, a scale and two shots.'],
      steps: [
        'Use the basket’s rated dose and pick a finishing weight. For an 18 g double basket, one sensible starting recipe is 18 g of ground coffee to 36 g in the cup. Use your normal puck preparation. Stop at the chosen weight, time the shot and taste it.',
        'If the shot races to the target and tastes thin or sharp, move one small step finer. If it struggles to flow, move a small step coarser. Follow the grinder manual for when to turn the adjustment dial and how to clear grounds left from the old setting.',
        'Repeat with the same dry dose, same finishing weight and same preparation. Compare flavor and flow. If adjacent settings repeatedly jump from rushing to barely flowing, the adjustment steps may be too wide for this combination. If the two shots from one setting behave differently, check that the dose and the spread of the grounds are even before shopping.',
      ],
      links: [{ text: 'Counter Culture Coffee’s starting espresso recipe', href: espressoRecipe }, { text: 'Baratza’s guide to changing grind settings', href: adjustmentGuide }],
    },
    {
      id: 'spend-on-control',
      title: 'What makes a grinder worth keeping?',
      bullets: [
        'For espresso and drip, look for a repeatable way to find yesterday’s espresso setting after grinding much coarser for a filter brew. A wide dial range helps only if you can get back to the cup you liked.',
        'For regular and decaf, see how you will empty the hopper and how much old coffee remains in the chute. Weighing one dose at a time can simplify switching. Residual grounds can still carry over between cups.',
        'For a tight counter, measure the lid-open height as well as the width. A separate grinder may fit on a different shelf, while an integrated hopper needs clearance above the machine.',
        'For a machine you already own, try the basket and two-shot tests before replacing anything. If its built-in grinder already gives you a repeatable shot you enjoy, a separate grinder adds little to that particular morning.',
      ],
    },
  ],
  video: {
    title: 'Understanding Espresso – Grind Size (Episode #4)',
    url: videoUrl,
    creator: 'James Hoffmann',
    caption: 'Hoffmann follows what happens as an espresso grind gets finer. Watch how flow and extraction change together, then try a small change with your own dose and finishing weight held steady.',
    published: '2020-10-20T01:03:22-07:00',
    duration: 'PT11M30S',
  },
  sources: [
    { text: 'Breville Bambino manual — single-wall and dual-wall filter baskets', href: basketManual },
    { text: 'Counter Culture Coffee — dose, preparation and shot yield', href: espressoRecipe },
    { text: 'Baratza — changing grind settings and making finer adjustments', href: adjustmentGuide },
    { text: 'James Hoffmann — grind size and espresso extraction', href: videoUrl },
    { text: 'massage-techniques — original portafilter photograph on Wikimedia Commons', href: photo },
    { text: 'Image license — Creative Commons Attribution-ShareAlike 2.0', href: license },
  ],
  related: [
    { text: 'Compare machines with built-in grinders', href: '/espresso-machine/built-in-grinder/' },
    { text: 'Choose a machine to pair with a separate grinder', href: '/espresso-machine/without-grinder/' },
    { text: 'Compare compact electric espresso grinders', href: '/grinder/best-compact-electric-espresso-grinders/' },
    { text: 'Plan the budget for a first espresso setup', href: '/guide/first-espresso-setup-budget/' },
  ],
};
