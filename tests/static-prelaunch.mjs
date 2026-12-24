import { readFileSync, existsSync, statSync } from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(ROOT, 'index.html');
const html = readFileSync(htmlPath, 'utf8');
const checks = [];
const check = (name, pass, detail='') => {
  checks.push({name, pass:Boolean(pass), detail});
  console.log(`${pass?'PASS':'FAIL'}  ${name}${detail ? ' — '+detail : ''}`);
};

const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attrs, body]) => !/\bsrc\s*=/.test(attrs) && !/type\s*=\s*["'](?:application\/(?:ld\+)?json|application\/json)["']/i.test(attrs) && body.trim());
let syntaxErrors = [];
scripts.forEach(([, , body], index) => {
  try { new vm.Script(body, { filename:`index.html:inline-script-${index+1}.js` }); }
  catch (error) { syntaxErrors.push({index:index+1,message:error.message}); }
});
check('Inline JavaScript blocks compile', scripts.length>0 && syntaxErrors.length===0, `${scripts.length} block(s); ${syntaxErrors.length} syntax error(s)`);

const refs = [...new Set([...html.matchAll(/(?:src|href)\s*=\s*["'](\/?assets\/[^"'?#]+)["']/gi)].map(m=>m[1]))];
const missing = refs.filter(ref => {
  const file = path.resolve(ROOT, ref.replace(/^\//,''));
  return !file.startsWith(ROOT+path.sep) || !existsSync(file) || !statSync(file).isFile();
});
check('Referenced local assets exist', missing.length===0, `${refs.length} reference(s); missing: ${missing.join(', ')||'none'}`);

const componentDir = path.join(ROOT,'assets/pc-components');
const webps = ['01_cpu_processor.webp','02_graphics_card.webp','03_motherboard.webp','04_memory_ram.webp','05_storage_ssd_hdd.webp','06_power_supply.webp','07_cpu_cooling.webp','08_pc_case.webp','09_case_fans.webp'];
const badWebp = webps.filter(name=>{
  const file=path.join(componentDir,name);
  if(!existsSync(file)) return true;
  const b=readFileSync(file);
  return b.length<12 || b.toString('ascii',0,4)!=='RIFF' || b.toString('ascii',8,12)!=='WEBP';
});
check('Nine local PC component assets have valid WebP signatures', badWebp.length===0, badWebp.join(', ')||'all nine valid');

const digitalBlock = html.slice(html.indexOf('const DIGITAL_OPTION_PROFILES = {'), html.indexOf('\n};', html.indexOf('const DIGITAL_OPTION_PROFILES = {')) + 3);
const digitalCounts = [...digitalBlock.matchAll(/digitalEntry\(/g)].length;
const categoryCounts = [...digitalBlock.matchAll(/"([^"]+)": \[/g)].map((match, index, all) => {
  const start = match.index + match[0].length;
  const end = all[index+1]?.index ?? digitalBlock.indexOf('\n};', start);
  return {name:match[1], count:[...digitalBlock.slice(start,end).matchAll(/digitalEntry\(/g)].length};
});
check('Digital Library has at least 15 entries in every category', categoryCounts.length===5 && categoryCounts.every(x=>x.count>=15), categoryCounts.map(x=>x.name+': '+x.count).join('; '));
check('Digital Library uses a fixed split-view dialog', html.includes('digital-detail-pane') && html.includes('digital-dialog-content') && html.includes('position:fixed!important'), 'separate format index and persistent detail pane');
check('Digital Library option selection does not trigger page scrolling', !html.includes("digital-options-panel')?.scrollIntoView") && !html.includes("digital-option-detail').scrollIntoView"), 'no forced scroll on category or option selection');
const detailStart = html.indexOf('function digitalOptionDetailMarkup(');
const detailEnd = html.indexOf('\nfunction renderDigitalOptions(', detailStart);
const detailFn = detailStart >= 0 && detailEnd > detailStart ? html.slice(detailStart, detailEnd) : '';
let detailMarkup = '';
let detailError = '';
try {
  const sandbox = { escapeHTML: value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])) };
  vm.runInNewContext(detailFn + '\ndetailMarkup = digitalOptionDetailMarkup("Digital Games & Editions", {title:"Grand Theft Auto V — Editions",tag:"GAME EDITION",detail:"Compare editions",examples:"GTA V base game; Premium Edition; Expanded & Enhanced release",what:"Compare game editions."});', sandbox);
  detailMarkup = sandbox.detailMarkup;
} catch(error) { detailError = error.message; }
check('Digital detail renderer accepts catalogue example strings', Boolean(detailMarkup) && detailMarkup.includes('GTA V base game') && detailMarkup.includes('Expanded &amp; Enhanced release'), detailError || 'string examples safely converted to list items');
const digitalRenderFn = html.slice(html.indexOf('function renderDigitalOptions('), html.indexOf('function closeDigitalOptions(', html.indexOf('function renderDigitalOptions(')));
check('Digital Library uses a native accessible dialog', html.includes('<dialog class="digital-options-panel" id="digital-options-panel"') && digitalRenderFn.includes('panel.showModal()') && html.includes('function closeDigitalOptions()') && html.slice(html.indexOf('function closeDigitalOptions()'),html.indexOf('function openCategory(',html.indexOf('function closeDigitalOptions()'))).includes('panel.close()'), 'native dialog with browser-managed focus and Escape handling');
check('Digital Library renders dialog content before opening', digitalRenderFn.indexOf('panel.innerHTML =') >= 0 && digitalRenderFn.indexOf('panel.innerHTML =') < digitalRenderFn.indexOf('panel.showModal()'), 'content is built before showModal');
check('Digital Library hero and category cards use the rebuilt layout', html.includes('digital-hero-art') && html.includes('digital-hero-stats') && html.includes('digital-platform-chip') && html.includes('digital-card-media'), 'hero visual, data summary, platform chips and category-specific imagery');
check('Digital Library has responsive modal and category layouts', html.includes('grid-template-columns:minmax(290px,.78fr)') && html.includes('@media(max-width:680px)') && html.includes('height:min(820px,calc(100dvh - 52px))'), 'bounded native dialog with mobile layout');
check('Digital Library contains no purchase availability disclaimer', !/not available for purchase|planning profiles only|no live offers|no prices|not for sale/i.test(html), 'no unwanted purchase or inventory disclaimer');
check('Digital Library dialog has explicit dark-mode contrast tokens', html.includes('digital-library-dark-dialog') && html.includes('html[data-theme="dark"] #view-digital .digital-dialog-head') && html.includes('html[data-theme="dark"] #view-digital .digital-dialog-foot'), 'dark modal header, option list, detail pane and footer receive dedicated contrast styles');


const result = { startedAt:new Date().toISOString(), scriptBlocks:scripts.length, localAssetReferences:refs.length, checks, passed:checks.filter(x=>x.pass).length, failed:checks.filter(x=>!x.pass).length };
console.log('STATIC QA SUMMARY',JSON.stringify(result,null,2));
if(result.failed) process.exitCode=1;
