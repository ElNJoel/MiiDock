import {hex,eq} from './core.mjs';
import {studio} from './studio.mjs';
export const formats=[['CHARINFO','charinfo','Switch / Switch 2 · CharInfo'],['NFSD','nfsd','Switch · StoreData'],['NFCD','nfcd','Switch · CoreData'],['FEDEx','fedex','Switch 2 · QR binario'],['CFSD','cfsd','Nintendo 3DS · StoreData'],['CFCD','cfcd','Nintendo 3DS · CoreData'],['CFED','cfed','Nintendo 3DS · QR cifrado'],['FFSD','ffsd','Wii U · StoreData'],['FFCD','ffcd','Wii U · CoreData'],['FFED','ffed','Wii U · QR cifrado'],['RSD','rsd','Wii · StoreData'],['RCD','rcd','Wii · CoreData'],['NSD','nsd','Nintendo DS · StoreData'],['NCD','ncd','Nintendo DS · CoreData'],['MNMS','mnms','Mii Studio'],['EMNMS','emnms','Mii Studio · imagen codificada'],['FSDEX','fsdex','Ver3 + extensión moderna']];
// Prefer the bundled copy; static hosting can load the pinned browser build.
export const engineSources=Object.freeze([
  './vendor/miijs.browser.esm.js',
  'https://cdn.jsdelivr.net/npm/miijs@3.1.1/dist/miijs.browser.esm.js',
  'https://unpkg.com/miijs@3.1.1/dist/miijs.browser.esm.js',
  'https://cdn.jsdelivr.net/npm/miijs@3.1.0/dist/miijs.browser.esm.js',
  'https://unpkg.com/miijs@3.1.0/dist/miijs.browser.esm.js'
]);
export function createEngineLoader(load=path=>import(path)){
  let pending;
  return function engine(){
    if(!pending)pending=(async()=>{
      const failures=[];
      for(const path of engineSources){
        try{
          const m=await load(path);
          const api=m.default?.Mii?{...m,...m.default}:m;
          if(typeof api.Mii?.create!=='function'||!api.MiiFormats||typeof api.extractMiiFromAmiibo!=='function')throw Error('MiiJS incompatible');
          return api;
        }catch(e){failures.push(e);}
      }
      throw new Error('No se pudo cargar MiiJS. Comprueba tu conexión e inténtalo de nuevo.',{cause:new AggregateError(failures)});
    })().catch(e=>{pending=null;throw e});
    return pending;
  };
}
export const engine=createEngineLoader();
export function enumValue(obj,key){let k=Object.keys(obj||{}).find(x=>x.toUpperCase()===key.toUpperCase());return k===undefined?undefined:obj[k]}
// FSDEX = Ver3 StoreData (96 bytes) + NfpStoreDataExtension (8 bytes).
// References: MiiJS README, libnx MiiNfpStoreDataExtension, 3dbrew CFLStoreData.
export function ver3CRC16(bytes){
 let crc=0;
 for(const byte of bytes){crc^=byte<<8;for(let i=0;i<8;i++)crc=((crc<<1)^((crc&0x8000)?0x1021:0))&0xffff;}
 return crc;
}
export function nativeFsdex(b){
 if(!validMii(b))throw Error('Formato Ver3 no válido');
 if(b.length===104)return b.slice(); // Preserve original modern colors and metadata.
 const result=new Uint8Array(104);
 result.set(b);
 // A 92-byte record has no two-byte pad or checksum. Recalculate for 96-byte input too.
 new DataView(result.buffer).setUint16(94,ver3CRC16(result.subarray(0,94)),false);
 const a=studio(b);
 // Legacy palette values are converted by studio(); no modern traits can be recovered
 // if the source did not include them.
 result.set([17,27,4,11,36,0,23,25].map(i=>a[i]),96);
 return result;
}
// Switch 2 QR payloads are FEDEX (144 bytes), not legacy FFED.
export async function convert(api,b,key){
 const k=key.toUpperCase();
 if(k==='FSDEX'&&validMii(b))return nativeFsdex(b);
 const format=enumValue(api?.MiiFormats,k);
 if(format===undefined)throw Error(k==='FEDEX'||k==='FSDEX'?'MiiJS no admite Switch 2. Actualiza el motor.':'Formato no disponible en esta versión de MiiJS');
 const m=await api.Mii.create(b.slice()),out=await m.encode(format);
 if(!out||!out.length)throw Error('Conversión vacía');
 const bytes=new Uint8Array(out),size={FEDEX:144,FSDEX:104}[k];
 if(size&&bytes.length!==size)throw Error('Tamaño de exportación Switch 2 incorrecto');
 return bytes;
}
export async function miiQR(api,b,consoleName){
 let out,payload;
 if(consoleName.toUpperCase()==='SWITCH2'){
  payload=await convert(api,b,'FEDEX');
  if(typeof api.makeQR!=='function'||typeof api.scanQR!=='function')throw Error('MiiJS no admite Switch 2. Actualiza el motor.');
  out=await api.makeQR(payload.slice(),{noRenderMii:true,size:512,margin:32});
 }else{
  const m=await api.Mii.create(b.slice()),target=enumValue(api.ConsoleFormats,consoleName);
  if(target===undefined)throw Error('Consola no disponible');
  out=await m.toQR(target,{noRenderMii:true,size:512});
 }
 const bytes=new Uint8Array(out);
 if(hex(bytes.slice(0,8))!=='89504e470d0a1a0a')throw Error('MiiJS no devolvió un PNG');
 if(payload){const scanned=await api.scanQR(bytes);if(!scanned||!eq(new Uint8Array(scanned),payload))throw Error('El QR no contiene los datos Switch 2 correctos');}
 return bytes;
}
export function validMii(b){return b instanceof Uint8Array&&[92,96,104].includes(b.length)&&b[0]===3}
export function safeName(s){return (s||'Mii').replace(/[<>:"/\\|?*\u0000-\u001f]/g,'_').trim().slice(0,60)||'Mii'}
export function serializeLibrary(records){return JSON.stringify({schema:'mii-studio-library-1',records},null,2)}
export function parseLibrary(text){let v=JSON.parse(text);if(v.schema!=='mii-studio-library-1'||!Array.isArray(v.records)||v.records.length>250)throw Error('Copia de biblioteca no válida');return v.records.map(r=>{if(typeof r.label!=='string'||r.label.length>100||typeof r.hex!=='string'||!/^(?:[0-9a-f]{2}){92,104}$/.test(r.hex))throw Error('Registro inválido');let b=fromHex(r.hex);if(!validMii(b))throw Error('Mii inválido');return {label:r.label,hex:r.hex,date:typeof r.date==='string'?r.date.slice(0,30):'',source:typeof r.source==='string'?r.source.slice(0,16):''}})}
export const fromHex=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16));
export function mergeLibrary(old,added){let m=new Map(old.map(r=>[r.hex,r]));for(let r of added)m.set(r.hex,r);if(m.size>250)throw Error('Máximo 250 Miis');return [...m.values()]}
