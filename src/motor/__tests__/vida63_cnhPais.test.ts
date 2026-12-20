/**
 * VIDA 63 · a carteira de motorista fora do Brasil: o caminho inteiro (matrícula, estudo, prova) numa vida na Alemanha, no
 * Japão e nos EUA não pode falar de Detran nem de outro termo institucional brasileiro; no Brasil, o Detran continua.
 * (Era o item 16 da 58, "Detran na Alemanha", que os testes de conteúdo por país não cobriam: eles só deixam a vida correr,
 * e a carteira não se tira sozinha.)
 */
import { describe, expect, it } from 'vitest';
import { criarVida } from '../criacao';
import { avancarAno } from '../ano';
import { executar } from '../acoes';
import { cidadesDoPais } from '../dados/lugares';
import { leituraDaAutoescola, podeComecarCnh } from '../sistemas/autoescola';
import { podeTentar } from '../plausibilidade';
import { idade } from '../nucleo';
import type { Vida } from '../tipos';

function tirarCarteira(municipioId: string, semente: number): string[] {
  let v: Vida = criarVida({ nome: 'Alex', sobrenome: 'Teste', genero: 'feminino', municipioId, semente });
  const textos: string[] = [];
  let comecou = false;
  for (let a = 0; a < 40 && !v.morte; a++) {
    for (let k = 0; k < 12 && v.momento && !v.morte; k++) {
      const m = v.momento;
      textos.push(m.titulo, m.texto, ...m.opcoes.flatMap(o => [o.texto, o.detalhe ?? '', o.bloqueio ?? '']));
      const op = m.opcoes.find(o => !o.bloqueio) ?? m.opcoes[0];
      v = executar(v, { tipo: 'decidir', opcaoId: op.id }).vida;
    }
    if (v.morte) break;
    if (!comecou && idade(v) >= 17 && podeTentar(podeComecarCnh(v))) {
      const r = executar(v, { tipo: 'cnh' }); v = r.vida; comecou = true;
      if (r.resultado) textos.push(r.resultado);
    }
    const l = leituraDaAutoescola(v); if (l) textos.push(l);
    v = avancarAno(v).vida;
  }
  textos.push(...v.biografia.map(b => b.texto));
  return textos;
}

describe('A carteira de motorista lê o país onde se mora', () => {
  for (const pais of ['DE', 'JP', 'US']) {
    it(`${pais}: nenhum "Detran" no caminho da carteira`, () => {
      const cidades = cidadesDoPais(pais);
      const ruins: string[] = [];
      for (let k = 0; k < 2; k++) {
        const textos = tirarCarteira(cidades[(k * 5) % cidades.length].id, 6300 + k * 17);
        expect(textos.some(t => /habilita|carteira|direção|autoescola|Fahrschule|motorista/i.test(t))).toBe(true);
        for (const t of textos) if (/Detran/.test(t)) ruins.push(t);
      }
      expect(ruins).toEqual([]);
    }, 300_000);
  }
});
