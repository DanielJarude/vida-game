// VIDA 55 · abre os saves de docs/vida55-qa no build servido (vite preview) e fotografa, na mesa e no celular (390 px).
// URL= OUT= node scripts/playtest/capturas55.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const URL = process.env.URL ?? 'http://localhost:4173/';
const OUT = process.env.OUT ?? 'docs/vida55-capturas';
const b = await chromium.launch({ channel: 'chrome' });
const ROTAS = {
  tecnico: [['area', '^Caminhos'], ['area', '^Trabalho Técnico|^Trabalho'], ['tab', 'elenco|Elenco']], musica: [['area', '^Caminhos'], ['area', '^Trabalho'], ['tab', '^A carreira']],
  negocio: [['css', '.barra__item:has-text("Vida"), .abas button:has-text("Vida"), .abas a:has-text("Vida")'], ['area', 'O QUE É SEU|O que é seu'], ['tab', '^Patrimônio'], ['tab', 'mpresa'], ['tab', 'inhas empresas']], empresa: [['css', '.barra__item:has-text("Vida"), .abas button:has-text("Vida"), .abas a:has-text("Vida")'], ['area', 'O QUE É SEU|O que é seu'], ['tab', '^Patrimônio'], ['tab', 'mpresa'], ['tab', 'inhas empresas']], guerra: [], fim: [['area', 'Voltar ao legado']]
};
for (const [nome, passos] of Object.entries(ROTAS)) for (const [W, H] of [[1366, 900], [390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto(URL);
  await p.evaluate(s => { localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '55'); localStorage.setItem('VIDA_GAME_SAVE_V1', s); }, readFileSync(`docs/vida55-qa/vida55-${nome}.json`, 'utf8'));
  await p.goto(URL); await p.waitForTimeout(1500);
  const c = p.getByRole('button', { name: /Continuar a vida/ }).first(); if (await c.count()) await c.click();
  await p.waitForTimeout(2500);
  const faltou = [];
  for (const [k, v] of passos) {
    const alvo = k === 'css' ? p.locator(v) : k === 'tab' ? p.getByRole('tab', { name: new RegExp(v) }) : p.getByRole('button', { name: new RegExp(v) });
    const x = alvo.locator('visible=true').first();
    if (await x.count()) await x.click({ timeout: 4000 }).catch(e => faltou.push(`${v}: ${e.message.slice(0, 60)}`)); else faltou.push(v);
    await p.waitForTimeout(1200);
  }
  await p.screenshot({ path: `${OUT}/${nome}-${W}.png`, fullPage: true });
  const lateral = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(nome, W, 'erros', erros.length ? erros : '-', 'faltou', faltou.length ? faltou : '-', 'rolagem-lateral', lateral, 'abas', (await p.getByRole(nome === 'negocio' ? 'button' : 'tab').allInnerTexts()).join('|').replace(/\s+/g, ' ').slice(0, 500));
}
await b.close();
