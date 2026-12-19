// VIDA 59 · abre as vidas de docs/vida58-qa no pacote servido (vite preview) e fotografa, na mesa (1366) e no celular
// (390): a inicial, o Hoje com a barra numa linha e o Menu com nome, o Eu com o cabeçalho curto (Saúde), o celular com
// os atalhos, o Dinheiro, e confere que recarregar a página reabre a vida e o lugar. Mede a rolagem lateral de cada tela.
// URL= OUT= node scripts/playtest/capturas59.mjs
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const URL = process.env.URL ?? 'http://localhost:4173/';
const OUT = process.env.OUT ?? 'docs/vida59-capturas';
const qa = n => readFileSync(`docs/vida58-qa/vida58-${n}.json`, 'utf8');
const b = await chromium.launch({ channel: 'chrome' });
const tamanhos = [[1366, 900], [390, 844]];
const base = "localStorage.clear(); localStorage.setItem('VIDA_NOVIDADES_VISTAS', '59'); localStorage.setItem('vida.tutorial.primeiraEntrada.v1', '1');";
const abrir = async (W, H, save) => {
  const p = await (await b.newContext({ viewport: { width: W, height: H }, serviceWorkers: 'block' })).newPage();
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto(URL);
  await p.evaluate(([s, a]) => { eval(s); if (a) localStorage.setItem('VIDA_GAME_SAVE_V1', a); }, [base, save ?? '']);
  await p.goto(URL); await p.waitForTimeout(1800);
  return { p, erros };
};
const fim = async (p, erros, nome, W, extra = '', inteira = false) => {
  await p.screenshot({ path: `${OUT}/${nome}-${W}.png`, fullPage: inteira });
  const lateral = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(nome, W, 'erros', erros.length ? erros : '-', 'rolagem-lateral', lateral, extra);
  await p.context().close();
};
const continuar = async p => { const c = p.getByRole('button', { name: /Continuar a vida|Continuar|Voltar ao legado/ }).first(); if (await c.count()) await c.click(); await p.waitForTimeout(2500); };
const fecharFolha = async p => { for (let k = 0; k < 3; k++) { const x = p.getByRole('button', { name: /^(Fechar|Depois|Agora não|Entendi|Seguir)$/ }).locator('visible=true').first(); if (await x.count()) { await x.click({ timeout: 2000 }).catch(() => {}); await p.waitForTimeout(600); } } };
const clicar = async (p, rx, papel = 'button') => { const x = p.getByRole(papel, { name: rx }).locator('visible=true').first(); if (await x.count()) { await x.click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(1200); return true; } return false; };
const txt = async (p, sel) => (await p.locator(sel).first().innerText().catch(() => '—')).replace(/\s+/g, ' ').slice(0, 160);
const caixa = async (p, sel) => p.locator(sel).first().boundingBox().catch(() => null);

for (const [W, H] of tamanhos) {
  { const { p, erros } = await abrir(W, H); await fim(p, erros, 'inicio', W, '', true); }
  // O Hoje: a barra numa linha e o Menu com nome.
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p); await fecharFolha(p);
    const av = await caixa(p, '.avancar__botao'), rp = await caixa(p, '.rapido57__ligar');
    await fim(p, erros, 'hoje-barra', W, `menu: "${await txt(p, '.marca--menu59')}"; avançar e modo rápido na mesma linha: ${av && rp ? Math.abs((av.y + av.height / 2) - (rp.y + rp.height / 2)) < 12 : 'sem medida'}; altura da barra: ${Math.round((await caixa(p, '.avancar'))?.height ?? 0)}px; "Ir para": ${await p.locator('[data-ir59]').count()}`); }
  // O Eu: cabeçalho inteiro no Resumo, curto em Saúde.
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p); await fecharFolha(p);
    await clicar(p, /^Eu$/);
    // A área abre numa entrada: o cartão "Saúde" leva à parte; lá, as abas das partes levam ao Resumo e de volta.
    const alt = async () => Math.round((await caixa(p, '.perfil161'))?.height ?? 0);
    const por = async rx => { const x = p.locator('button, [role="tab"]').filter({ hasText: rx }).locator('visible=true').first(); if (await x.count()) { await x.click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(1500); } };
    await por(/Saúde/); const curto0 = await alt();
    await por(/^Resumo/); const cheio = await alt();
    await por(/^Saúde/); const curto = (await alt()) || curto0;
    await fim(p, erros, 'eu-saude', W, `altura do cabeçalho no Resumo: ${cheio}px; em Saúde: ${curto}px; compacto: ${await p.locator('[data-compacto59]').count()}`); }
  // O celular: aplicativos do aparelho e atalhos para o jogo.
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p); await fecharFolha(p);
    const cel = p.locator('.cabecalho__celular').first(); if (await cel.count()) { await cel.click().catch(() => {}); await p.waitForTimeout(1500); }
    await fim(p, erros, 'celular', W, `aplicativos: ${(await p.locator('.cel__apps .cel__app-nome').allInnerTexts()).join(', ')}; atalhos: ${(await p.locator('.cel__atalho59').allInnerTexts()).join(', ')}`); }
  // O Dinheiro (as contas da família aparecem quando existem).
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p); await fecharFolha(p);
    await clicar(p, /^Dinheiro e lugares$|^Dinheiro$/);
    await fim(p, erros, 'dinheiro', W, `contas da família na tela: ${await p.locator('[data-contas59]').count()}`, true); }
  // Recarregar reabre a vida e o lugar.
  { const { p, erros } = await abrir(W, H, qa('caminhoneira')); await continuar(p); await fecharFolha(p);
    await clicar(p, /^Pessoas$/);
    const antes = await p.evaluate(() => location.hash);
    await p.reload(); await p.waitForTimeout(3500);
    await fim(p, erros, 'recarregar', W, `endereço antes: ${antes}; depois: ${await p.evaluate(() => location.hash)}; no jogo depois de recarregar: ${await p.locator('.jogo').count()}; área ativa: ${await txt(p, W > 800 ? '.aba--ativa' : '.barra__item--ativo')}`); }
}
await b.close();
