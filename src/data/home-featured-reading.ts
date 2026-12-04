export interface FeaturedRead {
  path: string;
  title: string;
  description: string;
}

export const homeMachineGuides: FeaturedRead[] = [
  {
    path: '/guide/espresso-machine-types/',
    title: 'Which type of espresso machine fits your morning?',
    description: 'Follow a shot from beans to cup on a manual lever, a semi-automatic, a one-touch machine and a capsule brewer.',
  },
  {
    path: '/guide/is-an-espresso-machine-worth-it/',
    title: 'Would you use an espresso machine every day?',
    description: 'Count the café drinks you’d actually replace, then consider the weekday grinding, milk prep and cleanup.',
  },
  {
    path: '/guide/first-espresso-setup-budget/',
    title: 'How much should you spend on your first setup?',
    description: 'Two worked budgets show what’s left for the machine once you’ve accounted for the grinder, beans and tools.',
  },
];

export const homeCoffeeArticles: FeaturedRead[] = [
  {
    path: '/guide/latte-at-home/',
    title: 'How to make a latte at home',
    description: 'Start with a double shot and a steam wand, or try the stovetop version with a moka pot and a whisk.',
  },
  {
    path: '/guide/nordic-style-coffee/',
    title: 'What makes a coffee Nordic-style?',
    description: 'How a lighter roast brings out the origin of a bean, and what to change if your cup tastes sour.',
  },
  {
    path: '/coffee-beans/best-chocolate-forward-espresso-beans/',
    title: 'The best espresso beans for chocolate notes',
    description: 'Three blends with roaster tasting notes ranging from milk chocolate and fruit to baking chocolate and orange zest.',
  },
  {
    path: '/coffee-beans/best-pour-over-coffee-beans-by-flavor/',
    title: 'Choose pour-over beans by flavor',
    description: 'Compare bright, balanced and darker coffees, each with a roaster’s recipe for your first pour.',
  },
  {
    path: '/coffee-beans/best-coffee-beans-for-cold-brew/',
    title: 'Which beans work best for cold brew?',
    description: 'Pick between a fruit-led blend to drink black and a darker roast for a glass with milk.',
  },
];
