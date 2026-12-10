// Run only with a real HTTP-served vendor bundle, in the publishing workflow.
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try {
 const offline=await browser.newPage({acceptDownloads:true});
 await offline.route('**/vendor/**',route=>route.abort());
 await offline.route('https://**',route=>route.abort());
 await offline.goto('http://127.0.0.1:8765/');
 await offline.locator('#demo').click();
 await offline.locator('[data-tab="export"]').click();
 await offline.locator('#targetFormat').selectOption('FSDEX');
 const download=offline.waitForEvent('download');
 await offline.locator('#convertMii').click();
 const file=await download;
 assert.match(file.suggestedFilename(),/\.fsdex$/);
 assert.match(await offline.locator('#downloadLinks').innerText(),/104 B/);
 await offline.close();
 const page=await browser.newPage();
 await page.goto('http://127.0.0.1:8765/');
 const result=await page.evaluate(async()=>{
  const {convert,miiQR,enumValue}=await import('/extras.mjs');
  const m=await import('/vendor/miijs.browser.esm.js');
  const api=m.default?.Mii?{...m,...m.default}:m;
  if(enumValue(api.MiiFormats,'FEDEX')===undefined||enumValue(api.MiiFormats,'FSDEX')===undefined)throw Error('The bundled MiiJS has no FEDEX/FSDEX support');
  const sample=Uint8Array.from(atob('AwEAMAAAAAAAAAAAgAAAAOz/gtIAAAAAABBuAG8AIABuAGEAbQBlAAAAAAAAAEBAgQBEAAJoRBgGNEYUgRIXaA0AACkAUkhQAAAAAAAAAAAAAAAAAAAAAAAAAAAAALQV'),c=>c.charCodeAt(0));
  const charinfo=await convert(api,sample,'CHARINFO');
  const fsdex=await convert(api,sample,'FSDEX');
  const fedex=await convert(api,fsdex,'FEDEX');
  const png=await miiQR(api,fsdex,'SWITCH2');
  const scanned=await api.scanQR(png);
  await api.Mii.create(fedex); // Verify the encrypted export can be decoded by MiiJS.
  return {charinfo:charinfo.length,fsdex:fsdex.length,fedex:fedex.length,qr:scanned?.length};
 });
 assert.deepEqual(result,{charinfo:88,fsdex:104,fedex:144,qr:144});
 console.log('Browser bundle:',result);
} finally { await browser.close(); }
