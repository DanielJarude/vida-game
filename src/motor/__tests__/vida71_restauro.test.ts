/** VIDA 71 · a restauração: a história do parado, a gente que ajuda, o dinheiro contado uma vez, a festa, a herança. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar71';
import { avancarAno } from '../ano';
import { disponibilidade, executar, type Acao } from '../acoes';
import { podeTentar } from '../plausibilidade';
import { exportarVida, importarVida } from '../save';
import { continuarComo, partilhar } from '../sistemas/sucessao';
import { processarVeiculos, valorDeMercadoDoVeiculo, valorDeVenda } from '../sistemas/veiculos';
import { esperas58 } from '../sistemas/ganchos58';
import { portaRestauro71 } from '../sistemas/portas71';
import { vincular } from '../pessoas';
import { criarRng, rngDe } from '../rng';
import { conteudoPorId, preparar } from '../conteudo/motor';
import type { Pessoa, Veiculo, Vida } from '../tipos';
import { versaoVeiculo } from '../dados/bens';
import { ajudantes71, candidatos71, carroDaObra71, escondido71, idas71, meio71, obra71, paradosNaTela71, partesDe71, prometidos71 } from '../v71/restauro71';
import { MEIOS71, ORIGENS71 } from '../v71/dados/restauro71';
import { responderTudo } from './ajuda';
import { adulto, comFilho, comNeto, comParceiro, comParente, pessoaNova, semPais, sozinho } from './cenarios';

const A = (op: object): Acao => ({ tipo: 'personalizar', op: { o: 'restauro71', ...op } } as unknown as Acao);
const d = (v: Vida, op: object) => disponibilidade(v, A(op));
const pode = (v: Vida, op: object) => podeTentar(d(v, op));
const faz = (v: Vida, op: object) => { const x = d(v, op); expect(podeTentar(x) ? '' : `${JSON.stringify(op)}: ${x.motivo}`).toBe(''); return executar(v, A(op)).vida; };
const livre = (v: Vida) => { v.momento = null; delete v.fila; return v; };
function base(i = 40, semente = 4, o: { cidade?: string; ano?: number; conta?: number } = {}): Vida {
  const v = livre(adulto(i, { semente, municipioId: o.cidade ?? 'sao-paulo-sp' }));
  v.financas.conta = o.conta ?? 400_000; return v;
}
const amigo = (v: Vida, i: number, extra: Partial<Pessoa> = {}) => { const p = pessoaNova(v, i, 'masculino', { saude: 90, municipioId: v.moradia.municipioId, ...extra }); vincular(v, p, { origem: 'escola' as never, proximidade: 65, estagio: 'amigo' }); return p; };
/** Joga até onde der neste ano; `quem` escolhe a ajuda. */
function andar(v: Vida, o: { orig?: boolean; pressa?: boolean; quem?: (v: Vida, k: string) => string; ate?: string; ver?: (v: Vida) => void } = {}): Vida {
  for (let n = 0; n < 80; n++) {
    const x = obra71(v); if (!x || x.fase === 'premio' || x.fase === o.ate) return v;
    o.ver?.(v);
    const m = meio71(v);
    if (m) { v = faz(v, { acao: 'meio', op: (m.ops.find(y => pode(v, { acao: 'meio', op: y.id })) ?? m.ops[0]).id }); continue; }
    const partes = partesDe71(!x.partes.interior);
    if (x.fase === 'desmonte') {
      if (x.pressa === undefined) { v = faz(v, { acao: 'jeito', pressa: !!o.pressa }); continue; }
      const k = partes.find(y => !x.partes[y]!.fora); if (k) { v = faz(v, { acao: 'tirar', parte: k }); continue; }
      const e = escondido71(v); if (e?.ops.length) { v = faz(v, { acao: 'achado', op: e.ops[0].id }); continue; }
      v = faz(v, { acao: 'contas' }); continue;
    }
    if (x.fase === 'partida') { if (!x.ligou) v = x.bat > 0 ? faz(v, { acao: 'chave', pis: 3, afog: x.quase ? 'meio' : 'puxado' }) : faz(v, { acao: 'empurrar' }); else v = faz(v, { acao: 'encontro_ir' }); continue; }
    if (x.fase === 'encontro') { v = faz(v, { acao: 'encontro', cat: 'orig', ida: idas71(v)[0].id }); continue; }
    if (x.m >= x.limite) return v;
    if (x.fase === 'pintura') { v = faz(v, { acao: 'pintar', cor: x.orig, dois: false, onde: 'cabine' }); continue; }
    const k = partes.find(y => x.partes[y]!.q === undefined)!;
    v = x.partes[k]!.peca ? faz(v, { acao: 'fazer', parte: k, quem: o.quem?.(v, k) ?? 'oficina' }) : faz(v, { acao: 'peca', parte: k, tipo: o.orig === false ? 'adapt' : 'orig' });
  }
  return v;
}
// O restauro é o assunto: se o sorteio do ano mata quem restaura, o ano é sorteado de novo.
const proximoAno = (v: Vida) => { let x = responderTudo(avancarAno(v).vida); for (let k = 1; x.morte && k < 6; k++) x = responderTudo(avancarAno({ ...structuredClone(v), rng: v.rng + k * 7919 }).vida); return livre(x); };
function ateOFim(v: Vida, o: Parameters<typeof andar>[1] = {}): Vida { for (let k = 0; k < 5; k++) { v = andar(v, o); const x = obra71(v); if (!x || x.fase === 'premio') return v; v.financas.conta = Math.max(v.financas.conta, 300_000); v = proximoAno(v); } return v; }
const comprar = (v: Vida, k = 0) => { v = faz(v, { acao: 'procurar' }); return faz(v, { acao: 'comprar', k }); };

/** Dez vidas muito diferentes. */
const VIDAS: Record<string, () => Vida> = {
  sozinho: () => { const v = base(34, 11); sozinho(v); return v; },
  bebe: () => { const v = base(31, 12); comParceiro(v, { anos: 3, idade: 30 }); comFilho(v, 1); return v; },
  adolescente: () => { const v = base(45, 13); comParceiro(v, { anos: 18, idade: 44 }); comFilho(v, 15); return v; },
  paiMecanico: () => { const v = base(29, 14); const p = Object.values(v.vinculos).find(x => x.parentesco === 'pai'); if (p) { Object.assign(v.pessoas[p.pessoaId], { ocupacao: 'mecânico', vivo: true, saude: 80, municipioId: v.moradia.municipioId }); } else comParente(v, 'pai', 58).p.ocupacao = 'mecânico'; return v; },
  avo: () => { const v = base(66, 15); const f = comFilho(v, 40, { casa: false }); comNeto(v, f.p, 9); return v; },
  viuvo: () => { const v = base(70, 16); const p = comParceiro(v, { anos: 40, idade: 70 }); p.p.vivo = false; p.p.tMorte = v.t - 40; return v; },
  cuidador: () => { const v = base(50, 17); const m = comParente(v, 'mae', 82, 'feminino'); m.vin.convivio = ['casa'] as never; return v; },
  praia: () => base(38, 18, { cidade: 'santos-sp' }),
  interior: () => { const v = base(41, 19); amigo(v, 44, { ocupacao: 'costureiro' }); amigo(v, 39); return v; },
  apertado: () => { const v = base(27, 20, { conta: 24_000 }); sozinho(v); return v; }
};

describe('o antigo para restaurar', () => {
  it('a história do parado é desta vida: dez vidas, ofertas diferentes e nenhuma impossível', () => {
    const vistos = new Map<string, string>();
    for (const [nome, f] of Object.entries(VIDAS)) {
      let v = f(); v = faz(v, { acao: 'procurar' }); const l = paradosNaTela71(v);
      expect(l.length, nome).toBeGreaterThan(0);
      for (const x of l) {
        const o = ORIGENS71.find(y => y.id === x.origem)!;
        expect(x.ano, `${nome} ${x.nome}`).toBeLessThanOrEqual(2026); expect(candidatos71(v).some(c => c.x.id === x.versao && x.ano >= c.de && x.ano <= c.ate)).toBe(true);
        expect(`${x.titulo} ${x.historia}`).not.toMatch(/undefined|null|NaN|\bo a\b/);
        if (o.quem) expect(x.pessoa, x.origem).toBeTruthy();
        if (o.anos && x.pessoa) { const [a, b] = o.anos(v, x.pessoa); expect(x.ano).toBeGreaterThanOrEqual(a); expect(x.ano).toBeLessThanOrEqual(b); }
      }
      vistos.set(nome, l.map(x => `${x.origem}:${x.versao}:${x.ano}`).join('|'));
      expect(pode(v, { acao: 'procurar' })).toBe(false);
    }
    expect(new Set(vistos.values()).size).toBe(vistos.size);
  });
  it('quem ajuda é gente da vida, com o que sabe; criança e idoso não pegam peso; as opções mudam de casa para casa', () => {
    const jeitos = new Set<string>();
    for (const [nome, f] of Object.entries(VIDAS)) {
      let v = f(); v.financas.conta = Math.max(v.financas.conta, 300_000); v = andar(comprar(v), { ate: 'obra' });
      const l = ajudantes71(v, 'lataria');
      for (const a of l) if (a.p) { const i = (v.t - a.p.tNasc) / 12; expect(i, nome).toBeGreaterThanOrEqual(12); expect(i).toBeLessThan(77); expect(a.p.vivo).toBe(true); }
      if (nome === 'sozinho') { expect(l.some(a => ['pais', 'avo', 'par', 'irmao'].includes(a.papel))).toBe(false); expect(l.slice(-2).map(a => a.id)).toEqual(['eu', 'oficina']); }
      if (nome === 'paiMecanico') expect(ajudantes71(v, 'motor').some(a => a.papel === 'mecanico')).toBe(true);
      if (nome === 'interior') expect(v.vinculos && ajudantes71(v, 'interior').some(a => a.papel === 'costura' || !obra71(v)!.partes.interior)).toBe(true);
      jeitos.add(l.map(a => `${a.papel}${a.meses}${a.nota}`).join());
    }
    expect(jeitos.size).toBeGreaterThanOrEqual(4);
  });
  it('o meio da obra só traz o que cabe nesta casa', () => {
    const vistos: Record<string, Set<string>> = {};
    for (const [nome, f] of Object.entries(VIDAS)) for (let s = 0; s < 5; s++) {
      let v = f(); v.id = `${v.id}-${s}`; v.financas.conta = Math.max(v.financas.conta, 400_000);
      v = ateOFim(comprar(v), { quem: () => 'oficina', ver: x => { const m = meio71(x); if (!m) return; if (m.id === 'soneca') { expect(Object.values(x.pessoas).some(p => p.vivo && !p.especie && x.t - p.tNasc < 60 && x.vinculos[p.id]?.convivio.includes('casa')), nome).toBe(true); return; } (vistos[nome] ??= new Set()).add(m.id); expect(m.ops.length, m.id).toBeGreaterThanOrEqual(2); expect(m.texto + m.ops.map(o => o.r + o.diz + o.efeito).join()).not.toMatch(/undefined|NaN/); } });
      expect(obra71(v)?.fase, nome).toBe('premio');
    }
    const so = [...(vistos.sozinho ?? [])];
    for (const id of ['sabados', 'mao_na_tinta', 'soneca', 'adolescente', 'remedio', 'republica']) expect(so).not.toContain(id);
    for (const id of ['soneca', 'adolescente']) expect([...(vistos.praia ?? [])]).not.toContain(id);
    expect(new Set(Object.values(vistos).flatMap(x => [...x])).size).toBeGreaterThanOrEqual(7);
    expect(MEIOS71.length).toBeGreaterThanOrEqual(18);
  }, 400000);
  it('o dinheiro sai uma vez só, o valor segue a obra e a venda paga o que o botão diz', () => {
    let v = base(40, 21, { conta: 900_000 }); v = faz(v, { acao: 'procurar' });
    const x = paradosNaTela71(v)[0], antes = v.financas.conta;
    v = faz(v, { acao: 'comprar', k: 0 }); expect(antes - v.financas.conta).toBe(x.preco);
    const b0 = carroDaObra71(v)!; expect(b0.valor).toBeLessThan(x.preco); expect(valorDeMercadoDoVeiculo(v, b0)).toBe(b0.restauro71!.aberto);
    const e0 = b0.estado, copia = structuredClone(v); processarVeiculos(copia, rngDe('x')); expect(carroDaObra71(copia)!.estado).toBe(e0);
    expect(podeTentar(disponibilidade(v, { tipo: 'vender_bem', bemId: b0.id } as Acao))).toBe(false);
    v = andar(v, { ate: 'pintura' }); while (obra71(v)!.fase !== 'premio') v = ateOFim(v);
    const b = carroDaObra71(v)!, venda = valorDeVenda(b, v), conta = v.financas.conta;
    expect(b.restauro71!.fator).toBeGreaterThanOrEqual(0.9); expect(b.valor).toBe(valorDeMercadoDoVeiculo(v, b));
    v = faz(v, { acao: 'vender' });
    expect(v.financas.conta - conta).toBe(venda); expect(v.financas.bens.some(y => y.id === b.id)).toBe(false); expect(obra71(v)).toBeUndefined(); expect(v.restauro71!.feitos).toHaveLength(1);
  });
  it('restaurar para revender não vira mina de dinheiro', () => {
    const l: number[] = [];
    for (let s = 0; s < 14; s++) { let v = base(40, 40 + s, { conta: 3_000_000 }); v = ateOFim(comprar(v)); const o = obra71(v)!; l.push(valorDeVenda(carroDaObra71(v)!, v) / o.gasto); }
    const m = l.reduce((a, b) => a + b, 0) / l.length;
    expect(m, l.map(n => n.toFixed(2)).join(' ')).toBeGreaterThan(0.6); expect(m).toBeLessThan(1.15);
  }, 400000);
  it('ano sem jogar: a obra espera sem estragar, a pergunta se resolve, e a vida de antes abre sem o campo', () => {
    let v = base(40, 22); expect(v.restauro71).toBeUndefined(); expect(portaRestauro71(v)).toBe(true); expect(portaRestauro71(base(16, 3))).toBe(false);
    v = andar(comprar(v), { ate: 'obra' }); const id = obra71(v)!.bemId, conta = obra71(v)!.gasto;
    expect(esperas58(v).some(e => e.id.startsWith('restauro71'))).toBe(true);
    const w = importarVida(exportarVida(v)) as unknown as { vida?: Vida } & Vida; const lida = (w.vida ?? w) as Vida; expect(lida.restauro71).toEqual(v.restauro71);
    v = proximoAno(proximoAno(v)); expect(obra71(v)?.bemId).toBe(id); expect(obra71(v)!.gasto).toBe(conta); expect(obra71(v)!.limite).toBe(36); expect(carroDaObra71(v)).toBeTruthy();
  });
  it('desmontado, em obra, o carro não é roubado na porta de casa', () => {
    const roubo = conteudoPorId('adu_carro_roubado')!, pode76 = (v: Vida) => preparar(roubo, v, criarRng(3)) !== null;
    const v = andar(comprar(base(40, 23)), { ate: 'obra' }), b = carroDaObra71(v)!; v.financas.bens = [b];
    expect(pode76(v)).toBe(false);
    const w = structuredClone(v); delete carroDaObra71(w)!.restauro71; delete carroDaObra71(w)!.garagem; delete carroDaObra71(w)!.local; expect(pode76(w)).toBe(true);
  });
  it('perder o carro fecha a obra; desistir paga as caixas', () => {
    let v = andar(comprar(base(40, 23)), { ate: 'obra' }); const w = structuredClone(v);
    v.financas.bens = v.financas.bens.filter(b => b.id !== obra71(v)!.bemId); v = proximoAno(v); expect(obra71(v)).toBeUndefined();
    const c = w.financas.conta, x = faz(w, { acao: 'desistir' }); expect(x.financas.conta).toBeGreaterThan(c); expect(x.restauro71!.feitos[0].fim).toBe('desistiu');
  });
  it('prometido, vai para quem ouviu a promessa; em obra, a obra segue com quem herdou', () => {
    let v = base(60, 24, { conta: 2_000_000 }); semPais(v); const f = comFilho(v, 25, { casa: false }), g = comFilho(v, 22, { casa: false });
    v = ateOFim(comprar(v)); expect(prometidos71(v).map(p => p.id)).toEqual(expect.arrayContaining([f.p.id, g.p.id]));
    const id = obra71(v)!.bemId; v = faz(v, { acao: 'prometer', quem: g.p.id });
    expect(partilhar(v).quinhoes.find(q => q.pessoaId === g.p.id)!.bens.some(b => b.id === id)).toBe(true);
    v.morte = { t: v.t, causa: 'teste' } as never; const w = continuarComo(v, g.p.id).vida;
    const b = w.financas.bens.find((y): y is Veiculo => y.id === id && y.tipo === 'veiculo')!; expect(b).toBeTruthy(); expect(b.restauro71!.para).toBeUndefined(); expect(b.restauro71!.nota).toBeGreaterThan(0);
    // Em obra.
    let u = base(60, 25, { conta: 2_000_000 }); semPais(u); const h = comFilho(u, 25, { casa: false }); u = andar(comprar(u), { ate: 'obra' }); const ob = obra71(u)!.bemId;
    carroDaObra71(u)!.restauro71!.para = h.p.id; u.morte = { t: u.t, causa: 'teste' } as never; let z = livre(continuarComo(u, h.p.id).vida);
    expect(obra71(z)?.bemId).toBe(ob); z.financas.conta = 500_000; z = ateOFim(z); expect(obra71(z)!.fase).toBe('premio');
  });
  it('vida longa: quarenta anos restaurando sem repetir a história antes da hora', () => {
    let v = base(30, 26, { conta: 5_000_000 }); amigo(v, 32); const quando = new Map<string, number>(), rep: number[] = [];
    for (let k = 0; k < 36 && !v.morte; k++) {
      if (!obra71(v) && pode(v, { acao: 'procurar' })) { v = faz(v, { acao: 'procurar' }); for (const x of paradosNaTela71(v)) { const a = quando.get(x.origem); if (a !== undefined) rep.push(k - a); quando.set(x.origem, k); } }
      v.financas.conta = 5_000_000; v = proximoAno(v);
    }
    expect(quando.size).toBeGreaterThanOrEqual(6); expect(Math.min(99, ...rep)).toBeGreaterThanOrEqual(6);
  }, 400000);
  it('em outros países e épocas, só o que existiu lá', () => {
    for (const cidade of ['us:nova-york', 'au:sydney']) {
      let v: Vida; try { v = base(40, 30, { cidade }); } catch { continue; }
      if (v.moradia.municipioId !== cidade) continue;
      v = faz(v, { acao: 'procurar' });
      for (const x of paradosNaTela71(v)) expect(versaoVeiculo(x.versao), x.versao).toBeTruthy();
    }
  });
});
