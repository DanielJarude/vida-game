/**
 * VIDA 53 · Fase 7 — as carreiras novas: o astronauta (o programa do país e da época, a seleção, a missão com risco dito
 * e sem morte), a escola de samba (só Rio e São Paulo; o ciclo até a apuração) e o bicho por dentro (as bancas, o
 * resultado, a banca que quebra — e nenhuma aposta para o jogador).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar53';
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viverAte } from './ajuda';
import { criarRng } from '../rng';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { executar, type Acao } from '../acoes';
import { programaDoPais53 } from '../v53/espaco/tiposEspaco53';
import { ETAPAS_MISSAO53, anoDoAstro53, astro53De, escolhasDaMissao53 } from '../v53/espaco/astronauta53';
import { CICLO53, QUESITOS53, carnaval53De, saidasDaEtapa53 } from '../v53/carnaval/carnaval53';
import { cidadeDoCarnaval53 } from '../v53/carnaval/tiposCarnaval53';
import { BICHOS53, anoDoBicho53, bichoDoMilhar53, bicho53De } from '../v53/bicho/bicho53';
import { CATALOGO } from '../conteudo/catalogo';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); });

const P = (op: Record<string, unknown>) => ({ tipo: 'personalizar', op } as unknown as Acao);
function adulto(s: number, municipioId = 'rio-de-janeiro-rj', idadeAlvo = 30): Vida {
  let v = viverAte(nova({ semente: 7300 + s, genero: 'masculino', municipioId } as never), idadeAlvo);
  let k = 0;
  while (v.morte) v = viverAte(nova({ semente: 7900 + s + ++k, genero: 'masculino', municipioId } as never), idadeAlvo);
  v.momento = null;
  v.financas.conta = 500_000;
  return v;
}

describe('VIDA 53 · 7.1 o astronauta', () => {
  it('o programa respeita o país e a época (docs/VIDA53-FONTES.md)', () => {
    expect(programaDoPais53('US', 1958)).toBeUndefined();
    expect(programaDoPais53('US', 1965)?.agencia).toBe('a NASA');
    expect(programaDoPais53('BR', 1990)).toBeUndefined();
    expect(programaDoPais53('BR', 2005)?.cooperacao).toBeTruthy();
    expect(programaDoPais53('CN', 2000)?.soPilotos).toBe(true);
    expect(programaDoPais53('AR', 2020)).toBeUndefined();
    expect(CATALOGO.some(c => c.id === 'espaco53_selecao')).toBe(true);
    expect(ocupacao('astronauta').id).toBe('astronauta');
  });

  it('a missão anda em cinco etapas, diz o risco e não mata', () => {
    const v = adulto(1);
    contratar(v, criarRng(1), ocupacao('astronauta'));
    v.astro53 = { degrau: 1, desde: 2000, piloto: true, agencia: 'a NASA', missoes: [], livro: [], vistos: {} };
    v.astro53.missao = { nome: 'Teste', etapa: 0, risco: 900, feitos: [], inicio: 2000 };
    let w = v;
    for (let i = 0; i < ETAPAS_MISSAO53.length && astro53De(w)?.missao; i++) {
      const e = escolhasDaMissao53(w, astro53De(w)!)[0];
      expect(e.sobre.length).toBeGreaterThan(5);
      w = executar(w, P({ o: 'astro53', acao: 'etapa', escolha: e.id })).vida;
    }
    expect(w.morte).toBeFalsy();
    expect(astro53De(w)!.missoes.length).toBe(1);
  });

  it('o treinamento leva dois anos até a qualificação', () => {
    const v = adulto(2);
    contratar(v, criarRng(2), ocupacao('astronauta'));
    v.astro53 = { degrau: 0, desde: Math.floor(v.t / 12) - 2, piloto: false, agencia: 'a NASA', missoes: [], livro: [], vistos: {} };
    anoDoAstro53(v, criarRng(3));
    expect(v.astro53.degrau).toBe(1);
  });
});

describe('VIDA 53 · 7.2 a escola de samba', () => {
  it('só no Rio e em São Paulo', () => {
    expect(cidadeDoCarnaval53('rio-de-janeiro-rj')).toBe('rio');
    expect(cidadeDoCarnaval53('sao-paulo-sp')).toBe('sp');
    expect(cidadeDoCarnaval53('salvador-ba')).toBeUndefined();
    expect(CATALOGO.some(c => c.id === 'carnaval53_convite')).toBe(true);
    expect(QUESITOS53.length).toBe(9);
  });

  it('o ciclo vai do enredo à apuração, com colocação e nota', () => {
    let v = adulto(3);
    v.carnaval53 = { escola: 'Unidos do Morro da Fé', cidade: 'rio', grupo: 1, cargo: 'componente', desde: Math.floor(v.t / 12) - 1, historico: [], tentativas: {}, livro: [] };
    for (let i = 0; i < CICLO53.length; i++) {
      const c = carnaval53De(v)!;
      const s = saidasDaEtapa53(v, c).find(x => x.chance === undefined)!;
      v = executar(v, P({ o: 'carnaval53', acao: 'etapa', saida: s.id })).vida;
    }
    const h = v.carnaval53!.historico;
    expect(h.length).toBe(1);
    expect(h[0].nota).toBeGreaterThan(80);
    expect(h[0].colocacao).toBeGreaterThanOrEqual(1);
  });
});

describe('VIDA 53 · 7.3 o bicho por dentro', () => {
  it('a tabela dos 25 bichos e o milhar', () => {
    expect(BICHOS53.length).toBe(25);
    expect(bichoDoMilhar53(1)).toBe('avestruz');
    expect(bichoDoMilhar53(4)).toBe('avestruz');
    expect(bichoDoMilhar53(5)).toBe('águia');
    expect(bichoDoMilhar53(1200)).toBe('vaca');
  });

  it('as bancas arrecadam, pagam prêmio e anotam o resultado; não há aposta para o jogador', () => {
    let v = adulto(4);
    v.crime40 = { carreiras: { bicheiro: { id: 'bicheiro', degrau: 2, rep: 50, trabalhos: 8, desde: 2000 } }, calor: 10, medo: 0, codigo: [], propostas: [], inimigos: [], dividas: [], equipe: [], ficha: [] } as never;
    for (let i = 0; i < 3; i++) v = executar(v, P({ o: 'bicho53', acao: 'abrir' })).vida;
    expect(bicho53De(v)!.bancas.length).toBe(3);
    anoDoBicho53(v, criarRng(5));
    expect(bicho53De(v)!.resultados.length).toBe(1);
    expect(JSON.stringify(CATALOGO.map(c => c.id))).not.toMatch(/apostar_bicho|aposta_bicho/);
  });
});
