import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {convert as realConvert} from '../extras.mjs';
const app=readFileSync(new URL('../app.mjs',import.meta.url),'utf8');
// Exercise the actual export handler and download code without a browser or external CDN.
function harness({fail=false,native=false}={}){
 const elements={downloadLinks:{children:[],replaceChildren(){this.children=[]},append(a){this.children.push(a)}},downloadReady:{hidden:true},targetFormat:{value:native?'FSDEX':'CHARINFO'}};
 const logs=[],clicks=[],revoked=[];let counter=0;
 const ctx=vm.createContext({Blob,Uint8Array,Promise,Error,setTimeout,clearTimeout,console,
  $:id=>{if(!elements[id])throw Error('Unknown UI ID '+id);return elements[id]},
  URL:{createObjectURL(b){assert.equal(b.size,native?104:88);return 'blob:test'+(++counter)},revokeObjectURL(u){revoked.push(u)}},
  document:{createElement(){return {click(){clicks.push(this.download)}}}},
  log:m=>logs.push(m),err:e=>logs.push('Error: '+e.message),refresh(){},
  mii:native?Uint8Array.from(Buffer.from('AwEAMAAAAAAAAAAAgAAAAOz/gtIAAAAAABBuAG8AIABuAGEAbQBlAAAAAAAAAEBAgQBEAAJoRBgGNEYUgRIXaA0AACkAUkhQAAAAAAAAAAAAAAAAAAAAAAAAAAAAALQV','base64')):Uint8Array.of(3),version:1,exportBusy:false,
  engine:async()=>{if(fail||native)throw Error('Engine offline');return {}},
  convert:native?realConvert:async()=>new Uint8Array(88),formats:[['CHARINFO','charinfo'],['FSDEX','fsdex']],outName:()=> 'Test',confirm:()=>true,t:s=>s
 });
 elements.convertMii={};
 const downloadCode=app.slice(app.indexOf('let downloadURLs=[];'),app.indexOf('function selectTab('));
 const actionCode=app.slice(app.indexOf('async function withMii('),app.indexOf('for(let [key,ext,label] of formats)'));
 const handler=app.slice(app.indexOf("$('convertMii').onclick="),app.indexOf("$('jsonMii').onclick="));
 vm.runInContext(downloadCode+actionCode+handler,ctx);
 return {elements,logs,clicks,revoked,ctx};
}
test('export button generates a persistent manual link and starts download',async()=>{
 const h=harness();await h.elements.convertMii.onclick();
 assert.deepEqual(h.clicks,['Test.charinfo']);assert.equal(h.elements.downloadReady.hidden,false);
 const link=h.elements.downloadLinks.children[0];assert.equal(link.download,'Test.charinfo');assert.equal(link.textContent,'Test.charinfo · 88 B');assert.equal(h.revoked.length,0);
 assert.equal(h.logs.at(-1),'Archivo listo para descargar.');assert.equal(h.ctx.exportBusy,false);
 await h.elements.convertMii.onclick();assert.deepEqual(h.revoked,['blob:test1']);assert.equal(h.elements.downloadLinks.children.length,1);
});
test('engine failure is reported and button can be retried',async()=>{
 const h=harness({fail:true});await h.elements.convertMii.onclick();assert.equal(h.logs.at(-1),'Error: Engine offline');assert.equal(h.ctx.exportBusy,false);assert.equal(h.clicks.length,0);assert.equal(h.elements.downloadReady.hidden,true);
});

test('actual FSDEX export button downloads with MiiJS offline',async()=>{
 const h=harness({native:true});await h.elements.convertMii.onclick();
 assert.deepEqual(h.clicks,['Test.fsdex']);assert.equal(h.elements.downloadLinks.children[0].textContent,'Test.fsdex · 104 B');
 assert.equal(h.logs.at(-1),'Archivo listo para descargar.');assert.equal(h.ctx.exportBusy,false);
});
