import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'parse5';
import { reviewSubject } from './lib/structured-data-audit.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const nodes = (node) => [node, ...(node.childNodes ?? []).flatMap(nodes)];
const text = (node) => node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');
const hasClass = (node, name) => (attr(node, 'class') ?? '').split(/\s+/).includes(name);
const base = process.env.CF_PAGES === '1' ? '/' : '/coffeedant/';
const route = (href) => `/${href.slice(base.length)}`;
const manifest = JSON.parse(read('src/data/review-batch-manifest.json'));
const editions = new Map(JSON.parse(read('src/data/review-drafts/machines.json')).map(review=>[review.slug,review]));
const expected = [...new Set([...manifest.map((review) => review.slug), '/espresso-machine/breville-bambino/',...editions.keys()])];
const home = nodes(parse(read('dist/index.html')));
const menu = home.find((node) => attr(node, 'id') === 'brands-menu');
assert.ok(menu, 'homepage has the Brands menu');
const screens = nodes(menu).filter((node) => attr(node, 'data-brand-screen'));
const buttons = nodes(menu).filter((node) => attr(node, 'data-brand-open'));
assert.equal(new Set(buttons.map((node) => attr(node, 'data-brand-open'))).size, screens.length, 'one button per brand');
const links = new Map();
for (const screen of screens) {
  const slug = attr(screen, 'data-brand-screen');
  assert.ok(buttons.some((button) => attr(button, 'aria-controls') === attr(screen, 'id')), `${slug}: button targets its screen`);
  const title = nodes(screen).find((node) => node.tagName === 'h2');
  const reviews = nodes(screen).find((node) => hasClass(node, 'cd-brand-reviews'));
  for (const link of nodes(reviews).filter((node) => node.tagName === 'a')) {
    const href = attr(link, 'href');
    assert.ok(href.startsWith(base), `${href}: deployment base`);
    const path = route(href);
    assert.ok(!links.has(path), `${path}: review appears under exactly one brand`);
    links.set(path, text(title).trim());
  }
}
assert.deepEqual([...links.keys()].sort(), expected.sort(), 'every published equipment review is in the menu');

// Compare menu ownership with each review's independently rendered subject. This
// catches category-path grouping and parent-company leakage (e.g. Saeco).
for (const [path, brand] of links) {
  const html = read(`dist${path}index.html`);
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap((match) => { const schema = JSON.parse(match[1]); return schema['@graph'] ?? [schema]; });
  const subject = reviewSubject(schemas);
  assert.ok(subject, `${path}: review subject`);
  if (subject['@type'] === 'Thing') {
    const edition=editions.get(path);
    if (edition) {
      assert.equal(edition.model,subject.name,`${path}: research edition subject`);
      assert.equal(edition.brand.toLowerCase(),brand.toLowerCase(),`${path}: research edition brand`);
    } else assert.ok(subject.name.startsWith(`${brand} `), `${path}: correct subject brand`);
  } else {
    assert.equal(brand.toLowerCase(), (subject.brand.name ?? subject.brand).toLowerCase(), `${path}: correct brand`);
  }
}

for (const screen of screens) {
  const heading = nodes(screen).find(node => hasClass(node, 'cd-brand-screen__heading'));
  const brand = text(nodes(heading).find(node => node.tagName === 'h2')).trim();
  const path = route(attr(nodes(heading).find(node => node.tagName === 'a'), 'href'));
  assert.ok(!path.includes('#'), brand + ' has its own page');
  const document = nodes(parse(read(`dist${path}index.html`)));
  assert.equal(attr(document.find(node => attr(node,'rel') === 'canonical'), 'href'), 'https://coffeedant.com' + path);
  const main = nodes(document.find(node => node.tagName === 'main'));
  assert.equal(main.filter(node => node.tagName === 'h1').length, 1);
  const ids = main.map(node => attr(node, 'id')).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, brand + ' has unique section targets');
  const expectedPaths = [...links].filter(([, owner]) => owner === brand).map(([url]) => url).sort();
  const owned = main.filter(node => hasClass(node, 'brand-review-link')).map(node => route(attr(node,'href')));
  assert.deepEqual(owned.sort(), expectedPaths, brand + ' has every owned review exactly once in the directory');
  const cards = main.filter(node => hasClass(node, 'route-card'));
  const picks = cards.map(card => {
    const heading = nodes(card).find(node => node.tagName === 'h3');
    return route(attr(nodes(heading).find(node => node.tagName === 'a'), 'href'));
  });
  assert.equal(new Set(picks).size, Math.min(3, owned.length), brand + ' has distinct starting points');
  assert.ok(picks.every(url => owned.includes(url)), brand + ' features owned models');
  for (const link of main.filter(node => node.tagName === 'a')) {
    const href = attr(link, 'href');
    if (href?.startsWith('#')) assert.ok(ids.includes(href.slice(1)), path + href);
  }
  const videoData = main.find(node => attr(node, 'data-brand-video-list') !== undefined);
  if (videoData) {
    const library = JSON.parse(text(videoData));
    assert.ok(library.length && library.every(video => owned.some(url => video.path.startsWith(url + 'video/'))), brand + ' videos match the reviewed models');
  }
}

const directory = nodes(parse(read('dist/brands/index.html')));
for (const link of nodes(menu).filter((node) => node.tagName === 'a')) {
  const target = new URL(attr(link, 'href'), 'https://coffeedant.com');
  assert.ok(target.pathname.startsWith(base), `${target}: deployment base`);
  const html = read(`dist/${target.pathname.slice(base.length)}index.html`);
  if (target.hash) assert.ok(nodes(parse(html)).some((node) => attr(node, 'id') === target.hash.slice(1)), `${target}: anchor exists`);
}
for (const screen of screens) {
  const slug = attr(screen, 'data-brand-screen');
  const group = directory.find((node) => attr(node, 'id') === `reviews-${slug}`);
  assert.ok(group, `${slug}: full directory includes brand`);
  const expectedLinks = nodes(screen).filter((node) => node.tagName === 'a' && links.has(route(attr(node, 'href')))).map((node) => attr(node, 'href'));
  assert.deepEqual(nodes(group).filter((node) => node.tagName === 'a').map((node) => attr(node, 'href')), expectedLinks, `${slug}: menu and directory agree`);
}
for (const [family, id] of [['espresso-machine', 'reviewed-brands'], ['grinder', 'grinder-brands']]) {
  const reviewsByBrand = new Map();
  for (const [path, brand] of links) {
    if (!path.startsWith(`/${family}/`)) continue;
    if (!reviewsByBrand.has(brand)) reviewsByBrand.set(brand, new Set());
    reviewsByBrand.get(brand).add(path);
  }
  const section = home.find((node) => attr(node, 'id') === id);
  assert.ok(section, `missing ${family} directory`);
  const cards = nodes(section).filter((node) => hasClass(node, 'brand-card'));
  assert.deepEqual(cards.map((card) => attr(card, 'data-name')).sort(), [...reviewsByBrand.keys()].sort(), `homepage covers exactly the ${family} brands`);
  for (const card of cards) {
    const brand = attr(card, 'data-name');
    const expected = reviewsByBrand.get(brand);
    assert.equal(Number(attr(card, 'data-review-count')), expected.size, `${brand}: ${family} review count`);
    const picks = nodes(card).filter((node) => hasClass(node, 'maker-pick')).map((pick) => route(attr(pick, 'href')));
    assert.equal(new Set(picks).size, Math.min(3, expected.size), `${brand}: distinct featured reviews`);
    for (const pick of picks) assert.ok(expected.has(pick), `${brand}: matching featured review ${pick}`);
    const allReviews = nodes(card).find((node) => hasClass(node, 'brand-reviews-link'));
    assert.ok(allReviews, `${brand}: card links to the brand page`);
    const href = attr(allReviews, 'href');
    assert.ok(href.startsWith(base), `${brand}: internal brand page`);
    const { pathname, hash } = new URL(href, 'https://coffeedant.com');
    const main = nodes(parse(read(`dist/${pathname.slice(base.length)}index.html`))).find((node) => node.tagName === 'main');
    const listing = nodes(main).find((node) => attr(node, 'id') === (hash.slice(1) || `${family}-reviews`));
    assert.ok(listing, `${brand}: destination review list exists`);
    const destinations = nodes(listing).filter((node) => node.tagName === 'a').map((node) => route(attr(node, 'href')));
    assert.deepEqual(destinations.sort(), [...expected].sort(), `${brand}: brand page lists every owned ${family} review once`);
  }
}
console.log(`Verified ${screens.length} equipment brands and both homepage directories against the canonical review catalog.`);
