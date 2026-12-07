import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {parse} from 'parse5';
import {journalRedirects,rewriteJournalHref} from './migrate-journal-links.mjs';
import {guides as practicalGuides} from '../src/data/home-espresso-guides/index.mjs';
const walk=n=>[n,...(n.childNodes??[]).flatMap(walk)];
const attr=(n,key)=>n?.attrs?.find(a=>a.name===key)?.value;
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes??[]).map(text).join(' ');
const hasClass=(n,c)=>(attr(n,'class')??'').split(/\s+/).includes(c);
const output=route=>path.join('dist',route.replace(/^\//,''),'index.html');
const read=route=>walk(parse(fs.readFileSync(output(route),'utf8')));
const graph=nodes=>nodes.filter(n=>n.tagName==='script'&&attr(n,'type')==='application/ld+json').flatMap(n=>{const v=JSON.parse(text(n));return v['@graph']??[v];});
const canonical=nodes=>attr(nodes.find(n=>n.tagName==='link'&&attr(n,'rel')==='canonical'),'href');
const routeOf=url=>new URL(url,'https://coffeedant.com').pathname.replace(/^\/coffeedant/,'');
const site = 'https://coffeedant.com';
const migration = JSON.parse(fs.readFileSync('src/data/journal-route-migration.json', 'utf8'));
const journal = read('/journal/');
const guides = read('/guides/');
const journalCards = journal.filter(node => hasClass(node, 'journal-card'));
const guideResults = guides.find(node => attr(node, 'id') === 'guide-results');
assert.ok(guideResults, 'Guide directory');
const directoryLinks = walk(guideResults).filter(node => attr(node, 'data-entry') !== undefined)
  .map(node => node.childNodes.find(child => child.tagName === 'a'));
const historicRoutes = ['istanbul-coffeehouses', 'coffeehouse-public-life', 'coffee-colonial-world', 'kopi-luwak', 'robusta-reconsidered', 'decaf-renaissance', 'fermentation-frontier'].map(slug => '/journal/' + slug + '/');
const dispatchDir = 'src/data/journal-dispatches';
const dispatches = new Map(fs.readdirSync(dispatchDir).filter(file => file.endsWith('.json')).map(file => {
 const record = JSON.parse(fs.readFileSync(path.join(dispatchDir, file), 'utf8'));
 return [`/journal/${record.id}/`, record];
}));
const editorialRoutes = [...historicRoutes, ...dispatches.keys()];
const homeRoutes = ['is-an-espresso-machine-worth-it', 'latte-at-home', 'first-espresso-setup-budget', 'do-you-need-an-espresso-grinder', 'espresso-machine-types'].map(slug => '/guide/' + slug + '/');
const movedRoutes = Object.values(migration.practical);
const enrichedArticles = new Set(Object.values(migration.blogs));
const brewingRoutes = new Map(practicalGuides.filter(guide => guide.brewingMethod).map(guide => ['/guide/' + guide.slug + '/', guide]));
const guideRoutes = [...homeRoutes, ...brewingRoutes.keys(), ...movedRoutes];
const sorted = values => [...values].sort();
assert.equal(enrichedArticles.size, 7);
assert.equal(movedRoutes.length, 10);
assert.equal(dispatches.size, 10);
assert.equal(journalCards.length, editorialRoutes.length);
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const rankingRoutes = [
  ...Object.values(migration.guides),
  ...sitemapUrls.map(routeOf).filter(route => /^\/(?:coffee-beans|espresso-machine|grinder)\/best-[^/]+\/$/.test(route))
];
assert.ok(rankingRoutes.length >= 29, 'Directory retains the established category buying guides');
const indexedRoutes = [...guideRoutes, ...rankingRoutes];
assert.equal(directoryLinks.length, indexedRoutes.length, 'Directory has all practical articles and category buying guides');
const guideSections = guides.find(node => node.tagName === 'main').childNodes.filter(node => node.tagName === 'section');
assert.deepEqual(guideSections.map(node => attr(node, 'aria-labelledby')), ['guides-title', 'top-guides-title', 'directory-title']);
const featuredLinks = walk(guideSections[1]).filter(node => node.tagName === 'h3')
  .map(heading => routeOf(attr(walk(heading).find(node => node.tagName === 'a'), 'href')));
assert.equal(new Set(featuredLinks).size, 3, 'Three distinct featured guides');
assert.ok(featuredLinks.every(route => indexedRoutes.includes(route)), 'Each featured guide belongs to the directory');
const topics = ['', 'espresso-machines', 'grinders', 'coffee-beans', 'brewing-methods'];
const controls = guides.filter(node => node.tagName === 'button' && attr(node, 'data-topic') !== undefined);
assert.deepEqual(controls.map(node => attr(node, 'data-topic')), topics);
assert.ok(guides.some(node => attr(node, 'id') === 'guide-search' && attr(node, 'aria-controls') === 'guide-results'));
assert.equal(canonical(journal), site + '/journal/');
assert.equal(canonical(guides), site + '/guides/');
assert.ok(sitemapUrls.includes(site + '/guides/') && !sitemapUrls.includes(site + '/guide/'));
assert.equal(journal.filter(node => attr(node, 'data-reader')).length, 0);
assert.equal(graph(journal).find(node => node['@type'] === 'ItemList')?.numberOfItems, editorialRoutes.length);
assert.equal(graph(journal).filter(node => node['@type'] === 'Article').length, 0);
assert.deepEqual(sorted(journalCards.map(card => routeOf(attr(card, 'href')))), sorted(editorialRoutes));
assert.deepEqual(sorted(directoryLinks.map(link => routeOf(attr(link, 'href')))), sorted(indexedRoutes));
for (const [hub, routes] of [[journal, editorialRoutes], [guides, indexedRoutes]]) {
  const collection = graph(hub).find(node => node['@type'] === 'CollectionPage');
  assert.ok(collection, 'Hub collection schema');
  assert.deepEqual(sorted(collection.hasPart.map(part => routeOf(part.url ?? part['@id']))), sorted(routes));
}
for (const card of journalCards) {
  const img = walk(card).find(node => node.tagName === 'img');
  const src = attr(img, 'src');
  assert.ok(src && attr(img, 'alt'), 'Library card image');
  if (!/^https:\/\//.test(src)) assert.ok(fs.existsSync(path.join('dist', routeOf(src))), 'Missing thumbnail: ' + src);
}
const media=JSON.parse(fs.readFileSync('src/data/journal-existing-media.json','utf8'));
const redirects=fs.readFileSync('public/_redirects','utf8').split(/\r?\n/).filter(l=>l&&!l.startsWith('#')).map(l=>l.trim().split(/\s+/));
assert.equal(new Set(sitemapUrls).size,sitemapUrls.length);
for(const route of [...editorialRoutes, ...guideRoutes]){
 const parent = route.startsWith('/journal/') ? '/journal/' : '/guides/';
 const nodes=read(route);const schema=graph(nodes);const article=schema.find(n=>n['@type']==='Article');
 const main=nodes.find(n=>n.tagName==='main');assert.ok(main);const content=walk(main);
 assert.equal(canonical(nodes),`https://coffeedant.com${route}`);
 assert.equal(content.filter(n=>n.tagName==='h1').length,1,`${route}: single article heading`);
 assert.ok(article,`${route}: article schema missing`);assert.equal(article.mainEntityOfPage,`https://coffeedant.com${route}`);
 assert.ok(sitemapUrls.includes(`https://coffeedant.com${route}`));
 const ids=nodes.map(n=>attr(n,'id')).filter(Boolean);assert.equal(new Set(ids).size,ids.length,`${route}: unique IDs`);
 for(const n of nodes.filter(n=>n.tagName==='a'))assert.equal(rewriteJournalHref(attr(n,'href')),attr(n,'href'),`${route}: obsolete internal link`);
 for(const button of content.filter(n=>attr(n,'data-chapter')))assert.ok(ids.includes(attr(button,'data-chapter')));
 assert.ok(schema.some(node => node['@type'] === 'BreadcrumbList' && node.itemListElement.some(item => item.item === site + parent)), route + ': breadcrumb links to its library');
 if (dispatches.has(route)) {
  const record = dispatches.get(route);
  assert.equal(content.filter(node => attr(node, 'data-dispatch') === record.id).length, 1);
  assert.equal(article.datePublished, record.date);
  assert.deepEqual(article.citation, record.sources.map(source => source.url));
  assert.ok(new Set(article.citation).size >= 3, route + ': distinct research sources');
  const sections = content.filter(node => hasClass(node, 'reader-section'));
  assert.equal(sections.length, record.sections.length);
  for (const chapter of record.sections) {
   assert.ok(chapter.evidence.length && chapter.evidence.every(number => record.sources[number - 1]), route + ': chapter evidence');
  }
  for (const link of record.related) assert.ok(fs.existsSync(output(link.path)), route + ': related page ' + link.path);
  assert.ok(fs.existsSync(path.join('dist', record.photo.src)), route + ': credited cover image');
 } else if (brewingRoutes.has(route)) {
  const guide = brewingRoutes.get(route);
  assert.equal(article.datePublished, guide.published);
  assert.deepEqual(article.citation, guide.sources.map(source => source.href));
  assert.ok(content.some(node => hasClass(node, 'eg-steps')), route + ': ordered preparation');
  assert.ok(content.some(node => node.tagName === 'table'), route + ': quantities or troubleshooting');
  assert.ok(fs.existsSync(path.join('dist', guide.image.src)), route + ': credited cover image');
  assert.ok(content.some(node => attr(node, 'href') === guide.image.sourceUrl));
  for (const link of guide.related) assert.ok(fs.existsSync(output(link.href)), route + ': related guide ' + link.href);
 } else if (homeRoutes.includes(route)) {
  assert.ok(content.some(node => hasClass(node, 'eg-body')), route + ': modern guide layout');
  assert.ok(content.some(node => attr(node, 'data-guide-video')), route + ': video lesson retained');
  assert.ok(content.some(node => hasClass(node, 'eg-faq')), route + ': reader questions');
 } else if(!enrichedArticles.has(route)){
  const reader=content.find(n=>attr(n,'data-reader'));assert.ok(reader);assert.equal(attr(reader,'hidden'),undefined,`${route}: article must be visible without JavaScript`);
  assert.equal(content.filter(n=>attr(n,'data-reader')).length,1);
  const id=attr(reader,'data-reader'),records=media[id];assert.ok(records);
  const sections=content.filter(n=>hasClass(n,'reader-section'));assert.equal(sections.length,6);
  assert.ok(sections.map(text).join(' ').split(/\s+/).filter(Boolean).length>=900,`${route}: longform text retained`);
  assert.equal(content.filter(n=>n.tagName==='table').length,1);assert.ok(content.some(n=>attr(n,'data-visual')));assert.ok(content.some(n=>hasClass(n,'reader-faq')));
  assert.equal(content.filter(n=>attr(n,'data-existing-photo')!==undefined).length,2);
  for(const photo of records.images){assert.ok(photo.credit&&photo.caption&&photo.alt&&photo.sourceUrl&&photo.licenseUrl);assert.ok(fs.existsSync(path.join('dist',photo.src)));}
  assert.match(records.video.id,/^[A-Za-z0-9_-]{11}$/);assert.ok(content.some(n=>attr(n,'data-journal-video')===records.video.id));assert.ok(content.some(n=>n.tagName==='a'&&attr(n,'href')===records.video.watchUrl));
  assert.equal(schema.filter(n=>n['@type']==='VideoObject').length,id==='dark-roast-americano'?2:1);
  assert.equal(article.associatedMedia.length,2);
  assert.ok(content.filter(n=>n.tagName==='a'&&/^https:/.test(attr(n,'href')??'')).length>=4);
 }else{
  assert.ok(content.some(n=>hasClass(n,'article-guide')),`${route}: existing article layout retained`);
  assert.ok(text(main).split(/\s+/).filter(Boolean).length>4000,`${route}: full guide retained`);
  assert.equal(content.filter(n=>attr(n,'data-journal-guide-evidence')!==undefined).length,1);
  assert.equal(content.filter(n=>attr(n,'data-technique-schematic')).length,1);
  assert.equal(content.filter(n=>attr(n,'data-guide-photo')!==undefined).length,2);
  assert.ok(content.some(n=>attr(n,'data-owner-feedback')!==undefined));
  for(const feedback of content.filter(n=>attr(n,'data-owner-feedback')!==undefined))assert.ok(article.citation.includes(attr(feedback,'data-source-url')));
 }
 for(const img of content.filter(n=>n.tagName==='img'&&(attr(n,'src')??'').includes('/journal/'))){assert.ok(attr(img,'alt'));const src=attr(img,'src').replace(/^\/coffeedant\//,'/').replace(/^\//,'');assert.ok(fs.existsSync(path.join('dist',src)));}
}
for(const [oldRoute,newRoute] of Object.entries(journalRedirects)){
 assert.ok(fs.existsSync(output(newRoute)), oldRoute + ': redirect destination built');
 assert.equal(canonical(read(newRoute)), site + newRoute, oldRoute + ': redirect lands on final canonical');
 assert.ok(redirects.some(([from,to,status])=>from===oldRoute&&to===newRoute&&status==='301'),`${oldRoute}: permanent redirect missing`);
 assert.ok(redirects.some(([from,to,status])=>from===oldRoute.slice(0,-1)&&to===newRoute&&status==='301'),`${oldRoute}: slashless redirect missing`);
 assert.ok(!sitemapUrls.includes(`https://coffeedant.com${oldRoute}`),`${oldRoute}: obsolete sitemap entry`);
 const nodes=read(oldRoute);const refresh=nodes.find(n=>n.tagName==='meta'&&attr(n,'http-equiv')==='refresh');assert.ok(attr(refresh,'content').endsWith(newRoute));assert.ok(nodes.some(n=>n.tagName==='meta'&&attr(n,'name')==='robots'&&attr(n,'content')==='noindex'));
}
for(const [from,to,status] of redirects){if(status==='301')assert.ok(!journalRedirects[to],`${from}: Journal redirect chain`);}
const homepage = read('/');
const journalFeature = homepage.find(node => hasClass(node, 'journal-home-entry'));
assert.ok(journalFeature, 'Homepage Journal section');
const featureLinks = walk(journalFeature).filter(node => node.tagName === 'a');
assert.ok(featureLinks.some(link => attr(link, 'data-journal-home-link') !== undefined && routeOf(attr(link, 'href')) === '/journal/'));
const featuredArticles = featureLinks.filter(link => editorialRoutes.includes(routeOf(attr(link, 'href'))));
assert.equal(featuredArticles.length, 3, 'Homepage features three editorial stories');
assert.equal(new Set(featuredArticles.map(link => attr(link, 'href'))).size, 3, 'Each story has a distinct destination');
for (const link of featuredArticles) {
  const route = routeOf(attr(link, 'href'));
  const card = walk(link);
  const title = card.find(node => node.tagName === 'h3');
  assert.ok(title && text(title).trim(), route + ': homepage card title');
  const articleTitle = read(route).find(node => node.tagName === 'h1');
  assert.equal(text(title).trim(), text(articleTitle).trim(), route + ': card matches article title');
  assert.ok(card.some(node => node.tagName === 'p' && text(node).trim()), route + ': homepage card description');
  const image = card.find(node => node.tagName === 'img');
  assert.ok(attr(image, 'alt') && attr(image, 'src'), route + ': homepage card image');
  assert.ok(fs.existsSync(path.join('dist', routeOf(attr(image, 'src')))), route + ': card image is built');
}
assert.equal(homepage.filter(n=>attr(n,'data-reader')).length,0);
assert.equal(Object.keys(migration.guides).length, 8, 'Eight equipment roundups remain in their product category');
const systems=JSON.parse(fs.readFileSync('src/data/buying-guide-schematic-evidence.json','utf8'));
const owners=JSON.parse(fs.readFileSync('src/data/buying-guide-owner-evidence.json','utf8'));
assert.equal(Object.keys(systems).length,19);assert.equal(owners.products.length,19);
for(const route of Object.values(migration.guides)){
 assert.match(route,/^\/espresso-machine\/[a-z0-9-]+\/$/);const nodes=read(route),content=walk(nodes.find(n=>n.tagName==='main'));assert.equal(canonical(nodes),`https://coffeedant.com${route}`);assert.equal(content.filter(n=>n.tagName==='h1').length,1);assert.ok(!nodes.some(n=>n.tagName==='meta'&&attr(n,'http-equiv')==='refresh'));
 const cards=content.filter(n=>attr(n,'data-guide-product'));assert.equal(cards.length,4);
 assert.equal(content.filter(n=>attr(n,'data-product-schematic')).length,4);assert.equal(content.filter(n=>attr(n,'data-guide-photo')!==undefined).length,4);
 const ids=nodes.map(n=>attr(n,'id')).filter(Boolean);assert.equal(new Set(ids).size,ids.length);
 assert.ok(sitemapUrls.includes(`https://coffeedant.com${route}`));assert.ok(!redirects.some(([from])=>from===route));
 const schema=graph(nodes),article=schema.find(n=>n['@type']==='Article');assert.equal(article.mainEntityOfPage,`https://coffeedant.com${route}`);
 for(const card of cards){const product=attr(card,'data-guide-product');assert.ok(systems[product]);assert.ok(walk(card).some(n=>attr(n,'data-owner-feedback')!==undefined));assert.ok(walk(card).some(n=>n.tagName==='a'&&attr(n,'href')===systems[product].officialSourceURL));}
 for(const image of content.filter(n=>n.tagName==='img'&&!/^https:\/\//.test(attr(n,'src')??''))){const source=(attr(image,'src')??'').replace(/^\/coffeedant\//,'/').replace(/^\//,'');assert.ok(fs.existsSync(path.join('dist',source)),source);}
 for(const feedback of content.filter(n=>attr(n,'data-owner-feedback')!==undefined))assert.ok(article.citation.includes(attr(feedback,'data-source-url')));
}
console.log(`Journal and guide validation passed for ${editorialRoutes.length} editorials, the guide directory, article media, reader evidence, canonicals, aliases and the sitemap.`);
