const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  await p.setContent(`<body style="margin:0;background:transparent"><img src="http://localhost:8811/icon.svg" width="512" height="512"></body>`);
  await p.waitForTimeout(300); await p.screenshot({ path: 'desktop/build/icon.png', omitBackground: true }); await b.close(); })();
