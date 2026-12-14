/**
 * VIDA 53 · Fase 5.3 — os pools pequenos: a mesa do e-sports (de 7 para cerca de 25), a escrita e a luta com assuntos
 * próprios; a fama na rua deixa de se repetir (espera dois anos e muda o texto).
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar40';
import '../sistemas/extrasCarregar41';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar53';
import { MODELOS42 } from '../v42/mesa42';
import { MESA53 } from '../v53/mesa/mesa53';
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarMundo } from '../mundo/carregar';
import { nova, viverAte } from './ajuda';
import { criarRng } from '../rng';
import { novaPropriedade, povoar } from '../v18/rural/fazenda18';
import { ACONTECIMENTOS_53_FAZENDA, SITUACOES_FAZENDA53 } from '../conteudo/acontecimentos53Fazenda';
import { CATALOGO } from '../conteudo/catalogo';
import type { Imovel } from '../tipos';
import { MESA53B } from '../v53/mesa/mesa53b';
import { MODELOS43 } from '../v43/mesa43';
import { OFICIO53 } from '../v53/oficio/oficio53';
import { CASOS48 } from '../v44/oficio/oficio48';
import { VELHICE53 } from '../v53/velhice/velhice53';
import { tipoTrav44 } from '../v44/travessia/travessia44';

beforeAll(async () => { await carregarMundo(); });

describe('VIDA 53 · os pools pequenos', () => {
  it('a mesa do e-sports passa de 7 para cerca de 25 assuntos; escrita e luta ganham os seus', () => {
    expect(MESA53.esports).toBeGreaterThanOrEqual(16);
    expect(MESA53.escrita).toBeGreaterThanOrEqual(5);
    expect(MESA53.luta).toBeGreaterThanOrEqual(4);
    expect(new Set(MODELOS42.map(m => m.id)).size).toBe(MODELOS42.length);
  });

  it('cada assunto novo monta com opções e efeito dito antes', () => {
    const c = { v: { id: 'x', t: 2020 * 12, moradia: { municipioId: 'sao-paulo-sp' }, eu: { genero: 'feminino' }, mente: { estresse: 20 }, corpo: { saude: 80 } } as never, fam: 'esports', ling: 'escrita' as const, nivel: 3, ano: 2020, br: true };
    for (const m of MODELOS42.filter(x => /^(e53|esc53|luta53)_/.test(x.id))) {
      const mt = m.montar(c, { nome: 'Fulano', valor: 1000 }, 0);
      expect(mt.opcoes.length, m.id).toBeGreaterThanOrEqual(2);
      for (const o of mt.opcoes) expect(o.efeito, `${m.id}/${o.id}`).toBeTruthy();
    }
  });
});

describe('VIDA 53 · o assunto da fazenda', () => {
  it('a fazenda passa de 6 para 20 acontecimentos; um assunto por ano, sem repetir antes de seis anos', () => {
    expect(SITUACOES_FAZENDA53 + 6).toBeGreaterThanOrEqual(20);
    expect(CATALOGO.some(x => x.id === 'rural53_assunto')).toBe(true);
    let v = viverAte(nova({ semente: 5301, genero: 'masculino', municipioId: 'uberlandia-mg' } as never), 34);
    v.momento = null;
    const r = criarRng(53);
    const p = novaPropriedade(v, r, 'agricola', 120, 'uberlandia-mg', 'compra' as never);
    povoar(p, r, Math.floor(v.t / 12) + 1, 0.6);
    p.uso = 'producao';
    v.financas.bens.push({ id: 'im_f53', tipo: 'imovel', modeloId: 'sitio', nome: p.nome, valor: 0, precoPago: 0, tCompra: v.t, municipioId: p.municipioId, estado: 70, bairro: 'na zona rural', historia: [], dono: 'eu', tManutencao: v.t, rural: p } as unknown as Imovel);
    v.financas.conta = 5_000_000;
    const a = ACONTECIMENTOS_53_FAZENDA[0] as never as { quando: (c: unknown) => boolean; titulo: (c: unknown) => string; opcoes: { resolver: (c: unknown) => { efeito: () => void } }[] };
    const vistos: string[] = [];
    for (let k = 0; k < 6; k++) {
      const c = { v, r: criarRng(k) };
      expect(a.quando(c), `ano ${k}`).toBe(true);
      vistos.push(a.titulo(c));
      a.opcoes[1].resolver(c).efeito();
      expect(a.quando(c)).toBe(false);
      v.t += 12;
    }
    expect(new Set(vistos).size).toBe(6);
  });
});

describe('VIDA 53 · a mesa do técnico, da campanha e do dono; o ofício; a velhice', () => {
  it('cada lista cresce sem ids repetidos', () => {
    expect(MESA53B.tecnico).toBeGreaterThanOrEqual(7);
    expect(MESA53B.politica).toBeGreaterThanOrEqual(5);
    expect(MESA53B.dono).toBeGreaterThanOrEqual(6);
    expect(new Set(MODELOS43.map(m => m.id)).size).toBe(MODELOS43.length);
    expect(OFICIO53).toBeGreaterThanOrEqual(25);
    expect(new Set(CASOS48.map(m => m.tipo)).size).toBe(CASOS48.length);
    expect(VELHICE53).toBeGreaterThanOrEqual(12);
    const mods = tipoTrav44('velhice')!.modelos;
    expect(mods.filter(m => !m.ritual && !m.unico).length).toBeGreaterThanOrEqual(12);
    expect(mods[mods.length - 1].ritual).toBe('saida');
  });

  it('cada caso novo do ofício tem uma resposta padrão e o efeito dito antes', () => {
    for (const m of CASOS48.filter(x => x.tipo.startsWith('o53_'))) {
      const rs = m.respostas({} as never, { colegas: [] } as never);
      expect(rs.filter(r => r.padrao).length, m.tipo).toBe(1);
      for (const r of rs) expect(r.sobre, `${m.tipo}/${r.id}`).toBeTruthy();
    }
  });
});
