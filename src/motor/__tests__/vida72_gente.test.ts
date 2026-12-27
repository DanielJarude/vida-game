/** VIDA 72 · as conversas que não se repetem, os momentos, as visitas, o que há entre eles, o laço de todos e o irmão de quem é rico. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar72';
import { adulto, pessoaNova } from './cenarios';
import { limpa } from './palco71';
import { executar } from '../acoes';
import type { Parentesco, Pessoa, Vida, Vinculo } from '../tipos';
import { opsRegistradas38 } from '../sistemas/extras38';
import { passarA71 } from '../sistemas/legado71';
import { anoDosParentes72, escolaridadeDaCasa72, fraseDoPorque72, situacaoDoParente72 } from '../sistemas/parentes72';
import { ocupacao, OCUPACOES_POR_CLASSE } from '../dados/ocupacoes';
import { faixaDaCasa58 } from '../sistemas/posse58';
import { TERMOS_DATADOS } from '../eras/base/anacronismos';
import { anoDeGente72, assuntos72, conversasPossiveis72, ENTRES72, entreAberto72, falas72, lacoDeTodos72, momento72, opcoes72, textoEntre72, tipo72, todosOsRoteiros72, visitas72 } from '../v72/gente72';
import { texto72, type Ramo72 } from '../v72/roteiro72';
import { COSTUMES72, PES72 } from '../v72/dados/laco72';

const RUIM = /[{}<>|[\]]|undefined|null|NaN|—|\s{2,}|\(o\)|\(a\)|\. \.|(?<!\.)\.\.(?!\.)/;
const agir = (v: Vida, x: object) => { const r = executar(v, { tipo: 'personalizar', op: { o: 'gente72', ...x } } as never); expect(r.vida, JSON.stringify(x)).not.toBe(v); return r.vida; };
function com(par: Parentesco | undefined, ip: number, x: Partial<Vinculo> = {}, q: { eu?: number; semente?: number; p?: Partial<Pessoa> } = {}): { v: Vida; id: string } {
  const v = limpa(adulto(q.eu ?? 30, { semente: q.semente ?? 5 })), p = pessoaNova(v, ip);
  Object.assign(p, { temperamento: { extroversao: 0.1, afabilidade: 0.2, responsabilidade: 0, abertura: 0, estabilidade: 0 } }, q.p);
  v.vinculos[p.id] = { pessoaId: p.id, origem: 'familia', tInicio: v.t - 240, proximidade: 65, confianca: 60, tensao: 0, convivio: [], tUltimoContato: v.t, historia: [], ...(par ? { parentesco: par } : { estagio: 'amigo' }), ...x } as Vinculo;
  return { v, id: p.id };
}
const passar = (v: Vida) => { v.t += 12; v.anoAtual = { ...v.anoAtual, acoes: [] }; anoDeGente72(v); };

describe('os textos', () => {
  it('ação registrada; todo roteiro lê, tem três saídas (ou mais) e todo ramo responde', () => {
    expect(opsRegistradas38()).toContain('gente72');
    const l = todosOsRoteiros72(); expect(l.length).toBeGreaterThan(260);
    const ver = (r: Ramo72, id: string) => { expect(r.resp.length + r.seca.length + r.cena.length + (r.depois ? 1 : 0), `${id}: ${r.diz}`).toBeGreaterThan(0); expect(!r.eco || !!r.guarda).toBe(true); r.filhos.forEach(f => ver(f, id)); };
    for (const r of l) { expect(r.ramos.length, r.id).toBeGreaterThanOrEqual(2); r.ramos.forEach(x => ver(x, r.id)); }
  });
  it('concordância e sobras: nenhum texto sai com colchete, travessão ou fato vazio, para ele, ela e elu', () => {
    for (const g of ['masculino', 'feminino', 'nao_binario'] as const) {
      const { v, id } = com('avo', 78, {}, { p: { genero: g } }); v.eu.genero = g; const p = v.pessoas[id], vin = v.vinculos[id];
      for (const r of todosOsRoteiros72()) for (const t of r.crus) for (const parte of t.split(' | ')) { const s = texto72(v, p, vin, parte.replace(/\{(?!n\})\w+\}/g, 'Xis')); expect(RUIM.test(s), `${r.id}: ${s}`).toBe(false); }
      for (const e of ENTRES72) for (const t of [e.titulo, e.sit, e.nada, ...e.lados.flatMap(l => [l.rotulo, l.detalhe, l.hora, l.depois])]) { const s = textoEntre72(v, p, p, t); expect(s.length > 3 && !RUIM.test(s), `${e.id}: ${s}`).toBe(true); }
    }
    for (const t of Object.values(PES72)) expect(Object.keys(t)).toHaveLength(6);
    for (const c of COSTUMES72) expect(c.anos.length).toBeGreaterThanOrEqual(5);
  });
  it('nenhuma fala é igual a outra', () => {
    const vistas = new Map<string, string>();
    const anda = (r: Ramo72, id: string) => { for (const t of [...r.resp, ...r.seca]) if (t.length > 28) { expect(vistas.get(t), `${id}: ${t}`).toBeUndefined(); vistas.set(t, id); } r.filhos.forEach(f => anda(f, id)); };
    for (const r of todosOsRoteiros72()) r.ramos.forEach(x => anda(x, r.id));
  });
});

describe('a conversa', () => {
  it('escolhe, responde, guarda e volta anos depois', () => {
    let { v, id } = com('avo', 74), voltou = false;
    for (let k = 0; k < 12 && !voltou; k++) {
      for (let c = 0; c < 2; c++) {
        const a = assuntos72(v, id); expect(a.length).toBeGreaterThan(0);
        v = agir(v, { a: 'conversar', p: id, r: a[0].id });
        while (!v.pessoas72!.ab!.fim) { const l = opcoes72(v, v.pessoas72!.ab!), i = l.findIndex(x => x.guarda); v = agir(v, { a: 'dizer', k: Math.max(0, i) }); }
        for (const f of falas72(v, v.pessoas72!.ab!)) expect(RUIM.test(f.t), f.t).toBe(false);
        v = agir(v, { a: 'sair' });
      }
      expect(assuntos72(v, id)).toHaveLength(0);
      v = structuredClone(v); passar(v);
      voltou = (v.pessoas72!.mem![id] ?? []).some(m => m.e !== undefined);
    }
    expect(voltou).toBe(true); expect(v.vinculos[id].historia.length).toBeGreaterThan(0);
  });

  it('o que não existia na época não entra', () => {
    const { v, id } = com('mae', 60); v.t -= 80 * 12; v.eu.tNasc -= 80 * 12; for (const p of Object.values(v.pessoas)) p.tNasc -= 80 * 12;
    const l = conversasPossiveis72(v, id); expect(l.length).toBeGreaterThan(20); expect(l.some(r => r.id === 'pais_habilidade')).toBe(false);
    for (const r of l) for (const t of TERMOS_DATADOS) if (!t.porPais && !t.tec && Math.floor(v.t / 12) < t.desde) expect(t.re.test(r.crus.join(' ')), `${r.id}: ${t.nome}`).toBe(false);
  });
  it('sair no meio conta como mudar de assunto; quem rompeu não conversa', () => {
    const { v, id } = com('irmao', 30), a = assuntos72(v, id)[0], w = agir(v, { a: 'conversar', p: id, r: a.id }), z = agir(w, { a: 'sair' });
    expect(z.pessoas72!.ab).toBeUndefined(); expect(z.vinculos[id].proximidade).toBeLessThan(65);
    v.vinculos[id].ruptura = { t: v.t } as never; expect(assuntos72(v, id)).toHaveLength(0);
  });
});

describe('entrar na vida deles', () => {
  it('pagar a dívida custa, acaba com ela, e o ano seguinte conta no que deu', () => {
    const { v, id } = com('irmao', 32); v.financas.conta = 5e6; const p = v.pessoas[id];
    p.npc19 = { meta: 'recomecar', tMeta: v.t, gasto: 2000, reserva: 0, divida: 9000, exposicao: 1 } as never; p.aperto = { tipo: 'dinheiro', t: v.t };
    let m = momento72(v, id), k = 0; const w = structuredClone(v);
    while (m && m.id !== 'm_divida' && k++ < 60) { ((w.pessoas72 ??= {}).fez ??= {})[id] = [...(w.pessoas72.fez[id] ?? []), { r: m.id, k: 0, t: 0, d: 0 }]; m = momento72(w, id); }
    expect(m!.id).toBe('m_divida');
    const z = agir(w, { a: 'fazer', p: id, r: 'm_divida', k: 0 });
    expect(z.financas.conta).toBeLessThan(5e6); expect(z.pessoas[id].npc19!.divida).toBe(0); expect(z.pessoas[id].aperto!.resolvido).toBe(z.t);
    const y = structuredClone(z); passar(y); expect(y.pessoas72!.fez![id].slice(-1)[0].d).toBe(y.t); expect(y.biografia.some(b => /voltou a dormir/.test(b.texto))).toBe(true);
  });
  it('no máximo dois momentos por ano com cada pessoa', () => {
    let { v, id } = com('irmao', 40); v.financas.conta = 5e6;
    for (let k = 0; k < 2; k++) { const m = momento72(v, id)!; v = agir(v, { a: 'fazer', p: id, r: m.id, k: 2 }); }
    expect(momento72(v, id)).toBeUndefined();
  });
});

describe('eles vêm, e se entendem entre si', () => {
  it('a visita aparece, abre a conversa, e quem ficou esperando sente', () => {
    const { v, id } = com('irmao', 31); v.pessoas72 = { ritmo: 2 }; passar(v);
    const x = visitas72(v); expect(x.length).toBeGreaterThan(0); expect(new Set(x.map(q => q.p.id)).size).toBe(x.length);
    const w = agir(v, { a: 'receber', p: x[0].p.id }); expect(w.pessoas72!.ab!.veio).toBe(true); expect(opcoes72(w, w.pessoas72!.ab!).length).toBeGreaterThan(1);
    const y = structuredClone(v), q = y.vinculos[x[0].p.id].tensao; passar(y); expect(y.vinculos[x[0].p.id].tensao).toBeGreaterThan(q); void id;
  });
  it('quarenta anos de visitas: a mesma cena não volta com a mesma pessoa nem em menos de quinze anos com outra', () => {
    const { v } = com('irmao', 31, {}, { eu: 20 });
    for (const [a, b] of [['mae', 45], ['primo', 22], [undefined, 21], [undefined, 25], ['tio', 50]] as const) { const p = pessoaNova(v, b); v.vinculos[p.id] = { ...structuredClone(Object.values(v.vinculos).slice(-1)[0]), pessoaId: p.id, parentesco: a, ...(a ? {} : { estagio: 'amigo' }) } as Vinculo; }
    const por = new Set<string>(), quando = new Map<string, number>(); let n = 0;
    for (let k = 0; k < 40; k++) { passar(v); for (const x of visitas72(v)) { n++; const c = `${x.p.id}:${x.r.id}`; expect(por.has(c)).toBe(false); por.add(c); const q = quando.get(x.r.id); if (q !== undefined) expect(k - q).toBeGreaterThanOrEqual(15); quando.set(x.r.id, k); } }
    expect(n).toBeGreaterThan(50);
  });
  it('entre dois amigos: tomar partido mexe nos dois laços, e o ano conta', () => {
    const { v } = com(undefined, 30), q = pessoaNova(v, 30); v.vinculos[q.id] = { ...structuredClone(Object.values(v.vinculos)[Object.values(v.vinculos).length - 1]), pessoaId: q.id };
    for (let k = 0; k < 30 && !entreAberto72(v).length; k++) passar(v);
    const x = entreAberto72(v)[0]; expect(x).toBeDefined();
    const w = agir(v, { a: 'entre', i: x.e.id, k: 0 }); expect(w.vinculos[x.a.id].proximidade).not.toBe(v.vinculos[x.a.id].proximidade);
    const y = structuredClone(w), b0 = y.biografia.length; passar(y); expect(y.pessoas72!.ent!.filter(q => q.r === x.e.id).pop()!.d).toBe(y.t); expect(y.biografia.length).toBeGreaterThan(b0);
  });
});

describe('o laço de todos', () => {
  it('existe com avô, primo, sogro, ex, colega, rival, amigo de infância e desde criança', () => {
    for (const [, par, ip, eu, x] of [['', 'avo', 70, 7, {}], ['', 'primo', 9, 9, {}], ['', 'sogro', 60, 30, {}], ['', undefined, 30, 30, { romance: { estagio: 'ex', tInicio: 0 } }], ['', undefined, 30, 30, { estagio: 'colega' }], ['', undefined, 30, 30, { estagio: 'rival' }], ['', undefined, 9, 9, {}]] as [string, Parentesco | undefined, number, number, Partial<Vinculo>][]) {
      const { v, id } = com(par, ip, x, { eu }), l = lacoDeTodos72(v, id); expect(l, `${par} ${JSON.stringify(x)}`).toBeDefined(); expect(l!.texto).not.toMatch(RUIM);
    }
    const { v, id } = com(undefined, 30, { tInicio: 0 }); v.vinculos[id].tInicio = v.eu.tNasc + 90; expect(tipo72(v, v.pessoas[id], v.vinculos[id])).toBe('infancia');
  });
  it('o costume segura o laço todo ano, com lembranças diferentes', () => {
    let { v, id } = com('irmao', 32); const c = lacoDeTodos72(v, id)!.opcoes[0]; v = structuredClone(agir(v, { a: 'costume', p: id, c: c.id }));
    const linhas = new Set<string>(); for (let k = 0; k < 5; k++) { v.vinculos[id].tensao = 0; passar(v); linhas.add(lacoDeTodos72(v, id)!.costume!.linha!); } expect(linhas.size).toBe(5);
    expect(v.vinculos[id].proximidade).toBeGreaterThan(65);
  });
  it('quem morre sai do caderno; quem herda começa o próprio', () => {
    const { v, id } = com('avo', 80); v.pessoas72 = { ritmo: 2, conv: { [id]: ['avo_foto'] }, mem: { [id]: [{ r: 'avo_foto', c: [0, 0], t: v.t }] } }; v.pessoas[id].vivo = false; passar(v); expect(v.pessoas72.conv![id]).toBeUndefined();
    const h = structuredClone(v); passarA71(h, v, 'x', 'Ana', v.t); expect(h.pessoas72).toMatchObject({ ritmo: 2 });
  });
});

describe('a família e o seu dinheiro', () => {
  const pobre = (v: Vida, id: string) => { const o = ocupacao('catador'), p = v.pessoas[id]; p.ocupacaoId = o.id; p.ocupacao = o.nome[0]; p.renda = 900; };
  it('você rico e o irmão próximo catador: em poucos anos ele tem outro trabalho', () => {
    let saiu = 0;
    for (let s = 1; s <= 12; s++) { const { v, id } = com('irmao', 32, {}, { semente: s }); v.financas.conta = 9e7; expect(faixaDaCasa58(v)).toBeGreaterThanOrEqual(3); pobre(v, id); for (let k = 0; k < 6; k++) { v.t += 12; anoDosParentes72(v); } if (!(OCUPACOES_POR_CLASSE.vulneravel).includes(v.pessoas[id].ocupacaoId!)) { saiu++; expect(fraseDoPorque72(v, v.pessoas[id], v.vinculos[id])).toMatch(/nome abriu|Vive com/); } }
    expect(saiu).toBeGreaterThanOrEqual(10);
  });
  it('quem fica no aperto tem um motivo que a ficha diz', () => {
    for (const [x, re] of [[{ tensao: 70 }, /não aceita nada seu/], [{ proximidade: 20 }, /quase não se falam/]] as const) { const { v, id } = com('irmao', 32, x); v.financas.conta = 9e7; pobre(v, id); for (let k = 0; k < 5; k++) { v.t += 12; anoDosParentes72(v); } expect(situacaoDoParente72(v, v.pessoas[id])).toBe('aperto'); expect(fraseDoPorque72(v, v.pessoas[id], v.vinculos[id])).toMatch(re); }
  });
  it('sem a sua casa rica, nada muda sozinho; e o irmão da casa rica estuda mais', () => {
    const { v, id } = com('irmao', 32); v.financas.conta = 1000; pobre(v, id); for (let k = 0; k < 6; k++) { v.t += 12; anoDosParentes72(v); } expect(v.pessoas[id].ocupacaoId).toBe('catador');
    let sup = 0; for (let s = 1; s <= 40; s++) { const { v: w, id: j } = com('irmao', 19, {}, { semente: s }); w.origem.classe = 'alta'; w.pessoas[j].vida = undefined; w.pessoas[j].formacao = undefined; escolaridadeDaCasa72(w, w.pessoas[j]); expect(w.pessoas[j].vida!.escolaridade).not.toBe('fundamental'); if (w.pessoas[j].vida!.escolaridade === 'superior') sup++; } expect(sup).toBeGreaterThan(14);
  });
});
