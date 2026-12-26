// @vitest-environment jsdom
/** VIDA 70 · as telas da casa dividida, da festa, de quem trabalha aqui e da grande viagem: abrem, dizem o efeito e agem. */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState, type ComponentType } from 'react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { executar, type Acao } from '../../motor/acoes';
import '../../motor/sistemas/extrasCarregar70';
import { avancarAno } from '../../motor/ano';
import { vincular } from '../../motor/pessoas';
import type { Vida } from '../../motor/tipos';
import { adulto, comFilho, pessoaNova } from '../../motor/__tests__/cenarios';
import { anoDaCasa70 } from '../../motor/v70/casa70';
import { Casa70 } from '../v70/Casa70';
import { Festa70 } from '../v70/Festa70';
import { Padrao70 } from '../v70/Padrao70';
import { Viagem70 } from '../v70/Viagem70';
import { precarregar } from '../App';

beforeAll(async () => { await precarregar(); }, 120000);
afterEach(cleanup);
let atual: Vida;
type Tela = ComponentType<{ vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void }>;
function Palco({ v, T }: { v: Vida; T: Tela }) {
  const [vida, set] = useState(v); atual = vida;
  return <T vida={vida} agir={a => { const r = executar(vida, a); set({ ...r.vida, momento: null }); return true; }} />;
}
const abrir = (v: Vida, T: Tela) => { v.momento = null; delete v.fila; return render(<Palco v={v} T={T} />); };
const botoes = () => [...document.querySelectorAll<HTMLElement>('button, summary, [role="tab"]')].filter(b => !(b as HTMLButtonElement).disabled);
const clicar = (re: RegExp) => { const b = botoes().find(x => re.test(x.textContent ?? '')); expect(b, String(re)).toBeTruthy(); act(() => { fireEvent.click(b!); }); };
const limpo = () => { expect(document.body.textContent).not.toMatch(/undefined|NaN|\[object|\{G\}/); for (const b of screen.queryAllByRole('button')) expect((b.textContent || b.getAttribute('aria-label') || '').trim()).not.toBe(''); };
function base(i = 34): Vida {
  const v = adulto(i, { semente: 6, municipioId: 'sao-paulo-sp' });
  v.casa70 = undefined; v.festa70 = undefined; v.padrao70 = undefined; v.viagem70 = undefined; v.processos = []; v.financas.conta = 9_000_000; v.financas.dividas = []; v.financas.negativado = false; v.educacao.matricula = undefined; v.trabalho.pausa = undefined; v.caminhos.negocio = undefined; v.corpo.saude = 80; v.moradia.atraso = undefined;
  for (let k = 0; k < 5; k++) { const p = pessoaNova(v, 30 + k, k % 2 ? 'feminino' : 'masculino'); vincular(v, p, { origem: 'escola', proximidade: 70, estagio: 'amigo_proximo' } as never); }
  return v;
}

describe('as quatro telas', () => {
  it('quem divide: os moradores com nome, o combinado e a história do ano', () => {
    const v = base(26); v.moradia = { ...v.moradia, tipo: 'republica', modeloId: 'republica', aluguel: 700 }; anoDaCasa70(v);
    abrir(v, Casa70); limpo();
    for (const m of v.casa70!.moradores) expect(document.body.textContent).toContain(v.pessoas[m.id].nome);
  });
  it('a festa: do motivo ao dia', () => {
    abrir(base(), Festa70); limpo(); if (!botoes().some(b => /Seguir: lugar/.test(b.textContent ?? ''))) clicar(/Dar uma festa/);
    clicar(/Seguir: lugar/); limpo(); clicar(/Seguir: convidados/);
    for (let k = 0; k < 6 && botoes().every(b => !/Seguir: mesas/.test(b.textContent ?? '')); k++) { const livre = botoes().find(b => b.getAttribute('aria-pressed') === 'false'); if (livre) act(() => { fireEvent.click(livre); }); }
    clicar(/Seguir: mesas/); limpo(); clicar(/Fazer a festa/);
    expect(atual.festa70!.dia).toBeTruthy(); limpo(); expect(document.body.textContent).toMatch(/No meio da festa/);
  });
  it('quem trabalha aqui: procurar, contratar, ver a conta', () => {
    const v = base(45); v.moradia.tipo = 'aluguel'; v.moradia.modeloId = 'casa_grande'; comFilho(v, 3);
    abrir(v, Padrao70); limpo(); clicar(/Governanta/); clicar(/^Contratar /);
    expect(atual.padrao70!.equipe).toHaveLength(1); expect(document.body.textContent).toContain(atual.padrao70!.equipe[0].p.nome); limpo();
    clicar(/Para onde vai/); expect(document.body.textContent).toMatch(/Quem trabalha na casa/); limpo(); clicar(/Pedidos/); limpo();
  });
  it('a grande viagem: o plano, a partida, as paradas e a volta', () => {
    const v = base(); abrir(v, Viagem70); limpo(); expect(document.body.textContent).toMatch(/A rota/); expect(document.body.textContent).not.toMatch(/Partir com/);
    // VIDA 71: em quatro partes; o que se escolheu numa não se perde ao ir e voltar.
    const rotas = botoes().filter(x => x.getAttribute('aria-pressed') === 'false'); act(() => { fireEvent.click(rotas[0]); }); const rota = document.querySelector('[aria-pressed="true"] b')!.textContent!;
    clicar(/Seguir: quem vai/); limpo(); const topa = botoes().find(x => x.getAttribute('aria-pressed') === 'false'), nome = topa?.querySelector('b')?.textContent?.split(',')[0]; if (topa) act(() => { fireEvent.click(topa); });
    clicar(/Seguir: a casa e o trabalho/); limpo(); expect(document.body.textContent).toMatch(/A casa/); expect(document.body.textContent).toMatch(/O trabalho/);
    clicar(/Seguir: o dinheiro/); limpo(); const resumo = () => document.querySelector('.resumo71')!.textContent!; expect(resumo()).toContain(rota); if (nome) expect(resumo()).toContain(nome);
    clicar(/^Contado/); clicar(/^Mudar$/); expect(document.querySelector('[aria-pressed="true"] b')!.textContent).toBe(rota); clicar(/Seguir: quem/); clicar(/Seguir: a casa/); clicar(/Voltar: quem vai/); clicar(/Seguir: a casa/); clicar(/Seguir: o dinheiro/);
    expect([...document.querySelectorAll('[aria-pressed="true"] b')].map(x => x.textContent).join()).toMatch(/Contado/);
    clicar(/Partir com/); expect(atual.viagem70!.atual).toBeTruthy(); expect(document.body.textContent).toMatch(/Parada 1 de 5/); limpo();
    const op = document.querySelector('.opcoes68 button:not([disabled])') as HTMLButtonElement; act(() => { fireEvent.click(op); });
    expect(atual.viagem70!.atual!.etapa).toBe(1); limpo();
    const w = avancarAno(atual).vida; cleanup(); abrir(w, Viagem70); limpo(); expect(document.body.textContent).toMatch(/O ano acabou/);
    clicar(/Voltar para casa/); expect(atual.viagem70!.atual).toBeUndefined(); expect(document.body.textContent).toMatch(/As viagens que você fez/); limpo();
  });
});
