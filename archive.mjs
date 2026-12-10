// Small dependency-free ZIP writer (stored entries, UTF-8, CRC32).
import {crc32,join} from './core.mjs';
const enc=new TextEncoder();
export function makeZip(entries){
  if(!entries.length||entries.length>65535)throw Error('No hay archivos para empaquetar');
  let parts=[],central=[],offset=0,centralLength=0,seen=new Set();
  for(const [name,data] of entries){
    if(typeof name!=='string'||!name||/[\\/\u0000-\u001f]/.test(name)||name==='.'||name==='..'||seen.has(name))throw Error('Nombre de archivo ZIP inválido');seen.add(name);
    let n=enc.encode(name),b=typeof data==='string'?enc.encode(data):data;if(!(b instanceof Uint8Array)||n.length>65535)throw Error('Entrada ZIP inválida');
    let crc=crc32(b),local=new Uint8Array(30+n.length),l=new DataView(local.buffer);
    l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,33,true);l.setUint32(14,crc,true);l.setUint32(18,b.length,true);l.setUint32(22,b.length,true);l.setUint16(26,n.length,true);local.set(n,30);
    let c=new Uint8Array(46+n.length),v=new DataView(c.buffer);v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);v.setUint16(8,0x800,true);v.setUint16(14,33,true);v.setUint32(16,crc,true);v.setUint32(20,b.length,true);v.setUint32(24,b.length,true);v.setUint16(28,n.length,true);v.setUint32(42,offset,true);c.set(n,46);
    parts.push(local,b);central.push(c);offset+=local.length+b.length;centralLength+=c.length;
  }
  let end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,entries.length,true);e.setUint16(10,entries.length,true);e.setUint32(12,centralLength,true);e.setUint32(16,offset,true);return join(...parts,...central,end);
}
export function filterLibrary(records,query='',sort='recent'){
 const q=query.trim().toLocaleLowerCase();return records.filter(r=>r.label.toLocaleLowerCase().includes(q)).sort((a,b)=>sort==='name'?a.label.localeCompare(b.label,'es',{sensitivity:'base'}):b.date.localeCompare(a.date));
}
