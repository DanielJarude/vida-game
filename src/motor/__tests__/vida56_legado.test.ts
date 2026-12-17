/** VIDA 56 · a tela final conta a reitoria, o sindicato e a direção do hospital (e o registro não tem mais carreira por fazer). */
import { describe, expect, it } from 'vitest';
import { nova } from './ajuda';
import { anoDe } from '../tempo';
import { trajetorias56 } from '../v56/legado56';
import { CARREIRAS_FUTURAS53, modulosDaTrilha53 } from '../v53/registroOficios53';
import { rumos55 } from '../v55/rumos/rumos55';
import { adulto } from './cenarios';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { rngDe } from '../rng';

describe('VIDA 56 · o legado das carreiras novas', () => {
  it('quem não passou por nenhuma não ganha capítulo', () => {
    expect(trajetorias56(nova({ semente: 3 }))).toEqual([]);
  });

  it('a reitoria, o sindicato e o hospital viram trajetórias, com o cargo mais alto e o que ficou', () => {
    const v = nova({ semente: 3, genero: 'feminino' });
    const ano = anoDe(v.t);
    v.passado56 = {
      reitoria: [{ cargos: ['chefe', 'diretor', 'reitor'], de: ano - 20, ate: ano - 2, mandatos: 2, obras: 3, livro: [`${ano - 4} · Inaugurou o restaurante universitário.`] }],
      sindicato: { nome: 'Sindicato dos Professores', cargo: 'presidente', de: ano - 30, ate: ano - 21, mandatos: 2, greves: 3 },
      hospital: { nome: 'Hospital São Lucas', cargo: 'diretora geral', de: ano - 10, ate: ano - 1, leitos: 220, obras: 2 }
    };
    const ts = trajetorias56(v);
    expect(ts.map(t => t.id)).toEqual(['reitoria56:0', 'sindicato56:0', 'hospital56:0']);
    const [r, s, h] = ts;
    expect(r.titulo).toContain('reitora');
    expect(r.resumo).toContain('2 mandatos');
    expect(r.resumo).toContain('3 obras');
    expect(r.detalhe[0].linhas[0]).toContain('restaurante');
    expect(r.ativa).toBe(false);
    expect(s.resumo).toContain('presidente do sindicato');
    expect(s.resumo).toContain('3 greves');
    expect(s.realizacoes).toContain('Presidiu o sindicato');
    expect(h.resumo).toContain('220 leitos');
    expect(h.realizacoes).toContain('Dirigiu o hospital');
    expect(r.periodo).toBe(`${ano - 20}–${ano - 2}`);
  });

  it('quem só se filiou, sem cargo nem greve, não ganha capítulo de sindicato', () => {
    const v = nova({ semente: 3 });
    v.passado56 = { sindicato: { nome: 'Sindicato dos Comerciários', cargo: 'filiado', de: 2040, ate: 2044, mandatos: 0, greves: 0 } };
    expect(trajetorias56(v)).toEqual([]);
  });

  it('o registro dos ofícios: nenhuma carreira ficou para depois, e as novas aparecem nas trilhas delas', () => {
    expect(CARREIRAS_FUTURAS53).toEqual([]);
    expect(modulosDaTrilha53('academia').join(' ')).toContain('reitoria');
    expect(modulosDaTrilha53('medicina').join(' ')).toContain('direção do hospital');
    expect(modulosDaTrilha53('agente_esportivo').join(' ')).toContain('v56/empresario');
  });

  it('a busca de caminhos acha as três carreiras novas e diz o que falta', () => {
    const sem = rumos55().filter(t => ['rumo_reitoria', 'rumo_sindicato', 'rumo_hospital'].includes(t.id));
    expect(sem.map(t => t.id)).toEqual(['rumo_reitoria', 'rumo_sindicato', 'rumo_hospital']);
    expect(sem[0].chaves).toContain('reitor');
    expect(sem[1].chaves).toContain('greve');
    expect(sem[2].chaves).toContain('diretor clinico');
    const v = adulto(34, { semente: 57, municipioId: 'campinas-sp' });
    v.trabalho.atual = undefined;
    const de = (id: string) => rumos55(v).find(t => t.id === id)!;
    expect(de('rumo_sindicato').estado).toBe('futuro');
    expect(de('rumo_sindicato').faltam!.some(f => !f.ok && f.texto.includes('emprego'))).toBe(true);
    const e = contratar(v, rngDe('t56rumo'), ocupacao('operador_producao'), 'oportunidade'); e.contrato = 'clt';
    expect(de('rumo_sindicato').estado).toBe('disponivel');
    expect(de('rumo_sindicato').faltam!.every(f => f.ok)).toBe(true);
    expect(de('rumo_hospital').faltam!.some(f => !f.ok)).toBe(true);
    expect(de('rumo_reitoria').estado).toBe('futuro');
  });
});
