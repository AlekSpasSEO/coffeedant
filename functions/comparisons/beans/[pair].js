import manifest from '../../../src/data/bean-review-manifest.json';
import { assetRoot, beanPairPath, pairFromSlug } from '../../../src/lib/comparison-paths.mjs';
import { composeArticle, renderBeanPair } from '../../../src/lib/comparison-article.mjs';
import { getBeanDecision } from '../../../src/lib/bean-comparison-decisions.mjs';

const ids = new Set(manifest.map(review => review.slug.split('/').at(-2)));
const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'public, max-age=0, must-revalidate',
  'X-Content-Type-Options': 'nosniff',
};

export async function onRequest({ request, params, env, next }) {
  const pair = pairFromSlug(params.pair, ids);
  if (!pair) return next();
  if (!['GET','HEAD'].includes(request.method)) {
    return new Response(null, {status:405, headers:{Allow:'GET, HEAD'}});
  }
  const url = new URL(request.url);
  const canonical = beanPairPath(...pair);
  if (url.pathname !== canonical) {
    url.pathname = canonical;
    return Response.redirect(url.href, 308);
  }
  const asset = file => env.ASSETS.fetch(new URL(assetRoot + 'beans/' + file, url));
  const [left, right, shell] = await Promise.all([asset(pair[0]+'.json'),asset(pair[1]+'.json'),asset('shell.txt')]);
  if (![left,right].every(response => response.ok && response.headers.get('Content-Type')?.includes('application/json'))) return next();
  if (!shell.ok) throw new Error('Missing bean comparison shell');
  const [a,b] = await Promise.all([left.json(),right.json()]);
  if (a.id !== pair[0] || b.id !== pair[1]) return next();
  if (request.method === 'HEAD') return new Response(null, {headers});
  const html = composeArticle(await shell.text(), renderBeanPair(a, b, '/', getBeanDecision));
  return new Response(html, {headers});
}
