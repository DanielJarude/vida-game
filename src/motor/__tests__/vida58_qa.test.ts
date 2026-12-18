/**
 * VIDA 58 · as vidas de teste (docs/vida58-qa): só grava quando pedido (VIDA_QA=1), para não reescrever os arquivos a
 * cada bateria. Importar pelo menu do jogo, ou pôr no espaço de save pelo roteiro de capturas.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { adulto, comFilho, comParceiro } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import type { Decisao } from '../conteudo/base';
import { extratoAberto } from '../sistemas/extrato';
import { faixaDaCasa58 } from '../sistemas/posse58';
import { casoAberto57, dispEstrada57, fazerEstrada57, fretesDoAno57, pesados57, temCat57, type OpEstrada57 } from '../v57/estrada/estrada57';
import type { Vida } from '../tipos';

const gravar = (n: string, v: Vida) => { delete (v as { fila?: unknown }).fila; writeFileSync(`docs/vida58-qa/vida58-${n}.json`, JSON.stringify(v)); };
const E = (o: Record<string, unknown>) => ({ o: 'estrada57', ...o }) as OpEstrada57;

describe('VIDA 58 · vidas de teste', () => {
  it.skipIf(!process.env.VIDA_QA)('grava as vidas', () => {
    // 1. O milionário de renda baixa: a casa rica no padrão modesto, quem vive com ele trabalhando por pouco e a filha
    //    de 17 que disse que não quer faculdade. A conversa do futuro dela está ABERTA na tela.
    const rico = (aberta: 'fil58_futuro' | 'par58_trabalho' | 'casa58_padrao') => transacao(adulto(52, { semente: 5821, genero: 'masculino' }), x => {
      x.momento = null; x.ocorrencias = [];
      x.trabalho.atual = undefined; x.financas.dividas = []; x.financas.conta = 28_000_000; x.financas.estilo = 'modesto'; x.financas.negativado = false;
      for (const vin of Object.values(x.vinculos)) if (['filho', 'neto', 'enteado'].includes(vin.parentesco ?? '')) { const p = x.pessoas[vin.pessoaId]; if (p) p.vivo = false; }
      const par = comParceiro(x, { genero: 'feminino' }); par.p.renda = 3200; par.p.ocupacao = 'auxiliar administrativa';
      const f = comFilho(x, 17, { casa: true, genero: 'feminino', outroId: par.p.id });
      f.p.vida!.escolaridade = 'medio'; x.fatos[`concluiu_medio_${f.p.id}`] = x.t;
      x.fatos[`fil_quer_${f.p.id}`] = 0; x.fatos[`fil58_conversa_${f.p.id}`] = x.t;
      expect(faixaDaCasa58(x)).toBeGreaterThanOrEqual(3);
      const d = conteudoPorId(aberta) as Decisao;
      const ctx = preparar(d, x, criarRng(3));
      expect(ctx, aberta).not.toBeNull();
      abrirDecisao(x, d, ctx!);
      expect((x.momento as Vida['momento'])?.situacaoId).toBe(aberta);
    }).vida;
    gravar('milionario-filha', rico('fil58_futuro'));
    gravar('milionario-conjuge', rico('par58_trabalho'));
    gravar('milionario-padrao', rico('casa58_padrao'));

    // 2. A caminhoneira aos 23: carteira C, um toco, fretes feitos no ano (todos com linha no extrato) e sem salário.
    let c = transacao(adulto(23, { semente: 5831, municipioId: 'goiania-go', genero: 'feminino' }), x => {
      x.momento = null;
      if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh');
      x.fatos['cnh57_t'] = x.t - 60; x.trabalho.atual = undefined; x.financas.conta = 420000; x.financas.negativado = false; x.mente.cognicao = 99; x.mente.estresse = 10;
    }).vida;
    const faz = (o: OpEstrada57) => { c = transacao(c, x => { expect(dispEstrada57(x, o).grau, dispEstrada57(x, o).motivo).toBe('permitido'); fazerEstrada57(x, o); }).vida; };
    for (let k = 0; k < 12 && !temCat57(c, 'C'); k++) { faz(E({ acao: 'tirar', cat: 'C' })); c = transacao(c, x => { x.t += 1; }).vida; }
    faz(E({ acao: 'comprar', modelo: 'toco', idade: 6 }));
    for (let k = 0; k < 4; k++) {
      const p = pesados57(c)[0];
      if (!p || p.quebrado) break;
      const f = fretesDoAno57(c, p)[k % 3];
      if (!f || dispEstrada57(c, E({ acao: 'frete', id: f.id })).grau !== 'permitido') break;
      faz(E({ acao: 'frete', id: f.id }));
      const caso = casoAberto57(c);
      if (caso) faz(E({ acao: 'caso', saida: caso.caso.o[0].id }));
    }
    console.log(`[VIDA 58 · QA] caminhoneira: extrato com ${extratoAberto(c).linhas.length} linhas: ${extratoAberto(c).linhas.map(l => l.rotulo).join(' | ')}`);
    gravar('caminhoneira', c);
  }, 900000);
});
