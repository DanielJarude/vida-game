// VIDA 40 · conferência visual: galerias de corte/barba e projetos de tatuagem. SP=<saves> OUT=<pasta> node scripts/qa40/estilos.mjs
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
  log.push(`não achou ${papel} ${re}`); return false;
}
for (const w of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => log.push(`[${w}] ERRO: ${e.message}`));
  await p.goto(URL);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '40.2'); }, save);
  await p.goto(URL);
  await p.getByRole('button', { name: /Continuar a vida/ }).click();
  await p.waitForTimeout(400);
  for (let k = 0; k < 3; k++) { const op = p.locator('.veu .opcao:not([disabled])'); if (await op.count()) { await op.first().click(); await p.waitForTimeout(100); } const c = p.getByRole('button', { name: /^Continuar$/ }); if (await c.count()) { await c.first().click(); await p.waitForTimeout(100); } }
  if (!(await p.locator('#aparencia-titulo').count())) {
    const ok = (await clicar(p, 'tab', /^Eu$/)) || (await clicar(p, 'button', /^Eu$/));
    if (!(await p.locator('#aparencia-titulo').count())) { await clicar(p, 'tab', /Aparência/) || await clicar(p, 'button', /Aparência/); }
  }
  if (!(await p.locator('#aparencia-titulo').count())) {
    log.push(`[${w}] sem aparência; botões: ` + (await p.locator('button:visible, [role=tab]:visible').allInnerTexts()).slice(0, 40).join(' | '));
    await ctx.close(); continue;
  }
  await clicar(p, 'tab', /^Cabelo e rosto/);
  const gs = p.locator('.galerias40').first(); if (await gs.count()) { await gs.scrollIntoViewIfNeeded(); await gs.screenshot({ path: `${OUT}/galerias-${w}.png` }); }
  const g = p.locator('.galeria40').first();
  await g.scrollIntoViewIfNeeded(); await g.screenshot({ path: `${OUT}/corte-${w}.png` });
  const gb = p.locator('.galeria40').nth(1);
  if (await gb.count()) { await gb.scrollIntoViewIfNeeded(); await gb.screenshot({ path: `${OUT}/barba-${w}.png` }); } else log.push(`[${w}] sem galeria de barba`);
  await clicar(p, 'tab', /^Tatuagens/);
  await clicar(p, 'tab', /^Projetos/);
  const est = p.locator('.estudio-tatuagem__corpo').first();
  await est.scrollIntoViewIfNeeded(); await est.screenshot({ path: `${OUT}/projetos-${w}.png` });
  await clicar(p, 'radio', /^Montar o seu/);
  const cat = p.getByRole('radiogroup', { name: /^Desenhos para/ }).getByRole('radio');
  await cat.nth(2).click(); await p.waitForTimeout(150);
  await clicar(p, 'radio', /^Bíceps/); await cat.nth(5).click(); await p.waitForTimeout(150);
  await clicar(p, 'button', /Sugerir um conjunto/);
  await est.screenshot({ path: `${OUT}/montar-${w}.png` });
  const rol = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (rol) log.push(`[${w}] rolagem horizontal`);
  log.push(`[${w}] ok`);
  await ctx.close();
}
console.log(log.join('\n'));
await b.close();
