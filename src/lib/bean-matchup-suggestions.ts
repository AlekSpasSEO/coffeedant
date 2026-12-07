import { areBeanAlternatives, beanAffinity } from './bean-comparison-decisions.mjs';
import { beanPairPath } from './comparison-paths.mjs';

export interface BeanTraits {
  id: string; name: string; brand: string; roast: string;
  methods: string[]; flavors: string[]; caffeine: string; alternativeIds?: string[];
}
interface Feature { left: string; right: string; question: string }
export interface BeanLink { left: string; right: string; label: string; path: string; question: string }

export function selectBeanPairs(
  candidates: BeanTraits[], features: readonly Feature[], limit: number, guideShortlist = false,
): BeanLink[] {
  const byId = new Map(candidates.map(bean => [bean.id,bean]));
  const links = new Map<string,BeanLink>();
  const add = (a: BeanTraits, b: BeanTraits, question = '') => {
    const path = beanPairPath(a.id,b.id);
    if (!links.has(path)) links.set(path,{left:a.id,right:b.id,label:a.name+' vs '+b.name,path,question});
  };
  for (const {left,right,question} of features) {
    const a = byId.get(left);
    const b = byId.get(right);
    if (a && b) add(a,b,question);
  }
  if (links.size >= limit) return [...links.values()].slice(0,limit);
  const ranked: Array<{a:BeanTraits; b:BeanTraits; score:number}> = [];
  for (let i = 0; i < candidates.length; i++) {
    const a = candidates[i];
    for (const b of candidates.slice(i+1)) {
      if (areBeanAlternatives(a,b) || (guideShortlist && a.caffeine === b.caffeine)) {
        ranked.push({a,b,score:beanAffinity(a,b)});
      }
    }
  }
  ranked.sort((x,y) => y.score-x.score || x.a.id.localeCompare(y.a.id) || x.b.id.localeCompare(y.b.id));
  for (const {a,b} of ranked) {
    add(a,b);
    if (links.size >= limit) break;
  }
  return [...links.values()];
}
