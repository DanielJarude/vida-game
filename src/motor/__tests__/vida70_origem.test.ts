/** VIDA 70 · a busca pela origem: a adoção de quem joga, as etapas, os desfechos, o exame de quem não procurava nada, os filhos por adoção e o corpo. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import { disponibilidade, executar, type Acao } from '../acoes';
import { pais } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { rngDe } from '../rng';
import { exportarVida, importarVida } from '../save';
import { continuarComo } from '../sistemas/sucessao';
import type { Vida } from '../tipos';
import { achado70, anoDaOrigem70, casoDaOrigem70, deCriacao70, sabeQueChegou70, temMeioIrmao70, verdade70 } from '../v70/origem70';
import { arvore70, fotos70, linhagemDe70, LIMITE_FOTOS70, oQuePassou70 } from '../v70/album70';
import { nova, viver, viverAte } from './ajuda';
import { adulto, comFilho } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'origem70', ...op } } as unknown as Acao);
const pode = (v: Vida, op: object) => podeTentar(disponibilidade(v, A(op)));
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
const faz = (v: Vida, op: object) => { expect(disponibilidade(livre(v), A(op)), JSON.stringify(op)).toMatchObject({ grau: expect.stringMatching(/permitido|improvavel|irregular/) }); return executar(v, A(op)).vida; };
/** Uma pessoa adotada de 25 anos, com dinheiro e os pais vivos. */
function adotada(semente = 4): Vida {
  let s = semente, v = viverAte(nova({ semente: s, adotado70: true, gemeo70: 'nao' }), 25);
  while (v.morte || !deCriacao70(v).length || v.justica?.prisao) v = viverAte(nova({ semente: s += 100, adotado70: true, gemeo70: 'nao' }), 25);
  v.financas.conta = 80_000;
  return livre(v);
}

describe('chegar por adoção', () => {
  it('a família é a de criação, e quem gerou só existe quando aparece', () => {
    const v = nova({ semente: 6, adotado70: true });
    expect(v.eu.adotado70).toBe(true);
    expect(sabeQueChegou70(v)).toBe(true);
    expect(v.eu.biologicos).toBeUndefined();
    expect(v.biografia.find(e => e.tema === 'nascimento')!.texto).toContain('adotada por');
    expect(pais(v).length).toBeGreaterThan(0);
  });
  it('a adoção que a casa esconde não aparece em lugar nenhum até ser contada, e um dia vem à tona', () => {
    const v = livre(viverAte(nova({ semente: 6, adotado70: true }), 9));
    v.origem70 = undefined; v.fatos['adocao_escondida70'] = 0;
    expect(sabeQueChegou70(v)).toBe(false);
    expect(pode(v, { acao: 'segredo' })).toBe(false);
    expect(JSON.stringify(arvore70(v))).not.toMatch(/adoç|biológ/);
    let anos = 0;
    while (v.fatos['adocao_escondida70'] !== undefined && anos++ < 60) { v.t += 12; anoDaOrigem70(v); }
    expect(sabeQueChegou70(v)).toBe(true);
    expect(v.origem70!.verdade).toBeTruthy();
  });
});

describe('a busca', () => {
  it('perguntar em casa abre as pistas; em segredo, a família não sabe', () => {
    const v = adotada(), p = deCriacao70(v)[0];
    if (v.vinculos[p.id].ruptura) v.vinculos[p.id].ruptura = undefined;
    const a = faz(structuredClone(v), { acao: 'perguntar', pessoa: p.id });
    expect(a.origem70).toMatchObject({ etapa: 1, sabem: true });
    expect(a.origem70!.pistas.length).toBeGreaterThanOrEqual(2);
    const b = faz(structuredClone(v), { acao: 'segredo' });
    expect(b.origem70).toMatchObject({ etapa: 1, sabem: false });
    expect(pode(b, { acao: 'contar' })).toBe(true);
    expect(pode(b, { acao: 'segredo' })).toBe(false);
  });
  it('o exame tem data mínima, custa dinheiro e chega fechado', () => {
    let v = faz(adotada(), { acao: 'segredo' });
    const t = v.t;
    v.t = 1990 * 12; expect(pode(v, { acao: 'exame' })).toBe(false);
    v.t = t;
    const conta = v.financas.conta;
    v = faz(v, { acao: 'exame' });
    expect(v.financas.conta).toBeLessThan(conta);
    expect(v.origem70!.exame).toEqual({ t: v.t });
    expect(pode(v, { acao: 'exame' })).toBe(false);
    v = faz(v, { acao: 'abrir' });
    expect(v.origem70!.exame!.aberto).toBe(v.t);
  });
  it('a verdade não muda com as respostas, e os desfechos variam entre vidas', () => {
    const v = adotada(), d = v.origem70!.verdade!;
    expect(verdade70(v, 'eu', v.eu.tNasc, v.eu.municipioNatal)).toEqual(d);
    const vistos = new Set<string>();
    for (let k = 0; k < 300; k++) { const x = verdade70(v, `k${k}`, v.eu.tNasc, 'recife-pe'); vistos.add(`${x.abre}${x.arquivo}${!!x.irmao}`); if (x.irmao) expect(Math.abs(x.irmao.meses)).toBeGreaterThanOrEqual(20); }
    expect(vistos.size).toBeGreaterThanOrEqual(10);
  });
  function ate(abre: 'sim' | 'tarde' | 'nao', morre = 9_999_999): Vida {
    const v = adotada();
    Object.assign(v.origem70!.verdade!, { abre, arquivo: true, morre });
    return faz(faz(v, { acao: 'segredo' }), { acao: 'arquivo' });
  }
  it('ela abre a porta: a relação começa do zero, sem virar mãe no registro', () => {
    let v = ate('sim');
    const a = achado70(v, 'mae')!;
    expect(v.eu.biologicos).toEqual([a.id]);
    expect(v.vinculos[a.id].parentesco).toBeUndefined();
    expect(v.vinculos[a.id].proximidade).toBeLessThan(20);
    v = faz(v, { acao: 'escrever', pessoa: a.id });
    expect(achado70(v, 'mae')!.modo).toBe('contato');
    const antes = v.vinculos[a.id].proximidade;
    v = faz(v, { acao: 'visitar', pessoa: a.id });
    expect(v.vinculos[a.id].proximidade).toBeGreaterThan(antes);
    expect(pode(v, { acao: 'visitar', pessoa: a.id })).toBe(false);
    v.origem70!.sabem = true;
    v.t += 12; anoDaOrigem70(v);
    if (deCriacao70(v).length) { expect(casoDaOrigem70(v)?.id).toBe('juntar'); v = faz(v, { acao: 'caso', opcao: 'juntar' }); expect(v.origem70!.caso).toBeUndefined(); }
  });
  it('a porta fechada: ela responde uma vez e some; a que demora, responde anos depois', () => {
    let v = ate('nao'); const a = achado70(v, 'mae')!;
    v = faz(v, { acao: 'escrever', pessoa: a.id });
    expect(achado70(v, 'mae')!.modo).toBe('esperando');
    v.t += 12; anoDaOrigem70(v);
    expect(achado70(v, 'mae')!.modo).toBe('fechada');
    expect(v.vinculos[a.id]).toBeUndefined();
    let w = ate('tarde'); w = faz(w, { acao: 'escrever', pessoa: achado70(w, 'mae')!.id });
    for (let k = 0; k < 4; k++) { w.t += 12; anoDaOrigem70(w); }
    expect(achado70(w, 'mae')!.modo).toBe('contato');
  });
  it('chegar depois da morte, ou esperar demais para escrever', () => {
    const v = ate('sim', 0);
    expect(achado70(v, 'mae')!.modo).toBe('morte');
    expect(v.pessoas[achado70(v, 'mae')!.id].vivo).toBe(false);
    const w = ate('sim'); w.origem70!.verdade!.morre = w.t + 6;
    w.t += 12; anoDaOrigem70(w);
    expect(achado70(w, 'mae')!.modo).toBe('morte');
  });
});

it('quem não chegou por adoção pode achar um meio-irmão no exame, em poucas vidas', () => {
  let com = 0, n = 0, visto = false;
  const base = adulto(35, { semente: 22, municipioId: 'sao-paulo-sp' });
  expect(pais(base).some(p => p.genero === 'masculino'), 'o meio-irmão vem do pai: a vida do teste precisa dele').toBe(true);
  base.eu.adotado70 = undefined; base.financas.conta = 50_000; delete base.fatos['adocao_escondida70'];
  for (let k = 0; k < 1500; k++) {
    const v = { ...base, id: `x${k}` } as Vida; n++;
    if (!temMeioIrmao70(v)) continue;
    com++;
    if (visto) continue;
    visto = true;
    const w = faz(faz(structuredClone(v), { acao: 'exame' }), { acao: 'abrir' }), a = achado70(w, 'irmao')!;
    expect(w.vinculos[a.id].parentesco).toBe('meio_irmao');
    expect(w.origem70!.sabem).toBe(false);
  }
  expect(com / n).toBeGreaterThan(0.04);
  expect(com / n).toBeLessThan(0.1);
  expect(visto).toBe(true);
});

it('o filho por adoção pede, você decide, e o ano seguinte conta; sem resposta, ele vai sozinho', () => {
  const v = livre(adulto(45, { semente: 21, municipioId: 'sao-paulo-sp' })); v.financas.conta = 50_000;
  const { p } = comFilho(v, 15); p.nome = 'Davi'; v.fatos[`adotado_${p.id}`] = v.t - 100;
  v.origem70 = { desde: v.t, motivo: 'exame', etapa: 0, sabem: true, pistas: [], feitos: {}, achados: [], livro: [], filhos: { [p.id]: { t: v.t } } };
  const w = faz(structuredClone(v), { acao: 'filho', pessoa: p.id, reacao: 'ajudar' });
  expect(w.vinculos[p.id].proximidade).toBeGreaterThan(v.vinculos[p.id].proximidade);
  w.t += 12; anoDaOrigem70(w);
  expect(w.origem70!.filhos![p.id].fim).toBeTruthy();
  v.t += 12; anoDaOrigem70(v);
  expect(v.origem70!.filhos![p.id].reacao).toBe('segredo');
  // E quem continua a história não perde a informação.
  w.pessoas[p.id].tNasc -= 60; w.morte = { t: w.t, causa: 'teste' } as Vida['morte'];
  const h = continuarComo(w, p.id).vida;
  expect(h.eu.adotado70).toBe(true);
  expect(h.origem70).toMatchObject({ motivo: 'adocao', etapa: 0, sabem: true });
  expect(h.origem70!.pistas).toHaveLength(1);
  expect(importarVida(exportarVida(h)).tipo).toBe('ok');
});

describe('o álbum', () => {
  it('a árvore separa as gerações, a linhagem sobe e desce, e a de antes entra pelo registro', () => {
    const v = livre(adulto(45, { semente: 21, municipioId: 'sao-paulo-sp' }));
    const { p } = comFilho(v, 20);
    const ns = arvore70(v), eu = ns.find(n => n.nivel === 0)!.gente[0];
    expect(eu.id).toBe('eu');
    expect(ns.find(n => n.nivel === 1)!.gente.some(x => x.id === p.id)).toBe(true);
    const l = linhagemDe70(ns, p.id);
    expect(l.has('eu')).toBe(true);
    for (const m of pais(v)) expect(l.has(m.id)).toBe(true);
    v.morte = { t: v.t, causa: 'teste' } as Vida['morte'];
    const h = continuarComo(v, p.id).vida, hs = arvore70(h), ids = hs.flatMap(n => n.gente.map(x => x.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).not.toContain(p.id);
    expect(hs.find(n => n.nivel === -1)!.gente.some(x => x.id === h.linhagem!.geracoes[0].pessoaId)).toBe(true);
    // Uma geração antiga, sem `familia`, continua abrindo.
    h.linhagem!.geracoes[0].familia = undefined;
    expect(() => arvore70(h)).not.toThrow();
    expect(oQuePassou70(h)).toBeInstanceOf(Array);
  });
  it('as fotos têm limite, a idade da época, e leem as festas com tolerância', () => {
    const v = livre(adulto(45, { semente: 21 }));
    v.viagens14 = { paises: {}, registro: Array.from({ length: 60 }, (_, k) => ({ t: v.t - k, destino: `L${k}`, paises: ['BR'], internacional: false, via: 'viagens' as const })) };
    (v as unknown as { festa70: unknown }).festa70 = { passadas: [null, { t: v.t - 120, motivo: 'aniversário', pessoas: ['ninguem', pais(v)[0]?.id] }, { t: 'x' }] };
    const fs = fotos70(v);
    expect(fs.length).toBeLessThanOrEqual(LIMITE_FOTOS70);
    expect(fs.find(f => f.cena === 'festa')).toMatchObject({ legenda: 'Aniversário' });
    expect(fs.find(f => f.cena === 'festa')!.rostos[0].idade).toBe(35);
  });
});

it('simulação: 12 vidas por adoção, 45 anos de escolhas ao acaso, sem erro, com os números no lugar', () => {
  const fins = new Set<string>();
  for (let semente = 1; semente <= 12; semente++) {
    const r = rngDe('sim-o', semente);
    const v = viver(nova({ semente, adotado70: true }), 45, x => {
      const o = x.origem70; if (!o) return [];
      const a = o.achados.map(y => y.id), casa = deCriacao70(x).map(p => p.id);
      const ops: object[] = [{ acao: 'segredo' }, { acao: 'cidade' }, { acao: 'arquivo' }, { acao: 'exame' }, { acao: 'abrir' }, { acao: 'contar' }, ...casa.map(p => ({ acao: 'perguntar', pessoa: p })), ...a.flatMap(p => ['encontrar', 'escrever', 'visitar'].map(acao => ({ acao, pessoa: p }))), { acao: 'caso', opcao: casoDaOrigem70(x)?.ops[0].id }];
      const da = ops.filter(y => pode(x, y));
      return da.length ? [A(r.pick(da))] : [];
    });
    for (const a of v.origem70?.achados ?? []) fins.add(`${a.papel}:${a.modo}`);
    if (!v.origem70?.achados.length) fins.add('ninguem');
    for (const e of v.biografia) expect(e.texto).not.toMatch(/undefined|NaN|\[object/);
    if (!v.morte) { const lido = importarVida(exportarVida(v)); expect(lido.tipo === 'invalido' ? `${semente}: ${lido.motivo}` : lido.tipo).toBe('ok'); }
    expect(() => { arvore70(v); fotos70(v); }).not.toThrow();
  }
  expect(fins.size).toBeGreaterThanOrEqual(3);
});
