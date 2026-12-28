/** VIDA 74 · a infância não repete: as situações novas abrem, resolvem e não voltam; o passado dos desafios combina com a pessoa. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova } from './ajuda';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { idade } from '../nucleo';
import { CATALOGO } from '../conteudo/catalogo';
import { ACONTECIMENTOS_74_INFANCIA } from '../conteudo/acontecimentos74Infancia';
import { variar55 } from '../v55/texto/variar55';

beforeAll(async () => { await carregarMundo(); });

describe('VIDA 74 · a infância', () => {
  it('tem mais de vinte e cinco situações novas, todas no catálogo e sem dizer o mesmo título duas vezes', () => {
    const ids = ACONTECIMENTOS_74_INFANCIA.map(x => x.id);
    expect(ids.length).toBeGreaterThan(30);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every(id => CATALOGO.filter(x => x.id === id).length === 1)).toBe(true);
    expect(new Set(ACONTECIMENTOS_74_INFANCIA.map(x => (x as { titulo: unknown }).titulo)).size).toBe(ids.length);
  });

  it('numa infância, as novas aparecem, mudam a vida na hora e nenhuma volta', () => {
    const vistas: string[] = [];
    for (const semente of [7411, 7412, 7413]) {
      let v = nova({ semente });
      const desta: string[] = [];
      while (idade(v) < 12 && !v.morte) {
        v = avancarAno(v).vida;
        for (let k = 0; k < 12 && v.momento && !v.morte; k++) {
          const m = v.momento, livres = m.opcoes.filter(o => !o.bloqueio), op = livres[k % Math.max(1, livres.length)] ?? m.opcoes[0];
          const id = m.situacaoId
          if (id.startsWith('inf74_')) { desta.push(id); expect(`${m.texto} ${m.opcoes.map(o => o.texto).join(' ')}`).not.toMatch(/undefined|\$\{|\bnull\b/); }
          v = executar(v, { tipo: 'decidir', opcaoId: op.id }).vida;
        }
      }
      expect(new Set(desta).size).toBe(desta.length);
      vistas.push(...desta);
    }
    expect(new Set(vistas).size).toBeGreaterThan(5);
  });

  it('"Seu pai" no meio da frase fica com letra minúscula', () => {
    const v = nova({ semente: 7414 }), t = 'Seu pai perdeu o emprego de pedreiro. O dinheiro em casa encurtou.';
    const ditas = [1, 2, 3].map(() => variar55(v, t));
    expect(ditas.some(x => /e seu pai estava na lista/.test(x))).toBe(true);
    expect(ditas.join(' ')).not.toMatch(/, e Seu pai/);
  });
});
