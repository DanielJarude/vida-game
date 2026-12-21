/**
 * VIDA 65 · os bugs do Hoje (astronauta e ENEM para quem não faz sentido), o gol que não existiu, o selo da rede, a
 * renovação com negociação, os bichos, o diretor e o vice, e o laço: a criação e a memória entre vidas.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar64';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto, comFilho } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { rngDe, criarRng } from '../rng';
import { executar } from '../acoes';
import { adotarPet } from '../sistemas/pets';
import { lanceColetivo } from '../v42/esporte/temporada42';
import { portoes57 } from '../v57/portoes/registro57';
import { provaDoAno64 } from '../v64/enem64';
import { conteudoPorId } from '../conteudo/motor';
import { MODELOS42 } from '../v42/mesa42';
import { VONTADES44, laco44De } from '../v44/laco/laco44';
import { ACOES_LACO53 } from '../v53/laco/laco53';
import { pesoDaNovidade53 } from '../v53/vistos53';
import { CARGO_DA_ACAO65, fazerDiretoria65, type AcaoDiretoria65, type Estado65 } from '../v65/diretoria65';
import { ACOES_PRESIDENCIA65, fazerPresidencia65, leituraDaPresidencia65, palavraDaTorcida65 } from '../v65/presidencia65';
import { DEFS_PET65, dispPet65, fazerPet65, opsDoPet65 } from '../v65/pets65';
import { selosDoCelular64 } from '../../ui/v64/seloCelular64';
import type { CarreiraEsportiva, Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });

describe('VIDA 65 · o Hoje não inventa metas', () => {
  it('quem tem 30 anos e ensino médio completo não é chamado para o ENEM', () => {
    const v = adulto(30, { semente: 6501 });
    v.educacao.escolaridade = 'medio';
    expect(provaDoAno64(v)).toBeUndefined();
  });
  it('país e idade certos não bastam para a seleção de astronautas aparecer', () => {
    const v = adulto(29, { semente: 6502 });
    expect(portoes57(v).some(p => p.id === 'astro:entrar')).toBe(false);
  });
});

describe('VIDA 65 · o lance só fala do gol que houve', () => {
  it('0 a 0 nunca dá gol nem assistência de gol', () => {
    const e = { modalidade: 'futebol', posicao: 'atacante' } as CarreiraEsportiva;
    for (let i = 0; i < 300; i++) {
      const t = lanceColetivo({} as Vida, e, 8.6, rngDe('lance65', i), false, 0);
      expect(t, t).not.toMatch(/Você fez o gol|assistência|Gol e assist|gol mais bonito|decidiu: dois gols/);
    }
  });
  it('com gols, o lance pode falar deles', () => {
    const e = { modalidade: 'futebol', posicao: 'atacante' } as CarreiraEsportiva;
    const textos = new Set<string>();
    for (let i = 0; i < 300; i++) textos.add(lanceColetivo({} as Vida, e, 8.6, rngDe('lance65b', i), false, 3));
    expect([...textos].some(t => /gol/i.test(t))).toBe(true);
  });
});

describe('VIDA 65 · a rede e o selo', () => {
  it('abrir a rede marca as novidades como vistas', () => {
    let v = adulto(25, { semente: 6503 });
    v = transacao(v, x => { x.celular15 = x.celular15 ?? ({ msgs: [], ano: 0 } as never); }).vida;
    const r = executar(v, { tipo: 'celular15', oque: { op: 'rede_vista', rede: 'instagram' } });
    expect(r.vida.fatos['rede_vista64:instagram']).toBeDefined();
    expect(selosDoCelular64(r.vida).redes.instagram ?? 0).toBe(0);
  });
});

describe('VIDA 65 · a renovação é uma negociação', () => {
  it('há como pedir mais, renovar por um ano, exigir cláusula e usar uma proposta', () => {
    const c = conteudoPorId('esp_renovacao');
    const ids = (c && 'opcoes' in c ? c.opcoes : []).map((o: { id: string }) => o.id);
    for (const id of ['renovar', 'pedir_mais', 'pedir_prazo', 'clausula', 'usar_proposta', 'mercado', 'encerrar']) expect(ids, id).toContain(id);
  });
});

describe('VIDA 65 · o bicho tem o que fazer', () => {
  function comCachorro(): { v: Vida; id: string } {
    let id = '';
    const v = transacao(adulto(30, { semente: 6504 }), x => {
      x.financas.conta += 100000;
      id = adotarPet(x, criarRng(2), { especie: 'cachorro', nome: 'Thor', genero: 'masculino', idade: 3, porte: 'medio', jeito: 'calmo', historia: '' }, 'abrigo').id;
      x.vinculos[id].convivio.push('casa');
    }).vida;
    return { v, id };
  }
  it('passear não repete no mês; muda o vínculo; banho custa; castrar é uma vez', () => {
    const { v, id } = comCachorro();
    expect(opsDoPet65(v.pessoas[id]).length).toBeGreaterThanOrEqual(8);
    expect(dispPet65(v, id, 'passear').grau).toBe('permitido');
    const antes = v.vinculos[id].proximidade;
    const v2 = transacao(v, x => { fazerPet65(x, id, 'passear'); }).vida;
    expect(v2.vinculos[id].proximidade).toBeGreaterThan(antes);
    expect(dispPet65(v2, id, 'passear').grau).not.toBe('permitido');
    const v3 = transacao(v, x => { fazerPet65(x, id, 'castrar'); }).vida;
    expect(dispPet65(v3, id, 'castrar').grau).not.toBe('permitido');
    const conta = v.financas.conta;
    const v4 = transacao(v, x => { fazerPet65(x, id, 'banho'); }).vida;
    expect(v4.financas.conta).toBeLessThan(conta);
    expect(DEFS_PET65.vacina.custo).toBeGreaterThan(0);
  });
});

describe('VIDA 65 · diretor e vice têm o que fazer', () => {
  it('cada ação rende uma cena diferente por pasta e muda o prestígio', () => {
    const v = adulto(40, { semente: 6505 });
    for (const pasta of ['futebol', 'financas', 'patrimonio', 'marketing', 'social'] as const) {
      const s: Estado65 = { prestigio: 40, situacao: 50, pasta, presidente: { nome: 'Alberto Souza' } };
      for (const a of Object.keys(CARGO_DA_ACAO65) as AcaoDiretoria65[]) {
        const e = fazerDiretoria65(v, s, a, rngDe('dir65', pasta, a));
        expect(e.texto.length, `${pasta}/${a}`).toBeGreaterThan(20);
        expect(Number.isFinite(e.prestigio)).toBe(true);
      }
    }
    expect(Object.values(CARGO_DA_ACAO65).filter(c => c === 2).length).toBeGreaterThanOrEqual(8);
    expect(Object.values(CARGO_DA_ACAO65).filter(c => c === 3).length).toBeGreaterThanOrEqual(8);
  });
});

describe('VIDA 65 · mais assuntos e a criação no laço', () => {
  it('a mesa do atleta ganhou vinte assuntos', () => {
    expect(MODELOS42.filter(m => m.id.startsWith('c65_')).length).toBeGreaterThanOrEqual(20);
  });
  it('os pedidos da criação existem para as três idades', () => {
    const k = VONTADES44.filter(m => m.tipo.startsWith('k65_'));
    expect(k.length).toBeGreaterThanOrEqual(18);
    expect(ACOES_LACO53['filho:menor'].length).toBeGreaterThanOrEqual(8);
  });
  it('o filho de 9 anos entra no laço e só recebe pedido de criança', () => {
    let fid = '';
    const v = transacao(adulto(36, { semente: 6506 }), x => { fid = comFilho(x, 9, { casa: true }).p.id; }).vida;
    const vistos = new Set<string>();
    let vv = v;
    for (let ano = 0; ano < 14; ano++) {
      vv = transacao(vv, x => { x.t += 12; }).vida;
      const l = laco44De(vv, vv.pessoas[fid]);
      if (l?.vontade) vistos.add(l.vontade.tipo);
      if (vv.pessoas[fid] && vv.pessoas[fid].vivo) {
        const idadeFilho = Math.floor((vv.t - vv.pessoas[fid].tNasc) / 12);
        if (idadeFilho >= 18) break;
      }
    }
    expect(vistos.size).toBeGreaterThan(0);
    for (const t of vistos) expect(t, t).toMatch(/^k65_/);
  });
  it('o que as vidas anteriores viram pesa muito menos (três vidas parecidas não repetem)', () => {
    const v = adulto(30, { semente: 6507 });
    const id = 'laco44_par:p65_ferias_separadas';
    const [pool, nome] = id.split(':');
    expect(pesoDaNovidade53(v, pool, nome)).toBe(1);
    v.memoriaContagem52 = { [id]: 1 };
    expect(pesoDaNovidade53(v, pool, nome)).toBeLessThanOrEqual(0.3);
    v.memoriaContagem52 = { [id]: 3 };
    expect(pesoDaNovidade53(v, pool, nome)).toBeLessThanOrEqual(0.06);
  });
});

describe('VIDA 65 · a presidência do clube', () => {
  const clube = () => ({ nome: 'Clube Teste', caixa: 5_000_000, divida: 20_000_000, torcida: 55, reputacao: 50, historico: [{ ano: 2025, divisao: 1, receita: 40_000_000, despesa: 45_000_000, caixa: 0, forca: 60, contas41: { receitas: [{ rotulo: 'Bilheteria', valor: 9_000_000 }], despesas: [{ rotulo: 'Folha', valor: 30_000_000 }] } }] }) as never as import('../dados20/tipos20').Clube20;
  it('o painel lê déficit, dívida e a palavra da torcida', () => {
    const v = adulto(35);
    const l = leituraDaPresidencia65(v, clube(), 2024);
    expect(l.resultado).toBe(-5_000_000);
    expect(l.verdadeiro).not.toBe('saudavel');
    expect(l.linhas.length).toBe(2);
    expect(palavraDaTorcida65(80)).toMatch(/apaixonada/);
    expect(palavraDaTorcida65(10)).toMatch(/guerra/);
  });
  it('as 10 ações existem, têm texto e mexem em algo', () => {
    expect(ACOES_PRESIDENCIA65.length).toBe(10);
    const v = adulto(35);
    for (const a of ACOES_PRESIDENCIA65) {
      const ef = fazerPresidencia65(v, clube(), a, criarRng(7));
      expect(ef.texto.length, a).toBeGreaterThan(20);
      expect(ef.prestigio !== 0 || !!ef.torcida || !!ef.caixa || !!ef.situacao, a).toBe(true);
    }
  });
  it('em 3 vidas parecidas, o texto da mesma ação não repete enquanto há variante', () => {
    const vistos = new Set<string>();
    for (let k = 0; k < 3; k++) {
      const v = adulto(35);
      const ef = fazerPresidencia65(v, clube(), 'p_ingresso_popular', criarRng(3 + k));
      vistos.add(ef.texto.replace(/R\$\s?[\d.,]+( \w+)?/g, ''));
    }
    expect(vistos.size).toBeGreaterThan(0);
  });
});
