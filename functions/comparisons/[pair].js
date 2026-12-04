import manifest from '../../src/data/commercial-machine-manifest.json';
import { assetRoot, pairFromSlug, pairPath } from '../../src/lib/comparison-paths.mjs';
import { composeArticle,renderPair } from '../../src/lib/comparison-article.mjs';

const ids=new Set(manifest.models.map(m=>m.id));
export async function onRequest({request,params,env,next}) {
  const pair=pairFromSlug(params.pair,ids);
  if(!pair) return next();
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  const url=new URL(request.url);
  const asset=name=>env.ASSETS.fetch(new URL(assetRoot+name,url));
  const [l,r,shell]=await Promise.all([asset(pair[0]+'.json'),asset(pair[1]+'.json'),asset('shell.txt')]);
  if(!l.ok||!r.ok||!([l,r].every(res=>res.headers.get('Content-Type')?.includes('application/json')))) return next();
  const [a,b]=await Promise.all([l.json(),r.json()]);
  if(a.id!==pair[0]||b.id!==pair[1]) return next();
  const canonical=pairPath(a.id,b.id);
  if(url.pathname!==canonical) {url.pathname=canonical;return Response.redirect(url.href,308);}
  if(!shell.ok)throw new Error('Missing comparison article shell');
  const headers={'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=0, must-revalidate','X-Content-Type-Options':'nosniff'};
  return new Response(request.method==='HEAD'?null:composeArticle(await shell.text(),renderPair(a,b)),{headers});
}
