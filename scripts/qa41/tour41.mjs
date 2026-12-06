// VIDA 41 · conferência visual. Uso: SP=<pasta dos saves> OUT=<pasta> URL=http://localhost:4191/ [TEMA=...] node scripts/qa41/tour41.mjs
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
  await p.evaluate(([s, tema]) => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '41'); if (tema) localStorage.setItem('VIDA_APARENCIA', tema); }, [save, TEMA]);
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
  await l.screenshot({ path: `${OUT}/${nome}-${w}.png` });
  const rol = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (rol) log.push(`[${w}] ${nome}: ROLAGEM HORIZONTAL`);
  if (await p.evaluate(() => /NaN|undefined|\[object Object\]/.test(document.body.textContent ?? ''))) log.push(`[${w}] ${nome}: NaN/undefined NA TELA`);
  log.push(`[${w}] ${nome}: ok`);
}
const s = n => readFileSync(`${SP}/${n}.json`, 'utf8');
const LARG = (process.env.W ?? '1440,390').split(',').map(Number);
for (const w of LARG) {
  let p = await abrir(s('dono41'), w);
  await ir(p, /^Vida$/); await ir(p, /^Patrimônio/); await ir(p, /^Empresas$/); await ir(p, /Abrir o painel/);
  await foto(p, '.clube20', 'clube-painel', w); await foto(p, '.cal41', 'clube-calendario', w);
  await ir(p, /^Finanças e controle/, ['tab']); await foto(p, '.fin41', 'clube-financas', w);
  await ir(p, /^Mercado/, ['tab']); await foto(p, '.clube20', 'clube-mercado', w);
  await p.context().close();
  p = await abrir(s('socio41'), w);
  await ir(p, /^Vida$/); await ir(p, /^Patrimônio/); await ir(p, /^Empresas$/); await ir(p, /Abrir o painel/);
  await foto(p, '.clube20', 'presidente-painel', w);
  await ir(p, /^Sócios/, ['tab']); await foto(p, '.socio41', 'presidente-socios', w);
  await p.context().close();
  p = await abrir(s('torcida41'), w);
  await ir(p, /^Minha Semana|^Semana/); await ir(p, /^Hobbies/);
  await foto(p, '.torcida40', 'torcida-jogos', w); await foto(p, '.arq41', 'torcida-arquibancada', w);
  for (const [re, n] of [[/^O cargo|^Cargo/, 'cargo'], [/^Alas e rivais/, 'alas'], [/^A lei|marcas/i, 'marcas'], [/^Sede/, 'sede']]) { await ir(p, re, ['tab']); await foto(p, '.torcida40', `torcida-${n}`, w); }
  await p.context().close();
  p = await abrir(s('clandestino41'), w);
  await ir(p, /^Caminhos/); await ir(p, /^Vida pública/); await foto(p, '.pol41__painel', 'politica-clandestino', w);
  await p.context().close();
  p = await abrir(s('deputado41'), w);
  await ir(p, /^Caminhos/); await ir(p, /^Vida pública/); await foto(p, '.pol41__painel', 'politica-partido', w);
  for (const [re, n] of [[/^A direção/, 'direcao'], [/^O mandato/, 'mandato'], [/^O governo/, 'governo'], [/^A Mesa/, 'mesa'], [/^O Supremo/, 'stf'], [/^Pesquisas/, 'pesquisas']]) { await ir(p, re, ['tab']); await foto(p, '.pol41__painel', `politica-${n}`, w); }
  await p.context().close();
}
await b.close();
writeFileSync(`${OUT}/log.txt`, log.join('\n'));
console.log(log.join('\n'));
