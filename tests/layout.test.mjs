import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {translate} from '../i18n.mjs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
test('all direct UI references remain present after layout changes',()=>{
 const html=read('index.html'), app=read('app.mjs');const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 for(const m of app.matchAll(/(?:\$|ui|literal)\('([^']+)'/g))assert.ok(ids.includes(m[1]),m[1]);
 for(const name of ['read','mii','export','library','settings','about'])assert.ok(html.includes(`data-tab="${name}"`));
});
test('concise navigation, translations and attribution',()=>{
 assert.equal(translate('Abrir BIN','en'),'Open BIN');assert.equal(translate('Guardar Mii','en'),'Save Mii');
 for(const f of ['README.md','README.es.md']){const doc=read(f);assert.ok(doc.includes('Stewared'));assert.ok(doc.includes('InfiniMii'));assert.ok(doc.includes('MiiJS'));assert.doesNotMatch(doc,/GitHub Pages|GitHub Actions|deploy|despliegue/i)}
});
