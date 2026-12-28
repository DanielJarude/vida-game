/** VIDA 73 · o mesmo botão não responde sempre igual, sem mudar o que aconteceu nem gastar o sorteio da vida. */
import { describe, expect, it } from 'vitest';
import { adulto, comFilho, comParceiro } from './cenarios';
import { transacao } from '../nucleo';
import { juntar73, todosOsBlocos73, variar73 } from '../sistemas/respostas73';

describe('VIDA 73 · as respostas', () => {
  it('cada bloco tem outras frases, sem repetir e sem marca de escrita sobrando', () => {
    const bs = todosOsBlocos73();
    expect(bs.length).toBeGreaterThan(90);
    for (const b of bs) {
      expect(b.frases.length, b.id).toBeGreaterThan(0);
      expect(new Set(b.frases).size, b.id).toBe(b.frases.length);
      for (const f of b.frases) { expect(f.length, f).toBeLessThan(170); expect(f, f).toMatch(/[.!?"]$/); }
    }
  });
  it('o contrato profissional e a ajuda em dinheiro: dez usos, dez textos; o valor continua certo', () => {
    const v = transacao(adulto(30, { semente: 9 }), x => { comParceiro(x); }).vida;
    const antes = v.rng;
    const p = Object.values(v.pessoas)[0];
    const contrato = new Set<string>(), ajuda = new Set<string>();
    for (let k = 0; k < 10; k++) {
      contrato.add(variar73(v, 'acao', 'A caneta falhou na primeira tentativa. Na segunda, foi.'));
      const t = variar73(v, 'dinheiro', `Você mandou R$ 8.000. ${p.nome} agradeceu com a voz embargada.`, p);
      expect(t).toContain('R$ 8.000'); expect(t).toContain(p.nome); expect(t).not.toMatch(/[{}[\]|<>]/);
      ajuda.add(t);
    }
    expect(contrato.size).toBe(10);
    expect(ajuda.size).toBe(10);
    expect(v.rng).toBe(antes);
  });
  it('o que vem depois da frase (o que só aquela pessoa diria) continua', () => {
    const v = transacao(adulto(40, { semente: 10 }), x => { comFilho(x, 8, {}); }).vida;
    const p = Object.values(v.pessoas).find(x => x.nome)!;
    for (let k = 0; k < 6; k++) expect(variar73(v, 'pedir_conselho', `${p.nome} deu um conselho que você não vai seguir. Mas falar ajudou. Vocês dois gostam de ciências.`, p)).toMatch(/Vocês dois gostam de ciências\.$/);
  });
  it('as junções têm a pontuação certa', () => {
    expect(juntar73('Rita olhou de lado.', 'e esperou para ver o motivo', true)).toBe('Rita olhou de lado e esperou para ver o motivo');
    expect(juntar73('"Por quê?", perguntou Rita.', 'e agradeceu seco', true)).toBe('"Por quê?", perguntou Rita, e agradeceu seco');
    expect(juntar73('A conversa demorou a engrenar.', 'só se soltou quando o assunto mudou', false)).toBe('A conversa demorou a engrenar. Ele só se soltou quando o assunto mudou');
  });
});
