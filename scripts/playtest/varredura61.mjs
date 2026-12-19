// VIDA 61 · varredura do pacote servido: abre cada vida de teste (docs/vida5*-qa, vida6*-qa), percorre as seis seções do
// topo e TODAS as abas de cada uma (e as abas de dentro, um nível), e falha se alguma parte mostrar "Esta parte não abriu",
// se houver erro de página ou erro de console do jogo. Uso: node scripts/playtest/varredura61.mjs [largura] (depois do build).
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const dist = join(raiz, 'dist');
const W = Number(process.argv[2] ?? 1366), H = W < 600 ? 844 : 900;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const servidor = createServer((req, res) => {
  const c = decodeURIComponent((req.url ?? '/').split('?')[0]);
  let a = join(dist, c === '/' ? 'index.html' : c);
  if (!a.startsWith(dist) || !existsSync(a) || statSync(a).isDirectory()) a = join(dist, 'index.html');
  res.writeHead(200, { 'content-type': MIME[extname(a)] ?? 'application/octet-stream' }); res.end(readFileSync(a));
});
await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
const URL = `http://127.0.0.1:${servidor.address().port}/`;
const versao = /VERSAO_ATUAL\s*=\s*'([^']+)'/.exec(readFileSync(join(raiz, 'src/ui/novidadesVersao.ts'), 'utf8'))?.[1] ?? '0';
const base = `localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '${versao}'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');`;
const saves = [];
for (const d of readdirSync(join(raiz, 'docs'))) if (/^vida\d+-qa$/.test(d)) for (const f of readdirSync(join(raiz, 'docs', d))) if (f.endsWith('.json') && f.startsWith('vida')) saves.push(join(raiz, 'docs', d, f));
const so = process.env.SO; const lista = so ? saves.filter(f => f.includes(so)) : saves;
const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const falhas = []; let partes = 0; const T0 = Date.now();
for (const arq of lista) {
  const nome = arq.split(/[\\/]/).pop();
  const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage();
  let onde = 'abrir'; const erros = [];
  p.on('pageerror', e => erros.push(`${onde}: ${e.message.slice(0, 160)}`));
  p.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) erros.push(`${onde}: console ${m.text().slice(0, 160)}`); });
  await p.goto(URL); await p.evaluate(([s, a]) => { eval(s); localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, [base, readFileSync(arq, 'utf8')]);
  await p.goto(URL); await p.waitForTimeout(1200);
  const c = p.getByRole('button', { name: /Continuar a vida|Voltar ao legado/ }).first(); await c.waitFor({ timeout: 10000 }).catch(() => {});
  if (!(await c.count())) { falhas.push(`${nome}: a vida não abriu (sem botão Continuar)`); await p.context().close(); continue; }
  const encerrada = /legado/i.test(await c.innerText());
  await c.click(); await p.locator(encerrada ? 'main' : '.jogo').first().waitFor({ timeout: 20000 }).catch(() => {}); await p.waitForTimeout(1500);
  if (encerrada) { // a vida acabou: a tela do legado (Fim) e as abas dela
    onde = `${nome} › legado`; partes++;
    if (await p.getByText('Esta parte não abriu').count()) falhas.push(`${onde}: "Esta parte não abriu"`);
    const abasFim = [...new Set((await p.getByRole('tab').locator('visible=true').allInnerTexts()).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean))];
    for (const n of abasFim) { onde = `${nome} › legado › ${n}`; await p.getByRole('tab', { name: n }).locator('visible=true').first().click({ timeout: 3000 }).catch(() => falhas.push(`${onde}: a aba não aceitou o clique`)); await p.waitForTimeout(350); partes++; if (await p.getByText('Esta parte não abriu').count()) falhas.push(`${onde}: "Esta parte não abriu"`); }
    for (const e of erros) falhas.push(`${nome}: ${e}`);
    console.log(`${nome}: legado com ${abasFim.length} abas, ${falhas.length} falhas até aqui`);
    await p.context().close(); continue;
  }
  // As vidas de teste podem abrir com uma decisão na frente da navegação: responde (a primeira opção) até liberar.
  const limpar = async () => { for (let k = 0; k < 6; k++) { const o = p.locator('.momento button, [role="dialog"] button').locator('visible=true').first(); if (!(await o.count())) return; await o.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(500); const fechar = p.getByRole('button', { name: /^(Continuar|Fechar|Ok|Entendi)$/ }).locator('visible=true').first(); if (await fechar.count()) await fechar.click({ timeout: 2000 }).catch(() => {}); } };
  await limpar();
  const quebrou = async () => { try { return (await p.getByText('Esta parte não abriu').count()) > 0; } catch { return false; } };
  const topo = ['Hoje', 'Eu', 'Pessoas', 'Carreira', 'Semana', 'Dinheiro e lugares'];
  for (const t of topo) {
    onde = `${nome} › ${t}`;
    await limpar();
    const bt = p.getByRole('button', { name: t === 'Dinheiro e lugares' ? /^Dinheiro( e lugares)?$/ : new RegExp(`^${t}$`) }).locator('visible=true').first();
    if (!(await bt.count())) { falhas.push(`${onde}: seção não encontrada`); continue; }
    try { await bt.click({ timeout: 4000 }).catch(() => falhas.push(`${onde}: o botão da seção não aceitou o clique (algo na frente?)`)); await p.waitForTimeout(500); partes++; } catch (e) { falhas.push(`${onde}: a página caiu (${e.message.split('\n')[0]})`); break; }
    if (await quebrou()) falhas.push(`${onde}: "Esta parte não abriu"`);
    const abas = await p.getByRole('tab').locator('visible=true').allInnerTexts();
    for (const nomeAba of [...new Set(abas.map(x => x.replace(/\s+/g, ' ').trim().replace(/\s*\d+$/, '')).filter(Boolean))]) {
      onde = `${nome} › ${t} › ${nomeAba}`;
      const ab = p.getByRole('tab', { name: nomeAba, exact: false }).locator('visible=true').first();
      if (!(await ab.count())) continue;
      try { await ab.click({ timeout: 3000 }).catch(() => falhas.push(`${onde}: a aba não aceitou o clique`)); await p.waitForTimeout(350); partes++; } catch (e) { falhas.push(`${onde}: a página caiu (${e.message.split('\n')[0]})`); break; }
      if (await quebrou()) { falhas.push(`${onde}: "Esta parte não abriu"`); await p.getByRole('button', { name: /Tentar de novo/ }).first().click().catch(() => {}); }
    }
  }
  for (const e of erros) falhas.push(`${nome}: ${e}`);
  console.log(`${nome}: ${partes} partes até aqui, ${falhas.length} falhas até aqui, ${Math.round((Date.now() - T0) / 1000)} s`);
  await p.context().close();
}
await b.close(); servidor.close();
console.log(`partes abertas: ${partes} em ${lista.length} vidas, largura ${W}`);
if (falhas.length) { console.log('FALHAS:\n' + [...new Set(falhas)].join('\n')); process.exit(1); }
console.log('Varredura: nenhuma parte quebrou.');
