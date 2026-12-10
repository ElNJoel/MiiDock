// Ver3 bit layout: https://3dbrew.org/wiki/Mii ; Studio field order and color mapping
// documented by Arian Kordi: https://gist.github.com/ariankordi/e6e66b8b03b1424d6e4e489fd9dd83bf
import {hex} from './core.mjs';
// Each tuple is [byte offset, starting bit, width] in the little-endian Ver3 record.
const fields=[[66,3,3],[66,0,3],[47,0,8],[53,5,3],[52,6,3],[54,0,5],[53,1,4],[52,0,6],[54,5,4],[55,1,5],[57,4,3],[56,5,3],[58,0,5],[57,0,4],[56,0,5],[58,5,4],[59,1,5],[48,5,3],[49,4,4],[48,1,4],[49,0,4],[25,2,4],[24,0,1],[68,4,3],[68,7,4],[68,0,4],[69,3,5],[51,0,3],[51,3,1],[50,0,8],[46,0,8],[70,1,4],[70,0,1],[70,5,5],[71,2,5],[63,5,3],[62,6,3],[63,1,4],[62,0,6],[64,0,5],[66,6,4],[64,5,3],[67,2,5],[60,5,4],[60,0,5],[61,1,5]];
export function studio(b){if(b.length<92||b[0]!==3)throw Error('Formato Ver3 no válido');let a=Uint8Array.from(fields,([o,s,n])=>((b[o]|(b[o+1]<<8))>>s)&((1<<n)-1));for(const i of [0,11,27])if(!a[i])a[i]=8;a[4]+=8;a[36]+=19;a[23]=a[23]===0?8:a[23]<6?a[23]+13:a[23];// NfpStoreDataExtension, in source order: skin, hair, eyes, brows, mouth,
// beard, glasses color, glasses model. See yuzu mii_types.h and Switchbrew NFC.
// An extension is supplied only when present in the source; zero is a valid color.
if(b.length===104){
 const e=b.slice(96);if(e[0]>9||e.slice(1,7).some(x=>x>99)||e[7]>19)throw Error('Extensión moderna fuera de rango');
 [17,27,4,11,36,0,23,25].forEach((n,i)=>a[n]=e[i]);
}return a}
export function studioURL(b){let out=new Uint8Array(47);studio(b).forEach((v,i)=>out[i+1]=(7+(v^out[i]))&255);return hex(out)}

export const fieldNames=['Color barba','Tipo barba','Complexión','Aspecto ojos','Color ojos','Rotación ojos','Tamaño ojos','Modelo ojos','Separación ojos','Altura ojos','Aspecto cejas','Color cejas','Rotación cejas','Tamaño cejas','Modelo cejas','Separación cejas','Altura cejas','Color piel','Maquillaje','Forma rostro','Arrugas','Color favorito','Género','Color gafas','Tamaño gafas','Modelo gafas','Altura gafas','Color cabello','Cabello invertido','Modelo cabello','Estatura','Tamaño lunar','Lunar','Posición X lunar','Posición Y lunar','Aspecto boca','Color boca','Tamaño boca','Modelo boca','Altura boca','Tamaño bigote','Modelo bigote','Altura bigote','Tamaño nariz','Modelo nariz','Altura nariz'];
export function renderURL(b,{angle=0,type='all_body',expression='normal'}={}){return 'https://studio.mii.nintendo.com/miis/image.png?'+new URLSearchParams({type,width:'512',instanceCount:'1',expression,characterRotateY:String(angle),bgColor:'FFFFFF00',data:studioURL(b)}).toString()}
