import {test} from 'node:test';
import assert from 'node:assert/strict';
import {convert,miiQR,nativeFsdex,ver3CRC16} from '../extras.mjs';
const source=new Uint8Array(96);source[0]=3;
const payload=Uint8Array.from({length:144},(_,i)=>i);
const png=Uint8Array.of(137,80,78,71,13,10,26,10);
function mock({badLength=false,badQR=false}={}){return {MiiFormats:{FEDEX:'fedex',FSDEX:'fsdex'},Mii:{create:async()=>({encode:async f=>f==='fedex'?(badLength?payload.slice(0,112):payload):new Uint8Array(104),toQR:()=>{throw Error('Legacy QR must not be used')}})},makeQR:async bytes=>{assert.deepEqual(bytes,payload);return png},scanQR:async()=>badQR?payload.slice(0,112):payload}}
test('Switch 2 formats have their correct sizes',async()=>{assert.equal((await convert(mock(),source,'FEDEX')).length,144);assert.equal((await convert(mock(),source,'FSDEX')).length,104);await assert.rejects(convert(mock({badLength:true}),source,'FEDEX'),/Tamaño/)});
test('existing FSDEX exports losslessly even with older engine',async()=>{const b=new Uint8Array(104);b[0]=3;b[103]=17;assert.deepEqual(await convert({MiiFormats:{}},b,'FSDEX'),b)});
test('Switch 2 QR uses FEDEX bytes and verifies the result',async()=>{assert.deepEqual(await miiQR(mock(),source,'SWITCH2'),png);await assert.rejects(miiQR(mock({badQR:true}),source,'SWITCH2'),/QR no contiene/)});
test('old engine cannot silently generate a legacy QR for Switch 2',async()=>{await assert.rejects(miiQR({MiiFormats:{FFED:'ffed'}},source,'SWITCH2'),/no admite Switch 2/)});

const guest=Uint8Array.from(Buffer.from('AwEAMAAAAAAAAAAAgAAAAOz/gtIAAAAAABBuAG8AIABuAGEAbQBlAAAAAAAAAEBAgQBEAAJoRBgGNEYUgRIXaA0AACkAUkhQAAAAAAAAAAAAAAAAAAAAAAAAAAAAALQV','base64'));
test('FSDEX exports legacy Ver3 without any MiiJS and maps all 8 fields',async()=>{
 const out=await convert(null,guest,'FSDEX');assert.equal(out.length,104);
 assert.deepEqual(out.slice(0,96),guest);assert.deepEqual([...out.slice(96)],[4,8,8,8,19,8,8,0]);
 assert.equal(ver3CRC16(guest.slice(0,94)),0xb415);
 assert.equal(ver3CRC16(new TextEncoder().encode('123456789')),0x31c3);
});
test('92-byte CoreData gains zero pad and correct big-endian CRC16',()=>{
 const out=nativeFsdex(guest.slice(0,92));assert.deepEqual(out,nativeFsdex(guest));
});
test('modern extension preserved exactly, including color zero',()=>{
 const b=nativeFsdex(guest);b.set([9,0,99,30,22,4,18,19],96);
 const out=nativeFsdex(b);assert.deepEqual(out,b);assert.notEqual(out,b);
});
