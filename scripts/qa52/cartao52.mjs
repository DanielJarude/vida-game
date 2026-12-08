/** VIDA 52 · QA do cartão da vida: abre a vida terminada, cria o cartão e salva o PNG baixado + a tela. SP, OUT, SAVE, W, TEMA, URL. */
import { chromium } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
const SP = process.env.SP, OUT = process.env.OUT, URL = process.env.URL ?? 'http://localhost:4191/', W = Number(process.env.W ?? 1440), SAVE = process.env.SAVE;
mkdirSync(OUT, { recursive: true });
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: W, height: 900 }, acceptDownloads: true });
const p = await ctx.newPage();
const erros = [];
p.on('pageerror', e => erros.push(String(e)));
await p.goto(URL);
await p.evaluate(([s, tema, versao]) => { localStorage.clear(); localStorage.setItem('VIDA_GAME_SAVE_V1', s); localStorage.setItem('VIDA_NOVIDADES_VISTAS', versao); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1'); if (tema) localStorage.setItem('VIDA_APARENCIA', tema); }, [readFileSync(`${SP}/${SAVE}.json`, 'utf8'), process.env.TEMA ?? '', process.env.VERSAO ?? '49']);
await p.goto(URL);
for (let k = 0; k < 3 && await p.locator('.veu').count(); k++) { await p.keyboard.press('Escape'); await p.waitForTimeout(200); const f = p.locator('.veu button').last(); if (await p.locator('.veu').count() && await f.count()) await f.click(); }
await p.getByRole('button', { name: /Voltar ao legado de|Continuar/ }).first().click();
await p.getByRole('button', { name: 'Criar o cartão da vida' }).click();
await p.getByRole('img', { name: /O cartão da vida de/ }).waitFor({ timeout: 10000 });
await p.waitForTimeout(400);
await p.locator('.cartao52').screenshot({ path: `${OUT}/${SAVE}-secao-${W}${process.env.TEMA ? '-' + process.env.TEMA : ''}.png` });
const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: 'Baixar a imagem' }).click()]);
await dl.saveAs(`${OUT}/${SAVE}-cartao.png`);
console.log('arquivo:', dl.suggestedFilename(), 'erros:', erros.length ? erros : 'nenhum');
console.log(await p.locator('.cartao52__estado').textContent());
await b.close();
