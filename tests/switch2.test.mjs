import {test} from 'node:test';
import assert from 'node:assert/strict';
import {convert,miiQR} from '../extras.mjs';
const source=new Uint8Array(96);source[0]=3;
const payload=Uint8Array.from({length:144},(_,i)=>i);
const png=Uint8Array.of(137,80,78,71,13,10,26,10);
function mock({badLength=false,badQR=false}={}){return {MiiFormats:{FEDEX:'fedex',FSDEX:'fsdex'},Mii:{create:async()=>({encode:async f=>f==='fedex'?(badLength?payload.slice(0,112):payload):new Uint8Array(104),toQR:()=>{throw Error('Legacy QR must not be used')}})},makeQR:async bytes=>{assert.deepEqual(bytes,payload);return png},scanQR:async()=>badQR?payload.slice(0,112):payload}}
test('Switch 2 formats have their correct sizes',async()=>{assert.equal((await convert(mock(),source,'FEDEX')).length,144);assert.equal((await convert(mock(),source,'FSDEX')).length,104);await assert.rejects(convert(mock({badLength:true}),source,'FEDEX'),/Tamaño/)});
test('existing FSDEX exports losslessly even with older engine',async()=>{const b=new Uint8Array(104);b[0]=3;b[103]=17;assert.deepEqual(await convert({MiiFormats:{}},b,'FSDEX'),b)});
test('Switch 2 QR uses FEDEX bytes and verifies the result',async()=>{assert.deepEqual(await miiQR(mock(),source,'SWITCH2'),png);await assert.rejects(miiQR(mock({badQR:true}),source,'SWITCH2'),/QR no contiene/)});
test('old engine cannot silently generate a legacy QR for Switch 2',async()=>{await assert.rejects(miiQR({MiiFormats:{FFED:'ffed'}},source,'SWITCH2'),/no admite Switch 2/)});
