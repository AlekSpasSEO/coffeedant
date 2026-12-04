import test from 'node:test';
import assert from 'node:assert/strict';
import {journalRedirects,rewriteJournalHref,rewriteJournalHtml} from '../migrate-journal-links.mjs';

test('blog and guide links preserve queries and section anchors',()=>{
 assert.equal(rewriteJournalHref('/blog/espresso-dosing/?from=menu#guide'),'/guide/espresso-dosing/?from=menu#guide');
 assert.equal(rewriteJournalHref('https://coffeedant.com/journal/espresso-machines-for-beginners/#compare'),'https://coffeedant.com/espresso-machine/beginners/#compare');
});
test('preview links retain the GitHub Pages base',()=>{
 assert.equal(rewriteJournalHref('/coffeedant/blog/espresso-dosing/#guide'),'/coffeedant/guide/espresso-dosing/#guide');
 assert.equal(rewriteJournalHref('https://alekspasseo.github.io/coffeedant/blog/'),'https://alekspasseo.github.io/coffeedant/blog/');
});
test('external sources, assets and product reviews are not migrated',()=>{
 for(const href of ['https://example.com/blog/espresso-dosing/','https://coffeedant.com.evil.example/blog/espresso-dosing/','/espresso-machine/breville-bambino/','/journal/documentary/americano-cup.webp','#guide','mailto:ace@growthradical.com'])assert.equal(rewriteJournalHref(href),href);
});
test('link migration preserves all article text, markup and entity bytes',()=>{
 const source='<article><p>Espresso&#8217;s texture &amp; aroma: 1:2.</p><a href="/blog/espresso-dosing/#guide">Dose</a><script>const words="&amp; &#8217;";</script></article>';
 assert.equal(rewriteJournalHtml(source),source.replace('/blog/espresso-dosing/','/guide/espresso-dosing/'));
});

test('restored buying-guide canonicals are not redirected into the Journal',()=>{
 assert.equal(rewriteJournalHref('/espresso-machine/cheap-budget-under-500/'),'/espresso-machine/cheap-budget-under-500/');
 assert.equal(rewriteJournalHref('/coffeedant/journal/budget-espresso-machines-under-500/'),'/coffeedant/espresso-machine/cheap-budget-under-500/');
});

test('each former practical article goes straight to its final canonical', () => {
  const oldBlog = ['conical-vs-flat-burr-grinders', 'espresso-dosing', 'espresso-tamp-guide', 'espresso-techniques', 'golden-ratio-espresso', 'ground-distribution', 'nordic-style-coffee'];
  const practicalFeatures = ['dark-roast-americano', 'water-hidden-ingredient', 'freshness-clock'];
  for (const slug of [...oldBlog, ...practicalFeatures]) {
    const final = '/guide/' + slug + '/';
    const aliases = ['/journal/' + slug];
    if (oldBlog.includes(slug)) aliases.push('/blog/' + slug);
    for (const alias of aliases) {
      for (const suffix of ['', '/']) {
        assert.equal(rewriteJournalHref(alias + suffix + '?from=test#recipe'), final + '?from=test#recipe');
      }
    }
    assert.equal(rewriteJournalHref(final), final);
    assert.equal(journalRedirects[final], undefined);
  }
});

test('the restored Blog and its new stories keep their own URLs', () => {
  for (const path of ['/blog/', '/blog/a-new-coffee-question/?from=menu']) assert.equal(rewriteJournalHref(path), path);
});

test('reported features retain their Journal permalinks', () => {
  for (const slug of ['istanbul-coffeehouses', 'coffeehouse-public-life', 'coffee-colonial-world', 'kopi-luwak', 'robusta-reconsidered', 'decaf-renaissance', 'fermentation-frontier']) {
    const route = '/journal/' + slug + '/';
    assert.equal(rewriteJournalHref(route), route);
    assert.equal(journalRedirects[route], undefined);
  }
});
