export const finderBudgetBands = [
  { id: 'under-500', label: 'Under $500', min: 0, max: 500 },
  { id: '500-999', label: '$500–$999', min: 500, max: 1000 },
  { id: '1000-1999', label: '$1,000–$1,999', min: 1000, max: 2000 },
  { id: '2000-2999', label: '$2,000–$2,999', min: 2000, max: 3000 },
  { id: '3000-4999', label: '$3,000–$4,999', min: 3000, max: 5000 },
  { id: '5000-plus', label: '$5,000+', min: 5000, max: Infinity },
];

export function matchesFinderBudget(price, bandId, inclusiveGuideCeiling) {
  if (!bandId || bandId === 'any') return true;
  const band = finderBudgetBands.find(({ id }) => id === bandId);
  return Boolean(band && Number.isFinite(price) && price > 0 && price >= band.min
    && (price < band.max || (price === band.max && price === inclusiveGuideCeiling)));
}

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const counterAxes = ['width', 'depth', 'height'];

export function counterInches(value) {
  const inches = Number(value);
  return Number.isFinite(inches) && inches > 0 ? inches : null;
}

export function reusableGear(selection) {
  const keys = Array.isArray(selection) ? selection : String(selection ?? '').split(',');
  return ['grinder', 'scale', 'kettle'].filter(key => keys.includes(key));
}

export function guideFinderItems(items, scope, basis = 'machine', currency = 'USD', counter = {}, owned = []) {
  if (!scope) return items;
  const matches = [];
  for (const item of items) {
    const sourcePath = item.sourcePath ?? item.path;
    if (!scope.paths.includes(sourcePath)) continue;
    const dimensions = scope.dimensions?.[sourcePath];
    if (dimensions && counterAxes.some((axis, index) => {
      const max = counterInches(counter[axis]);
      return max !== null && dimensions[index] > max;
    })) continue;
    const prices = currency === 'USD' && scope.starterPrices?.[sourcePath];
    const source = scope.references?.[sourcePath];
    const reference = currency === 'USD' && source && (source.model || item.priceUsd == null) ? source : null;
    const saving = prices ? owned.reduce((sum, key) => sum + (prices.gearCents[key] ?? 0), 0) : 0;
    const setup = prices ? (prices.setupCents - saving) / 100 : null;
    const price = prices ? (basis === 'setup' ? setup : prices.machine) : reference?.usd ?? item.priceUsd;
    if (scope.priceCeiling && !(Number.isFinite(price) && price > 0 && price <= scope.priceCeiling)) continue;
    // Milk-capable espresso machines also support straight shots.
    const machine = item.drink === 'milk' ? { ...item, drink: 'mixed' } : item;
    if (prices) {
      matches.push({
        ...machine, priceUsd: prices.machine, guidePrice: true,
        guideSetupUsd: basis === 'setup' ? setup : undefined,
        priceLabel: `${dollars.format(price)} ${basis === 'setup' ? 'whole-bean setup' : 'machine'} · ${prices.date}`,
      });
    } else if (reference) {
      const match = { ...machine, guidePrice: true, guidePriceSource: reference.source, priceUsd: reference.usd, priceCurrency: 'USD', priceLabel: reference.label };
      // The US Anna has its own model code. EU purchase and comparison links
      // belong to the linked EU review, not to this US price observation.
      if (reference.model) Object.assign(match, {
        model: reference.model, description: reference.description, availability: 'limited',
        availabilityLabel: reference.stockNote, amazonHref: '', amazonNote: '', comparisonId: undefined,
      });
      matches.push(match);
    } else matches.push(machine);
  }
  return matches;
}

export function updateGuideFinderUrl(url, scopeId, filters = {}) {
  url.searchParams.set('guide', scopeId);
  for (const name of ['budget', 'drink', 'workflow', ...counterAxes]) {
    const value = filters[name];
    if (value && value !== 'any') url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  if (filters.basis === 'setup') url.searchParams.set('basis', 'setup');
  else url.searchParams.delete('basis');
  if (filters.basis === 'setup' && filters.owned?.length) url.searchParams.set('owned', filters.owned.join(','));
  else url.searchParams.delete('owned');
  return url;
}
