// VIDA 40 · conferência visual: loja de armas (Compras) e clube de tiro (Semana). SP=<saves> OUT=<pasta> node scripts/qa40/armas.mjs
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/';
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const log = [];
const save = readFileSync(`${SP}/${process.env.SAVE ?? 'crime'}.json`, 'utf8');
async function clicar(p, papel, re) {
  const l = p.getByRole(papel, { name: re });
  for (let i = 0; i < await l.count(); i++) { const x = l.nth(i); if (await x.isVisible()) { await x.click(); await p.waitForTimeout(350); return true; } }
  return false;
}
async function ir(p, re) { for (const papel of ['tab', 'button', 'link']) if (await clicar(p, papel, re)) return true; const barra = p.locator('.barra__item', { hasText: re }); if (await barra.count()) { await barra.first().click(); await p.waitForTimeout(350); return true; } log.push(`não achou ${re}`); return false; }
async function abrir(w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => log.push(`[${w}] ERRO: ${e.message}`));
  await p.goto(URL);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '40.2'); }, save);
  await p.goto(URL);
  await p.getByRole('button', { name: /Continuar a vida/ }).click();
  await p.waitForTimeout(400);
  for (let k = 0; k < 3; k++) { const op = p.locator('.veu .opcao:not([disabled])'); if (await op.count()) { await op.first().click(); await p.waitForTimeout(100); } const c = p.getByRole('button', { name: /^Continuar$/ }); if (await c.count()) { await c.first().click(); await p.waitForTimeout(100); } }
  return p;
}
for (const w of [1440, 390]) {
  let p = await abrir(w);
  await ir(p, /^Vida$/); await ir(p, /^Compras/); await ir(p, /^Armas e equipamentos/);
  const s = p.locator('.arsenal40').first();
  if (await s.count()) {
    await s.scrollIntoViewIfNeeded(); await s.screenshot({ path: `${OUT}/loja-${w}.png` });
    await clicar(p, 'button', /^Comprar \(/); await p.waitForTimeout(300);
    const ok = p.getByRole('button', { name: /^Continuar$|^Ok$|^Fechar$/ }); if (await ok.count()) await ok.first().click().catch(() => {});
    await clicar(p, 'button', /^Equipamentos$/); await s.screenshot({ path: `${OUT}/loja-equip-${w}.png` });
    await clicar(p, 'button', /^As suas/); await s.screenshot({ path: `${OUT}/loja-suas-${w}.png` });
    log.push(`[${w}] loja ok`);
  } else log.push(`[${w}] loja não apareceu`);
  await p.context().close();
  p = await abrir(w);
  await ir(p, /^Minha Semana|^Semana/); await ir(p, /^Hobbies/);
  const c = p.locator('[aria-labelledby="titulo-clube-tiro40"]').first();
  if (await c.count()) {
    await clicar(p, 'button', /^Associar-se/); await p.waitForTimeout(300);
    const ok = p.getByRole('button', { name: /^Continuar$|^Ok$|^Fechar$/ }); if (await ok.count()) await ok.first().click().catch(() => {});
    await clicar(p, 'button', /^Treinar no estande/);
    await c.scrollIntoViewIfNeeded(); await c.screenshot({ path: `${OUT}/clube-${w}.png` }); log.push(`[${w}] clube ok`);
  } else log.push(`[${w}] clube não apareceu`);
  const rol = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (rol) log.push(`[${w}] rolagem horizontal`);
  await p.context().close();
}
console.log(log.join('\n'));
await b.close();
