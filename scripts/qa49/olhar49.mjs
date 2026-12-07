import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/';
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
async function abrir(save, w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(URL);
  await p.evaluate(([s, tema]) => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '49'); if (tema) localStorage.setItem('VIDA_APARENCIA', tema); }, [save, process.env.TEMA]);
  await p.goto(URL);
  await p.getByRole('button', { name: /Continuar a vida/ }).click();
  await p.waitForTimeout(600);
  for (let k = 0; k < 4; k++) { const op = p.locator('.veu .opcao:not([disabled])'); if (await op.count()) { await op.first().click(); await p.waitForTimeout(120); } const c = p.getByRole('button', { name: /^Continuar$|^Fechar$|^Entendi/ }); if (await c.count()) { await c.first().click(); await p.waitForTimeout(120); } }
  return p;
}
async function ir(p, re, papeis = ['tab', 'button', 'link']) {
  for (const papel of papeis) { const l = p.getByRole(papel, { name: re }); const n = await l.count(); for (let i = 0; i < n; i++) { const x = l.nth(i); if (await x.isVisible()) { await x.click(); await p.waitForTimeout(500); return true; } } }
  const barra = p.locator('.barra__item', { hasText: re }); if (await barra.count()) { await barra.first().click(); await p.waitForTimeout(500); return true; }
  console.log('não achou', re); return false;
}
const w = Number(process.env.W ?? 1440);
const passos = JSON.parse(process.env.PASSOS);
const p = await abrir(readFileSync(`${SP}/${process.env.SAVE}.json`, 'utf8'), w);
for (const s of passos) await ir(p, new RegExp(s));
if (process.env.ABRIR) await p.evaluate(() => document.querySelectorAll('details').forEach(d => d.open = true));
await p.waitForTimeout(400);
await p.screenshot({ path: `${OUT}/${process.env.NOME}.png`, fullPage: true });
console.log(await p.evaluate(() => [...document.querySelectorAll('[role=tab]')].map(t => t.textContent.trim()).join(' | ')));
await b.close();
