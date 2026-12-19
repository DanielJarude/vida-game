/**
 * VIDA 61 · AS MEDIDAS DOS NEGÓCIOS: (1) cada ramo, aberto por muitas vidas com a estrada do ramo e dinheiro de sobra, no
 * primeiro ano e até o quinto: quantos fecham, quantos entram em crise (a saída da 59). (2) 15 anos de autônomo. Mede o
 * que o motor faz e escreve docs/vida61-qa/medida-empresas.json. Demora; roda à parte com VIDA61_EMPRESAS=<vidas por ramo>.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar59';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng } from '../rng';
import { avancarAno } from '../ano';
import { NEGOCIOS } from '../dados/negocios';
import { abrirNegocio, modosDeAbrir } from '../sistemas/negocio';
import { criseAberta59 } from '../v59/crise59';
import type { Vida } from '../tipos';

const N = Number(process.env.VIDA61_EMPRESAS ?? 0);
const limpo = (v: Vida) => { v.momento = null; v.ocorrencias = []; v.caminhos.pendente = undefined; return v; };

describe.skipIf(!N)('VIDA 61 · as empresas', () => {
  it(`${N} vidas por ramo: primeiro ano e até o quinto`, () => {
    const linhas: Record<string, unknown>[] = []; const problemas: string[] = [];
    for (const t of NEGOCIOS) {
      let fechou1 = 0, crise1 = 0, fechou5 = 0, vivas5 = 0, caixa1 = 0, abriu = 0;
      for (let k = 0; k < N; k++) {
        try {
          let v = transacao(adulto(34, { semente: 61000 + k * 13 }), x => {
            limpo(x); x.trabalho.atual = undefined; x.financas.dividas = [];
            // pouca reserva: o custo de abrir e mais 40% (o caso comum); com muito dinheiro o dono cobre qualquer prejuízo e nada falha
            x.financas.conta = Math.round(modosDeAbrir(x, t.id)[0].custo * 1.4);
            for (const tr of t.trilhas) x.trabalho.experiencia[tr] = 120;
            abrirNegocio(x, criarRng(k + 1), t.id, { modo: 'guardado' });
          }).vida;
          abriu++;
          for (let a = 1; a <= 5 && !v.morte; a++) {
            v = limpo(avancarAno(v).vida);
            const n = v.caminhos.negocio;
            if (a === 1) { if (!n || n.estado === 'fechado') fechou1++; else { if (criseAberta59(v)) crise1++; caixa1 += n.caixa ?? 0; } }
            if (a === 5) { if (!n || n.estado === 'fechado') fechou5++; else vivas5++; }
          }
        } catch (e) { problemas.push(`${t.id}/${k}: ${(e as Error).message.slice(0, 80)}`); }
      }
      linhas.push({ ramo: t.id, abriu, fechouNoAno1: fechou1, emCriseNoAno1: crise1, fechadoAteAno5: fechou5, vivasNoAno5: vivas5, caixaMedioAno1: abriu - fechou1 ? Math.round(caixa1 / (abriu - fechou1)) : 0 });
    }
    writeFileSync('docs/vida61-qa/medida-empresas.json', JSON.stringify({ vidasPorRamo: N, linhas, problemas }, null, 1));
    console.log('EMPRESAS ' + JSON.stringify(linhas));
    expect(problemas).toEqual([]);
  }, 3_600_000);

  it('15 anos de autônomo (um ramo de ofício, sem empregador)', () => {
    const t = NEGOCIOS.find(x => x.emCasa) ?? NEGOCIOS[0];
    const res: { vida: number; anosVivos: number; fechou: boolean; conta: number }[] = [];
    for (let k = 0; k < Math.max(5, Math.min(N, 12)); k++) {
      let v = transacao(adulto(30, { semente: 61500 + k }), x => { limpo(x); x.trabalho.atual = undefined; x.financas.conta = 120000; x.financas.dividas = []; for (const tr of t.trilhas) x.trabalho.experiencia[tr] = 60; abrirNegocio(x, criarRng(k + 3), t.id, { modo: 'guardado' }); }).vida;
      let anos = 0;
      for (let a = 1; a <= 15 && !v.morte; a++) { v = limpo(avancarAno(v).vida); const n = v.caminhos.negocio; if (!n || n.estado === 'fechado') break; anos++; }
      res.push({ vida: k, anosVivos: anos, fechou: anos < 15, conta: Math.round(v.financas.conta) });
    }
    writeFileSync('docs/vida61-qa/medida-autonomo.json', JSON.stringify({ ramo: t.id, vidas: res }, null, 1));
    console.log('AUTONOMO ' + JSON.stringify(res));
    expect(res.length).toBeGreaterThan(0);
  }, 3_600_000);
});
