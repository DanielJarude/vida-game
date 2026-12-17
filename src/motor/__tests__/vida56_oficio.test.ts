/**
 * VIDA 56 · as profissões rasas: cada família da 53 passa de catorze casos próprios; cada profissão do consultório tem
 * o seu caso; os casos respeitam a época; a resposta deixa marca, a marca abre a continuação anos depois e aparece no
 * desenho do lugar de trabalho; dez anos de carreira sem repetir caso.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar56';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { adulto } from './cenarios';
import { rngDe } from '../rng';
import { ocupacao } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { CASOS48, fecharAnoOfi48, ofi48De, responder48, respostas48 } from '../v44/oficio/oficio48';
import { CASOS56B, FAMILIAS56, MARCAS56, marcasVivas56 } from '../v56/oficio/oficio56';
import { Lugar56 } from '../../ui/v56/Lugar56';
import type { Vida } from '../tipos';

const noAno = (v: Vida, ano: number): Vida => { const i = v.t - v.eu.tNasc; v.t = ano * 12 + 3; v.eu.tNasc = v.t - i; return v; };
function em(oc: string, ano: number, semente = 31): Vida {
  const v = noAno(adulto(33, { semente }), ano);
  contratar(v, rngDe('t56o', oc, ano), ocupacao(oc), 'oportunidade');
  return v;
}
const OC: Record<string, string[]> = {
  consultorio: ['nutricionista', 'fisioterapeuta', 'farmaceutico', 'tec_radiologia', 'agente_saude', 'veterinario', 'dentista'],
  prancheta: ['arquiteto'], reparticao: ['tecnico_publico'], aula: ['professor_idiomas', 'professor_musica', 'professor_danca', 'instrutor_tecnico'], apito: ['arbitro_nacional'], comissao: []
};

describe('VIDA 56 · as profissões rasas', () => {
  it('cada família passa de catorze casos próprios, e todo caso novo diz o efeito de cada resposta', () => {
    for (const f of FAMILIAS56) expect(CASOS48.filter(c => c.fam?.includes(f)).length, f).toBeGreaterThanOrEqual(14);
    expect(CASOS56B.length).toBeGreaterThanOrEqual(60);
    expect(new Set(CASOS56B.map(c => c.tipo)).size).toBe(CASOS56B.length);
  });

  it('as ocupações de cada família existem, caem na família certa, e cada profissão do consultório tem o seu caso', () => {
    for (const [f, ocs] of Object.entries(OC)) for (const id of ocs) {
      const v = em(id, 2010);
      const o = ofi48De(v);
      expect(o?.familia, id).toBe(f);
      const proprios = CASOS56B.filter(c => c.fam?.includes(f) && (!c.quando || c.quando(v, o!)));
      expect(proprios.length, id).toBeGreaterThanOrEqual(8);
      for (const c of proprios) {
        expect(c.intro(v, o!).length, c.tipo).toBeGreaterThan(40);
        const rs = c.respostas(v, o!);
        expect(rs.length, c.tipo).toBeGreaterThanOrEqual(1);
        expect(rs.filter(r => r.padrao).length, `${c.tipo}: uma resposta padrão`).toBe(1);
        for (const r of rs) expect(r.sobre.length, `${c.tipo}/${r.id}`).toBeGreaterThan(8);
      }
    }
    const so = (id: string, tipo: string) => { const v = em(id, 2010); const o = ofi48De(v)!; const c = CASOS56B.find(y => y.tipo === tipo)!; return !c.quando || c.quando(v, o); };
    for (const [id, tipo] of [['nutricionista', 'v56_nutri_transtorno'], ['fisioterapeuta', 'v56_fisio_atleta'], ['farmaceutico', 'v56_farm_controlado'], ['tec_radiologia', 'v56_radio_dose'], ['agente_saude', 'v56_acs_area'], ['veterinario', 'v56_vet_eutanasia'], ['dentista', 'v56_odonto_medo']]) {
      expect(so(id, tipo), `${id} tem ${tipo}`).toBe(true);
      expect(so(id === 'dentista' ? 'nutricionista' : 'dentista', tipo), `${tipo} é só de ${id}`).toBe(false);
    }
  });

  it('os casos com data só aparecem na época deles', () => {
    const cabe = (id: string, tipo: string, ano: number) => { const v = em(id, ano); const o = ofi48De(v)!; const c = CASOS56B.find(y => y.tipo === tipo)!; return !c.quando || c.quando(v, o); };
    expect(cabe('arquiteto', 'v56_arq_cad', 1985)).toBe(false);
    expect(cabe('arquiteto', 'v56_arq_cad', 1995)).toBe(true);
    expect(cabe('arquiteto', 'v56_arq_cad', 2010)).toBe(false);
    expect(cabe('tecnico_publico', 'v56_pub_ficha', 1972)).toBe(true);
    expect(cabe('tecnico_publico', 'v56_pub_ficha', 1990)).toBe(false);
    expect(cabe('tecnico_publico', 'v56_pub_acesso', 2011)).toBe(false);
    expect(cabe('tecnico_publico', 'v56_pub_acesso', 2013)).toBe(true);
    expect(cabe('arbitro_nacional', 'v56_apito_video', 2015)).toBe(false);
    expect(cabe('arbitro_nacional', 'v56_apito_video', 2019)).toBe(true);
    expect(cabe('nutricionista', 'v56_cons_pandemia', 2020)).toBe(true);
    expect(cabe('nutricionista', 'v56_cons_pandemia', 2023)).toBe(false);
  });

  it('a resposta deixa a marca; a marca abre a continuação anos depois e some quando vence', () => {
    const v = em('arquiteto', 2005);
    const o = ofi48De(v)!;
    const volta = CASOS56B.find(c => c.tipo === 'v56_arq_rachadura')!;
    expect(volta.quando!(v, o)).toBe(false);
    o.casos = [{ id: 'x1', tipo: 'v56_arq_estrutura', mes: 3, titulo: 'Mais fino, mais barato' }];
    responder48(v, 'x1', 'calar');
    expect(o.marcas).toEqual({ estrutura_fina: 2014 });
    expect(marcasVivas56(v, o)).toEqual(['estrutura_fina']);
    // O caso que deixou a marca não volta enquanto ela vale.
    expect(CASOS56B.find(c => c.tipo === 'v56_arq_estrutura')!.quando!(v, o)).toBe(false);
    v.t += 24; expect(volta.quando!(v, o)).toBe(false);
    v.t += 12; expect(volta.quando!(v, o)).toBe(true);
    v.t += 12 * 8; expect(marcasVivas56(v, o)).toEqual([]);
    // A resposta dada pelo jogo (sem você decidir) não deixa marca.
    const w = em('arquiteto', 2005);
    const p = ofi48De(w)!;
    p.casos = [{ id: 'x2', tipo: 'v56_arq_estrutura', mes: 3, titulo: 'x' }];
    responder48(w, 'x2', 'calar', true);
    expect(p.marcas).toBeUndefined();
    // Toda marca usada nos casos tem desenho e legenda.
    const usadas = new Set<string>();
    const vv = em('arquiteto', 2010); const oo = ofi48De(vv)!;
    for (const c of CASOS56B) { let rs: ReturnType<typeof respostas48> = []; try { rs = c.respostas(vv, oo); } catch { rs = []; } for (const r of rs) { if (r.marca) usadas.add(r.marca.id); if (r.risco?.marca) usadas.add(r.risco.marca.id); } }
    for (const id of usadas) expect(MARCAS56[id], id).toBeTruthy();
    expect(usadas.size).toBeGreaterThanOrEqual(12);
  });

  it('dez anos na mesma profissão sem repetir caso', () => {
    for (const id of ['veterinario', 'farmaceutico', 'arquiteto', 'tecnico_publico', 'professor_musica', 'professor_idiomas', 'arbitro_nacional']) {
      const v = em(id, 2008);
      const vistos = new Set<string>();
      for (let k = 0; k < 10; k++) {
        const o = ofi48De(v)!;
        expect(o.casos.length, `${id} no ano ${k}`).toBe(2);
        for (const c of o.casos) { expect(vistos.has(c.tipo), `${id}: ${c.tipo} repetido no ano ${k}`).toBe(false); vistos.add(c.tipo); responder48(v, c.id, respostas48(v, o, c)[0].id); }
        fecharAnoOfi48(v, o.ano);
        v.t += 12;
      }
    }
  }, 120000);

  it('o desenho do lugar muda com os feitos, a chefia, o cansaço e as marcas; nada nele parece botão', () => {
    const d = (p: Partial<Parameters<typeof Lugar56>[0]>) => renderToStaticMarkup(createElement(Lugar56, { familia: 'prancheta', feitos: 0, clima: 50, estresse: 20, marcas: [], conta: false, ...p }));
    expect(d({})).toContain('data-quadros56="0"');
    expect(d({ feitos: 5 })).toContain('data-quadros56="5"');
    expect(d({ feitos: 40 })).toContain('data-quadros56="8"');
    expect(d({ clima: 80 })).toContain('data-chefia56="bem"');
    expect(d({ clima: 20 })).toContain('data-chefia56="mal"');
    expect(d({ conta: true })).toContain('data-chefia56=""');
    expect(d({ estresse: 90 })).toContain('data-pilha56="3"');
    const com = d({ marcas: ['estrutura_fina', 'premio'] });
    expect(com).toContain('data-marcas56="estrutura_fina premio"');
    expect(com).toContain('a planta com a estrutura riscada');
    expect(com.length).toBeGreaterThan(d({}).length);
    for (const f of FAMILIAS56) expect(d({ familia: f })).toContain(`data-lugar56="${f}"`);
    expect(com).not.toMatch(/<button|onclick|cursor:pointer/i);
  });
});
