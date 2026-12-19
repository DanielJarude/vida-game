// VIDA 60 · abre as vidas de docs/vida60-qa no pacote servido e fotografa, na mesa (1366) e no celular (390): a casa rica
// com cada conversa da 59 aberta (escola, curso, intercâmbio, consultório, cônjuge estudando), a empresa em crise, a
// seletiva de cada esporte (vôlei, natação, luta, atletismo) e a torcida (as brigas contadas, as ações da diretoria, o
// troco). Sobe o dist/ com um servidor próprio. Uso: node scripts/playtest/capturas60.mjs (depois de `npm run build`).
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const dist = join(raiz, 'dist');
const OUT = process.env.OUT ?? join(raiz, 'docs/vida60-capturas');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const servidor = createServer((req, res) => {
  const caminho = decodeURIComponent((req.url ?? '/').split('?')[0]);
  let arq = join(dist, caminho === '/' ? 'index.html' : caminho);
  if (!arq.startsWith(dist) || !existsSync(arq) || statSync(arq).isDirectory()) arq = join(dist, 'index.html');
  res.writeHead(200, { 'content-type': MIME[extname(arq)] ?? 'application/octet-stream' }); res.end(readFileSync(arq));
});
await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
const URL = `http://127.0.0.1:${servidor.address().port}/`;
const versao = /VERSAO_ATUAL\s*=\s*'([^']+)'/.exec(readFileSync(join(raiz, 'src/ui/novidadesVersao.ts'), 'utf8'))?.[1] ?? '0';
const base = `localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '${versao}'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');`;
const qa = n => readFileSync(join(raiz, `docs/vida60-qa/vida60-${n}.json`), 'utf8');
const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const abrir = async (W, H, save) => {
  const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto(URL); await p.evaluate(([s, a]) => { eval(s); localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, [base, save]);
  await p.goto(URL); await p.waitForTimeout(1800);
  const c = p.getByRole('button', { name: /Continuar a vida|Continuar|Voltar ao legado/ }).first();
  await c.waitFor({ timeout: 10000 }).catch(() => {});
  if (await c.count()) await c.click({ timeout: 8000 }).catch(() => {});
  await p.locator('.jogo').first().waitFor({ timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(2500);
  return { p, erros };
};
const fim = async (p, erros, nome, W, extra = '', inteira = false) => {
  await p.screenshot({ path: `${OUT}/${nome}-${W}.png`, fullPage: inteira });
  const lateral = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(nome, W, 'erros', erros.length ? erros : '-', 'rolagem-lateral', lateral, extra);
  await p.context().close();
};
const resumo = async p => {
  const d = p.locator('.momento, [role="dialog"]').first();
  if (!(await d.count())) return 'SEM conversa aberta';
  const t = (await d.innerText()).replace(/\s+/g, ' ');
  return `${t.slice(0, 260)} …(${await d.locator('button').count()} botões)`;
};
const clicar = async (p, rx) => { for (const papel of ['tab', 'button', 'link']) { const x = p.getByRole(papel, { name: rx }).locator('visible=true').first(); if (await x.count()) { await x.click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(1300); return true; } } return false; };

const CONVERSAS = ['rica-escola', 'rica-curso', 'rica-intercambio', 'rica-consultorio', 'rica-conjuge-estuda'];
const SELETIVAS = ['volei', 'natacao', 'lutas', 'atletismo'];
for (const [W, H] of [[1366, 900], [390, 844]]) {
  for (const n of CONVERSAS) { const { p, erros } = await abrir(W, H, qa(n)); await fim(p, erros, n, W, await resumo(p)); }
  for (const d of SELETIVAS) { const { p, erros } = await abrir(W, H, qa(`seletiva-${d}`)); await fim(p, erros, `seletiva-${d}`, W, await resumo(p)); }
  { // A empresa em crise: o painel está no Hoje/Agora.
    const { p, erros } = await abrir(W, H, qa('crise'));
    const detalhe = p.locator('summary', { hasText: 'Para contar a quem faz o jogo' }).first();
    if (await detalhe.count()) { await detalhe.click().catch(() => {}); console.log('ERRO DA TELA:', (await p.locator('details').first().innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 600)); }
    const painel = await p.locator('.crise59').count();
    await fim(p, erros, 'crise', W, `painel da crise: ${painel}; saídas: ${await p.locator('.crise59 button').count()}; ${(await p.locator('.crise59').first().innerText().catch(() => '—')).replace(/\s+/g, ' ').slice(0, 200)}`); }
  { // A torcida: Semana › atividades › A torcida › Alas e rivais / A lei e as marcas.
    for (const parte of [/Alas e rivais/, /A lei e as marcas/]) {
      const { p, erros } = await abrir(W, H, qa('torcida'));
      await clicar(p, /^Semana$/); await clicar(p, /^Hobbies$/); await clicar(p, /A torcida|Torcida/); const abriu = await clicar(p, parte); if (!abriu) console.log('NÃO ACHEI', String(parte), (await p.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 500));
      const brigas = await p.locator('[data-brigas60]').count(), ofensiva = await p.locator('[data-ofensiva60]').count();
      if (ofensiva) await p.locator('[data-ofensiva60] summary').first().click().catch(() => {});
      if (brigas) await p.locator('.tor60__briga summary').first().click().catch(() => {});
      await p.waitForTimeout(600);
      await fim(p, erros, `torcida-${/Alas/.test(String(parte)) ? 'rivais' : 'marcas'}`, W, `lista de brigas: ${brigas}; ações da diretoria: ${ofensiva}; linhas de briga: ${await p.locator('.tor60__briga').count()}`); }
  }
}
await b.close(); servidor.close();
