/**
 * VIDA 53 · Fase 8 — os cargos vazios: o registro único (cada ocupação jogável tem um módulo de ofício ou uma trajetória
 * de situações própria) e as famílias novas da mesa do ofício (a saúde sem módulo, a arquitetura, a repartição, a aula,
 * o apito e a comissão técnica dos outros esportes).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43';
import '../sistemas/extrasCarregar44';
import '../sistemas/extrasCarregar53';
import { beforeAll, describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { transacao } from '../nucleo';
import { rngDe } from '../rng';
import { contratar } from '../sistemas/trabalho';
import { OCUPACOES, ocupacao } from '../dados/ocupacoes';
import { CASOS48, familia48, ofi48De } from '../v44/oficio/oficio48';
import { FAMILIAS53B } from '../v53/oficio/oficio53b';
import { modulosDaTrilha53 } from '../v53/registroOficios53';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });

function empregado(ocId: string, semente = 5308): Vida {
  return transacao(adulto(36, { semente, municipioId: 'sao-paulo-sp' }), x => {
    delete x.vp44; x.trabalho.atual = undefined;
    contratar(x, rngDe(x.id, 't53f8', ocId), ocupacao(ocId));
  }).vida;
}

describe('VIDA 53 · Fase 8 · o registro único', () => {
  it('nenhuma ocupação jogável fica sem módulo de ofício nem trajetória de situações', () => {
    const vazias = [...new Set(OCUPACOES.map(o => o.trilha))].filter(t => modulosDaTrilha53(t).length === 0);
    expect(vazias).toEqual([]);
  });

  it('os cargos rasos da auditoria agora têm a mesa do ofício', () => {
    for (const [id, fam] of [['arbitro', 'apito'], ['nutricionista', 'consultorio'], ['farmaceutico', 'consultorio'], ['tec_radiologia', 'consultorio'], ['veterinario', 'consultorio'], ['dentista', 'consultorio'], ['arquiteto', 'prancheta'], ['tecnico_publico', 'reparticao'], ['professor_idiomas', 'aula'], ['tecnico_basquete', 'comissao']] as const) {
      expect(familia48(empregado(id)), id).toBe(fam);
    }
    expect(familia48(empregado('tecnico_futebol'))).toBeUndefined();
  });

  it('cada família nova tem casos próprios, com uma resposta padrão', () => {
    for (const f of FAMILIAS53B) expect(CASOS48.filter(c => c.fam?.includes(f)).length, f).toBeGreaterThanOrEqual(4);
    const v = empregado('arbitro');
    const o = transacao(v, x => { ofi48De(x); }).vida.vp44!.ofi!;
    expect(o.familia).toBe('apito');
    expect(o.casos.length).toBeGreaterThan(0);
  });
});
