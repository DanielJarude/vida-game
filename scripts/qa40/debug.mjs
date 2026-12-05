import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await ctx.newPage();
const save = readFileSync(process.argv[2], 'utf8');
await p.goto('http://localhost:4191/'); await p.evaluate(s => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '40'); }, save);
await p.goto('http://localhost:4191/'); await p.getByRole('button', { name: /Continuar a vida/ }).click(); await p.waitForTimeout(500);
const nomes = async () => (await p.locator('button:visible, [role=tab]:visible, a:visible').allInnerTexts()).map(x => x.trim().replace(/\s+/g, ' ').slice(0, 40)).filter(Boolean);
for (const passo of process.argv.slice(3)) { const l = p.getByRole('button', { name: new RegExp(passo) }).or(p.getByRole('tab', { name: new RegExp(passo) })); if (await l.count()) { await l.first().click(); await p.waitForTimeout(500); } else console.log('SEM', passo); }
console.log((await nomes()).join(' | '));
console.log('main:', (await p.locator('main').innerText()).slice(0, 600).replace(/\n+/g, ' / '));
await b.close();
