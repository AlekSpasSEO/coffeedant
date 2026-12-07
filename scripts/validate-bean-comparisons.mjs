import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { readBeanModels } from './bean-comparison-assets.mjs';
import { beanComparisonRoot, beanDirectory, beanPairPath, pairs } from '../src/lib/comparison-paths.mjs';
import { composeArticle, renderBeanPair } from '../src/lib/comparison-article.mjs';
import { getBeanDecision } from '../src/lib/bean-comparison-decisions.mjs';

export async function validateBeanComparisons({directory, base, root, beanUrls}) {
  const read = route => readFile(path.join(directory,route),'utf8');
  const page = route => read(path.join(route,'index.html'));
  const href = route => 'href="' + base + route.slice(1) + '"';
  const models = await readBeanModels(directory);
  const manifest = JSON.parse(await readFile('src/data/bean-review-manifest.json','utf8'));
  assert.deepEqual(new Set(models.map(m => m.path)), new Set(manifest.map(review => review.slug)), 'Every reviewed coffee can be compared');
  assert.equal(beanUrls.size,models.length*(models.length-1)/2,'One comparison per unordered pair of reviewed coffees');
  const hub = await page('/comparisons/');
  const shelf = hub.match(/<section[^>]*id="bean-comparisons"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  const features = new Set([...shelf.matchAll(/<a\b[^>]*href="([^"]+)"/g)]
    .map(match => '/'+match[1].slice(base.length)).filter(route => beanUrls.has(root+route)));
  assert(features.size >= 3, 'The main comparison hub features distinct coffee decisions');
  const [beanHub,finder,shell] = await Promise.all([page(beanComparisonRoot),page('/coffee-beans/'),read('comparison-assets/beans/shell.txt')]);
  const guideDirs = (await readdir(path.join(directory,'coffee-beans'),{withFileTypes:true})).filter(entry=>entry.isDirectory() && entry.name.startsWith('best-'));
  const guides = await Promise.all(guideDirs.map(entry=>page('/coffee-beans/'+entry.name+'/')));
  const documents = new Map();
  for (const model of models) {
    const [review,index] = await Promise.all([page(model.path),page(beanDirectory(model.id))]);
    assert(review.includes(href(beanDirectory(model.id))),model.name+' review links to its directory');
    assert(beanHub.includes(href(beanDirectory(model.id))),model.name+' in the coffee directory');
    if(model.image && !/^https?:/.test(model.image.url)) await access(path.join(directory,model.image.url));
    documents.set(model.id,{review,index});
  }

  for (const [a,b] of pairs(models)) {
    const route=beanPairPath(a.id,b.id), link=href(route);
    assert(beanUrls.has(root+route),route+' in comparison sitemap');
    for (const id of [a.id,b.id]) {
      const {review,index}=documents.get(id);
      assert(index.includes(link) && review.includes(link),route+' reachable from '+id+' review and directory');
    }
    const decision = getBeanDecision(a,b), reverse = getBeanDecision(b,a);
    assert(decision.summary && decision.left && decision.right && decision.left!==decision.right, route+' has two buying recommendations');
    assert.deepEqual([reverse.left,reverse.right],[decision.right,decision.left],route+' verdicts correspond to their coffees in both orders');
    assert(decision.rows.length >= 3 && decision.rows.every(row=>row[1] && row[2]),route+' has paired roast, flavor and brewing facts');
    const {head,body} = renderBeanPair(a,b,base,getBeanDecision);
    assert(head.includes('rel="canonical" href="'+root+route+'"'),route+' canonical');
    assert(body.includes(href(a.path)) && body.includes(href(b.path)),route+' links back to both reviews');
    assert(body.includes(href(beanDirectory(a.id)+'#choose-beans')) && body.includes(href(beanDirectory(b.id)+'#choose-beans')),route+' swap actions retain a coffee');
    assert(body.includes('cmp-cell-model') && body.includes('<table role="table">'),route+' has labeled values on small screens');
    if(features.has(route)){
      assert([beanHub,finder].every(doc=>doc.includes(link)),route+' on the bean hub and finder');
      assert(guides.some(doc=>doc.includes(link)),route+' linked in a published buying guide');
    }
    if(base!=='/') assert((await page(route)).includes('href="'+root+route+'"'),route+' is mirrored on the static host');
  }

  const {outputFiles} = await build({entryPoints:['functions/comparisons/beans/[pair].js'],bundle:true,platform:'browser',format:'esm',write:false});
  const {onRequest} = await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'));
  const byFile=new Map(models.map(m=>[m.id+'.json',m]));
  const env={ASSETS:{fetch:async url=>{
    const file=new URL(url).pathname.split('/').at(-1);
    if (file==='shell.txt') return new Response(shell);
    return byFile.has(file) ? Response.json(byFile.get(file)) : new Response(null,{status:404});
  }}};
  const [a,b]=models.slice(0,2).sort((a,b)=>a.id.localeCompare(b.id,'en'));
  const route=beanPairPath(a.id,b.id);
  const invoke=(route,method='GET')=>onRequest({params:{pair:route.split('?')[0].split('/').filter(Boolean).at(-1)},env,
    request:new Request(root+route,{method}),next:()=>new Response('Not found',{status:404})});
  const response=await invoke(route);
  assert.equal(response.status,200);
  assert.equal(await response.text(),composeArticle(shell,renderBeanPair(a,b,'/',getBeanDecision)));
  const slug = route.split('/').at(-2);
  const reversed = a.id+'-'+b.id===slug ? b.id+'-'+a.id : a.id+'-'+b.id;
  assert.equal((await invoke(beanComparisonRoot+reversed+'/?brew=espresso')).headers.get('Location'),root+route+'?brew=espresso');
  assert.equal((await invoke(route.slice(0,-1))).status,308);
  assert.equal(await (await invoke(route,'HEAD')).text(),'');
  assert.equal((await invoke(route,'POST')).status,405);
  assert.equal((await invoke(beanComparisonRoot+a.id+'-'+a.id+'/')).status,404);
  assert.equal((await invoke(beanComparisonRoot+'unknown-coffee/')).status,404);
  return {coffees:models.length,beanPairs:beanUrls.size,featuredBeanPairs:features.size};
}
