import { espressoComparisonRoot, machineDirectory, pairPath, grinderComparisonRoot, grinderDirectory, grinderPairPath, beanComparisonRoot, beanDirectory, beanPairPath, comparisonPublished, comparisonUpdated } from './comparison-paths.mjs';

import { comparisonRows, getPairDecision } from './comparison-decisions.mjs';
export { comparisonRows };

export const headMarker = '<meta name="comparison-head-slot">';
export const articleMarker = '<main data-comparison-article-slot></main>';
const origin = 'https://coffeedant.com';
export const escapeHtml = value => String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const e = escapeHtml;
const local = (base, url) => /^https?:\/\//i.test(url) ? url : base.replace(/\/$/,'')+'/'+url.replace(/^\/+/,'');
const absolute = url=>new URL(url.replace(/^\/?(?:coffeedant\/)/,'/'),origin+'/').href;
export const conditionText = value=>value==='used or pre-owned'?'Used or pre-owned':value==='bundle'?'Bundle':'Standalone machine';
const priceLabel = m=>m.condition==='bundle'?'Check bundle price on Amazon':m.condition==='used or pre-owned'?'Check used price on Amazon':'Check price on Amazon';
function productPortrait(model, base) {
  const image = model.image;
  if (!image) {
    return `<div class="cmp-portrait cmp-identity"><span>${e(model.brand)}</span><strong>${e(model.category)}</strong></div>`;
  }
  return `<figure class="cmp-portrait"><img src="${e(local(base, image.url))}" alt="${e(image.alt || model.name)}" width="500" height="340" decoding="async"></figure>`;
}

function productChoice(model, other, reason, base, category) {
  const change = local(base, category.directory(other.id)) + category.picker;
  const heading = category === coffees ? 'When to choose ' + (model.coffee || model.name) : 'When to choose the ' + model.name;
  return `<section class="cmp-choice">
    <h3>${e(heading)}</h3><p>${e(reason)}</p>
    <div class="cmp-actions">
      <a href="${e(model.href)}" aria-label="Read the ${e(model.name)} review">Read review <span aria-hidden="true">↗</span></a>
      <a href="${e(change)}" aria-label="Change ${e(model.name)}, keep ${e(other.name)}">Change ${category.singular}</a>
    </div>
  </section>`;
}

function specsTable(models, rows, caption) {
  return `<div class="cmp-specs"><table role="table">
    <caption class="cmp-sr-only">${e(caption)}</caption>
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Feature</th>${models.map(model =>
      `<th scope="col" role="columnheader">${e(model.name)}</th>`).join('')}</tr></thead>
    <tbody role="rowgroup">${rows.map(([label, ...values]) =>
      `<tr role="row"><th scope="row" role="rowheader">${e(label)}</th>${models.map((model, i) =>
        `<td role="cell"><span class="cmp-cell-model" aria-hidden="true">${e(model.name)}</span>${values[i] ? e(values[i]) : '<span class="cmp-unconfirmed">Unconfirmed</span>'}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}

function buyingOptions(models) {
  return `<section aria-labelledby="cmp-buy"><h2 id="cmp-buy">US buying options</h2>
    <div class="cmp-offers">${models.map(model => `<div>
      <h3>${e(model.name)}</h3><p>${e(conditionText(model.condition))}</p>
      <a href="${e(model.offer)}" rel="sponsored nofollow noopener" aria-label="${e(priceLabel(model))} for the ${e(model.name)}">${e(priceLabel(model))} <span aria-hidden="true">↗</span></a>
    </div>`).join('')}</div>
    <p class="cmp-note">As an Amazon Associate, Coffeedant earns from qualifying purchases. Check the seller, condition and package contents on the listing.</p>
  </section>`;
}

function retailerLinks(models) {
  const offers = models.filter(model => model.offer);
  if (!offers.length) return '';
  const disclosure = offers.some(model => model.offerAffiliate)
    ? '<p class="cmp-note">Coffeedant may earn a commission on purchases through the affiliate links above.</p>'
    : '';
  return `<section aria-labelledby="cmp-buy"><h2 id="cmp-buy">US buying options</h2>
    <div class="cmp-offers">${offers.map(model => `<div><h3>${e(model.name)}</h3>
      ${model.offerAffiliate ? '<p>Affiliate link</p>' : ''}
      <a href="${e(model.offer)}" rel="${model.offerAffiliate ? 'sponsored nofollow noopener' : 'external noopener'}" aria-label="${e(model.offerLabel)} for the ${e(model.name)}">${e(model.offerLabel)} <span aria-hidden="true">↗</span></a>
    </div>`).join('')}</div>${disclosure}</section>`;
}

function resourceLinks(model) {
  const image = model.image;
  const credit = image?.credit && image.source
    ? `<li>Product image from <a href="${e(image.source)}" rel="external noopener">${e(image.credit)}</a>${image.license && image.license !== image.source ? ` · <a href="${e(image.license)}" rel="external noopener">${e(image.usage || 'Usage terms')}</a>` : ''}</li>`
    : '';
  return `<div><h3>${e(model.name)}</h3><ul><li><a href="${e(model.href)}">Read the full ${e(model.name)} review</a></li>${model.sources.map(source =>
    `<li><a href="${e(source.url)}" rel="external noopener">${e(source.label)}</a></li>`).join('')}${credit}</ul></div>`;
}

function modelSection(model) {
  const used = new Set([model.verdict, model.fit, model.caution].filter(Boolean));
  const facts = (model.facts ?? []).filter(fact => !used.has(fact.value)).slice(0, 4);
  const context = model.context || model.verdict;
  return `<section class="cmp-profile"><h3>${e(model.name)}</h3>${context ? `<p>${e(context)}</p>` : ''}
    ${model.caution ? `<p><strong>What to weigh.</strong> ${e(model.caution)}</p>` : ''}
    ${facts.length ? `<dl class="cmp-facts">${facts.map(fact => `<div><dt>${e(fact.label)}</dt><dd>${e(fact.value)}</dd></div>`).join('')}</dl>` : ''}
  </section>`;
}

function relatedComparisons(models, base, category) {
  const pairIds = new Set(models.map(model => model.id));
  const links = [];
  for (const model of models) {
    const rival = model.rivals?.find(candidate => !pairIds.has(candidate.id));
    if (rival) {
      links.push(`<a href="${e(local(base, category.pairPath(model.id, rival.id)))}">${e(model.name)} <em>vs</em> ${e(rival.name)} <span aria-hidden="true">→</span></a>`);
    }
  }
  return `<nav class="cmp-next" aria-labelledby="more-comparisons"><h2 id="more-comparisons">More comparisons</h2>
    ${links.length ? `<div class="cmp-related">${links.join('')}</div>` : ''}
    <div class="cmp-directories">${models.map(model =>
      `<a href="${e(local(base, category.directory(model.id)))}">All ${e(model.name)} comparisons</a>`).join('')}</div>
  </nav>`;
}

function videoSection(models,base,category) {
  const videos=models.flatMap(m=>m.videos.map(v=>({...v,model:m.name})));
  if(!videos.length)return '';
  return `<section><h2>Watch the ${category.plural}</h2><div class="cmp-films">${videos.map(v=>`<div class="cmp-film"><a href="${e(local(base,v.url))}"><img alt="" loading="lazy" decoding="async" width="256" height="144" src="${e(v.thumbnail)}"><span><small>${e(v.model)} · ${e(v.creator)}</small><strong>${e(v.title)}</strong></span></a><details data-cmp-film="${e(v.id)}"><summary>Play video here</summary><div data-cmp-player data-title="${e(v.title)}"></div></details></div>`).join('')}</div></section>`;
}
function articleHead(a,b,title,desc,url,category) {
  const photo=a.image||b.image;
  const image=photo?absolute(photo.url):origin+'/brand/coffeedant-social.png';
  const alt=photo?.alt||'Coffeedant coffee gear research';
  const citations=[a,b].flatMap(m=>[absolute(m.path),...m.sources.map(s=>s.url)]);
  const pageTitle=title+' | Coffeedant';
  const updated=[category.published,comparisonUpdated(a,b)].sort().at(-1);
  const structured={'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':origin+'/#organization',name:'Coffeedant',url:origin+'/',logo:{'@type':'ImageObject',url:origin+'/brand/coffeedant-logo.png'}},
    {'@type':'WebSite','@id':origin+'/#website',name:'Coffeedant',url:origin+'/',publisher:{'@id':origin+'/#organization'},inLanguage:'en-US'},
    {'@type':'WebPage','@id':url+'#webpage',url,name:title,description:desc,isPartOf:{'@id':origin+'/#website'},mainEntity:{'@id':url+'#article'},breadcrumb:{'@id':url+'#breadcrumb'},primaryImageOfPage:{'@type':'ImageObject',contentUrl:image,caption:alt},inLanguage:'en-US'},
    {'@type':'Article','@id':url+'#article',headline:title,description:desc,url,mainEntityOfPage:{'@id':url+'#webpage'},inLanguage:'en-US',image:[image],
      datePublished:category.published,dateModified:updated,author:{'@id':origin+'/#organization'},publisher:{'@id':origin+'/#organization'},
      about:[a,b].map(m=>({'@type':'Thing',name:m.name,url:absolute(m.path)})),citation:[...new Set(citations)]},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[[origin+'/','Coffeedant'],[origin+category.hub,category.hubLabel],[url,title]].map(([item,name],i)=>({'@type':'ListItem',position:i+1,item,name}))}
  ]};
  return `<title>${e(pageTitle)}</title><meta name="description" content="${e(desc)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${e(url)}">
    <meta property="og:type" content="article"><meta property="og:site_name" content="Coffeedant"><meta property="og:locale" content="en_US"><meta property="og:title" content="${e(pageTitle)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(image)}"><meta property="og:image:alt" content="${e(alt)}">
    <meta property="article:published_time" content="${e(category.published)}"><meta property="article:modified_time" content="${e(updated)}">
    <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(pageTitle)}"><meta name="twitter:description" content="${e(desc)}"><meta name="twitter:image" content="${e(image)}"><meta name="twitter:image:alt" content="${e(alt)}">
    <script type="application/ld+json">${JSON.stringify(structured).replaceAll('<','\\u003c')}</script>`;
}
const machines = {
  singular: 'machine', plural: 'machines', hub: espressoComparisonRoot, hubLabel: 'Espresso machine comparisons',
  directory: machineDirectory, pairPath, picker: '#choose-machines', published: comparisonPublished,
  offers: buyingOptions,
};
const grinders = {
  singular: 'grinder', plural: 'grinders', hub: grinderComparisonRoot, hubLabel: 'Grinder comparisons',
  directory: grinderDirectory, pairPath: grinderPairPath, picker: '#choose-grinders', published: '2026-12-07',
  offers: retailerLinks,
};
const coffees = {
  singular: 'coffee', hub: beanComparisonRoot, hubLabel: 'Coffee bean comparisons',
  directory: beanDirectory, pairPath: beanPairPath, picker: '#choose-beans', published: '2026-12-07',
  offers: retailerLinks,
};

function compareCoffees(sides, decision) {
  const labels = new Set(decision.rows.map(([label]) => label));
  const additional = decision.fullRows.filter(([label]) => !labels.has(label));
  return `<section aria-labelledby="cmp-differences"><h2 id="cmp-differences">Roast, flavor and brewing</h2>
    <p class="cmp-note">Flavor notes come from the roasters. The brew methods below come from the two Coffeedant reviews and buying guides.</p>
    ${specsTable(sides, decision.rows, 'Roast, flavor and brew method for both coffees')}
    ${additional.length ? `<details class="cmp-full-specs"><summary>More about these coffees</summary>${specsTable(sides, additional, 'More details about the two coffees')}</details>` : ''}
  </section>`;
}

function renderComparison(first, second, base, category, compare) {
  const sides = [first, second].sort((a, b) => a.id < b.id ? -1 : 1)
    .map(model => ({ ...model, href: local(base, model.path) }));
  const [a, b] = sides;
  const title = a.name + ' vs ' + b.name;
  const canonical = origin + category.pairPath(a.id, b.id);
  const decision = compare(a, b);
  const description = category === machines ? 'Compare the ' + a.name + ' and ' + b.name + ' with sourced specifications, buying trade-offs, full reviews and US listing details.' : decision.summary;
  const rows = decision.fullRows;
  const profiles = sides.filter(model => model.context || model.verdict || model.caution || model.facts?.length);
  const titleSide = model => category === coffees
    ? `<span class="cmp-bean-name"><small>${e(model.brand)}</small> ${e(model.coffee)}</span>`
    : `<span>${e(model.name)}</span>`;
  const body = `<main id="main-content" class="cmp-article"><article>
    <nav class="cmp-crumb" aria-label="Breadcrumb"><a href="${e(local(base, category.hub))}">${category.hubLabel}</a></nav>
    <header class="cmp-match">
      <h1>${titleSide(a)} <em>vs</em> ${titleSide(b)}</h1>
      ${sides.some(model => model.image) ? `<div class="cmp-portraits">${sides.map(model => productPortrait(model, base)).join('')}</div>` : ''}
    </header>
    <section class="cmp-verdict" aria-labelledby="cmp-verdict-title"><h2 id="cmp-verdict-title">Our verdict</h2><p>${e(decision.summary)}</p></section>
    <div class="cmp-choices">${productChoice(a, b, decision.left, base, category)}${productChoice(b, a, decision.right, base, category)}</div>
    ${category === coffees ? compareCoffees(sides, decision) : `<section aria-labelledby="cmp-differences"><h2 id="cmp-differences">${decision.rows.length ? 'Key differences' : 'Specifications'}</h2>
      ${decision.rows.length
        ? specsTable(sides, decision.rows, 'Buying differences between ' + a.name + ' and ' + b.name) +
          `<details class="cmp-full-specs"><summary>Compare all specifications</summary>${specsTable(sides, rows, 'Full specifications and review findings')}</details>`
        : specsTable(sides, rows, 'Specifications and review findings for both ' + category.plural)}
    </section>`}
    ${category.offers(sides)}
    ${category !== coffees && profiles.length ? `<section><h2>Living with each ${category.singular}</h2><div class="cmp-columns">${profiles.map(modelSection).join('')}</div></section>` : ''}
    ${category === coffees ? '' : videoSection(sides, base, category)}
    <section class="cmp-resources"><h2>Full reviews and sources</h2><div class="cmp-columns">${sides.map(resourceLinks).join('')}</div></section>
    ${relatedComparisons(sides, base, category)}
  </article></main>`;
  return { head: articleHead(a, b, title, description, canonical, category), body };
}
export function renderPair(first, second, base = '/') {
  return renderComparison(first, second, base, machines, (a,b) => {
    const fullRows = comparisonRows(a,b);
    return {...getPairDecision(a,b,fullRows),fullRows};
  });
}
export function renderGrinderPair(first, second, base, compare) {
  return renderComparison(first, second, base, grinders, compare);
}
export function renderBeanPair(first, second, base, compare) {
  return renderComparison(first, second, base, coffees, compare);
}
export function composeArticle(shell,rendered) {
  if (!shell.includes(headMarker)||!shell.includes(articleMarker)) throw new Error('Comparison article shell is incomplete.');
  return shell.replace(headMarker,()=>rendered.head).replace(articleMarker,()=>rendered.body);
}
