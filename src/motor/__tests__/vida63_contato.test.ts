/**
 * VIDA 63 · A MEDIDA DO LIMIAR DE CONTATO (55 → 45, feito na 59 sem medir): N vidas até os 70 anos; a cada cinco anos, dos 30
 * aos 70, olha os laços próximos (pai, mãe, irmão, meio-irmão e filho vivos) por faixa de proximidade e diz quantos estão
 * "com contato" (último contato há menos de 24 meses). Responde: quantos laços moram na faixa 45–54 (a que o corte mudou), e
 * se, abaixo de 45, o contato continua se perdendo (a regra não virou "todo mundo liga sempre").
 * Roda à parte: VIDA63_CONTATO=<n>.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { criarVida } from '../criacao';
import { idade } from '../nucleo';
import { executar } from '../acoes';
import { caminhoComum57, correrTrecho57 } from '../v57/rapido/rapido57';

const N = Number(process.env.VIDA63_CONTATO ?? 0);
const CIDADES = ['sao-paulo-sp', 'recife-pe', 'goiania-go', 'porto-alegre-rs', 'manaus-am', 'belo-horizonte-mg'];
const PROX = new Set(['pai', 'mae', 'irmao', 'meio_irmao', 'filho']);
const FAIXAS = [['<45', 0, 45], ['45-54', 45, 55], ['>=55', 55, 101]] as const;

describe.skipIf(!N)('VIDA 63 · o limiar de contato', () => {
  it(`${N} vidas até os 70 anos`, () => {
    const cont: Record<string, { laços: number; comContato: number; tensos: number }> = {};
    for (const [f] of FAIXAS) cont[f] = { laços: 0, comContato: 0, tensos: 0 };
    let total = 0; const problemas: string[] = [];
    for (let k = 0; k < N; k++) {
      let v = criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: k % 2 ? 'feminino' : 'masculino', municipioId: CIDADES[k % CIDADES.length], ano: 1985, semente: 630000 + k } as never);
      let proximo = 30;
      for (let p = 0; p < 700 && !v.morte && idade(v) < 71; p++) {
        const r = correrTrecho57(v); v = r.vida;
        if (r.parou === 'decisao' && v.momento) { const id = caminhoComum57(v.momento) ?? v.momento.opcoes[0].id; const d = executar(v, { tipo: 'decidir', opcaoId: id }).vida; if (d === v) { problemas.push(`${k}: decisão não andou`); break; } v = d; }
        else if (r.parou === 'aviso') { problemas.push(`${k}: aviso ${r.aviso}`); break; }
        if (idade(v) >= proximo) {
          proximo += 5;
          for (const [id, vin] of Object.entries(v.vinculos)) {
            const pe = v.pessoas[id];
            if (!pe?.vivo || !vin.parentesco || !PROX.has(vin.parentesco)) continue;
            const f = FAIXAS.find(([, a, b]) => vin.proximidade >= a && vin.proximidade < b)![0];
            const c = cont[f]; c.laços++; total++;
            if (v.t - vin.tUltimoContato < 24) c.comContato++;
            if (vin.tensao >= 40 || vin.ruptura || vin.distancia !== undefined) c.tensos++;
          }
        }
      }
    }
    const linhas = FAIXAS.map(([f]) => ({ faixa: f, ...cont[f], pctDoTotal: Math.round(100 * cont[f].laços / Math.max(1, total)), pctComContato: Math.round(100 * cont[f].comContato / Math.max(1, cont[f].laços)) }));
    writeFileSync('docs/vida63-qa/medida-contato.json', JSON.stringify({ vidas: N, leituras: total, linhas, problemas }, null, 1));
    expect(problemas).toEqual([]);
  }, 7_200_000);
});
