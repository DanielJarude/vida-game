/**
 * VIDA 53 · Fase 6 — a obra: cada carreira artística com o seu ciclo (a dança, a escrita, a orquestra, o produtor, as
 * visuais) e a carreira nova de diretor de cinema (o filme em seis etapas, do curta ao topo).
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
import { executar, disponibilidade, type Acao } from '../acoes';
import { artistaAtivo42 } from '../v42/arte/arte42';
import { ESCADA53, PROJETOS53, escolhasDaEtapa53, especiais53, obra53De } from '../v53/arte/obra53';
import { CATALOGO } from '../conteudo/catalogo';
import type { Vida } from '../tipos';
import { anoDe } from '../tempo';
import { bolsas71, fazerDir71 } from '../v71/diretor71';

beforeAll(async () => { await carregarMundo(); });

const OP = (op: Record<string, unknown>) => ({ tipo: 'personalizar', op: { o: 'obra53', ...op } } as unknown as Acao);
function com(oc: string, s = 1, idadeAlvo = 28): Vida {
  let v = viverAte(nova({ semente: 6300 + s, genero: 'feminino', municipioId: 'sao-paulo-sp' } as never), idadeAlvo);
  let k = 0;
  while (v.morte) v = viverAte(nova({ semente: 6900 + s + ++k, genero: 'feminino', municipioId: 'sao-paulo-sp' } as never), idadeAlvo);
  v.momento = null;
  contratar(v, criarRng(s), ocupacao(oc));
  v.financas.conta = 1_000_000;
  return v;
}
/** Leva uma obra do começo ao fim, sempre pela primeira escolha que cabe (passa o ano quando as três etapas acabam). */
function fazerUmaObra(v: Vida, tipo?: string): Vida {
  const x = obra53De(v)!;
  const t = tipo ?? PROJETOS53[x.perfil][0].id;
  v = executar(v, OP({ acao: 'comecar', tipo: t })).vida;
  for (let i = 0; i < 40 && obra53De(v)!.projeto; i++) {
    const y = obra53De(v)!;
    if (y.etapasNoAno >= 3) { y.ano = -1; obra53De(v); continue; }
    const e = escolhasDaEtapa53(v, y).find(z => !z.passa) ?? escolhasDaEtapa53(v, y)[0];
    v = executar(v, OP({ acao: 'etapa', escolha: e.id })).vida;
  }
  return v;
}

describe('VIDA 53 · a obra de cada carreira', () => {
  it('cada ofício artístico tem a sua obra e a sua escada; o filme mora na VIDA 71', () => {
    for (const [oc, perfil] of [['bailarino', 'danca'], ['escritor', 'escrita'], ['musico_orquestra', 'orquestra'], ['produtor_musical', 'produtor'], ['tatuador', 'visual'], ['diretor_cinema', 'cinema']] as const) {
      const v = com(oc, oc.length);
      const x = obra53De(v);
      expect(x?.perfil, oc).toBe(perfil);
      expect(ESCADA53[perfil].length).toBeGreaterThanOrEqual(4);
    }
    expect(PROJETOS53.cinema).toEqual([]);
    expect(PROJETOS53.escrita[0].etapas.map(e => e.titulo)).toEqual(['O manuscrito', 'O agente ou a editora', 'A edição', 'O lançamento']);
  });

  it('o músico de orquestra e o produtor musical saem do ciclo do palco', () => {
    expect(artistaAtivo42(com('musico_orquestra', 3))).toBeUndefined();
    expect(artistaAtivo42(com('produtor_musical', 4))).toBeUndefined();
    expect(artistaAtivo42(com('escritor', 5))?.ling).toBe('escrita');
  });

  it('o livro anda do manuscrito ao lançamento e fica no que ficou feito', () => {
    const v = fazerUmaObra(com('escritor', 7));
    const x = obra53De(v)!;
    expect(x.projeto).toBeUndefined();
    expect(x.feitos.length).toBe(1);
    expect(['sucesso', 'morno', 'fracasso']).toContain(x.feitos[0].resultado);
  });

  it('o filme mostra o dinheiro da época: a estatal nos anos 70 e 80, a lei de incentivo depois de 1993, a plataforma só para quem já tem nome', () => {
    const v = com('diretor_cinema', 9), ano = anoDe(v.t);
    fazerDir71(v, { o: 'dir71', acao: 'comecar', tam: 'curto' });
    const m = v.dir71!.filme!;
    m.tam = 'longa'; m.passo = 'dinheiro';
    // As quatro portas do ano são sorteadas: tentar uma abre lugar para outra.
    const ids = new Set<string>();
    for (let k = 0; k < 12; k++) for (const b of bolsas71(v)) { ids.add(b.b.id); if (!b.b.bolso) m.tent.push(b.b.id); }
    expect(ids.has('lei_br')).toBe(ano >= 1993);
    expect(ids.has('embrafilme')).toBe(ano >= 1970 && ano <= 1989);
    expect(ids.has('plataforma')).toBe(false);
  });

  it('a orquestra sobe por concurso; a dança escolhe companhia ou vida independente; o estúdio das visuais', () => {
    const o = com('musico_orquestra', 11);
    expect(especiais53(o, obra53De(o)!).some(e => e.id === 'concurso')).toBe(true);
    const d = com('bailarino', 12);
    expect(especiais53(d, obra53De(d)!).some(e => e.id === 'independente')).toBe(true);
    const t = com('tatuador', 13);
    obra53De(t)!.degrau = 2;
    expect(especiais53(t, obra53De(t)!).some(e => e.id === 'estudio')).toBe(true);
    expect(disponibilidade(t, OP({ acao: 'especial', id: 'estudio' })).grau).toBe('permitido');
  });

  it('o cinema tem porta de entrada: o convite para dirigir', () => {
    expect(CATALOGO.some(c => c.id === 'cinema53_convite')).toBe(true);
    expect(ocupacao('diretor_cinema').entrada).toBe('oportunidade');
  });
});
