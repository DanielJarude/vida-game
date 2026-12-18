// VIDA 58 · abre as vidas de docs/vida58-qa no pacote servido (vite preview) e fotografa, na mesa (1366) e no celular
// (390): a inicial, a criação com o aviso de substituição, as três conversas novas abertas, a barra com os nomes novos,
// o extrato da caminhoneira, a imobiliária lendo a renda dos fretes, a tela final com a saída e o voltar do navegador.
// URL= OUT= node scripts/playtest/capturas58.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const URL = process.env.URL ?? 'http://localhost:4173/';
const OUT = process.env.OUT ?? 'docs/vida58-capturas';
const qa = n => readFileSync(`docs/vida58-qa/vida58-${n}.json`, 'utf8');
const qa57 = n => readFileSync(`docs/vida57-qa/vida57-${n}.json`, 'utf8');
const b = await chromium.launch({ channel: 'chrome' });
const tamanhos = [[1366, 900], [390, 844]];
const base = "localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '58'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');";
const abrir = async (W, H, save) => {
  const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto(URL);
  await p.evaluate(([s, a]) => { eval(s); if (a) localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, [base, save ?? '']);
  await p.goto(URL); await p.waitForTimeout(1800);
  return { p, erros };
};
const fim = async (p, erros, nome, W, extra = '', inteira = true) => {
  await p.screenshot({ path: `${OUT}/${nome}-${W}.png`, fullPage: inteira });
  const lateral = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(nome, W, 'erros', erros.length ? erros : '-', 'rolagem-lateral', lateral, extra);
  await p.context().close();
};
const continuar = async p => { const c = p.getByRole('button', { name: /Continuar a vida|Continuar|Voltar ao legado/ }).first(); if (await c.count()) await c.click(); await p.waitForTimeout(2500); };
const clicar = async (p, rx) => { const x = p.getByRole('button', { name: rx }).locator('visible=true').first(); if (await x.count()) { await x.click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(1200); return true; } return false; };
const txt = async (p, sel) => (await p.locator(sel).first().innerText().catch(() => '—')).replace(/\s+/g, ' ').slice(0, 160);

for (const [W, H] of tamanhos) {
  // 1. A inicial (sem vida) e a criação com uma vida já guardada: o aviso de substituição no botão.
  { const { p, erros } = await abrir(W, H); await fim(p, erros, 'inicio', W); }
  { const { p, erros } = await abrir(W, H, qa('caminhoneira'));
    const foi = await clicar(p, /Nascer de novo|Nova vida|Começar outra|Outra vida/);
    await fim(p, erros, 'criacao-substitui', W, `abriu a criação: ${foi}; aviso: ${await txt(p, '[data-substitui58]')}; botão: ${await txt(p, '.criacao__nascer')}; endereço: ${await p.evaluate(() => location.hash)}`); }
  // 2. As três conversas novas, abertas.
  for (const n of ['milionario-filha', 'milionario-conjuge', 'milionario-padrao']) {
    const { p, erros } = await abrir(W, H, qa(n)); await continuar(p);
    await fim(p, erros, n, W, `título: ${await txt(p, '.momento h2, .momento__titulo, [role="dialog"] h2')}; opções: ${await p.locator('.momento button, [role="dialog"] button').count()}`, false); }
  // 3. A barra com os nomes novos, o endereço de cada lugar e o voltar do navegador.
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p);
    const nomes = await p.locator(W > 800 ? '.abas .aba' : '.barra .barra__item').allInnerTexts();
    const andou = [];
    for (const rx of [/^Pessoas$/, /^Carreira$/, /^Dinheiro e lugares$|^Dinheiro$/]) { await clicar(p, rx); andou.push(await p.evaluate(() => location.hash)); }
    await p.goBack(); await p.waitForTimeout(900); const volta1 = await p.evaluate(() => location.hash);
    await p.goBack(); await p.waitForTimeout(900); const volta2 = await p.evaluate(() => location.hash);
    const noJogo = await p.locator('.jogo').count();
    await p.goForward(); await p.waitForTimeout(600); await p.goForward(); await p.waitForTimeout(900);
    await fim(p, erros, 'barra', W, `abas: ${nomes.map(s => s.trim()).filter(Boolean).join(' · ')}; andou: ${andou.join(' ')}; voltou: ${volta1} ${volta2}; ainda no jogo: ${noJogo}`, false); }
  // 4. O extrato da caminhoneira (Dinheiro e lugares · Dinheiro) e a imobiliária lendo a renda dos fretes.
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p);
    await clicar(p, /^Dinheiro e lugares$|^Dinheiro$/);
    const aba = p.locator(':is(button, [role="tab"]):has-text("O mês, o patrimônio")').locator('visible=true').first(); if (await aba.count()) { await aba.click().catch(() => {}); await p.waitForTimeout(1800); }
    for (const rx of [/extrato|Extrato/, /O ano em dinheiro|De onde veio/]) await clicar(p, rx);
    const corpo = await p.locator('body').innerText();
    await fim(p, erros, 'caminhoneira-dinheiro', W, `linhas de frete na tela: ${(corpo.match(/Frete: /g) ?? []).length}; "Compra d": ${/Compra d[oa] /.test(corpo)}`); }
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p);
    await clicar(p, /^Dinheiro e lugares$|^Dinheiro$/);
    await clicar(p, /Procurar um lugar para morar|Procurar outro lugar/);
    await p.waitForTimeout(1500);
    const corpo = await p.locator('body').innerText();
    await fim(p, erros, 'caminhoneira-imobiliaria', W, `"dos fretes": ${/dos fretes/.test(corpo)}; percentuais absurdos (4 dígitos ou mais): ${(corpo.match(/\d{4,}% da renda|\d+\.\d{3}% da renda/g) ?? []).length}`); }
  // 5. A tela final (a vida rápida da 57) com a saída antes de encerrar.
  { const { p, erros } = await abrir(W, H, qa57('fim-rapida')); await continuar(p);
    await fim(p, erros, 'fim-saida', W, `saída: ${await p.locator('[data-saida58] button').count()} (${await txt(p, '[data-saida58]')})`); }
}
await b.close();
