// VIDA 44 · conferência visual da vida pessoal. Uso: SP=<saves> OUT=<pasta> URL=http://localhost:4191/ [TEMA=...] [W=1440,390] node scripts/qa44/tour44.mjs
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/';
const TEMA = process.env.TEMA;
const VERSAO = process.env.VERSAO ?? '44';
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const log = [];
async function abrir(save, w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  p.on('pageerror', e => log.push(`[${w}] ERRO DE PÁGINA: ${e.message}`));
  await p.goto(URL);
  await p.evaluate(([s, tema, ver]) => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', ver); if (tema) localStorage.setItem('VIDA_APARENCIA', tema); }, [save, TEMA, VERSAO]);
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
  await p.waitForTimeout(250);
  await l.screenshot({ path: `${OUT}/${nome}-${w}.png` });
  const rol = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (rol) log.push(`[${w}] ${nome}: ROLAGEM HORIZONTAL`);
  if (await p.evaluate(() => /NaN|undefined|\[object Object\]/.test(document.body.textContent ?? ''))) log.push(`[${w}] ${nome}: NaN/undefined NA TELA`);
  log.push(`[${w}] ${nome}: ok`);
}
const s = n => readFileSync(`${SP}/${n}.json`, 'utf8');
const info = n => JSON.parse(readFileSync(`${SP}/${n}.info.json`, 'utf8'));
const LARG = (process.env.W ?? '1440,390').split(',').map(Number);
const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export async function ficha(p, nome, aba) {
  await ir(p, /^Pessoas/);
  if (!(await p.locator('.nucleo').count())) await ir(p, /^Meu círculo/, ['tab', 'button', 'link']);
  const alvo = p.locator('.nucleo button, .nucleo a, .figurinha, .cartao-nucleo', { hasText: new RegExp(esc(nome)) });
  if (await alvo.count()) { await alvo.first().click(); await p.waitForTimeout(500); } else { log.push(`sem o cartão de ${nome}`); return false; }
  if (aba) await ir(p, aba, ['tab']);
  return true;
}
const SO = (process.env.SO ?? 'criacao').split(',');
for (const w of LARG) {
  if (SO.includes('criacao')) {
    for (const save of ['criacao', 'criacao1981', 'quemvirou']) {
      const nomes = info(save).nomes;
      const p = await abrir(s(save), w);
      if (save === 'criacao') { await ir(p, /^Pessoas/); await foto(p, '.inicio31', `${save}-inicio`, w); await ir(p, /^Meu círculo/, ['tab', 'button', 'link']); await foto(p, '.pessoas__criacao', `${save}-nucleo`, w); }
      for (const [k, nome] of nomes.entries()) {
        if (!(await ficha(p, nome, /^A criação/))) continue;
        await foto(p, '.cria44', `${save}-${k}`, w);
        await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      }
      await p.context().close();
    }
  }
  if (SO.includes('laco')) {
    for (const save of ['laco', 'laco1985']) {
      const nomes = info(save).nomes;
      const p = await abrir(s(save), w);
      await ir(p, /^Pessoas/); await foto(p, '.inicio31', `${save}-inicio`, w);
      for (const [k, nome] of nomes.slice(0, 4).entries()) {
        if (!(await ficha(p, nome, /^O laço/))) continue;
        await foto(p, '.laco44', `${save}-${k}`, w);
        await p.keyboard.press('Escape'); await p.waitForTimeout(300);
      }
      await p.context().close();
    }
  }
  if (SO.includes('faculdade')) {
    for (const save of ['faculdade', 'faculdade1978', 'formatura']) {
      const p = await abrir(s(save), w);
      await ir(p, /^Caminhos/); await ir(p, /^Estudos/);
      await foto(p, '.trav44', save, w);
      await p.context().close();
    }
  }
  if (SO.includes('velhice')) {
    for (const save of ['velhice', 'velhice1985', 'aceitacao']) {
      const p = await abrir(s(save), w);
      await ir(p, /^Eu$/); if (save === 'velhice') await foto(p, '.inicio31', `${save}-inicio`, w);
      await ir(p, /^Resumo/);
      await foto(p, '.trav44', save, w);
      await p.context().close();
    }
  }
  if (SO.includes('oficio')) {
    for (const save of ['oficio', 'oficio1985', 'oficio-estrada']) {
      const p = await abrir(s(save), w);
      await ir(p, /^Caminhos/); await ir(p, /^Trabalho/);
      await foto(p, '.ofi48', save, w);
      await p.context().close();
    }
  }
}
await b.close();
writeFileSync(`${OUT}/log.txt`, log.join('\n'));
console.log(log.join('\n'));
