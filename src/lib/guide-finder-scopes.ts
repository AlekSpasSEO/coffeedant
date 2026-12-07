import { guideShortlists } from '../data/guide-shortlists';
import { budgetGear, budgetMachines, compactMachines, starterTotalCents } from '../data/guide-pilot-evidence';

export type GuideFinderScope = {
  id: string;
  label: string;
  paths: string[];
  priceCeiling?: number;
  starterPrices?: Record<string, { machine: number; setupCents: number; gearCents: Record<string, number>; date: string }>;
  dimensions?: Record<string, [number, number, number]>;
  references?: Record<string, { usd: number; label: string; source: string; model?: string; description?: string; stockNote?: string }>;
};

const machinePriceCeilings: Record<string, number> = {
  'cheap-budget-under-500': 500,
  'prosumer-under-1000': 1000,
};

// Serialize just the guide labels and shortlisted routes for the browser.
export const guideFinderScopes = Object.fromEntries(
  Object.entries(guideShortlists).map(([path, guide]) => {
    const id = path.split('/').filter(Boolean).at(-1)!;
    const scope: GuideFinderScope = {
      id, label: guide.label, paths: guide.picks.map(pick => pick.path),
      priceCeiling: machinePriceCeilings[id],
    };
    if (id === 'cheap-budget-under-500') {
      scope.starterPrices = Object.fromEntries(scope.paths.map(path => {
        const machine = budgetMachines[path];
        const gearCents = Object.fromEntries(machine.gear.map(key => [key, budgetGear[key].cents]));
        return [path, { machine: machine.cents / 100, setupCents: starterTotalCents(path), gearCents, date: machine.date }];
      }));
    }
    if (id === 'small') {
      scope.dimensions = Object.fromEntries(scope.paths.map(path => [path, compactMachines[path].inches]));
    }
    if (id === 'prosumer-under-1000') {
      scope.references = {
        '/espresso-machine/lelit-anna/': {
          usd: 599.95, label: '$599.95 regular US price · Lelit listed out of stock Dec 7, 2026',
          source: 'https://www.lelit.com/en-us/product/anna-pesan06', model: 'Anna PESAN06 (US)',
          description: 'The US Anna has PID temperature control and a pressure gauge. The linked review covers the related European PL41TEM. Check the 120 V PESAN06 listing for its US package.',
          stockNote: 'Listed out of stock at Lelit US on Dec 7',
        },
        '/espresso-machine/rancilio-silvia/': {
          usd: 920, label: '$920 US brushed stainless · Dec 7, 2026',
          source: 'https://www.wholelattelove.com/products/rancilio-silvia-espresso-machine',
        },
      };
    }
    return [id, scope];
  }),
) as Record<string, GuideFinderScope>;

export function finderScopeForPath(path: string) {
  const id = path.split('/').filter(Boolean).at(-1) ?? '';
  return Object.hasOwn(guideFinderScopes, id) ? guideFinderScopes[id] : undefined;
}
