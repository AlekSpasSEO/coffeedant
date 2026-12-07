import { prepareBeanComparisons, writeBeanStaticFallback } from './bean-comparison-assets.mjs';
import { appendFile, mkdir, readFile, readdir, rename, rmdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { composeArticle, renderPair } from '../src/lib/comparison-article.mjs';
import { pairs, pairPath, pairFromSlug, comparisonUpdated, grinderPairPath, grinderComparisonRoot } from '../src/lib/comparison-paths.mjs';

export async function readModels(directory) {
  const assets=path.join(directory,'comparison-assets');
  const names=(await readdir(assets)).filter(f=>f.endsWith('.json')).sort();
  return Promise.all(names.map(async f=>JSON.parse(await readFile(path.join(assets,f),'utf8'))));
}
export async function prepareComparisons(directory) {
  const assets=path.join(directory,'comparison-assets');
  await rename(path.join(assets,'article-shell','index.html'),path.join(assets,'shell.txt'));
  await rmdir(path.join(assets,'article-shell'));
  const models=await readModels(directory);
  if(models.length<2)throw new Error('Comparison directory requires at least two researched machines.');
  const ids=new Set(models.map(m=>m.id));
  const locations=new Set();
  const entries=[];
  for(const [a,b] of pairs(models)) {
    const url=pairPath(a.id,b.id);
    const slug=url.split('/')[2];
    const resolved=pairFromSlug(slug,ids);
    if(locations.has(url)||!resolved||!resolved.includes(a.id)||!resolved.includes(b.id)) throw new Error('Ambiguous comparison '+url);
    locations.add(url);
    const lastmod=comparisonUpdated(a,b);
    entries.push('<url><loc>https://coffeedant.com'+url+'</loc>'+(lastmod?'<lastmod>'+lastmod+'</lastmod>':'')+'</url>');
  }
  const grinderDirs = await readdir(path.join(directory,grinderComparisonRoot,'machines'),{withFileTypes:true});
  const grinderIds = grinderDirs.filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  const reverseRules = [];
  for (const [a,b] of pairs(grinderIds)) {
    const url = grinderPairPath(a,b);
    entries.push('<url><loc>https://coffeedant.com'+url+'</loc></url>');
    reverseRules.push(grinderComparisonRoot+b+'-'+a+'/ '+url+' 301');
  }
  await appendFile(path.join(directory,'_redirects'),'\n'+reverseRules.join('\n')+'\n');
  entries.push(...await prepareBeanComparisons(directory));
  await writeFile(path.join(directory,'sitemap-comparisons.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.join('\n')+'\n</urlset>\n');
  console.log('Comparisons: '+models.length+' espresso machines, '+grinderIds.length+' grinders, plus coffee beans; '+entries.length+' canonical articles.');
}
export default function comparisonAssets() {
  return {name:'coffeedant-comparison-assets',hooks:{'astro:build:done':async({dir})=>prepareComparisons(fileURLToPath(dir))}};
}
// GitHub Pages has no Functions runtime. Emit its fully rendered HTML only after SEO and localization.
export async function writeStaticFallback(directory,base='/coffeedant/') {
  const shell=await readFile(path.join(directory,'comparison-assets','shell.txt'),'utf8');
  const models=await readModels(directory);
  const pending=[];
  for(const [a,b] of pairs(models)){
    const file=path.join(directory,pairPath(a.id,b.id),'index.html');
    pending.push((async()=>{await mkdir(path.dirname(file),{recursive:true});await writeFile(file,composeArticle(shell,renderPair(a,b,base)));})());
    if(pending.length===30){await Promise.all(pending);pending.length=0;}
  }
  await Promise.all(pending);
  await writeBeanStaticFallback(directory,base);
}
if(process.argv[1] && fileURLToPath(import.meta.url)===path.resolve(process.argv[1]) && process.env.CF_PAGES!=='1' && (process.env.COFFEEDANT_EDITION??'us')==='us') {
  await writeStaticFallback(path.resolve('dist'));
}
