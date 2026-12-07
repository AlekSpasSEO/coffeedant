import { mkdir, readFile, readdir, rename, rmdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { composeArticle, renderBeanPair } from '../src/lib/comparison-article.mjs';
import { beanPairPath, comparisonUpdated, pairs, pairFromSlug } from '../src/lib/comparison-paths.mjs';
import { getBeanDecision } from '../src/lib/bean-comparison-decisions.mjs';

const assetDir = directory => path.join(directory,'comparison-assets','beans');
export async function readBeanModels(directory) {
  const assets = assetDir(directory);
  const files = (await readdir(assets)).filter(file => file.endsWith('.json')).sort();
  return Promise.all(files.map(async file => JSON.parse(await readFile(path.join(assets,file),'utf8'))));
}

export async function prepareBeanComparisons(directory) {
  const assets = assetDir(directory);
  await rename(path.join(assets,'article-shell','index.html'),path.join(assets,'shell.txt'));
  await rmdir(path.join(assets,'article-shell'));
  const models = await readBeanModels(directory);
  const manifest = JSON.parse(await readFile(new URL('../src/data/bean-review-manifest.json',import.meta.url),'utf8'));
  const ids = new Set(models.map(model => model.id));
  if (models.length !== manifest.length || ids.size !== manifest.length ||
      !manifest.every(review => ids.has(review.slug.split('/').at(-2)))) {
    throw new Error('The bean comparison models must match the reviewed coffee catalog.');
  }
  const entries = new Set();
  for (const [a,b] of pairs(models)) {
    const route = beanPairPath(a.id,b.id);
    const resolved = pairFromSlug(route.split('/').at(-2), ids);
    if (!resolved || !resolved.includes(a.id) || !resolved.includes(b.id)) throw new Error('Ambiguous coffee pair: '+route);
    entries.add('<url><loc>https://coffeedant.com'+route+'</loc><lastmod>'+comparisonUpdated(a,b)+'</lastmod></url>');
  }
  if (entries.size !== models.length*(models.length-1)/2) throw new Error('Duplicate bean comparison routes.');
  return [...entries];
}

export async function writeBeanStaticFallback(directory, base='/coffeedant/') {
  const [models, shell] = await Promise.all([
    readBeanModels(directory), readFile(path.join(assetDir(directory),'shell.txt'),'utf8'),
  ]);
  const pending = [];
  for (const [a,b] of pairs(models)) {
    const target = path.join(directory, beanPairPath(a.id,b.id), 'index.html');
    const rendered = composeArticle(shell, renderBeanPair(a,b,base,getBeanDecision));
    pending.push(mkdir(path.dirname(target),{recursive:true}).then(() => writeFile(target,rendered)));
    if (pending.length === 30) {
      await Promise.all(pending);
      pending.length = 0;
    }
  }
  await Promise.all(pending);
}
