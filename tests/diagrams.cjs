const { chromium } = require('../.tools/node_modules/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'diagrams.js'), 'utf8'), sandbox);
const diagrams = sandbox.window.HK_DIAGRAMS;

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 800, height: 1000 }, deviceScaleFactor: 1 });
  const figures = Object.entries(diagrams).map(([id, svg]) => `<figure><figcaption>${id}</figcaption>${svg}</figure>`).join('');
  await page.setContent(`<!doctype html><meta name="viewport" content="width=device-width"><style>body{margin:0;padding:16px;background:#f6f7f2;font:16px system-ui;color:#17221b}main{display:grid;grid-template-columns:1fr 1fr;gap:14px}figure{margin:0;padding:10px;background:white;border:1px solid #dce2db;border-radius:12px;overflow:hidden}figcaption{font-weight:700;padding:2px 2px 10px}.diagram{display:block;width:100%;height:auto}</style><main>${figures}</main>`);
  assert.equal(await page.locator('svg.diagram').count(), 22);
  await page.screenshot({ path: path.join(root, 'evidence/final-diagrams.png'), fullPage: true });
  console.log('Rendered all 22 diagrams to evidence/final-diagrams.png');
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
