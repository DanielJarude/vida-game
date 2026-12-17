// VIDA 56 · abre as vidas de docs/vida56-qa no pacote servido (vite preview) e fotografa, na mesa e no celular (390 px):
// a tela inicial com os três espaços, a tela de nascer com a escolha da família, o berço e as três carreiras novas.
// URL= OUT= node scripts/playtest/capturas56.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const URL = process.env.URL ?? 'http://localhost:4173/';
const OUT = process.env.OUT ?? 'docs/vida56-capturas';
const qa = n => readFileSync(`docs/vida56-qa/vida56-${n}.json`, 'utf8');
const b = await chromium.launch({ channel: 'chrome' });
const VIDA = [['css', '.barra__item:has-text("Vida"), .abas button:has-text("Vida"), .abas a:has-text("Vida")']];
const ROTAS = {
  'berco-pobre': [...VIDA, ['area', 'O QUE É SEU|O que é seu'], ['tab', '^Dinheiro']], 'berco-bilionario': [...VIDA, ['area', 'O QUE É SEU|O que é seu'], ['tab', '^Dinheiro']],
  hospital: [['area', '^Caminhos'], ['area', '^Trabalho']], sindicato: [['area', '^Caminhos'], ['area', '^Trabalho']], reitoria: [['area', '^Caminhos'], ['area', '^Trabalho']]
};
const tamanhos = [[1366, 900], [390, 844]];
const abrir = async (W, H, preparar) => {
  const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto(URL);
  await p.evaluate(preparar.fn, preparar.arg);
  await p.goto(URL); await p.waitForTimeout(1800);
  return { p, erros };
};
const fim = async (p, erros, nome, W, extra = '') => {
  await p.screenshot({ path: `${OUT}/${nome}-${W}.png`, fullPage: true });
  const lateral = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(nome, W, 'erros', erros.length ? erros : '-', 'rolagem-lateral', lateral, extra);
  await p.context().close();
};
const base = "localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '56'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');";

// 1. A tela inicial: três espaços, dois ocupados.
for (const [W, H] of tamanhos) {
  const { p, erros } = await abrir(W, H, { fn: ([s, a, c]) => { eval(s); localStorage.setItem('VIDA_GAME_SAVE_V1', a); localStorage.setItem('VIDA_GAME_SAVE_V1_E2', c); }, arg: [base, qa('berco-pobre'), qa('berco-bilionario')] });
  const txt = (await p.locator('.espacos56').innerText().catch(() => 'SEM ESPACOS')).replace(/\s+/g, ' ');
  await fim(p, erros, 'inicio', W, `espacos: ${txt}`);
}
// 2. A tela de nascer, com a família bilionária escolhida.
for (const [W, H] of tamanhos) {
  const { p, erros } = await abrir(W, H, { fn: s => { eval(s); }, arg: base });
  await p.getByRole('button', { name: /Nascer de novo/ }).click(); await p.waitForTimeout(1500);
  const op = p.getByText('Bilionária', { exact: true }).first();
  if (await op.count()) await op.click().catch(() => {}); else await p.locator('select').filter({ hasText: 'Bilionária' }).first().selectOption({ label: 'Bilionária' }).catch(() => {});
  await p.waitForTimeout(600);
  const nota = (await p.locator('[data-berco56-nota]').innerText().catch(() => 'SEM NOTA')).slice(0, 90);
  await fim(p, erros, 'nascer', W, `nota: ${nota}`);
}
// 3. As vidas de teste.
for (const [nome, passos] of Object.entries(ROTAS)) for (const [W, H] of tamanhos) {
  const { p, erros } = await abrir(W, H, { fn: ([s, a]) => { eval(s); localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, arg: [base, qa(nome)] });
  const c = p.getByRole('button', { name: /Continuar a vida/ }).first(); if (await c.count()) await c.click();
  await p.waitForTimeout(2500);
  const faltou = [];
  for (const [k, v] of passos) {
    const alvo = k === 'css' ? p.locator(v) : k === 'tab' ? p.getByRole('tab', { name: new RegExp(v) }) : p.getByRole('button', { name: new RegExp(v) });
    const x = alvo.locator('visible=true').first();
    if (await x.count()) await x.click({ timeout: 4000 }).catch(e => faltou.push(`${v}: ${e.message.slice(0, 60)}`)); else faltou.push(v);
    await p.waitForTimeout(1200);
  }
  const marca = nome.startsWith('berco') ? await p.locator('[data-berco56]').count() : await p.locator('.v56-fig').count();
  await fim(p, erros, nome, W, `faltou ${faltou.length ? faltou : '-'} desenhos ${marca}`);
}
await b.close();
