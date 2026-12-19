// VIDA 60 · FUMAÇA DO PACOTE. Abre o pacote de produção (dist/) num navegador de verdade e falha (saída 1) se a página dá
// erro ao carregar ("Cannot access ... before initialization" deixou o jogo em branco na 59 sem que nenhum teste visse), se
// a inicial não monta, se a vida guardada não abre ou se um ano não passa. Serve o dist/ com um servidor próprio, sem
// `vite preview`. Uso: `npm run build` e depois `npm run smoke:pacote` (ou `node scripts/playtest/fumaca60.mjs`).
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const dist = join(raiz, 'dist');
if (!existsSync(join(dist, 'index.html'))) { console.error('dist/index.html não existe: rode `npm run build` antes.'); process.exit(1); }
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const servidor = createServer((req, res) => {
  const caminho = decodeURIComponent((req.url ?? '/').split('?')[0]);
  let arq = join(dist, caminho === '/' ? 'index.html' : caminho);
  if (!arq.startsWith(dist) || !existsSync(arq) || statSync(arq).isDirectory()) arq = join(dist, 'index.html');
  res.writeHead(200, { 'content-type': MIME[extname(arq)] ?? 'application/octet-stream' });
  res.end(readFileSync(arq));
});
await new Promise(ok => servidor.listen(0, '127.0.0.1', ok));
const URL = `http://127.0.0.1:${servidor.address().port}/`;

const falhas = [];
const checar = (nome, ok, detalhe = '') => { console.log(`${ok ? 'OK   ' : 'FALHA'} · ${nome}${detalhe ? ` — ${detalhe}` : ''}`); if (!ok) falhas.push(nome); };
const qa = ['docs/vida58-qa/vida58-caminhoneira.json', 'docs/vida58-qa/vida58-milionario-padrao.json'].map(f => join(raiz, f)).find(existsSync);
const b = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
// A versão atual, lida do código: com outra, a folha de novidades abre por cima e tapa os botões.
const versao = /VERSAO_ATUAL\s*=\s*'([^']+)'/.exec(readFileSync(join(raiz, 'src/ui/novidadesVersao.ts'), 'utf8'))?.[1] ?? '0';
const base = `localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '${versao}'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');`;
const abrir = async (save) => {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 860 }, serviceWorkers: 'block' })).newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message)); p.on('console', m => { if (m.type() === 'error' && /before initialization|is not defined|Failed to fetch dynamically/.test(m.text())) erros.push(m.text()); });
  const falhaDeRede = []; p.on('response', r => { if (r.status() >= 400 && /\.(js|css)(\?|$)/.test(r.url())) falhaDeRede.push(`${r.status()} ${r.url()}`); });
  await p.goto(URL);
  await p.evaluate(([s, a]) => { eval(s); if (a) localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, [base, save ?? '']);
  await p.goto(URL); await p.waitForTimeout(2500);
  return { p, erros, falhaDeRede };
};

{ // 1. A inicial monta, sem erro.
  const { p, erros, falhaDeRede } = await abrir();
  checar('a inicial abre sem erro de página', erros.length === 0, erros.join(' | '));
  checar('nenhum pacote .js/.css devolveu erro de rede', falhaDeRede.length === 0, falhaDeRede.join(' | '));
  checar('a inicial tem botões', (await p.locator('button').count()) > 0);
  await p.context().close();
}
if (qa) { // 2. A vida guardada abre, o motor carrega e um ano passa.
  const { p, erros, falhaDeRede } = await abrir(readFileSync(qa, 'utf8'));
  const c = p.getByRole('button', { name: /Continuar a vida|Continuar|Voltar ao legado/ }).first();
  if (await c.count()) await c.click({ timeout: 8000 }).catch(e => { falhas.push('não consegui continuar a vida: ' + e.message.split('\n')[0]); });
  await p.waitForTimeout(3000);
  checar('a vida guardada abre o jogo', (await p.locator('.jogo').count()) > 0);
  const antes = await p.locator('.avancar').first().innerText().catch(() => '');
  const v = p.getByRole('button', { name: /Viver mais um ano/ }).first();
  if (await v.count()) { await v.click({ timeout: 5000 }).catch(() => {}); await p.waitForTimeout(3000); }
  const depois = await p.locator('.avancar').first().innerText().catch(() => '');
  checar('um ano passa (o motor carregou e rodou)', !!antes && antes !== depois, `${antes.replace(/\s+/g, ' ')} → ${depois.replace(/\s+/g, ' ')}`);
  checar('o jogo abre e roda um ano sem erro de página', erros.length === 0, erros.join(' | '));
  checar('nenhum pacote do jogo devolveu erro de rede', falhaDeRede.length === 0, falhaDeRede.join(' | '));
  await p.context().close();
} else console.log('AVISO · sem vida de teste em docs/vida58-qa: só a inicial foi conferida.');
await b.close(); servidor.close();
console.log(falhas.length ? `\nFALHOU: ${falhas.join('; ')}` : '\nFumaça do pacote: tudo certo.');
process.exit(falhas.length ? 1 : 0);
