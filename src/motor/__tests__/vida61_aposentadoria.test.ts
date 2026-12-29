/** VIDA 61 · a aposentadoria como travessia: quando as duas conversas abrem e o que cada saída faz (o que o texto diz). */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { adulto, comFilho, comNeto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { abrirDecisao, conteudoPorId, preparar } from '../conteudo/motor';
import { executar } from '../acoes';
import type { Decisao } from '../conteudo/base';
import type { Vida } from '../tipos';

const aposentado = (semente: number, meses: number, fn?: (x: Vida) => void) => transacao(adulto(66, { semente }), x => {
  x.momento = null; x.ocorrencias = [];
  // `adulto` já viveu os anos antes (e pode ter se aposentado e escolhido sozinho): começamos limpos.
  delete x.fatos['apos61_rotina']; delete x.fatos['apos61_conta'];
  x.trabalho.atual = undefined; x.financas.conta = 10000; x.financas.dividas = [];
  x.trabalho.historico = [{ ocupacaoId: 'analista', salario: 9000, inicio: x.t - 200, fim: x.t - meses, contrato: 'clt' } as never];
  x.trabalho.aposentadoria = { t: x.t - meses, beneficio: 3000 };
  fn?.(x);
}).vida;
const pode = (v: Vida, id: string) => { const d = conteudoPorId(id) as Decisao; return preparar(d, v, criarRng(3)) !== null; };
const abre = (v: Vida, id: string) => transacao(v, x => { const d = conteudoPorId(id) as Decisao; const ctx = preparar(d, x, criarRng(3)); expect(ctx, id).not.toBeNull(); abrirDecisao(x, d, ctx!); }).vida;
const escolhe = (v: Vida, opcaoId: string) => executar(v, { tipo: 'decidir', opcaoId }).vida;

describe('VIDA 61 · a aposentadoria como travessia', () => {
  it('a conversa do vazio abre de 3 a 18 meses depois de aposentar, e só uma vez', () => {
    expect(pode(aposentado(6101, 1), 'apos61_vazio')).toBe(false);
    expect(pode(aposentado(6102, 5), 'apos61_vazio')).toBe(true);
    expect(pode(aposentado(6103, 30), 'apos61_vazio')).toBe(false);
    expect(pode(aposentado(6104, 5, x => { x.fatos['apos61_rotina'] = 1; }), 'apos61_vazio')).toBe(false);
    // Quem não se aposentou (os anos vividos antes podem ter aposentado sozinhos).
    const naAtiva = adulto(66, { semente: 6105 }); delete naAtiva.trabalho.aposentadoria;
    expect(pode(naAtiva, 'apos61_vazio')).toBe(false);
  });

  it('voluntariar sobe o ânimo 8; ficar em casa o derruba 5; viajar gasta o valor dito', () => {
    const v = aposentado(6110, 5, x => { x.mente.felicidade = 50; x.financas.conta = 100000; });
    const a = escolhe(abre(v, 'apos61_vazio'), 'voluntariar');
    expect(a.mente.felicidade).toBe(58); expect(a.fatos['apos61_rotina']).toBe(1);
    const b = escolhe(abre(v, 'apos61_vazio'), 'casa');
    expect(b.mente.felicidade).toBe(45); expect(b.fatos['apos61_rotina']).toBe(5);
    const c = escolhe(abre(v, 'apos61_vazio'), 'viajar');
    expect(c.financas.conta).toBeLessThan(v.financas.conta); expect(c.mente.felicidade).toBe(60);
  });

  it('cuidar dos netos só existe com neto pequeno; com ele, sobe a proximidade 5 e o estresse 4', () => {
    const sem = abre(aposentado(6120, 5), 'apos61_vazio');
    expect((sem.momento as NonNullable<Vida['momento']>).opcoes.find(o => o.id === 'netos')?.bloqueio).toBeTruthy();
    const com = aposentado(6121, 5, x => {
      x.mente.estresse = 20; x.mente.felicidade = 50;
      for (const vin of Object.values(x.vinculos)) if (['filho', 'neto'].includes(vin.parentesco ?? '')) { const q = x.pessoas[vin.pessoaId]; if (q) q.vivo = false; }
      const f = comFilho(x, 38, { casa: false }); f.vin.proximidade = 60; comNeto(x, f.p, 5);
    });
    const r = escolhe(abre(com, 'apos61_vazio'), 'netos');
    expect(r.mente.felicidade).toBe(56); expect(r.mente.estresse).toBe(24);
    const filho = Object.values(r.vinculos).find(v => v.parentesco === 'filho' && r.pessoas[v.pessoaId]?.vivo);
    expect(filho?.proximidade).toBe(65);
  });

  it('a conversa da conta só abre com benefício abaixo de 70% do último salário e a conta apertada', () => {
    expect(pode(aposentado(6130, 20), 'apos61_conta')).toBe(true);
    expect(pode(aposentado(6131, 20, x => { x.trabalho.aposentadoria!.beneficio = 8000; }), 'apos61_conta')).toBe(false);
    expect(pode(aposentado(6132, 20, x => { x.financas.conta = 900000; }), 'apos61_conta')).toBe(false);
    expect(pode(aposentado(6133, 6), 'apos61_conta')).toBe(false);
  });

  it('cortar gastos custa 3 de ânimo; trabalhar traz dinheiro e estresse; aguentar custa 6 de ânimo', () => {
    const v = aposentado(6140, 20, x => { x.mente.felicidade = 50; x.mente.estresse = 30; });
    const a = escolhe(abre(v, 'apos61_conta'), 'cortar'); expect(a.mente.felicidade).toBe(47);
    const b = escolhe(abre(v, 'apos61_conta'), 'trabalhar'); expect(b.financas.conta).toBeGreaterThan(v.financas.conta); expect(b.mente.estresse).toBe(35);
    const c = escolhe(abre(v, 'apos61_conta'), 'aguentar'); expect(c.mente.felicidade).toBe(44);
    expect(a.fatos['apos61_conta']).toBeDefined();
  });
});
