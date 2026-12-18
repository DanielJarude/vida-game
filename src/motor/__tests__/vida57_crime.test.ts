/**
 * VIDA 57 · fase 17: crime com consequência longa. A ficha visível, a pena com início e fim, a condicional, os portões
 * que fecham e reabrem com a data, quem dá uma chance, a tela final, e dez anos depois da prisão.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto, comParente } from './cenarios';
import { viver } from './ajuda';
import { transacao } from '../nucleo';
import { anoDe } from '../tempo';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import type { Vida } from '../tipos';
import { ocupacao } from '../dados/ocupacoes';
import { elegibilidade } from '../sistemas/trabalho';
import { trajetoriasDaVida } from '../sistemas/legado';
import { perfilDaVida } from '../sistemas/tribunal';
import { garantirCrenca14 } from '../v14/crencas/crencas';
import { chanceDoVisto57, portaDaViagem57 } from '../v57/viagem/viagem57';
import { anoDaReabilitacao57, casoDaCondicional57, chanceDeSerPego57, chances57, fichaAtiva57, fichaVisivel57, naCondicional57, penaEmNumeros57, portoesDaFicha57, temTornozeleira57, trajetoriaDaFicha57, viradaDoCrime57 } from '../v57/crime/ficha57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'crime57', ...op } } as unknown as Acao);
const virar = (v: Vida, anos = 1) => com(v, y => { for (let k = 0; k < anos; k++) { y.t += 12; viradaDoCrime57(y); } });
const BASE = adulto(30, { semente: 6041 });
type J = NonNullable<Vida['justica']>;
/** Quem saiu da cela há `meses`, depois de `anos` de pena, sem trabalho. */
function egresso(anos = 3, meses = 1, fn?: (x: Vida) => void): Vida {
  return com(BASE, x => {
    x.crime57 = undefined; x.fe57 = undefined; x.momento = null;
    x.justica = { antecedentes: [{ t: x.t - meses - anos * 12, categoria: 'fraude', desfecho: 'prisao', anos }], tSaida: x.t - meses } as J;
    (x.trabalho as unknown as { atual?: unknown }).atual = undefined; x.trabalho.aposentadoria = undefined;
    x.financas.conta = 3000; x.mente.felicidade = 50; x.mente.estresse = 50;
    fn?.(x);
  });
}

describe('VIDA 57 · a ficha visível e a pena com número', () => {
  it('a ficha diz o que consta, a pena, e a partir de que ano pode sair de circulação', () => {
    const v = egresso(3, 6, x => { x.justica!.antecedentes.unshift({ t: x.t - 200, categoria: 'fraude', desfecho: 'absolvicao' }); });
    const anos = perfilDaVida(v).reabilitacaoAnos;
    const pode = anoDe(v.justica!.tSaida! + anos * 12);
    expect(anoDaReabilitacao57(v)).toBe(pode);
    expect(fichaAtiva57(v)).toBe(true);
    const f = fichaVisivel57(v);
    expect(f[0]).toMatchObject({ desfecho: 'absolvição', situacao: 'Não pesa: foi absolvição.', pesa: false });
    expect(f[1]).toMatchObject({ desfecho: 'prisão', pena: '3 anos', pesa: true, situacao: `Pesa. A reabilitação pode ser pedida a partir de ${pode}.` });
    expect(f[1].crime.length).toBeGreaterThan(3);
    const limpo = com(v, x => { x.justica!.antecedentes[1].reabilitado = x.t; });
    expect(fichaAtiva57(limpo)).toBe(false);
    expect(fichaVisivel57(limpo)[1]).toMatchObject({ pesa: false, situacao: `Saiu de circulação em ${anoDe(limpo.t)} (reabilitação).` });
    expect(portoesDaFicha57(limpo)).toEqual([]);
  });

  it('a pena tem número: quanto é, quando começou, quando termina, quanto falta (item 119)', () => {
    const preso = com(BASE, x => { x.justica = { antecedentes: [{ t: x.t - 14, categoria: 'fraude', desfecho: 'prisao', anos: 3 }], prisao: { tInicio: x.t - 14, tFim: x.t + 22, regime: 'fechado', penaMeses: 36, remidos: 2 } } as J; });
    const p = penaEmNumeros57(preso)!;
    expect(p).toMatchObject({ tipo: 'prisao', regime: 'regime fechado', inicio: preso.t - 14, fim: preso.t + 22, total: 36, cumpridos: 14, faltam: 22, remidos: 2 });
    expect(p.texto).toMatch(/^Pena de 3 anos, em regime fechado\. Começou em \d{2}\/\d{4} e, pela conta de hoje, termina em \d{2}\/\d{4}\. Cumpridos: 1 ano e 2 meses\. Faltam: 1 ano e 10 meses\. Já descontados pelo trabalho e pelo estudo: 2 meses\.$/);
    expect(p.texto).not.toContain('—');
    // Sem a pena da sentença guardada (save antigo), a conta sai das datas.
    const antigo = com(preso, x => { delete x.justica!.prisao!.penaMeses; delete x.justica!.prisao!.remidos; });
    expect(penaEmNumeros57(antigo)!.total).toBe(36);
    const alt = com(BASE, x => { x.justica = { antecedentes: [{ t: x.t - 6, categoria: 'fraude', desfecho: 'alternativa' }], alternativa: { tFim: x.t + 18 } } as J; });
    expect(penaEmNumeros57(alt)).toMatchObject({ tipo: 'alternativa', cumpridos: 6, faltam: 18 });
    expect(penaEmNumeros57(alt)!.texto).toMatch(/^Pena alternativa \(prestação de serviços\) até \d{2}\/\d{4}\. Faltam: 1 ano e 6 meses\.$/);
    expect(penaEmNumeros57(BASE)).toBeUndefined();
  });
});

describe('VIDA 57 · os portões fecham e reabrem com a data', () => {
  it('o cargo que pede ficha limpa fecha com a data dita, e reabre com a reabilitação', () => {
    const v = egresso(3, 6);
    const oc = ocupacao('policial_penal');
    const fechado = elegibilidade(v, oc);
    expect(fechado.motivo).toBe(`A investigação social pede ficha limpa: os antecedentes fecham esta porta até a reabilitação, que pode ser pedida a partir de ${anoDaReabilitacao57(v)}.`);
    const reabilitado = com(v, x => { x.justica!.antecedentes[0].reabilitado = x.t; });
    expect(elegibilidade(reabilitado, oc).motivo ?? '').not.toMatch(/ficha limpa/);
    const portoes = portoesDaFicha57(v);
    expect(portoes.map(p => p.o)).toEqual(['Cargo público e carreira de farda', 'Vaga com carteira', 'Visto para viajar', 'Guarda dos filhos']);
    expect(portoes[0].ate).toBe(`a reabilitação, que pode ser pedida a partir de ${anoDaReabilitacao57(v)}`);
    expect(portoes[1].texto).toMatch(/^A entrevista pergunta, e a ficha tira \d+ pontos da chance de cada contratação\.$/);
    expect(portoes[1].ate).toBe(`pesa menos a partir de ${anoDe(v.justica!.tSaida! + 36)}, e menos ainda a partir de ${anoDe(v.justica!.tSaida! + 96)}`);
  });

  it('o visto fica mais difícil com a ficha, e volta ao normal com a reabilitação', () => {
    const v = egresso(3, 6, x => { x.trabalho.atual = { ocupacaoId: 'operador_producao', empregador: 'Fábrica', contrato: 'clt', salario: 2200, tInicio: x.t - 3, desempenho: 60, carga: 'integral', municipioId: x.moradia.municipioId } as never; });
    const limpo = com(v, x => { x.justica!.antecedentes[0].reabilitado = x.t; });
    expect(chanceDoVisto57(limpo) - chanceDoVisto57(v)).toBeCloseTo(0.25, 5);
  });
});

describe('VIDA 57 · a condicional', () => {
  it('a saída abre a condicional (um terço da pena, entre dois e quatro anos), com as regras ditas e sem viagem', () => {
    const tres = virar(egresso(3, 1));
    expect(tres.crime57!.condicional).toMatchObject({ desde: tres.justica!.tSaida, ate: tres.justica!.tSaida! + 24, faltas: 0 });
    const nove = virar(egresso(9, 1));
    expect(nove.crime57!.condicional!.ate - nove.crime57!.condicional!.desde).toBe(36);
    expect((c => c.ate - c.desde)(virar(egresso(20, 1)).crime57!.condicional!)).toBe(48);
    expect(naCondicional57(nove)).toBe(true);
    expect(nove.biografia.some(e => /^Saiu da cela para a condicional com tornozeleira, até \d{2}\/\d{4}: em casa às dez, apresentação todo mês, nenhuma viagem\.$/.test(e.texto))).toBe(true);
    expect(portaDaViagem57(nove)).toMatch(/^Na condicional não se sai da comarca: viagem só a partir de \d{2}\/\d{4}\.$/);
    expect(portoesDaFicha57(nove)[0]).toMatchObject({ o: 'Viajar', estado: 'fechado' });
    // A mesma saída não abre duas condicionais; quem saiu há muito tempo não entra em nenhuma.
    expect(virar(nove).biografia.filter(e => /^Saiu da cela para/.test(e.texto)).length).toBe(1);
    expect(virar(egresso(3, 40)).crime57?.condicional).toBeUndefined();
    // A tornozeleira é de 2010 para cá no Brasil; antes, livramento condicional e fórum.
    expect(temTornozeleira57(nove, 2009)).toBe(false);
    expect(temTornozeleira57(nove, 2010)).toBe(true);
  });

  it('cada ano traz uma regra para cumprir ou não, com o risco dito; cumprir até o fim tira a tornozeleira', () => {
    const v = virar(egresso(9, 1));
    const m = casoDaCondicional57(v)!;
    expect(m.tipo).toBe('festa');
    expect(m.saidas.map(s => s.id)).toEqual(['cumprir', 'descumprir']);
    expect(m.saidas[1].efeito).toBe('Humor +5. 60 em cada 100 vezes o fórum fica sabendo, e são seis meses de volta à cela.');
    const cumpriu = executar(v, P({ acao: 'condicional', saida: 'cumprir' })).vida;
    expect(cumpriu.mente.felicidade).toBe(51);
    expect(casoDaCondicional57(cumpriu)).toBeUndefined();
    const ano2 = virar(cumpriu);
    expect(casoDaCondicional57(ano2)!.tipo).toBe('bico');
    const fim = virar(executar(ano2, P({ acao: 'condicional', saida: 'cumprir' })).vida, 2);
    expect(fim.crime57!.condicional).toBeUndefined();
    expect(fim.crime57!.passadas).toMatchObject([{ como: 'cumprida' }]);
    expect(fim.biografia.some(e => e.texto === 'A condicional acabou, sem uma falta. Tiraram a tornozeleira.')).toBe(true);
    expect(portaDaViagem57(fim)).toBeUndefined();
    expect(disponibilidade(fim, P({ acao: 'condicional', saida: 'cumprir' })).grau).toBe('impossivel');
  });

  it('descumprir dá o que prometeu, e 6 em cada 10 vezes devolve à cela por seis meses (200 vidas)', () => {
    let pegos = 0;
    for (let s = 0; s < 200; s++) {
      const v = com(virar(egresso(9, 1, x => { x.id = `cond${s}`; })), x => { x.crime57!.condicional!.caso = { tipo: 'bico', t: x.t }; });
      const r = executar(v, P({ acao: 'condicional', saida: 'descumprir' })).vida;
      expect(r.financas.conta).toBe(v.financas.conta + 2400);
      if (r.justica!.prisao) {
        pegos++;
        expect(r.justica!.prisao).toMatchObject({ tFim: r.t + 6, regime: 'fechado' });
        expect(r.crime57!.condicional).toBeUndefined();
        expect(r.crime57!.passadas).toMatchObject([{ como: 'quebrada' }]);
        expect(penaEmNumeros57(r)!.faltam).toBe(6);
      } else expect(r.crime57!.condicional!.faltas).toBe(1);
    }
    console.log(`[VIDA 57 · crime] descumprir a condicional com tornozeleira: pego em ${pegos} de 200`);
    expect(chanceDeSerPego57(egresso())).toBe(0.6);
    expect(pegos).toBeGreaterThan(95);
    expect(pegos).toBeLessThan(145);
  });
});

describe('VIDA 57 · quem dá uma chance', () => {
  it('a cooperativa abre para qualquer um; a comunidade pede um ano de frequência; o parente pede proximidade', () => {
    const v = egresso(3, 20);
    const c = chances57(v);
    expect(c.map(q => q.quem)).toEqual(['comunidade', 'parente', 'cooperativa']);
    expect(c[0].veredito.motivo).toBe('Pede um ano de frequência na comunidade; você tem 0.');
    expect(c[2].veredito.grau).toBe('permitido');
    const comFe = com(v, x => { const e = garantirCrenca14(x); e.atual = 'evangelica'; e.pratica = 'regular'; x.rotinas.push({ id: 'igreja', tInicio: x.t, nivel: 1 }); x.fe57 = { crenca: 'evangelica', anos: 2 }; });
    expect(chances57(comFe)[0].veredito.grau).toBe('permitido');
    const comTio = com(v, x => { for (const q of Object.values(x.vinculos)) q.proximidade = Math.min(q.proximidade, 40); const t = comParente(x, 'tio', 50, 'masculino', 70); t.p.renda = 3000; });
    expect(chances57(comTio)[1].veredito.grau).toBe('permitido');
    expect(chances57(comTio)[1].nome).toMatch(/, da família$/);
    // Quem tem trabalho, ou não tem ficha, não vê isto.
    expect(chances57(com(v, x => { x.justica!.antecedentes[0].reabilitado = x.t; }))).toEqual([]);
    expect(disponibilidade(BASE, P({ acao: 'chance', quem: 'cooperativa' })).grau).toBe('impossivel');
  });

  it('a cooperativa emprega 6 em cada 10 (200 vidas), um pedido por ano, e a história diz quem deu a chance', () => {
    let deu = 0;
    for (let s = 0; s < 200; s++) {
      const v = egresso(3, 20, x => { x.id = `chance${s}`; });
      const r = executar(v, P({ acao: 'chance', quem: 'cooperativa' })).vida;
      expect(r.crime57!.chances!.length).toBe(1);
      if (r.trabalho.atual) { deu++; expect(r.trabalho.atual.ocupacaoId).toBe('catador'); expect(r.biografia.some(e => e.texto === 'A cooperativa abriu lugar para você: com a ficha que você tem, foi quem deu uma chance.')).toBe(true); }
      else expect(disponibilidade(r, P({ acao: 'chance', quem: 'cooperativa' })).motivo).toBe('Você já pediu este ano. No ano que vem dá para pedir de novo.');
    }
    console.log(`[VIDA 57 · crime] a cooperativa deu emprego a ${deu} de 200`);
    expect(deu).toBeGreaterThan(95);
    expect(deu).toBeLessThan(145);
  });
});

describe('VIDA 57 · a tela final reconhece a ficha', () => {
  it('quem foi condenado tem a ficha entre as trajetórias da vida, com ou sem carreira no crime', () => {
    const v = com(egresso(3, 60), x => { x.crime57 = { passadas: [{ de: 2060, ate: 2061, como: 'cumprida' }], chances: [{ ano: 2062, quem: 'cooperativa', deu: true }] }; });
    const t = trajetoriaDaFicha57(v)!;
    expect(t).toMatchObject({ id: 'ficha57', area: 'crime', titulo: 'A ficha', ativa: true });
    expect(t.resumo).toMatch(/^Condenad[oa] por .*, com 3 anos de prisão; a ficha nunca saiu de circulação\.$/);
    expect(t.realizacoes).toEqual(expect.arrayContaining(['3 anos de pena de prisão.', 'Cumpriu a condicional (2060 a 2061).', 'Recomeçou num emprego que alguém arrumou, sabendo da ficha.']));
    expect(trajetoriasDaVida(v).some(q => q.id === 'ficha57')).toBe(true);
    const reab = com(v, x => { x.justica!.antecedentes[0].reabilitado = x.t; });
    expect(trajetoriaDaFicha57(reab)!.resumo).toMatch(new RegExp(`reabilitad[oa] em ${anoDe(reab.t)}\\.$`));
    expect(trajetoriaDaFicha57(reab)!.ativa).toBe(false);
    expect(trajetoriaDaFicha57(BASE)).toBeUndefined();
    expect(trajetoriasDaVida(BASE).some(q => q.id === 'ficha57')).toBe(false);
  });
});

describe('VIDA 57 · dez anos depois da prisão', () => {
  it('10 vidas, 10 anos: pedindo uma chance todo ano sem trabalho, a maioria termina empregada', () => {
    let empregados = 0, comTrabalhoAlgumAno = 0, voltaram = 0, vivos = 0;
    for (let s = 0; s < 10; s++) {
      let x = egresso(4, 1, y => { y.id = `volta${s}`; });
      let teve = false;
      for (let k = 0; k < 10 && !x.morte; k++) {
        x = viver(x, 1);
        if (x.morte) break;
        const m = casoDaCondicional57(x);
        if (m) x = executar(x, P({ acao: 'condicional', saida: 'cumprir' })).vida;
        for (const q of chances57(x)) if (!x.trabalho.atual && q.veredito.grau === 'permitido') x = executar(x, P({ acao: 'chance', quem: q.quem })).vida;
        if (x.trabalho.atual) teve = true;
      }
      if (x.morte) continue;
      vivos++;
      if (x.trabalho.atual || x.caminhos.negocio) empregados++;
      if (teve) comTrabalhoAlgumAno++;
      if (x.justica?.prisao || (x.justica?.antecedentes.length ?? 0) > 1) voltaram++;
    }
    console.log(`[VIDA 57 · crime] dez anos depois da prisão, ${vivos} vidas: ${empregados} com trabalho no fim, ${comTrabalhoAlgumAno} tiveram trabalho em algum ano, ${voltaram} voltaram à Justiça`);
    expect(vivos).toBeGreaterThanOrEqual(6);
    expect(comTrabalhoAlgumAno).toBeGreaterThanOrEqual(Math.ceil(vivos * 0.7));
  }, 2400000);
});
