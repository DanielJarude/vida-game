/** VIDA 66 · dinheiro e bens (itens 8 a 13): cada caso abre, escolhe, vê a consequência, salva e carrega. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar39';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import '../sistemas/extrasCarregar66';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, pessoaNova } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { criarRng, rngDe } from '../rng';
import { disponibilidade, executar, type Acao } from '../acoes';
import { conteudoPorId } from '../conteudo/motor';
import { balanco, orcamento } from '../sistemas/dinheiro';
import { processarObrigacoes } from '../sistemas/obrigacoes';
import { processarImoveis } from '../sistemas/imoveis';
import { redenominar } from '../sistemas/migracao';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { esperas58 } from '../sistemas/ganchos58';
import { contaDoAno, fecharNegocio, processarNegocio, valorDoNegocio } from '../sistemas/negocio';
import { herancaReal } from '../sistemas/familia';
import { interpretar } from '../save';
import { opcoesDoAcordo66 } from '../v66/dinheiro/acordo66';
import { leituraDoSeguro66 } from '../v66/dinheiro/seguro66';
import { candidatos66, opcoesDeRenovar66 } from '../v66/dinheiro/inquilino66';
import { contaDoVeiculo66, frotaDe66, motoristaDe66 } from '../v66/dinheiro/frota66';
import { anoDaFranquia66 } from '../v66/dinheiro/franquia66';
import { contaDaTemporada66 } from '../v66/dinheiro/temporada66';
import { anoDoRival66, dispRival66, fazerRival66, LANCES66, lanceAberto66 } from '../v66/dinheiro/rival66';
import { valorDoPesado57 } from '../v57/estrada/estrada57';
import { VEICULOS } from '../dados/bens';
import type { Conteudo } from '../conteudo/base';
import type { Bem, Divida, Imovel, Negocio, Veiculo, Vida } from '../tipos';

let ADULTO: Vida;
beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); ADULTO = adulto(38, { semente: 11, municipioId: 'sao-paulo-sp' }); }, 300000);

const D = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'dinheiro66', ...op } } as unknown as Acao);
const vida = (f: (x: Vida) => void = () => {}): Vida => transacao(ADULTO, x => {
  x.momento = null; x.ocorrencias = []; x.trabalho.atual = undefined;
  Object.assign(x.financas, { dividas: [], bens: [], investimentos: [], empresas: [], conta: 1_000_000, negativado: false });
  delete x.fatos['ultimo_acordo']; delete x.fatos['neg61_franquia'];
  f(x);
}).vida;
const faz = (v: Vida, a: Acao): Vida => { const d = disponibilidade(v, a); expect(d.grau, `${JSON.stringify(a)} ${d.motivo ?? ''}`).toBe('permitido'); return executar(v, a).vida; };
const salva = (v: Vida): Vida => { const l = interpretar(JSON.stringify(v)); if (l.tipo !== 'ok') throw new Error(JSON.stringify(l).slice(0, 200)); return l.vida; };
const ano = (v: Vida): Vida => transacao(v, x => { x.t += 12; x.anoAtual.acoes = []; rodarGanchosDoAno39(x, criarRng(1)); }).vida;
const cartao = (x: Vida, saldo: number): Divida => ({ id: 'c1', tipo: 'cartao', saldo, jurosMes: 0.08, parcela: 0, descricao: 'Cartão', tInicio: x.t, principal: saldo });
const veiculo = (x: Vida, modeloId: string, extra: Partial<Veiculo> = {}): Bem => ({ id: 'v1', tipo: 'veiculo', modeloId, nome: VEICULOS.find(m => m.id === modeloId)!.nome, valor: 60000, precoPago: 60000, estado: 90, tCompra: x.t, historia: [], ...extra } as Bem);
const apto = (x: Vida, extra: Partial<Imovel> = {}): Bem => ({ id: 'i1', tipo: 'imovel', modeloId: 'apto_2q', nome: 'apartamento de dois quartos', valor: 400000, tCompra: x.t - 60, municipioId: 'sao-paulo-sp', estado: 85, tManutencao: x.t, historia: [], ...extra } as Bem);
const v1 = (v: Vida) => v.financas.bens.find(b => b.id === 'v1') as Veiculo;
const i1 = (v: Vida) => v.financas.bens.find(b => b.id === 'i1') as Imovel;
const negocio = (x: Vida, tipo: string, extra: Partial<Negocio> = {}): Negocio => (x.caminhos.negocio = { tipo, nome: tipo === 'transportadora' ? 'Transportes Lima' : 'Lanchonete Boa Esquina', ocupacaoId: tipo === 'transportadora' ? 'dono_transportadora' : 'dono_lanchonete', tInicio: x.t - 96, capital: 70000, clientela: 70, estado: 'firme', anosNoVermelho: 0, reputacao: 70, caixa: 60000, porte: 2, unidades: 1, equipe: [], melhorias: [], resultadoAno: 15000, historico: [14000, 15000, 16000], dedicacao: 'paralela', ...extra } as Negocio);
const acontece = (v: Vida, id: string, semente = 3): { v: Vida; texto: string } => {
  const d = conteudoPorId(id) as Extract<Conteudo, { tipo: 'acontecimento' }>;
  let texto = '';
  const r = transacao(v, x => { const n = d.narrar({ v: x, r: criarRng(semente), p: {}, idade: 38, vezes: 0 } as never)!; texto = n.texto; n.efeito?.({} as never); });
  return { v: r.vida, texto };
};

describe('11 · o acordo da dívida', () => {
  const sujo = (anos = 2) => vida(x => { x.financas.dividas = [cartao(x, 20000)]; x.financas.negativado = true; x.fatos['negativado_desde'] = x.t - anos * 12; x.trabalho.aposentadoria = { t: x.t - 1, beneficio: 9000 } as never; });
  it('são três caminhos, com o total de cada um: o à vista é o menor, o longo é o maior', () => {
    const [vista, curto, longo] = opcoesDoAcordo66(sujo());
    expect(vista.total).toBeLessThan(curto.total); expect(curto.total).toBeLessThan(longo.total);
    expect(curto.total).toBe(curto.parcela * 12); expect(longo.total).toBe(longo.parcela * 48);
    expect(opcoesDoAcordo66(sujo(4))[0].desconto).toBeGreaterThan(vista.desconto);
  });
  it('à vista quita e limpa o nome pelo preço dito', () => {
    const v = sujo(), paga = opcoesDoAcordo66(v)[0].paga, w = salva(faz(v, D({ acao: 'acordo', modo: 'vista' })));
    expect(w.financas.conta).toBe(v.financas.conta - paga); expect(w.financas.dividas).toEqual([]); expect(w.financas.negativado).toBe(false);
  });
  it('curto e quebrado: três parcelas sem pagar devolvem o desconto e o nome sujo', () => {
    const v = sujo(), o = opcoesDoAcordo66(v)[1], w = salva(faz(v, D({ acao: 'acordo', modo: 'curto' })));
    const d = w.financas.dividas[0];
    expect(d.tipo).toBe('acordo'); expect(d.parcela).toBe(o.parcela); expect(w.financas.negativado).toBe(false);
    const dois = transacao(w, x => { x.financas.dividas[0].atraso = 2; x.financas.dividas[0].atrasoDesde = x.t; processarObrigacoes(x); }).vida;
    expect(dois.financas.negativado).toBe(false);
    const q = salva(transacao(w, x => { x.financas.dividas[0].atraso = 3; x.financas.dividas[0].atrasoDesde = x.t; processarObrigacoes(x); }).vida);
    expect(q.financas.negativado).toBe(true); expect(q.financas.dividas[0].saldo).toBeGreaterThan(d.saldo); expect(q.financas.dividas[0].saldo).toBeLessThanOrEqual(20000);
    expect(q.biografia.some(e => /acordo da dívida se quebrou/.test(e.texto))).toBe(true);
    expect(disponibilidade(q, D({ acao: 'acordo', modo: 'longo' })).grau).not.toBe('permitido');
    expect(disponibilidade(q, D({ acao: 'acordo', modo: 'vista' })).grau).toBe('permitido');
  });
  it('sem renda, não parcela', () => { const v = transacao(sujo(), x => { x.trabalho.aposentadoria = undefined; }).vida; expect(disponibilidade(v, D({ acao: 'acordo', modo: 'longo' })).grau).toBe('requisito'); });
});

describe('8 · o seguro de cada veículo', () => {
  const linhas = (v: Vida) => orcamento(v).saidas.filter(l => /seguro/i.test(l.rotulo));
  const com = (modelo = 'carro_compacto', extra: Partial<Veiculo> = {}) => vida(x => { x.financas.bens = [veiculo(x, modelo, extra)]; });
  it('sem escolher, nada muda: uma linha só, e o roubo do carro é pago em 90%', () => {
    const v = salva(com());
    expect(v1(v).seguro66).toBeUndefined();
    expect(linhas(v).some(l => / e seguro/.test(l.rotulo))).toBe(true);
    expect(acontece(v, 'adu_carro_roubado').v.financas.conta).toBe(v.financas.conta + 54000);
  });
  it('sem seguro custa menos por mês, e o roubo leva tudo', () => {
    const v = com(), n = salva(faz(v, D({ acao: 'seguro', bemId: 'v1', seguro: 'nenhum' }))), r = faz(v, D({ acao: 'seguro', bemId: 'v1', seguro: 'roubo' })), c = faz(v, D({ acao: 'seguro', bemId: 'v1', seguro: 'completo' }));
    const custo = (x: Vida) => orcamento(x).despesa;
    expect(custo(n)).toBeLessThan(custo(r)); expect(custo(r)).toBeLessThan(custo(c));
    const levou = acontece(n, 'adu_carro_roubado');
    expect(levou.v.financas.conta).toBe(n.financas.conta); expect(levou.texto).toMatch(/como você tinha escolhido/);
    expect(acontece(r, 'adu_carro_roubado').v.financas.conta).toBe(r.financas.conta + 54000);
  });
  it('a batida: o completo paga o conserto acima da franquia, o de roubo não', () => {
    const v = com(), r = acontece(faz(v, D({ acao: 'seguro', bemId: 'v1', seguro: 'roubo' })), 'adu_acidente_transito'), c = acontece(faz(v, D({ acao: 'seguro', bemId: 'v1', seguro: 'completo' })), 'adu_acidente_transito');
    expect(v.financas.conta - r.v.financas.conta).toBeGreaterThan((v.financas.conta - c.v.financas.conta) * 2);
    expect(r.texto).toMatch(/só contra roubo/); expect(c.texto).toMatch(/com o seguro completo/);
  });
  it('a moto com seguro contra roubo é paga; o barco não tem seguro à parte', () => {
    const m = faz(com('moto_media'), D({ acao: 'seguro', bemId: 'v1', seguro: 'roubo' }));
    expect(acontece(m, 'adu_carro_roubado').v.financas.conta).toBe(m.financas.conta + 54000);
    expect(leituraDoSeguro66(com('lancha'), v1(com('lancha')))).toBeUndefined();
  });
});

describe('10 · o inquilino', () => {
  const vago = () => vida(x => { x.financas.bens = [apto(x)]; });
  it('há dois ou três interessados, diferentes, e os mesmos até o ano virar', () => {
    const v = vago(), l = candidatos66(v, i1(v));
    expect(l.length).toBeGreaterThanOrEqual(2); expect(new Set(l.map(c => c.prazo)).size).toBe(l.length);
    expect(candidatos66(v, i1(v))).toEqual(l);
    for (const c of l) expect(c.renda).toBeGreaterThan(c.bruto * 1.9);
  });
  it('o contrato entra na conta, é salvo, vence, renova e o imóvel de volta antes do prazo custa dois aluguéis', () => {
    const v = vago(), c = candidatos66(v, i1(v)).find(x => x.id === 'a')!;
    const w = salva(faz(v, D({ acao: 'inquilino', bemId: 'i1', qual: 'a' })));
    expect(i1(w).alugadoPor).toBe(c.liquido); expect(i1(w).inquilino66!.nome).toBe(c.nome);
    const fora = faz(w, { tipo: 'imovel', bemId: 'i1', oque: 'retomar' });
    expect(fora.financas.conta).toBe(w.financas.conta - c.bruto * 2); expect(i1(fora).inquilino66).toBeUndefined();
    const venceu = salva(transacao(w, x => { i1(x).inquilino66!.ate = x.t + 12; i1(x).inquilino66!.risco = 0; x.t += 12; processarImoveis(x, criarRng(5)); }).vida);
    expect(i1(venceu).inquilino66!.vencido).toBe(venceu.t);
    expect(esperas58(venceu).some(e => /venceu/.test(e.titulo))).toBe(true);
    const o = opcoesDeRenovar66(venceu, i1(venceu));
    expect(o[0].aceita).toBe(1); expect(o.find(x => x.como === 'aumentar')!.aceita).toBeLessThan(1);
    const r = faz(venceu, D({ acao: 'renovar', bemId: 'i1', como: 'manter' }));
    expect(i1(r).inquilino66!.vencido).toBeUndefined(); expect(i1(r).inquilino66!.ate).toBe(r.t + c.prazo);
    const f = salva(faz(venceu, D({ acao: 'renovar', bemId: 'i1', como: 'encerrar' })));
    expect(i1(f).alugadoPor).toBeUndefined(); expect(candidatos66(f, i1(f)).length).toBeGreaterThan(1);
  });
  it('o arriscado atrasa mais do que o seguro (sem imobiliária)', () => {
    const conta = (qual: string) => { let n = 0; for (let k = 0; k < 120; k++) { const v = transacao(vago(), x => { x.id = `inq${k}`; i1(x).administracao = 'propria'; }).vida; if (!candidatos66(v, i1(v)).some(c => c.id === qual)) continue; const w = transacao(faz(v, D({ acao: 'inquilino', bemId: 'i1', qual })), x => { x.t += 12; processarImoveis(x, criarRng(k)); }).vida; if (i1(w).calote) n++; } return n; };
    expect(conta('c')).toBeGreaterThan(conta('a') + 5);
  });
  it('imóvel alugado em save antigo segue sem contrato, pelo mercado', () => {
    const v = salva(vida(x => { x.financas.bens = [apto(x, { alugadoPor: 1500 })]; }));
    const w = transacao(v, x => { x.t += 12; processarImoveis(x, criarRng(2)); }).vida;
    expect(i1(w).inquilino66).toBeUndefined(); expect(i1(w).alugadoPor).toBeGreaterThan(0);
  });
});

describe('9 · a frota', () => {
  const dono = () => vida(x => {
    negocio(x, 'transportadora');
    x.estrada57 = { veiculos: [{ id: 'p1', modelo: 'carreta', anoFab: Math.floor(x.t / 12) - 4, tCompra: x.t, km: 200000, pneus: 80, motor: 85, kmRevisao: 200000, tRevisao: x.t }], ano: Math.floor(x.t / 12), meses: 0, rotas: [], livro: [], parcial: { fretes: 0, km: 0, liquido: 0, quebras: 0 }, n: 0 };
  });
  it('entra na frota, conta uma vez só no patrimônio, pede motorista e muda a conta do negócio', () => {
    const v = dono(), antes = balanco(v).liquido;
    const w = salva(faz(v, D({ acao: 'frota', id: 'p1', como: 'por' })));
    expect(frotaDe66(w)).toHaveLength(1); expect(balanco(w).liquido).toBe(antes); expect(valorDoNegocio(w, w.caminhos.negocio!)).toBe(valorDoNegocio(v, v.caminhos.negocio!));
    expect(contaDoAno(w, w.caminhos.negocio!).faturamento).toBe(contaDoAno(v, v.caminhos.negocio!).faturamento);
    const m = salva(faz(w, D({ acao: 'frota', id: 'p1', como: 'motorista' })));
    const n = m.caminhos.negocio!, p = frotaDe66(m)[0];
    expect(n.equipe).toHaveLength(1); expect(n.equipe![0].funcao).toMatch(/motorista/); expect(motoristaDe66(m, n, p)).toBeTruthy();
    const k = contaDoVeiculo66(m, n, p);
    expect(contaDoAno(m, n).faturamento).toBeGreaterThan(contaDoAno(w, w.caminhos.negocio!).faturamento + k.bruto * 0.95);
    expect(contaDoAno(m, n).folha).toBeGreaterThan(0); expect(k.sobra).toBeGreaterThan(contaDoAno(m, n).folha);
    expect(executar(m, { tipo: 'personalizar', op: { o: 'estrada57', acao: 'vender', id: 'p1' } } as unknown as Acao).vida.estrada57!.veiculos).toHaveLength(1);
  });
  it('roda, gasta, às vezes quebra; quebrado não rende até o conserto, pago pelo caixa', () => {
    let v = faz(faz(dono(), D({ acao: 'frota', id: 'p1', como: 'por' })), D({ acao: 'frota', id: 'p1', como: 'motorista' }));
    const km = frotaDe66(v)[0].km;
    for (let k = 0; k < 40 && !frotaDe66(v)[0].quebrado; k++) v = ano(v);
    const p = frotaDe66(v)[0];
    expect(p.km).toBeGreaterThan(km); expect(p.quebrado).toBeTruthy(); expect(p.frota66!.ultimo!.quebrou).toBe(true);
    const parado = contaDoAno(v, v.caminhos.negocio!).faturamento;
    const c = salva(faz(v, D({ acao: 'frota', id: 'p1', como: 'consertar' })));
    expect(contaDoAno(c, c.caminhos.negocio!).faturamento).toBeGreaterThan(parado);
    expect(c.caminhos.negocio!.caixa! + c.financas.conta).toBeLessThan(v.caminhos.negocio!.caixa! + v.financas.conta);
  });
  it('o negócio fecha e o veículo volta para o dono, sem sumir nem dobrar', () => {
    const v = faz(dono(), D({ acao: 'frota', id: 'p1', como: 'por' }));
    const f = transacao(v, x => fecharNegocio(x, 'teste')).vida, d = ano(f);
    expect(frotaDe66(f)).toHaveLength(0); expect(d.estrada57!.veiculos[0].frota66).toBeUndefined(); expect(valorDoPesado57(d, d.estrada57!.veiculos[0])).toBeGreaterThan(0);
  });
});

describe('12 · o barco e o motorhome por temporada', () => {
  const com = (modelo: string) => vida(x => { if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh'); x.financas.bens = [veiculo(x, modelo, { valor: 400000 })]; });
  it.each(['motorhome', 'lancha'])('%s: a renda cai na virada, o estado gasta, e o ano inteiro alugado não se usa', modelo => {
    const v = com(modelo), k = contaDaTemporada66(v1(v), 'ano', 'site');
    const w = salva(faz(v, D({ acao: 'temporada', bemId: 'v1', plano: 'ano', via: 'site' })));
    expect(disponibilidade(w, { tipo: 'usar_veiculo', bemId: 'v1', oque: 'passear' }).grau).not.toBe('permitido');
    const d = salva(ano(w)), veio = d.financas.conta - w.financas.conta;
    expect(veio).toBeGreaterThan(k.liquido * 0.75); expect(veio).toBeLessThan(k.liquido * 1.2);
    expect(v1(d).estado).toBe(90 - k.desgaste); expect(v1(d).temporada66).toBeUndefined();
    expect(ano(d).financas.conta).toBe(d.financas.conta);
  });
  it('o estrago acontece na chance dita e fica para consertar', () => {
    let n = 0; const base = com('lancha'), k = contaDaTemporada66(v1(base), 'ano', 'direto');
    for (let s = 0; s < 200; s++) { const d = ano(faz(transacao(base, x => { x.id = `tmp${s}`; }).vida, D({ acao: 'temporada', bemId: 'v1', plano: 'ano', via: 'direto' }))); if (v1(d).problema) { n++; expect(v1(d).problema!.custo).toBe(k.dano); } }
    expect(n / 200).toBeGreaterThan(k.chance - 0.12); expect(n / 200).toBeLessThan(k.chance + 0.12);
  });
  it('carro comum não se aluga por temporada', () => { const v = com('carro_compacto'); expect(disponibilidade(v, D({ acao: 'temporada', bemId: 'v1', plano: 'ano', via: 'site' })).grau).toBe('impossivel'); });
});

describe('13 · a rede de franquias e o concorrente com nome', () => {
  const loja = (f: (x: Vida, n: Negocio) => void = () => {}) => vida(x => { const n = negocio(x, 'lanchonete'); f(x, n); });
  it('quem aceitou a franquia na 61 ganha a unidade com dono e cidade, e os royalties não caem em dobro', () => {
    const v = loja(x => { x.fatos['neg61_franquia'] = 1; x.fatos['neg61_franquia_t'] = x.t - 12; }), w = salva(ano(v)), n = w.caminhos.negocio!;
    expect(n.franquia66!.unidades).toHaveLength(1); expect(n.franquia66!.unidades[0].cidade).toBeTruthy();
    expect(n.caixa).toBe(60000 + n.franquia66!.total); expect(n.franquia66!.total).toBeGreaterThan(0);
    const d = conteudoPorId('neg61_royalties')!;
    expect((d as { quando: (c: unknown) => boolean }).quando({ v: transacao(w, x => { x.t = Math.floor(x.t / 12) * 12 + 7; }).vida })).toBe(false);
  });
  it('monta, aceita, visita, muda a taxa, resolve a unidade que vai mal; sem resposta, ela fecha', () => {
    let v = faz(loja(), D({ acao: 'franquia', como: 'montar' }));
    expect(v.caminhos.negocio!.caixa).toBeLessThan(60000);
    v = salva(faz(v, D({ acao: 'franquia', como: 'aceitar' })));
    const u = v.caminhos.negocio!.franquia66!.unidades[0];
    const vis = faz(v, D({ acao: 'unidade', id: u.id, como: 'visitar' }));
    expect(vis.caminhos.negocio!.franquia66!.unidades[0].padrao).toBeGreaterThan(u.padrao);
    expect(disponibilidade(vis, D({ acao: 'unidade', id: u.id, como: 'visitar' })).grau).not.toBe('permitido');
    expect(faz(v, D({ acao: 'taxa', taxa: 'cheia' })).caminhos.negocio!.franquia66!.taxa).toBe('cheia');
    const mal = transacao(v, x => { const q = x.caminhos.negocio!.franquia66!.unidades[0]; q.t = x.t - 24; q.saude = 5; q.padrao = 30; q.mal = x.t; }).vida;
    expect(esperas58(mal).some(e => /vai mal/.test(e.titulo))).toBe(true);
    expect(faz(mal, D({ acao: 'unidade', id: u.id, como: 'socorrer' })).caminhos.negocio!.franquia66!.unidades[0].mal).toBeUndefined();
    const fechou = salva(ano(mal)).caminhos.negocio!;
    expect(fechou.franquia66!.unidades.some(q => q.id === u.id)).toBe(false); expect(fechou.franquia66!.fecharam).toBe(1); expect(fechou.reputacao).toBeGreaterThanOrEqual(50); expect(fechou.estado).toBe('firme');
  });
  it('o concorrente ganha nome, faz lances e o seguinte lembra da sua resposta', () => {
    let v = loja((x, n) => { n.concorrente = x.t; });
    const lances: string[] = [];
    for (let k = 0; k < 40 && lances.length < 5; k++) {
      v = ano(v);
      const a = lanceAberto66(v);
      if (!a) continue;
      lances.push(a.l.id);
      expect(a.l.texto(v, v.caminhos.negocio!, a.x)).not.toMatch(/undefined|NaN/);
      v = salva(faz(v, D({ acao: 'rival', resposta: a.l.respostas[0].id })));
      const r = v.caminhos.negocio!.rival66!;
      if (r.fim === undefined) expect(r.ultima!.lance).toBe(a.l.id); else break;
    }
    expect(lances.length).toBeGreaterThanOrEqual(3); expect(new Set(lances).size).toBeGreaterThanOrEqual(2);
  });
  it('toda resposta de todo lance funciona, com o preço dito', () => {
    for (const l of LANCES66) for (const o of l.respostas) {
      const v = loja((x, n) => { const p = pessoaNova(x, 30); n.equipe = [{ pessoaId: p.id, tInicio: x.t, funcao: 'atendente', salario: 2000 }]; n.rival66 = { nome: 'Ponto Novo', dono: 'Rita', genero: 'feminino', t: x.t - 24, forca: 50, humor: 50, historia: [], lance: { id: l.id, t: x.t, alvo: p.id } }; });
      const w = salva(faz(v, D({ acao: 'rival', resposta: o.id })));
      expect(w.caminhos.negocio!.rival66!.lance, `${l.id}/${o.id}`).toBeUndefined();
      expect(w.caminhos.negocio!.rival66!.historia.slice(-1)[0].texto).not.toMatch(/undefined|NaN/);
      if (!o.custo) expect(w.caminhos.negocio!.caixa).toBeGreaterThanOrEqual(60000);
    }
  });
});

describe('os dois suspeitos', () => {
  it('a herança com cônjuge não deixa ninguém com dinheiro negativo nem cria dinheiro', () => {
    let genitor = '', viuva = '';
    const v = vida(x => {
      const pai = pessoaNova(x, 70, 'masculino'), mae = pessoaNova(x, 68, 'feminino');
      genitor = pai.id; viuva = mae.id;
      pai.parceiroId = mae.id; mae.parceiroId = pai.id;
      pai.posses = { dinheiro: 30000, bens: [apto(x, { id: 'casa', valor: 500000 })], historia: [] };
      mae.posses = { dinheiro: 0, bens: [], historia: [] };
    });
    const w = transacao(v, x => { x.pessoas[genitor].vivo = false; herancaReal(x, x.pessoas[genitor], x.pessoas[viuva]); }).vida;
    const m = w.pessoas[viuva].posses!;
    expect(m.dinheiro).toBeGreaterThanOrEqual(0);
    expect(m.dinheiro + m.bens.reduce((s, b) => s + b.valor, 0) + (w.financas.conta - v.financas.conta)).toBeLessThanOrEqual(530001);
  });
  it('o dinheiro à espera de voltar muda de moeda com a pessoa', () => {
    const v = vida(x => { x.financas.pendentes129 = [{ tipo: 'fundo', valor: 100000, t: x.t }]; });
    expect(transacao(v, x => redenominar(x, 0.2)).vida.financas.pendentes129![0].valor).toBe(20000);
  });
});

describe('a falência não aumenta', () => {
  // Uma lanchonete e uma loja virtual, com fama e movimento de todo tipo, por doze anos: o mesmo acaso com e sem o concorrente e a rede.
  const mede = (modo: 'antes' | 'calado' | 'responde') => {
    let fechou = 0, apuros = 0, anos = 0;
    for (let k = 0; k < 400; k++) transacao(ADULTO, x => {
      x.id = `neg${k}`; x.momento = null; x.trabalho.atual = undefined;
      Object.assign(x.financas, { dividas: [], investimentos: [], conta: 30000, negativado: false });
      negocio(x, k % 2 ? 'loja_online' : 'lanchonete', { tInicio: x.t - 36, porte: 1, emCasa: k % 4 === 0, clientela: 40 + (k % 9) * 6, reputacao: 45 + (k % 7) * 6, caixa: 8000, estado: 'comecando', capital: 20000, concorrente: x.t });
      const n = x.caminhos.negocio!;
      for (let a = 0; a < 12 && n.estado !== 'fechado'; a++) {
        x.t += 12; x.anoAtual.acoes = []; anos++;
        if (processarNegocio(x, criarRng(Math.floor(rngDe(x.id, 'falencia', a).next() * 1e9)))) apuros++;
        if (modo === 'antes') continue;
        anoDaFranquia66(x); anoDoRival66(x);
        const l = lanceAberto66(x);
        if (modo === 'responde' && l && dispRival66(x, l.l.respostas[0].id).grau === 'permitido') fazerRival66(x, l.l.respostas[0].id);
      }
      if ((n.estado as string) === 'fechado') fechou++;
    });
    return { fechou, apuros, anos };
  };
  it('quatrocentos negócios, doze anos: sem responder ou respondendo, não fecham nem apertam mais que antes', () => {
    const antes = mede('antes'), calado = mede('calado'), responde = mede('responde');
    console.log('falência', JSON.stringify({ antes, calado, responde }));
    for (const m of [calado, responde]) { expect(m.fechou).toBeLessThanOrEqual(antes.fechou); expect(m.apuros).toBeLessThanOrEqual(Math.ceil(antes.apuros * 1.01)); }
  });
});
