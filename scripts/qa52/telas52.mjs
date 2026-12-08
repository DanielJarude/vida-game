/**
 * VIDA 50–52 · QA visual: cada cena (save + cliques) nos dois temas e nas duas larguras; mede o que vaza para fora da
 * tela (largura do documento > viewport) e salva a captura. SP (pasta dos saves), OUT, URL; CENAS (filtro por nome).
 */
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/';
mkdirSync(OUT, { recursive: true });
const CENAS = [
  { nome: 'torcida-ano', save: 'torcedor', passos: ['Minha Semana|^Semana', 'Hobbies'], alvo: 'O ano da torcida', recorte: '.mom51, .sit51, [class*=torcida]' },
  { nome: 'atleta-temporada', save: 'atleta', passos: ['^Caminhos', '^Trabalho', 'Meu trabalho'], alvo: 'A temporada|jogos que decidem|Os cinco' },
  { nome: 'menu-central', save: 'torcedor', passos: ['^Menu$'], alvo: 'Onde fica cada coisa' },
  { nome: 'menu-esporte', save: 'torcedor', passos: ['^Menu$', 'Esportes e competição'], alvo: 'torcida organizada' },
  { nome: 'menu-rumos', save: 'torcedor', passos: ['^Menu$', '^Caminhos de carreira$', 'Clubes, comando e outros rumos'], alvo: 'Técnico e comissão' },
  { nome: 'fim-cartao', save: 'morta-rica', passos: ['Criar o cartão da vida'], alvo: 'Compartilhar esta vida', esperaImg: true }
].filter(c => !process.env.CENAS || process.env.CENAS.split(',').includes(c.nome));
const b = await chromium.launch();
const rel = [];
for (const cena of CENAS) for (const tema of ['claro', 'escuro']) for (const w of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  const erros = [];
  p.on('pageerror', e => erros.push(String(e).slice(0, 200)));
  await p.goto(URL);
  await p.evaluate(([s, tema]) => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '52'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1'); localStorage.setItem('VIDA_APARENCIA', tema); }, [readFileSync(`${SP}/${cena.save}.json`, 'utf8'), tema]);
  await p.goto(URL);
  await p.getByRole('button', { name: /Continuar a vida|Voltar ao legado de/ }).first().click();
  await p.waitForTimeout(700);
  for (let k = 0; k < 4; k++) { const op = p.locator('.veu .opcao:not([disabled])'); if (await op.count()) { await op.first().click(); await p.waitForTimeout(150); } const f = p.getByRole('button', { name: /^(Continuar|Fechar|Entendi)$/ }); if (await f.count() && await f.first().isVisible()) { await f.first().click(); await p.waitForTimeout(150); } }
  const faltou = [];
  for (const s of cena.passos) {
    const re = new RegExp(s);
    let ok = false;
    for (const papel of ['tab', 'button', 'link']) {
      const l = p.getByRole(papel, { name: re }); const n = await l.count();
      for (let i = 0; i < n && !ok; i++) { const x = l.nth(i); if (await x.isVisible()) { await x.click(); ok = true; } }
      if (ok) break;
    }
    if (!ok) { const barra = p.locator('.barra__item', { hasText: re }); if (await barra.count()) { await barra.first().click(); ok = true; } }
    if (!ok) faltou.push(s);
    await p.waitForTimeout(600);
  }
  if (cena.esperaImg) await p.getByRole('img', { name: /O cartão da vida de/ }).waitFor({ timeout: 10000 }).catch(() => faltou.push('imagem'));
  await p.waitForTimeout(400);
  const viu = await p.evaluate(re => new RegExp(re, 'i').test(document.body.innerText), cena.alvo);
  const vaza = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const arq = `${OUT}/${cena.nome}-${tema}-${w}.png`;
  await p.screenshot({ path: arq, fullPage: w === 390 ? false : false });
  rel.push({ cena: cena.nome, tema, w, viu, vaza, faltou, erros });
  console.log(cena.nome, tema, w, viu ? 'viu' : 'NÃO VIU', vaza > 0 ? `vaza ${vaza}px` : '', faltou.length ? `faltou ${faltou}` : '', erros.length ? erros : '');
  await ctx.close();
}
writeFileSync(`${OUT}/relatorio.json`, JSON.stringify(rel, null, 1));
await b.close();
