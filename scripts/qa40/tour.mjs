// VIDA 40 · conferência visual das telas novas. Uso: SP=<pasta dos saves> OUT=<pasta> URL=http://localhost:4191/ node scripts/qa40/tour.mjs
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/';
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const log = [];
async function abrir(save, w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  p.on('pageerror', e => log.push(`[${w}] ERRO DE PÁGINA: ${e.message}`));
  await p.goto(URL);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '40'); }, save);
  await p.goto(URL);
  await p.getByRole('button', { name: /Continuar a vida/ }).click();
  await p.waitForTimeout(400);
  for (let k = 0; k < 3; k++) { const op = p.locator('.veu .opcao:not([disabled])'); if (await op.count()) { await op.first().click(); await p.waitForTimeout(100); } const c = p.getByRole('button', { name: /^Continuar$/ }); if (await c.count()) { await c.first().click(); await p.waitForTimeout(100); } }
  return p;
}
async function ir(p, re) {
  for (const papel of ['tab', 'button', 'link']) {
    const l = p.getByRole(papel, { name: re });
    const n = await l.count();
    for (let i = 0; i < n; i++) { const x = l.nth(i); if (await x.isVisible()) { await x.click(); await p.waitForTimeout(350); return true; } }
  }
  const barra = p.locator('.barra__item', { hasText: re });
  if (await barra.count()) { await barra.first().click(); await p.waitForTimeout(350); return true; }
  log.push(`não achou: ${re}`);
  return false;
}
async function foto(p, sel, nome, w) {
  const l = p.locator(sel).first();
  if (!(await l.count())) { log.push(`[${w}] ${nome}: seção ${sel} não apareceu`); return; }
  await l.scrollIntoViewIfNeeded();
  await l.screenshot({ path: `${OUT}/${nome}-${w}.png` });
  const rol = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (rol) log.push(`[${w}] ${nome}: rolagem horizontal`);
  log.push(`[${w}] ${nome}: ok`);
}
const s = n => readFileSync(`${SP}/${n}.json`, 'utf8');
for (const w of [1440, 390]) {
  let p = await abrir(s('crime'), w);
  await ir(p, /^Caminhos/); await ir(p, /^Submundo/); await foto(p, '.crime40', 'crime-trabalhos', w);
  await ir(p, /^Carreiras$/); await foto(p, '.crime40', 'crime-carreiras', w);
  await ir(p, /^Equipamentos$/); await foto(p, '.crime40', 'crime-equipamentos', w);
  await p.context().close();
  p = await abrir(s('crime'), w);
  await ir(p, /^Minha Semana|^Semana/); await ir(p, /^Hobbies/); await foto(p, '.torcida40', 'torcida', w);
  await p.context().close();
  p = await abrir(s('crime'), w);
  await ir(p, /^Vida$/); await ir(p, /^Casa Mora|^Casa$/); await foto(p, '.cena', 'casa', w); await foto(p, '.equip40', 'casa-equipamentos', w);
  await p.context().close();
  p = await abrir(s('crime'), w);
  await ir(p, /^Vida$/); await ir(p, /^Patrimônio/); await ir(p, /^Empresas/); await ir(p, /^Painel de gestão/); await foto(p, '.historia40', 'empresa-historia', w);
  await p.context().close();
  p = await abrir(s('clube'), w);
  await ir(p, /^Vida$/); await ir(p, /^Patrimônio/); await ir(p, /^Empresas$/); await ir(p, /Abrir o painel/); await ir(p, /^Diretoria$/); await foto(p, '.diretoria40', 'diretoria', w);
  await p.context().close();
  p = await abrir(s('campo'), w);
  await ir(p, /^Vida$/); await ir(p, /^Campo/); await foto(p, '.campo40', 'campo', w);
  await p.context().close();
}
console.log(log.join('\n'));
await b.close();
