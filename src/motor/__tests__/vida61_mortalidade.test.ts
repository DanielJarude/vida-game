/**
 * VIDA 61 · A MEDIDA DA MORTALIDADE: N vidas do berço à morte no Brasil, em nove coortes (nascidos em 1920, 1930 … 2000),
 * comparadas com a expectativa de vida ao nascer que o próprio jogo usa (`eras/base/mortalidadeSeries`, e0 por época).
 * Mede o que o motor faz; a tábua é a do jogo (que cita as fontes dela), não uma tábua oficial independente.
 * Demora (uma vida inteira por caso): roda à parte, com VIDA61_MORTALIDADE=<n>.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { criarVida } from '../criacao';
import { entrarNaVida } from '../mundo/vida';
import { idade } from '../nucleo';
import { executar } from '../acoes';
import { caminhoComum57, correrTrecho57 } from '../v57/rapido/rapido57';
import { MORTALIDADE_DA_EPOCA, MORTALIDADE_T0 } from '../eras/base/mortalidadeSeries';

const N = Number(process.env.VIDA61_MORTALIDADE ?? 0);
const CIDADES = ['sao-paulo-sp', 'recife-pe', 'goiania-go', 'porto-alegre-rs', 'manaus-am', 'belo-horizonte-mg'];

describe.skipIf(!N)('VIDA 61 · a mortalidade', () => {
  it(`${N} vidas no Brasil, por coorte`, () => {
    const coortes = [1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000];
    const por = Math.max(1, Math.round(N / coortes.length));
    const linhas: Record<string, unknown>[] = []; const problemas: string[] = [];
    for (const ano of coortes) {
      const mortes: number[] = [];
      for (let k = 0; k < por; k++) {
        let v = criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: k % 2 ? 'feminino' : 'masculino', municipioId: CIDADES[k % CIDADES.length], ano, era: true, semente: 610000 + ano * 7 + k } as never);
        entrarNaVida(v); // liga o contexto histórico (a mortalidade da época só vale com ele; o app faz isto ao abrir a vida)
        for (let p = 0; p < 700 && !v.morte; p++) {
          const r = correrTrecho57(v); v = r.vida;
          if (r.parou === 'decisao' && v.momento) { const id = caminhoComum57(v.momento) ?? v.momento.opcoes[0].id; const d = executar(v, { tipo: 'decidir', opcaoId: id }).vida; if (d === v) { problemas.push(`${ano}/${k}: decisão ${v.momento.situacaoId} não andou`); break; } v = d; }
          else if (r.parou === 'aviso') { problemas.push(`${ano}/${k}: aviso ${r.aviso}`); break; }
        }
        if (v.morte) mortes.push(idade(v)); else problemas.push(`${ano}/${k}: não morreu (${idade(v)} anos)`);
      }
      const i = Math.min(MORTALIDADE_DA_EPOCA.BR.e0.length - 1, Math.floor((ano - MORTALIDADE_T0) / 5));
      const media = mortes.length ? mortes.reduce((a, b) => a + b, 0) / mortes.length : 0;
      linhas.push({ coorte: ano, vidas: mortes.length, idadeMedia: Math.round(media * 10) / 10, e0DoJogo: MORTALIDADE_DA_EPOCA.BR.e0[i], abaixoDe5: mortes.filter(x => x < 5).length, abaixoDe5pct: Math.round(100 * mortes.filter(x => x < 5).length / Math.max(1, mortes.length)), de5a39: mortes.filter(x => x >= 5 && x < 40).length, de40a64: mortes.filter(x => x >= 40 && x < 65).length, de65a84: mortes.filter(x => x >= 65 && x < 85).length, de85: mortes.filter(x => x >= 85).length });
    }
    writeFileSync('docs/vida61-qa/medida-mortalidade'+(process.env.SUFIXO ?? '')+'.json', JSON.stringify({ vidas: N, porCoorte: por, linhas, problemas }, null, 1));
    console.log('MORTALIDADE ' + JSON.stringify(linhas));
    expect(problemas, 'vidas que não chegaram ao fim sozinhas').toEqual([]);
  }, 7_200_000);
});
