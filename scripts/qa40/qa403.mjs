// VIDA 40.3 · conferência visual: farda (Trabalho), loja e arsenal (Compras), clube de tiro (Semana), torcida.
// SP=<saves403> OUT=<pasta> URL=http://localhost:4191/ node scripts/qa40/qa403.mjs
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/';
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const log = [];
async function clicar(p, papel, re) {
  const l = p.getByRole(papel, { name: re });
  for (let i = 0; i < await l.count(); i++) { const x = l.nth(i); if (await x.isVisible()) { await x.click(); await p.waitForTimeout(400); return true; } }
  return false;
}
async function ir(p, re) { for (const papel of ['tab', 'button', 'link']) if (await clicar(p, papel, re)) return true; const barra = p.locator('.barra__item', { hasText: re }); if (await barra.count()) { await barra.first().click(); await p.waitForTimeout(400); return true; } log.push(`não achou ${re}`); return false; }
async function fecharVeu(p) { for (let k = 0; k < 3; k++) { const ok = p.getByRole('button', { name: /^Continuar$|^Ok$|^Fechar$/ }); if (await ok.count() && await ok.first().isVisible()) { await ok.first().click().catch(() => {}); await p.waitForTimeout(200); } } }
async function abrir(nome, w) {
  const save = readFileSync(`${SP}/${nome}.json`, 'utf8');
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  p.on('pageerror', e => log.push(`[${nome} ${w}] ERRO: ${e.message}`));
  await p.goto(URL);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '40.3'); }, save);
  await p.goto(URL);
  await p.getByRole('button', { name: /Continuar a vida/ }).click();
  await p.waitForTimeout(500);
  for (let k = 0; k < 3; k++) { const op = p.locator('.veu .opcao:not([disabled])'); if (await op.count()) { await op.first().click(); await p.waitForTimeout(100); } await fecharVeu(p); }
  return p;
}
async function foto(p, sel, arq, nome, w) {
  const s = p.locator(sel).first();
  try { await s.waitFor({ state: 'visible', timeout: 6000 }); } catch { log.push(`[${nome} ${w}] ${sel} não apareceu`); return null; }
  await s.scrollIntoViewIfNeeded(); await s.screenshot({ path: `${OUT}/${arq}-${w}.png` });
  const rol = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (rol) log.push(`[${nome} ${w}] rolagem horizontal em ${arq}`);
  log.push(`[${nome} ${w}] ${arq}: ${(await s.innerText()).slice(0, 220).replace(/\s+/g, ' ')}`);
  return s;
}
for (const w of [1440, 390]) {
  for (const nome of ['pm', 'lisboa', 'exercito']) {
    const p = await abrir(nome, w);
    await ir(p, /^Caminhos$/); await clicar(p, 'button', /^Trabalho\s/);
    const s = await foto(p, '.farda403', `farda-${nome}`, nome, w);
    if (s && nome === 'pm') {
      const bt = s.locator('.farda403__missao button:not([disabled])').first();
      if (await bt.count()) { await bt.click(); await p.waitForTimeout(500); const t = await p.locator('.veu').first().innerText().catch(() => ''); log.push(`[pm ${w}] missão → ${t.slice(0, 200).replace(/\s+/g, ' ')}`); await fecharVeu(p); }
      const det = s.locator('.farda403__unidades summary'); if (await det.count()) { await det.click(); await p.waitForTimeout(200); await s.screenshot({ path: `${OUT}/farda-pm-unidades-${w}.png` }); }
    }
    await p.context().close();
  }
  let p = await abrir('atirador', w);
  await ir(p, /^Vida$/); await ir(p, /^Compras/); await ir(p, /^Armas e equipamentos/);
  if (await foto(p, '.arsenal40', 'loja', 'atirador', w)) {
    await clicar(p, 'button', /^As suas/); await foto(p, '.arsenal40', 'suas', 'atirador', w);
    await clicar(p, 'button', /^Equipamentos$/); await foto(p, '.arsenal40', 'equip', 'atirador', w);
  }
  await p.context().close();
  p = await abrir('atirador', w);
  await ir(p, /^Minha Semana|^Semana/); await ir(p, /^Hobbies/);
  const c = await foto(p, '[aria-labelledby="titulo-clube-tiro40"]', 'clube', 'atirador', w);
  if (c) { await clicar(p, 'button', /^Treinar/); await fecharVeu(p); await foto(p, '[aria-labelledby="titulo-clube-tiro40"]', 'clube-depois', 'atirador', w); }
  await p.context().close();
  p = await abrir('torcida', w);
  for (const re of [/^Minha Semana|^Semana/, /^Hobbies/]) await ir(p, re);
  const tor = p.locator('.torcida40').first();
  if (await tor.count()) {
    const sel = tor.locator('select').first();
    if (await sel.count()) { const v = await sel.locator('option', { hasText: /^Palmeiras/ }).first().getAttribute('value').catch(() => null); if (v !== null) await sel.selectOption(v); else log.push('sem Palmeiras no select'); await p.waitForTimeout(300); }
    await foto(p, '.torcida40', 'torcida', 'torcida', w);
  } else log.push(`[torcida ${w}] .torcida40 não achada`);
  await p.context().close();
}
writeFileSync(`${OUT}/log.txt`, log.join('\n'));
console.log(log.join('\n'));
await b.close();
