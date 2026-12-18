/**
 * VIDA 57 · fase 19 · A MEDIDA: dez vidas inteiras no modo rápido, do berço à morte. Quantas paradas, quantos anos, e
 * quanto tempo o motor leva. Demora (uma vida inteira por caso): roda à parte, com VIDA57_MEDIDA=1.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { criarVida } from '../criacao';
import { idade } from '../nucleo';
import { executar } from '../acoes';
import { caminhoComum57, correrTrecho57 } from '../v57/rapido/rapido57';
import { CIDADES_DO_DESAFIO57 } from '../v57/link/desafio57';

const N = Number(process.env.VIDA57_MEDIDA ?? 0);

describe.skipIf(!N)('VIDA 57 · o modo rápido · a medida', () => {
  it(`${N} vidas do berço à morte`, () => {
    const linhas: string[] = [];
    const paradasDe: number[] = [];
    const sit: Record<string, number> = {};
    for (let k = 0; k < N; k++) {
      let v = criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: k % 2 ? 'feminino' : 'masculino', municipioId: CIDADES_DO_DESAFIO57[k % CIDADES_DO_DESAFIO57.length], ano: 1950 + k * 5, semente: 57190 + k * 977 });
      const t0 = Date.now();
      const por: Record<string, number> = {};
      const temas: Record<string, number> = {};
      for (let p = 0; p < 400 && !v.morte; p++) {
        const r = correrTrecho57(v);
        v = r.vida;
        por[r.parou] = (por[r.parou] ?? 0) + 1;
        if (r.parou === 'decisao' && v.momento) {
          temas[v.momento.tema] = (temas[v.momento.tema] ?? 0) + 1;
          const chave = `${v.momento.tema}:${v.momento.situacaoId.replace(/[_-]?\d+.*$/, '')}`;
          sit[chave] = (sit[chave] ?? 0) + 1;
          // O jogador responde (aqui, pelo caminho comum) e o modo segue.
          const id = caminhoComum57(v.momento) ?? v.momento.opcoes[0].id;
          const depois = executar(v, { tipo: 'decidir', opcaoId: id }).vida;
          if (depois === v) break;
          v = depois;
        } else if (r.parou === 'aviso') { linhas.push(`  aviso: ${r.aviso}`); break; }
      }
      const s = Math.round((Date.now() - t0) / 1000);
      paradasDe.push(v.rapido57?.paradas ?? 0);
      linhas.push(`vida ${k + 1}: ${idade(v)} anos, ${v.rapido57?.paradas} paradas (${Object.entries(por).map(([a, b]) => `${a} ${b}`).join(', ')}), temas das decisões: ${Object.entries(temas).map(([a, b]) => `${a} ${b}`).join(', ')}; motor ${s} s${v.morte ? '' : ' · NÃO MORREU'}`);
      console.log(`[VIDA 57 · rápido] ${linhas[linhas.length - 1]}`);
    }
    console.log(`[VIDA 57 · rápido] situações: ${Object.entries(sit).sort((a, b) => b[1] - a[1]).map(([a, b]) => `${a} ${b}`).join(', ')}`);
    const media = paradasDe.reduce((a, b) => a + b, 0) / N;
    console.log(`[VIDA 57 · rápido] média de ${media.toFixed(1)} paradas por vida (de ${Math.min(...paradasDe)} a ${Math.max(...paradasDe)})`);
    expect(media).toBeGreaterThan(0);
  }, 3 * 3600 * 1000);
});
