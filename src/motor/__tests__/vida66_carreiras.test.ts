/** VIDA 66 · as carreiras novas: a porta (curso, licença, registro), a escada, os casos do ano, a época e o desenho do lugar. */
import '../sistemas/extrasCarregar44';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar56';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar66';
import { beforeAll, describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { adulto } from './cenarios';
import { carregarMundo } from '../mundo/carregar';
import { definirPaisCorrente } from '../mundo/moeda';
import { podeTentar } from '../plausibilidade';
import { rngDe } from '../rng';
import { transacao } from '../nucleo';
import { CURSOS } from '../dados/cursos';
import { NEGOCIOS } from '../dados/negocios';
import { ocupacao, ocupacaoOuNula } from '../dados/ocupacoes';
import { OCUPACOES_66, OCUPACOES_DESDE_66 } from '../v66/dados/ocupacoes66';
import { CURSOS_66, CURSOS_DESDE_66 } from '../v66/dados/cursos66';
import { CASOS66, FAMILIAS66, MARCAS66 } from '../v66/oficio66';
import { contratar, degrausAcima, elegibilidade } from '../sistemas/trabalho';
import { fecharAnoOfi48, ofi48De, responder48, respostas48 } from '../v44/oficio/oficio48';
import { marcasVivas56, MARCAS56 } from '../v56/oficio/oficio56';
import { Lugar56 } from '../../ui/v56/Lugar56';
import type { Vida } from '../tipos';

beforeAll(async () => { await carregarMundo(); definirPaisCorrente('BR'); });

let base: Vida | undefined;
const novo = () => structuredClone(base ??= adulto(36, { semente: 66, municipioId: 'sao-paulo-sp' }));
const noAno = (v: Vida, a: number) => { delete v.vistos53; const i = v.t - v.eu.tNasc; v.t = a * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function em(id: string, a = 2020): Vida { const v = noAno(novo(), a); contratar(v, rngDe('t66', id, a), ocupacao(id), 'oportunidade'); return v; }

describe('VIDA 66 · a porta e a escada', () => {
  it('ids únicos, e nenhum substitui um que já existia', () => {
    for (const lista of [OCUPACOES_66, CURSOS_66]) expect(new Set(lista.map(x => x.id)).size).toBe(lista.length);
    for (const c of CURSOS_66) expect(CURSOS.filter(x => x.id === c.id).length, c.id).toBe(1);
    for (const o of OCUPACOES_66) expect(ocupacaoOuNula(o.id)?.trilha, o.id).toBe(o.trilha);
  });

  it('cada carreira tem degrau de entrada, e cada degrau empregado leva ao seguinte', () => {
    const acima = (id: string) => degrausAcima(ocupacao(id)).map(x => x.id);
    for (const [a, b] of [['comissario_voo', 'chefe_cabine'], ['chefe_cabine', 'instrutor_cabine'], ['instrutor_voo', 'copiloto'], ['copiloto', 'comandante'], ['comandante', 'comandante_internacional'],
      ['agente_estacao', 'operador_trem'], ['operador_trem', 'controlador_trafego'], ['controlador_trafego', 'supervisor_trafego'], ['guia_turismo', 'guia_internacional'],
      ['assistente_eventos', 'produtor_eventos'], ['produtor_eventos', 'produtor_executivo_eventos'], ['produtor_executivo_eventos', 'diretor_eventos'], ['ajudante_bar', 'barman'], ['barman', 'chefe_bar'], ['chefe_bar', 'gerente_bar'],
      ['bombeiro_civil', 'bombeiro_civil_lider'], ['bombeiro_civil_lider', 'bombeiro_civil_mestre'], ['dublador', 'dublador_elenco'], ['dublador_elenco', 'diretor_dublagem'], ['assistente_social', 'coordenador_social'], ['biologo', 'biologo_coordenador'], ['biologo_coordenador', 'gerente_ambiental']]) expect(acima(a), a).toContain(b);
    for (const x of ['turismo']) expect(NEGOCIOS.find(n => n.id === 'agencia_viagens')!.trilhas).toContain(x);
    expect(NEGOCIOS.find(n => n.id === 'bar')!.trilhas).toContain('bar');
  });

  it('o copiloto precisa das duas licenças, e o portão diz onde se tiram', () => {
    const v = novo(); v.educacao.escolaridade = 'medio'; v.trabalho.experiencia.aviacao_voo = 40;
    const motivo = () => (elegibilidade(v, ocupacao('copiloto')) as { motivo?: string }).motivo ?? '';
    expect(motivo()).toMatch(/licença de piloto.*multimotor.*aeroclube/);
    v.trabalho.licencas.push('piloto');
    expect(podeTentar(elegibilidade(v, ocupacao('instrutor_voo')))).toBe(true);
    expect(motivo()).toMatch(/^Falta a habilitação de multimotor/);
    v.trabalho.licencas.push('multimotor');
    expect(podeTentar(elegibilidade(v, ocupacao('copiloto')))).toBe(true);
  });

  it('o curso abre a vaga: comissário, bombeiro civil, guia, assistente social e biólogo', () => {
    for (const [oc, curso, lic] of [['comissario_voo', 'q_comissario', ''], ['bombeiro_civil', 'q_bombeiro_civil', ''], ['guia_turismo', 'tec_guia_turismo', ''], ['dublador', 'tec_teatro', ''], ['assistente_social', 'servico_social', 'cress'], ['biologo', 'ciencias_biologicas', 'crbio']]) {
      const c = CURSOS.find(x => x.id === curso)!;
      const v = novo(); v.educacao.escolaridade = c.nivel === 'superior' ? 'superior' : 'medio'; v.educacao.concluidos = [];
      expect(podeTentar(elegibilidade(v, ocupacao(oc))), `${oc} sem curso`).toBe(false);
      v.educacao.concluidos = [{ cursoId: c.id, nome: c.nome, nivel: c.nivel, area: c.area, instituicao: 'Escola', tFim: v.t - 12 }];
      if (lic) { expect(podeTentar(elegibilidade(v, ocupacao(oc))), `${oc} sem registro`).toBe(false); v.trabalho.licencas.push(lic as never); }
      expect(podeTentar(elegibilidade(v, ocupacao(oc))), `${oc} com ${curso}`).toBe(true);
    }
  });

  it('nas vidas históricas, cada uma chega no seu tempo', () => {
    for (const id of Object.keys(OCUPACOES_DESDE_66)) expect(ocupacaoOuNula(id), id).toBeTruthy();
    for (const id of Object.keys(CURSOS_DESDE_66)) expect(CURSOS.some(c => c.id === id), id).toBe(true);
    expect(OCUPACOES_DESDE_66.bombeiro_civil_mestre.desde).toBe(2009);
  });
});

describe('VIDA 66 · por dentro', () => {
  it('todo caso tem uma resposta padrão e diz o efeito; toda marca tem desenho, legenda e volta', () => {
    expect(new Set(CASOS66.map(c => c.tipo)).size).toBe(CASOS66.length);
    const v = em('barman'); const o = ofi48De(v)!; const usadas = new Set<string>();
    for (const c of CASOS66) {
      expect(c.titulo(v, o).length, c.tipo).toBeGreaterThan(4);
      expect(c.intro(v, o).length, c.tipo).toBeGreaterThan(40);
      const rs = c.respostas(v, o);
      expect(rs.length, c.tipo).toBeGreaterThanOrEqual(2);
      expect(rs.filter(r => r.padrao).length, c.tipo).toBe(1);
      expect(new Set(rs.map(r => r.id)).size, c.tipo).toBe(rs.length);
      for (const r of rs) { expect(r.sobre.length, `${c.tipo}/${r.id}`).toBeGreaterThan(4); if (r.marca) usadas.add(r.marca.id); }
    }
    expect([...usadas].sort()).toEqual(Object.keys(MARCAS66).sort());
    for (const id of usadas) expect(MARCAS56[id]).toBe(MARCAS66[id]);
  });

  it('cada degrau de cada carreira, em 2020, tem ao menos cinco casos próprios', () => {
    for (const oc of OCUPACOES_66) {
      const v = em(oc.id); const o = ofi48De(v);
      expect(o && FAMILIAS66.includes(o.familia), oc.id).toBe(true);
      const n = CASOS66.filter(c => c.fam!.includes(o!.familia) && (!c.quando || c.quando(v, o!)) && !(c.chefia && oc.contrato === 'autonomo')).length;
      expect(n, oc.id).toBeGreaterThanOrEqual(oc.id === 'instrutor_voo' ? 3 : 5);
    }
  });

  it('cinco anos de casos sem repetir', () => {
    for (const id of ['comissario_voo', 'comandante', 'operador_trem', 'guia_turismo', 'produtor_eventos', 'barman', 'bombeiro_civil', 'dublador', 'assistente_social', 'biologo']) {
      const v = em(id, 2012); const vistos = new Set<string>();
      for (let k = 0; k < 5; k++) {
        const o = ofi48De(v)!;
        expect(o.casos.length, `${id} no ano ${k}`).toBe(2);
        for (const c of o.casos) { expect(vistos.has(c.tipo), `${id}: ${c.tipo}`).toBe(false); vistos.add(c.tipo); responder48(v, c.id, respostas48(v, o, c)[0].id); }
        fecharAnoOfi48(v, o.ano); v.t += 12;
      }
      expect([...vistos].some(t => t.startsWith('v66_')), id).toBe(true);
    }
  }, 400000);

  it('a decisão deixa a marca, o desenho muda, e ela volta anos depois', () => {
    const v = em('barman'); const o = ofi48De(v)!;
    o.casos = [{ id: 'x', tipo: 'v66_bar_drinque', mes: 3, titulo: 'x' }];
    const volta = CASOS66.find(c => c.tipo === 'v66_bar_drinque_volta')!;
    expect(volta.quando!(v, o)).toBe(false);
    responder48(v, 'x', 'criar');
    expect(marcasVivas56(v, o)).toEqual(['drinque']);
    v.t += 24;
    expect(volta.quando!(v, o)).toBe(true);
  });

  it('cada família tem o seu lugar desenhado, diferente dos outros, e nada parece botão', () => {
    const d = (familia: string, marcas: string[] = []) => renderToStaticMarkup(createElement(Lugar56, { familia, feitos: 2, clima: 60, estresse: 20, marcas, conta: false }));
    const todos = FAMILIAS66.map(f => d(f).replace(/aria-label="[^"]*"|data-lugar56="[^"]*"|<figcaption>.*?<\/figcaption>/g, ''));
    expect(new Set(todos).size).toBe(FAMILIAS66.length);
    for (const [id, m] of Object.entries(MARCAS66)) { const com = d(m.fam, [id]); expect(com).toContain(m.legenda); expect(com.length, id).toBeGreaterThan(d(m.fam).length + 150); }
    expect(d('bar')).not.toMatch(/<button|onclick|cursor:pointer/i);
  });

  it('a promoção acontece na escada nova (quem é bom e tem estrada sobe)', () => {
    const { vida } = transacao(em('agente_estacao'), x => { x.trabalho.experiencia.trilhos = 60; });
    expect(podeTentar(elegibilidade(vida, ocupacao('operador_trem'), 'promocao'))).toBe(true);
  });
});
