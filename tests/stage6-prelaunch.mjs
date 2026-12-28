import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const axePath = require.resolve('axe-core');
const results = { commit: 'e5e5ba657972b0483d84650cc8ea0803e0e14ed5', startedAt: new Date().toISOString(), checks: [], totals: {}, issues: [] };
const check = (name, pass, detail = '') => {
  results.checks.push({ name, pass: Boolean(pass), detail });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};
const count = async (locator) => locator.count();
const mime = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml', '.png':'image/png', '.webp':'image/webp', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.json':'application/json' };

const server = createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = path.resolve(ROOT, pathname === '/' ? 'index.html' : '.' + pathname);
  if (!file.startsWith(ROOT + path.sep) && file !== path.join(ROOT, 'index.html')) { res.writeHead(403).end(); return; }
  if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control':'no-store' });
  createReadStream(file).pipe(res);
});

let browser;
try {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width:1440, height:900 } });
  await page.emulateMedia({ reducedMotion:'reduce' });
  page.setDefaultTimeout(6000);
  const pageErrors = [], consoleErrors = [], failedRequests = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('requestfailed', r => { if (!r.failure()?.errorText?.includes('ERR_ABORTED')) failedRequests.push({url:r.url(),error:r.failure()?.errorText}); });

  const response = await page.goto(base, { waitUntil:'domcontentloaded' });
  await page.waitForTimeout(500);
  check('Static preview source serves HTTP 200', response?.status() === 200, String(response?.status()));
  check('Page title present', Boolean(await page.title()));
  await page.addScriptTag({ path: axePath });

  const axeScans = [];
  async function scanAxe(label) {
    await page.waitForTimeout(180); // allow route/theme transitions to settle before contrast and landmark checks
    const scan = await page.evaluate(async () => {
      const r = await axe.run(document, { runOnly:{ type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','best-practice'] } });
      return { violations:r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.map(n=>n.target)})), incomplete:r.incomplete.length };
    });
    axeScans.push({ label, ...scan });
    check(`axe-core scan: ${label}`, scan.violations.length === 0, scan.violations.map(v => `${v.id}: ${v.nodes.map(target => target.join(' ')).join(', ')}`).join(' | ') || `${scan.incomplete} incomplete`);
  }
  async function go(route) {
    await page.locator(route === "home" ? "#site-header .brand[data-route=\"home\"]" : `#site-header .desktop-nav [data-route="${route}"]`).click();
    await page.locator(`#view-${route}`).waitFor({ state:'visible' });
  }
  async function duplicateIds(label) {
    const d = await page.locator('[id]').evaluateAll(es => {
      const a = es.map(e=>e.id), seen = new Set(); return a.filter(id => seen.has(id) || !seen.add(id));
    });
    check(`No duplicate live DOM IDs: ${label}`, d.length === 0, d.join(', ') || 'none');
  }

  await scanAxe('Home');
  await duplicateIds('Home');
  const routes = ['catalogue','builders','performance','digital','about','home'];
  for (const route of routes) {
    await go(route);
    check(`Navigation: ${route}`, await page.locator(`#view-${route}`).isVisible());
    await duplicateIds(route);
    if (route !== 'home') await scanAxe(route === 'catalogue' ? 'Explore' : route === 'builders' ? 'Build' : route === 'performance' ? 'Performance Lab' : route === 'digital' ? 'Digital Library' : 'About');
  }

  await go('catalogue');
  const initialCards = await count(page.locator('.category-card'));
  check('Catalogue contains all 48 categories', initialCards === 48, String(initialCards));
  await page.locator('#catalogue-type-filter').selectOption('physical');
  const physical = await count(page.locator('.category-card'));
  check('Physical filter returns 43 categories', physical === 43, String(physical));
  await page.locator('#catalogue-type-filter').selectOption('digital');
  const digital = await count(page.locator('.category-card'));
  check('Digital filter returns five categories', digital === 5, String(digital));
  await page.locator('#catalogue-type-filter').selectOption('all');
  await page.locator('#catalogue-sort').selectOption('az');
  const az = await page.locator('.category-card').evaluateAll(es=>es.map(e=>e.dataset.categoryName));
  check('A–Z sorting is ascending', JSON.stringify(az) === JSON.stringify([...az].sort((a,b)=>a.localeCompare(b))), az[0] + ' → ' + az.at(-1));
  await page.locator('#catalogue-sort').selectOption('za');
  const za = await page.locator('.category-card').evaluateAll(es=>es.map(e=>e.dataset.categoryName));
  check('Z–A sorting is descending', JSON.stringify(za) === JSON.stringify([...za].sort((a,b)=>b.localeCompare(a))), za[0] + ' → ' + za.at(-1));
  await page.locator('#catalogue-search').fill('no-such-category-term');
  check('Catalogue empty-search state is rendered', await page.locator('.empty-results').isVisible());
  await page.locator('#catalogue-clear-filters').click();
  await page.locator('#catalogue-search').fill('');
  const restored = await count(page.locator('.category-card'));
  check('Clear filters restores all 48 categories', restored === 48, String(restored));
  await scanAxe('Explore / catalogue filters');

  const categoryNames = await page.locator('.category-card').evaluateAll(es=>es.map(e=>e.dataset.categoryName));
  let categoryDetails = 0, profileDetails = 0, profileChecklists = 0, officialSourceLinks = 0, profileTotal = 0;
  for (let ci=0; ci<categoryNames.length; ci++) {
    const name = categoryNames[ci];
    await page.locator('.category-card').nth(ci).click();
    const modal = page.locator('#category-modal');
    await modal.waitFor({ state:'visible' });
    if (ci === 0) {
      const focusables = await modal.locator('.category-modal-dialog').evaluate(dialog => [...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetWidth || el.offsetHeight || el === document.activeElement).length);
      await modal.locator('.category-modal-dialog').evaluate(dialog => {
        const items = [...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetWidth || el.offsetHeight);
        items[0]?.focus();
      });
      const firstFocused = await page.evaluate(() => document.activeElement?.id === 'category-modal-close');
      await page.keyboard.press('Shift+Tab');
      const shiftWraps = await modal.locator('[data-profile-compare]').last().evaluate(el => el === document.activeElement);
      await page.keyboard.press('Tab');
      const tabWraps = await page.evaluate(() => document.activeElement?.id === 'category-modal-close');
      check('Modal keyboard focus wraps first/last in both directions', focusables > 1 && firstFocused && shiftWraps && tabWraps, `${focusables} focusable controls`);
    }
    const heading = await modal.locator('#category-modal-title').innerText();
    const guide = await count(modal.locator('.category-comparison-guide'));
    if (ci === 0) await scanAxe('Category detail');
    check(`Category detail opens: ${name}`, heading.trim().toLowerCase() === name.toLowerCase() && guide > 0, `checklist=${guide}`);
    categoryDetails++;

    const profiles = modal.locator('[data-product-open]');
    const n = await count(profiles);
    profileTotal += n;

    if (ci === 0 && n >= 4) {
      const boxes = modal.locator('[data-profile-compare]');
      for (let i=0;i<3;i++) await boxes.nth(i).check();
      check('Three-profile comparison opens', await modal.locator('[data-product-comparison]').isVisible());
      check('Fourth profile disabled at comparison limit', await boxes.nth(3).isDisabled());
      await scanAxe('Profile comparison');
      await boxes.nth(0).uncheck();
      check('Deselecting a profile restores selection capacity', !(await boxes.nth(3).isDisabled()));
      await modal.locator('[data-clear-profile-comparison]').click();
      check('Clear comparison resets selections', await boxes.evaluateAll(es=>es.every(e=>!e.checked)));
    }

    for (let pi=0; pi<n; pi++) {
      await modal.locator(`[data-product-open][data-product-index="${pi}"]`).click();
      const detail = modal.locator('[data-product-detail-view]');
      await detail.waitFor({ state:'visible' });
      const text = await detail.innerText();
      const hasChecklist = text.includes('Verify for the exact model');
      if (hasChecklist) profileChecklists++;
      if (text.includes('Specifications checked against')) officialSourceLinks++;
      if (ci === 0 && pi === 0) await scanAxe('Product detail');
      check(`Profile verification checklist: ${name} / ${pi+1}`, hasChecklist);
      await detail.locator('[data-product-back]').click();
      profileDetails++;
    }

    await page.keyboard.press('Escape');
    await modal.waitFor({ state:'hidden' });
    check(`Category modal closes and returns focus: ${name}`, await page.evaluate(()=>document.activeElement?.matches('.category-card[data-category-name]')) || ci === categoryNames.length-1);
  }
  check('All 48 category detail views opened', categoryDetails === 48, String(categoryDetails));
  check('All 151 reference profile detail views opened', profileDetails === 151, String(profileDetails));
  check('All 151 profiles display a verification checklist', profileChecklists === 151, String(profileChecklists));
  check('Six official monitor source links displayed', officialSourceLinks === 6, String(officialSourceLinks));
  check('Profile inventory totals 151', profileTotal === 151, String(profileTotal));

  await go('builders');
  await page.locator('#tab-pc').click();
  check('PC Builder exposes eight component selectors', await count(page.locator('#pc-slots select')) === 8);
  await page.locator('#pc-slot-0').selectOption('amd-am5');
  check('CPU platform filter disables incompatible motherboard options', await page.locator('#pc-slot-1 option[value="lga1700-ddr5-atx"]').isDisabled());
  await page.locator('#pc-slot-1').selectOption('am5-atx');
  check('Motherboard memory type disables incompatible RAM', await page.locator('#pc-slot-3 option[value="ddr4-32"]').isDisabled());
  await page.locator('#pc-slot-3').selectOption('ddr5-32');
  check('Case form factor disables incompatible case', await page.locator('#pc-slot-7 option[value="case-itx"]').isDisabled());
  await page.locator('#pc-slot-7').selectOption('case-atx');
  await page.locator('#pc-slot-0').selectOption('intel-lga1700');
  const platformStatus = await page.locator('#pc-compatibility-status').innerText();
  check('Platform change clears incompatible motherboard with explanation', platformStatus.includes('Motherboard cleared'));
  await page.locator('#pc-slot-1').selectOption('lga1700-ddr5-atx');
  await page.locator('#pc-slot-3').selectOption('ddr5-32');
  await page.locator('#pc-slot-1').selectOption('lga1700-ddr4-atx');
  const memoryStatus = await page.locator('#pc-compatibility-status').innerText();
  check('Memory-standard change clears incompatible RAM with explanation', memoryStatus.includes('Memory cleared'));
  await page.locator('#pc-slot-3').selectOption('ddr4-32');
  check('Valid CPU, motherboard and RAM configuration recovers', (await page.locator('#pc-compatibility-status').innerText()).includes('match'));
  await page.locator('#pc-slot-0').selectOption('amd-am5');
  await page.locator('#pc-slot-1').selectOption('am5-itx');
  await page.locator('#pc-slot-7').selectOption('case-itx');
  await page.locator('#pc-slot-1').selectOption('am5-atx');
  check('Form-factor change clears incompatible case with explanation', (await page.locator('#pc-compatibility-status').innerText()).includes('Case cleared'));
  await page.locator('[data-action="reset-pc"]').click();
  check('PC Builder reset clears all eight selections', await page.locator('#pc-slots select').evaluateAll(es=>es.every(e=>!e.value)));

  await page.locator('#tab-server').click();
  check('Server / NAS Builder exposes four selectors', await count(page.locator('#server-slots select')) === 4);
  for (let i=0;i<4;i++) await page.locator(`#server-slot-${i}`).selectOption({ index:1 });
  const serverGuidance = await page.locator('#server-compatibility-status').innerText();
  const guidancePassed = ['ECC','RAID alone is not a backup','throughput','runtime','shutdown support'].every(t=>serverGuidance.toLowerCase().includes(t.toLowerCase()));
  check('Server, NAS, network and UPS guidance all render', guidancePassed, serverGuidance);
  await page.locator('[data-action="reset-server"]').click();
  check('Server / NAS reset clears all four selections', await page.locator('#server-slots select').evaluateAll(es=>es.every(e=>!e.value)));
  await scanAxe('Build');

  await go('performance');
  await page.locator('.performance-config > summary').click();
  check('Performance Lab progressive disclosure opens its input fields', await page.locator('#perf-workload').isVisible());
  await page.locator('#perf-workload').selectOption('creator');
  await page.locator('#perf-resolution').fill('4K UHD');
  await page.locator('#perf-refresh').fill('240');
  await page.locator('#perf-game').fill('Stage 6 pre-launch QA');
  await page.locator('#generate-performance').click();
  const perfSummary = await page.locator('#performance-result-summary').innerText();
  check('Performance Lab generates target brief', perfSummary.includes('4K UHD') && perfSummary.includes('240Hz'), perfSummary);
  check('Performance Lab exposes follow-on actions', await page.locator('#performance-actions').isVisible());
  await scanAxe('Performance Lab');

  await go('digital');
  check('Digital Library displays five categories', await count(page.locator('#digital-category-grid [data-digital-category]')) === 5);
  await page.locator('#digital-category-grid [data-digital-category="Game Currency & Top-Ups"] [data-digital-category-trigger]').click();
  check('Digital option panel opens with all 15 category formats', await count(page.locator('#digital-options-panel [data-digital-option]')) === 15);
  await scanAxe('Digital Library options');
  await page.locator('#digital-options-panel [data-digital-option]').first().click();
  check('Digital option selection works by pointer', await page.locator('#digital-options-panel [data-digital-option][aria-pressed="true"]').count() === 1 || (await page.locator('#digital-selection-note').innerText()).toLowerCase().includes('selected'));
  const keyboardOption = page.locator('#digital-options-panel [data-digital-option]').nth(1);
  await keyboardOption.focus();
  await page.keyboard.press('Enter');
  check('Digital option selection works by keyboard', await keyboardOption.getAttribute('aria-pressed') === 'true');
  await scanAxe('Digital Library');
  await page.setViewportSize({ width:390, height:844 });
  await page.waitForTimeout(120);
  const mobileDigitalDialog = await page.locator('#digital-options-panel').evaluate(dialog => {
    const r=dialog.getBoundingClientRect(), list=dialog.querySelector('.digital-option-grid'), detail=dialog.querySelector('.digital-detail-pane');
    return {within:r.left>=0 && r.top>=0 && r.right<=innerWidth && r.bottom<=innerHeight, listScrollable:list.scrollHeight>list.clientHeight, detailVisible:detail.clientHeight>0};
  });
  check('Digital Library dialog fits mobile and keeps its 15-item list scrollable', mobileDigitalDialog.within && mobileDigitalDialog.listScrollable && mobileDigitalDialog.detailVisible, JSON.stringify(mobileDigitalDialog));
  await page.setViewportSize({ width:1440, height:900 });
  await page.keyboard.press('Escape');
  check('Digital Library dialog closes with Escape', await page.locator('#digital-options-panel').evaluate(dialog => !dialog.open));

  const theme = page.locator('#theme-toggle');
  const initialThemeLabel = await theme.getAttribute('aria-label');
  await theme.click();
  const switchedThemeLabel = await theme.getAttribute('aria-label');
  await page.reload({ waitUntil:'domcontentloaded' });
  await page.addScriptTag({ path: axePath });
  check('Theme preference persists after reload', await page.locator('#theme-toggle').getAttribute('aria-label') === switchedThemeLabel);
  await page.locator('#theme-toggle').click();
  check('Theme can be returned to its starting mode', await page.locator('#theme-toggle').getAttribute('aria-label') === initialThemeLabel);

  await page.evaluate(()=>document.querySelectorAll('img').forEach(img=>{img.loading='eager';}));
  await page.waitForFunction(()=>[...document.images].every(img=>img.complete), { timeout:30000 }).catch(()=>{});
  const imageAudit = await page.evaluate(()=>({total:document.images.length,loaded:[...document.images].filter(i=>i.complete&&i.naturalWidth>0).length,failed:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>({src:i.currentSrc||i.src,alt:i.alt}))}));
  results.totals.images = imageAudit;
  check('All rendered images load', imageAudit.failed.length === 0, `${imageAudit.loaded}/${imageAudit.total}; failures=${imageAudit.failed.length}`);

  // Let the post-theme page transition and responsive header layout settle before measuring overflow.
  await page.waitForTimeout(350);
  const responsive = [];
  for (const width of [320,375,390,768,1024,1440,1728]) {
    await page.setViewportSize({ width, height:900 });
    const measure = await page.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth,overflowing:[...document.querySelectorAll('body *')].map(el=>({tag:el.tagName,id:el.id,className:typeof el.className==='string'?el.className:'',left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right),width:Math.round(el.getBoundingClientRect().width)})).filter(el=>el.right>innerWidth+1||el.left< -1).sort((a,b)=>b.right-a.right).slice(0,8)}));
    responsive.push(measure);
    check(`No horizontal overflow at ${width}px`, measure.document <= width+1 && measure.body <= width+1, `document=${measure.document}; body=${measure.body}`);
  }
  results.totals.responsive = responsive;
  const staticAudit = await page.evaluate(()=>({
    images:document.images.length,
    missingAlt:[...document.images].filter(i=>!i.hasAttribute('alt')).length,
    duplicateIds:(()=>{const a=[...document.querySelectorAll('[id]')].map(e=>e.id);return a.length-new Set(a).size;})(),
    unnamedButtons:[...document.querySelectorAll('button')].filter(b=>!b.getAttribute('aria-label')&&!b.getAttribute('title')&&!b.innerText.trim()).length,
    unlabeledControls:[...document.querySelectorAll('input,select,textarea')].filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).length
  }));
  results.totals.staticAudit = staticAudit;
  check('Images have alt attributes', staticAudit.missingAlt === 0, String(staticAudit.missingAlt));
  check('Buttons have accessible names', staticAudit.unnamedButtons === 0, String(staticAudit.unnamedButtons));
  check('Form controls have labels', staticAudit.unlabeledControls === 0, String(staticAudit.unlabeledControls));

  const navTiming = await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];return n?{domContentLoadedMs:Math.round(n.domContentLoadedEventEnd),loadMs:Math.round(n.loadEventEnd),transferSize:n.transferSize,resourceCount:performance.getEntriesByType('resource').length}:null;});
  results.totals.navigationTiming = navTiming;
  results.totals.axeScans = axeScans;
  results.totals.runtimeErrors = { pageErrors, consoleErrors, failedRequests };
  check('No uncaught JavaScript page errors', pageErrors.length === 0, pageErrors.join(' | ') || 'none');
  check('No browser console errors', consoleErrors.length === 0, consoleErrors.slice(0,8).join(' | ') || 'none');
  check('No failed network requests', failedRequests.length === 0, String(failedRequests.length));
  results.completedAt = new Date().toISOString();
  results.passed = results.checks.filter(c=>c.pass).length;
  results.failed = results.checks.filter(c=>!c.pass).length;
  results.ok = results.failed === 0;
  console.log('\nQA SUMMARY', JSON.stringify({passed:results.passed,failed:results.failed,images:results.totals.images,responsive:results.totals.responsive,axe:axeScans.map(s=>({label:s.label,violations:s.violations.length,incomplete:s.incomplete})),staticAudit,navTiming,runtimeErrors:results.totals.runtimeErrors},null,2));
  const { mkdirSync, writeFileSync } = await import('node:fs');
  mkdirSync(path.join(ROOT,'test-results'),{recursive:true});
  writeFileSync(path.join(ROOT,'test-results/stage6-prelaunch.json'), JSON.stringify(results,null,2)+'\n');
  if (!results.ok) process.exitCode = 1;
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser?.close();
  server.close();
}
