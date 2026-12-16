/** VIDA 55 · escalação, lançamentos da música, o negócio que vira empresa, carro do futuro, marcas, busca e textos. */
import { beforeAll, describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar53';
import { carregarMundo } from '../mundo/carregar';
import { nova } from './ajuda';
import { adulto } from './cenarios';
import { anoDe } from '../tempo';
import { executar } from '../acoes';
import { curso } from '../dados/cursos';
import { combustaoNoFuturo55, ofertasDeVeiculos } from '../sistemas/mercado';
import { buscarNasLojas, indiceDeCompras } from '../sistemas/lojas';
import { marcaExisteNoAno } from '../eras/base/coisas';
import { DESENHOS55, desenhosDaEpoca55, onze43 } from '../v43/tecnico/tecnico43';
import { dispArte55, lancamentos55 } from '../v55/arte/arte55';
import { contaDaPonte55, dispPonte55, fazerPonte55 } from '../v55/ponte/ponte55';
import { empresasAtivas } from '../sistemas/empresas';
import { nomeDoGoverno41 } from '../v41/politica/poder41';
import { trajetorias55 } from '../v55/legado/legado55';
import { variar55 } from '../v55/texto/variar55';
import type { Tec43 } from '../v43/tipos43';

beforeAll(async () => { await carregarMundo(); });

describe('VIDA 55 · o técnico escala', () => {
  const elenco = (['goleiro', 'defesa', 'meio', 'ataque'] as const).flatMap(pos => Array.from({ length: 7 }, (_, k) => ({ id: `${pos}${k}`, nome: `${pos}${k}`, posicao: pos, forca: 70 - k, relacao: 50 })));
  const tec = (x: object) => ({ elenco, jogos: [], ...x }) as unknown as Tec43;
  it('cada desenho põe onze em campo, e o número por setor muda', () => {
    for (const d of DESENHOS55) {
      const onze = onze43(tec({ desenho: d.id }), 2020);
      expect(onze.length, d.id).toBe(11);
      expect(onze.filter(a => a.posicao === 'ataque').length).toBe(d.ataque);
    }
    expect(desenhosDaEpoca55(1960).some(d => d.id === '3-5-2')).toBe(false);
  });
  it('quem é escalado à mão entra no lugar do mais fraco do setor', () => {
    expect(onze43(tec({}), 2020).some(a => a.id === 'ataque6')).toBe(false);
    const com = onze43(tec({ escalados: ['ataque6'] }), 2020);
    expect(com.some(a => a.id === 'ataque6')).toBe(true);
    expect(com.some(a => a.id === 'ataque2')).toBe(false);
  });
});

describe('VIDA 55 · arte e negócio', () => {
  it('os lançamentos têm o nome da época, e quem não faz música não lança', () => {
    const a = nova({ semente: 3, municipioId: 'sao-paulo-sp', ano: 1970, era: true }), b = adulto(30, { semente: 3 });
    expect(lancamentos55(a)[0].rotulo).toBe('Gravar um compacto');
    expect(lancamentos55(b)[0].rotulo).toBe('Lançar uma música avulsa');
    expect(dispArte55(b, { o: 'arte55', acao: 'lancar', qual: 'single' }).grau).not.toBe('permitido');
  });
  it('o negócio firme vira empresa com o mesmo nome; a conta só paga a diferença', () => {
    const v = adulto(40, { semente: 5 });
    v.financas.conta = 5e6;
    v.caminhos.negocio = { tipo: 'lanchonete', nome: 'a lanchonete Esquina', ocupacaoId: 'dono_lanchonete', tInicio: v.t - 60, estado: 'firme', investido: 60000, movimento: 60, caixa: 10000, equipe: [] } as never;
    const c = contaDaPonte55(v)!;
    expect(c.tipo).toBe('restaurante');
    expect(dispPonte55(v)).toMatchObject({ grau: 'permitido' });
    const antes = v.financas.conta;
    fazerPonte55(v);
    expect(antes - v.financas.conta).toBe(c.falta);
    expect(empresasAtivas(v).map(e => e.nome)).toContain('a lanchonete Esquina');
    expect(dispPonte55(v).grau).not.toBe('permitido');
  });
  it('os dois cursos novos existem', () => {
    expect(curso('eng_aeronautica').area).toBe('engenharia');
    expect(curso('cinema').area).toBe('comunicacao');
  });
});

describe('VIDA 55 · mercado e época', () => {
  it('o carro a combustão rareia e encarece depois de 2037, sem sumir; antes, nada muda', () => {
    expect(combustaoNoFuturo55(2030)).toEqual({ some: 0, preco: 1, eletrico: 1 });
    const v = adulto(30, { semente: 7 });
    v.t += (2030 - anoDe(v.t)) * 12;
    const hoje = ofertasDeVeiculos(v, 'concessionaria');
    expect(hoje.some(o => o.nota55)).toBe(false);
    v.t += (2050 - anoDe(v.t)) * 12;
    const depois = ofertasDeVeiculos(v, 'concessionaria');
    expect(depois.length).toBeLessThan(hoje.length);
    const comb = depois.filter(o => o.nota55);
    expect(comb.length).toBeGreaterThanOrEqual(4);
    expect(depois.some(o => !o.nota55)).toBe(true);
    expect(comb[0].preco).toBeGreaterThan(hoje.find(o => o.versaoId === comb[0].versaoId)!.preco);
    v.t += 12;
    const ids = new Set(depois.map(o => o.versaoId));
    expect(ofertasDeVeiculos(v, 'concessionaria').every(o => ids.has(o.versaoId))).toBe(true);
  });
  it('marca que não existia não vende; "camisa Flamengo" acha a camisa de time', () => {
    const v = nova({ semente: 2, municipioId: 'sao-paulo-sp', ano: 1960, era: true });
    expect(marcaExisteNoAno(v, 'nike')).toBe(false);
    const a = adulto(30, { semente: 2 });
    const r = buscarNasLojas(indiceDeCompras(a), { texto: 'camisa Flamengo' });
    expect(r.some(x => x.produto.id === 'camisa_time')).toBe(true);
  });
});

describe('VIDA 55 · textos', () => {
  it('a tentativa de ir ao espaço entra na tela final; quem foi, não a tem', () => {
    const v = adulto(40, { semente: 9 });
    expect(trajetorias55(v).some(t => t.id === 'espaco')).toBe(false);
    v.fatos['espaco55_n'] = 2; v.fatos['espaco55_de'] = v.t - 96; v.fatos['espaco55_ate'] = v.t - 48;
    expect(trajetorias55(v).find(t => t.id === 'espaco')!.resumo).toContain('2 vezes');
  });
  it('ministra e secretária concordam', () => {
    expect(nomeDoGoverno41({ nivel: 'ministerio', pasta: 'Saúde' }, 'feminino')).toBe('ministra da pasta de Saúde');
    expect(nomeDoGoverno41({ nivel: 'secretaria_municipal', pasta: 'Saúde' })).toBe('secretário municipal de Saúde');
  });
  it('a mesma notícia sai igual na primeira vez e diferente na segunda, com os mesmos nomes', () => {
    const v = adulto(30, { semente: 1 }), t = 'Rita foi morar com Beto.';
    for (const k of Object.keys(v.fatos)) if (k.startsWith('var55_')) delete v.fatos[k];
    expect(variar55(v, t)).toBe(t);
    const dois = variar55(v, t);
    expect(dois).not.toBe(t);
    expect(dois).toContain('Rita');
  });
  it('uma ação nova passa pelo mesmo caminho das outras', () => {
    const v = adulto(30, { semente: 1 });
    expect(executar(v, { tipo: 'personalizar', op: { o: 'arte55', acao: 'viver' } } as never).vida.trabalho.atual?.ocupacaoId).toBe(v.trabalho.atual?.ocupacaoId);
  });
});
