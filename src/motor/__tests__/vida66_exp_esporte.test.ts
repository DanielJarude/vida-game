/** VIDA 66 · fase 2, esporte e trabalho: o fluxo inteiro de cada item (abrir, escolher, consequência, salvar e carregar). */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar66';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto as adultoDe } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { criarRng, rngDe } from '../rng';
import { disponibilidade, executar, type Acao } from '../acoes';
import { avancarAno } from '../ano';
import { podeTentar } from '../plausibilidade';
import { exportarVida, importarVida } from '../save';
import { emprestar, entrarNaBase, ficarSemClube, nomeDeClube, posicaoSugerida, profissionalizar } from '../sistemas/esporte';
import { garantirFrente } from '../sistemas/frentes';
import { proximoDegrau } from '../sistemas/trabalho';
import { ocupacao, OCUPACOES } from '../dados/ocupacoes';
import { temChefia } from '../sistemas/situacaoProfissional';
import { CAMINHOS } from '../conteudo/caminhos';
import { PROFISSAO } from '../conteudo/profissao';
import type { Ctx, Decisao } from '../conteudo/base';
import { esp42De } from '../v42/esporte/temporada42';
import { brigar41, s51De, t41De } from '../v41/torcida/torcida41';
import { contexto51, SITUACOES51 } from '../v41/torcida/torcida51';
import { clausulaDoAno66, descida66, leituraSemClube66, testesDoAno66 } from '../v66/esporte/semClube66';
import { anoDoEmprestimo66, chanceDeVoltar66, jogosDaMeta66, leituraEmprestimo66 } from '../v66/esporte/emprestimo66';
import { anoDoCapitao66, brigaDoAno66, capitaoDe66 } from '../v66/esporte/capitao66';
import { chances66 } from '../v66/esporte/contraproposta66';
import { FUTEBOL66, pesoDaSituacao66, situacaoDaSeletiva66 } from '../v66/esporte/seletiva66';
import { anoDoPlano66, passos66 } from '../v66/trabalho/plano66';
import type { Dominio, PropostaDeClube, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const pode = (v: Vida, op: Record<string, unknown>) => podeTentar(disponibilidade(v, P(op)));
const faz = (v: Vida, op: Record<string, unknown>): Vida => { expect(disponibilidade(v, P(op)), JSON.stringify(op)).toMatchObject({}); expect(pode(v, op), JSON.stringify(op)).toBe(true); return executar(v, P(op)).vida; };
const recarregar = (v: Vida): Vida => { const l = importarVida(exportarVida(v)); if (l.tipo !== 'ok') throw new Error(`save: ${l.tipo}`); return l.vida; };
// Uma vida simulada por idade e gênero; a semente troca só o `id`, que é o que move os sorteios derivados (`rngDe`).
const prontas = new Map<string, Vida>();
function adulto(i: number, o: { semente: number; genero?: 'masculino' | 'feminino'; municipioId: string }): Vida {
  const k = `${i}:${o.genero ?? ''}`;
  if (!prontas.has(k)) prontas.set(k, adultoDe(i, { ...o, semente: 6700 }));
  const v = structuredClone(prontas.get(k)!); v.id = `exp66_${o.semente}`; return v;
}
const ctx = (v: Vida, s = 1): Ctx => ({ v, r: criarRng(s), p: {} } as unknown as Ctx);

function atleta(d: Dominio, o: { idade?: number; semente?: number; genero?: 'masculino' | 'feminino'; nivel?: number; tecnica?: number } = {}): Vida {
  const semente = o.semente ?? 6700;
  return transacao(adulto(o.idade ?? 24, { semente, genero: o.genero ?? 'masculino', municipioId: 'sao-paulo-sp' }), x => {
    garantirFrente(x, d);
    Object.assign(x.caminhos.frentes[d]!, { habilidade: o.tecnica ?? 78, interesse: 90, meses: 140, auge: 90 });
    x.corpo.forma = 85; x.financas.conta = 200000;
    x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined;
    entrarNaBase(x, d, x.moradia.municipioId, nomeDeClube(x.moradia.municipioId, `s${semente}`, d));
    profissionalizar(x, criarRng(semente), o.nivel ?? 3);
  }).vida;
}
const solto = (o: Parameters<typeof atleta>[1] = {}) => transacao(atleta('futebol', o), x => ficarSemClube(x, x.caminhos.esporte!)).vida;

describe('item 1 · atleta sem clube', () => {
  it('treinar por conta sobe a forma, uma vez por ano, e estica o prazo; sem treinar, a forma cai', () => {
    let v = solto();
    const antes = leituraSemClube66(v)!;
    v = faz(v, { o: 'semclube66', acao: 'treinar', modo: 'preparador' });
    const l = leituraSemClube66(v)!;
    expect(l.forma).toBe(Math.min(100, antes.forma + 24));
    expect(l.prazo).toBeGreaterThanOrEqual(antes.prazo);
    expect(pode(v, { o: 'semclube66', acao: 'treinar', modo: 'manter' })).toBe(false);
    expect(leituraSemClube66(recarregar(v))).toEqual(l);
  });
  it('o teste vira proposta de verdade, e a assinatura traz o contrato (também aos 34 anos)', () => {
    let assinou = 0;
    for (let s = 0; s < 14 && assinou < 2; s++) {
      let v = solto({ semente: 6710 + s, idade: s % 2 ? 34 : 24, tecnica: 88 });
      v = faz(v, { o: 'semclube66', acao: 'treinar', modo: 'preparador' });
      const t = testesDoAno66(v).filter(y => !y.feito).pop();
      if (!t) continue;
      v = faz(v, { o: 'semclube66', acao: 'teste', clube: t.clube, nivel: t.nivel });
      const l = leituraSemClube66(v)!;
      if (!l.proposta) { expect(l.ultimo?.texto.length).toBeGreaterThan(20); continue; }
      v = recarregar(v);
      const porta = leituraSemClube66(v)!.porta!;
      v = executar(v, { tipo: 'oportunidade', id: porta.id, aceitar: true }).vida;
      expect(v.momento, `idade ${s % 2 ? 34 : 24}`).toBeTruthy();
      v = executar(v, { tipo: 'decidir', opcaoId: 'assinar' } as Acao).vida;
      expect(v.trabalho.atual, 'contrato assinado').toBeDefined();
      expect(v.caminhos.esporte!.clube).toBe(t.clube);
      assinou++;
    }
    expect(assinou).toBe(2);
  });
  it('recusar uma proposta não encerra a carreira de quem espera', () => {
    let v = solto({ tecnica: 90 });
    v = faz(v, { o: 'semclube66', acao: 'treinar', modo: 'preparador' });
    expect(descida66(v)!.ok).toBe(true);
    v = faz(v, { o: 'semclube66', acao: 'descer' });
    const c = CAMINHOS.find(y => y.id === 'esp_contrato') as Decisao;
    const w = structuredClone(v);
    expect((c.texto as (x: Ctx) => string)(ctx(w))).not.toMatch(/Quase ninguém que começou/);
    const op = c.opcoes.find(o => o.id === 'esperar')!;
    expect(op.disponivel!(ctx(w))).toBe(true);
    (op.resolver(ctx(w)) as { efeito?: () => void }).efeito!();
    expect(w.caminhos.esporte!.fase).toBe('profissional');
    expect(w.caminhos.esporte!.proposta).toBeUndefined();
  });
  it('descer com cláusula: contrato menor, e a boa temporada abre a saída sem taxa', () => {
    let v = solto({ tecnica: 90, nivel: 3 });
    v = faz(v, { o: 'semclube66', acao: 'treinar', modo: 'preparador' });
    v = faz(v, { o: 'semclube66', acao: 'descer' });
    const p = leituraSemClube66(v)!.proposta!;
    expect(p.saida66).toBe(true);
    v = transacao(v, (x, r) => profissionalizar(x, r, p.nivel)).vida;
    expect(v.caminhos.esporte!.saida66?.clube).toBe(p.clube);
    expect(recarregar(v).caminhos.esporte!.saida66).toEqual(v.caminhos.esporte!.saida66);
    const depois = (nota: number) => transacao(v, x => {
      const e = x.caminhos.esporte!; e.reputacao = 95; x.caminhos.frentes.futebol!.habilidade = 96; e.proposta = undefined;
      (e.temporadas ??= []).push({ ano: 2024, clube: e.clube, nivel: e.nivel, partidas: 30, titular: 30, nota, colocacao: 3, mesesFora: 0 } as never); clausulaDoAno66(x);
    }).vida.caminhos.esporte!;
    expect(depois(5.9).proposta).toBeUndefined();
    const acima = depois(8).proposta!;
    expect(acima.nivel).toBe(v.caminhos.esporte!.nivel + 1);
    expect(acima.taxa).toBeUndefined();
    expect(acima.luvas).toBe(Math.round(acima.salarioTitular * 2 / 100) * 100);
  });
  it('três anos sem fazer nada: a carreira acaba no prazo, sem quebrar', () => {
    let v = solto({ tecnica: 60 });
    for (let k = 0; k < 3; k++) v = avancarAno(v).vida;
    expect(v.trabalho.atual || v.caminhos.esporte!.fase === 'encerrada' || leituraSemClube66(v)).toBeTruthy();
  });
});

describe('item 5 · promoção com plano', () => {
  function empregado(semente = 6750): Vida {
    for (const oc of OCUPACOES.filter(o => o.nivel === 2 && o.contrato === 'clt')) {
      const v = transacao(adulto(32, { semente, municipioId: 'sao-paulo-sp' }), x => {
        x.educacao.escolaridade = 'superior'; x.trabalho.experiencia[oc.trilha] = 120;
        x.trabalho.atual = { ocupacaoId: oc.id, municipioId: x.moradia.municipioId, contrato: 'clt', jornada: 'integral', escala: '5x2', turno: 'dia', salario: 3000, desempenho: 68, satisfacao: 60, tInicio: x.t - 120, tPosto: x.t - 48, clima: 62, empregador: 'Loja Central' } as never;
      }).vida;
      if (temChefia(v.trabalho.atual) && proximoDegrau(v, v.trabalho.atual!, ocupacao(oc.id))) return v;
    }
    throw new Error('nenhum emprego com degrau aberto');
  }
  const combinar = (v: Vida) => { const w = structuredClone(v); const op = (PROFISSAO.find(c => c.id === 'trab_promocao') as Decisao).opcoes.find(o => o.id === 'plano')!; expect(op.disponivel!(ctx(w))).toBe(true); (op.resolver(ctx(w)) as { efeito?: () => void }).efeito!(); return w; };
  it('a conversa abre o plano; a meta se escolhe, aparece com o que falta, e volta do save', () => {
    let v = combinar(empregado());
    expect(v.plano66!.estado).toBe('escolher');
    v = faz(v, { o: 'plano66', acao: 'meta', meta: 'entrega' });
    expect(pode(v, { o: 'plano66', acao: 'meta', meta: 'equipe' })).toBe(false);
    expect(passos66(v, v.plano66!, 'entrega')[0].ok).toBe(false);
    v.fatos[`oficio:projeto:${Math.floor(v.t / 12)}`] = v.t;
    expect(passos66(v, v.plano66!, 'entrega')[0].ok).toBe(true);
    expect(recarregar(v).plano66).toEqual(v.plano66);
  });
  it('cumprida: cargo novo ou aumento; metade: mais um ano, uma vez; nada: o clima cai e a chefia lembra', () => {
    const fins = new Set<string>();
    for (let s = 0; s < 12; s++) {
      const v = faz(combinar(empregado(6760 + s * 3)), { o: 'plano66', acao: 'meta', meta: 'entrega' });
      v.fatos[`oficio:projeto:${Math.floor(v.t / 12)}`] = v.t;
      const sal = v.trabalho.atual!.salario, de = v.trabalho.atual!.ocupacaoId;
      const w = transacao(v, x => { x.trabalho.atual!.desempenho = 85; x.t = x.plano66!.prazo; anoDoPlano66(x); }).vida;
      fins.add(w.plano66!.estado);
      if (w.plano66!.estado === 'promovido') expect(w.trabalho.atual!.ocupacaoId).not.toBe(de); else expect(w.trabalho.atual!.salario).toBeGreaterThanOrEqual(sal);
      expect(w.plano66!.fim!.texto).not.toMatch(/undefined|,,|, conferiu/);
    }
    expect([...fins].sort()).toEqual(['cumprido', 'promovido']);
    const v = faz(combinar(empregado()), { o: 'plano66', acao: 'meta', meta: 'equipe' });
    const meio = transacao(v, x => { x.fatos[`oficio:colega:${Math.floor(x.t / 12)}`] = x.t; x.trabalho.atual!.clima = 50; x.t = x.plano66!.prazo; anoDoPlano66(x); }).vida;
    expect(meio.plano66).toMatchObject({ estado: 'andando', esticou: true });
    const fim = transacao(meio, x => { x.t = x.plano66!.prazo; anoDoPlano66(x); }).vida;
    expect(fim.plano66!.estado).toBe('nao_cumprido');
    expect(fim.trabalho.atual!.clima!).toBeLessThan(50);
  });
  it('na virada de verdade, o plano sempre se resolve ou estica; mudar de emprego o encerra', () => {
    let v = faz(combinar(empregado()), { o: 'plano66', acao: 'meta', meta: 'formacao' });
    v = avancarAno(v).vida;
    if (v.plano66) expect(v.plano66.estado !== 'andando' || v.plano66.esticou).toBeTruthy();
    const w = transacao(faz(combinar(empregado()), { o: 'plano66', acao: 'meta', meta: 'formacao' }), x => { x.trabalho.atual!.tInicio = x.t; anoDoPlano66(x); }).vida;
    expect(w.plano66).toBeUndefined();
  });
});

describe('item 2 · o empréstimo por dentro', () => {
  const emprestado = (semente = 6800) => transacao(atleta('futebol', { semente, nivel: 4 }), x => {
    esp42De(x);
    const clube = esp42De(x)!.jogos.find(j => !j.copa)!.adversario;
    emprestar(x, x.caminhos.esporte!, { id: 'e', clube, municipioId: 'santos-sp', nivel: 4, meses: 12, salario: 20000, salarioTitular: 20000, espaco: 'titular', t: x.t, validaAte: x.t + 11, origem: 'emprestimo' } as PropostaDeClube);
  }).vida;
  const jogados = (v: Vida, nota = 7) => transacao(v, x => { esp42De(x)!.jogos.slice(0, 2).forEach(j => { j.feito = { ...(j.feito ?? {}), nota } as never; }); }).vida;
  it('a meta se combina no começo; a ligação e o pedido vêm depois do segundo jogo', () => {
    let v = emprestado();
    expect(pode(v, { o: 'emprestimo66', acao: 'ligacao', resposta: 'sincero' })).toBe(false);
    v = faz(v, { o: 'emprestimo66', acao: 'meta', meta: 'justa' });
    const meta = v.esp66!.emprestimo!.meta!;
    expect(meta).toMatchObject(jogosDaMeta66(v.caminhos.esporte!, 'justa'));
    v = jogados(v);
    v = faz(v, { o: 'emprestimo66', acao: 'ligacao', resposta: 'prometer' });
    expect(v.esp66!.emprestimo!.meta!.jogos).toBeGreaterThan(meta.jogos);
    v = recarregar(v);
    v = faz(v, { o: 'emprestimo66', acao: 'pedir', pedido: 'ficar' });
    expect(pode(v, { o: 'emprestimo66', acao: 'pedir', pedido: 'voltar' })).toBe(false);
  });
  it('pedir para voltar: ou volta na hora, com o calendário do clube dono, ou o técnico daqui se afasta', () => {
    const res = new Set<boolean>();
    for (let s = 0; s < 14; s++) {
      const v = jogados(emprestado(6800 + s)), dono = v.caminhos.esporte!.emprestimo!.clube;
      expect(chanceDeVoltar66(v, v.caminhos.esporte!)).toBeGreaterThan(0);
      const w = faz(v, { o: 'emprestimo66', acao: 'pedir', pedido: 'voltar' });
      const ok = !!w.esp66!.emprestimo!.pedido!.aceito;
      res.add(ok);
      if (ok) { expect(w.caminhos.esporte!.clube).toBe(dono); expect(w.caminhos.esporte!.emprestimo).toBeUndefined(); expect(esp42De(w)!.jogos.filter(j => !j.feito).every(j => j.adversario !== dono)).toBe(true); }
      else expect(w.caminhos.esporte!.emprestimo).toBeDefined();
    }
    expect(res.size).toBe(2);
  });
  it('no fim, a conta da meta mexe na reputação e fica no cartão', () => {
    const v = faz(emprestado(), { o: 'emprestimo66', acao: 'meta', meta: 'alta' });
    const fechar = (titular: number) => transacao(v, x => {
      const e = x.caminhos.esporte!, m = x.esp66!.emprestimo!;
      e.reputacao = 50; (e.temporadas ??= []).push({ ano: 2024, clube: m.clube, emprestado: m.dono, nivel: e.nivel, partidas: 38, titular, nota: 7, colocacao: 5, mesesFora: 0 } as never);
      x.t = e.emprestimo!.ate; anoDoEmprestimo66(x);
    }).vida;
    const bom = fechar(38), ruim = fechar(3);
    expect(bom.caminhos.esporte!.reputacao).toBe(56);
    expect(ruim.caminhos.esporte!.reputacao).toBe(45);
    expect(leituraEmprestimo66(bom)!.fim!.cumpriu).toBe(true);
    const ano = avancarAno(v).vida;
    expect(ano.esp66?.emprestimo?.fim ?? ano.caminhos.esporte!.emprestimo).toBeDefined();
  });
});

describe('item 3 · a capitania com função', () => {
  const capitao = (nivel = 2, semente = 6850) => transacao(atleta('futebol', { nivel, semente, genero: 'feminino' }), x => { const e = x.caminhos.esporte!; e.capitao = { clube: e.clube, desde: x.t }; esp42De(x); }).vida;
  it('mediar mexe na moral e nas relações, uma vez por ano; dar razão a um lado volta no ano seguinte', () => {
    const v = capitao(), b = brigaDoAno66(v, capitaoDe66(v)!.x)!;
    expect(b.a.id).not.toBe(b.b.id);
    let w = faz(v, { o: 'capitao66', acao: 'mediar', lado: 'a' });
    const de = (y: Vida, id: string) => esp42De(y)!.grupo.find(p => p.id === id)!.relacao;
    expect(de(w, b.a.id)).toBeGreaterThan(de(v, b.a.id));
    expect(de(w, b.b.id)).toBeLessThan(de(v, b.b.id));
    expect(pode(w, { o: 'capitao66', acao: 'mediar', lado: 'ouvir' })).toBe(false);
    expect(recarregar(w).esp66).toEqual(w.esp66);
    w = transacao(w, x => { x.t += 12; anoDoCapitao66(x); }).vida;
    expect(w.esp66!.faixa!.contra).toBeUndefined();
    expect(w.esp66!.faixa!.historia.length).toBeGreaterThan(1);
  });
  it('uma pauta por ano com a diretoria; o prêmio combinado paga quando a campanha vem', () => {
    let sim: Vida | undefined;
    for (let s = 0; s < 25 && !sim; s++) { const w = faz(capitao(2, 6860 + s), { o: 'capitao66', acao: 'diretoria', pauta: 'premio' }); expect(pode(w, { o: 'capitao66', acao: 'diretoria', pauta: 'estrutura' })).toBe(false); if (w.esp66!.faixa!.premio) sim = w; }
    expect(sim).toBeDefined();
    const p = sim!.esp66!.faixa!.premio!, antes = sim!.financas.conta;
    const w = transacao(sim!, x => { (x.caminhos.esporte!.temporadas ??= []).push({ ano: p.ano, clube: x.caminhos.esporte!.clube, nivel: 2, partidas: 30, titular: 30, nota: 7, colocacao: 2, mesesFora: 0 } as never); x.t += 12; delete x.esp66!.faixa!.atraso; anoDoCapitao66(x); }).vida;
    const atraso = w.esp66!.faixa!.atraso?.valor ?? 0;
    expect(w.financas.conta).toBe(antes + p.valor - atraso);
  });
  it('o salário atrasado sai da conta, e a cobrança devolve o que foi dito; quem não é capitã não vê', () => {
    let v: Vida | undefined;
    for (let s = 0; s < 40 && !v; s++) { const w = transacao(capitao(1, 6900 + s), x => { x.t += 12; anoDoCapitao66(x); }).vida; if (w.esp66!.faixa!.atraso) v = w; }
    expect(v).toBeDefined();
    const d = v!.esp66!.faixa!.atraso!;
    expect(d.valor).toBeGreaterThan(0);
    for (const [como, partes] of [['negociar', [0.8, 0.4]], ['imprensa', [1, 0.4]], ['greve', [1, 0.25]]] as const) {
      const w = faz(v!, { o: 'capitao66', acao: 'salario', como });
      expect(partes.map(x => Math.round(d.valor * x))).toContain(w.financas.conta - v!.financas.conta);
      expect(w.esp66!.faixa!.atraso).toBeUndefined();
    }
    const parado = transacao(v!, x => { x.t += 12; anoDoCapitao66(x); }).vida;
    expect(parado.financas.conta - v!.financas.conta).toBe(Math.round(d.valor / 2));
    expect(pode(atleta('futebol', { nivel: 2 }), { o: 'capitao66', acao: 'mediar', lado: 'ouvir' })).toBe(false);
  });
});

describe('item 4 · a contraproposta nos e-sports', () => {
  const comProposta = (semente: number): Vida => {
    const v = executar(adulto(18, { semente, municipioId: 'sao-paulo-sp' }), { tipo: 'esports25', oque: { op: 'comecar', jogo: 'lol' } } as unknown as Acao).vida;
    if (!v.esports25) throw new Error('não começou');
    v.esports25.proposta = { equipe: 'Carcará Esports', nivel: 3, forca: 60, salario: 4000, meses: 24, validaAte: v.t + 11, origem: 'mercado', titular: false, municipioId: 'sao-paulo-sp' };
    return v;
  };
  it('os três desfechos existem, um pedido só por proposta, e o que muda é o que foi pedido', () => {
    const vistos = new Set<string>();
    for (let s = 0; s < 40; s++) for (const pede of ['salario', 'prazo', 'vaga'] as const) {
      const v = comProposta(6950 + s), c = chances66(v.esports25!, v.esports25!.proposta!, pede);
      expect(c.sim + c.desiste).toBeLessThan(1);
      const w = faz(v, { o: 'contra66', pede }), p = w.esports25!.proposta;
      vistos.add(!p ? 'desistiu' : p.contra66!.resposta);
      if (p) expect(pode(w, { o: 'contra66', pede: 'prazo' })).toBe(false);
      if (p?.contra66!.resposta === 'sim') expect(pede === 'salario' ? p.salario : pede === 'prazo' ? p.meses : p.titular).toBe(pede === 'salario' ? 5000 : pede === 'prazo' ? 36 : true);
      if (p?.contra66!.resposta === 'manteve') { expect(p).toMatchObject({ salario: 4000, meses: 24, titular: false }); expect(recarregar(w).esports25!.proposta).toEqual(p); }
    }
    expect([...vistos].sort()).toEqual(['desistiu', 'manteve', 'sim']);
  });
});

describe('item 6 · as seletivas', () => {
  const ESPORTES: Dominio[] = ['futebol', 'futsal', 'volei', 'basquete', 'natacao', 'atletismo', 'lutas', 'tenis'];
  const cena = (v: Vida, d: Dominio, atual: number, tentativa: number) => {
    const w = structuredClone(v); w.fatos['peneira_mod'] = 0; w.fatos[`peneiras_${d}`] = tentativa;
    w.caminhos.processo = { tipo: 'peneira', atual, etapas: [], bonus: 0, dominio: d, municipioId: w.moradia.municipioId, lugar: 'Santos' } as never;
    return ((CAMINHOS.find(c => c.id === 'esp_peneira') as Decisao).texto as (c: Ctx) => string)(ctx(w));
  };
  it('a mesma vida não repete a situação em três tentativas seguidas, em nenhum esporte e nenhuma etapa', () => {
    for (const d of ESPORTES) for (const etapa of ['comeco', 'final'] as const) for (let s = 0; s < 20; s++) {
      const ids = [0, 1, 2, 3].map(n => situacaoDaSeletiva66(d, `v${s}`, n, etapa)!.id);
      expect(new Set(ids).size, `${d} ${etapa}`).toBe(4);
      const x = situacaoDaSeletiva66(d, `v${s}`, 0, etapa)!;
      expect([pesoDaSituacao66(x, x.ajuda), pesoDaSituacao66(x, x.pesa)]).toEqual([0.035, -0.035]);
    }
  });
  it('o futebol fala da posição, e a segunda peneira não abre com a cena da primeira', () => {
    const v = adulto(17, { semente: 6980, genero: 'feminino', municipioId: 'sao-paulo-sp' });
    const [a, b, c] = [0, 1, 2].map(n => cena(v, 'futebol', 0, n));
    expect(a).toContain('Duzentos garotos de colete');
    expect(b).not.toContain('Duzentos garotos de colete');
    expect(new Set([a, b, c]).size).toBe(3);
    expect(a).not.toMatch(/Você foi chamado /);
    expect(a.toLowerCase()).toContain(FUTEBOL66[posicaoSugerida(v)].comeco.split(': ')[1].slice(0, 20).toLowerCase());
  });
});

describe('item 7 · a torcida', () => {
  const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
  function vice(semente: number): Vida {
    const v = noAno(adulto(30, { semente, municipioId: 'sao-paulo-sp' }), 2016); v.financas.conta = 900000;
    const w = executar(v, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
    w.torcida40!.cargo = 4; w.torcida40!.gestao = { caixa: 50000, socios: 4000, humor: 50, diretoria: 0, desde: w.t };
    t41De(w, w.torcida40!).rivais[0].odio = 70;
    return w;
  }
  const sit = (id: string) => SITUACOES51.find(s => s.id === id)!;
  it('cada alvo tem ódio, risco e volta próprios; sem alvo, vale a caravana de sempre', () => {
    const odios: Record<string, number> = {};
    for (const alvo of ['caravana', 'material', 'lideranca']) {
      let voltou = 0;
      for (let s = 0; s < 12; s++) {
        const v = vice(7000 + s), clube = t41De(v, v.torcida40!).rivais[0].clube;
        const w = faz(v, { o: 'torcida41', acao: 'ofensiva', modo: 'emboscada', clube, presenca: 'mandar', alvo });
        const x = t41De(w, w.torcida40!);
        odios[alvo] = Math.max(odios[alvo] ?? 0, x.rivais.find(r => r.clube === clube)!.odio);
        if (s51De(x).flags[`alvo66_${alvo}`] !== undefined) {
          voltou++;
          const y = structuredClone(w); y.t += 12;
          const xx = t41De(y, y.torcida40!); xx.rivais.forEach(r => { r.odio = r.clube === clube ? 90 : 10; });
          const c = contexto51(y, y.torcida40!), id = { caravana: 't66_onibus', material: 't66_faixas', lideranca: 't66_cerco' }[alvo]!;
          expect(sit(id).quando(c), id).toBe(true);
          for (const o of sit(id).opcoes) { const z = structuredClone(y); expect(o.faz(contexto51(z, z.torcida40!), rngDe('t', o.id)).length).toBeGreaterThan(30); expect(sit(id).quando(contexto51(z, z.torcida40!)), `${id}/${o.id} fecha`).toBe(false); expect(o.sobre).toBeTruthy(); }
        }
      }
      expect(voltou, alvo).toBeGreaterThan(0);
    }
    expect(odios['material']).toBeLessThan(odios['lideranca']);
    const v = vice(7050), clube = t41De(v, v.torcida40!).rivais[0].clube;
    expect(pode(v, { o: 'torcida41', acao: 'ofensiva', modo: 'marcar', clube, presenca: 'ir', alvo: 'material' })).toBe(false);
  });
  it('quem sofreu a emboscada pode registrar (e o caso anda no ano seguinte) ou propor trégua', () => {
    const tregua = new Set<boolean>();
    for (let s = 0; s < 16; s++) {
      const v = vice(7060 + s), t = v.torcida40!, x = t41De(v, t);
      brigar41(v, t, x.rivais[0], true, true, { tipo: 'emboscada_deles', presente: false });
      const w = structuredClone(v), c = contexto51(w, w.torcida40!);
      sit('t61_alvo').opcoes.find(o => o.id === 'tregua')!.faz(c, rngDe('t', s));
      tregua.add((c.rv!.pactoAte ?? -1) > c.ano);
      const y = structuredClone(v);
      sit('t61_alvo').opcoes.find(o => o.id === 'registrar')!.faz(contexto51(y, y.torcida40!), rngDe('t', s));
      expect(y.fatos['torcida60:escolta']).toBe(2016);
      y.t += 12;
      expect(sit('t66_boletim').quando(contexto51(y, y.torcida40!))).toBe(true);
      expect(recarregar(y).torcida40!.cargo).toBe(4);
    }
    expect(tregua.size).toBe(2);
  });
});
