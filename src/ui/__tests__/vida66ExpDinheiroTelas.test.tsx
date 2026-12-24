// @vitest-environment jsdom
/** VIDA 66 · dinheiro e bens na tela: o acordo, o seguro, o inquilino, a temporada, a frota, a rede e o concorrente, com clique. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import '../../motor/sistemas/extrasCarregar59';
import '../../motor/sistemas/extrasCarregar66';
import { useState } from 'react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { criarRng } from '../../motor/rng';
import { executar, type Acao } from '../../motor/acoes';
import { contratarFuncionario } from '../../motor/sistemas/negocio';
import { filaAgora64 } from '../v64/fila64';
import { Patrimonio } from '../jogo/Patrimonio';
import { Trabalho } from '../jogo/Trabalho';
import type { Bem, Negocio, Vida } from '../../motor/tipos';

beforeAll(async () => { await precarregar(); }, 300000);
afterEach(cleanup);

/** Alguém com uma dívida cara, uma lancha, um carro, um motorhome, um apartamento vazio e uma transportadora com rede e concorrente. */
const cheia66 = (): Vida => transacao(adulto(42, { semente: 11, municipioId: 'sao-paulo-sp' }), x => {
  x.momento = null; x.ocorrencias = []; x.trabalho.atual = undefined; delete x.fatos['ultimo_acordo'];
  if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh');
  x.trabalho.aposentadoria = undefined;
  const vei = (id: string, modeloId: string, nome: string, valor: number): Bem => ({ id, tipo: 'veiculo', modeloId, nome, valor, precoPago: valor, estado: 88, tCompra: x.t - 12, anoFabricacao: Math.floor(x.t / 12) - 2, historia: [] } as Bem);
  Object.assign(x.financas, {
    conta: 300000, investimentos: [], negativado: true,
    dividas: [{ id: 'c1', tipo: 'cartao', saldo: 24000, jurosMes: 0.08, parcela: 0, descricao: 'Cartão', tInicio: x.t - 24, principal: 15000 }],
    bens: [vei('v1', 'carro_sedan', 'sedã', 110000), vei('v2', 'lancha', 'lancha', 380000), vei('v3', 'motorhome', 'motorhome', 420000),
      { id: 'i1', tipo: 'imovel', modeloId: 'apto_2q', nome: 'apartamento de dois quartos', valor: 420000, tCompra: x.t - 60, municipioId: 'sao-paulo-sp', estado: 85, tManutencao: x.t, historia: [] } as Bem]
  });
  x.fatos['negativado_desde'] = x.t - 24;
  x.caminhos.negocio = { tipo: 'transportadora', nome: 'Transportes Lima', ocupacaoId: 'dono_transportadora', tInicio: x.t - 96, capital: 70000, clientela: 72, estado: 'firme', anosNoVermelho: 0, reputacao: 72, caixa: 90000, porte: 2, unidades: 1, equipe: [], melhorias: [], resultadoAno: 15000, historico: [14000, 15000, 16000], dedicacao: 'paralela',
    franquia66: { t: x.t - 36, taxa: 'normal', total: 7400, fecharam: 0, unidades: [{ id: 'u1', cidade: 'Campinas', dono: 'Marta', t: x.t - 36, padrao: 70, saude: 76, ultimo: 4200 }, { id: 'u2', cidade: 'Sorocaba', dono: 'Jonas', t: x.t - 24, padrao: 30, saude: 22, ultimo: 900, mal: x.t }], pedido: { dono: 'Lídia', genero: 'feminino', cidade: 'Santos', t: x.t } },
    rival66: { nome: 'Aroeira Cargas', dono: 'Rute', genero: 'feminino', t: x.t - 40, forca: 55, humor: 40, historia: [{ t: x.t - 40, texto: 'Apareceu no seu caminho.' }, { t: x.t - 20, texto: 'A tabela mudou nos dois lados. Rute não esperava resposta tão rápida.' }], ultima: { lance: 'preco', resposta: 'igualar', t: x.t - 20 }, lance: { id: 'copia', t: x.t } } } as Negocio;
  contratarFuncionario(x, criarRng(4), 'experiente', undefined, 0);
  const ano = Math.floor(x.t / 12);
  x.estrada57 = { ano, meses: 0, rotas: [], livro: [], parcial: { fretes: 0, km: 0, liquido: 0, quebras: 0 }, n: 0, veiculos: [
    { id: 'p1', modelo: 'carreta', anoFab: ano - 4, tCompra: x.t, km: 200000, pneus: 80, motor: 85, kmRevisao: 200000, tRevisao: x.t },
    { id: 'p2', modelo: 'toco', anoFab: ano - 7, tCompra: x.t, km: 400000, pneus: 80, motor: 70, kmRevisao: 400000, tRevisao: x.t }] };
}).vida;

let atual: Vida;
function Tela({ v, o }: { v: Vida; o: 'resumo' | 'imoveis' | 'garagem' | 'trabalho' }) {
  const [vida, set] = useState(v);
  const agir = (a: Acao) => { const r = executar(vida, a); atual = r.vida; set(r.vida); return r.vida !== vida; };
  return o === 'trabalho' ? <Trabalho vida={vida} agir={agir} irPara={() => undefined} /> : <Patrimonio vida={vida} agir={agir} abrir={() => undefined} parte={o} />;
}
const abre = (v: Vida, o: 'resumo' | 'imoveis' | 'garagem' | 'trabalho') => { atual = v; return render(<Tela v={v} o={o} />).container; };
const clica = (raiz: Element | null, rotulo: RegExp) => { const b = [...raiz!.querySelectorAll('button')].find(x => rotulo.test(x.textContent ?? '') && !x.disabled); expect(b, String(rotulo)).toBeTruthy(); fireEvent.click(b!); };

describe('VIDA 66 · dinheiro e bens na tela', () => {
  it('o acordo mostra os três totais e, à vista, some com a dívida', () => {
    const c = abre(cheia66(), 'resumo');
    expect(c.querySelectorAll('[data-modo66]')).toHaveLength(3);
    expect(c.querySelector('[data-acordo66]')!.textContent).toMatch(/Total/);
    clica(c.querySelector('[data-modo66="vista"]'), /Pagar à vista/);
    expect(atual.financas.negativado).toBe(false); expect(c.querySelector('[data-acordo66]')).toBeNull();
  });
  it('a garagem: o seguro na ficha do carro e o aluguel por temporada na do barco', async () => {
    const c = abre(cheia66(), 'garagem');
    await waitFor(() => expect(c.querySelectorAll('.gar18__vaga')).toHaveLength(3), { timeout: 20000 });
    const vaga = (n: RegExp) => fireEvent.click([...c.querySelectorAll('.gar18__vaga')].find(x => n.test(x.getAttribute('aria-label') ?? ''))!);
    vaga(/sed/i);
    clica(c.querySelector('[data-seguro66]'), /Contratar este/);
    expect(atual.financas.bens.find(b => b.id === 'v1')).toMatchObject({ seguro66: 'roubo' });
    vaga(/lancha/i);
    expect(c.querySelector('[data-seguro66]')).toBeNull();
    clica(c.querySelector('[data-temporada66]'), /Anunciar/);
    expect(c.querySelector('[data-temporada66="anunciado"]')!.textContent).toMatch(/virada do ano/);
  });
  it('o imóvel vazio mostra os interessados; escolhido um, mostra quem mora', () => {
    const c = abre(cheia66(), 'imoveis');
    expect(c.querySelectorAll('[data-candidato66]').length).toBeGreaterThanOrEqual(2);
    clica(c.querySelector('[data-candidato66]'), /Alugar para/);
    expect(c.querySelector('[data-inquilino66="contrato"]')!.textContent).toMatch(/Quem mora/);
  });
  it('o painel do negócio: a frota com motorista, a rede e o concorrente respondido', () => {
    const c = abre(cheia66(), 'trabalho');
    clica(c.querySelector('[data-fora66="p1"]'), /Pôr na frota/);
    expect(c.querySelector('[data-veiculo66="p1"]')!.textContent).toMatch(/Ao volante/);
    clica(c.querySelector('[data-unidade66="u2"]'), /Socorrer/);
    expect(c.querySelector('[data-unidade66="u2"]')!.textContent).not.toMatch(/Vai mal, e espera/);
    clica(c.querySelector('[data-pedido66]'), /Aceitar/);
    expect(c.querySelectorAll('[data-unidade66]')).toHaveLength(3);
    clica(c.querySelector('[data-rival66]'), /Lançar uma novidade/);
    expect(c.querySelector('[data-rival66]')!.getAttribute('data-rival66')).toBe('quieto');
  });
  it('o que espera resposta aparece no Agora e leva ao lugar certo', () => {
    const f = filaAgora64(cheia66()).filter(x => /66:/.test(x.id));
    expect(f.length).toBeGreaterThanOrEqual(3);
    for (const x of f) expect(x.destino).toEqual({ tipo: 'ir', aba: 'trabalho' });
  });
});
