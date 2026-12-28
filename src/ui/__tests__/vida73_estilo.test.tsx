/** VIDA 73 — mais tatuagens, projetos, cortes, barbas e cores: tudo com desenho próprio, sem repetir, e aceito pelo motor. */
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { adulto } from '../../motor/__tests__/cenarios';
import { BARBAS, CORES_TINTA, CORTES, NOME_COR } from '../../motor/dados/estilo';
import { BARBAS_73, CORTES_73, TINTAS_73 } from '../../motor/dados/aparencia73';
import { DESENHOS, desenhoDeTatuagem, MODELOS_DE_COMPOSICAO, regioesDoDesenho } from '../../motor/dados/tatuagens';
import { DESENHOS_73, MODELOS_73 } from '../../motor/dados/tatuagens73';
import { disponibilidadeAparencia, mudarAparencia } from '../../motor/sistemas/estilo';
import { Retrato } from '../avatar/Retrato';
import { CabeloDeCostas } from '../avatar/identidade13';
import { DesenhoDaTatuagem } from '../avatar/tatuagens';

const arte = (id: string) => { return renderToStaticMarkup(createElement(DesenhoDaTatuagem, { id, tinta: '#111', cor: (c: string) => c, traco: 1 })); };
const base = adulto(30, { semente: 5, genero: 'masculino' });
const rosto = (mudanca: object, idade = 30) => renderToStaticMarkup(<Retrato visual={{ ...base.eu.visual, corCabelo: 'castanho', ...mudanca }} genero="masculino" idade={idade} semente="x" tamanho={100} />);

describe('VIDA 73 · estilo', () => {
  it('40 tatuagens novas: ids e nomes sem repetir, arte própria e lugar no corpo em cada tamanho', () => {
    expect(DESENHOS_73.length).toBe(40);
    expect(new Set(DESENHOS.map(d => d.id)).size).toBe(DESENHOS.length);
    expect(new Set(DESENHOS.map(d => d.nome)).size).toBe(DESENHOS.length);
    const vistas = new Set<string>();
    for (const d of DESENHOS_73) {
      const a = arte(d.id);
      expect(a.length, d.id).toBeGreaterThan(200);
      expect(a, d.id).not.toMatch(/NaN|undefined|Infinity/);
      vistas.add(a);
      for (const t of d.tamanhos) expect(regioesDoDesenho(d, t).length, `${d.id} ${t}`).toBeGreaterThan(0);
    }
    expect(vistas.size).toBe(40);
  });
  it('26 projetos novos: desenhos que existem, no tamanho que cada um aceita, sem peça repetida fora do par', () => {
    expect(MODELOS_73.length).toBe(26);
    expect(new Set(MODELOS_DE_COMPOSICAO.map(m => m.id)).size).toBe(MODELOS_DE_COMPOSICAO.length);
    expect(new Set(MODELOS_DE_COMPOSICAO.map(m => m.nome)).size).toBe(MODELOS_DE_COMPOSICAO.length);
    for (const m of MODELOS_73) for (const p of m.pecas) {
      const d = desenhoDeTatuagem(p.desenho);
      expect(d, `${m.id}: ${p.desenho}`).toBeTruthy();
      expect(d!.tamanhos, `${m.id}: ${p.desenho} ${p.tamanho}`).toContain(p.tamanho);
      if (d!.regioes?.length) expect(d!.regioes, `${m.id}: ${p.desenho}`).toContain(p.regiao);
    }
  });
  it('16 cortes e 8 barbas novos: cada um é uma forma diferente das outras, em toda idade, e o motor aceita', () => {
    expect([CORTES_73.length, BARBAS_73.length]).toEqual([16, 8]);
    const cortes = new Map(CORTES.map(c => [c.id, rosto({ cabelo: c.id, textura: 'liso' })]));
    expect(new Set(cortes.values()).size).toBe(CORTES.length);
    for (const c of CORTES_73) {
      for (const textura of ['liso', 'cacheado', 'crespo']) for (const i of [9, 30, 75]) expect(rosto({ cabelo: c.id, textura }, i), `${c.id} ${textura} ${i}`).not.toMatch(/NaN|undefined|Infinity/);
      expect(renderToStaticMarkup(<CabeloDeCostas cabelo={c.id} cor="#222222" />)).toContain('path');
      const v = structuredClone(base);
      expect(disponibilidadeAparencia(v, { cabelo: c.id }).grau, c.id).toBe('permitido');
      mudarAparencia(v, { cabelo: c.id });
      expect(v.eu.visual.cabelo).toBe(c.id);
    }
    const barbas = BARBAS.map(b => rosto({ barba: b.id === 'nenhuma' ? undefined : b.id }));
    expect(new Set(barbas).size).toBe(BARBAS.length);
    for (const b of barbas) expect(b).not.toMatch(/NaN|undefined|Infinity/);
  });
  it('as tintas novas têm nome e cor próprios', () => {
    const cores = CORES_TINTA.map(c => rosto({ corCabelo: c }));
    expect(new Set(cores).size).toBe(CORES_TINTA.length);
    for (const c of Object.keys(TINTAS_73)) expect(NOME_COR[c]).toContain('(tinta)');
  });
});
