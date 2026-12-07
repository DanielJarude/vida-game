// VIDA 43 · conferência visual (o técnico, a campanha, o negócio, a empresa). Uso: SP=<pasta dos saves> OUT=<pasta> URL=http://localhost:4191/ [TEMA=...] [W=1440,390] node scripts/qa43/tour43.mjs
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/';
const TEMA = process.env.TEMA;
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const log = [];
async function abrir(save, w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  p.on('pageerror', e => log.push(`[${w}] ERRO DE PÁGINA: ${e.message}`));
  await p.goto(URL);
  await p.evaluate(([s, tema]) => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '43'); if (tema) localStorage.setItem('VIDA_APARENCIA', tema); }, [save, TEMA]);
  await p.goto(URL);
  for (let k = 0; k < 3 && await p.locator('.veu').count(); k++) { await p.keyboard.press('Escape'); const c = p.locator('.veu').getByRole('button', { name: /Fechar|Continuar|Entendi|Ok/i }); if (await c.count()) await c.first().click(); await p.waitForTimeout(150); }
  await p.getByRole('button', { name: /Continuar a vida/ }).click();
  await p.waitForTimeout(500);
  for (let k = 0; k < 4; k++) { const op = p.locator('.veu .opcao:not([disabled])'); if (await op.count()) { await op.first().click(); await p.waitForTimeout(120); } const c = p.getByRole('button', { name: /^Continuar$|^Fechar$|^Entendi/ }); if (await c.count()) { await c.first().click(); await p.waitForTimeout(120); } }
  return p;
}
async function ir(p, re, papeis = ['tab', 'button', 'link']) {
  for (const papel of papeis) {
    const l = p.getByRole(papel, { name: re });
    const n = await l.count();
    for (let i = 0; i < n; i++) { const x = l.nth(i); if (await x.isVisible() && await x.isEnabled()) { await x.click(); await p.waitForTimeout(450); return true; } }
  }
  const barra = p.locator('.barra__item', { hasText: re });
  if (await barra.count()) { await barra.first().click(); await p.waitForTimeout(450); return true; }
  log.push(`não achou: ${re}`);
  return false;
}
async function foto(p, sel, nome, w) {
  const l = p.locator(sel).first();
  if (!(await l.count())) { log.push(`[${w}] ${nome}: ${sel} não apareceu`); return; }
  await l.scrollIntoViewIfNeeded();
  await p.waitForTimeout(200);
  await l.screenshot({ path: `${OUT}/${nome}-${w}.png` });
  const rol = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (rol) log.push(`[${w}] ${nome}: ROLAGEM HORIZONTAL`);
  if (await p.evaluate(() => /NaN|undefined|\[object Object\]/.test(document.body.textContent ?? ''))) log.push(`[${w}] ${nome}: NaN/undefined NA TELA`);
  log.push(`[${w}] ${nome}: ok`);
}
async function trabalho(p) { await ir(p, /^Caminhos/); await ir(p, /^Trabalho/); }
const s = n => readFileSync(`${SP}/${n}.json`, 'utf8');
const LARG = (process.env.W ?? '1440,390').split(',').map(Number);
async function abas(p, sel, abas, nome, w) { for (const [re, n] of abas) { await ir(p, re, ['tab']); await foto(p, sel, `${nome}-${n}`, w); } }
const ABAS_TEC = [[/^A temporada/, 'temporada'], [/^O elenco/, 'elenco'], [/^A torcida/, 'torcida'], [/^A carreira/, 'carreira'], [/^A mesa/, 'mesa'], [/^Os anos/, 'anos']];
const ABAS_CAMP = [[/^As datas/, 'datas'], [/^A equipe/, 'equipe'], [/^As regras/, 'regras'], [/^A mesa/, 'mesa']];
const ABAS_EMP = [[/^O ano de/, 'ano'], [/^A gente/, 'gente'], [/^O tamanho/, 'escada'], [/^A mesa/, 'mesa'], [/^Os anos/, 'anos']];
for (const w of LARG) {
  for (const [save, todas] of [['tecnico43', true], ['tecnico1966', false]]) {
    const p = await abrir(s(save), w);
    await trabalho(p);
    await abas(p, '.tec43', todas ? ABAS_TEC : ABAS_TEC.slice(0, 1).concat(ABAS_TEC.slice(3, 4)), save, w);
    await p.context().close();
  }
  for (const [save, todas] of [['campanha43', true], ['campanha1978', false]]) {
    const p = await abrir(s(save), w);
    await trabalho(p);
    if (!(await p.locator('.camp43').count())) { await ir(p, /^Caminhos/); await ir(p, /^Vida pública/); }
    await abas(p, '.camp43', todas ? ABAS_CAMP : ABAS_CAMP.slice(0, 1).concat(ABAS_CAMP.slice(2, 3)), save, w);
    await p.context().close();
  }
  {
    const p = await abrir(s('negocio43'), w);
    await trabalho(p);
    await abas(p, '.emp43', ABAS_EMP, 'negocio43', w);
    await p.context().close();
  }
  {
    const p = await abrir(s('empresa1990'), w);
    await ir(p, /^Vida/); await ir(p, /^Patrimônio/);
    await ir(p, /^Empresas/, ['tab', 'button']);
    const sum = p.locator('summary', { hasText: /^O ano de/ });
    if (await sum.count()) {
      // Abre os <details> de fora (o cartão pode estar recolhido) e depois o do ano da empresa.
      await sum.first().evaluate(el => { for (let d = el.parentElement; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true; });
      await p.waitForTimeout(500);
    } else log.push(`[${w}] empresa1990: sem o resumo "O ano de"`);
    await abas(p, '.emp43', ABAS_EMP.slice(0, 3), 'empresa1990', w);
    await p.context().close();
  }
}
await b.close();
writeFileSync(`${OUT}/log.txt`, log.join('\n'));
console.log(log.join('\n'));
