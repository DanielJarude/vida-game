/** VIDA 61 · vidas de teste (docs/vida61-qa): a aposentadoria com cada conversa ABERTA. Só grava com VIDA_QA=1. */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { adulto, comFilho, comNeto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import type { Decisao } from '../conteudo/base';
import type { Vida } from '../tipos';

const gravar = (n: string, v: Vida) => { delete (v as { fila?: unknown }).fila; writeFileSync(`docs/vida61-qa/vida61-${n}.json`, JSON.stringify(v)); };
const aposentado = (semente: number, meses: number, fn: (x: Vida) => void) => transacao(adulto(66, { semente, municipioId: 'recife-pe' }), x => {
  x.momento = null; x.ocorrencias = []; delete x.fatos['apos61_rotina']; delete x.fatos['apos61_conta'];
  x.trabalho.atual = undefined; x.financas.conta = 40000; x.financas.dividas = [];
  x.trabalho.historico = [{ ocupacaoId: 'analista', salario: 9000, inicio: x.t - 200, fim: x.t - meses, contrato: 'clt' } as never];
  x.trabalho.aposentadoria = { t: x.t - meses, beneficio: 3000 };
  fn(x);
}).vida;
const abrir = (v: Vida, id: string) => transacao(v, x => { const d = conteudoPorId(id) as Decisao; const ctx = preparar(d, x, criarRng(3)); expect(ctx, id).not.toBeNull(); abrirDecisao(x, d, ctx!); expect((x.momento as Vida['momento'])?.situacaoId).toBe(id); }).vida;

describe('VIDA 61 · vidas de teste', () => {
  it.skipIf(!process.env.VIDA_QA)('grava as vidas', () => {
    gravar('aposentado-vazio', abrir(aposentado(6151, 5, x => { for (const vin of Object.values(x.vinculos)) if (['filho', 'neto'].includes(vin.parentesco ?? '')) { const q = x.pessoas[vin.pessoaId]; if (q) q.vivo = false; } const f = comFilho(x, 38, { casa: false }); comNeto(x, f.p, 5); }), 'apos61_vazio'));
    gravar('aposentado-conta', abrir(aposentado(6152, 20, x => { x.financas.conta = 9000; }), 'apos61_conta'));
  });
});
