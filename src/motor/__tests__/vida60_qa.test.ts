/**
 * VIDA 60 · as vidas de teste (docs/vida60-qa): a casa rica com cada conversa da 59 ABERTA na tela, a empresa em crise, a
 * torcida com a briga contada e a seletiva de cada esporte. Só grava quando pedido (VIDA_QA=1). O que não abrir de
 * verdade (a conversa que não chega a abrir) derruba o teste: a vida de teste não pode dizer que abriu o que não abriu.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { adulto, comFilho, comParceiro } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import type { Decisao } from '../conteudo/base';
import { disponibilidade, executar, type Acao } from '../acoes';
import { CRISE59 } from '../sistemas/ganchos59';
import { sociosDaFamilia59 } from '../sistemas/familiaDaCasa59';
import { brigar41, s51De, t41De } from '../v41/torcida/torcida41';
import { abrirNegocio } from '../sistemas/negocio';
import { MODS, municipioIndice } from '../sistemas/oportunidades';
import type { Dominio, Vida } from '../tipos';

const gravar = (n: string, v: Vida) => { delete (v as { fila?: unknown }).fila; writeFileSync(`docs/vida60-qa/vida60-${n}.json`, JSON.stringify(v)); };
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const RICA = 60_000_000;

/** A casa rica: dinheiro, ninguém trabalhando por pouco, os filhos de antes fora. */
const rica = (semente: number, idadeDono: number, fn: (x: Vida) => void) => transacao(adulto(idadeDono, { semente, genero: 'masculino', municipioId: 'sao-paulo-sp' }), x => {
  x.momento = null; x.ocorrencias = [];
  x.trabalho.atual = undefined; x.caminhos.negocio = undefined; x.financas.dividas = []; x.financas.conta = RICA; x.financas.negativado = false;
  for (const vin of Object.values(x.vinculos)) if (['filho', 'neto', 'enteado'].includes(vin.parentesco ?? '')) { const p = x.pessoas[vin.pessoaId]; if (p) p.vivo = false; }
  fn(x);
}).vida;
const abrir = (v: Vida, id: string) => transacao(v, x => {
  const d = conteudoPorId(id) as Decisao;
  const ctx = preparar(d, x, criarRng(3));
  expect(ctx, `${id} deveria poder abrir`).not.toBeNull();
  abrirDecisao(x, d, ctx!);
  expect((x.momento as Vida['momento'])?.situacaoId, id).toBe(id);
}).vida;

describe('VIDA 60 · vidas de teste', () => {
  it.skipIf(!process.env.VIDA_QA)('grava as vidas', () => {
    // 1. A casa rica com cada conversa da família aberta.
    gravar('rica-escola', abrir(rica(6001, 40, x => { comParceiro(x, { genero: 'feminino' }); comFilho(x, 6, { casa: true, genero: 'feminino' }); }), 'fil59_escola'));
    gravar('rica-curso', abrir(rica(6002, 48, x => { const par = comParceiro(x, { genero: 'feminino' }); const f = comFilho(x, 16, { casa: true, genero: 'masculino', outroId: par.p.id }); f.p.vida!.escolaridade = 'medio'; }), 'fil59_curso'));
    gravar('rica-intercambio', abrir(rica(6003, 48, x => { const par = comParceiro(x, { genero: 'feminino' }); const f = comFilho(x, 16, { casa: true, genero: 'feminino', outroId: par.p.id }); f.p.vida!.escolaridade = 'medio'; f.p.vida!.aptidao = 0.4; }), 'fil59_intercambio'));
    gravar('rica-consultorio', abrir(rica(6004, 58, x => { const f = comFilho(x, 28, { casa: false, genero: 'feminino' }); f.p.formacao = 'Odontologia'; f.p.estudo = undefined; f.p.ocupacao = 'dentista'; f.p.renda = 4000; }), 'fil59_consultorio'));
    gravar('rica-conjuge-estuda', abrir(rica(6005, 40, x => { const par = comParceiro(x, { genero: 'feminino' }); par.p.formacao = undefined; par.p.estudo = undefined; if (par.p.vida) par.p.vida.escolaridade = 'medio'; par.p.renda = 3200; }), 'par59_estudo'));

    // 2. A empresa em crise (o painel com as quatro saídas), com alguém da família que pode entrar de sócio.
    const crise = transacao(adulto(40, { semente: 6010, municipioId: 'goiania-go' }), x => {
      x.momento = null; comParceiro(x, { genero: 'feminino' });
      x.trabalho.atual = undefined; x.financas.conta = 600000; x.financas.dividas = [];
      x.trabalho.experiencia['transporte'] = 60;
      abrirNegocio(x, criarRng(7), 'transportadora', { modo: 'guardado' });
      const n = x.caminhos.negocio!; n.tInicio = x.t - 12; n.caixa = 0; n.clientela = 30;
      x.financas.conta = -90000;
      expect(CRISE59.abrir!(x, n, 112600)).toBe(true);
      expect(sociosDaFamilia59(x).length).toBeGreaterThan(0);
    }).vida;
    gravar('crise', crise);

    // 3. A torcida: o diretor-vice com o rival em ódio alto, a briga perdida contada e o troco pedido.
    let t = transacao(adulto(30, { semente: 6020, municipioId: 'sao-paulo-sp' }), x => { x.momento = null; x.financas.conta = 900000; }).vida;
    t.t = 2016 * 12 + 3 + 0; t.eu.tNasc = t.t - 30 * 12;
    t = executar(t, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
    t = transacao(t, x => {
      const tor = x.torcida40!; tor.cargo = 4; tor.gestao = { caixa: 50000, socios: 4000, humor: 50, diretoria: 0, desde: x.t };
      const xx = t41De(x, tor); xx.rivais[0].odio = 75;
      // Uma briga de cada jeito para a lista: a emboscada deles (perdida), o confronto marcado e a confusão na saída.
      for (const tipo of ['emboscada_deles', 'saida', 'marcada'] as const) for (let k = 0; k < 6; k++) { const antes = xx.brigas60?.length ?? 0; brigar41(x, tor, xx.rivais[0], tipo !== 'saida', true, { tipo }); if (xx.brigas60![antes].vencedor === (tipo === 'emboscada_deles' ? 'eles' : 'nos')) break; }
      s51De(xx).flags['perdeu_briga'] = 2016;
    }).vida;
    gravar('torcida', t);

    // 4. A seletiva de cada esporte, aberta no primeiro momento do teste.
    for (const d of ['volei', 'natacao', 'lutas', 'atletismo'] as Dominio[]) {
      const s = transacao(adulto(15, { semente: 6030 + d.length, municipioId: 'sao-paulo-sp' }), x => {
        x.momento = null; x.ocorrencias = [];
        x.fatos['peneira_mod'] = MODS.indexOf(d); x.fatos['peneira_lugar'] = municipioIndice(x.moradia.municipioId);
        x.caminhos.processo = { tipo: 'peneira', dominio: d, municipioId: x.moradia.municipioId, bonus: 0, via: 'oportunidade', etapas: [], atual: 0, lugar: 'o clube da cidade' } as never;
        const dec = conteudoPorId('esp_peneira') as Decisao;
        const ctx = preparar(dec, x, criarRng(3));
        expect(ctx, `esp_peneira ${d}`).not.toBeNull();
        abrirDecisao(x, dec, ctx!);
      }).vida;
      gravar(`seletiva-${d}`, s);
    }
    expect(disponibilidade).toBeDefined();
  }, 900000);
});
