import { chromium } from 'playwright';
const [, , html, png, largura = '1300'] = process.argv;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: Number(largura), height: 900 }, deviceScaleFactor: 1 });
await p.goto('file://' + html);
await p.screenshot({ path: png, fullPage: true });
await b.close();
