/**
 * VIDA 57 · fase 15: a cidade muda com você. O valor do imóvel segue o bairro (com o motivo dito), o que você fez fica
 * no mapa e continua lá, a cidade lembra, o time sobe e cai, e a volta depois de anos diz o que mudou.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import type { Imovel, Vida } from '../tipos';
import { CLUBES } from '../dados/clubes';
import { paisDaCidade } from '../dados/lugares';
import { processarImoveis } from '../sistemas/imoveis';
import { CHANCE_DO_BAIRRO57, FATOS_DO_BAIRRO57, aplicarFatoDoBairro57, marcaEmPalavras57, marcasDaCidade57, memoriaDaCidade57, oQueMudou57, porqueDoValor57, timeDaCidade57, viradaDaCidade57 } from '../v57/cidade/cidade57';

const com = (v: Vida, fn: (x: Vida) => void) => transacao(v, fn).vida;
const BASE = adulto(40, { semente: 6001 });
const casa = (v: Vida) => v.financas.bens.find(b => b.id === 'casa57') as Imovel;
function dono(fn?: (x: Vida) => void): Vida {
  return com(BASE, x => {
    x.cidade57 = undefined; x.momento = null;
    x.financas.bens = x.financas.bens.filter(b => b.tipo !== 'imovel');
    x.financas.bens.push({ id: 'casa57', tipo: 'imovel', modeloId: 'apto_1q', nome: 'apartamento de um quarto', valor: 200000, precoPago: 180000, tCompra: x.t - 96, municipioId: x.moradia.municipioId, estado: 80, indiceBairro: 1 } as Imovel);
    fn?.(x);
  });
}

describe('VIDA 57 · o bairro tem estado', () => {
  it('cada fato mexe no índice do bairro e no valor, e a história diz o motivo', () => {
    expect(FATOS_DO_BAIRRO57.map(f => f.id)).toEqual(['asfalto', 'metro', 'shopping', 'praca', 'escola', 'violencia', 'enchente', 'fabrica']);
    const metro = com(dono(), x => { aplicarFatoDoBairro57(x, casa(x), 'metro'); });
    expect(casa(metro).indiceBairro).toBe(1.12);
    expect(casa(metro).valor).toBe(212000);
    expect(metro.cidade57!.bairro).toEqual([{ ano: anoDe(metro.t), municipioId: metro.moradia.municipioId, bemId: 'casa57', fato: 'metro', pct: 0.12 }]);
    expect(metro.biografia.some(e => /abriu uma estação de metrô a três quadras\. O imóvel foi de R\$\s?200\.000 para R\$\s?212\.000, e deve subir mais/.test(e.texto))).toBe(true);
    const violencia = com(dono(), x => { aplicarFatoDoBairro57(x, casa(x), 'violencia'); });
    expect(casa(violencia).indiceBairro).toBe(0.91);
    expect(casa(violencia).valor).toBe(191000);
    expect(violencia.biografia.some(e => /o bairro ficou violento.*pode cair mais/.test(e.texto))).toBe(true);
  });

  it('o valor do imóvel segue o bairro: oito anos depois, a casa do metrô vale mais e a do bairro violento vale menos que a igual', () => {
    const oitoAnos = (v: Vida) => com(v, x => { for (let k = 0; k < 8; k++) { x.t += 12; casa(x).estado = 80; processarImoveis(x, rngDe('bairro', 'teste', k)); } });
    const igual = casa(oitoAnos(dono())).valor;
    const sobe = casa(oitoAnos(com(dono(), x => { aplicarFatoDoBairro57(x, casa(x), 'metro'); }))).valor;
    const desce = casa(oitoAnos(com(dono(), x => { aplicarFatoDoBairro57(x, casa(x), 'violencia'); }))).valor;
    console.log(`[VIDA 57 · cidade] oito anos depois: a casa igual ${igual}, a do metrô ${sobe}, a do bairro violento ${desce}`);
    expect(sobe).toBeGreaterThan(igual * 1.05);
    expect(desce).toBeLessThan(igual * 0.96);
  });

  it('a tela diz por que o imóvel vale o que vale (item 8): o que foi pago, o que o bairro fez, o estado, o valor de hoje', () => {
    const v = com(dono(), x => { aplicarFatoDoBairro57(x, casa(x), 'shopping'); x.t += 24; aplicarFatoDoBairro57(x, casa(x), 'enchente'); casa(x).estado = 25; });
    const linhas = porqueDoValor57(v, casa(v));
    expect(linhas[0]).toMatch(/^Comprado em \d{4} por R\$\s?180\.000\.$/);
    expect(linhas[1]).toMatch(/^\d{4}: inauguraram um shopping no bairro \(\+7% no bairro\)\.$/);
    expect(linhas[2]).toMatch(/^\d{4}: a rua alagou na chuva forte, e o bairro ficou com a fama \(−6% no bairro\)\.$/);
    expect(linhas[3]).toBe('O estado é ruim (25 de 100): é o que mais tira preço hoje.');
    expect(linhas[4]).toMatch(/^Hoje vale R\$/);
    expect(porqueDoValor57(v, { ...casa(v), herdado: true })[0]).toMatch(/^Herdado em/);
  });

  it('em 400 anos de imóvel o bairro muda perto de uma vez a cada dez; o metrô só chega a cidade grande, e uma vez só', () => {
    let fatos = 0; const vistos = new Set<string>();
    for (let s = 0; s < 20; s++) {
      const v = com(dono(), x => { x.id = `bairro${s}`; for (let k = 0; k < 20; k++) { x.t += 12; viradaDaCidade57(x); } });
      const es = v.cidade57!.bairro ?? [];
      fatos += es.length;
      for (let k = 0; k < es.length; k++) { vistos.add(es[k].fato); if (k) expect(es[k].fato).not.toBe(es[k - 1].fato); }
      expect(es.filter(e => e.fato === 'metro').length).toBeLessThanOrEqual(1);
      expect(porqueDoValor57(v, casa(v)).length).toBe(3 + es.length);
    }
    console.log(`[VIDA 57 · cidade] 400 anos de imóvel: ${fatos} fatos de bairro (${[...vistos].join(', ')})`);
    expect(CHANCE_DO_BAIRRO57).toBe(0.1);
    expect(fatos).toBeGreaterThan(20);
    expect(fatos).toBeLessThan(65);
    expect(FATOS_DO_BAIRRO57.find(f => f.id === 'metro')!.pode!(BASE.moradia.municipioId, 1960)).toBe(false);
    expect(FATOS_DO_BAIRRO57.find(f => f.id === 'shopping')!.pode!(BASE.moradia.municipioId, 1970)).toBe(false);
  });
});

describe('VIDA 57 · o que você fez fica no mapa', () => {
  it('o negócio e a sede entram no mapa; fechados, continuam lá com a data', () => {
    const aberto = com(dono(), x => {
      x.caminhos.negocio = { tipo: 'padaria', nome: 'Padaria Sol', ocupacaoId: 'dono_negocio', tInicio: x.t - 48, capital: 1, clientela: 50 } as never;
      viradaDaCidade57(x);
    });
    const ano0 = anoDe(aberto.t) - 4;
    expect(marcasDaCidade57(aberto)).toMatchObject([{ tipo: 'loja', nome: 'Padaria Sol', de: ano0 }]);
    expect(marcaEmPalavras57(marcasDaCidade57(aberto)[0])).toBe(`O seu negócio, Padaria Sol (desde ${ano0})`);
    const fechado = com(aberto, x => { for (let k = 0; k < 3; k++) { x.t += 12; viradaDaCidade57(x); } x.caminhos.negocio = undefined; x.t += 12; viradaDaCidade57(x); for (let k = 0; k < 10; k++) { x.t += 12; viradaDaCidade57(x); } });
    const m = marcasDaCidade57(fechado);
    expect(m.length).toBe(1);
    expect(m[0].ate).toBe(anoDe(aberto.t) + 4);
    expect(marcaEmPalavras57(m[0])).toBe(`Onde foi o seu negócio, Padaria Sol (${ano0} a ${anoDe(aberto.t) + 4})`);
    // Quem mudou de cidade não vê a marca de lá na cidade nova; ela continua na de antes.
    const mudou = com(fechado, x => { x.moradia.municipioId = 'curitiba-pr'; });
    expect(marcasDaCidade57(mudou)).toEqual([]);
    expect(marcasDaCidade57(mudou, fechado.moradia.municipioId).length).toBe(1);
  });

  it('a cidade lembra: a promessa de campanha cumprida vira marca, e a que venceu sem entrega fica na memória', () => {
    const v = com(dono(), x => {
      (x.caminhos as unknown as { politica: unknown }).politica = { ...(x.caminhos.politica ?? {}), promessas: [
        { id: 'p1', t: x.t - 60, texto: 'asfaltar o bairro do Limoeiro', origem: 'campanha', prazo: x.t - 12, cumprida: x.t - 24 },
        { id: 'p2', t: x.t - 60, texto: 'a creche da Vila Nova', origem: 'campanha', prazo: x.t - 12 },
        { id: 'p3', t: x.t - 60, texto: 'um favor ao vereador', origem: 'alianca', prazo: x.t - 12 }
      ] };
      viradaDaCidade57(x); x.t += 12; viradaDaCidade57(x);
    });
    expect(marcasDaCidade57(v).map(m => m.nome)).toEqual(['asfaltar o bairro do Limoeiro']);
    expect(marcaEmPalavras57(marcasDaCidade57(v)[0])).toMatch(/^asfaltar o bairro do Limoeiro \(entregue em \d{4}\)$/);
    expect(memoriaDaCidade57(v).map(m => m.texto)).toEqual(['Você prometeu em campanha e não entregou: a creche da Vila Nova.']);
    expect(v.biografia.filter(e => /promessa de campanha que ficou parada: a creche da Vila Nova/.test(e.texto)).length).toBe(1);
  });
});

describe('VIDA 57 · o time da cidade e a volta', () => {
  it('o time sobe e cai, e a cidade comenta (onde a tabela do país está viva)', () => {
    const clube = CLUBES.find(c => c.porte === 'tradicional' && timeDaCidade57(c.cidade)?.nome === c.nome)!;
    const pais = paisDaCidade(clube.cidade);
    // VIDA 58: o nível é o de `sistemas/ligas` (4 é a primeira divisão, 3 a segunda). O teste antigo usava o número ao contrário.
    const v = com(dono(), x => {
      x.moradia.municipioId = clube.cidade;
      (x.caminhos as unknown as { ligas: unknown }).ligas = { [pais]: { ano: anoDe(x.t) - 1, div: { [clube.nome]: 3 } } };
      viradaDaCidade57(x);
      x.t += 12; x.caminhos.ligas![pais].div[clube.nome] = 4; viradaDaCidade57(x);
      x.t += 12; viradaDaCidade57(x);
      x.t += 12; x.caminhos.ligas![pais].div[clube.nome] = 3; viradaDaCidade57(x);
    });
    expect(v.biografia.filter(e => e.texto.includes(`${clube.nome} subiu para a primeira divisão. A cidade parou para a festa.`)).length).toBe(1);
    expect(v.biografia.filter(e => e.texto.includes(`${clube.nome} caiu para a segunda divisão.`)).length).toBe(1);
    expect(memoriaDaCidade57(v).length).toBe(2);
    // Sem tabela viva, ninguém inventa resultado.
    const sem = com(dono(), x => { x.moradia.municipioId = clube.cidade; (x.caminhos as unknown as { ligas?: unknown }).ligas = undefined; for (let k = 0; k < 5; k++) { x.t += 12; viradaDaCidade57(x); } });
    expect(sem.cidade57!.time).toBeUndefined();
  });

  it('voltar depois de cinco anos ou mais: a história diz quantos anos e o que mudou; uma ausência curta não conta', () => {
    const natal = BASE.moradia.municipioId;
    const fora = (anos: number) => com(dono(), x => {
      x.caminhos.negocio = { tipo: 'padaria', nome: 'Padaria Sol', ocupacaoId: 'dono_negocio', tInicio: x.t - 48, capital: 1, clientela: 50 } as never;
      viradaDaCidade57(x);
      x.caminhos.negocio = undefined; x.moradia.municipioId = 'curitiba-pr';
      for (let k = 0; k < anos; k++) { x.t += 12; viradaDaCidade57(x); }
      x.moradia.municipioId = natal; x.t += 12; viradaDaCidade57(x);
    });
    const longa = fora(11);
    expect(longa.cidade57!.volta).toMatchObject({ municipioId: natal, fora: 12, ano: anoDe(longa.t) });
    const mudou = longa.cidade57!.volta!.mudou;
    expect(mudou.length).toBe(4);
    expect(mudou[3]).toBe('onde foi Padaria Sol, hoje é outra coisa');
    expect(new Set(mudou).size).toBe(mudou.length);
    expect(longa.biografia.some(e => /^Voltou a .* depois de 12 anos\. A cidade mudou: /.test(e.texto))).toBe(true);
    expect(fora(2).cidade57!.volta).toBeUndefined();
    expect(oQueMudou57(longa, natal, 25).length).toBe(5);
    expect(oQueMudou57(longa, natal, 6).length).toBe(3);
  });
});
