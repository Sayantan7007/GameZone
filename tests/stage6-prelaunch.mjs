²×hº×.¶Ø^•«-ãM4¡ý½ã­Ê×¬).sort((a,b)=>b.right-a.right).slice(0,8)}));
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
