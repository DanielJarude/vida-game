// Utilitário: abre uma vida de teste no pacote servido, resolve decisões abertas, vai a uma seção/aba e fotografa.
// Uso: node scripts/playtest/ver61.mjs <arquivo.json> <saída.png> <Seção> [Aba] [largura]
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const [arq, saida, secao, aba, larg] = process.argv.slice(2);
const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '../..'); const dist = join(raiz, 'dist'); const W = Number(larg ?? 1366);
const servidor = createServer((req, res) => { const c = decodeURIComponent((req.url ?? '/').split('?')[0]); let a = join(dist, c === '/' ? 'index.html' : c); if (!a.startsWith(dist) || !existsSync(a) || statSync(a).isDirectory()) a = join(dist, 'index.html'); res.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }[extname(a)] ?? 'application/octet-stream' }); res.end(readFileSync(a)); });
await new Promise(ok => servidor.listen(0, '127.0.0.1', ok)); const URL = `http://127.0.0.1:${servidor.address().port}/`;
const versao = /VERSAO_ATUAL\s*=\s*'([^']+)'/.exec(readFileSync(join(raiz, 'src/ui/novidadesVersao.ts'), 'utf8'))[1];
const b = await chromium.launch({ channel: 'chrome' }); const p = await (await b.newContext({ viewport: { width: W, height: W < 600 ? 844 : 900 }, serviceWorkers: 'block' })).newPage();
await p.goto(URL); await p.evaluate(([v, a]) => { localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', v); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1'); localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, [versao, readFileSync(arq, 'utf8')]);
await p.goto(URL); await p.getByRole('button', { name: /Continuar a vida/ }).first().click(); await p.locator('.jogo').first().waitFor(); await p.waitForTimeout(1500);
if (process.env.KEEP) { await p.screenshot({ path: saida }); console.log((await p.locator('.momento, [role="dialog"]').first().innerText().catch(() => 'SEM conversa aberta')).replace(/\s+/g, ' ').slice(0, 700)); await b.close(); servidor.close(); process.exit(0); }
for (let k = 0; k < 6; k++) { const o = p.locator('.momento button, [role="dialog"] button').locator('visible=true').first(); if (!(await o.count())) break; await o.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(500); }
await p.getByRole('button', { name: new RegExp(`^${secao}$`) }).locator('visible=true').first().click({ timeout: 5000 }); await p.waitForTimeout(800);
if (aba) { await p.getByRole('tab', { name: aba }).locator('visible=true').first().click({ timeout: 5000 }).catch(async () => { await p.getByRole('button', { name: aba }).locator('visible=true').first().click({ timeout: 5000 }); }); await p.waitForTimeout(800); }
await p.screenshot({ path: saida, fullPage: true });
console.log((await p.locator('main').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, Number(process.env.TXT ?? 0)));
await b.close(); servidor.close(); process.exit(0);
