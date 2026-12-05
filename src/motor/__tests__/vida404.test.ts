/**
 * VIDA 40.4 — o crime reformulado de verdade (os furtos desde os 14, mais trabalhos por degrau, a época de cada trabalho,
 * o onde e o quem, a equipe com nome, o grande trabalho em etapas, as frentes antigas que viram carreiras, os pedidos com
 * nome concreto) e a torcida por cargo (cada cargo com o que é dele; a arquibancada comum muda com o cargo).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { anoDoCrime40, carreirasDoLugar40, fazerCrime40, frentesAntigas40, parceiros40, trabalhosDoAno40, type OpCrime40 } from '../v40/crime/crime40';
import { CARREIRAS40, carreira40 } from '../v40/crime/dados40';
import { TIPOS } from '../sistemas/encomendas';
import { entrar } from '../sistemas/ilicito';
import { transacao } from '../nucleo';
import { CARGOS40, type OpTorcida40 } from '../sistemas/torcida40';
import { ACOES_TORCIDA404, acoesDoCargo404, type AcaoTorcida404 } from '../v40/torcida404';
import type { Vida } from '../tipos';

const C = (op: OpCrime40): Acao => ({ tipo: 'personalizar', op });
const comPorta = (i = 25, semente = 3): Vida => { const v = adulto(i, { semente }); v.crime40 = { carreiras: {}, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [], contato: 'x' }; v.financas.conta = 500000; return v; };
/** A mesma vida, levada a outro ano (a idade fica). */
const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 5; v.eu.tNasc = v.t - i; return v; };

describe('VIDA 40.4 · crime: carreiras, época e trabalhos', () => {
  it('os furtos entram aos 14; as violentas seguem nos 18; as outras, nos 16', () => {
    const v = comPorta(14);
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'entrar', carreira: 'ladrao' })).grau).toBe('permitido');
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'entrar', carreira: 'estelionatario' })).grau).toBe('requisito');
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'entrar', carreira: 'assaltante' })).grau).toBe('requisito');
  });

  it('cada degrau de cada carreira tem quatro trabalhos, todos diferentes', () => {
    for (const k of CARREIRAS40) for (const d of k.trabalhos) {
      expect(d.length).toBe(4);
      expect(new Set(d.map(t => t.nome)).size).toBe(4);
    }
  });

  it('a época: em 1960 não há celular, shopping de metrô nem cripto; o hacker só existe depois de 1995', () => {
    for (const k of CARREIRAS40) for (let d = 0; d < 4; d++) for (const t of trabalhosDoAno40(k, d, 1960)) expect(t.nome).not.toMatch(/celular|cripto|metrô|internet|site|aplicativo/);
    const v = noAno(comPorta(30), 1990);
    expect(carreirasDoLugar40(v).some(k => k.id === 'hacker')).toBe(false);
    expect(carreirasDoLugar40(v).some(k => k.id === 'assaltante')).toBe(true);
    const w = noAno(comPorta(30), 1955);
    // Antes de 1980 já existem os crimes de sempre (furto, assalto, golpe, agiotagem, contrabando).
    expect(carreirasDoLugar40(w).map(k => k.id)).toEqual(expect.arrayContaining(['ladrao', 'assaltante', 'estelionatario', 'agiota']));
    expect(carreirasDoLugar40(w).some(k => k.id === 'traficante')).toBe(false);
  });

  it('o trabalho tem onde; o contrato de matador tem quem encomenda e por quê', () => {
    let achou = false;
    for (let s = 0; s < 40 && !achou; s++) {
      const v = comPorta(30, 200 + s);
      if (!carreirasDoLugar40(v).some(k => k.id === 'matador')) continue;
      fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'matador' });
      v.crime40!.carreiras.matador!.degrau = 2;
      v.crime40!.propostas = [];
      anoDoCrime40(v);
      const ps = v.crime40!.propostas.filter(p => p.carreira === 'matador');
      expect(ps.length).toBe(3); // do terceiro degrau em diante, três trabalhos no ano
      const comContratante = ps.find(p => p.contratante);
      if (comContratante) { expect(comContratante.contratante!.nome.length).toBeGreaterThan(3); expect(comContratante.contratante!.motivo.length).toBeGreaterThan(5); achou = true; }
    }
    expect(achou).toBe(true);
    const v = comPorta(30, 9);
    fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'estelionatario' });
    const lugar = v.crime40!.propostas.find(p => p.onde);
    if (v.crime40!.propostas.some(p => !p.alvo?.famoso && !p.alvo?.conhecido)) expect(lugar?.onde).toMatch(/, em |estrada/);
  });

  it('a equipe: recrutar, agradar, afastar; o grande trabalho com equipe escolhida, dia e partilha', () => {
    let v = comPorta(30, 21);
    v = executar(v, C({ o: 'crime40', acao: 'entrar', carreira: 'estelionatario' })).vida;
    v.crime40!.carreiras.estelionatario!.degrau = 3;
    v = executar(v, C({ o: 'crime40', acao: 'recrutar', carreira: 'estelionatario' })).vida;
    v = executar(v, C({ o: 'crime40', acao: 'recrutar', carreira: 'estelionatario' })).vida;
    const eq = parceiros40(v).filter(x => x.estado === 'ativo');
    expect(eq.length).toBe(2);
    expect(eq[0].oficio).toMatch(/laranja|falsário|telefone/);
    const antes = eq[0].lealdade;
    v = executar(v, C({ o: 'crime40', acao: 'agradar', parceiro: eq[0].id })).vida;
    expect(parceiros40(v).find(x => x.id === eq[0].id)!.lealdade).toBeGreaterThan(antes);
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'agradar', parceiro: eq[0].id })).grau).toBe('incompativel'); // uma vez por ano
    // O grande trabalho em etapas.
    v.crime40!.propostas = [{ id: 'g1', carreira: 'estelionatario', nome: 'a pirâmide financeira com cara de investimento', paga: 3_000_000, risco: 0.5, violencia: 0, grande: true, ano: Math.floor(v.t / 12) }];
    const r = executar(v, C({ o: 'crime40', acao: 'trabalho', proposta: 'g1', plano: 'cuidadoso', confronto: false, equipe: true, equipeIds: [eq[0].id, eq[1].id], dia: 'madrugada', partilha: 'igual' }));
    v = r.vida;
    expect(v.crime40!.propostas.some(p => p.id === 'g1')).toBe(false);
    expect(v.crime40!.carreiras.estelionatario!.trabalhos).toBe(1);
    // Quem foi junto: um trabalho a mais (ou preso, se deu flagrante).
    const depois = parceiros40(v).find(x => x.id === eq[0].id)!;
    expect(depois.trabalhos === 1 || depois.estado === 'preso' || depois.estado === 'traiu' || v.caminhos.envolvimento?.morteNoCrime !== undefined || !r.vida.crime40!.ficha.some(f => f.texto.includes('deu certo'))).toBe(true);
    v = executar(v, C({ o: 'crime40', acao: 'afastar', parceiro: eq[1].id })).vida;
    expect(parceiros40(v).find(x => x.id === eq[1].id)!.estado).not.toBe('ativo');
  });

  it('o limite da equipe cresce com o degrau', () => {
    let v = comPorta(30, 33);
    v = executar(v, C({ o: 'crime40', acao: 'entrar', carreira: 'estelionatario' })).vida;
    v = executar(v, C({ o: 'crime40', acao: 'recrutar', carreira: 'estelionatario' })).vida;
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'recrutar', carreira: 'estelionatario' })).grau).toBe('incompativel');
    v.crime40!.carreiras.estelionatario!.degrau = 2;
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'recrutar', carreira: 'estelionatario' })).grau).toBe('permitido');
  });

  it('as frentes antigas do Submundo viram carreiras com nome (a prática decide o degrau)', () => {
    let v = adulto(30, { semente: 51, municipioId: 'sao-paulo-sp' });
    v = transacao(v, (x, r) => { entrar(x, 'fraude', undefined, r); }).vida;
    const e = v.caminhos.envolvimento!;
    const ramo = Object.keys(e.especializacoes ?? {})[0] as keyof NonNullable<typeof e.especializacoes>;
    expect(ramo).toBeTruthy();
    e.especializacoes![ramo]!.experiencia = 60;
    const fs = frentesAntigas40(v);
    expect(fs.length).toBeGreaterThan(0);
    expect(fs[0].degrau).toBe(2);
    v = executar(v, C({ o: 'crime40', acao: 'migrar' })).vida;
    const ids = Object.keys(v.crime40!.carreiras);
    expect(ids.length).toBeGreaterThan(0);
    expect(v.crime40!.carreiras[ids[0] as 'estelionatario']!.degrau).toBe(2);
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'migrar' })).grau).toBe('impossivel');
  });

  it('os pedidos de gente do meio dizem o quê (nada de "um serviço pequeno", "uma remessa de outro")', () => {
    const nomes = Object.values(TIPOS).flat().map(t => t.nome);
    for (const n of nomes) expect(n).not.toMatch(/serviço pequeno|serviço grande|remessa que é de outro|recado da organização|acerto numa concorrência|um trabalho técnico/);
    expect(carreira40('ladrao')!.degraus[0]).toBe('ladrão de oportunidade');
  });
});

describe('VIDA 40.4 · torcida por cargo', () => {
  const op = (acao: AcaoTorcida404): Acao => ({ tipo: 'personalizar', op: { o: 'torcida404', acao } });
  const op40 = (acao: OpTorcida40['acao'], clube?: string): Acao => ({ tipo: 'personalizar', op: { o: 'torcida40', acao, ...(clube ? { clube } : {}) } as OpTorcida40 });
  const naTorcida = (cargo: number): Vida => {
    let v = adulto(25, { semente: 7, municipioId: 'sao-paulo-sp' }); v.financas.conta = 300000;
    v = executar(v, op40('entrar', 'Corinthians')).vida;
    v.torcida40!.cargo = cargo;
    if (cargo === 5) v.torcida40!.gestao = { caixa: 500000, socios: 2000, humor: 55, diretoria: 0, desde: v.t };
    return v;
  };

  it('cada cargo tem as suas ações, e nenhuma se repete entre cargos', () => {
    const vistos = new Set<string>();
    for (let c = 0; c < CARGOS40.length; c++) {
      const xs = acoesDoCargo404(c, 2010);
      expect(xs.length).toBeGreaterThanOrEqual(2);
      for (const x of xs) { expect(vistos.has(x)).toBe(false); vistos.add(x); }
    }
    expect(acoesDoCargo404(5, 1995)).not.toContain('cadastro'); // o cadastro vem com o Estatuto do Torcedor (2003)
  });

  it('a ação de outro cargo não está disponível; a do seu, sim, uma vez por ano', () => {
    let v = naTorcida(3);
    expect(disponibilidade(v, op('rifa')).grau).toBe('requisito');
    expect(disponibilidade(v, op('reuniao_pm')).grau).toBe('permitido');
    v = executar(v, op('reuniao_pm')).vida;
    expect(disponibilidade(v, op('reuniao_pm')).grau).toBe('incompativel');
  });

  it('quem organiza a caravana não vai de passageiro; na diretoria, a sede é outra', () => {
    const v = naTorcida(2);
    expect(disponibilidade(v, op40('caravana')).grau).toBe('incompativel');
    expect(disponibilidade(v, op('caravana_escolta')).grau).toBe('permitido');
    expect(disponibilidade(naTorcida(3), op40('sede')).grau).toBe('incompativel');
    expect(disponibilidade(naTorcida(0), op40('sede')).grau).toBe('permitido');
  });

  it('o teste da bateria pode fazer do integrante um ritmista; a festa do presidente sai do caixa', () => {
    let passou = false;
    for (let s = 0; s < 12 && !passou; s++) {
      let v = naTorcida(0); v.id = `t404-${s}`;
      v = executar(v, op('teste_bateria')).vida;
      if (v.torcida40!.cargo === 1) passou = true;
    }
    expect(passou).toBe(true);
    let p = naTorcida(5);
    const caixa = p.torcida40!.gestao!.caixa;
    p = executar(p, op('aniversario')).vida;
    expect(p.torcida40!.gestao!.caixa).toBeLessThan(caixa);
    expect(ACOES_TORCIDA404.aniversario.caixa).toBe(true);
  });
});
