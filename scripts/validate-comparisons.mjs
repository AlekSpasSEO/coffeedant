import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { parse } from 'parse5';
import { validateBeanComparisons } from './validate-bean-comparisons.mjs';
import { beanComparisonRoot } from '../src/lib/comparison-paths.mjs';
import { readModels } from './comparison-assets.mjs';
import { renderPair,composeArticle } from '../src/lib/comparison-article.mjs';
import { pairPath,pairs,pairFromSlug,grinderPairPath,grinderDirectory,grinderComparisonRoot } from '../src/lib/comparison-paths.mjs';
import { comparisonPilots } from '../src/data/comparison-pilots.mjs';
import { comparisonRows, getPairDecision } from '../src/lib/comparison-decisions.mjs';

const directory=path.resolve(process.argv[2]??'dist');
const root='https://coffeedant.com';
const data=path.join(directory,'comparison-assets');
const get=(name)=>readFile(path.join(directory,name),'utf8');
const [models,shell,sitemap,manifest,editions]=await Promise.all([readModels(directory),get('comparison-assets/shell.txt'),get('sitemap-comparisons.xml'),readFile('src/data/commercial-machine-manifest.json','utf8').then(JSON.parse),readFile('src/data/review-drafts/machines.json','utf8').then(JSON.parse)]);
const completed=new Set(editions.map(r=>r.slug));
const expected=manifest.models.filter(m=>m.reviewPath||completed.has(m.draftPath)).map(m=>m.id).sort();
const ids=new Set(models.map(m=>m.id));
assert.deepEqual([...ids].sort(),expected,'Every completed commercial review has comparison evidence');
assert(shell.includes('data-analytics-consent')&&shell.includes('data-analytics-preferences'),'Consent UI and footer control');
const comparisonUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1]);
assert.equal(new Set(comparisonUrls).size,comparisonUrls.length,'Unique canonical comparison URLs');
const isGrinderUrl = url => url.startsWith(root+grinderComparisonRoot);
const grinderUrls = new Set(comparisonUrls.filter(isGrinderUrl));
const beanUrls = new Set(comparisonUrls.filter(url=>url.startsWith(root+beanComparisonRoot)));
const locs = new Set(comparisonUrls.filter(url=>!isGrinderUrl(url) && !beanUrls.has(url)));
assert.equal(locs.size,models.length*(models.length-1)/2);
const base=shell.includes('href="/coffeedant/styles/')?'/coffeedant/':'/';
const material=new Map;
const redirectRules = (await get('_redirects')).split(/\r?\n/).map(line => line.trim().split(/\s+/));
const redirectRoutes = new Set(redirectRules
  .filter(([, , status]) => /^30[1278]$/.test(status))
  .map(([source]) => source));
for(const m of models){
  assert(!redirectRoutes.has(m.path), m.id+' review route redirects to another page');
  assert(m.facts.length&&m.verdict&&m.sources.length, m.id+' lacks review evidence or sources');
  assert(new URL(m.offer).searchParams.has('tag'),m.id+' affiliate tag');
  const review = await get(path.join(m.path,'index.html'));
  assert(review.includes('href="'+base+'comparisons/machines/'+m.id+'/"'),m.id+' review links to its comparison directory');
  for(const film of m.videos){
    assert(/^[a-zA-Z0-9_-]{11}$/.test(film.id),m.id+' valid video ID');
    if(film.url.startsWith('/'))await access(path.join(directory,film.url,'index.html'));
    else {const watch=new URL(film.url);assert(watch.hostname==='www.youtube.com'&&watch.searchParams.get('v')===film.id,m.id+' attributed exact video');}
  }
  if(m.image && !/^https:/.test(m.image.url))await access(path.join(directory,m.image.url));
  material.set(m.id,await get('comparisons/machines/'+m.id+'/index.html'));
}
for(const [a,b] of pairs(models)){
  const route=pairPath(a.id,b.id);
  assert(locs.has(root+route),route);
  assert.deepEqual(new Set(pairFromSlug(route.split('/')[2],ids)),new Set([a.id,b.id]));
  assert(material.get(a.id).includes('href="'+base+route.slice(1)+'"')&&material.get(b.id).includes('href="'+base+route.slice(1)+'"'),route+' not linked from both indexes');
  const {head,body}=renderPair(a,b,base);
  assert(head.includes('rel="canonical" href="'+root+route+'"'),route+' canonical');
  assert.equal((body.match(/rel="sponsored nofollow noopener"/g)||[]).length,2,route+' purchase links');
  assert.equal((body.match(/When to choose the /g)||[]).length,2,route+' buyer choices');
  assert(body.includes('<table role="table">') && body.includes('Full reviews and sources'),route+' article sections');
  assert(body.includes('id="cmp-differences"') && body.includes('class="cmp-cell-model"'),route+' labeled mobile values');
  assert(body.includes('/machines/'+a.id+'/#choose-machines') && body.includes('/machines/'+b.id+'/#choose-machines'),route+' swap links retain either model');
  const decision = getPairDecision(a,b);
  assert(decision.summary && decision.rows.length >= 2 && decision.rows.every(row => row[1] && row[2]),route+' paired verdict and two-sided key differences');
  const labels = comparisonRows(a,b).map(([label]) => label);
  assert.equal(new Set(labels).size, labels.length, route+' distinct specification fields');
}
const finder = await get('espresso-machine/index.html');
const hub = await get('comparisons/index.html');
const grinderHub = await get('comparisons/grinders/index.html');
const grinderFinder = await get('grinder/index.html');
const grinderIds = (await readdir(path.join(directory,grinderComparisonRoot,'machines'),{withFileTypes:true}))
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
assert(grinderIds.length >= 2, 'Grinder picker contains reviewed models');
assert.equal(grinderUrls.size,grinderIds.length*(grinderIds.length-1)/2, 'One URL per distinct pair of reviewed grinders');
const href = route => 'href="'+base+route.slice(1)+'"';
const grinderReviews = new Map();
const grinderDirectories = new Map();
for (const id of grinderIds) {
  grinderReviews.set(id,await get('grinder/'+id+'/index.html'));
  grinderDirectories.set(id,await get(path.join(grinderDirectory(id),'index.html')));
  assert(grinderReviews.get(id).includes(href(grinderDirectory(id))), id+' review links to all its comparisons');
}
const shelf = hub.match(/<section[^>]*id="grinder-comparisons"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
const featuredRoutes = new Set([...shelf.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
  .map(match => '/'+match[1].slice(base.length)).filter(route => grinderUrls.has(root+route)));
assert(featuredRoutes.size >= 3, 'The main comparison hub features three distinct grinder pairs');
const grinderGuides = await Promise.all((await readdir(path.join(directory,'grinder'),{withFileTypes:true}))
  .filter(entry => entry.isDirectory() && entry.name.startsWith('best-'))
  .map(entry => get('grinder/'+entry.name+'/index.html')));
for (const [a,b] of pairs(grinderIds)) {
  const route = grinderPairPath(a,b);
  assert(grinderUrls.has(root+route), route+' in comparison sitemap');
  const html = await get(path.join(route,'index.html'));
  assert(html.includes('rel="canonical" href="'+root+route+'"'),route+' canonical');
  assert.equal((html.match(/When to choose the /g)||[]).length,2,route+' verdict for each buyer');
  assert(html.includes('class="cmp-cell-model"') && html.includes('<table role="table">'),route+' mobile table labels');
  assert(redirectRules.some(([from,to,code])=>from===grinderComparisonRoot+b+'-'+a+'/' && to===route && code==='301'),route+' reversed pair redirects');
  for (const id of [a,b]) {
    assert(html.includes(href('/grinder/'+id+'/')),route+' links to '+id+' review');
    assert(html.includes(href(grinderDirectory(id)+'#choose-grinders')),route+' can retain '+id+' in picker');
    assert(grinderDirectories.get(id).includes(href(route)),id+' directory includes '+route);
    assert(grinderReviews.get(id).includes(href(route)),id+' full review links to '+route);
  }
  if(featuredRoutes.has(route)) {
    assert([grinderHub,grinderFinder].every(html=>html.includes(href(route))),route+' linked on grinder hub and finder');
    assert(grinderGuides.some(html=>html.includes(href(route))),route+' linked from a relevant grinder buying guide');
  }
}
for (const pilot of comparisonPilots) {
  const href = 'href="' + base + pairPath(pilot.left,pilot.right).slice(1) + '"';
  assert([finder,hub].every(html => html.includes(href)),pilot.left+' pilot on finder and comparison hub');
  for (const id of [pilot.left,pilot.right]) {
    const model = models.find(m => m.id === id);
    assert((await get(path.join(model.path,'index.html'))).includes(href), id+' review links to its featured comparison');
  }
}
const compiledGuides = await build({ entryPoints: ['src/data/guide-shortlists.ts'], format: 'esm', write: false });
const { guideShortlists } = await import('data:text/javascript;base64,' + Buffer.from(compiledGuides.outputFiles[0].text).toString('base64'));
const descendants = node => [node, ...(node.childNodes ?? []).flatMap(descendants)];
const attribute = (node,key) => node.attrs?.find(attr => attr.name === key)?.value;
const linksIn = node => descendants(node).filter(n => n.tagName === 'a');
const forBase = pathname => base + pathname.slice(1);
const reviewsByPath = new Map(models.map(model => [model.path, model]));
for (const [guidePath, guide] of Object.entries(guideShortlists)) {
  const page = descendants(parse(await get(path.join(guidePath,'index.html'))));
  const module = page.find(n => attribute(n, 'id') === 'guide-matchups');
  assert(module, guidePath + ' has an exact-model comparison section');
  const picks = new Set(guide.picks.map(pick => pick.path));
  const main = page.find(n => n.tagName === 'main');
  const ids = new Set(page.map(n => attribute(n, 'id')).filter(Boolean));
  for (const anchor of linksIn(main)) {
    const href = attribute(anchor, 'href');
    if (href?.startsWith('/') && !href.startsWith('//')) {
      assert(href.startsWith(base), guidePath + ' keeps the deployment base in ' + href);
    }
    if (href?.startsWith('#') && href.length > 1) {
      assert(ids.has(href.slice(1)), guidePath + ' has a destination for ' + href);
    }
  }
  const shortlist = page.find(n => attribute(n, 'id') === 'shortlist');
  const cards = descendants(shortlist).map(n => attribute(n, 'data-shortlist-pick')).filter(Boolean);
  assert.deepEqual(new Set(cards), picks, guidePath + ' opens with all editorial picks');
  const finder = page.find(n => attribute(n, 'data-guide-scope'));
  const scope = JSON.parse(attribute(finder, 'data-guide-scope'));
  assert.deepEqual(new Set(scope.paths), picks, guidePath + ' finder keeps the guide selection');
  const shown = new Set();
  const matchups = descendants(module).filter(n => n.tagName === 'article');
  assert(matchups.length >= 1 && matchups.length <= 2, guidePath + ' shows one or two decisions');
  for (const matchup of matchups) {
    const anchors = linksIn(matchup);
    const reviews = anchors.filter(n => attribute(n, 'data-matchup-review') !== undefined)
      .map(n => '/' + attribute(n, 'href').slice(base.length));
    assert.equal(new Set(reviews).size, 2, guidePath + ' compares two distinct reviewed machines');
    assert(reviews.every(review => picks.has(review)), guidePath + ' compares only its shortlisted machines');
    reviews.forEach(review => shown.add(review));
    const [left,right] = reviews.map(p => reviewsByPath.get(p));
    const published = anchors.find(n => attribute(n, 'data-matchup-article') !== undefined);
    if (left && right) {
      const article = pairPath(left.id, right.id);
      assert(published && attribute(published,'href') === forBase(article) && locs.has(root + article), guidePath + ' links to its exact comparison');
    } else {
      assert(!published, guidePath + ' uses an inline comparison for models outside the comparison catalog');
    }
  }
  assert.deepEqual(shown, picks, guidePath + ' includes the entire editorial shortlist');
  assert(linksIn(module).some(n => attribute(n, 'href') === forBase('/comparisons/machines/')), guidePath + ' links to the machine directory');
  for (const review of picks) {
    const reviewNodes = descendants(parse(await get(path.join(review,'index.html'))));
    const backlinks = reviewNodes.find(n => attribute(n, 'data-guide-backlinks') !== undefined);
    assert(backlinks && linksIn(backlinks).some(n => attribute(n, 'href') === forBase(guidePath)), review + ' links back to ' + guidePath);
  }
}
const brandPage = await get('de-longhi/index.html');
const brandPreviews = [...brandPage.matchAll(/<details[^>]*class="cmp-matchup"[^>]*>([\s\S]*?)<\/details>/g)].map(x => x[1]);
assert(brandPreviews.length > 0 && brandPreviews.length <= 3, 'De’Longhi brand has compact pair previews');
for (const preview of brandPreviews) assert(preview.includes('<table>') && preview.includes('Read the full ') && preview.includes('/comparisons/'), 'Brand pair table and full article');
const {outputFiles}=await build({entryPoints:['functions/comparisons/[pair].js'],bundle:true,platform:'browser',format:'esm',write:false});
const {onRequest}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].text).toString('base64'));
const byId=new Map(models.map(m=>[m.id,m]));
const milkDecision = getPairDecision(byId.get('breville-bambino-plus'),byId.get('delonghi-dedica-maestro-plus'));
assert(milkDecision.rows.some(([key,left,right]) => key === 'Milk preparation' && /auto|hands.free/i.test(left) && /auto|hands.free/i.test(right)),
  'both Bambino Plus and Dedica Maestro Plus support automatic steaming');
const env={ASSETS:{fetch:async url=>{
  const file=new URL(url).pathname.split('/').at(-1);
  if(file==='shell.txt')return new Response(shell);
  const value=byId.get(file.replace(/\.json$/,''));
  return value?Response.json(value):new Response(null,{status:404});
}}};
const invoke=(slug,method='GET',slash='/')=>onRequest({request:new Request(root+'/comparisons/'+slug+slash,{method}),params:{pair:slug},env,next:()=>new Response('Site 404',{status:404})});
const [a,b]=models;
const slug=pairPath(a.id,b.id).split('/')[2];
const result=await invoke(slug);
assert.equal(result.status,200);const html=await result.text();
assert.equal(html,composeArticle(shell,renderPair(a,b)));
const tree=parse(html),walk=n=>[n,...(n.childNodes??[]).flatMap(walk)],nodes=walk(tree),attr=(n,k)=>n.attrs?.find(x=>x.name===k)?.value;
const library = walk(parse(hub));
const hasClass = (node, name) => attr(node,'class')?.split(/\s+/).includes(name);
const cards = section => walk(section).filter(node=>hasClass(node,'pair-card')).map(node=>attr(node,'href'));
for (const [category, shelfId, listing] of [
  ['espresso-machine','featured-pairs','comparisons/machines/'],
  ['grinder','grinder-comparisons','comparisons/grinders/'],
  ['coffee-beans','bean-comparisons','comparisons/beans/'],
]) {
  const categoryPage = walk(parse(await get(category+'/index.html')));
  const section = categoryPage.find(node=>attr(node,'id')==='comparisons');
  const source = library.find(node=>attr(node,'id')===shelfId);
  assert(section && source, category+' has a featured comparison section');
  assert.deepEqual(cards(section),cards(source),category+' features only its own pairs in editorial order');
  const browseLink = walk(section).find(node=>hasClass(node,'all-comparisons'));
  assert.equal(browseLink && attr(browseLink,'href'),base+listing,category+' links to its full list');
  const directoryNodes = walk(parse(await get(listing+'index.html')));
  assert.deepEqual(directoryNodes.filter(node=>hasClass(node,'featured-pairs')).map(node=>attr(node,'id')),[shelfId],
    listing+' contains only the requested category');
}
assert.equal(nodes.filter(n=>n.tagName==='h1').length,1);
assert.equal(nodes.filter(n=>n.tagName==='link'&&attr(n,'rel')==='canonical').length,1);
assert.equal(nodes.filter(n=>n.tagName==='main').length,1);
const ld=nodes.filter(n=>n.tagName==='script'&&attr(n,'type')==='application/ld+json').map(n=>JSON.parse(n.childNodes[0].value));
const graph=ld.flatMap(g=>g['@graph']??[g]);
for(const type of ['Organization','WebSite','WebPage','Article','BreadcrumbList'])assert(graph.some(n=>n['@type']===type),type+' entity');
const pageTitle=nodes.find(n=>n.tagName==='title').childNodes[0].value;
for(const attribute of ['og:title','twitter:title'])assert.equal(attr(nodes.find(n=>n.tagName==='meta'&&(attr(n,'name')===attribute||attr(n,'property')===attribute)),'content'),pageTitle);
if(base!=='/') {
  const folders=(await readdir(path.join(directory,'comparisons'),{withFileTypes:true})).filter(f=>f.isDirectory()&&!['machines','grinders','beans'].includes(f.name));
  assert.deepEqual(new Set(folders.map(f=>root+'/comparisons/'+f.name+'/')),locs,'Every GitHub Pages comparison is mirrored');
  const mirror=await get('comparisons/'+slug+'/index.html');
  assert(mirror.includes('href="/coffeedant'+a.path+'"')&&mirror.includes('href="/coffeedant'+b.path+'"'),'Mirror review links use the deployment base');
  assert(mirror.includes('rel="canonical" href="'+root+pairPath(a.id,b.id)+'"'),'Mirror canonical uses production host');
}
assert.equal((await invoke(b.id+'-'+a.id)).headers.get('Location'),root+pairPath(a.id,b.id));
assert.equal((await invoke(slug,'GET','')).status,308);
assert.equal(await (await invoke(slug,'HEAD')).text(),'');
assert.equal((await invoke(slug,'POST')).status,405);
assert.equal((await invoke('unknown-model')).status,404);
assert.equal((await invoke(a.id+'-'+a.id)).status,404);
const beanReport = await validateBeanComparisons({directory,base,root,beanUrls});
console.log(JSON.stringify({...beanReport,models:models.length,pairs:locs.size,grinders:grinderIds.length,grinderPairs:grinderUrls.size,featuredGrinderPairs:featuredRoutes.size,images:models.filter(m=>m.image).length,videos:models.filter(m=>m.videos.length).length,verified:'all pair URLs, source evidence, dual recommendations, tagged offers, directories and Pages Function responses'}));
