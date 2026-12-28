/** VIDA 71 · a adolescência e o intercâmbio de quem nasceu em outra época: sem anacronismo, com situações próprias, jogável até os 18. */
import { writeFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { avancarAno } from '../ano';
import { cidadesDoPais, municipio } from '../dados/lugares';
import { anacronismosNoTexto } from '../eras/base/anacronismos';
import { carregarMundo } from '../mundo/carregar';
import { entrarNaVida } from '../mundo/vida';
import { idade } from '../nucleo';
import { portaIntercambio71, portaJovem71 } from '../sistemas/portas71';
import { anoDe } from '../tempo';
import type { Vida } from '../tipos';
import { EPOCA_J71 } from '../v71/dados/jovemEpoca71';
import { SITUACOES_J71 } from '../v71/dados/jovemCasos71';
import { ATOS71, conjunto71, festa71, GESTOS71, JEITOS_J71, MUSICAS71, recebe71, SHOW71, tardes71, type Gesto71 } from '../v71/dados/jovemTurma71';
import { dita71, type CtxJ71 } from '../v71/dados/jovemBase71';
import { ajudaEmCasa71, ato71, casosDoAno71, contextoJ71, dizerJ71, festival71, horaDe71, ondeEnsaia71, palco71, saida71, turmaJ71, verCaso71 } from '../v71/jovem71';
import { cenaAgora71, destinosAbertos71, livres71, meioFora71, objetos71, SAIDAS74 } from '../v71/intercambio71';
import { responderTudo } from './ajuda';
import { faz71, jovem71, pode71, semEscola, SUJO71 } from './vida71_jovemAjuda';

type Quem = [nome: string, ano: number, cidade: () => string, extra: object];
const lugar = (p: string, pequena: boolean) => () => { const xs = cidadesDoPais(p), k = xs.find(c => (municipio(c.id).perfil === 'pequena') === pequena); return (k ?? xs[xs.length - 1]).id; };
/** As oito vidas, pelo ano em que se nasce. */
const OITO: Quem[] = [
  ['1912 tarauacá, na roça', 1912, () => 'tarauaca-ac', { classe: 'vulneravel', genero: 'masculino' }],
  ['1925 são paulo', 1925, () => 'sao-paulo-sp', { classe: 'media', genero: 'feminino' }],
  ['1938 inglaterra', 1938, lugar('GB', false), { classe: 'trabalhadora', genero: 'masculino' }],
  ['1947 alemanha, interior', 1947, lugar('DE', true), { classe: 'media', genero: 'feminino' }],
  ['1956 estados unidos, cidade pequena', 1956, lugar('US', true), { classe: 'media', genero: 'masculino' }],
  ['1964 recife', 1964, () => 'recife-pe', { classe: 'trabalhadora', genero: 'feminino' }],
  ['1973 interior do acre', 1973, () => 'tarauaca-ac', { classe: 'trabalhadora', genero: 'feminino' }],
  ['1986 são paulo', 1986, () => 'sao-paulo-sp', { classe: 'media', genero: 'masculino' }]
];
/** Mais vidas, só para que cada situação de época tenha onde caber. */
const MAIS: Quem[] = [
  ['1902 são paulo, operária', 1902, () => 'sao-paulo-sp', { classe: 'vulneravel', genero: 'feminino' }], ['1904 são paulo, operário', 1904, () => 'sao-paulo-sp', { classe: 'vulneravel', genero: 'masculino' }],
  ['1917 recife', 1917, () => 'recife-pe', { classe: 'trabalhadora', genero: 'masculino' }], ['1921 interior', 1921, () => 'tarauaca-ac', { classe: 'media', genero: 'feminino' }],
  ['1926 londres', 1926, lugar('GB', false), { classe: 'trabalhadora', genero: 'feminino' }], ['1926 aldeia inglesa', 1926, lugar('GB', true), { classe: 'media', genero: 'masculino' }],
  ['1929 estados unidos', 1929, lugar('US', false), { classe: 'trabalhadora', genero: 'masculino' }], ['1931 japão', 1931, lugar('JP', false), { classe: 'media', genero: 'feminino' }],
  ['1926 alemanha', 1926, lugar('DE', false), { classe: 'media', genero: 'masculino' }], ['1933 alemanha', 1933, lugar('DE', false), { classe: 'trabalhadora', genero: 'feminino' }],
  ['1940 japão', 1940, lugar('JP', false), { classe: 'trabalhadora', genero: 'masculino' }], ['1940 estados unidos', 1940, lugar('US', false), { classe: 'media', genero: 'feminino' }],
  ['1946 argentina', 1946, lugar('AR', false), { classe: 'media', genero: 'feminino' }], ['1967 argentina', 1967, lugar('AR', false), { classe: 'trabalhadora', genero: 'masculino' }],
  ['1954 recife', 1954, () => 'recife-pe', { classe: 'media', genero: 'masculino' }], ['1955 recife', 1955, () => 'recife-pe', { classe: 'trabalhadora', genero: 'feminino' }],
  ['1960 leipzig', 1960, () => 'de:leipzig', { classe: 'media', genero: 'feminino' }], ['1933 interior', 1933, () => 'tarauaca-ac', { classe: 'vulneravel', genero: 'feminino' }],
  ['1903 são paulo, fora da escola', 1903, () => 'sao-paulo-sp', { classe: 'vulneravel', genero: 'feminino', fora: true }], ['1908 tarauacá, fora da escola', 1908, () => 'tarauaca-ac', { classe: 'vulneravel', genero: 'masculino', fora: true }],
  ['1930 recife, fora da escola', 1930, () => 'recife-pe', { classe: 'trabalhadora', genero: 'feminino', fora: true }], ['1945 argentina, cidade pequena', 1945, lugar('AR', true), { classe: 'trabalhadora', genero: 'masculino' }]
];
const nascer = ([, ano, cidade, x]: Quem, i: number): Vida => { const v = jovem71(i, { semente: ano, ano, municipioId: cidade(), era: true, ...x } as never); entrarNaVida(v); return (x as { fora?: boolean }).fora ? semEscola(v) : v; };

/** O que o detector das eras não conhece, com o ano a partir do qual cabe. */
const DATADO: [RegExp, number][] = [
  [/videogame|carregador/i, 1980], [/ônibus/i, 1925], [/microfone/i, 1932], [/adesivo/i, 1970], [/crachá|ajuda de custo|autorização assinada/i, 1970], [/\btênis\b/i, 1955], [/mochila/i, 1965], [/síndico/i, 1950],
  [/\bfita\b(?! em capítulos| métrica|\.$)|gravar|gravação/i, 1973], [/espiral/i, 1955], [/guitarra|bateria/i, 1956], [/garagem/i, 1950], [/lan house|internet|vídeo/i, 1995], [/aeroporto|avião|voos/i, 1970], [/cinema|matinê/i, 1910], [/rock/i, 1955], [/pizza/i, 1955], [/lasanha/i, 1955], [/shopping/i, 1970]
];
const saidos: string[] = [];
function conferir(erros: string[], onde: string, c: CtxJ71, id: string, textos: string[]): void {
  for (const t of textos) {
    saidos.push(`${onde} ${c.ano} ${id}: ${t}`);
    if (SUJO71.test(t) || !t.trim()) erros.push(`${onde} ${id}: ${t}`);
    for (const a of anacronismosNoTexto(t, c.ano, c.casa.pais)) erros.push(`${onde} ${c.ano} ${id} [${a}]: ${t}`);
    for (const [re, desde] of DATADO) if (c.ano < desde && re.test(t)) erros.push(`${onde} ${c.ano} ${id} [${re.source}]: ${t}`);
    if (!c.tel && c.ano < 1972 && /\btelefon|\bligou\b|\bligar\b(?! o fio| o carro)/i.test(t)) erros.push(`${onde} ${c.ano} ${id} [telefone]: ${t}`);
  }
}

beforeAll(async () => { await carregarMundo(); }, 120000);
describe('A adolescência em outra época', () => {
  it('tudo o que cabe em cada vida cabe no ano: situações, tardes, gestos, hora de voltar, palco', () => {
    const erros: string[] = [], vistos = new Set<string>(), oferta: Record<string, number> = {};
    for (const q of [...OITO, ...MAIS]) for (const i of [13, 14, 15, 16, 17]) {
      let v = nascer(q, i);
      expect(portaJovem71(v), q[0]).toBe(true);
      v = faz71(v, 'jovem71', { acao: 'comecar' });
      const t = turmaJ71(v).map(x => x.p); expect(t.length, q[0]).toBeGreaterThanOrEqual(4);
      const cheia = structuredClone(v); cheia.jovem71!.amor = { id: t[2].id, passo: 2, gestos: [] }; cheia.jovem71!.mentiras = [{ disse: 'Estudou até tarde', verdade: 'estava na praça' }];
      const base = contextoJ71(v, t[0].id, t[1].id), onde = `${q[0]}/${i}`;
      if (base.escola && !base.mista) expect(t.filter(p => p.genero === v.eu.genero).length, `${onde}: colegas`).toBeGreaterThanOrEqual(1);
      let n = 0;
      for (const w of [v, cheia]) for (const s of SITUACOES_J71) {
        const x = contextoJ71(w, t[0].id, t[1].id);
        if (!s.quando!(x) || (s.quem && !s.quem(x).length)) continue;
        const c = s.quem ? contextoJ71(w, s.quem(x)[0].id, t[1].id) : x, ops = s.ops(c);
        if (w === v) n++;
        vistos.add(s.id);
        if (ops.filter(o => !o.nao).length < 2) erros.push(`${onde} ${s.id}: menos de duas saídas`);
        if (w === v || !s.id.startsWith('ep_')) conferir(erros, onde, c, s.id, [s.t(c), s.p(c), ...ops.flatMap(o => [o.r, o.t, dizerJ71(c, o.ef, o.sobre)])]);
      }
      oferta[onde] = n;
      const p = dita71(v, t[0]);
      conferir(erros, onde, base, 'jeito', JEITOS_J71.flatMap(j => [j.f(p), ...tardes71(j.id, p, base.ano), ...(['bilhete', 'musica', 'sorvete'] as Gesto71[]).map(g => recebe71(j.id, g, p, base)[1])]));
      conferir(erros, onde, base, 'tarde', [...Object.values(GESTOS71).map(g => g.r(base)), saida71(base).r, saida71(base).t, ondeEnsaia71(base), ajudaEmCasa71(base)!.r, ajudaEmCasa71(base)!.t, MUSICAS71.nossa.t(base), ...horaDe71(base).flatMap(h => [h.de, h.porque]), ...horaDe71(base, 10).flatMap(h => [h.de, h.porque])]);
      const fe = festa71(base);
      if (fe) {
        v.jovem71!.fest = { t: v.t, sem: 8, fase: 'palco', pronta: 50, pontos: 0, atos: [], diario: [], banda: { p: ['eu', t[0].id, t[1].id, t[2].id], mus: 'nossa' }, inscrito: true };
        const c = palco71(v);
        conferir(erros, onde, c, 'palco', [fe.nome, fe.onde, conjunto71(c.ano, c.casa.pais).i.map(k => k.nome).join(', '), SHOW71.otimo(c), SHOW71.bom(c), SHOW71.ruim(c), ...ATOS71.filter(a => !a.quando || a.quando(c)).flatMap(a => [typeof a.t === 'string' ? a.t : a.t(c), a.p(c), ...a.ops(c).flatMap(o => [o.r, o.t, o.sobre ?? '-'])])]);
      }
    }
    if (process.env.DUMP71) writeFileSync(process.env.DUMP71, `${[...new Set(saidos)].join('\n')}\n\n${JSON.stringify(oferta, null, 1)}\nNUNCA: ${EPOCA_J71.map(s => s.id).filter(id => !vistos.has(id)).join()}\n`);
    expect([...new Set(erros)].slice(0, 60)).toEqual([]);
    expect(EPOCA_J71.map(s => s.id).filter(id => !vistos.has(id))).toEqual([]);
    // Dois casos por ano, cinco anos, e as semanas da festa: precisa haver assunto de sobra.
    for (const [k, n] of Object.entries(oferta)) expect(n, k).toBeGreaterThanOrEqual(k.includes('fora da escola') ? 6 : 7);
  }, 600000);

  it('as oito vidas, e mais três fora da escola, jogadas dos 13 aos 18: nada se repete, ninguém trava, e a festa é uma só', () => {
    for (const q of [...OITO, ...MAIS.filter(x => (x[3] as { fora?: boolean }).fora)]) {
      let v = faz71(nascer(q, 13), 'jovem71', { acao: 'comecar' }), festas = 0;
      const vistas: string[] = [], proprias = new Set<string>();
      while (idade(v) < 18 && !v.morte) {
        entrarNaVida(v);
        if (festival71(v)) {
          festas++;
          v = faz71(v, 'jovem71', { acao: 'inscrever', vai: true });
          v = faz71(v, 'jovem71', { acao: 'banda', p: ['eu', ...turmaJ71(v).slice(0, 3).map(x => x.p.id)], mus: 'cover' });
          for (let k = 0; k < 40 && festival71(v); k++) {
            const f = festival71(v)!;
            if (f.fase === 'palco') { const a = ato71(v)!; v = faz71(v, 'jovem71', { acao: 'ato', op: a.a.ops(a.c)[0].id }); continue; }
            const c = verCaso71(v, f.caso);
            if (c && !c.caso.feito) { vistas.push(c.caso.id); v = faz71(v, 'jovem71', { acao: 'caso', id: c.caso.id, op: c.ops.find(o => !o.nao)!.id }); continue; }
            v = faz71(v, 'jovem71', pode71(v, 'jovem71', { acao: 'tarde', oque: 'ensaiar' }) ? { acao: 'tarde', oque: 'ensaiar' } : { acao: 'tarde', oque: 'casa' });
          }
          expect(v.jovem71!.show, q[0]).toBeTruthy();
        } else if (portaJovem71(v)) for (const c of casosDoAno71(v)) { vistas.push(c.caso.id); v = faz71(v, 'jovem71', { acao: 'caso', id: c.caso.id, op: c.ops.find(o => !o.nao)!.id }); }
        if (idade(v) === 17 && pode71(v, 'jovem71', { acao: 'foto', com: 'ninguem' })) v = faz71(v, 'jovem71', { acao: 'foto', com: 'ninguem' });
        v = responderTudo(avancarAno(v).vida);
      }
      for (const id of vistas) if (id.startsWith('ep_')) proprias.add(id);
      expect(festas, q[0]).toBeLessThanOrEqual(1);
      expect(new Set(vistas).size, `${q[0]}: ${vistas.join()}`).toBe(vistas.length);
      if (!v.morte) { expect(vistas.length, q[0]).toBeGreaterThanOrEqual(8); expect(v.jovem71!.fim, q[0]).toBeDefined(); }
      if (q[1] < 1970) expect(proprias.size, `${q[0]}: ${vistas.join()}`).toBeGreaterThanOrEqual(q[1] < 1945 ? 3 : 1);
    }
  }, 600000);

  it('o intercâmbio: fechado antes de 1948, de navio e por carta depois, e o telefone quando chega', () => {
    const erros: string[] = [], meios = new Set<string>();
    for (const q of OITO) {
      const v = nascer(q, 16), ano = anoDe(v.t);
      if (ano < 1948) { expect(portaIntercambio71(v), q[0]).toBe(false); continue; }
      v.educacao.basica ??= jovem71(16, { semente: 100 }).educacao.basica; v.educacao.evadiu = false; v.origem.reserva = 9e9;
      expect(portaIntercambio71(v), q[0]).toBe(true);
      const ds = destinosAbertos71(v); expect(ds.length, q[0]).toBeGreaterThanOrEqual(1);
      if (ano < 1971 && q[1] !== 1956) expect(ds.map(d => d.pais), q[0]).toEqual(['US']);
      for (const d of ds) {
        const mala = objetos71(v, d).map(o => o.id).slice(0, 3);
        let w = faz71(v, 'intercambio71', { acao: 'pedir' });
        w = faz71(w, 'intercambio71', { acao: 'partir', dest: d.id, paga: 'familia', mala });
        meios.add(meioFora71(w));
        for (let et = 0; et < 5; et++) {
          const c = cenaAgora71(w), x = contextoJ71(w);
          if (c && !c.feita) {
            conferir(erros, `${q[0]} em ${d.id}`, { ...x, tel: true }, c.c.id, [c.s.replace(/~\d+/g, '').replace(/ ([,.:!?])/g, '$1').replace(/ …/g, '…'), c.p, ...c.ops.flatMap(o => [o.r, o.sobre])]);
            w = faz71(w, 'intercambio71', { acao: 'cena', op: c.ops[0].id });
          }
          if (et === 4) break;
          conferir(erros, `${q[0]} em ${d.id}`, x, 'livre', livres71(w).flatMap(l => [l.r, l.sobre, l.t]));
          for (let s = 0; s < SAIDAS74; s++) { const l = livres71(w); w = faz71(w, 'intercambio71', { acao: 'livre', oque: l[(et + s) % l.length].id }); }
        }
        w = faz71(w, 'intercambio71', { acao: 'voltar' });
        expect(w.intercambio71!.atual, q[0]).toBeUndefined();
      }
    }
    if (process.env.DUMP71) writeFileSync(`${process.env.DUMP71}.fora`, [...new Set(saidos.filter(s => / em \w+ \d/.test(s)))].join('\n'));
    expect([...new Set(erros)].slice(0, 40)).toEqual([]);
    expect(meios.has('carta')).toBe(true); expect(meios.has('telefone')).toBe(true);
  }, 600000);
});
