/** VIDA 40 · item 8 — as carreiras do crime: a porta, a idade, as épocas, os trabalhos com alvo, o peso e a raridade da morte. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { disponibilidade, executar, type Acao } from '../acoes';
import { anoDoCrime40, carreirasDoLugar40, fazerCrime40, type OpCrime40 } from '../v40/crime/crime40';
import { CARREIRAS40 } from '../v40/crime/dados40';
import { NOMES_REAIS_BLOQUEADOS40, nomeDeOrg40 } from '../dados/crimeNomes40';
import { criarRng } from '../rng';
import type { Vida } from '../tipos';

const C = (op: OpCrime40): Acao => ({ tipo: 'personalizar', op });
const comPorta = (i = 25, semente = 3, municipioId?: string): Vida => { const v = adulto(i, { semente, ...(municipioId ? { municipioId } : {}) }); v.crime40 = { carreiras: {}, calor: 0, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [], contato: 'x' }; v.financas.conta = 100000; return v; };

describe('VIDA 40 · crime: porta, idade e época', () => {
  it('sem contato, não se entra; procurar abre a porta (ou queima com a polícia)', () => {
    const v = adulto(25, { semente: 3 });
    expect(disponibilidade(v, C({ o: 'crime40', acao: 'entrar', carreira: 'estelionatario' })).grau).toBe('requisito');
    const n = executar(v, C({ o: 'crime40', acao: 'procurar' })).vida;
    expect(!!n.crime40?.contato || (n.crime40?.calor ?? 0) > 0).toBe(true);
  });

  it('carreira violenta só a partir dos 18; a não violenta, dos 16', () => {
    const v = comPorta(17);
    if (carreirasDoLugar40(v).some(k => k.id === 'assaltante')) {
      expect(disponibilidade(v, C({ o: 'crime40', acao: 'entrar', carreira: 'assaltante' })).grau).toBe('requisito');
      expect(disponibilidade(v, C({ o: 'crime40', acao: 'entrar', carreira: 'estelionatario' })).grau).toBe('permitido');
    }
  });

  it('as carreiras de época só existem na época e no lugar', () => {
    const v = comPorta(30);
    const a = Math.floor(v.t / 12);
    const ids = carreirasDoLugar40(v).map(k => k.id);
    if (a >= 1980) { expect(ids).toContain('assaltante'); expect(ids).not.toContain('cangaceiro'); expect(ids).not.toContain('militante'); }
    for (const k of CARREIRAS40) if (k.epoca) expect(k.epoca.de).toBeLessThan(k.epoca.ate);
  });
});

describe('VIDA 40 · crime: o trabalho e o peso', () => {
  it('entrar gera trabalhos com pagamento e risco; fazer mexe no calor, na exposição e na ficha', () => {
    let v = comPorta(30, 7);
    if (!carreirasDoLugar40(v).some(k => k.id === 'assaltante')) return;
    v = executar(v, C({ o: 'crime40', acao: 'entrar', carreira: 'assaltante' })).vida;
    expect(v.caminhos.envolvimento).toBeTruthy();
    const p = v.crime40!.propostas[0];
    expect(p.paga).toBeGreaterThan(0);
    const exp0 = v.caminhos.envolvimento!.exposicao;
    v = executar(v, C({ o: 'crime40', acao: 'trabalho', proposta: p.id, plano: 'cuidadoso', confronto: false, equipe: true })).vida;
    expect(v.crime40!.calor).toBeGreaterThan(0);
    expect(v.caminhos.envolvimento!.exposicao).toBeGreaterThan(exp0);
    expect(v.crime40!.ficha.length).toBeGreaterThanOrEqual(2);
  });

  it('o matador pode receber contrato sobre alguém conhecido ou famoso, e o famoso paga mais', () => {
    const k = CARREIRAS40.find(x => x.id === 'matador')!;
    expect(k.trabalhos[2].some(t => t.alvo === 'conhecido')).toBe(true);
    expect(k.trabalhos[3].some(t => t.alvo === 'famoso')).toBe(true);
    const famoso = k.trabalhos[3].find(t => t.alvo === 'famoso')!;
    expect(famoso.paga).toBeGreaterThan(k.trabalhos[3].find(t => t.alvo !== 'famoso')!.paga);
  });

  it('a morte é rara: em 150 trabalhos violentos, poucas mortes; prisões acontecem', () => {
    let mortes = 0, presos = 0, total = 0;
    for (let s = 0; s < 150; s++) {
      const v = comPorta(30, 1000 + s);
      if (!carreirasDoLugar40(v).some(k => k.id === 'assaltante')) continue;
      fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'assaltante' });
      v.crime40!.carreiras.assaltante!.degrau = 2;
      v.crime40!.propostas = [];
      anoDoCrime40(v);
      const p = v.crime40!.propostas.find(x => x.carreira === 'assaltante');
      if (!p) continue;
      fazerCrime40(v, { o: 'crime40', acao: 'trabalho', proposta: p.id, plano: 'rapido', confronto: true, equipe: false });
      total++;
      if (v.caminhos.envolvimento?.morteNoCrime) mortes++;
      if (v.justica?.prisao || v.justica?.processo) presos++;
    }
    expect(total).toBeGreaterThan(60);
    expect(mortes / total).toBeLessThan(0.05);
    expect(presos).toBeGreaterThan(0);
  }, 180000); // (VIDA 54: monta 150 a 240 vidas inteiras; na máquina da bateria, passa de 20 s — o motor tem a mesma velocidade da 53)

  it('o código pessoal: quebrá-lo pesa na cabeça', () => {
    let v = comPorta(30, 11);
    if (!carreirasDoLugar40(v).some(k => k.id === 'matador')) return;
    v = executar(v, C({ o: 'crime40', acao: 'codigo', regra: 'nao_mata_inocente', ativo: true })).vida;
    expect(v.crime40!.codigo).toContain('nao_mata_inocente');
  });
});

describe('VIDA 40 · crime: nomes', () => {
  it('nenhum nome gerado coincide com um grupo real', () => {
    const r = criarRng(5);
    for (let k = 0; k < 2000; k++) {
      const n = nomeDeOrg40(r.pick(['faccao', 'familia', 'rede', 'circulo', 'coletivo', 'turma', 'sindicato'] as const), r.pick(['BR', 'MX', 'IT', 'US', 'CO']), xs => r.pick(xs), 'Silva').toLowerCase();
      for (const b of NOMES_REAIS_BLOQUEADOS40) expect(` ${n} `.includes(` ${b} `), n).toBe(false);
      expect(n).not.toMatch(/coletivo mariposa|turma do baixinho/);
    }
  });
});

describe('VIDA 40 · crime: a época', () => {
  it('em 1969, no Brasil, a luta armada existe; o quadro da organização é chamado para o sequestro do embaixador', () => {
    const v = comPorta(24, 41, 'rio-de-janeiro-rj');
    v.t = 1969 * 12 + 2; v.eu.tNasc = v.t - 24 * 12;
    expect(carreirasDoLugar40(v).map(k => k.id)).toContain('militante');
    fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'militante', org: 'ALN (Ação Libertadora Nacional)' });
    v.crime40!.carreiras.militante!.degrau = 1;
    v.crime40!.propostas = [];
    anoDoCrime40(v);
    const real = v.crime40!.propostas.find(p => p.real);
    expect(real?.alvo?.nome).toBe('Charles Burke Elbrick');
    fazerCrime40(v, { o: 'crime40', acao: 'trabalho', proposta: real!.id, plano: 'cuidadoso', confronto: false, equipe: true });
    expect(v.crime40!.historia?.[0].real).toMatch(/15 presos/);
  });

  it('em 2020 não existe militante nem cangaceiro; em 1925, nos EUA, existe o contrabando da Lei Seca', () => {
    const v = comPorta(30, 5, 'rio-de-janeiro-rj');
    v.t = 2020 * 12;
    expect(carreirasDoLugar40(v).map(k => k.id)).not.toContain('militante');
    expect(CARREIRAS40.find(k => k.id === 'contrabando_bebida')!.epoca).toEqual({ de: 1920, ate: 1933, paises: ['US'] });
  });
});

describe('VIDA 40 · crime: propostas', () => {
  it('os trabalhos do ano nunca se repetem', () => {
    for (let s = 0; s < 30; s++) {
      const v = comPorta(30, 200 + s);
      if (!carreirasDoLugar40(v).some(k => k.id === 'assaltante')) continue;
      fazerCrime40(v, { o: 'crime40', acao: 'entrar', carreira: 'assaltante' });
      const nomes = v.crime40!.propostas.map(p => p.nome);
      expect(new Set(nomes).size).toBe(nomes.length);
    }
  });
});
