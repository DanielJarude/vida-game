// VIDA 42 · conferência visual. Uso: SP=<pasta dos saves> OUT=<pasta> URL=http://localhost:4191/ [TEMA=...] [W=1440,390] node scripts/qa42/tour42.mjs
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
  await p.evaluate(([s, tema]) => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '42'); if (tema) localStorage.setItem('VIDA_APARENCIA', tema); }, [save, TEMA]);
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
    for (let i = 0; i < n; i++) { const x = l.nth(i); if (await x.isVisible()) { await x.click(); await p.waitForTimeout(450); return true; } }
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
const ABAS_ESP = [[/^A temporada/, 'temporada'], [/^O vestiário|^A equipe|^A line/, 'vestiario'], [/^A torcida|^O público|^A comunidade/, 'torcida'], [/^A carreira/, 'carreira'], [/^A mesa/, 'mesa'], [/^Os anos/, 'livro']];
const ABAS_ART = [[/^A agenda/, 'agenda'], [/^O projeto|^O álbum|^A peça|^O espetáculo|^O livro/, 'projeto'], [/^A banda|^A companhia|^A editora|^O elenco/, 'grupo'], [/^A carreira/, 'carreira'], [/^A mesa/, 'mesa'], [/^Os anos/, 'livro']];
for (const w of LARG) {
  for (const [save, todas] of [['futebol42', true], ['tenis42', false], ['lutas42', false], ['volei42', false]]) {
    const p = await abrir(s(save), w);
    await trabalho(p);
    for (const [re, n] of todas ? ABAS_ESP : ABAS_ESP.slice(0, 1).concat(ABAS_ESP.slice(2, 4))) { await ir(p, re, ['tab']); await foto(p, '.esp42', `${save}-${n}`, w); }
    await p.context().close();
  }
  for (const [save, todas] of [['musica42', true], ['ator42', false], ['danca42', false], ['escrita42', true]]) {
    const p = await abrir(s(save), w);
    await trabalho(p);
    for (const [re, n] of todas ? ABAS_ART : ABAS_ART.slice(0, 2).concat(ABAS_ART.slice(3, 4))) { await ir(p, re, ['tab']); await foto(p, '.art42', `${save}-${n}`, w); }
    await p.context().close();
  }
}
await b.close();
writeFileSync(`${OUT}/log.txt`, log.join('\n'));
console.log(log.join('\n'));
