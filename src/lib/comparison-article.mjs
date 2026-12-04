import { comparisonRoot, machineDirectory, pairPath, comparisonPublished, comparisonUpdated } from './comparison-paths.mjs';

export const headMarker = '<meta name="comparison-head-slot">';
export const articleMarker = '<main data-comparison-article-slot></main>';
const origin = 'https://coffeedant.com';
export const escapeHtml = value => String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const e = escapeHtml;
const local = (base, url) => /^https?:\/\//i.test(url) ? url : base.replace(/\/$/,'')+'/'+url.replace(/^\/+/,'');
const absolute = url=>new URL(url.replace(/^\/?(?:coffeedant\/)/,'/'),origin+'/').href;
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const factDefinitions = [
  ['Heating system',/^(heat(?:ing|er| up)?(?: system| design| technology)?|brew system|boiler(?: type| system| configuration| layout)?|thermal system)$/],
  ['Milk preparation',/^(milk(?: system| handling| texture| steaming| frothing| preparation| workflow)?|steam wand|frothing system)$/],
  ['Grinder',/^(grinder(?: type| system| setup)?|grinding system|built in grinder)$/],
  ['Water tank',/^(water tank(?: capacity)?|tank(?: capacity)?|water reservoir(?: capacity)?|reservoir(?: capacity)?)$/],
  ['Portafilter',/^(portafilter(?: size| diameter)?|basket diameter|group size)$/],
  ['Dimensions',/^(dimensions(?: w d h)?|size|footprint|width depth height)$/],
  ['Temperature control',/^(temperature control|brew temperature|temperature settings|pid)$/],
  ['Drink sizes',/^(cup sizes|drink sizes|brew sizes|cup volumes)$/],
  ['Power supply',/^(electrical requirements|power(?: supply| rating)?|wattage|voltage)$/],
];
function normalizedFacts(m) {
  const facts=new Map;
  for(const item of m.facts) {
    const key=norm(item.label);
    const variant=factDefinitions.find(([,pattern])=>pattern.test(key));
    if (variant && !facts.has(variant[0])) facts.set(variant[0],item.value);
  }
  if (m.grinder && !facts.has('Grinder')) facts.set('Grinder',m.grinder);
  return facts;
}
export function comparisonRows(a,b) {
  const left=normalizedFacts(a),right=normalizedFacts(b);
  const rows=[['Machine type',a.category,b.category]];
  if(a.workflow||b.workflow) rows.push(['Workflow',a.workflow,b.workflow]);
  for(const [label] of factDefinitions) if(left.has(label)||right.has(label)) rows.push([label,left.get(label),right.get(label)]);
  const included=new Set([...rows.flatMap(row=>row.slice(1)).filter(Boolean).map(norm)]);
  for(const f of a.facts) {
    const match=b.facts.find(g=>norm(f.label)===norm(g.label));
    if(match && !included.has(norm(f.value)) && !included.has(norm(match.value)) && !/sku|name|model|brand|country|identity|manual|source/i.test(f.label)) {
      rows.push([f.label,f.value,match.value]); included.add(norm(f.value));included.add(norm(match.value));
    }
    if(rows.length>=11) break;
  }
  return rows.filter(r=>r[1]||r[2]);
}
function decision(a,b,rows) {
  const sides=[a,b];
  const note=sides.map((model,index)=>{
    const other=sides[1-index];
    return model.alternatives.find(alt=>alt.path?.replace(/^\/coffeedant/,'')===other.path)?.reason;
  }).find(Boolean);
  const integrated=sides.find(m=>['automatic','integrated'].includes(m.brewClass));
  const separate=sides.find(m=>m.brewClass==='separate');
  let distinction='';
  if(note) {
    distinction=`<p>${e(note)}</p>`;
  }else if(integrated&&separate) {
    distinction=`<p>Choose the ${e(integrated.name)} if you want the grinder and brewer in one appliance. The ${e(separate.name)} gives you an independent grinder choice, particularly useful if you already own one.</p>`;
  }else{
    const milk=rows.find(([k])=>k==='Milk preparation');
    if(milk && milk[1] && milk[2]) {
      const automatic=milk.slice(1).findIndex(v=>/automatic|one.touch|hands.free/i.test(v));
      const manual=milk.slice(1).findIndex(v=>/manual|hand steam|hand textur/i.test(v) && !/automatic|one.touch|hands.free/i.test(v));
      if(automatic>=0&&manual>=0&&automatic!==manual)
        distinction=`<p>For less hands-on milk preparation, choose the ${e(sides[automatic].name)}. For direct control over steaming technique, choose the ${e(sides[manual].name)}.</p>`;
    }
  }
  const preference=m=>m.fit||m.verdict||m.strengths[0];
  const identical=norm(preference(a))===norm(preference(b));
  const choose=sides.map(m=>`<div><dt>When to choose the <a href="${e(m.href)}">${e(m.name)}</a></dt><dd>${e(identical?(m.caution||preference(m)):preference(m))}</dd></div>`).join('');
  if(identical&&!distinction)distinction='<p>The two reviews identify the same buyer fit. Weigh the model-specific limitations below before paying more for either machine.</p>';
  return distinction+'<dl class="cmp-decision">'+choose+'</dl>';
}
export const conditionText = value=>value==='used or pre-owned'?'Used or pre-owned':value==='bundle'?'Bundle':'Standalone machine';
const priceLabel = m=>m.condition==='bundle'?'Check bundle price on Amazon':m.condition==='used or pre-owned'?'Check used price on Amazon':'Check price on Amazon';
function photo(m,base) {
  const img=m.image;
  if(!img) return '';
  const credit=img.credit?` <span>Image: <a href="${e(img.source)}">${e(img.credit)}</a>${img.license?` · <a href="${e(img.license)}">${e(img.usage||'Usage terms')}</a>`:''}.</span>`:'';
  return `<figure><img src="${e(local(base,img.url))}" alt="${e(img.alt)}" width="550" height="370" loading="lazy" decoding="async"><figcaption>${e(img.alt)}${credit}</figcaption></figure>`;
}
const resourceLinks=(m,base)=>`<h3>${e(m.name)}</h3><ul><li><a href="${e(local(base,m.path))}">Read the full ${e(m.name)} review</a></li>${m.sources.map(s=>`<li><a href="${e(s.url)}" rel="external noopener">${e(s.label)}</a></li>`).join('')}</ul>`;
function modelSection(m,base) {
  const used=new Set([m.verdict,m.fit,m.caution].filter(Boolean));
  const facts=m.facts.filter(f=>!used.has(f.value)).slice(0,4);
  return `<section class="cmp-profile"><h3>${e(m.name)}</h3>${photo(m,base)}<p>${e(m.context||m.verdict)}</p>
    ${m.fit?`<p><strong>Who it suits.</strong> ${e(m.fit)}</p>`:''}
    ${m.caution?`<p><strong>What to weigh.</strong> ${e(m.caution)}</p>`:''}
    ${facts.length?`<dl class="cmp-facts">${facts.map(f=>`<div><dt>${e(f.label)}</dt><dd>${e(f.value)}</dd></div>`).join('')}</dl>`:''}
    <a href="${e(local(base,m.path))}">Read the ${e(m.name)} review</a></section>`;
}
function videoSection(models,base) {
  const videos=models.flatMap(m=>m.videos.map(v=>({...v,model:m.name})));
  if(!videos.length)return '';
  return `<section><h2>Watch the machines</h2><div class="cmp-films">${videos.map(v=>`<div class="cmp-film"><a href="${e(local(base,v.url))}"><img alt="" loading="lazy" decoding="async" width="256" height="144" src="${e(v.thumbnail)}"><span><small>${e(v.model)} · ${e(v.creator)}</small><strong>${e(v.title)}</strong></span></a><details data-cmp-film="${e(v.id)}"><summary>Play video here</summary><div data-cmp-player data-title="${e(v.title)}"></div></details></div>`).join('')}</div></section>`;
}
function articleHead(a,b,title,desc,url) {
  const photo=a.image||b.image;
  const image=photo?absolute(photo.url):origin+'/brand/coffeedant-social.png';
  const alt=photo?.alt||'Coffeedant espresso machine research';
  const citations=[a,b].flatMap(m=>[absolute(m.path),...m.sources.map(s=>s.url)]);
  const pageTitle=title+' | Coffeedant';
  const updated=comparisonUpdated(a,b);
  const structured={'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':origin+'/#organization',name:'Coffeedant',url:origin+'/',logo:{'@type':'ImageObject',url:origin+'/brand/coffeedant-logo.png'}},
    {'@type':'WebSite','@id':origin+'/#website',name:'Coffeedant',url:origin+'/',publisher:{'@id':origin+'/#organization'},inLanguage:'en-US'},
    {'@type':'WebPage','@id':url+'#webpage',url,name:title,description:desc,isPartOf:{'@id':origin+'/#website'},mainEntity:{'@id':url+'#article'},breadcrumb:{'@id':url+'#breadcrumb'},primaryImageOfPage:{'@type':'ImageObject',contentUrl:image,caption:alt},inLanguage:'en-US'},
    {'@type':'Article','@id':url+'#article',headline:title,description:desc,url,mainEntityOfPage:{'@id':url+'#webpage'},inLanguage:'en-US',image:[image],
      datePublished:comparisonPublished,dateModified:updated,author:{'@id':origin+'/#organization'},publisher:{'@id':origin+'/#organization'},
      about:[a,b].map(m=>({'@type':'Thing',name:m.name,url:absolute(m.path)})),citation:[...new Set(citations)]},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[[origin+'/','Coffeedant'],[origin+comparisonRoot,'Machine comparisons'],[url,title]].map(([item,name],i)=>({'@type':'ListItem',position:i+1,item,name}))}
  ]};
  return `<title>${e(pageTitle)}</title><meta name="description" content="${e(desc)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${e(url)}">
    <meta property="og:type" content="article"><meta property="og:site_name" content="Coffeedant"><meta property="og:locale" content="en_US"><meta property="og:title" content="${e(pageTitle)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${e(url)}"><meta property="og:image" content="${e(image)}"><meta property="og:image:alt" content="${e(alt)}">
    <meta property="article:published_time" content="${e(comparisonPublished)}"><meta property="article:modified_time" content="${e(updated)}">
    <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(pageTitle)}"><meta name="twitter:description" content="${e(desc)}"><meta name="twitter:image" content="${e(image)}"><meta name="twitter:image:alt" content="${e(alt)}">
    <script type="application/ld+json">${JSON.stringify(structured).replaceAll('<','\\u003c')}</script>`;
}
export function renderPair(first,second,base='/') {
  const [a,b]=[first,second].sort((x,y)=>x.id<y.id?-1:1).map(m=>({...m,href:local(base,m.path)}));
  const title=a.name+' vs '+b.name;
  const canonical=origin+pairPath(a.id,b.id);
  const desc='Compare the '+a.name+' and '+b.name+' with sourced specifications, buying trade-offs, full reviews and US listing details.';
  const rows=comparisonRows(a,b), sides=[a,b];
  const link=(path)=>e(local(base,path));
  const tableRow=([key,x,y])=>`<tr><th scope="row">${e(key)}</th><td>${e(x||'—')}</td><td>${e(y||'—')}</td></tr>`;
  const body=`<main id="main-content" class="cmp-article"><article>
    <nav aria-label="Breadcrumb"><a href="${link(comparisonRoot)}">Machine comparisons</a></nav><header><h1>${e(title)}</h1></header>
    <section class="cmp-verdict"><h2>Which machine fits your routine?</h2>${decision(a,b,rows)}</section>
    <section><h2>Side by side</h2><div class="cmp-scroll" tabindex="0" role="region" aria-label="Machine specifications"><table><caption>Specifications and review findings. A dash marks a detail the cited sources do not establish.</caption><thead><tr><th scope="col">Feature</th>${sides.map(m=>`<th scope="col"><a href="${e(m.href)}">${e(m.name)}</a></th>`).join('')}</tr></thead><tbody>${rows.map(tableRow).join('')}${tableRow(['US listing',conditionText(a.condition),conditionText(b.condition)])}<tr><th scope="row">Current price</th>${sides.map(m=>`<td><a href="${e(m.offer)}" rel="sponsored nofollow noopener">${e(priceLabel(m))}</a></td>`).join('')}</tr></tbody></table></div><p class="cmp-note">As an Amazon Associate, Coffeedant earns from qualifying purchases. Check the seller, condition and package contents on the listing.</p></section>
    <section><h2>Living with each machine</h2><div class="cmp-columns">${sides.map(m=>modelSection(m,base)).join('')}</div></section>
    ${videoSection(sides,base)}
    <section><h2>Full reviews and sources</h2><div class="cmp-columns">${sides.map(m=>`<div>${resourceLinks(m,base)}</div>`).join('')}</div></section>
    <nav class="cmp-next" aria-label="More comparisons">${sides.map(m=>`<a href="${link(machineDirectory(m.id))}">Compare ${e(m.name)} with other machines</a>`).join('')}</nav>
    </article></main>`;
  return {head:articleHead(a,b,title,desc,canonical),body};
}
export function composeArticle(shell,rendered) {
  if (!shell.includes(headMarker)||!shell.includes(articleMarker)) throw new Error('Comparison article shell is incomplete.');
  return shell.replace(headMarker,()=>rendered.head).replace(articleMarker,()=>rendered.body);
}
