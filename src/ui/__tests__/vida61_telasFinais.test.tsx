// @vitest-environment jsdom
/**
 * VIDA 61 · A VARREDURA DAS TELAS FINAIS: 30 vidas jogadas do berço à morte no modo rápido (cidades, coortes e gêneros
 * variados) e a tela do fim aberta para cada uma. A tela não pode lançar erro, nem sair vazia, nem mostrar "undefined",
 * "NaN" ou "[object". Demora (30 vidas inteiras): roda à parte, com VIDA61_FINAIS=<n>.
 */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import '../../motor/sistemas/extrasCarregar59';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { writeFileSync } from 'node:fs';
import { carregarMotor } from '../motor';
import { criarVida } from '../../motor/criacao';
import { idade } from '../../motor/nucleo';
import { executar } from '../../motor/acoes';
import { caminhoComum57, correrTrecho57 } from '../../motor/v57/rapido/rapido57';
import { CIDADES_DO_DESAFIO57 } from '../../motor/v57/link/desafio57';
import { Fim } from '../telas/Fim';

const N = Number(process.env.VIDA61_FINAIS ?? 0);
beforeAll(async () => { await carregarMotor(); });
afterEach(cleanup);

describe.skipIf(!N)('VIDA 61 · as telas finais', () => {
  it(`${N} vidas, a tela do fim de cada uma`, () => {
    const c = { recomecar: () => undefined, setTela: () => undefined, decidirHeranca: () => undefined, continuarComo: () => undefined, encerrar: () => undefined, avisar: () => undefined, estatisticas: null } as never;
    const problemas: string[] = []; const resumo: Record<string, unknown>[] = [];
    for (let k = 0; k < N; k++) {
      let v = criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: k % 2 ? 'feminino' : 'masculino', municipioId: CIDADES_DO_DESAFIO57[k % CIDADES_DO_DESAFIO57.length], ano: 1930 + (k % 8) * 10, semente: 61900 + k } as never);
      for (let p = 0; p < 700 && !v.morte; p++) {
        const r = correrTrecho57(v); v = r.vida;
        if (r.parou === 'decisao' && v.momento) { const id = caminhoComum57(v.momento) ?? v.momento.opcoes[0].id; const d = executar(v, { tipo: 'decidir', opcaoId: id }).vida; if (d === v) break; v = d; }
        else if (r.parou === 'aviso') break;
      }
      if (!v.morte) { problemas.push(`vida ${k}: não chegou à morte (${idade(v)} anos)`); continue; }
      try {
        const { container } = render(<Fim vida={v} c={c} />);
        const t = container.textContent ?? '';
        if (t.length < 200) problemas.push(`vida ${k}: tela do fim quase vazia (${t.length} caracteres)`);
        for (const ruim of ['undefined', 'NaN', '[object', 'null']) if (t.includes(ruim)) problemas.push(`vida ${k}: a tela diz "${ruim}"`);
        resumo.push({ vida: k, idade: idade(v), caracteres: t.length });
      } catch (e) { problemas.push(`vida ${k}: a tela lançou erro: ${(e as Error).message.slice(0, 100)}`); }
      cleanup();
    }
    writeFileSync('docs/vida61-qa/medida-telas-finais.json', JSON.stringify({ vidas: N, abertas: resumo.length, problemas, resumo }, null, 1));
    console.log('FINAIS ' + JSON.stringify({ abertas: resumo.length, problemas }));
    expect(problemas).toEqual([]);
  }, 3_600_000);
});
