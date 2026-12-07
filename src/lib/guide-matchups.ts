import { guideShortlists } from '../data/guide-shortlists';
import { comparisonModels } from './comparison-catalog';
import { pairPath } from './comparison-paths.mjs';

type Matchup = [left: string, right: string, question: string];

const selections: Record<string, Matchup[]> = {
  'cheap-budget-under-500': [
    ['breville-bambino', 'delonghi-ecp3420', 'How much of the budget should go toward easier milk?'],
    ['flair-classic', 'rok-espresso-gc', 'Which manual press fits your morning?'],
  ],
  small: [
    ['breville-bambino', 'lelit-anna', 'Which narrow machine suits your drinks?'],
    ['profitec-go', 'ascaso-steel-uno', 'Which machine fits the space beside your grinder?'],
  ],
  beginners: [
    ['breville-bambino', 'breville-barista-express-bes870xl', 'Do you already own an espresso grinder?'],
    ['gaggia-classic-evo', 'delonghi-magnifica-evo', 'How much of the work do you want to do yourself?'],
  ],
  'prosumer-under-1000': [
    ['gaggia-classic-evo', 'rancilio-silvia', 'Which traditional single boiler suits your routine?'],
    ['lelit-anna', 'flair-58', 'Do you want temperature control or direct control of pressure?'],
  ],
  'built-in-grinder': [
    ['breville-barista-pro-bes878', 'breville-barista-express-impress-bes876', 'Do you want help tamping every dose?'],
    ['delonghi-magnifica-evo', 'jura-e8', 'Which one-touch machine would you prefer to clean?'],
  ],
  'without-grinder': [
    ['breville-bambino', 'gaggia-classic-evo', 'Is automatic milk or a traditional portafilter more useful?'],
    ['profitec-go', 'lelit-elizabeth', 'How often do you pull shots while steaming milk?'],
  ],
  'single-boiler': [
    ['gaggia-classic-evo', 'rancilio-silvia', 'Which thermostat-controlled machine suits your milk routine?'],
    ['profitec-go', 'ecm-classika-pid-flow-control', 'Will you use flow control as well as the PID?'],
  ],
  superautomatic: [
    ['delonghi-magnifica-evo', 'jura-e8', 'Would you rather rinse the brew unit yourself or use cleaning programs?'],
    ['philips-5400-lattego', 'gaggia-accademia-ri9781-01', 'Do you want a simple milk carafe or a steam wand as well?'],
  ],
  'best-bean-switching-superautomatic-espresso-machines': [
    ['delonghi-rivelia-exam44055b', 'ninja-autobarista-pro-ae1051', 'What else do you want to brew when you switch beans?'],
  ],
  'best-espresso-machines-for-americanos': [
    ['delonghi-rivelia-exam44055b', 'ninja-luxe-cafe-pro-es701', 'Would you rather press one button or handle the portafilter?'],
    ['ninja-luxe-cafe-pro-es701', 'breville-oracle-dual-boiler-bes995', 'Do you also want drip coffee or more espresso control?'],
  ],
  'best-espresso-machines-for-back-to-back-milk-drinks': [
    ['lelit-elizabeth', 'breville-oracle-dual-boiler-bes995', 'Who will grind, tamp and steam the second latte?'],
  ],
  'best-espresso-machines-for-espresso-drip-cold-coffee': [
    ['ninja-luxe-cafe-premier-es601', 'ninja-luxe-cafe-pro-es701', 'Will the hot-water outlet and lever tamper earn their space?'],
  ],
  'best-manual-espresso-makers-no-plug': [
    ['flair-classic', '9barista-mk2', 'Would you rather press a lever or brew on the stove?'],
  ],
};

const byPath = new Map(comparisonModels.map(model => [model.path, model.id]));

export function guideMatchups(guidePath: string) {
  const guide = guideShortlists[guidePath];
  if (!guide) return [];
  const slug = guidePath.split('/').filter(Boolean).at(-1)!;
  const picks = new Map(guide.picks.map(pick => [pick.path, pick]));
  return selections[slug].map(([leftSlug, rightSlug, question]) => {
    const left = picks.get('/espresso-machine/' + leftSlug + '/');
    const right = picks.get('/espresso-machine/' + rightSlug + '/');
    if (!left || !right) throw new Error('Guide matchup does not match the shortlist on ' + guidePath + ': ' + leftSlug + ' / ' + rightSlug);
    const leftId = byPath.get(left.path);
    const rightId = byPath.get(right.path);
    const anchor = 'compare-' + leftSlug + '-and-' + rightSlug;
    return { left, right, question, anchor, href: leftId && rightId ? pairPath(leftId, rightId) : null };
  });
}
