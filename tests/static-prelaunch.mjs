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

const result = { startedAt:new Date().toISOString(), scriptBlocks:scripts.length, localAssetReferences:refs.length, checks, passed:checks.filter(x=>x.pass).length, failed:checks.filter(x=>!x.pass).length };
console.log('STATIC QA SUMMARY',JSON.stringify(result,null,2));
if(result.failed) process.exitCode=1;
