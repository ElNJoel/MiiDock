import {test} from 'node:test';
import assert from 'node:assert/strict';
import {preferredLanguage,translate,messages} from '../i18n.mjs';
import {fieldNames} from '../studio.mjs';
import {readFileSync} from 'node:fs';
test('language detection and explicit preference',()=>{
 assert.equal(preferredLanguage(null,['es-EC']),'es');assert.equal(preferredLanguage(null,['en-US']),'en');assert.equal(preferredLanguage(null,['ja-JP']),'en');assert.equal(preferredLanguage('en',['es-EC']),'en');assert.equal(preferredLanguage('es',['en-US']),'es');assert.equal(preferredLanguage(undefined,[]),'en');
});
test('static and dynamic messages, Spanish unchanged and unknown data preserved',()=>{
 assert.equal(translate('Leer amiibo','en'),'Read amiibo');assert.equal(translate('Leer amiibo','es'),'Leer amiibo');assert.equal(translate('Leídos 245/540 bytes','en'),'Read 245/540 bytes');assert.equal(translate('4 de 10 Miis','en'),'4 of 10 Miis');assert.equal(translate('Error: HMAC no válido: claves incompatibles o BIN dañado.','en'),'Error: Invalid HMAC: incompatible keys or damaged BIN.');assert.equal(translate('Ficha encontrada: Peach','en'),'Details found: Peach');assert.equal(translate('NJoel','en'),'NJoel');
});
test('all 46 appearance fields translated',()=>{assert.equal(fieldNames.length,46);for(const field of fieldNames)assert.ok(Object.hasOwn(messages,field),field)});
test('Pages deploys both languages and translation module',()=>{const yaml=readFileSync(new URL('../.github/workflows/pages.yml',import.meta.url),'utf8');for(const file of ['i18n.mjs','README.es.md','CREDITS.es.md'])assert.ok(yaml.includes(file));const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(html,/id="language"/);assert.match(html,/value="en"/);assert.match(html,/value="es"/)});
