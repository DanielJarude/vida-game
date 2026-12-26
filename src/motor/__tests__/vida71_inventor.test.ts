/** VIDA 71 · o inventor: cada vida tem os seus incômodos, nenhuma opção impossível, o dinheiro anda uma vez só, o ano, a prisão, a sucessão. */
import { beforeAll, describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro, comParente, sozinho } from './cenarios';
import { nova, viverAte } from './ajuda';
import type { Vida } from '../tipos';
import { criarRng, rngDe } from '../rng';
import { avancarAno } from '../ano';
import { disponibilidade, executar } from '../acoes';
import { anoDe } from '../tempo';
import { contratar } from '../sistemas/trabalho';
import { ocupacao } from '../dados/ocupacoes';
import { adotarPet } from '../sistemas/pets';
import { carregarMundo } from '../mundo/carregar';
import { carregarEras } from '../eras/paises/carregar';
import { cidadesDoPais } from '../dados/lugares';
import { passarA71 } from '../sistemas/legado71';
import { esperas58 } from '../sistemas/ganchos58';
import { retrato71 } from '../v71/retrato71';
import { INVENTOS_71 } from '../v71/dados/inventos71';
import { abertas71, ctx71, direitos71, evento71, mercados71, naoServe71, ofertas71, pecas71, provas71, PROVAS_ANO71, qualidade71, rendendo71, texto71, un71, venda71 } from '../v71/inventor71';

beforeAll(async () => { await carregarMundo(); await carregarEras(); }, 120000);
const op = (o: object) => ({ tipo: 'personalizar', op: { o: 'inventor71', ...o } } as never);
const agir = (v: Vida, o: object) => executar(v, op(o)).vida;
const pode = (v: Vida, o: object) => disponibilidade(v, op(o)).grau === 'permitido';
const base = (s: number, i = 32, genero: 'feminino' | 'masculino' = 'feminino') => { const v = adulto(i, { semente: s, genero }); sozinho(v); for (const x of Object.values(v.vinculos)) x.convivio = x.convivio.filter(c => c !== 'casa'); v.momento = null; v.financas.conta = 90000; v.financas.bens = []; v.trabalho.atual = null as never; return v; };
const mora = (v: Vida, tipo: string, modeloId: string) => { v.moradia = { ...v.moradia, tipo: tipo as never, modeloId, tInicio: v.t }; for (let k = 0; retrato71(v).andar === 0 && !retrato71(v).casa && k < 30; k++) v.moradia.tInicio -= 12; return v; };
const trabalha = (v: Vida, id: string) => { contratar(v, rngDe(v.id, 'x'), ocupacao(id), 'oportunidade'); return v; };

/** Doze casas diferentes. */
const VIDAS: Record<string, () => Vida> = {
  bebeNoPredio: () => { const v = mora(base(3), 'aluguel', 'apto_2q'); comParceiro(v); comFilho(v, 1); return v; },
  avoEmCasa: () => { const v = mora(base(4, 45), 'propria', 'casa_3q'); comParente(v, 'avo', 84, 'feminino').vin.convivio = ['casa']; return v; },
  sozinhoComGato: () => { const v = mora(base(5, 38, 'masculino'), 'aluguel', 'kitnet'); adotarPet(v, criarRng(1), { especie: 'gato', nome: 'Mia', genero: 'feminino', idade: 4, porte: 'pequeno', jeito: 'calmo', historia: '' }, 'abrigo'); return v; },
  casaComCao: () => { const v = mora(base(6, 50), 'propria', 'casa_2q'); adotarPet(v, criarRng(1), { especie: 'cachorro', nome: 'Thor', genero: 'masculino', idade: 3, porte: 'medio', jeito: 'calmo', historia: '' }, 'abrigo'); return v; },
  professora: () => trabalha(mora(base(7, 40), 'aluguel', 'apto_1q'), 'professor_fund'),
  garcom: () => trabalha(mora(base(8, 26, 'masculino'), 'republica', 'republica'), 'garcom'),
  casaCheia: () => { const v = mora(base(9, 44), 'aluguel', 'casa_2q'); comParceiro(v); comFilho(v, 15); comFilho(v, 13, { genero: 'feminino' }); comFilho(v, 9); return v; },
  casalSemFilhos: () => { const v = mora(base(10, 55), 'propria', 'apto_3q'); comParceiro(v, { idade: 57 }); return v; },
  bicicleta: () => { const v = mora(base(12, 24, 'masculino'), 'aluguel', 'kitnet'); v.financas.bens = [{ id: 'b1', tipo: 'veiculo', modeloId: 'bike', nome: 'bicicleta', valor: 1200, tCompra: v.t } as never]; return v; },
  maeSoComCrianca: () => { const v = mora(base(13, 30), 'aluguel', 'casa_simples'); comFilho(v, 6); return v; }
};
const era = (ano: number, municipioId = 'recife-pe') => { const v = viverAte(nova({ semente: 21, municipioId, ano: ano - 30, era: true }), 30); v.momento = null; v.financas.conta = 90000; return v; };

describe('cada casa, um incômodo', () => {
  it('uma invenção lançada por ano; a gaveta não conta', () => {
    // Uma vida com incômodos de sobra: gasta um, engaveta outro e ainda resta um terceiro.
    const casa = Object.values(VIDAS).map(f => f()).find(x => ofertas71(x).length > 3)!; let v = inventar(casa, ofertas71(casa)[0].inv.id, 'venda'); const o = ofertas71(v)[0]; expect(o).toBeTruthy(); expect(pode(v, { acao: 'comecar', id: o.inv.id })).toBe(false);
    v.t += 12; v = agir(v, { acao: 'comecar', id: ofertas71(v)[0].inv.id }); v = agir(v, { acao: 'gaveta' }); expect(pode(v, { acao: 'comecar', id: ofertas71(v)[0].inv.id })).toBe(true);
  });
  it('dez vidas têm listas de problemas diferentes, e todas têm algum', () => {
    const l = Object.entries(VIDAS).map(([k, f]) => { const o = ofertas71(f()); expect(o.length, k).toBeGreaterThan(0); return o.map(x => `${x.inv.id}:${x.quem?.nome ?? ''}`).join(); });
    expect(new Set(l).size).toBe(l.length);
    const ids = (k: string) => ofertas71(VIDAS[k]()).map(x => x.inv.id);
    expect(ids('bebeNoPredio')).toContain('escada'); expect(ids('avoEmCasa')).toEqual(expect.arrayContaining(['poltrona', 'remedio']));
    expect(ids('sozinhoComGato')).toEqual(expect.arrayContaining(['tigela', 'pote'])); expect(ids('sozinhoComGato')).not.toContain('portinha');
    expect(ids('casaComCao')).toContain('portinha'); expect(ids('professora')).not.toContain('bandeja'); expect(ids('garcom')).toContain('bandeja');
    expect(ids('casaCheia')).toContain('banheiro'); expect(ids('casalSemFilhos')).toContain('ronco'); expect(ids('bicicleta')).toContain('chuva'); expect(ids('maeSoComCrianca')).toContain('leite');
  });
  it('as provas e as peças mudam com a casa: quem testa, o que não se fura, o que ainda não existe', () => {
    const provas = Object.entries(VIDAS).map(([, f]) => { let v = f(); v = agir(v, { acao: 'comecar', id: ofertas71(v)[0].inv.id }); return provas71(v).map(p => p.rotulo).join(); });
    expect(new Set(provas).size).toBeGreaterThanOrEqual(8);
    let v = agir(VIDAS.casaCheia(), { acao: 'comecar', id: 'banheiro' });
    expect(pode(v, { acao: 'peca', vaga: 0, k: 0 }) || v.inventor71!.proj!.pec[0] !== 0).toBe(true);
    expect(naoServe71(ctx71(v), INVENTOS_71.find(i => i.id === 'banheiro')!.vagas[0][1][0])?.motivo).toMatch(/alugada/);
    v = agir(VIDAS.bebeNoPredio(), { acao: 'comecar', id: 'escada' });
    expect(provas71(v).some(p => /saco de batatas/.test(p.rotulo))).toBe(true); expect(provas71(v).some(p => p.id === 'predio')).toBe(true);
  });
  it('nenhum texto sobra com marca, travessão ou marca de comércio', () => {
    for (const [k, f] of Object.entries(VIDAS)) {
      const v = f();
      for (const o of ofertas71(v)) for (const t of [o.prob, o.cena, ...o.inv.vagas.flatMap(([, l]) => l.flatMap(p => [p.falha, p.cons, p.s])), ...o.inv.carta, o.inv.briga[2]].map(x => texto71(v, x, o.quem?.id))) expect(t, `${k}/${o.inv.id}`).not.toMatch(/[{}—]|undefined|NaN/);
    }
    for (const i of INVENTOS_71) { const ids = i.vagas.flatMap(([, l]) => l.map(p => p.id)); expect(new Set(ids).size, i.id).toBe(9); expect(ids).toContain(i.briga[0]); expect(ids).toContain(i.briga[1]); }
  });
  it('a época: em 1932 não há motor sem luz nem peça de hoje; em 2020 não há giz nem varal de guerra', () => {
    const v = era(1932); comFilho(v, 1); comFilho(v, 5); comFilho(v, 8);
    for (const x of Object.values(v.vinculos)) if (x.parentesco === 'filho') x.convivio = ['casa'];
    const ids = ofertas71(v).map(o => o.inv.id); expect(ids).toContain('roupa'); expect(ids).not.toContain('escada'); expect(ids).not.toContain('remedio');
    for (const o of ofertas71(v)) for (const [, l] of o.inv.vagas) expect(l.some(p => !naoServe71(ctx71(v), p))).toBe(true);
    expect(ofertas71(VIDAS.casaCheia()).some(o => o.inv.id === 'roupa')).toBe(false);
  });
});

/** Joga até o fim: conserta tudo, protege e escolhe. */
function inventar(v: Vida, id: string, como: string, dir = 'patente'): Vida {
  v = agir(v, { acao: 'comecar', id }); expect(v.inventor71?.proj?.id).toBe(id);
  v = agir(v, { acao: 'montar' });
  for (let k = 0; k < 12 && !v.inventor71!.proj!.ok; k++) {
    const x = v.inventor71!.proj!, i = INVENTOS_71.find(y => y.id === id)!, ids = pecas71(id, x.pec).map(p => p.id);
    if (ids.includes(i.briga[0]) && ids.includes(i.briga[1])) { const vaga = i.vagas.findIndex(([, l]) => l.some(p => p.id === i.briga[1])); for (let j = 0; j < 3; j++) if (i.vagas[vaga][1][j].id !== i.briga[1] && pode(v, { acao: 'peca', vaga, k: j })) { v = agir(v, { acao: 'peca', vaga, k: j }); break; } }
    for (const p of abertas71(v.inventor71!.proj!)) if (v.inventor71!.proj!.vistos.includes(p.id)) v = agir(v, { acao: 'consertar', id: p.id });
    if (!v.inventor71!.proj!.ok) { if (v.inventor71!.proj!.provas[1] >= PROVAS_ANO71) v.inventor71!.proj!.provas = [0, 0]; v = agir(v, { acao: 'testar', prova: provas71(v).slice(-1)[0]!.id }); }
  }
  expect(v.inventor71!.proj!.ok).toBe(true); expect(qualidade71(v.inventor71!.proj!)).toBe(1);
  v = agir(v, { acao: 'papel' }); if (pode(v, { acao: 'busca' })) v = agir(v, { acao: 'busca' });
  v = agir(v, { acao: 'direito', dir }); v = agir(v, { acao: 'mercado', como });
  return v;
}

describe('do incômodo ao mercado', () => {
  it('a venda: o dinheiro entra uma vez, o laço melhora, a estante guarda e o problema não volta', () => {
    let v = VIDAS.avoEmCasa(); v = agir(v, { acao: 'comecar', id: 'poltrona' }); const q = v.inventor71!.proj!.quem!; expect(v.pessoas[q].nome).toBeTruthy();
    v = VIDAS.avoEmCasa(); const lac = v.vinculos[ofertas71(v).find(o => o.inv.id === 'poltrona')!.quem!.id].proximidade; const antes = v.financas.conta;
    v = inventar(v, 'poltrona', 'venda'); const f = v.inventor71!.feitos[0];
    expect(v.financas.conta - antes).toBeCloseTo(f.total, 0); expect(f.total).toBeGreaterThan(0); expect(v.vinculos[f.quem!].proximidade).toBeGreaterThanOrEqual(lac);
    expect(ofertas71(v).some(o => o.inv.id === 'poltrona')).toBe(false); expect(v.inventor71!.proj).toBeUndefined();
    expect(v.biografia.some(b => b.relevancia === 'marco' && /Você inventou/.test(b.texto))).toBe(true);
  });
  it('a licença rende até a proteção vencer, a cópia chega, espera resposta e se resolve; nunca duas decisões no ano', () => {
    let v = inventar(VIDAS.casaCheia(), 'banheiro', 'licenca'), eventos = 0; const f0 = v.inventor71!.feitos[0]; expect(f0.ate).toBeGreaterThan(anoDe(v.t));
    for (let k = 0; k < 30 && rendendo71(v).length && !v.morte; k++) {
      const c = v.inventor71!.feitos[0].total; v = avancarAno(v).vida; v.momento = null;
      expect(v.inventor71!.feitos[0].total - c).toBeGreaterThanOrEqual(0);
      const ev = rendendo71(v).filter(f => f.ev); expect(ev.length).toBeLessThanOrEqual(1);
      if (ev[0]) { eventos++; expect(esperas58(v).some(e => e.id.startsWith('inventor71'))).toBe(true); expect(evento71(v, ev[0])!.ops.length).toBeGreaterThan(1); if (eventos === 1) { const a = v.financas.conta; v.financas.conta += 1e5; v = agir(v, { acao: 'evento', id: ev[0].id, op: 0 }); expect(rendendo71(v)[0].ev).toBeUndefined(); expect(v.financas.conta).not.toBe(a); } }
    }
    expect(eventos).toBeGreaterThan(0); expect(v.inventor71!.feitos[0].fim).toMatch(/proteção venceu/);
  });
  it('a fábrica de casa ocupa a oficina por três anos e some da república', () => {
    let v = inventar(VIDAS.sozinhoComGato(), 'pote', 'fabrica');
    expect(pode(v, { acao: 'comecar', id: 'tigela' })).toBe(false);
    for (let k = 0; k < 4; k++) { v = avancarAno(v).vida; v.momento = null; }
    expect(v.inventor71!.feitos[0].fim).toBeTruthy(); expect(v.inventor71!.feitos[0].n).toBe(3);
    let g = VIDAS.garcom(); g = agir(g, { acao: 'comecar', id: 'bandeja' }); g = agir(g, { acao: 'montar' }); g = agir(g, { acao: 'testar', prova: 'so' }); g = agir(g, { acao: 'papel' }); g = agir(g, { acao: 'direito', dir: 'segredo' });
    expect(mercados71(g).map(m => m.id)).toEqual(['venda', 'licenca']);
  });
  it('sair com defeito vale menos; no máximo quatro provas por ano; sem dinheiro, o botão diz', () => {
    let v = agir(VIDAS.maeSoComCrianca(), { acao: 'comecar', id: 'leite' }); v = agir(v, { acao: 'montar' });
    for (let k = 0; k < PROVAS_ANO71; k++) v = agir(v, { acao: 'testar', prova: 'so' });
    expect(pode(v, { acao: 'testar', prova: 'so' })).toBe(false);
    v = agir(v, { acao: 'papel' }); v = agir(v, { acao: 'direito', dir: 'segredo' }); expect(venda71(v, v.inventor71!.proj!)).toBeLessThan(un71(v, 330) / 2);
    const p = VIDAS.maeSoComCrianca(); p.financas.conta = 0; const w = agir(p, { acao: 'comecar', id: 'leite' }); expect(disponibilidade(w, op({ acao: 'montar' })).grau).not.toBe('permitido');
  });
});

describe('o que muda em volta', () => {
  it('menor não inventa, preso não mexe, e o projeto espera', () => {
    let v = agir(VIDAS.casaCheia(), { acao: 'comecar', id: 'banheiro' }); (v.justica as unknown) = { ...(v.justica ?? {}), prisao: { tInicio: v.t, tFim: v.t + 24 } };
    expect(disponibilidade(v, op({ acao: 'montar' })).grau).toBe('incompativel'); expect(v.inventor71!.proj).toBeTruthy(); v = VIDAS.casaCheia(); v.eu.tNasc = v.t - 15 * 12; expect(pode(v, { acao: 'comecar', id: 'banheiro' })).toBe(false);
  });
  it('quem inspirou se foi: o projeto fica, com o texto certo', () => {
    let v = agir(VIDAS.avoEmCasa(), { acao: 'comecar', id: 'poltrona' }); const q = v.inventor71!.proj!.quem!; v.pessoas[q].vivo = false; v.pessoas[q].tMorte = v.t;
    v = avancarAno(v).vida; expect(v.inventor71!.proj!.quem).toBeUndefined(); expect(v.inventor71!.proj!.msg).toContain(v.pessoas[q].nome); expect(provas71(v).some(p => p.id === 'quem')).toBe(false);
  });
  it('a licença passa à família; o projeto e a fábrica, não', () => {
    const v = inventar(VIDAS.casaCheia(), 'banheiro', 'licenca'), h = VIDAS.maeSoComCrianca(); passarA71(h, v, 'x', 'Teste Silva', v.t);
    expect(h.inventor71!.feitos).toHaveLength(1); expect(h.inventor71!.feitos[0].herdado).toBe('Teste Silva'); expect(h.inventor71!.proj).toBeUndefined();
    const antes = h.financas.conta; const w = avancarAno(h).vida; expect(w.inventor71!.feitos[0].n).toBe(1); expect(w.financas.conta).not.toBe(antes);
    expect(v.inventor71!.feitos[0].herdado).toBeUndefined();
  });
  it('o papel muda com o país e o ano: 15 anos em 1970 no Brasil, 20 hoje; certificado na União Soviética', () => {
    const b70 = era(1970), hoje = VIDAS.casaCheia();
    expect(direitos71(b70)[0].ef).toMatch(/15 anos/); expect(direitos71(hoje)[0].ef).toMatch(/20 anos/);
    const sov = era(1970, cidadesDoPais('RU')[0].id); sov.financas.conta = 1e6; expect(direitos71(sov).map(d => d.id)).toEqual(['certificado']);
    expect(direitos71(era(1970, cidadesDoPais('US')[0].id))[0].ef).toMatch(/17 anos/);
  });
  it('uma vida longa não repete problema', () => {
    let v = VIDAS.casaCheia(); const ja: string[] = [];
    for (let k = 0; k < 25 && !v.morte; k++) { v.financas.conta = 90000; const o = ofertas71(v)[0]; if (o && pode(v, { acao: 'comecar', id: o.inv.id })) { expect(ja).not.toContain(o.inv.id); ja.push(o.inv.id); v = agir(v, { acao: 'comecar', id: o.inv.id }); v = agir(v, { acao: 'gaveta' }); } v = avancarAno(v).vida; v.momento = null; }
    expect(ja.length).toBeGreaterThan(2);
  });
});
