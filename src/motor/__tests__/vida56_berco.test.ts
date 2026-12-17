/**
 * VIDA 56 · fase 8, o berço: a família pobre e a bilionária não vivem a mesma vida. As contas (mesada, estudo, ajuda,
 * pedido), as situações de cada berço, o fundo, a herança, a escolha na criação e o desenho que muda.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { nova, viverAte } from './ajuda';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { anoDe } from '../tempo';
import {
  apoioPossivel, bercoDe56, familiaPagaCursinho, familiaPagaEstudo, fortunaDaFamilia56, leituraDaOrigem, mesadaDaFamilia, NOTA_DO_BERCO56, principal, recursosDaFamilia
} from '../sistemas/origem';
import { CASOS_BERCO56, anoDoBerco56, casoAberto56, oQueOBercoDa56, proximoCaso56 } from '../v56/familia/berco56';
import { CasaDeOrigem56 } from '../../ui/v56/Berco56';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const base = { semente: 4242, municipioId: 'campinas-sp' };
const pobre0 = nova({ ...base, classe: 'vulneravel' });
const bi0 = nova({ ...base, fortuna: 'bilionaria' });
const mi0 = nova({ ...base, fortuna: 'milionaria' });
const aos = (v0: Vida, i: number) => viverAte(structuredClone(v0), i);
const pobre12 = aos(pobre0, 12), bi12 = aos(bi0, 12), mi12 = aos(mi0, 12);

describe('VIDA 56 · o berço', () => {
  it('a criação aceita a família milionária e a bilionária: a fortuna é a reserva da casa, e os pais são donos do negócio', () => {
    expect(bi0.origem.fortuna).toBe('bilionaria');
    expect(bi0.origem.classe).toBe('alta');
    expect(bi0.origem.reserva!).toBeGreaterThanOrEqual(1_000_000_000);
    expect(mi0.origem.reserva!).toBeGreaterThanOrEqual(5_000_000);
    expect(mi0.origem.reserva!).toBeLessThan(100_000_000);
    expect(principal(bi0)!.p.ocupacao).toMatch(/grupo de empresas|conselheir/);
    expect(recursosDaFamilia(bi0).folga).toBe(4);
    expect(pobre0.origem.fortuna).toBeUndefined();
    expect(bercoDe56(bi0)).toBe('bilionaria');
    expect(bercoDe56(mi0)).toBe('milionaria');
    expect(bercoDe56(pobre0)).toBe('pobre');
    // A mesma semente sem a fortuna continua a mesma vida de antes (o sorteio do resto não muda).
    expect(nova({ ...base, classe: 'alta' }).eu.nome).toBe(bi0.eu.nome);
  });

  it('as contas não são as mesmas: mesada, estudo, cursinho e o socorro crescem com o berço', () => {
    expect(mesadaDaFamilia(pobre12)).toBeLessThan(80);
    expect(mesadaDaFamilia(mi12)).toBeGreaterThan(mesadaDaFamilia(pobre12) * 10);
    expect(mesadaDaFamilia(bi12)).toBeGreaterThan(mesadaDaFamilia(mi12) * 3);
    const p17 = aos(pobre12, 17), m17 = aos(mi12, 17), b17 = aos(bi12, 17);
    expect(familiaPagaEstudo(p17)).toBeLessThan(600);
    expect(familiaPagaEstudo(m17)).toBeGreaterThan(8000);
    expect(familiaPagaEstudo(b17)).toBeGreaterThan(familiaPagaEstudo(m17) * 3);
    expect(familiaPagaCursinho(p17)).toBe(false);
    expect(familiaPagaCursinho(b17)).toBe(true);
    expect(apoioPossivel(b17, 'emergencia').ate).toBeGreaterThan(apoioPossivel(p17, 'emergencia').ate * 1000);
    expect(leituraDaOrigem(b17)).toContain('bilionária');
    // A fortuna não some com os anos (rende mais do que a casa gasta).
    expect(fortunaDaFamilia56(b17)).toBe('bilionaria');
    expect(b17.origem.reserva!).toBeGreaterThan(bi0.origem.reserva! * 0.9);
  });

  it('cada berço vive as suas situações: nenhuma da casa pobre chega à bilionária, e vice-versa', () => {
    const vistosP = Object.keys(aos(pobre12, 18).berco56?.vistos ?? {});
    const vistosB = Object.keys(aos(bi12, 19).berco56?.vistos ?? {});
    expect(vistosP.length).toBeGreaterThanOrEqual(5);
    expect(vistosB.length).toBeGreaterThanOrEqual(5);
    expect(vistosP.every(id => id.startsWith('p_'))).toBe(true);
    expect(vistosB.every(id => id.startsWith('r_'))).toBe(true);
    expect(vistosB).toContain('r_seguranca');
    // Todo caso tem ao menos duas saídas, uma delas a que a casa escolhe, e cada saída diz o efeito antes.
    for (const c of CASOS_BERCO56) {
      const ss = c.saidas(bi12);
      expect(ss.length, c.id).toBeGreaterThanOrEqual(2);
      expect(ss.filter(x => x.padrao).length, c.id).toBe(1);
      for (const x of ss) expect(x.sobre.length, `${c.id}/${x.id}`).toBeGreaterThan(12);
    }
    expect(CASOS_BERCO56.filter(c => c.quem.includes('pobre')).length).toBeGreaterThanOrEqual(10);
    expect(CASOS_BERCO56.filter(c => c.quem.includes('bilionaria')).length).toBeGreaterThanOrEqual(10);
  });

  it('a resposta é sua (e muda a vida); sem resposta até a virada, a casa decide e isso fica escrito', () => {
    const v = structuredClone(pobre12);
    v.berco56 = { ano: anoDe(v.t), vistos: {}, livro: [], caso: 'p_bico' };
    const a = casoAberto56(v)!;
    expect(a.caso.id).toBe('p_bico');
    const antes = v.origem.reserva ?? 0;
    const op = P({ o: 'berco56', id: 'p_bico', escolha: 'aceitar' });
    expect(podeTentar(disponibilidade(v, op))).toBe(true);
    const d = executar(v, op).vida;
    expect(d.berco56!.caso).toBeUndefined();
    expect(d.berco56!.vistos.p_bico).toBe(anoDe(v.t));
    expect(d.origem.reserva!).toBeGreaterThan(antes);
    expect(d.berco56!.livro[0].texto).toContain('O bico depois da aula');
    expect(podeTentar(disponibilidade(d, op))).toBe(false);
    // Sem resposta: a virada do ano resolve pela saída padrão.
    const w = structuredClone(pobre12);
    w.berco56 = { ano: anoDe(w.t), vistos: {}, livro: [], caso: 'p_tenis' };
    anoDoBerco56(w);
    expect(w.berco56!.vistos.p_tenis).toBeDefined();
    expect(w.berco56!.livro.some(l => l.texto.includes('a casa decidiu por você'))).toBe(true);
  });

  it('o presente dos dezoito e o fundo: o dinheiro entra na conta e sai da fortuna da família', () => {
    const v = aos(bi12, 18);
    v.berco56 = { ano: anoDe(v.t), vistos: v.berco56?.vistos ?? {}, livro: [], caso: 'r_dezoito' };
    const conta = v.financas.conta, res = v.origem.reserva!;
    const d = executar(v, P({ o: 'berco56', id: 'r_dezoito', escolha: 'dinheiro' })).vida;
    expect(d.financas.conta - conta).toBeGreaterThan(500_000);
    expect(d.origem.reserva!).toBeLessThan(res);
    d.berco56!.caso = 'r_fundo';
    const f = executar(d, P({ o: 'berco56', id: 'r_fundo', escolha: 'mesada' })).vida;
    expect(f.berco56!.fundo!.mensal).toBeGreaterThan(50_000);
    expect(oQueOBercoDa56(f).some(l => l.oque.includes('fundo') && l.tem)).toBe(true);
    const c2 = f.financas.conta;
    f.berco56!.caso = undefined;
    anoDoBerco56(f);
    expect(f.financas.conta - c2).toBeGreaterThanOrEqual(f.berco56!.fundo!.mensal * 12 * 0.5);
    // Na casa pobre não há fundo, nem presente: o caso não é dela.
    expect(proximoCaso56(aos(pobre12, 18))?.id.startsWith('r_') ?? false).toBe(false);
  });

  it('a tela diz antes de nascer o que cada família muda, e o desenho da casa muda com o berço', () => {
    for (const k of ['sorte', 'vulneravel', 'trabalhadora', 'media_baixa', 'media', 'alta', 'milionaria', 'bilionaria']) expect(NOTA_DO_BERCO56[k].length, k).toBeGreaterThan(60);
    const h = (p: Parameters<typeof CasaDeOrigem56>[0]) => renderToStaticMarkup(createElement(CasaDeOrigem56, p));
    const pobre = h({ berco: 'pobre', semLuz: true, espera: true, fundo: false });
    const bi = h({ berco: 'bilionaria', semLuz: false, espera: false, fundo: true });
    expect(pobre).toContain('data-berco56="pobre"');
    expect(pobre).toContain('data-semluz56="1"');
    expect(pobre).toContain('data-espera56="1"');
    expect(pobre).toContain('envelope na porta');
    expect(bi).toContain('data-fundo56="1"');
    expect(bi).toContain('heliponto');
    expect(bi).not.toBe(h({ berco: 'milionaria', semLuz: false, espera: false, fundo: true }));
    expect(bi).not.toContain('onClick');
    expect(bi).not.toContain('cursor');
  });
});
