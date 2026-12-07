import { featuredBeanDecisions } from '../data/bean-comparison-features.mjs';

const roastScale = ['Light roast', 'Medium-light roast', 'Medium roast', 'Medium-dark roast', 'Dark roast'];
const shared = (left, right) => left.filter(value => right.includes(value));
const roastDistance = (a, b) => {
  const first = roastScale.indexOf(a.roast);
  const second = roastScale.indexOf(b.roast);
  return first < 0 || second < 0 ? Infinity : Math.abs(first - second);
};
const namedAlternative = (a, b) =>
  a.alternativeIds?.includes(b.id) || b.alternativeIds?.includes(a.id);
const featuredPair = (a, b) => featuredBeanDecisions.find(pair =>
  (pair.left === a.id && pair.right === b.id) || (pair.right === a.id && pair.left === b.id));

// A buyer choosing decaf or half-caff needs another bag in the same category.
// A guide can document a useful contrast even when the two roasts are far apart.
export function areBeanAlternatives(a, b) {
  if (a.id === b.id || a.caffeine !== b.caffeine) return false;
  // Two half-caff blends with similar flavor notes remain useful alternatives
  // when their documented recipes target different brewers.
  if (!shared(a.methods, b.methods).length) return a.caffeine === 'Half-caff' && shared(a.flavors, b.flavors).length > 0;
  return Boolean(featuredPair(a, b) || roastDistance(a, b) <= 1 ||
    shared(a.flavors, b.flavors).length || namedAlternative(a, b));
}

export function beanAffinity(a, b) {
  if (a.id === b.id) return -Infinity;
  if (featuredPair(a, b)) return 1000;
  const methods = shared(a.methods, b.methods).length;
  const flavors = shared(a.flavors, b.flavors).length;
  const roast = roastDistance(a, b);
  return (a.caffeine === b.caffeine ? 100 : 0)
    + (methods ? 24 + 12 * methods / Math.max(a.methods.length, b.methods.length) : 0)
    + (flavors ? 12 + 8 * flavors / Math.max(a.flavors.length, b.flavors.length) : 0)
    + (Number.isFinite(roast) ? Math.max(0, 16 - 5 * roast) : 0)
    + (namedAlternative(a, b) ? 16 : 0) + (a.brand === b.brand ? 2 : 0);
}

const brews = {
  'Espresso machine': 'espresso', 'Superautomatic': 'a bean-to-cup machine',
  'Drip coffee maker': 'automatic drip', 'Pour-over': 'pour-over',
  'French press': 'French press', 'Moka pot': 'a moka pot', 'AeroPress': 'AeroPress', 'Cold brew': 'cold brew',
};
const caffeineDescription = {'Decaf': 'decaf', 'Half-caff': 'half-caff', 'Regular': 'regular coffee'};
function brewList(methods) {
  return methods.slice(0, 2).map(method => brews[method] ?? method).join(' and ');
}
function noteList(model) {
  const words = model.notes.replace(/[.]$/, '').split(/ · |, /);
  if (!words[0]) return '';
  if (!/^(?:Earl Grey|[A-Z]{2})/.test(words[0])) words[0] = words[0][0].toLowerCase() + words[0].slice(1);
  const last = words.pop();
  return words.length ? words.join(', ') + (/ and /.test(last) ? ', ' : ' and ') + last : last;
}
function flavorBrief(model) {
  return model.notes ? model.brand + ' lists ' + noteList(model) + ' for ' + model.coffee + '.' : '';
}
function comparisonSummary(a, b) {
  const overlap = shared(a.methods, b.methods);
  let choice;
  if (a.caffeine !== b.caffeine) {
    choice = a.coffee + ' is ' + caffeineDescription[a.caffeine] + ' and ' + b.coffee + ' is ' + caffeineDescription[b.caffeine] + '.';
  } else if (overlap.length) {
    choice = 'Both coffees suit ' + brewList(overlap) + '.';
    if (roastDistance(a, b) > 0 && Number.isFinite(roastDistance(a, b))) {
      const lighter = roastScale.indexOf(a.roast) < roastScale.indexOf(b.roast) ? a : b;
      choice += ' For the lighter roast, start with ' + lighter.coffee + '.';
    }
  } else if (a.methods.length && b.methods.length) {
    choice = 'The reviews point to different brewers. Start with ' + a.coffee + ' for ' + brewList(a.methods) +
      ' or ' + b.coffee + ' for ' + brewList(b.methods) + '.';
  } else {
    choice = 'Start with the flavor profile that fits the coffee you already enjoy.';
  }
  if (a.brand === b.brand && a.notes && b.notes) {
    return choice + ' ' + a.brand + ' lists ' + noteList(a) + ' for ' + a.coffee + ', and ' + noteList(b) + ' for ' + b.coffee + '.';
  }
  return [choice, flavorBrief(a), flavorBrief(b)].filter(Boolean).join(' ');
}

export function getBeanDecision(a, b) {
  const feature = featuredPair(a, b);
  const value = (s) => s || 'Not specified in the review';
  const row = (label, key) => [label, value(a[key]), value(b[key])];
  const rows = [
    row('Roast', 'roastDetail'), row('Roaster tasting notes', 'notes'),
    ['Brew methods covered', value(a.methods.join(', ')), value(b.methods.join(', '))],
  ];
  const caffeine = row('Caffeine', 'caffeine');
  if (a.caffeine !== b.caffeine) rows.unshift(caffeine);
  const fullRows = [...rows];
  if (a.caffeine === b.caffeine) fullRows.push(caffeine);
  for (const [label, key] of [['Origin in the review','origin'],['Process in the review','process'],
    ['Decaffeination','decafProcess'],['Brew starting point','recipe']]) {
    if (a[key] || b[key]) fullRows.push(row(label, key));
  }
  const forward = feature?.left === a.id;
  return {
    summary: feature?.summary ?? (a.id < b.id ? comparisonSummary(a, b) : comparisonSummary(b, a)),
    left: feature ? (forward ? feature.leftFit : feature.rightFit) : a.recommendation,
    right: feature ? (forward ? feature.rightFit : feature.leftFit) : b.recommendation,
    rows, fullRows,
  };
}
