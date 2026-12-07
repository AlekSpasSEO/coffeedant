// US reference prices in cents. Keep the item, price and provenance together so
// an estimate always adds up to the parts the reader sees.
export const budgetGear = {
  grinder: { label: 'Espresso grinder', model: 'Baratza Encore ESP', cents: 15996, source: 'https://www.baratza.com/en-us/product/zcg495' },
  scale: { label: 'Scale', model: 'Flair Brew Scale', cents: 4900, source: 'https://flairespresso.com/products/flair-brew-scale' },
  kettle: { label: 'Kettle', model: 'Hamilton Beach 1 L, 40998', cents: 2499, source: 'https://hamiltonbeach.com/1-liter-stainless-steel-electric-kettle-40998' },
  pitcher: { label: 'Milk pitcher', model: 'De’Longhi DLSC060', cents: 1995, source: 'https://www.delonghi.com/en-us/p/coffee-accessories-milk-frothing-pitcher--stainless-steel-12-oz---dlsc060/DLSC060.html' },
  frother: { label: 'Milk frother', model: 'Subminimal NanoFoamer V2', cents: 4495, source: 'https://flairespresso.com/products/nanofoamer-v2-lithium' },
};
export type GearKey = keyof typeof budgetGear;
export interface BudgetMachine {
  cents: number;
  date: string;
  source: string;
  sourceLabel: string;
  gear: GearKey[];
  milkGear?: GearKey;
  basket: string;
}
export const budgetMachines: Record<string, BudgetMachine> = {
  '/espresso-machine/breville-bambino/': {
    cents: 39995, date: 'Dec 7, 2026', source: 'https://www.breville.com/en-us/product/BES500', sourceLabel: 'Breville US',
    gear: ['grinder', 'scale'], basket: 'A dual-wall basket takes suitable preground coffee. A steam wand and milk jug come in the box.',
  },
  '/espresso-machine/delonghi-ecp3420/': {
    cents: 17899, date: 'Dec 7, 2026', source: 'https://www.officedepot.com/a/products/631283/DeLonghi-15-Bar-Pump-Espresso-And/', sourceLabel: 'Office Depot',
    gear: ['grinder', 'scale'], milkGear: 'pitcher', basket: 'Use suitable preground coffee in the pressurized basket or an ESE pod to start without a grinder. For milk, add a pitcher if you need one.',
  },
  '/espresso-machine/flair-classic/': {
    cents: 15900, date: 'Dec 7, 2026', source: 'https://flairespresso.com/products/the-flair-classic', sourceLabel: 'Flair US',
    gear: ['grinder', 'scale', 'kettle'], milkGear: 'frother', basket: 'The flow-control basket works with suitable preground coffee. The bottomless basket needs fine grind adjustment. For milk, the optional frother needs separately warmed milk.',
  },
  '/espresso-machine/rok-espresso-gc/': {
    cents: 25900, date: 'Dec 7, 2026', source: 'https://us.rok.coffee/products/espressogc-black', sourceLabel: 'ROK US',
    gear: ['grinder', 'scale', 'kettle'], basket: 'The Smartshot basket accepts preground coffee. Use the standard basket for dialing in. A hand frother is included for separately warmed milk.',
  },
};

export function setupTotalCents(reviewPath: string, owned: readonly string[] = []): number {
  const machine = budgetMachines[reviewPath];
  return machine.gear.reduce((total, part) => total + (owned.includes(part) ? 0 : budgetGear[part].cents), machine.cents);
}

export function starterTotalCents(reviewPath: string): number {
  return setupTotalCents(reviewPath);
}

// Width, depth and height in inches. US retailers publish inches for the
// Bambino and Anna. Convert the millimetre specs for the GO and Steel once.
export interface CounterFit {
  inches: [number, number, number];
  access: string;
  source: string;
  sourceLabel: string;
}

export const compactMachines: Record<string, CounterFit> = {
  '/espresso-machine/breville-bambino/': {
    inches: [7.7, 12.6, 11.8], access: 'Leave space above the rear tank to lift it, or pull the machine forward to refill. Retailer measurements vary from Breville’s US listing. Check the exact finish for a tight fit.',
    source: 'https://www.seattlecoffeegear.com/products/breville-the-bambino-plus-espresso-machine', sourceLabel: 'Seattle Coffee Gear · BES500',
  },
  '/espresso-machine/profitec-go/': {
    inches: [210 / 25.4, 338 / 25.4, 381 / 25.4], access: 'The original CM500001 manual specifies 16.1 in deep with the portafilter fitted. Leave room above the rear water tank to open the cover.',
    source: 'https://profitec-espresso.com/media/pages/produkte/go/2d6c2c0c60-1656685960/ba_go.pdf', sourceLabel: 'Profitec · original GO manual',
  },
  '/espresso-machine/lelit-anna/': {
    inches: [9, 15, 13.5], access: 'The reservoir lifts out through the top. The side window shows the water level. Keep the window and steam knob accessible.',
    source: 'https://www.williams-sonoma.com/products/lelit-anna-manual-espresso-machine/', sourceLabel: 'Williams Sonoma · US PESAN06',
  },
  '/espresso-machine/ascaso-steel-uno/': {
    inches: [270 / 25.4, 315 / 25.4, 360 / 25.4], access: 'The removable tank slides out at the side. Allow working room there and check the handle depth with the portafilter locked in.',
    source: 'https://ascaso.com/en/steel/', sourceLabel: 'Ascaso · Steel chassis specifications',
  },
};
