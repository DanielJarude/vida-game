/** VIDA 71 · o intercâmbio: oito destinos jogados inteiros, uma regra só para os convites, quem paga, a volta e o filho. */
import { describe, expect, it } from 'vitest';
import { avancarAno } from '../ano';
import { conteudoPorId } from '../conteudo/motor';
import { cidadesDoPais } from '../dados/lugares';
import { idadePessoa } from '../nucleo';
import { linguasDaPessoa } from '../mundo/vida';
import { cabeConvite71, convidar71, fora71, podeIntercambio71 } from '../sistemas/fora71';
import { naEstrada70 } from '../sistemas/estrada70';
import { portaIntercambio71 } from '../sistemas/portas71';
import type { Vida } from '../tipos';
import { CONTATOS71 } from '../v71/dados/filhoFora71';
import { DESTINOS71, entende71 } from '../v71/dados/destinos71';
import { cenaAgora71, cenaDe71, comeco71, contatoAgora71, destinosAbertos71, ETAPAS71, frase71, livres71, objetos71, pagadores71, type Intercambio71 } from '../v71/intercambio71';
import { responderTudo } from './ajuda';
import * as C from './cenarios';
import { acolhido, comAvo, faz71, jovem71, pode71, SUJO71 } from './vida71_jovemAjuda';

const I = 'intercambio71', faz = (v: Vida, x: object) => faz71(v, I, x), pode = (v: Vida, x: object) => pode71(v, I, x);
const ano = (v: Vida) => responderTudo(avancarAno(v).vida);
const pronto = (i = 16, o: Parameters<typeof jovem71>[1] = {}) => { const v = jovem71(i, { semente: 140, ...o }); v.eu.nome = 'Teste'; return v; };
function embarca(v: Vida, dest: string, mala?: string[]): Vida {
  if (!v.intercambio71?.convite) v = faz(v, { acao: 'pedir' });
  v.intercambio71!.convite!.sim = ['bolsa'];
  const d = DESTINOS71.find(x => x.id === dest)!, tem = objetos71(v, d).map(o => o.id);
  return faz(v, { acao: 'partir', dest, paga: 'bolsa', mala: mala ?? tem.slice(0, 3) });
}
function joga(v: Vida, qual: (n: number) => number, ouvir = false): Vida {
  for (let k = 0; k < 30 && v.intercambio71?.atual && !v.intercambio71.atual.pronto; k++) {
    const c = cenaAgora71(v);
    if (c && !c.feita) {
      for (const t of [c.p, c.s.replace(/ ([.,:!?…])/g, '$1').replace(/~\d+/g, ''), ...c.ops.flatMap(o => [o.r, o.sobre])]) expect(t, `${c.c.id}: ${t}`).not.toMatch(SUJO71);
      expect(c.ops.length).toBeGreaterThanOrEqual(2);
      if (ouvir && !c.bem) { v = faz(v, { acao: 'repetir' }); expect(pode(v, { acao: 'repetir' })).toBe(false); }
      v = faz(v, { acao: 'cena', op: c.ops[qual(c.ops.length)].id });
      if (v.intercambio71!.atual!.pronto) break;
    }
    const l = livres71(v); for (const x of l) for (const t of [x.r, x.sobre, x.t]) expect(t).not.toMatch(SUJO71);
    v = faz(v, { acao: 'livre', oque: l[qual(l.length)].id });
  }
  return v;
}

describe('O intercâmbio', () => {
  it('os oito destinos existem no mundo e têm cenas inteiras, entendendo ou não', () => {
    expect(DESTINOS71).toHaveLength(9);
    const v = pronto(), ids: string[] = [];
    for (const d of DESTINOS71) {
      expect(cidadesDoPais(d.pais).some(m => m.nome === d.cidade), d.cidade).toBe(true);
      expect(d.cenas).toHaveLength(4);
      for (const k of [1, 2, 3]) expect(d.cenas.filter(c => !c.em || c.em.includes(k)).length, `${d.id} ${k}`).toBeGreaterThanOrEqual(1);
      const a = { gente: ['a', 'b', 'c', 'd'] } as unknown as NonNullable<Intercambio71['atual']>;
      for (const c of [d.porta, ...d.cenas, d.adeus]) {
        ids.push(c.id); expect(c.ops.filter(o => !o.se).length, c.id).toBeGreaterThanOrEqual(2);
        expect(entende71(c.s, 100)).toBe(true); expect(entende71(c.s, 5), c.id).toBe(false);
        for (const o of c.ops) for (const t of [o.r, o.bem, o.mal, o.tb, o.tm]) expect(frase71(v, a, t), c.id).not.toMatch(SUJO71);
        for (const w of c.s.split(' ')) expect(w, c.id).toMatch(/^[^~\s]+(~\d+"?)?$/);
        // A pontuação vem solta, senão a tela não a cola na palavra certa.
        expect(c.s, c.id).not.toMatch(/[a-zà-ú~\d][.,!?]/i);
      }
    }
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('cada destino é jogado do começo ao fim, e o ano traz de volta', () => {
    DESTINOS71.forEach((d, n) => {
      let v = d.id === 'brasil' ? pronto(16, { municipioId: 'it:verona', semente: 150 }) : pronto(16, { semente: 141 + n });
      const conta = v.financas.conta;
      v = embarca(v, d.id); expect(v.financas.conta).toBe(conta);
      expect(naEstrada70(v)).toBe(true); expect(pode71(v, 'jovem71', { acao: 'comecar' })).toBe(false);
      const a0 = v.intercambio71!.atual!; expect(a0.gente).toHaveLength(4); expect(a0.cenas).toHaveLength(ETAPAS71); expect(a0.cenas.every(Boolean), `${d.id} ${a0.cenas}`).toBe(true);
      expect(cenaDe71(d, a0.cenas[1])).toBeTruthy();
      v = joga(v, m => (n + 1) % m, n % 2 === 0);
      expect(v.intercambio71!.atual!.pronto, d.id).toBe(true);
      const L = v.intercambio71!.atual!.L; expect(L).toBeGreaterThan(a0.L);
      v = ano(v);
      expect(fora71(v)).toBeUndefined(); expect(v.intercambio71!.feitos).toHaveLength(1); expect(podeIntercambio71(v)).toBe(false);
      if (L >= 60) expect(linguasDaPessoa(v)).toContain(d.lingua);
      const linha = v.biografia.filter(b => b.texto.includes(d.cidade)); for (const b of linha) expect(b.texto).not.toMatch(SUJO71);
    });
  });
  it('quem joga mais aprende mais; quem não joga volta do mesmo jeito', () => {
    const v = embarca(pronto(), 'verona'), jogou = ano(joga(v, () => 0)), nada = ano(v);
    expect(nada.intercambio71!.feitos).toHaveLength(1); expect(jogou.intercambio71!.feitos[0].L).toBeGreaterThan(nada.intercambio71!.feitos[0].L);
    expect(JSON.stringify(v.intercambio71).length).toBeLessThan(2500);
    const cedo = faz(v, { acao: 'voltar' }); expect(cedo.intercambio71!.feitos[0].cedo).toBe(true); expect(fora71(cedo)).toBeUndefined();
  });
  it('a época, o país e a língua mudam o que se oferece', () => {
    const em = (x: number, municipioId = 'recife-pe') => destinosAbertos71(pronto(16, { ano: x - 16, municipioId, semente: 160 })).map(d => d.id);
    expect(podeIntercambio71(pronto(16, { ano: 1920, semente: 161 }))).toBe(false);
    expect(em(1955)).toEqual(['montana']); expect(em(1955, 'us:bozeman').length).toBeGreaterThanOrEqual(3); expect(em(1955, 'us:bozeman')).not.toContain('montana');
    expect(em(1990)).not.toContain('brasil'); expect(em(1990).length).toBeGreaterThanOrEqual(6);
    const br = pronto(), us = pronto(16, { municipioId: 'us:bozeman', semente: 162 }), d = (x: string) => DESTINOS71.find(y => y.id === x)!;
    expect(comeco71(br, d('patzcuaro'))).toBeGreaterThan(comeco71(us, d('patzcuaro'))); expect(comeco71(us, d('dunedin'))).toBeGreaterThanOrEqual(60); expect(comeco71(br, d('iwata'))).toBeLessThan(15);
  });
  it('quem paga depende da casa: o adolescente nunca paga da própria conta', () => {
    const d = DESTINOS71[0], formas = (v: Vida) => { convidar71(v, v.educacao.matricula ? 'faculdade' : 'escola'); return pagadores71(v, d).map(p => p.id); };
    const rica = pronto(16, { classe: 'alta', semente: 170 }), avo = comAvo(pronto(16, { classe: 'vulneravel', semente: 171 })), casa = acolhido(pronto(16, { semente: 172 }));
    for (const v of [rica, avo, casa]) expect(formas(v)).not.toContain('conta');
    expect(formas(casa)).toEqual(['bolsa', 'clube']); expect(formas(avo)).toContain('clube'); expect(formas(rica)).toContain('familia');
    const antes = rica.origem.reserva ?? 0, conta = rica.financas.conta;
    rica.origem.reserva = Math.max(antes, 5_000_000);
    const foi = faz(rica, { acao: 'partir', dest: 'montana', paga: 'familia', mala: objetos71(rica, d).slice(0, 3).map(o => o.id) });
    expect(foi.origem.reserva!).toBeLessThan(rica.origem.reserva!); expect(foi.financas.conta).toBe(conta);
    // Concorrer responde uma vez.
    let c = faz(casa, { acao: 'tentar', como: 'clube' }); expect(pode(c, { acao: 'tentar', como: 'clube' })).toBe(false);
    c = faz(casa, { acao: 'recusar' }); expect(cabeConvite71(c)).toBe(false); expect(portaIntercambio71(c)).toBe(true);
  });
  it('os convites antigos abrem o mesmo intercâmbio, sem cobrar, e calam depois de respondido', () => {
    const v = pronto(16, { classe: 'alta', semente: 180 }), x = conteudoPorId('ado1241_intercambio')! as unknown as { quando: (c: unknown) => boolean; opcoes: { id: string; resolver: (c: unknown) => { efeito?: () => void } }[] };
    const c = { v, p: { adulto: Object.values(v.pessoas)[0] }, r: { next: () => 0.5 } }, conta = v.financas.conta, res = v.origem.reserva;
    expect(x.quando(c)).toBe(true); x.opcoes[0].resolver(c).efeito!();
    expect(v.intercambio71!.convite).toBeTruthy(); expect(v.financas.conta).toBe(conta); expect(v.origem.reserva).toBe(res); expect(x.quando(c)).toBe(false);
    expect((conteudoPorId('v52_intercambio') as unknown as { quando: (c: unknown) => boolean }).quando(c)).toBe(false);
    v.fatos['fez_intercambio'] = v.t; expect(podeIntercambio71(v)).toBe(false);
  });
  it('o filho: vai, manda notícias que cabem nele e volta; o texto sai inteiro', () => {
    const vistos = new Set<string>();
    for (let n = 0; n < 14; n++) {
      let v = C.adulto(42 + (n % 3), { semente: 200 + n, municipioId: n % 4 === 3 ? 'it:verona' : 'recife-pe' }); C.sozinho(v);
      const { p: outro } = C.comParente(v, 'tio', 44, 'masculino', 50); delete v.vinculos[outro.id].parentesco;
      const { p } = C.comFilho(v, 15, { genero: n % 2 ? 'masculino' : 'feminino', ...(n % 3 === 0 ? { outroId: outro.id } : {}) }); if (n % 2) C.comFilho(v, 9);
      v.financas.conta = 50_000_000; v.momento = null;
      v = faz(v, { acao: 'filho_abrir', id: p.id });
      v = faz(v, { acao: 'filho_mandar', dest: destinosAbertos71(v)[n % destinosAbertos71(v).length].id, paga: n % 3 === 0 ? 'metade' : 'conta' });
      expect(v.financas.conta).toBeLessThan(50_000_000); expect(v.intercambio71!.filho!.contatos.length).toBeGreaterThanOrEqual(2);
      const ids = v.intercambio71!.filho!.contatos.map(c => c.id); expect(new Set(ids).size).toBe(ids.length);
      for (let k = contatoAgora71(v), g = 0; k && g < 4; k = contatoAgora71(v), g++) {
        vistos.add(k.item.id); for (const t of [k.t, k.p, ...k.sinais, ...k.ops.flatMap(o => [o.r, o.sobre, o.t])]) expect(t, `${k.item.id}: ${t}`).not.toMatch(SUJO71);
        v = faz(v, { acao: 'filho_contato', op: k.ops[n % k.ops.length].id }); if (!v.intercambio71!.filho) break;
      }
      const w = ano(v); expect(w.intercambio71!.filho).toBeUndefined(); expect(w.intercambio71!.foram).toContain(p.id); if (w.pessoas[p.id].vivo) expect(idadePessoa(w, w.pessoas[p.id])).toBe(16);
      expect(pode(w, { acao: 'filho_abrir', id: p.id })).toBe(false);
    }
    expect(vistos.size).toBeGreaterThanOrEqual(7); expect(new Set(CONTATOS71.map(c => c.id)).size).toBe(CONTATOS71.length);
  });
});
