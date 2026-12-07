import { beanFeatured, beanModels } from './bean-comparisons';
import { areBeanAlternatives } from './bean-comparison-decisions.mjs';
import { beanPairPath } from './comparison-paths.mjs';
import type { BeanLink } from './bean-matchup-suggestions';

const byId = new Map(beanModels.map(bean => [bean.id,bean]));
const recommended = new Set(beanFeatured.map(({left,right}) => beanPairPath(left,right)));
// A nomination from either bag creates a direct link on both full reviews.
for (const bean of beanModels) {
  const close = bean.rivals.map(rival => byId.get(rival.id))
    .filter(other => other && areBeanAlternatives(bean,other)).slice(0,2);
  for (const other of close) if (other) recommended.add(beanPairPath(bean.id,other.id));
}
export function reviewBeanLinks(id: string): BeanLink[] {
  const bean = byId.get(id);
  if (!bean) return [];
  const peers = new Set([
    ...beanFeatured.filter(pair => pair.left === id || pair.right === id)
      .map(pair => pair.left === id ? pair.right : pair.left),
    ...bean.rivals.map(rival => rival.id),
    ...byId.keys(),
  ]);
  return [...peers].flatMap(peer => {
    const other = byId.get(peer);
    if (!other || peer === id) return [];
    const path = beanPairPath(id,peer);
    if (!recommended.has(path)) return [];
    const feature = beanFeatured.find(pair => beanPairPath(pair.left,pair.right) === path);
    return [{left:id,right:peer,label:bean.name+' vs '+other.name,path,question:feature?.question ?? ''}];
  });
}
