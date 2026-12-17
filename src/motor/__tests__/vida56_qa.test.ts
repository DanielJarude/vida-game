/**
 * VIDA 56 · as vidas de teste (docs/vida56-qa): só grava quando pedido (VIDA_QA=1), para não reescrever os arquivos a
 * cada bateria. Importar pelo menu do jogo, ou pôr no espaço de save pelo roteiro de capturas.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { nova, viverAte } from './ajuda';
import { adulto } from './cenarios';
import { executar, type Acao } from '../acoes';
import { rngDe } from '../rng';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { rodarGanchosDoAno39 } from '../sistemas/ganchosDoAno39';
import { proximoCaso56, berco56De } from '../v56/familia/berco56';
import { hosp56De } from '../v56/hospital/hospital56';
import { reit56De } from '../v56/reitoria/reitoria56';
import { anoDe } from '../tempo';
import type { Vida } from '../tipos';

const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const gravar = (n: string, v: Vida) => { v.momento = null; delete (v as { fila?: unknown }).fila; writeFileSync(`docs/vida56-qa/vida56-${n}.json`, JSON.stringify(v)); };
const comCaso = (v: Vida): Vida => { const c = proximoCaso56(v); if (c && !v.berco56?.caso) { const b = berco56De(v); b.caso = c.id; b.ano = anoDe(v.t); } return v; };

describe('VIDA 56 · vidas de teste', () => {
  it.skipIf(!process.env.VIDA_QA)('grava as cinco vidas', () => {
    gravar('berco-pobre', comCaso(viverAte(nova({ semente: 4242, municipioId: 'campinas-sp', classe: 'vulneravel' }), 13)));
    gravar('berco-bilionario', comCaso(viverAte(nova({ semente: 4242, municipioId: 'campinas-sp', fortuna: 'bilionaria' }), 18)));
    const h = adulto(44, { semente: 91, municipioId: 'campinas-sp' });
    const eh = contratar(h, rngDe('qa56h'), ocupacao('medico_hospital'), 'oportunidade'); eh.tInicio = h.t - 96; eh.desempenho = 75;
    hosp56De(h); rodarGanchosDoAno39(h, rngDe('qa56h_ano'));
    gravar('hospital', h);
    let s = adulto(34, { semente: 57, municipioId: 'campinas-sp' });
    const es = contratar(s, rngDe('qa56s'), ocupacao('operador_producao'), 'oportunidade'); es.tInicio = s.t - 60; es.contrato = 'clt';
    s = executar(s, P({ o: 'sindicato56', acao: 'filiar' })).vida;
    expect(s.sind56).toBeTruthy();
    gravar('sindicato', s);
    const r = adulto(42, { semente: 56 });
    r.educacao.concluidos.push({ cursoId: 'doutorado', nome: 'Doutorado', nivel: 'doutorado', area: 'educacao', tFim: r.t - 120, instituicao: 'x' });
    const er = contratar(r, rngDe('qa56r'), ocupacao('professor_univ'), 'oportunidade'); er.tInicio = r.t - 72;
    reit56De(r);
    gravar('reitoria', r);
  }, 600000);
});
