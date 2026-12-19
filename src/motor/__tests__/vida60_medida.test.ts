/**
 * VIDA 60 · A MEDIDA: N vidas inteiras no modo rápido (berço à morte), nascendo nas décadas de 1920 a 2000 e nas
 * cidades do desafio. Registra a idade da morte (média, faixas), as paradas por vida e por motivo e o tempo do motor.
 * Demora; roda à parte com VIDA60_MEDIDA=<n>. Não compara com tábua de mortalidade: mede o que o jogo faz.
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
import { CIDADES_DO_DESAFIO57 } from '../v57/link/desafio57';

const N = Number(process.env.VIDA60_MEDIDA ?? 0);

describe.skipIf(!N)('VIDA 60 · a medida', () => {
  it(`${N} vidas do berço à morte`, () => {
    const mortes: number[] = [], paradas: number[] = [], ms: number[] = [];
    const por: Record<string, number> = {};
    const semFim: string[] = [];
    for (let k = 0; k < N; k++) {
      let v = criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: k % 2 ? 'feminino' : 'masculino', municipioId: CIDADES_DO_DESAFIO57[k % CIDADES_DO_DESAFIO57.length], ano: 1920 + (k % 9) * 10, semente: 60000 + k } as never);
      const t0 = Date.now(); let n = 0;
      for (let p = 0; p < 600 && !v.morte; p++) {
        const r = correrTrecho57(v); v = r.vida; n++;
        por[r.parou] = (por[r.parou] ?? 0) + 1;
        if (r.parou === 'decisao' && v.momento) {
          const id = caminhoComum57(v.momento) ?? v.momento.opcoes[0].id;
          const depois = executar(v, { tipo: 'decidir', opcaoId: id }).vida;
          if (depois === v) { semFim.push(`vida ${k}: a decisão ${v.momento.situacaoId} não andou`); break; }
          v = depois;
        } else if (r.parou === 'aviso') { semFim.push(`vida ${k}: aviso ${r.aviso}`); break; }
      }
      ms.push(Date.now() - t0); paradas.push(n);
      if (v.morte) mortes.push(idade(v)); else semFim.push(`vida ${k}: não morreu em 600 trechos (${idade(v)} anos)`);
    }
    const med = (a: number[]) => a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 10) / 10 : 0;
    const faixa = (a: number, b: number) => mortes.filter(x => x >= a && x < b).length;
    const sorted = [...mortes].sort((a, b) => a - b);
    const resumo = { vidas: N, morreram: mortes.length, idadeMedia: med(mortes), mediana: sorted[Math.floor(sorted.length / 2)], ate4: faixa(0, 5), de5a39: faixa(5, 40), de40a64: faixa(40, 65), de65a84: faixa(65, 85), de85: faixa(85, 200), paradasPorVida: med(paradas), maxParadas: Math.max(...paradas), msPorVida: med(ms), paradasPorMotivo: por, semFim };
    writeFileSync('docs/vida60-qa/medida-vidas.json', JSON.stringify(resumo, null, 1));
    console.log('MEDIDA ' + JSON.stringify(resumo));
    expect(semFim, 'vidas que não chegaram ao fim sozinhas').toEqual([]);
  }, 3_000_000);
});
