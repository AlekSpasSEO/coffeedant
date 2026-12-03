import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {contentId,sameSourcePage} from '../core.mjs';
import {validatedRoutes} from '../build.mjs';

const {practical} = JSON.parse(await readFile(new URL('../../../src/data/journal-route-migration.json',import.meta.url),'utf8'));
test('moved guides keep their existing localized URL and confirmed page identity',()=>{
  for(const [former,current] of Object.entries(practical)){
    const id=contentId(former);
    assert.equal(contentId(current),id);
    assert.ok(sameSourcePage(former,current));
    const cache={routes:{[id]:{sourcePath:former,path:'/lokale-gids/'}}};
    const paths=validatedRoutes({pages:[{id,sourcePath:current}]},cache);
    assert.equal(paths.get(current),'/lokale-gids/');
  }
  assert.ok(!sameSourcePage('/guide/latte-at-home/','/guide/espresso-dosing/'));
});
