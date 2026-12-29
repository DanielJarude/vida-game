/** VIDA 71 · a lida: cada ofício tem vinte anos de assunto, dinheiro que fecha e gente que volta; mudar, sair e pular anos não quebra; os empregos de passagem têm casos só deles. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro, comParente, sozinho } from './cenarios';
import { rngDe } from '../rng';
import { agirEm, emprego, umAno as passar, vidaEm } from './palco71';
import type { Vida } from '../tipos';
import { encerrarEmprego } from '../sistemas/trabalho';
import { passarA71 } from '../sistemas/legado71';
import { lidaDeCasa71, lidaDePredio71 } from '../sistemas/portas71';
import { ctxLida71 } from '../v71/lidaBase71';
import { CASAS_DOS_OUTROS71, DIAS_DA_CASA71, DIREITOS71 } from '../v71/dados/casasDosOutros71';
import { CONHECIDOS71, SO_COM_VOCE71 } from '../v71/dados/predios71';
import { DIAS_DO_ANO71, LAVOURAS71, PARADAS71, PLANOS71, SINAIS71 } from '../v71/dados/anoDaLida71';
import { capCasa71, falaCasa71, sitCasa71 } from '../v71/lidaCasa71';
import { chamados71l, falaPredio71, sitPredio71 } from '../v71/lidaPredio71';
import { falaAno71, lavoura71, paradas71, planos71, sitAno71 } from '../v71/lidaAno71';
import { CASOS_PASSAGEM71 } from '../v71/oficioPassagem71';
import { CASOS48, ofi48De } from '../v44/oficio/oficio48';

const de = (v: Vida) => (lidaDeCasa71(v) ? 'casa' : lidaDePredio71(v) ? 'predio' : 'ano');
const op = (v: Vida, o: Record<string, unknown>) => agirEm(v, { o: 'lida71', de: de(v), ...o });
const ok = (v: Vida, o: Record<string, unknown>) => { const x = op(v, o); expect(x.ok, `${JSON.stringify(o)} ${x.motivo}`).toBe(true); };
const nova = (s: number, id: string, i = 26): Vida => { const v = adulto(i, { semente: s, municipioId: 'sao-paulo-sp' }); sozinho(v); v.financas.conta = 60000; emprego(v, id); ok(v, { acao: 'abrir' }); return v; };
/** O ano passa com o emprego: o corte de pessoal do jogo, que é sorte, não interrompe a medida. */
const umAno = (v0: Vida): Vida => { const e = structuredClone(v0.trabalho.atual), v = passar(v0); if (e && v.trabalho.atual?.ocupacaoId !== e.ocupacaoId) v.trabalho.atual = e; return v; };
/** Joga o ano inteiro; `sabe` acerta o conselho e escolhe pela confiança. */
function jogar(v: Vida, dita: (t: string) => void = () => {}, sabe = true): void {
  const r = rngDe(v.id, 'jogalida', v.t), pick = () => r.int(0, 1);
  if (de(v) === 'casa') {
    const l = v.lida71!.casa!; if (!l.casa) ok(v, { acao: 'escolher', id: l.mesa[pick()] ?? l.mesa[0] });
    const c = capCasa71(v)!; dita(`${falaCasa71(v, c.cap.t)} ${falaCasa71(v, c.cap.s)}`); const k = sabe ? pick() : 1; ok(v, { acao: 'cap', op: k }); dita(v.lida71!.casa!.casa!.log.slice(-1)[0]);
    const s = sitCasa71(v); if (s) { dita(falaCasa71(v, s.s)); ok(v, { acao: 'sit', op: pick() }); dita(v.lida71!.casa!.sit!.fim!); }
    if (v.lida71!.casa!.casa!.falta && !v.lida71!.casa!.casa!.cobrou) { ok(v, { acao: 'cobrar' }); }
  } else if (de(v) === 'predio') {
    const cs = chamados71l(v); if (cs.length) { for (const x of cs) dita(falaPredio71(v, x.k.s, x.m.g)); ok(v, { acao: 'atender', id: cs[Math.min(pick(), cs.length - 1)].m.id, op: pick() }); const k = v.lida71!.predio!.chama!; dita(k.fim!); if (k.sem) dita(k.sem); }
    const s = sitPredio71(v); if (s) { dita(falaPredio71(v, s.s)); ok(v, { acao: 'sit', op: pick() }); dita(v.lida71!.predio!.sit!.fim!); }
  } else {
    const l = v.lida71!.ano!;
    if (l.of === 'agr') { const d = lavoura71(l.lav?.id); if (d) { const p = l.prods[l.lav!.p].g; dita(falaAno71(v, d.ve, p)); ok(v, { acao: 'cavar' }); dita(falaAno71(v, d.cava, p)); ok(v, { acao: 'indicar', op: sabe ? d.certo : (d.certo + 1) % 3 }); } } else {
      const pl = planos71(l.of), id = pl[r.int(0, 2)].id; ok(v, { acao: 'plano', id }); dita(v.lida71!.ano!.plano!.fim); const pa = paradas71(v); ok(v, { acao: 'parada', id: pa[r.int(0, pa.length - 1)].id }); dita(v.lida71!.ano!.parada!.fim);
    }
    const s = sitAno71(v); if (s) { dita(falaAno71(v, s.s)); ok(v, { acao: 'sit', op: pick() }); dita(v.lida71!.ano!.sit!.fim!); }
  }
}
const OFS = ['cuidador', 'baba', 'diarista', 'trabalhador_domestico', 'porteiro', 'vigilante', 'aux_limpeza', 'pescador', 'trabalhador_rural', 'agronomo', 'tecnico_agricola'];

it('o que se cita existe, e nada fica por preencher', () => {
  const pode = (t: string, l: string[]) => { for (const m of t.matchAll(/\{(\w+)[:+}]/g)) expect(['eu', ...l], t).toContain(m[1]); };
  for (const c of CASAS_DOS_OUTROS71) for (const t of [c.abre, c.bom, c.mau, c.volta, ...c.caps.flatMap(k => [k.t, k.s, ...k.ops.flatMap(o => [o[0], o[2]])])]) pode(t, Object.keys(c.gente));
  for (const d of DIAS_DA_CASA71) for (const t of [d.t, d.s, ...d.ops.flatMap(o => [o[0], o[2]])]) pode(t, ['d', 'a']);
  for (const c of CONHECIDOS71) for (const t of [c.bom, c.mau, c.volta, ...c.caps.flatMap(k => [k.s, k.sem, ...k.ops.flatMap(o => [o[0], o[2]])])]) pode(t, ['a', 'c', 'p']);
  for (const d of SO_COM_VOCE71) for (const t of [d.t, d.s, ...d.ops.flatMap(o => [o[0], o[2]])]) pode(t, ['c', 'p']);
  for (const d of DIAS_DO_ANO71) for (const t of [d.t, d.s, ...d.ops.flatMap(o => [o[0], o[2]])]) pode(t, ['c']);
  for (const t of [...SINAIS71.map(s => s.s), ...PLANOS71.flatMap(p => [p.r, ...p.diz.bom, ...p.diz.ruim]), ...PARADAS71.flatMap(p => [...p.diz, ...(p.flagra ?? [])])]) pode(t, ['c']);
  for (const l of LAVOURAS71) for (const t of [l.ve, l.cava, ...l.ops.map(o => o[1])]) pode(t, ['a']);
  const ids = [...CASAS_DOS_OUTROS71, ...DIAS_DA_CASA71, ...CONHECIDOS71, ...SO_COM_VOCE71, ...DIAS_DO_ANO71, ...LAVOURAS71].map(x => x.id); expect(new Set(ids).size).toBe(ids.length);
});
describe('vinte anos', () => {
  it.each(OFS)('%s', id => {
    let v = nova(id === 'aux_limpeza' ? 12 : 11, id), vazios = 0; const t: string[] = []; let livre = structuredClone(v); delete livre.lida71; let renda = 0, sal = 0;
    for (let k = 0; k < 20; k++) {
      const n = t.length, c0 = v.financas.conta; jogar(v, x => { expect(x).not.toMatch(/[{}]|undefined/); t.push(x); }); if (t.length - n < 2) vazios++;
      renda += v.financas.conta - c0; sal += 12 * v.trabalho.atual!.salario; v = umAno(v); livre = umAno(livre); expect(v.trabalho.atual?.ocupacaoId, `ano ${k}`).toBe(id);
    }
    const dis = new Set(t).size / t.length, l = v.lida71!, fe = l.casa?.feitas ?? l.predio?.feitos ?? [];
    const s1 = v.trabalho.atual!.salario, s0 = livre.trabalho.atual?.ocupacaoId === id ? livre.trabalho.atual.salario : s1;
    console.log(id, 'vazios', vazios, 'textos', t.length, 'distintos', dis.toFixed(2), 'fim', fe.map(f => `${f.id}${f.bom ? '+' : '-'}${f.voltou ? 'v' : ''}`).join(), l.ano ? `certos ${l.ano.certos} conf ${l.ano.conf}` : '', 'extra', (renda / sal).toFixed(3), 'salário contra quem não joga', (s1 / s0).toFixed(2), 'save', JSON.stringify(l).length);
    expect(vazios).toBeLessThanOrEqual(4); expect(dis).toBeGreaterThanOrEqual(0.85); expect(s1 / s0 * (1 + renda / sal)).toBeLessThanOrEqual(1.3);
    if (!l.ano) { expect(fe.length).toBeGreaterThanOrEqual(4); expect(fe.some(f => f.voltou)).toBe(true); } expect(JSON.stringify(l).length).toBeLessThan(9000);
  });
});
it('oito vidas: anos diferentes, e ninguém recebe o que não cabe', () => {
  const vidas: [string, (v: Vida) => void, string][] = [['só', () => {}, 'porteiro'], ['casal', v => { comParceiro(v); }, 'porteiro'], ['criança', v => { comFilho(v, 9); }, 'pescador'], ['só no mar', () => {}, 'pescador'], ['avó', v => { comParente(v, 'avo', 80, 'feminino').vin.convivio = ['casa']; }, 'diarista'], ['jovem', v => { v.eu.tNasc -= 240; comFilho(v, 19); }, 'diarista'], ['só na ronda', () => {}, 'vigilante'], ['só na roça', () => {}, 'trabalhador_rural']];
  // Sementes afastadas: quem morre cedo cede a vez à semente seguinte, que podia ser a da vida vizinha.
  const l = vidas.map(([n, f, id], k) => { let v = nova(60 + k * 10, id); f(v); const ids: string[] = []; for (let a = 0; a < 8; a++) { const s = sitCasa71(v)?.id ?? sitPredio71(v)?.id ?? sitAno71(v)?.id, c = chamados71l(v).map(x => x.d.id).join('/') || capCasa71(v)?.casa.id || v.lida71?.ano?.sinais.join('/'); ids.push(`${s}:${c}`); if (n.startsWith('só')) expect(['es_filho', 'vs_noite']).not.toContain(s); jogar(v); v = umAno(v); } return ids.join(); });
  expect(new Set(l).size).toBe(8);
});
it('o que se decide muda o fim: cuidar bem ou mal, atender ou faltar, acertar ou errar', () => {
  const c = CASAS_DOS_OUTROS71.filter(x => x.of === 'ido').length; expect(c).toBe(6);
  const fim = (bem: boolean) => { let v = nova(33, 'cuidador'); const id = v.lida71!.casa!.mesa[0]; ok(v, { acao: 'escolher', id }); for (let k = 0; k < 4; k++) { const o = capCasa71(v)!.cap.ops, soma = (x: number) => (o[x][1].c ?? 0) + (o[x][1].p ?? 0); ok(v, { acao: 'cap', op: (soma(0) >= soma(1)) === bem ? 0 : 1 }); v = umAno(v); } return v.lida71!.casa!.feitas[0].bom; };
  expect(fim(true)).toBe(true); expect(fim(false)).toBe(false);
  const agr = (sabe: boolean) => { let v = nova(44, 'agronomo'); for (let k = 0; k < 6; k++) { jogar(v, () => {}, sabe); v = umAno(v); } return v.lida71!.ano!; };
  const a = agr(true), b = agr(false); expect(a.certos).toBeGreaterThanOrEqual(5); expect(b.certos).toBe(0); expect(Math.max(...a.prods.map(p => p.conf))).toBeGreaterThan(Math.max(...b.prods.map(p => p.conf)));
  // Quem nunca é atendido acaba mal.
  let v = nova(45, 'porteiro'); for (let k = 0; k < 9; k++) v = umAno(v); expect(v.lida71!.predio!.feitos.length).toBeGreaterThan(0); expect(v.lida71!.predio!.feitos.every(f => !f.bom)).toBe(true);
});
it('a época e o país mandam: a carteira, o décimo, o seguro do defeso', () => {
  const tem = (pais: string, ano: number, diaria = false) => { const v = vidaEm(30, pais as 'BR', ano, 3); return DIREITOS71.filter(d => d.quando({ ...ctxLida71(v), diaria })).map(d => d.nome); };
  const a = tem('BR', 1960), b = tem('BR', 1980), c = tem('BR', 2020), d = tem('PT', 2010), e = tem('BR', 2020, true);
  console.log(a, b, c, d, e); for (const l of [a, b, c, d, e]) expect(l.length).toBeGreaterThan(0); expect(new Set([a, b, c, d, e].map(x => x.join())).size).toBe(5);
  const p = (ano: number, pais = 'BR') => { const v = vidaEm(30, pais as 'BR', ano, 3); emprego(v, 'pescador'); op(v, { acao: 'abrir' }); return paradas71(v).map(x => x.id); };
  expect(p(1980)).not.toContain('seguro'); expect(p(2015)).toContain('seguro'); expect(p(2015, 'PT')).not.toContain('seguro');
});
it('dez anos sem tocar, mudança, saída, sucessão', () => {
  for (const id of ['baba', 'porteiro', 'pescador', 'agronomo']) {
    let v = nova(22, id); const d = v.trabalho.atual!.desempenho; for (let k = 0; k < 10; k++) v = umAno(v); expect(v.lida71, id).toBeTruthy(); expect(v.trabalho.atual!.desempenho, id).toBeGreaterThan(d - 25); expect(JSON.stringify(v.lida71)).not.toMatch(/undefined|\{\w+[:}]/);
    const s = structuredClone(v); encerrarEmprego(s, 'pediu para sair'); expect(Object.values(passar(s).lida71 ?? {}).filter(Boolean)).toHaveLength(0);
    const h = structuredClone(v); passarA71(h, v, 'x', 'Fulano', v.t); expect(h.lida71).toBeUndefined();
    const m = structuredClone(v); m.moradia.municipioId = 'recife-pe'; const m2 = umAno(m); if (m2.lida71 && Object.values(m2.lida71).some(Boolean)) expect(JSON.stringify(Object.values(m2.lida71)[0])).toMatch(/idade n|mudou de cidade|Outra região/);
  }
});
it('os empregos de passagem têm casos só deles, na mesa que já existe', () => {
  const ids: Record<string, string> = { loja: 'vendedor', tele: 'operador_telemarketing', posto: 'frentista', galpao: 'estoquista', fabrica: 'operador_producao', ambulante: 'ambulante', catador: 'catador' };
  for (const [k, id] of Object.entries(ids)) {
    const meus = CASOS_PASSAGEM71.filter(c => c.tipo.startsWith(`v71_${k}_`)); expect(meus.length).toBeGreaterThanOrEqual(5); expect(meus.length).toBeLessThanOrEqual(8);
    let v = adulto(26, { semente: 80, municipioId: 'sao-paulo-sp' }); sozinho(v); v.financas.conta = 40000; emprego(v, id); const vi = new Set<string>();
    for (let a = 0; a < 10; a++) { v = umAno(v); for (const c of ofi48De(v)?.casos ?? []) if (c.tipo.startsWith('v71_')) { vi.add(c.tipo); expect(c.tipo.startsWith(`v71_${k}_`), c.tipo).toBe(true); } }
    console.log(id, 'viu', vi.size, 'de', meus.length); expect(vi.size).toBeGreaterThanOrEqual(3);
  }
  expect(new Set(CASOS48.map(c => c.tipo)).size).toBe(CASOS48.length);
  for (const c of CASOS_PASSAGEM71) for (const r of c.respostas({} as Vida, { colegas: [] } as never)) { expect(r.sobre.length).toBeGreaterThan(3); expect(r.rotulo).not.toContain('{'); }
});
