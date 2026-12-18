// VIDA 57 · abre as vidas de docs/vida57-qa no pacote servido (vite preview) e fotografa, na mesa e no celular (390 px):
// a tela inicial com o desafio da semana, a vida aberta por um link, a tela final com a marca de rápida e o link, o modo
// rápido parado (a tela visível, sem rolar: os botões têm de estar nela), a estrada, o jogador, a velhice e a ficha.
// URL= OUT= node scripts/playtest/capturas57.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const URL = process.env.URL ?? 'http://localhost:4173/';
const OUT = process.env.OUT ?? 'docs/vida57-capturas';
const qa = n => readFileSync(`docs/vida57-qa/vida57-${n}.json`, 'utf8');
const LINK = readFileSync('docs/vida57-qa/vida57-link.txt', 'utf8').trim();
const b = await chromium.launch({ channel: 'chrome' });
const tamanhos = [[1366, 900], [390, 844]];
const base = "localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '57'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');";
const abrir = async (W, H, save, hash = '') => {
  const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto(URL);
  await p.evaluate(([s, a]) => { eval(s); if (a) localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, [base, save ?? '']);
  await p.goto(URL + hash); if (hash) await p.reload(); await p.waitForTimeout(1800);
  return { p, erros };
};
const fim = async (p, erros, nome, W, extra = '', inteira = true) => {
  await p.screenshot({ path: `${OUT}/${nome}-${W}.png`, fullPage: inteira });
  const lateral = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(nome, W, 'erros', erros.length ? erros : '-', 'rolagem-lateral', lateral, extra);
  await p.context().close();
};
const continuar = async p => { const c = p.getByRole('button', { name: /Continuar a vida|Voltar ao legado/ }).first(); if (await c.count()) await c.click(); await p.waitForTimeout(2500); };
const andar = async (p, passos) => {
  const faltou = [];
  for (const [k, v] of passos) {
    const alvo = k === 'css' ? p.locator(v) : k === 'tab' ? p.getByRole('tab', { name: new RegExp(v) }) : p.getByRole('button', { name: new RegExp(v) });
    const x = alvo.locator('visible=true').first();
    if (await x.count()) await x.click({ timeout: 4000 }).catch(e => faltou.push(`${v}: ${e.message.slice(0, 60)}`)); else faltou.push(v);
    await p.waitForTimeout(1200);
  }
  return faltou;
};
const naTela = (p, sel) => p.evaluate(s => [...document.querySelectorAll(s)].filter(e => e.offsetParent !== null).every(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.bottom <= window.innerHeight && r.left >= 0 && r.right <= window.innerWidth; }), sel);

for (const [W, H] of tamanhos) {
  // 1. A tela inicial, com o desafio da semana.
  { const { p, erros } = await abrir(W, H); await fim(p, erros, 'inicio', W, `desafio: ${(await p.locator('.des57').innerText().catch(() => 'SEM DESAFIO')).replace(/\s+/g, ' ').slice(0, 110)}`); }
  // 2. A vida aberta pelo link (sem save nenhum).
  { const { p, erros } = await abrir(W, H, null, LINK); await fim(p, erros, 'link', W, `lida ${await p.locator('[data-lida57]').count()} pontos ${await p.locator('[data-ponto57]').count()} nome: ${await p.locator('.lida57 h1').innerText().catch(() => '?')}`); }
  // 3. A tela final da vida rápida do desafio: a marca e o link.
  { const { p, erros } = await abrir(W, H, qa('fim-rapida')); await continuar(p); await fim(p, erros, 'fim-rapida', W, `marca ${await p.locator('[data-rapida57]').count()} link ${await p.locator('.comp57').getAttribute('data-link57').catch(() => '?')} letras`); }
  // 4. O modo rápido: liga, espera parar, fotografa SÓ a tela visível (os botões têm de estar nela).
  { const { p, erros } = await abrir(W, H, qa('caminhoneiro')); await continuar(p);
    const ligar = p.locator('.rapido57__ligar'); await ligar.scrollIntoViewIfNeeded(); const visivelAntes = await naTela(p, '.avancar__botao');
    await ligar.click(); await p.waitForSelector('[data-rapido57="parado"]', { timeout: 120000 }); await p.waitForTimeout(800);
    const folha = await p.locator('.momento').count();
    const ok = folha ? 'decisão aberta (o resumo vai na folha)' : `botões na tela: ${await naTela(p, '.rapido57__botao')}`;
    await fim(p, erros, 'rapido-parado', W, `"Viver mais um ano" na tela antes: ${visivelAntes}; ${ok}; resumo ${await p.locator('.rapido57__resumo').count()}`, false); }
  // 5. As vidas de teste, cada uma no seu lugar.
  const ROTAS = {
    caminhoneiro: [['area', '^Caminhos'], ['area', '^Trabalho']], jogador: [['area', '^Caminhos'], ['area', '^Trabalho']],
    velhice: [['css', '.cabecalho__eu'], ['area', 'Resumo']], egresso: [['area', '^Caminhos'], ['area', '^Submundo'], ['css', ':is(button, a, [role="tab"]):has-text("a etapa, o processo")']]
  };
  for (const [nome, passos] of Object.entries(ROTAS)) {
    const { p, erros } = await abrir(W, H, qa(nome)); await continuar(p);
    const faltou = await andar(p, passos);
    await fim(p, erros, nome, W, `faltou ${faltou.length ? faltou : '-'} desenhos57 ${await p.locator('[class*="57"] svg').count()} velhice ${await p.locator('[data-rotina57], .velhice57').count()} ficha ${await p.locator('.ficha57, [data-ficha57]').count()} estrada ${await p.locator('.estrada57, [data-estrada57]').count()}`);
  }
}
await b.close();
