// Each decision is based on two picks from the named Coffeedant buying guide.
// Flavor descriptions and recipe claims come from the roaster records in the two full reviews.
export const featuredBeanDecisions = [
  {
    left: 'counter-culture-hologram', right: 'counter-culture-big-trouble',
    guide: 'best-coffee-beans-for-superautomatic-machines',
    question: 'Fruit and milk chocolate or caramel and nuts in a bean-to-cup machine?',
    summary: 'Both make sense for a superautomatic. If you keep the hopper filled with one coffee, the decision is which flavor you want in the next dozen cups. Counter Culture describes Hologram as fruity and syrupy with milk chocolate, and Big Trouble as caramel, nutty and round.',
    leftFit: 'Try Hologram for a medium roast with fruit alongside the chocolate. Its blend changes with the roast date, so check the bag when buying it again.',
    rightFit: 'Pick Big Trouble for a medium-dark house coffee with caramel and nut notes, especially if a fruit-led shot divides the household.',
  },
  {
    left: 'counter-culture-fast-forward', right: 'stumptown-holler-mountain',
    guide: 'best-coffee-beans-for-automatic-drip',
    question: 'Which medium roast would you serve by the pot?',
    summary: 'Both are medium roasts that fit an automatic drip brewer. Counter Culture describes Fast Forward as nutty, sweet and creamy. Stumptown puts citrus and berry jam alongside caramel in Holler Mountain and provides a drip recipe for the first pot.',
    leftFit: 'Choose Fast Forward for a shared breakfast carafe when nuts and sweetness are the flavors people agree on. The blend components rotate with the harvest.',
    rightFit: 'Choose Holler Mountain for a fruit accent in a black drip coffee. Stumptown’s starting point is 28 g of coffee to 475 ml of water with a medium-coarse grind.',
  },
  {
    left: 'onyx-geometry', right: 'onyx-southern-weather',
    guide: 'best-coffee-beans-for-aeropress',
    question: 'A floral light roast or a chocolate-led AeroPress cup?',
    summary: 'Geometry is the lighter choice for an AeroPress drinker who likes berries and tea-like aromatics. Southern Weather moves toward milk chocolate and candied walnut while keeping a plum and citrus accent. Those are Onyx’s descriptions of the two blends.',
    leftFit: 'Start with Geometry if Earl Grey and honeysuckle sound good in a black coffee. Its light profile also gives you a fruit-led option for pour-over.',
    rightFit: 'Start with Southern Weather if you want chocolate and nuts alongside the fruit. Onyx places this blend at the moderate point on its own roast scale.',
  },
  {
    left: 'blue-bottle-three-africas', right: 'blue-bottle-giant-steps',
    guide: 'best-coffee-beans-for-cold-brew',
    question: 'Cold brew served black or poured over milk?',
    summary: 'For cold brew you drink black, Three Africas is the fruit-led medium roast. For a batch you take with milk, Giant Steps gives you the darker option. Blue Bottle lists blueberry and lemon zest for Three Africas, and cocoa and toasted marshmallow for Giant Steps.',
    leftFit: 'Pick Three Africas if you want fruit in the chilled cup and also brew hot pour-over. Blue Bottle’s medium roast carries golden-raisin and citrus notes.',
    rightFit: 'Pick Giant Steps when your usual glass includes milk or cream. Its dark roast and graham-cracker note also make it a candidate for a hot French press.',
  },
  {
    left: 'counter-culture-slow-motion-decaf', right: 'stumptown-trapper-creek-decaf',
    guide: 'best-decaf-coffee-beans-by-brew-method',
    question: 'Molasses and cocoa or a citrus accent in decaf espresso?',
    summary: 'Both are medium-roast decafs with cocoa in the roaster’s notes. Slow Motion takes the molasses direction. Trapper Creek adds citrus and graham, with separate Stumptown starting recipes for drip and espresso.',
    leftFit: 'Choose Slow Motion if cocoa and molasses are what you want in your evening shot. Counter Culture names Swiss Water processing unless the current lot states otherwise.',
    rightFit: 'Choose Trapper Creek if you want a little citrus or one decaf for a shot today and a drip pot tomorrow. Stumptown identifies the Swiss Water process for this blend.',
  },
  {
    left: 'blue-bottle-hayes-valley-espresso', right: 'onyx-monarch',
    guide: 'best-chocolate-forward-espresso-beans',
    question: 'A short chocolate-led shot or a larger milk drink?',
    summary: 'Hayes Valley is the dark espresso to start with for a short shot. Blue Bottle lists baking chocolate, orange zest and brown sugar. Monarch is built for a larger milk drink, with dark chocolate, molasses and dried berries in Onyx’s description.',
    leftFit: 'Choose Hayes Valley if you usually drink your shot straight or add only a little milk. Its baking-chocolate and orange-zest brief gives you a specific target when dialing in.',
    rightFit: 'Choose Monarch for lattes where you want chocolate and a dark-fruit accent to carry through the milk. Onyx positions it as a developed espresso blend for that routine.',
  },
];
