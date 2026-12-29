/** VIDA 66 · auditoria de dinheiro e patrimônio: cada caso aqui reproduzia um erro antes da correção. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar39';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar66';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { converterEntrePaises, definirPaisCorrente } from '../mundo/moeda';
import { valorDoPesado57 } from '../v57/estrada/estrada57';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { preparar } from '../conteudo/motor';
import { processarObrigacoes } from '../sistemas/obrigacoes';
import { anotarPedido66, pedidoRecente66 } from '../v57/familia/pedidos66';
import { emCasa } from '../../ui/leitura';
import { ondeMora } from '../../ui/apresentar';
import { disponibilidade, executar, type Acao } from '../acoes';
import { balanco, processarDinheiro } from '../sistemas/dinheiro';
import { custoDaDecisao, decidirEmpresa } from '../sistemas/empresas';
import { alugar } from '../sistemas/moradia';
import { prender } from '../sistemas/justica';
import { morarEmImovelFuncional } from '../sistemas/militar';
import { em, podeAmpliar, valorDoNegocio } from '../sistemas/negocio';
import { custosDeVeiculo, textoVeiculo, vecFeminino } from '../sistemas/veiculos';
import { redenominar } from '../sistemas/migracao';
import { conteudoPorId } from '../conteudo/motor';
import { VEICULOS } from '../dados/bens';
import type { Conteudo } from '../conteudo/base';
import type { Bem, Divida, Empresa, Negocio, Veiculo, Vida } from '../tipos';

let ADULTO: Vida;
beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); ADULTO = adulto(35, { semente: 11, municipioId: 'sao-paulo-sp' }); }, 300000);

const E57 = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'estrada57', ...op } } as unknown as Acao);
/** A mesma pessoa, sem dívida nem bem, com um milhão na conta. */
const vida = (f: (x: Vida) => void = () => {}): Vida => transacao(ADULTO, x => {
  x.moradia = { ...x.moradia, municipioId: 'sao-paulo-sp' };
  Object.assign(x.financas, { dividas: [], bens: [], investimentos: [], empresas: [], conta: 1_000_000, negativado: false });
  f(x);
}).vida;
const divida = (x: Vida, d: Partial<Divida>): Divida => ({ id: 'd1', tipo: 'emprestimo', saldo: 3000, jurosMes: 0.01, parcela: 1000, descricao: 'Dívida', tInicio: x.t, prazo: 3, ...d });
const veiculo = (x: Vida, modeloId: string, extra: Partial<Veiculo> = {}): Bem => ({ id: 'v1', tipo: 'veiculo', modeloId, nome: VEICULOS.find(m => m.id === modeloId)!.nome, valor: 60000, precoPago: 60000, estado: 90, tCompra: x.t, historia: [], ...extra } as Bem);
const roubar = (v: Vida) => {
  const d = conteudoPorId('adu_carro_roubado') as Extract<Conteudo, { tipo: 'acontecimento' }>;
  let texto = '', cabe = false;
  const depois = transacao(v, x => {
    const c = { v: x, r: criarRng(3), p: {}, idade: 35 } as never;
    cabe = !!d.quando!(c);
    if (cabe) { const n = d.narrar(c)!; texto = n.texto; n.efeito?.(c); }
  }).vida;
  return { cabe, texto, v: depois };
};

describe('dívidas', () => {
  it('no último ano, só saem as parcelas que ainda existem', () => {
    const fecha = (com: boolean) => transacao(vida(x => { if (com) x.financas.dividas = [divida(x, { tipo: 'financiamento_veiculo' })]; }), x => processarDinheiro(x, criarRng(1))).vida;
    const sem = fecha(false), com = fecha(true);
    const custou = sem.financas.conta - com.financas.conta;
    expect(custou).toBeGreaterThanOrEqual(3000);
    expect(custou).toBeLessThan(3450);
    expect(com.financas.dividas).toHaveLength(0);
  });
  it('trocar de casa devendo aluguel não apaga a dívida', () => {
    const v = vida(x => { x.moradia.aluguel = 2000; x.moradia.atraso = 6; });
    const depois = transacao(v, x => alugar(x, 'kitnet')).vida;
    expect(balanco(depois).obrigacoes).toBe(balanco(v).obrigacoes);
    expect(depois.moradia.atraso ?? 0).toBe(0);
  });
  it('o acordo zera também a data do nome sujo', () => {
    const v = vida(x => { x.financas.negativado = true; x.fatos['negativado_desde'] = x.t - 50; delete x.fatos['ultimo_acordo']; });
    expect(executar(v, { tipo: 'renegociar' } as Acao).vida.fatos['negativado_desde']).toBeUndefined();
  });
});

describe('caminhão e ônibus financiados', () => {
  const comprar = E57({ acao: 'comprar', modelo: 'toco', idade: 0, financiar: true });
  it('vender quita o banco primeiro: comprar e vender não faz dinheiro', () => {
    let v = vida();
    v = executar(v, comprar).vida;
    v = executar(v, E57({ acao: 'vender', id: v.estrada57!.veiculos[0].id })).vida;
    expect(v.financas.conta).toBeLessThanOrEqual(1_000_000);
    expect(v.financas.dividas).toHaveLength(0);
  });
  it('virar capital da transportadora também quita', () => {
    let v = vida(x => { x.caminhos.negocio = undefined; });
    v = executar(v, comprar).vida;
    v = executar(v, E57({ acao: 'transportadora', id: v.estrada57!.veiculos[0].id })).vida;
    expect(v.estrada57!.veiculos).toHaveLength(0);
    expect(v.financas.conta).toBeLessThanOrEqual(1_000_000);
    expect(v.financas.dividas).toHaveLength(0);
  });
  it('o veículo vale o mesmo depois de mudar de país', () => {
    const v = executar(vida(), comprar).vida, p = v.estrada57!.veiculos[0];
    const fora = transacao(v, x => { x.moradia.municipioId = 'us:miami'; }).vida;
    expect(valorDoPesado57(fora, p) / valorDoPesado57(v, p)).toBeCloseTo(converterEntrePaises(1, 'BR', 'US'), 1);
  });
  it('com o nome sujo, não há financiamento; à vista, há', () => {
    const v = vida(x => { x.financas.negativado = true; });
    expect(disponibilidade(v, comprar).grau).toBe('requisito');
    expect(disponibilidade(v, E57({ acao: 'comprar', modelo: 'toco', idade: 0, financiar: false })).grau).toBe('permitido');
  });
});

describe('fechar a empresa', () => {
  const empresa = (x: Vida, e: Partial<Empresa>): Empresa => ({ id: 'e1', tipo: 'restaurante', nome: 'Cantina', municipioId: x.moradia.municipioId, tInicio: x.t - 48, papel: 'dono', parte: 1, investido: 1, caixa: 50000, ativos: 300000, unidades: 1, qualidade: 50, reputacao: 50, equipe: 0, preco: 'medio', gestao: { quem: 'propria' }, distribuir: false, avaliacao: 300000, anosNoVermelho: 0, estado: 'operando', historia: [], ...e } as Empresa);
  const fechar = (e: Partial<Empresa>) => {
    const v = vida(x => { x.financas.empresas = [empresa(x, e)]; });
    const custo = custoDaDecisao(v, v.financas.empresas![0], 'encerrar');
    const d = transacao(v, x => decidirEmpresa(x, x.financas.empresas![0], 'encerrar')).vida;
    return { mudou: d.financas.conta - v.financas.conta, custo, v: d };
  };
  it('as rescisões saem da sobra; o caixa no vermelho é pago', () => {
    const vazia = fechar({}).mudou;
    expect(vazia).toBe(155000);
    const comGente = fechar({ equipe: 10 }).mudou;
    expect(comGente).toBeLessThan(vazia);
    const muita = fechar({ equipe: 200 });
    expect(muita.mudou).toBe(-muita.custo);
    expect(muita.custo).toBeGreaterThan(0);
    expect(fechar({ caixa: -205000 }).mudou).toBe(-100000);
    // Crédito tomado pela empresa não vira dinheiro do dono ao fechar.
    expect(fechar({ tipo: 'industria' as never, caixa: 5_050_000, corp: { capacidade: 0, divida: 5_000_000, projetos: [] } }).mudou).toBeLessThanOrEqual(155000);
  });
  it('o aporte aparece no valor da empresa na hora, não só na virada do ano', () => {
    const v = vida(x => { x.financas.empresas = [empresa(x, { historico: [1000, 2000, 1000], avaliacao: 1000 })]; });
    const w = executar(v, { tipo: 'empresa', empresaId: 'e1', decisao: 'aportar' }).vida;
    const aporte = v.financas.conta - w.financas.conta;
    expect(aporte).toBeGreaterThan(0);
    expect(w.financas.empresas![0].avaliacao!).toBeGreaterThanOrEqual(aporte);
  });
  it('a peça cedida ao museu volta para casa', () => {
    const v = vida(x => { x.financas.empresas = [empresa(x, {})]; x.financas.colecao = [{ id: 'c1', pecaId: 'p', nome: 'o quadro', categoria: 'arte', raridade: 'rara', procedencia: 'leilao', certificado: true, estado: 90, valor: 1000, precoPago: 1000, tCompra: x.t, emprestadaA: 'e1' } as never]; });
    expect(transacao(v, x => decidirEmpresa(x, x.financas.empresas![0], 'encerrar')).vida.financas.colecao![0].emprestadaA).toBeUndefined();
  });
});

describe('veículos', () => {
  it('não se rouba da rua o iate, o quadriciclo nem o carro guardado em outra cidade', () => {
    for (const m of ['iate', 'quadriciclo', 'patinete']) expect(roubar(vida(x => { x.financas.bens = [veiculo(x, m)]; })).cabe, m).toBe(false);
    expect(roubar(vida(x => { x.financas.bens = [veiculo(x, 'moto_media', { local: 'recife-pe' })]; })).cabe).toBe(false);
  });
  it('o seguro do carro financiado paga o banco antes; a moto deixa a dívida como empréstimo', () => {
    const carro = 'carro_compacto';
    const dever = (x: Vida, saldo: number) => { x.financas.dividas = [divida(x, { tipo: 'financiamento_veiculo', bemId: 'v1', saldo })]; };
    const { v: a, cabe } = roubar(vida(x => { x.financas.bens = [veiculo(x, carro)]; dever(x, 40000); }));
    expect(cabe).toBe(true);
    expect(a.financas.conta).toBe(1_014_000);
    expect(a.financas.dividas).toHaveLength(0);
    const b = roubar(vida(x => { x.financas.bens = [veiculo(x, 'moto_media')]; dever(x, 40000); }));
    expect(b.texto).toContain('estacionada');
    expect(b.v.financas.dividas).toMatchObject([{ tipo: 'emprestimo', saldo: 40000 }]);
    expect(b.v.financas.dividas[0].bemId).toBeUndefined();
  });
  it('o artigo e a cor concordam em todos os modelos; parado nunca paga taxa maior', () => {
    const v = vida();
    for (const m of VEICULOS) {
      const b = veiculo(v, m.id) as Veiculo;
      expect(vecFeminino(b), m.id).toBe(textoVeiculo(b).startsWith('a '));
      const taxa = (x: Veiculo) => custosDeVeiculo(v, x, 1).filter(l => /imposto|IPVA|seguro/i.test(l.rotulo)).reduce((s, l) => s + l.valor, 0);
      expect(taxa({ ...b, parado: true }), m.id).toBeLessThanOrEqual(taxa(b) + 0.01);
    }
  });
});

describe('negócio, casa e câmbio', () => {
  it('quem vende a casa onde mora vendeu "a casa"', () => {
    const v = vida(x => {
      x.financas.bens = [{ id: 'i1', tipo: 'imovel', modeloId: 'casa_simples', nome: 'casa simples', municipioId: x.moradia.municipioId, valor: 300000, precoPago: 300000, estado: 90, tCompra: x.t, dono: 'eu', historia: [] } as Bem];
      x.moradia = { tipo: 'propria', imovelId: 'i1', municipioId: x.moradia.municipioId, modeloId: 'casa_simples', aluguel: 0, padrao: 3, tInicio: x.t };
    });
    expect(executar(v, { tipo: 'vender_bem', bemId: 'i1' }).vida.biografia.slice(-1)[0].texto).toMatch(/^Vendeu a casa/);
  });
  it('os ramos novos concordam', () => {
    for (const n of ['Padaria Ana', 'Farmácia Lima', 'Viação Lima', 'Transportes Lima', 'Lima Viagens', 'Autoescola Lima']) expect(em(n)).toBe(`na ${n}`);
    for (const n of ['Mercado Lima', 'Posto Lima', 'Bar de Ana', 'Pet Shop Ana']) expect(em(n)).toBe(`no ${n}`);
  });
  const negocio = (x: Vida, e: Partial<Negocio> = {}): Negocio => ({ tipo: 'salao', nome: 'Salão Ana', ocupacaoId: 'dono_salao', tInicio: x.t - 40, capital: 60000, clientela: 60, estado: 'firme', anosNoVermelho: 0, caixa: 5000, equipe: [], historico: [20000], ...e });
  it('sair de casa com o negócio pede dinheiro', () => {
    const v = vida(x => { x.financas.conta = 0; x.caminhos.negocio = negocio(x, { emCasa: true, caixa: 0 }); });
    expect(podeAmpliar(v)).toMatchObject({ grau: 'requisito', dinheiro: true });
  });
  it('mudar de moeda converte o negócio, o aluguel e o conserto', () => {
    const v = vida(x => {
      x.caminhos.negocio = negocio(x);
      x.financas.bens = [{ id: 'i1', tipo: 'imovel', modeloId: 'casa_simples', nome: 'casa simples', municipioId: x.moradia.municipioId, valor: 300000, precoPago: 300000, estado: 90, tCompra: x.t, dono: 'eu', alugadoPor: 1500, historia: [], problema: { id: 'p', texto: 'x', custo: 9000, desde: x.t, gravidade: 1, adiado: 0 } } as Bem];
    });
    const w = transacao(v, x => redenominar(x, 0.2)).vida;
    expect(w.financas.bens[0]).toMatchObject({ alugadoPor: 300, problema: { custo: 1800 } });
    expect(valorDoNegocio(w, w.caminhos.negocio!) / valorDoNegocio(v, v.caminhos.negocio!)).toBeCloseTo(0.2, 1);
  });
});

describe('pendências da VIDA 65', () => {
  type Dec = Extract<Conteudo, { tipo: 'decisao' }>;
  /** Pobre, sem casa da família nem renda. */
  const pobre = (f: (x: Vida) => void = () => {}) => vida(x => {
    x.trabalho.atual = null as never; x.caminhos.negocio = undefined as never;
    x.moradia = { tipo: 'aluguel', municipioId: 'sao-paulo-sp', modeloId: 'kitnet', aluguel: 900, padrao: 1, tInicio: x.t };
    delete x.fatos['conta_sem_pagar66']; // a vida simulada pode ter deixado uma conta para trás
    x.financas.conta = 0; f(x);
  });
  const abrir = (id: string, v: Vida) => preparar(conteudoPorId(id)!, v, criarRng(1));

  it('a conta velha só volta se ficou sem pagar; paga, não volta', () => {
    expect(abrir('eco129_pob_conta_velha', pobre(x => { x.financas.negativado = true; }))).toBeNull();
    const v = pobre(x => { x.financas.negativado = true; x.fatos['conta_sem_pagar66'] = x.t - 12; });
    const c = abrir('eco129_pob_conta_velha', v)!;
    expect(c).not.toBeNull();
    (conteudoPorId('eco129_pob_conta_velha') as Dec).opcoes.find(o => o.id === 'parcelar')!.resolver(c).efeito!(c);
    expect(abrir('eco129_pob_conta_velha', c.v)).toBeNull();
  });
  it('sem renda ou com o nome sujo, não há carnê da geladeira', () => {
    const carne = (v: Vida) => { const o = (conteudoPorId('eco129_pob_geladeira') as Dec).opcoes.find(q => q.id === 'carne')!; return o.disponivel!({ v, r: criarRng(1), p: {}, idade: 35 } as never); };
    expect(carne(pobre())).not.toBe(true);
    const comRenda = vida(x => { x.trabalho.aposentadoria = { t: x.t, beneficio: 2500 } as never; });
    expect(carne(comRenda)).toBe(true);
    expect(carne(transacao(comRenda, x => { x.financas.negativado = true; }).vida)).not.toBe(true);
  });
  it('o motor do carro só quebra em quem tem carro', () => {
    const d = conteudoPorId('eco129_med_imprevisto') as Dec;
    const textos = (bens: (x: Vida) => Bem[]) => Array.from({ length: 30 }, (_, k) => { const v = vida(x => { x.id = `v${k}`; x.financas.bens = bens(x); }); const t = d.texto; return typeof t === 'function' ? t({ v, r: criarRng(1), p: {}, idade: 35 } as never) : t; }).join(' ');
    expect(textos(() => [])).not.toContain('motor do carro');
    expect(textos(x => [veiculo(x, 'carro_compacto')])).toContain('motor do carro');
  });
  it('quem não pode pagar aluguel não é despejado de novo a cada três anos', () => {
    let v = pobre(x => { x.moradia = { tipo: 'cedida', municipioId: 'sao-paulo-sp', aluguel: 0, padrao: 1, tInicio: x.t - 36 }; for (const [id, w] of Object.entries(x.vinculos)) if (w.parentesco) delete x.vinculos[id]; });
    for (let k = 0; k < 12; k++) v = transacao(v, x => { x.t += 12; processarObrigacoes(x); }).vida;
    expect(v.moradia.tipo).toBe('cedida');
    const comRenda = transacao(v, x => { x.trabalho.aposentadoria = { t: x.t, beneficio: 20000 } as never; x.financas.conta = 900_000; x.t += 36; processarObrigacoes(x); }).vida;
    expect(comRenda.moradia.tipo).not.toBe('cedida');
  });
  it('na república não se mora sozinho', () => {
    const v = pobre(x => { x.moradia.tipo = 'republica'; for (const w of Object.values(x.vinculos)) w.convivio = w.convivio.filter(q => q !== 'casa'); });
    expect(`${emCasa(v).texto} ${ondeMora(v)}`).not.toMatch(/sozinh/);
  });
  it('o mesmo filho não pede dinheiro por dois caminhos', () => {
    const v = vida(x => { anotarPedido66(x, 'f1'); });
    expect(pedidoRecente66(v, 'f1')).toBe(true);
    const d = conteudoPorId('adu1241_filho_entrada') as Dec;
    expect(d.quando!({ v, p: { filho: { id: 'f1' } } } as never)).toBe(false);
    expect(d.quando!({ v, p: { filho: { id: 'f2' } } } as never)).toBe(true);
  });
});

it('a prisão e a vila militar não apagam o aluguel atrasado', () => {
  for (const mudar of [(v: Vida) => prender(v, v.t + 24, 'fechado', 'pena'), morarEmImovelFuncional]) {
    const v = adulto(30, { semente: 66 });
    v.moradia = { tipo: 'aluguel', municipioId: v.moradia.municipioId, aluguel: 1000, padrao: 2, tInicio: v.t - 24, atraso: 5 };
    for (const x of Object.values(v.vinculos)) x.convivio = x.convivio.filter(c => c !== 'casa');
    mudar(v);
    expect(v.moradia.tipo).toBe('cedida');
    expect(v.financas.dividas.filter(d => d.descricao === 'Acordo do aluguel atrasado').map(d => d.saldo)).toEqual([5000]);
  }
});
