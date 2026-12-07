import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { beanPairPath, pairPath, pairs } from '../src/lib/comparison-paths.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const astroConfig = (await import(new URL('../astro.config.mjs', import.meta.url))).default;
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/data/review-batch-manifest.json'), 'utf8'));
const legacyPages = [
  ...JSON.parse(fs.readFileSync(path.join(root, 'src/data/pages-a.json'), 'utf8')),
  ...JSON.parse(fs.readFileSync(path.join(root, 'src/data/pages-b.json'), 'utf8')),
];
const migratedPaths = new Set(JSON.parse(fs.readFileSync(path.join(root, 'src/data/review-migration-batches.json'), 'utf8')).batches.flat());
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const robots = fs.readFileSync(path.join(root, 'public/robots.txt'), 'utf8');
const minimumReviewCount = 20;
const canonicalOrigin = 'https://coffeedant.com';
const isCloudflarePages = process.env.CF_PAGES === '1';
const expectedSite = isCloudflarePages ? canonicalOrigin : 'https://alekspasseo.github.io';
const expectedBase = isCloudflarePages ? '/' : '/coffeedant';
const buildOrigin = isCloudflarePages ? canonicalOrigin : 'https://alekspasseo.github.io/coffeedant';
const buildBasePrefix = isCloudflarePages ? '/' : '/coffeedant/';
const reviewSlugPattern = /^\/(espresso-machine|grinder|coffee-machine)\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/;
const reviewRoutes = {
  'espresso-machine': {
    basePath: '/espresso-machine/', breadcrumbLabel: 'Espresso machines',
    articleSection: 'Espresso machine reviews', productIdPrefix: 'EM',
  },
  grinder: {
    basePath: '/grinder/', breadcrumbLabel: 'Coffee grinders',
    articleSection: 'Coffee grinder reviews', productIdPrefix: 'GR',
  },
  'coffee-machine': {
    basePath: '/coffee-machine/', breadcrumbLabel: 'Coffee machines',
    articleSection: 'Coffee machine reviews', productIdPrefix: 'CM',
  },
};
const reservedProductSlugs = {
  'espresso-machine': new Set([
    'beginners', 'breville-bambino', 'built-in-grinder', 'cheap-budget-under-500',
    'prosumer-under-1000', 'single-boiler', 'small', 'superautomatic', 'without-grinder',
  ]),
};
const getReviewRoute = (slug) => {
  const family = slug.match(reviewSlugPattern)?.[1];
  return family ? { family, ...reviewRoutes[family] } : null;
};
const errors = [];
const reports = [];
const videoPages = new Map();
const curatedVideos = JSON.parse(fs.readFileSync(path.join(root, 'src/data/product-videos.json'), 'utf8'));
const banned = [
  /\bI tested\b/i,
  /\bin my testing\b/i,
  /\bwe tested\b/i,
  /\bour tests?\b/i,
  /\bmy unit\b/i,
  /\bafter (?:using|living with) (?:it|this machine)\b/i,
  /\bafter pulling (?:hundreds|thousands) of shots\b/i,
  /\bCoffeedant testing (?:shows|showed|found)\b/i,
];

const cleanText = (html) => html
  // Purchase controls, shopping banners and the finder are not editorial article copy.
  .replace(/<div\b[^>]*class="review-buy-actions"[^>]*>[\s\S]*?<\/div>/gi, ' ')
  .replace(/<aside\b[^>]*data-amazon-recommendation="[^"]+"[^>]*>[\s\S]*?<\/aside>/gi, ' ')
  .replace(/<section\b[^>]*data-coffee-finder(?:="[^"]*")?(?:\s|>)[\s\S]*?<\/section>/gi, ' ')
  .replace(/<([a-z][\w:-]*)\b[^>]*class="[^"]*\bsr-only\b[^"]*"[^>]*>[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(?:apos|#0*39|#x0*27);/gi, "'")
  .replace(/&(?:rsquo|#0*8217|#x0*2019);/gi, '’')
  .replace(/&(?:#\d+|#x[\da-f]+|[a-z][\da-z]+);/gi, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const wordCount = (value) => (
  value.match(/[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*/gu) ?? []
).length;

const count = (value, expression) => [...value.matchAll(expression)].length;
const fail = (slug, message) => errors.push(`${slug}: ${message}`);
const toDistRelativePath = (url) => {
  const cleanUrl = url?.split(/[?#]/, 1)[0];
  if (!cleanUrl?.startsWith(buildBasePrefix) || cleanUrl.startsWith('//')) return null;
  return cleanUrl.slice(buildBasePrefix.length);
};

// Cloudflare renders machine and bean duels from a shared shell and two model
// records. Every other internal destination, including a GitHub Pages mirror,
// must exist as a file in the build.
const functionArticles = new Set();
if (isCloudflarePages) {
  const comparisonSitemap = fs.readFileSync(path.join(dist, 'sitemap-comparisons.xml'), 'utf8');
  const published = new Set([...comparisonSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]));
  for (const [folder, articlePath] of [['comparison-assets', pairPath], ['comparison-assets/beans', beanPairPath]]) {
    const assets = path.join(dist, folder);
    if (!fs.existsSync(path.join(assets, 'shell.txt'))) continue;
    const ids = fs.readdirSync(assets).filter(file => file.endsWith('.json')).flatMap(file => {
      const { id } = JSON.parse(fs.readFileSync(path.join(assets, file), 'utf8'));
      return file === id + '.json' ? [id] : [];
    });
    for (const [left, right] of pairs(ids)) {
      const route = articlePath(left, right);
      if (published.has(canonicalOrigin + route)) functionArticles.add(route);
    }
  }
}

if (astroConfig.site !== expectedSite
  || astroConfig.base !== expectedBase
  || astroConfig.trailingSlash !== 'always'
  || astroConfig.build?.format !== 'directory') {
  errors.push(`astro config: ${isCloudflarePages ? 'Cloudflare' : 'GitHub Pages'} origin, base path or directory routing is wrong`);
}
if (!robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`)) {
  errors.push('robots: sitemap URL does not match the production domain');
}

if (manifest.length < minimumReviewCount) errors.push(`manifest: expected at least ${minimumReviewCount} reviews, found ${manifest.length}`);
if (new Set(manifest.map((item) => item.slug)).size !== manifest.length) errors.push('manifest: duplicate slugs');
if (new Set(manifest.map((item) => item.productId)).size !== manifest.length) errors.push('manifest: duplicate product IDs');
for (const item of manifest) {
  const reviewRoute = getReviewRoute(item.slug);
  if (!reviewRoute) {
    fail(item.slug, 'manifest slug is not a canonical modern review route');
    continue;
  }
  const routeSegment = item.slug.split('/').filter(Boolean).at(-1);
  if (routeSegment && reservedProductSlugs[reviewRoute.family]?.has(routeSegment)) {
    fail(item.slug, 'manifest route collides with an explicit page');
  }
  if (!new RegExp(`^CD-${reviewRoute.productIdPrefix}-\\d{6}$`).test(item.productId)) {
    fail(item.slug, `malformed product ID ${item.productId}`);
  }
  const legacyMatches = legacyPages.filter((page) => page.path === item.slug).length;
  if (legacyMatches > 1 || (migratedPaths.has(item.slug) && legacyMatches !== 1)) {
    fail(item.slug, `expected ${migratedPaths.has(item.slug) ? 'one' : 'no more than one'} matching legacy route, found ${legacyMatches}`);
  }
}

const sitemapEntries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>[\s\S]*?<\/url>/g)]
  .map((match) => ({ loc: match[1], lastmod: match[2] }));
if (!sitemapEntries.length) errors.push('sitemap: no parseable URL records');
if (new Set(sitemapEntries.map((entry) => entry.loc)).size !== sitemapEntries.length) {
  errors.push('sitemap: duplicate URLs');
}

for (const item of manifest) {
  const reviewRoute = getReviewRoute(item.slug);
  if (!reviewRoute) continue;
  const sitemapMatches = sitemapEntries.filter((entry) => entry.loc === `${canonicalOrigin}${item.slug}`);
  if (sitemapMatches.length !== 1) {
    fail(item.slug, `expected one sitemap entry, found ${sitemapMatches.length}`);
  }
  const slugName = item.slug.split('/').filter(Boolean).at(-1);
  const ledgerPath = path.join(root, 'docs/reviews', `${slugName}-research.md`);
  if (!fs.existsSync(ledgerPath)) {
    fail(item.slug, 'research ledger is missing');
  } else {
    const ledger = fs.readFileSync(ledgerPath, 'utf8');
    if (ledger.length < 1000) fail(item.slug, 'research ledger is too thin');
    for (const evidenceClass of ['official', 'independent', 'community', 'unknown']) {
      if (!new RegExp(`\\b${evidenceClass}`, 'i').test(ledger)) {
        fail(item.slug, `research ledger does not document ${evidenceClass} evidence`);
      }
    }
  }
  const output = path.join(dist, item.slug.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(output)) {
    fail(item.slug, 'built route is missing');
    continue;
  }
  const html = fs.readFileSync(output, 'utf8');
  const expectedCanonical = `${canonicalOrigin}${item.slug}`;
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? '';
  const compact = /data-review-layout="buying-guide"/.test(main);
  // Third-party titles are verbatim credits, not Coffeedant house-style prose.
  const visible = cleanText(main.replace(/<section\b[^>]*id="video"[^>]*>[\s\S]*?<\/section>/gi, ' ').replace(/<li\b[^>]*data-video-source[^>]*>[\s\S]*?<\/li>/gi,' '));
  const articleCopy = cleanText(main
    // Reusable video UI and source metadata do not count toward editorial length.
    .replace(/<section\b[^>]*id="video"[^>]*>[\s\S]*?<\/section>/gi, ' ')
    .replace(/<li\b[^>]*data-video-source[^>]*>[\s\S]*?<\/li>/gi,' ')
    .replace(/<figure\b[^>]*class="review-media review-inline-media(?:\s[^"]*)?"[^>]*>[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<aside\b[^>]*class="review-community-(?:embed|evidence)"[^>]*>[\s\S]*?<\/aside>/gi, ' '));
  const words = wordCount(articleCopy);
  const setupBlock = main.match(/<section\b[^>]*\bid="setup"[^>]*>[\s\S]*?<\/section>/i)?.[0] ?? '';
  const setupAdvice = [...setupBlock.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => cleanText(match[1]))
    .some((paragraph) => !/^System:/i.test(paragraph) && wordCount(paragraph) >= 8);
  // Older independently authored reviews use their own setup section IDs.
  if (setupBlock && !setupAdvice) fail(item.slug, 'setup lacks authored advice beyond the system specification; check for obsolete paragraph pruning');
  const scoreCards = count(main, /class="review-score-card"/g);
  const deepDives = count(main, /class="review-performance-detail"/g);
  const comparisonDetails = count(main, /class="review-comparison-details(?:\s|"|$)/g);
  const faqModules = count(main, /class="review-faq-list(?:\s|"|$)/g);
  const quickAnswerPanel = main.match(/<section class="quick-answer-panel"[\s\S]*?<\/section>/i)?.[0] ?? '';
  const sourceList = main.match(/<ol class="review-source-list">([\s\S]*?)<\/ol>/i)?.[1] ?? '';
  const sources = count(sourceList, /<li id="[^"]+">/g);
  const redditSourceLinks = [...sourceList.matchAll(/<a href="(https:\/\/(?:www\.)?reddit\.com\/[^"]+)"[^>]*rel="([^"]+)"/gi)];
  const redditEmbeds = count(main, /class="review-community-embed"/g);
  const redditEvidenceBlocks = count(main, /class="review-community-evidence"/g);
  const recommendations = count(main, /class="review-recommendation-card(?:\s|"|$)/g);
  const h1s = count(main, /<h1\b/g);
  const mains = count(html, /<main\b/g);
  const tables = [...main.matchAll(/<table\b[\s\S]*?<\/table>/gi)].map((match) => match[0]);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  const internalLinks = [...html.matchAll(/href="(\/[^"?#]*(?:[?#][^"]*)?)"/g)]
    .map((match) => match[1])
    .filter((url) => toDistRelativePath(url) !== null);
  const unbasedRootUrls = isCloudflarePages
    ? []
    : [...html.matchAll(/\s(?:href|src)="(\/(?!\/|coffeedant\/)[^"]+)"/g)].map((match) => match[1]);
  const localAnchors = [...main.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  const labelledByIds = [...main.matchAll(/\saria-labelledby="([^"]+)"/g)]
    .flatMap((match) => match[1].trim().split(/\s+/));

  if (!main.includes(`data-product-id="${item.productId}"`)) fail(item.slug, `expected product id ${item.productId}`);
  if (mains !== 1 || !main.includes('id="main-content"') || !main.includes('tabindex="-1"')) {
    fail(item.slug, `expected one skip-link focusable main landmark, found ${mains}`);
  }
  // Length is reported, not rewarded. Product-specific evidence and the required
  // decision modules below define completeness; full-body originality is checked
  // by validate-review-originality.mjs. A quota encouraged generic filler.
  if (scoreCards !== (compact ? 0 : 6)) fail(item.slug, `unexpected number of rating cards: ${scoreCards}`);
  if (deepDives !== (compact ? 0 : 6)) fail(item.slug, `unexpected number of performance deep dives: ${deepDives}`);
  if (count(quickAnswerPanel, /<dt>/g) !== (compact ? 0 : 6)) fail(item.slug, 'unexpected number of quick answers');
  if (sources < (compact ? 5 : 10)) fail(item.slug, `insufficient source records: ${sources}`);
  if (redditSourceLinks.some((match) => !match[2].split(/\s+/).includes('ugc'))) {
    fail(item.slug, 'a Reddit source link is not marked as user-generated content');
  }
  if (redditEmbeds !== 0 || /<iframe\b[^>]*src="https:\/\/www\.redditmedia\.com\//i.test(main)) {
    fail(item.slug, 'Reddit evidence uses an external embed');
  }
  if (redditSourceLinks.length) {
    if (redditEvidenceBlocks !== 1) fail(item.slug, `expected one on-page Reddit evidence block, found ${redditEvidenceBlocks}`);
    const evidenceBlock = main.match(/<aside\b[^>]*class="review-community-evidence"[^>]*>[\s\S]*?<\/aside>/i)?.[0] ?? '';
    if (/<a\b/i.test(evidenceBlock)) fail(item.slug, 'on-page Reddit evidence block contains an outbound link');
    if (count(evidenceBlock, /<li>/g) < 1) fail(item.slug, 'on-page Reddit evidence block has no readable owner records');
  }
  if (comparisonDetails !== (compact ? 0 : 1)) fail(item.slug, `unexpected number of detailed comparison controls: ${comparisonDetails}`);
  const expectsFaq = !compact || /<section\b[^>]*\bid="faq"/i.test(main);
  if (faqModules !== Number(expectsFaq)) fail(item.slug, `unexpected number of FAQ modules: ${faqModules}`);
  const faqBlock = main.match(/<div class="review-faq-list">[\s\S]*?<\/div>/i)?.[0] ?? '';
  if (/<details\b|<summary\b/i.test(faqBlock)) fail(item.slug, 'FAQ still uses dropdown controls');
  if (expectsFaq && !faqBlock.includes('class="review-faq-item"')) fail(item.slug, 'authored FAQ has no visible question-and-answer items');
  if (!compact) {
    if (count(faqBlock, /class="review-faq-item"/g) < 6) fail(item.slug, 'FAQ does not expose at least six visible question-and-answer items');
    if (recommendations !== 4) fail(item.slug, `expected 4 recommendation cards, found ${recommendations}`);
    if (!main.includes('data-commerce-ready="true"')) fail(item.slug, 'commerce-ready recommendation hook is missing');
    if (!main.includes('class="review-author-card"')) fail(item.slug, 'author card is missing');
    if (!main.includes('class="review-overall-rating"')) fail(item.slug, 'overall score is missing');
  } else {
    for (const id of ['summary', 'specifications', 'espresso', 'milk', 'setup', 'ownership', 'comparisons', 'methodology', 'verdict']) {
      if (!ids.includes(id)) fail(item.slug, `missing buyer decision section: ${id}`);
    }
    if (!main.includes('class="buying-guide-byline"') || !main.includes('did not bench-test')) fail(item.slug, 'missing authorship or research disclosure');
    const shopping = main.match(/<section class="buying-guide-buy-panel"[\s\S]*?<\/section>/i)?.[0] ?? '';
    const seller = shopping.match(/<a class="buying-guide-button" href="(https:\/\/[^"]+\/products\/[^"]+)"/)?.[1];
    if (!seller) fail(item.slug, 'missing exact-model seller CTA');
    if (item.slug.endsWith('/ascaso-steel-uno/') && !seller?.includes('/products/refurbished-ascaso-steel-uno-')) fail(item.slug, 'Uno CTA must identify the verified refurbished product');
    if (item.slug.endsWith('/ascaso-steel-duo-pid/') && !seller?.includes('/products/steel-duo-pid-')) fail(item.slug, 'Duo CTA must identify the standard Duo PID');
    const paidLink = shopping.match(/<a\b[^>]*href="https:\/\/www\.amazon\.com\/[^"]+"[^>]*rel="[^"]*\bsponsored\b[^"]*"/i);
    if (!paidLink || !shopping.includes('Affiliate disclosure') || shopping.indexOf('Affiliate disclosure') > paidLink.index) fail(item.slug, 'affiliate link requires a preceding disclosure and sponsored attribute');
    // A budget in a linked guide's title is not a quoted price for this machine.
    const pricingCopy = main.replace(/<nav\b[^>]*\bdata-guide-backlinks\b[^>]*>[\s\S]*?<\/nav>/gi, '');
    if (/\$\s*\d/.test(pricingCopy) || /data-coffee-finder|data-review-sticky-offer/.test(main)) fail(item.slug, 'buying guide renders numeric prices or intrusive buying widgets');
  }
  const selectedVideo = curatedVideos[item.slug]?.[0];
  if (selectedVideo && !main.includes('class="review-video"')) fail(item.slug, 'selected third-party video module is missing');
  if (selectedVideo && !html.includes('"@type":"VideoObject"')) fail(item.slug, 'VideoObject metadata is missing');
  if (!selectedVideo && (main.includes('data-product-video=') || html.includes('"@type":"VideoObject"'))) fail(item.slug, 'unapproved video rendered');
  const videoId = main.match(/data-review-video="([^"]+)"/)?.[1];
  const videoDate = html.match(/"@type":"VideoObject"[\s\S]*?"uploadDate":"([^"]+)"/)?.[1];
  const articlePublishedDate = html.match(/<meta property="article:published_time" content="([^"]+)">/)?.[1];
  const articleModifiedDate = html.match(/<meta property="article:modified_time" content="([^"]+)">/)?.[1];
  if (selectedVideo && (!videoDate || !/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2}))?$/.test(videoDate))) {
    fail(item.slug, 'VideoObject upload date must be a complete ISO date or timestamp');
  }
  if (selectedVideo && (!videoId || !/^[\w-]{11}$/.test(videoId))) {
    fail(item.slug, 'YouTube video ID is missing or malformed');
  } else if (videoId) {
    if (!sourceList.includes(videoId)) fail(item.slug, 'embedded video is absent from the source ledger');
    const pages = videoPages.get(videoId) ?? [];
    pages.push(item.slug);
    videoPages.set(videoId, pages);
  }
  if (!articlePublishedDate || !/^\d{4}-\d{2}-\d{2}$/.test(articlePublishedDate)) {
    fail(item.slug, 'article publication date must be a complete ISO date');
  }
  if (!articleModifiedDate || !/^\d{4}-\d{2}-\d{2}$/.test(articleModifiedDate)) {
    fail(item.slug, 'article modified date must be a complete ISO date');
  } else if (sitemapMatches.length === 1 && Date.parse(sitemapMatches[0].lastmod) < Date.parse(articleModifiedDate)) {
    fail(item.slug, `sitemap lastmod ${sitemapMatches[0].lastmod} predates article modified date ${articleModifiedDate}`);
  }

  const structuredNodes = [];
  const structuredScripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const script of structuredScripts) {
    try {
      const value = JSON.parse(script[1]);
      if (Array.isArray(value?.['@graph'])) structuredNodes.push(...value['@graph']);
      else structuredNodes.push(value);
    } catch {
      fail(item.slug, 'JSON-LD is not valid JSON');
    }
  }
  const productSchema = structuredNodes.find((node) => node?.['@type'] === (compact ? 'Thing' : 'Product') && node['@id'] === `${expectedCanonical}#product`);
  const articleSchema = structuredNodes.find((node) => node?.['@type'] === 'Article');
  const videoSchema = structuredNodes.find((node) => node?.['@type'] === 'VideoObject');
  const breadcrumbSchema = structuredNodes.find((node) => node?.['@type'] === 'BreadcrumbList');
  if (compact && (structuredNodes.some(node => node?.['@type'] === 'Product')
      || productSchema?.review || productSchema?.aggregateRating || productSchema?.offers)) {
    fail(item.slug, 'research comparison must not advertise ratings or offers in structured data');
  }
  if (!productSchema
    || productSchema['@id'] !== `${expectedCanonical}#product`
    || productSchema.identifier !== item.productId
    || (!compact && !productSchema.category)
    || productSchema.url !== expectedCanonical) {
    fail(item.slug, 'Product schema identity, URL or product ID is wrong');
  }
  if (!articleSchema
    || articleSchema['@id'] !== `${expectedCanonical}#article`
    || articleSchema.mainEntityOfPage !== expectedCanonical
    || articleSchema.datePublished !== articlePublishedDate
    || articleSchema.dateModified !== articleModifiedDate
    || articleSchema.articleSection !== reviewRoute.articleSection
    || articleSchema.about?.['@id'] !== `${expectedCanonical}#product`
    || articleSchema.inLanguage !== 'en-US') {
    fail(item.slug, 'Article schema identity, date or Product relationship is wrong');
  }
  if (selectedVideo && (!videoSchema
    || videoSchema.uploadDate !== videoDate
    || !videoId
    || !String(videoSchema.url ?? videoSchema.contentUrl ?? '').includes(videoId)
    || !String(videoSchema.embedUrl ?? '').includes(videoId))) {
    fail(item.slug, 'VideoObject schema does not match the embedded video');
  }
  const breadcrumbItems = breadcrumbSchema?.itemListElement;
  if (!Array.isArray(breadcrumbItems)
    || breadcrumbItems.length !== 3
    || breadcrumbItems[1]?.name !== reviewRoute.breadcrumbLabel
    || breadcrumbItems[1]?.item !== `${canonicalOrigin}${reviewRoute.basePath}`
    || breadcrumbItems.at(-1)?.item !== expectedCanonical) {
    fail(item.slug, 'Breadcrumb schema does not match the review route family');
  }

  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map((match) => match[1]);
  if (canonicals.length !== 1 || canonicals[0] !== expectedCanonical) fail(item.slug, 'canonical URL is missing, duplicated or wrong');
  if (!html.includes('<meta property="og:type" content="article">')) fail(item.slug, 'article Open Graph type is missing');
  if (!/<meta property="og:title" content="[^"]+">/.test(html)) fail(item.slug, 'Open Graph title is missing');
  if (!/<meta property="og:description" content="[^"]+">/.test(html)) fail(item.slug, 'Open Graph description is missing');
  if (!html.includes(`<meta property="og:url" content="${expectedCanonical}">`)) fail(item.slug, 'Open Graph URL is wrong');
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)">/)?.[1];
  if (!ogImage) fail(item.slug, 'Open Graph image is missing');
  else if (!ogImage.startsWith(`${buildOrigin}/`) && !/^https:\/\//i.test(ogImage)) {
    fail(item.slug, `Open Graph image has an unsupported URL: ${ogImage}`);
  }
  if (!/<meta property="og:image:alt" content="[^"]+">/.test(html)) fail(item.slug, 'Open Graph image alternative text is missing');
  if (!/<meta name="twitter:title" content="[^"]+">/.test(html)) fail(item.slug, 'Twitter title is missing');
  if (!/<meta name="twitter:description" content="[^"]+">/.test(html)) fail(item.slug, 'Twitter description is missing');
  if (!html.includes('<meta name="twitter:card" content="summary_large_image">')) fail(item.slug, 'Twitter large-image card is missing');
  if (!ogImage || !html.includes(`<meta name="twitter:image" content="${ogImage}">`)) fail(item.slug, 'Twitter image does not match Open Graph');
  if (!/<meta name="twitter:image:alt" content="[^"]+">/.test(html)) fail(item.slug, 'Twitter image alternative text is missing');
  if (h1s !== 1) fail(item.slug, `expected one H1, found ${h1s}`);
  if (tables.some((table) => !/<caption\b/i.test(table))) fail(item.slug, 'a data table is missing its caption');
  if (duplicateIds.length) fail(item.slug, `duplicate IDs: ${duplicateIds.join(', ')}`);
  for (const url of unbasedRootUrls) fail(item.slug, `GitHub Pages base path is missing: ${url}`);
  for (const anchor of localAnchors) {
    if (!ids.includes(anchor)) fail(item.slug, `broken local anchor: #${anchor}`);
  }
  for (const labelledBy of labelledByIds) {
    if (!ids.includes(labelledBy)) fail(item.slug, `aria-labelledby references missing ID: ${labelledBy}`);
  }
  for (const href of internalLinks) {
    const relative = toDistRelativePath(href);
    if (relative === null) continue;
    const target = relative.endsWith('/')
      ? path.join(dist, relative, 'index.html')
      : path.join(dist, relative);
    if (!functionArticles.has('/' + relative) && !fs.existsSync(target)) fail(item.slug, `broken internal link: ${href}`);
  }
  if (/https?:\/\/(?:www\.)?coffeedant\.com\/wp-content\/|(?:href|src)="\/wp-content\//i.test(main)) {
    fail(item.slug, 'legacy Coffeedant wp-content path remains');
  }
  if (/The Bambino Plus earns/i.test(main)) fail(item.slug, 'Bambino-specific rating copy leaked into the page');
  if (/—/.test(visible)) fail(item.slug, 'em dash remains in visible copy');
  if (/\b(?:surfaces|moat)\b/i.test(visible)) fail(item.slug, 'house-style banned wording remains');
  for (const expression of banned) if (expression.test(visible)) fail(item.slug, `unsupported hands-on language matched ${expression}`);

  const inlineMedia = [...main.matchAll(/<figure\b[^>]*class="review-media review-inline-media(?:\s[^"]*)?"[^>]*>[\s\S]*?<\/figure>/gi)]
    .map((match) => match[0]);
  const imageCount = inlineMedia.length + 1;
  if (imageCount > 3) fail(item.slug, `review image cap exceeded: ${imageCount} images; maximum is 3`);
  if (!compact && imageCount < 2) fail(item.slug, `review is visually unsupported: ${imageCount} images`);

  let userGeneratedMedia = 0;
  const sourceTypes = new Set();
  inlineMedia.forEach((figure, mediaIndex) => {
    const imageTag = figure.match(/<img\b[^>]*>/i)?.[0] ?? '';
    const src = imageTag.match(/\ssrc="([^"]+)"/i)?.[1];
    const alt = imageTag.match(/\salt="([^"]*)"/i)?.[1];
    const width = Number(imageTag.match(/\swidth="(\d+)"/i)?.[1] ?? 0);
    const height = Number(imageTag.match(/\sheight="(\d+)"/i)?.[1] ?? 0);
    const sourceType = figure.match(/\sdata-source-type="([^"]+)"/i)?.[1];
    const isUserGenerated = figure.match(/\sdata-user-generated="([^"]+)"/i)?.[1] === 'true';
    const usageRecord = figure.match(/\sdata-usage-record="([^"]+)"/i)?.[1];

    if (!src || !alt?.trim()) fail(item.slug, `inline image ${mediaIndex + 1} or its alternative text is missing`);
    if (!width || !height) fail(item.slug, `inline image ${mediaIndex + 1} is missing intrinsic dimensions`);
    if (!/loading="lazy"/i.test(imageTag) || !/decoding="async"/i.test(imageTag)) {
      fail(item.slug, `inline image ${mediaIndex + 1} is missing lazy-loading metadata`);
    }
    if (!sourceType || !['community', 'reddit', 'product-listing', 'manufacturer'].includes(sourceType)) {
      fail(item.slug, `inline image ${mediaIndex + 1} has no approved source type`);
    } else {
      sourceTypes.add(sourceType);
    }
    if (!usageRecord?.startsWith('https://')) fail(item.slug, `inline image ${mediaIndex + 1} has no usage record`);
    if (!/class="review-media-credit"/i.test(figure)) fail(item.slug, `inline image ${mediaIndex + 1} has no visible credit`);
    if (!compact && !/class="review-media-source-badge"/i.test(figure)) fail(item.slug, `inline image ${mediaIndex + 1} has no source badge`);
    if (isUserGenerated) {
      userGeneratedMedia += 1;
      if (!/rel="ugc noopener"/i.test(figure)) fail(item.slug, `inline image ${mediaIndex + 1} is user-generated but its source link is not marked ugc`);
    }
    const inlineImagePath = toDistRelativePath(src);
    if (inlineImagePath !== null) {
      const inlineImageFile = path.join(dist, inlineImagePath);
      if (!fs.existsSync(inlineImageFile)) fail(item.slug, `inline editorial image does not exist: ${src}`);
    } else if (src && !src.startsWith('https://')) {
      fail(item.slug, `inline editorial image has an unsupported URL: ${src}`);
    }
  });

  const hasOfficialMedia = sourceTypes.has('product-listing') || sourceTypes.has('manufacturer');
  if (!compact && !hasOfficialMedia) {
    fail(item.slug, 'inline images must include at least one official product source');
  }
  const licensedPhoto = {
    'rancilio-silvia': ['archive-photo', 'https://creativecommons.org/licenses/by-sa/3.0/'],
    'ascaso-steel-uno': ['espresso-gear-photo', 'https://creativecommons.org/publicdomain/zero/1.0/'],
  }[slugName];
  if (licensedPhoto) {
    const [id, license] = licensedPhoto;
    const photoSchema = structuredNodes.find((node) => node?.['@id'] === `${expectedCanonical}#${id}`);
    if (inlineMedia.length !== 1 || photoSchema?.license !== license
        || !photoSchema?.creator?.name || !photoSchema?.acquireLicensePage
        || !inlineMedia[0]?.includes(license)) fail(item.slug, 'photo must carry visible and structured Creative Commons attribution');
  }

  const mediaLedgerPath = path.join(root, 'docs/reviews', `${slugName}-media.md`);
  if (!fs.existsSync(mediaLedgerPath)) {
    fail(item.slug, 'media ledger is missing');
  } else {
    const mediaLedger = fs.readFileSync(mediaLedgerPath, 'utf8');
    const mediaLedgerRows = count(mediaLedger, /^\| \d+ \|/gm);
    if (mediaLedgerRows !== inlineMedia.length) {
      fail(item.slug, `media ledger has ${mediaLedgerRows} image records for ${inlineMedia.length} inline images`);
    }
    const expectedLedgerRule = 'Publication image cap: 3 total images';
    if (!mediaLedger.includes(expectedLedgerRule)) {
      fail(item.slug, 'media ledger does not record the current publication image rule');
    }
  }

  const productImageTag = main.match(/<img\b[^>]*class="[^"]*\breview-product-image\b[^"]*"[^>]*>/i)?.[0];
  const productImage = productImageTag?.match(/\ssrc="([^"]+)"/i)?.[1];
  const productImageAlt = productImageTag?.match(/\salt="([^"]*)"/i)?.[1];
  if (!productImage || !productImageTag) {
    fail(item.slug, 'product image is missing');
  } else if (toDistRelativePath(productImage) !== null) {
    const imageFile = path.join(dist, toDistRelativePath(productImage));
    if (!fs.existsSync(imageFile)) fail(item.slug, `product image does not exist: ${productImage}`);
  } else if (!/^https:\/\//i.test(productImage)) {
    fail(item.slug, `product image has an unsupported URL: ${productImage}`);
  }
  if (!productImageAlt?.trim()) fail(item.slug, 'product image alternative text is missing');

  reports.push({
    slug: item.slug,
    words,
    sources,
    scoreCards,
    deepDives,
    recommendations,
    images: imageCount,
    userGeneratedMedia,
  });
}

for (const [videoId, pages] of videoPages) {
  if (pages.length > 1) errors.push(`video ${videoId}: reused by ${pages.join(', ')}`);
}

for (const report of reports) {
  console.log(`${report.slug} ${report.words} words, ${report.images} images, ${report.userGeneratedMedia} community/owner images, ${report.sources} sources, ${report.scoreCards} ratings, ${report.deepDives} deep dives, ${report.recommendations} recommendations`);
}

if (errors.length) {
  console.error(`\nReview batch validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`\nValidated ${reports.length} modern review pages.`);
