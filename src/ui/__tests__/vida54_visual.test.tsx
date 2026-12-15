// @vitest-environment jsdom
/**
 * VIDA 54 · auditoria visual (manual, seção 9: a ação aparece no mundo). Os desenhos novos mudam com o estado: o ponto
 * do negócio (a fila, a equipe, as estrelas, o jeito de vender), o quarto da criança (o gosto, o talento, o medo que
 * passa) e o tempo por dentro da crise (o céu, o guarda-chuva do cuidado).
 */
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Negocio } from '../../motor/tipos';
import { Ponto54 } from '../v54/Ponto54';

const base: Negocio = { tipo: 'restaurante', nome: 'Cantina da Rua', ocupacaoId: 'dono_restaurante', tInicio: 24000, capital: 50000, clientela: 20, estado: 'firme', anosNoVermelho: 0, reputacao: 40 };
const html = (n: Partial<Negocio>) => renderToStaticMarkup(<Ponto54 n={{ ...base, ...n }} teto={80} presenca="rua" />);
const rotulo = (h: string) => /aria-label="([^"]*)"/.exec(h)![1];

describe('VIDA 54 · os desenhos mudam com o que se faz', () => {
  it('o ponto do negócio: o movimento vira fila; contratar põe gente atrás do balcão; o nome vira estrelas', () => {
    const vazio = html({ clientela: 0 });
    const cheio = html({ clientela: 78, equipe: [{ pessoaId: 'a', tInicio: 0 }, { pessoaId: 'b', tInicio: 0 }] as Negocio['equipe'], reputacao: 95 });
    expect(rotulo(vazio)).toContain('ninguém na porta');
    expect(rotulo(cheio)).toMatch(/8 pessoas na porta \(no limite/);
    expect(rotulo(cheio)).toContain('2 na equipe');
    expect(rotulo(cheio)).toContain('5 estrelas');
    expect(cheio).not.toBe(vazio);
  });

  it('o jeito de vender e as decisões grandes aparecem: promoção, toldo, letreiro, entrega, ampliar, outra frente, aperto', () => {
    expect(rotulo(html({ estrategia: 'preco' }))).toContain('cartaz de promoção');
    expect(rotulo(html({ estrategia: 'qualidade' }))).toContain('toldo de qualidade');
    expect(rotulo(html({ estrategia: 'marca' }))).toContain('letreiro da marca');
    expect(rotulo(html({ melhorias: ['delivery'] }))).toContain('a moto da entrega');
    expect(rotulo(html({ porte: 3 }))).toContain('um ponto grande');
    expect(rotulo(html({ unidades: 3 }))).toContain('mais 2 frentes');
    expect(rotulo(html({ estado: 'apertado' }))).toContain('liquidação');
    expect(rotulo(html({ emCasa: true }))).toContain('em casa');
  });
});
