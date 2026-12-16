/**
 * VIDA 55 · bloco 8 (a política) e a época dos textos: o calendário brasileiro de verdade, o "não" que vale, o partido
 * clandestino com desfecho, o legado em fatos e as frases que não existiam no ano.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova } from './ajuda';
import { tiposDeEleicao } from '../sistemas/politica';
import { anoDeEleicaoMunicipal41 } from '../v41/politica/partido41';
import { efeitosDoLegado55 } from '../v14/politica/politica14';
import { educacaoDaVida } from '../mundo/vida';
import { cidadeJaExiste55 } from '../dados/lugares';
import { rotinaDoAno } from '../sistemas/fechamento';
import { anacronismosNoTexto, textoDaEpoca } from '../eras/base/anacronismos';

beforeAll(async () => { await carregarMundo(); });
const em = (ano: number, nasc = ano - 20) => { const v = nova({ semente: 55, municipioId: 'sao-paulo-sp', ano: nasc, era: true }); v.t = ano * 12 + 5; return v; };

describe('o calendário eleitoral do Brasil', () => {
  it('não há eleição no Estado Novo nem municipal em 1980; há em 1982 e em 1988', () => {
    for (let a = 1937; a <= 1944; a++) expect(tiposDeEleicao(a, 'BR'), String(a)).toEqual([]);
    expect(tiposDeEleicao(1980, 'BR')).not.toContain('municipal');
    expect(tiposDeEleicao(1984, 'BR')).not.toContain('municipal');
    expect(tiposDeEleicao(1982, 'BR')).toContain('municipal');
    expect(tiposDeEleicao(1988, 'BR')).toContain('municipal');
    expect(tiposDeEleicao(2028, 'BR')).toEqual(['municipal']);
  });
  it('o partido que você fundou segue o mesmo calendário', () => {
    expect(anoDeEleicaoMunicipal41(1980)).toBe(false);
    expect(anoDeEleicaoMunicipal41(1982)).toBe(true);
  });
});

describe('o legado diz o que mudou', () => {
  it('em fatos, e nada quando nada mudou', () => {
    expect(efeitosDoLegado55({ economia: 4, populacao: -3, instituicoes: 0, divida: 12 })).toBe('a economia melhorou, a vida nos bairros piorou e a dívida subiu');
    expect(efeitosDoLegado55({ economia: 0, populacao: 1, instituicoes: -1, divida: 2 })).toBe('');
  });
});

describe('a época nas palavras', () => {
  it('a entrada na universidade é a de cada tempo', () => {
    expect(educacaoDaVida(em(1962)).exame.nome).toBe('vestibular');
    expect(educacaoDaVida(em(1962)).credito?.nome).toBeUndefined();
    expect(educacaoDaVida(em(2015)).exame.nome).toBe('ENEM');
  });
  it('a frase de hoje vira a da época', () => {
    for (const [ano, txt] of [[1962, 'Fez o ENEM de novo.'], [1984, 'Maria mandou: "oi" Com emoji, mas era sério.'], [1969, 'A escola tem vagas de jovem aprendiz.'], [1951, 'A fatura do cartão chegou e o nome foi para o cadastro de devedores.']] as const)
      expect(anacronismosNoTexto(textoDaEpoca(em(ano), txt), ano, 'BR'), `${ano}: ${textoDaEpoca(em(ano), txt)}`).toEqual([]);
  });
  it('ninguém se muda para Brasília antes de abril de 1960', () => {
    expect(cidadeJaExiste55('brasilia-df', 1945 * 12)).toBe(false);
    expect(cidadeJaExiste55('brasilia-df', 1961 * 12)).toBe(true);
  });
  it('o choque de horário diz o que bateu com o quê', () => {
    const v = em(1990);
    v.evolucao = [{ t: v.t, rotina: { faixa: 'ocupada', estresse: 20, conflitos: 1, bateu55: 'Coral e trabalho no mesmo horário.' } }] as never;
    expect(rotinaDoAno(v)!.linhas.join(' ')).toContain('Coral e trabalho');
  });
});
