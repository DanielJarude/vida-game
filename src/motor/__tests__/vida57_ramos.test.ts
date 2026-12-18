/**
 * VIDA 57 · fase 5: os doze ramos novos. Cada um abre, tem nome de firma, medidor e palavras de gestão, fecha o
 * primeiro ano sem quebrar e só existe a partir do seu ano.
 */
import '../sistemas/extrasCarregar38';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { ocupacao } from '../dados/ocupacoes';
import { NEGOCIOS } from '../dados/negocios';
import { DONOS57, ESPECIALIDADE57, MEDIDOR57, NEGOCIOS57, NOME_DO_NEGOCIO57, ROTULO_ESPECIALIZAR57, ROTULO_ESTRUTURA57 } from '../dados57/ramos57';
import { abrirNegocio, contaDoAno, custoLocal, podeAbrirNegocio, processarNegocio } from '../sistemas/negocio';
import { NOME_FAMILIA57, familia57 } from '../v57/empresa/ramo57';
import { RAMOS57_MAIS } from '../conteudo/acontecimentos57Ramos';
import { ASSUNTOS_POR_RAMO53 } from '../conteudo/acontecimentos53Negocios';
import type { Alvo43 } from '../v43/empresa/empresa43';

describe('VIDA 57 · os ramos novos', () => {
  it('são doze, no fim do catálogo, sem mexer na ordem dos antigos', () => {
    expect(NEGOCIOS57.length).toBe(12);
    expect(NEGOCIOS.slice(-12).map(n => n.id)).toEqual(NEGOCIOS57.map(n => n.id));
    expect(NEGOCIOS[0].id).toBe('salao');
    expect(new Set(NEGOCIOS.map(n => n.id)).size).toBe(NEGOCIOS.length);
  });

  it('cada um tem dono, nome, medidor, palavras de gestão e ramo', () => {
    for (const t of NEGOCIOS57) {
      expect(DONOS57.some(d => d.id === t.ocupacaoId), t.id).toBe(true);
      expect(ocupacao(t.ocupacaoId).id, t.id).toBe(t.ocupacaoId);
      expect(NOME_DO_NEGOCIO57[t.id]('Ana', 'Lima'), t.id).toMatch(/Ana|Lima/);
      expect(MEDIDOR57[t.id](50, 0.5).valor, t.id).toMatch(/\d/);
      for (const m of [ROTULO_ESTRUTURA57, ROTULO_ESPECIALIZAR57, ESPECIALIDADE57]) expect(m[t.id], t.id).toBeTruthy();
      expect(NOME_FAMILIA57[familia57({ chave: 'x', nome: 'x', n: { tipo: t.id } } as unknown as Alvo43)], t.id).toBeTruthy();
      expect(t.funcoes.length, t.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('cada um abre e fecha o primeiro ano de pé, com a conta fazendo sentido', () => {
    const base = adulto(32, { semente: 571, municipioId: 'campinas-sp' });
    for (const t of NEGOCIOS57) {
      let v = transacao(base, x => {
        x.financas.conta = custoLocal(x, t) * 1.5;
        for (const tr of t.trilhas) x.trabalho.experiencia[tr] = 80;
        x.financas.negativado = false;
        const pode = podeAbrirNegocio(x, t.id);
        expect(pode.grau, `${t.id}: ${pode.motivo ?? ''}`).toBe('permitido');
        const n = abrirNegocio(x, criarRng(1), t.id);
        expect(n.nome, t.id).toBeTruthy();
        expect(n.nome, t.id).not.toMatch(/^uma? /);
      }).vida;
      v = transacao(v, (x, r) => { x.t += 12; processarNegocio(x, r); }).vida;
      const n = v.caminhos.negocio!;
      expect(n.estado, t.id).not.toBe('fechado');
      const c = contaDoAno(v, n);
      expect(c.faturamento, t.id).toBeGreaterThan(0);
      // O item 95 da lista (o custo do primeiro ano em quatro vezes o faturamento): o fixo e a folha cabem no que se vende.
      expect(c.fixo + c.folha, t.id).toBeLessThan(c.faturamento);
      expect(Number.isFinite(v.financas.conta), t.id).toBe(true);
    }
  }, 300000);

  it('cada ramo novo tem oito assuntos do ano, sem id repetido, com o efeito de cada saída dito antes', () => {
    for (const t of NEGOCIOS57) {
      const xs = RAMOS57_MAIS[t.id];
      expect(xs?.length, t.id).toBe(8);
      expect(ASSUNTOS_POR_RAMO53[t.id], t.id).toBe(8);
      expect(new Set(xs.map(s => s.id)).size, t.id).toBe(8);
      for (const s of xs) {
        expect(s.saidas.length, `${t.id}/${s.id}`).toBeGreaterThanOrEqual(2);
        for (const o of s.saidas) {
          expect(o.consequencia.length, `${t.id}/${s.id}/${o.id}`).toBeGreaterThan(8);
          // O que custa dinheiro diz que custa (ou que sai mais barato, ou que se paga).
          if (o.custo) expect(o.consequencia + ' ' + o.texto, `${t.id}/${s.id}/${o.id}`).toMatch(/[Cc]ust|pag|[Pp]erde|barat|caro|compra|[Cc]omprar|sal[áa]rio|folha|imobiliza|taxa|multa|franquia|comiss|acerto|rescis|encargo|obra|viagem|mensalidade|estande|lance|[Aa]rrematar|oficina|aluga|mob[íi]lia|instala|consulta|laudo|remarca|dobro|passeio|tarifa/);
        }
      }
    }
    expect(Object.keys(RAMOS57_MAIS).sort()).toEqual(NEGOCIOS57.map(t => t.id).sort());
  });

  it('o ramo com data só existe a partir dela', () => {
    const v = adulto(30, { semente: 573 });
    for (const t of NEGOCIOS57.filter(x => x.desde)) {
      const antes = transacao(v, x => { const i = x.t - x.eu.tNasc; x.t = (t.desde! - 3) * 12; x.eu.tNasc = x.t - i; x.financas.conta = 9e6; }).vida;
      const r = podeAbrirNegocio(antes, t.id);
      expect(r.grau, t.id).not.toBe('permitido');
      expect(r.motivo, t.id).toMatch(new RegExp(String(t.desde)));
    }
  });
});
