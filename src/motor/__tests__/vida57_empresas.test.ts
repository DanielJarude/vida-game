/**
 * VIDA 57 · fase 5: a mesa do dono por porte e por ramo. Conta os casos, confere que nenhum assunto de S.A. chega à
 * empresa pequena, que o mesmo assunto não aparece igual em portes diferentes e que cada resposta diz o que faz.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { adulto } from './cenarios';
import { transacao } from '../nucleo';
import { criarRng, rngDe } from '../rng';
import { abrirNegocio } from '../sistemas/negocio';
import { MODELOS43, gerarMesa43, responderMesa43, type Ctx } from '../v43/mesa43';
import { c43De } from '../v43/comum43';
import type { Alvo43 } from '../v43/empresa/empresa43';
import { CASOS57, FAIXA_DOS_ANTIGOS57, modeloDoCaso57 } from '../v57/empresa/mesa57';
import { faixa57, familia57, type Faixa57, type Familia57 } from '../v57/empresa/ramo57';
import type { Vida } from '../tipos';

const empresa = (tipo: string, faturamento: number, equipe = 5, nome = 'Firma Teste'): Alvo43 =>
  ({ chave: `neg:${tipo}:${faturamento}`, nome, n: { tipo, nome, faturamentoAno: faturamento, capital: 20000, clientela: 50, reputacao: 50, caixa: 0, equipe: Array.from({ length: equipe }, (_, k) => ({ pessoaId: `p${k}`, tInicio: 0, funcao: 'x', salario: 1 })) } } as unknown as Alvo43);
const ctx = (emps: Alvo43[], ano = 2020, br = true): Ctx => ({ v: { financas: { conta: 0 } } as unknown as Vida, emps, ano, br });
const PEQUENA = 60000, MEDIA = 3000000, GRANDE = 900000000;
const RAMOS: [Familia57, string][] = [['comida', 'lanchonete'], ['loja', 'comercio'], ['transporte', 'transportadora'], ['saude', 'clinica_vet'], ['servico', 'salao'], ['oficina', 'oficina'], ['obra', 'empreiteira'], ['online', 'loja_online'], ['industria', 'confeccao'], ['hospedagem', 'agencia_viagens'], ['veiculos', 'revenda_veiculos'], ['combustivel', 'posto']];

describe('VIDA 57 · a mesa do dono por porte e ramo', () => {
  it('o porte sai do faturamento e o ramo sai do tipo', () => {
    const v = {} as Vida;
    expect(faixa57(v, empresa('lanchonete', PEQUENA))).toBe('p');
    expect(faixa57(v, empresa('lanchonete', MEDIA))).toBe('m');
    expect(faixa57(v, empresa('lanchonete', GRANDE))).toBe('g');
    for (const [fam, tipo] of RAMOS) expect(familia57(empresa(tipo, PEQUENA)), tipo).toBe(fam);
  });

  it('há pelo menos dez casos próprios por faixa e quatro por ramo', () => {
    const proprios = (f: Faixa57) => CASOS57.filter(k => !k.fam && k.faixa.length === 1 && k.faixa[0] === f).length;
    expect(proprios('p')).toBeGreaterThanOrEqual(10);
    expect(proprios('m')).toBeGreaterThanOrEqual(10);
    expect(proprios('g')).toBeGreaterThanOrEqual(10);
    for (const [fam] of RAMOS) expect(CASOS57.filter(k => k.fam?.length === 1 && k.fam[0] === fam).length, fam).toBeGreaterThanOrEqual(4);
    const ids = CASOS57.map(k => k.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(MODELOS43.filter(m => m.id === id).length, id).toBe(1);
  });

  it('nenhum assunto de S.A. vale para a empresa pequena, e nenhum da pequena vale para a S.A.', () => {
    for (const [, tipo] of RAMOS) {
      for (const ano of [1960, 1995, 2024]) {
        const p = ctx([empresa(tipo, PEQUENA)], ano), g = ctx([empresa(tipo, GRANDE)], ano);
        for (const m of MODELOS43.filter(x => x.area === 'dono')) {
          if (m.id.startsWith('g57_')) expect(m.quando(p), `${m.id} na pequena`).toBe(false);
          if (m.id.startsWith('p57_') || m.id.startsWith('m57_')) expect(m.quando(g), `${m.id} na grande`).toBe(false);
          if (FAIXA_DOS_ANTIGOS57[m.id] && !FAIXA_DOS_ANTIGOS57[m.id].includes('g')) expect(m.quando(g), `${m.id} (antigo) na grande`).toBe(false);
          if (FAIXA_DOS_ANTIGOS57[m.id] && !FAIXA_DOS_ANTIGOS57[m.id].includes('p')) expect(m.quando(p), `${m.id} (antigo) na pequena`).toBe(false);
        }
      }
    }
  });

  it('com duas empresas, o assunto escolhe a do porte certo', () => {
    const c = ctx([empresa('lanchonete', PEQUENA, 2, 'Lanchonete'), empresa('industria', GRANDE, 900, 'Indústria S.A.')]);
    for (const k of CASOS57) {
      const m = modeloDoCaso57(k);
      if (!m.quando(c)) continue;
      for (let s = 0; s < 6; s++) {
        const d = m.dados!(c, rngDe('t57', k.id, s));
        expect(k.faixa, `${k.id} → ${d.nome}`).toContain(d.faixa);
        if (k.id.startsWith('g57_')) expect(d.nome).toBe('Indústria S.A.');
        if (k.id.startsWith('p57_')) expect(d.nome).toBe('Lanchonete');
      }
    }
  });

  it('na mesma faixa de ano, a pequena, a média e a grande não recebem o mesmo texto', () => {
    const textos = (fat: number) => {
      const c = ctx([empresa('comercio', fat, 6, 'Casa Lima')]);
      return MODELOS43.filter(m => m.area === 'dono' && CASOS57.some(k => k.id === m.id) && m.quando(c)).map(m => { const d = m.dados!(c, rngDe('t57b', m.id)); return m.montar(c, d, 0).texto; });
    };
    const p = textos(PEQUENA), me = textos(MEDIA), g = textos(GRANDE);
    expect(p.length).toBeGreaterThanOrEqual(14);
    expect(me.length).toBeGreaterThanOrEqual(12);
    expect(g.length).toBeGreaterThanOrEqual(12);
    expect(p.filter(t => g.includes(t))).toEqual([]);
    expect(me.filter(t => g.includes(t))).toEqual([]);
    // A pequena e a média dividem só os assuntos do ramo (o texto é do ramo, não do porte).
    const comuns = p.filter(t => me.includes(t));
    expect(comuns.length).toBeLessThanOrEqual(4);
  });

  it('cada caso tem três respostas, o efeito dito antes e, onde há risco, a chance escrita', () => {
    for (const k of CASOS57) {
      expect(k.o.length, k.id).toBeGreaterThanOrEqual(3);
      expect(new Set(k.o.map(o => o.id)).size, k.id).toBe(k.o.length);
      for (const o of k.o) {
        expect(o.r.length, `${k.id}/${o.id} rótulo`).toBeGreaterThanOrEqual(5);
        expect(o.e.length, `${k.id}/${o.id} efeito`).toBeGreaterThan(8);
        if (o.risco) expect(o.e, `${k.id}/${o.id} diz a chance`).toMatch(/chance|chances|metade|terço|terços|quarto/i);
        // O que mexe no caixa em 2% ou mais tem de dizer número antes.
        const maior = Math.max(Math.abs(o.s[1].caixa ?? 0), Math.abs(o.s[1].bolso ?? 0), Math.abs(o.risco?.[1][1].caixa ?? 0));
        if (maior >= 4) expect(o.e, `${k.id}/${o.id} diz o tamanho`).toMatch(/\d|bastante|muito|pesad|alto|caro/);
      }
      for (const ano of [1950, 1985, 2024]) for (const br of [true, false]) {
        const t = k.x({ nome: 'Casa Lima', ano, br, faixa: k.faixa[0], familia: k.fam?.[0] ?? 'loja', equipe: 4 });
        expect(t, k.id).toContain('Casa Lima');
        expect(t, k.id).not.toMatch(/undefined|NaN|\[object/);
      }
    }
  });

  it('as palavras de época não aparecem antes da hora', () => {
    for (const k of CASOS57) {
      if ((k.desde ?? 0) > 1950) continue;
      const t = k.x({ nome: 'Casa Lima', ano: 1950, br: true, faixa: k.faixa[0], familia: k.fam?.[0] ?? 'loja', equipe: 4 }) + k.o.map(o => `${o.r} ${o.e} ${o.s[0]} ${o.risco?.[1][0] ?? ''}`).join(' ');
      expect(t, k.id).not.toMatch(/aplicativo|internet|celular|site\b|on-line|e-mail|maquininha|câmera|televis|planilha|rede social|redes sociais|PIX|Simples|MEI\b|eSocial/i);
    }
  });

  it('numa vida de verdade, a lanchonete recebe assuntos de empresa pequena e do ramo, por vinte anos', () => {
    let v = transacao(adulto(30, { semente: 571 }), x => { x.financas.conta = 80000; x.trabalho.experiencia['alimentacao'] = 60; abrirNegocio(x, criarRng(1), 'lanchonete'); }).vida;
    const vistos = new Set<string>();
    for (let ano = 0; ano < 20; ano++) {
      v = transacao(v, x => {
        x.t += 12;
        gerarMesa43(x);
        for (const s of [...c43De(x).mesa]) {
          if (s.area === 'dono') { vistos.add(s.modelo); expect(s.modelo, s.modelo).not.toMatch(/^(g57_|m57_)/); expect(s.opcoes.length).toBeGreaterThanOrEqual(2); }
          const texto = responderMesa43(x, s.id, s.opcoes[0].id);
          expect(texto).not.toMatch(/perdeu o sentido/);
        }
      }).vida;
      if (!v.caminhos.negocio || v.caminhos.negocio.estado === 'fechado') break;
    }
    expect([...vistos].filter(id => id.startsWith('p57_') || id.startsWith('r57_comida')).length, [...vistos].join(',')).toBeGreaterThanOrEqual(5);
    expect(Number.isFinite(v.financas.conta)).toBe(true);
  }, 300000);
});
