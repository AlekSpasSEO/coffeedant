import { editorialComparisons, modelDetails } from '../data/comparison-editorial.mjs';
import { comparisonModelNotes } from '../data/comparison-model-notes.mjs';

const normalize = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const pairKey = (a,b) => [a,b].sort().join('/');
const editorial = new Map(editorialComparisons.map(entry => [pairKey(...entry.ids),entry]));

// Keep different measurements separate, particularly electrical load vs. the outlet a kitchen needs.
const fields = [
  ['Coffee input', /^(capsules?|capsule format|standard input|coffee input|coffee formats|bean input)$/],
  ['Milk preparation', /^(milk( system| handling| texture| steaming| frothing| preparation| workflow| option| input| path| and pairing)?|steam wand|frothing system)$/],
  ['Grinder', /^(grind(er|ing)( system| setup| type| and (dose|inputs|puck))?|built in grinder|integrated grinder)$/],
  ['Brewing and steaming', /^brew (and )?steam$/],
  ['Heating system', /^(heat(ing|er)?( system| design| technology)?|heat source|water heating|boilers?( type| system| configuration| layout)?|thermal system|brew heat)$/],
  ['Steam heating', /^steam heat$/],
  ['Pressure source', /^(pressure source|operation)$/],
  ['Drink sizes', /^(drink sizes|cup sizes|brew sizes|cup volumes|largest supported format|serving buttons|drink buttons|coffee buttons)$/],
  ['Drink menu', /^(drinks?|drink (library|menu|scope|formats|system|serving)|main drinks|recipes|coffee choices|one touch menu|fresh bean menu|menu)$/],
  ['Cold drinks', /^(cold coffee|cold drink method|cold option)$/],
  ['Temperature control', /^(temperature( control| adjustment| settings)?|brew temperature|pid)$/],
  ['Puck preparation', /^(puck preparation|preparation|tamping|dose and tamp|dose assistance)$/],
  ['Portafilter', /^portafilter( size| diameter)?$/],
  ['Baskets', /^(baskets?|included baskets|basket system|filters)$/],
  ['User profiles', /^(profiles|personalization)$/],
  ['Water tank', /^(water tank( capacity)?|tank( capacity)?|reservoir( capacity)?|water capacity)$/],
  ['Interface', /^(interface|display|control(s| path)?)$/],
  ['Bean handling', /^(bean handling|bean hopper)$/],
  ['Dimensions', /^(dimensions( w d h)?|official dimensions|assembled size|size|body size us|footprint)$/],
  ['Weight', /^(official )?weight$/],
  ['Maintenance', /^(care|owner care|water care)$/],
  ['Buying condition', /^(lifecycle|market status|current market)$/],
  ['Reviewed version', /^(generation|model generation|model family|exact us model|model reviewed|us model family)$/],
];
const keyOrder = [
  'Coffee input','Milk preparation','Brewing and steaming','Grinder','Heating system','Pressure source',
  'Puck preparation','Drink menu','Drink sizes','Cold drinks','Temperature control','User profiles',
  'Bean handling','Interface','Portafilter','Baskets','Counter depth','Dimensions','Milk cleanup',
];
const ignoredFact = /^(?:exact |excluded |scope$|model\b|machine type$|reviewed identity$|price\b|current official part|dealer reference|current market|service boundary|buying condition|independent limit)/;
const valueMap = new WeakMap();
function modelFacts(model) {
  if (valueMap.has(model)) return valueMap.get(model);
  const map = new Map();
  for (const {label,value} of model.facts) {
    const key = normalize(label);
    let field = fields.find(([,re]) => re.test(key))?.[0];
    if (/^(power|power supply|voltage|wattage|us electrical listing|electrical (record|requirements))$/.test(key)) {
      if (/\b(circuit|plug|outlet|nema)\b/i.test(value)) field = 'Electrical connection';
      else if (/\d\s*(?:watts?|W)\b/i.test(value)) field = 'Power rating';
      else field = 'Electrical details';
    }
    if (/^(brew system|brewing system)$/.test(key) && /heat.exchange|thermoblock|thermocoil|boiler/i.test(value)) field = 'Heating system';
    if (!field && !ignoredFact.test(key) && !/price|retail|reference|uncertainty/i.test(key)) field = label;
    if (field && !map.has(field)) map.set(field,value);
  }
  if (!map.has('Grinder') && model.grinder) map.set('Grinder',model.grinder);
  if (!map.has('Reviewed version') && model.sku) map.set('Reviewed version',model.sku);
  for (const [field,value] of Object.entries(modelDetails[model.id] || {})) map.set(field,value);
  valueMap.set(model,map);
  return map;
}

export function comparisonRows(a,b) {
  const left = modelFacts(a), right = modelFacts(b);
  const rows = [['Machine type',a.category,b.category],['Workflow',a.workflow,b.workflow]];
  const curated = [...Object.keys(modelDetails[a.id] || {}),...Object.keys(modelDetails[b.id] || {})];
  const mapped = fields.map(([label]) => label);
  const standard = new Set([...keyOrder,...curated,...mapped,'Electrical connection','Power rating','Electrical details']);
  const shared = [...left.keys()].filter(label => right.has(label) && !standard.has(label) && !['Workflow','Machine type'].includes(label));
  for (const label of [...standard,...shared]) {
    const x = left.get(label), y = right.get(label);
    if (x || y) rows.push([label,x,y]);
  }
  return rows.filter(([,x,y]) => x || y);
}

function workflow(model) {
  const type = (model.category || '').toLowerCase();
  if (model.brewClass === 'travel' || /portable espresso/.test(type)) return 'travel';
  if (model.brewClass === 'commercial' || model.workflow === 'Commercial espresso') return 'commercial';
  if (model.brewClass === 'combo' || /combination.*coffee|coffee.*combination/.test(type)) return 'combo';
  if (model.brewClass === 'capsule' || model.workflow === 'Capsule brewing') return 'capsule';
  if (/lever/.test(type) || model.workflow === 'Manual espresso') return 'lever';
  if (model.brewClass === 'automatic' || model.workflow === 'One-touch bean-to-cup') return 'automatic';
  if (model.brewClass === 'integrated' || model.workflow === 'Guided espresso') return 'integrated';
  if (model.brewClass === 'separate' || model.workflow === 'Hands-on espresso') return 'separate';
  return '';
}

const routines = {
  travel: 'pack a portable brewer for espresso away from the kitchen',
  commercial: 'set up an espresso station for commercial service',
  combo: 'make drip coffee and espresso from one station',
  capsule: 'brew from compatible capsules',
  lever: 'control extraction with a lever',
  automatic: 'grind and brew whole beans at the touch of a button',
  integrated: 'prepare espresso with a grinder built into the machine',
  separate: 'prepare espresso with your own choice of grinder',
};

const buyerFit = model => model.fit || model.verdict || model.strengths?.[0] || model.category;
function milkStyle(value = '') {
  const text = normalize(value);
  if (!text || /no (built in |integrated )?(milk|steam)|separate (milk )?frother|without (a )?(steam|frother)/.test(text)) return '';
  if (/manual.*auto aerat|auto aerat.*manual/.test(text)) return 'manual';
  if (/\b(auto|automatic|hands free|autofroth|one touch|lattecrema|lattego)\b/.test(text)) return 'automatic';
  if (/\bmanual\b|hand steam|hand textur/.test(text)) return 'manual';
  return '';
}

const questions = {
  'Coffee input': 'What will you brew with most often?',
  'Milk preparation': 'How do you want to prepare milk each morning?',
  'Brewing and steaming': 'How many milk drinks will you make in the same session?',
  'Grinder': 'Which grinder setup suits your counter and the beans you buy?',
  'Heating system': 'How will the heating system fit your brew-and-steam routine?',
  'Pressure source': 'How do you want to build pressure for the shot?',
  'Puck preparation': 'How much of the dosing and tamping do you want to do yourself?',
  'Drink menu': 'Which drinks will you actually make each week?',
  'Drink sizes': 'Which machine fills the cups you use?',
  'Cold drinks': 'How often will you use a dedicated cold-drink setting?',
  'Temperature control': 'How much control do you want over brew temperature?',
  'User profiles': 'How many people want to save a different drink?',
  'Bean handling': 'How often will you change the beans?',
  'Interface': 'Which controls will you want to use before your first coffee?',
  'Portafilter': 'Which portafilter works with the setup you already have?',
  'Baskets': 'Which basket suits the way you grind and prepare your coffee?',
  'Dimensions': 'How much counter space can you give the machine?',
};
function keyRows(rows, keys) {
  const byName = new Map(rows.map(r => [r[0],r]));
  return keys.map(key => byName.get(key)).filter(Boolean);
}
function modelNote(model) {
  const note = comparisonModelNotes[model.id];
  return note ? `The ${model.name} ${note}.` : buyerFit(model);
}
function dailyRoutine(model) {
  const note = comparisonModelNotes[model.id];
  return note ? note[0].toUpperCase() + note.slice(1) + '.' : buyerFit(model);
}
function directDecision(a,b,rows) {
  const x = workflow(a), y = workflow(b);
  if (x && y && x !== y) {
    return `Choose the ${a.name} if you want to ${routines[x]}. Choose the ${b.name} if you want to ${routines[y]}.`;
  }
  const milk = rows.find(([label]) => label === 'Milk preparation');
  if (milk) {
    const styles = milk.slice(1).map(milkStyle);
    if (styles.includes('automatic') && styles.includes('manual')) {
      const automatic = styles[0] === 'automatic' ? a : b;
      const manual = automatic === a ? b : a;
      return `The ${automatic.name} can froth milk automatically. Choose the ${manual.name} if you prefer to handle the milk yourself with its manual frother.`;
    }
  }
  const field = rows.find(([label,x,y]) => questions[label] && x && y && normalize(x) !== normalize(y));
  const prompt = field ? questions[field[0]] + ' ' : '';
  return prompt + modelNote(a) + ' ' + modelNote(b);
}

export function getPairDecision(a,b,rows = comparisonRows(a,b)) {
  const entry = editorial.get(pairKey(a.id,b.id));
  const reversed = entry?.ids[0] === b.id;
  const candidates = entry ? keyRows(rows,entry.keys) : keyRows(rows,keyOrder);
  const featured = candidates.filter(([,left,right]) => left && right && (entry || normalize(left) !== normalize(right))).slice(0,3);
  if (featured.length < 2) featured.push(['Daily routine',dailyRoutine(a),dailyRoutine(b)]);
  if (featured.length < 2 && a.caution && b.caution && normalize(a.caution) !== normalize(b.caution)) {
    featured.push(['Buying considerations',a.caution,b.caution]);
  }
  const summary = entry?.summary || directDecision(a,b,featured);
  return {
    summary,
    left: entry?.choices?.[reversed ? 1 : 0] || buyerFit(a),
    right: entry?.choices?.[reversed ? 0 : 1] || buyerFit(b),
    rows: featured,
  };
}
