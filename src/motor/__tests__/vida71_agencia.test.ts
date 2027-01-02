/** VIDA 71 · a agência: nada muda para o dono da 70 até abrir o caixa; a equipe vem da vida; a rodada, o caso grande, o caixa sem cobrança dupla, o fim. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, comFilho, comParceiro, comParente, pessoaNova, sozinho } from './cenarios';
import { responderTudo } from './ajuda';
import type { Vida } from '../tipos';
import { anoDe } from '../tempo';
import { criarRng, rngDe } from '../rng';
import { avancarAno } from '../ano';
import { disponibilidade, executar } from '../acoes';
import { ocupacao } from '../dados/ocupacoes';
import { idadePessoa } from '../nucleo';
import { contratar, encerrarEmprego } from '../sistemas/trabalho';
import { custosDoTrabalho } from '../sistemas/carreira';
import { adotarPet } from '../sistemas/pets';
import { vincular } from '../pessoas';
import { passarA71 } from '../sistemas/legado71';
import { esperas58 } from '../sistemas/ganchos58';
import { DEGRAUS70, livroAtual70, oferta70 } from '../v70/detetive70';
import { candidatos71, eventoAg71, falta71, finais71, folhaAno71, grandeNaPorta71, prazoGrande71, pressoes71, salaAno71, textoCaso71, textoGrande71, time71, type Agencia71 } from '../v71/agencia71';
import { casoAno71, CASOS_DO_ANO71, grande71, GRANDES71 } from '../v71/dados/agencia71dados';

const op = (o: object) => ({ tipo: 'personalizar', op: { o: 'agencia71', ...o } } as never);
const agir = (v: Vida, o: object) => executar(v, op(o)).vida;
const pode = (v: Vida, o: object) => ['permitido', 'improvavel', 'irregular'].includes(disponibilidade(v, op(o)).grau);
const dono = (s: number, i = 42): Vida => {
  const v = adulto(i, { semente: s, municipioId: 'sao-paulo-sp' }); sozinho(v);
  for (const x of Object.values(v.vinculos)) x.convivio = x.convivio.filter(c => c !== 'casa');
  v.momento = null; delete (v as { fila?: unknown }).fila; v.financas.conta = 400000; v.trabalho.experiencia['investigacao'] = 160;
  v.educacao.concluidos.push({ cursoId: 'q_detetive', nome: 'Formação de detetive particular', nivel: 'livre', area: 'investigacao', tFim: v.t - 24, instituicao: 'x' } as never);
  contratar(v, rngDe(v.id, 'teste'), ocupacao(DEGRAUS70[3]), 'oportunidade');
  v.detetive70 = { desde: v.t, rep: 60, n: 0, feitos: [], curtos: [], antigos: [], inf: [], livro: { ano: 0, casos: 0, salario: 0, sala: 0, ajuda: 0 }, livros: [] };
  return v;
};
const amigo = (v: Vida, oficio: string, prox = 75) => { const p = pessoaNova(v, 40, 'feminino'); p.ocupacao = oficio; vincular(v, p, { origem: 'trabalho', proximidade: prox, estagio: 'amigo' }); return p; };
const casa = (v: Vida, modeloId: string, tipo = 'aluguel') => { v.moradia = { ...v.moradia, tipo: tipo as never, modeloId }; return v; };
const VIDAS: Record<string, () => Vida> = {
  so: () => casa(dono(1), 'casa_2q', 'propria'),
  soComAmigo: () => { const v = casa(dono(2), 'kitnet'); amigo(v, 'motorista'); return v; },
  casal: () => { const v = casa(dono(3), 'casa_2q', 'propria'); comParceiro(v).p.ocupacao = 'contadora'; return v; },
  filhoNaEscola: () => { const v = casa(dono(4), 'casa_3q', 'propria'); comFilho(v, 10); return v; },
  filhoAdulto: () => { const v = casa(dono(5, 52), 'apto_2q'); comFilho(v, 24, { genero: 'feminino' }).p.ocupacao = 'vendedora'; return v; },
  avo: () => { const v = casa(dono(6), 'casa_2q'); comParente(v, 'avo', 86, 'feminino').vin.convivio = ['casa']; return v; },
  cao: () => { const v = casa(dono(7), 'casa_2q', 'propria'); adotarPet(v, criarRng(1), { especie: 'cachorro', nome: 'Thor', genero: 'masculino', idade: 3, porte: 'medio', jeito: 'calmo', historia: '' }, 'abrigo'); return v; },
  irmaoPolicial: () => { const v = casa(dono(8), 'apto_1q'); comParente(v, 'irmao', 38, 'masculino', 70).p.ocupacao = 'policial'; return v; }
};
const abre = (v: Vida) => { v = agir(v, { acao: 'abrir' }); expect(v.agencia71).toBeTruthy(); return v; };
/** Passa o ano. Se o sorteio mata a pessoa, sorteia de novo: aqui se segue a agência, não uma morte. */
const ano = (v0: Vida) => { const t = v0.t; let v = v0; for (let z = 0; z < 6; z++) { v = z ? { ...structuredClone(v0), rng: v0.rng + z * 7919 } : v0; for (let k = 0; k < 6 && v.t === t && !v.morte; k++) v = responderTudo(avancarAno(v).vida); if (!v.morte) break; } expect(v.t).toBeGreaterThan(t); v.momento = null; return v; };
/** Manda gente até dar conta, sem repetir ninguém. */
const escala = (a: Agencia71): Record<string, string> => { const onde: Record<string, string> = {}, livres = ['eu', ...a.eq.map(m => m.id)]; const g = a.grande && !a.grande.pronto ? grande71(a.grande.id)!.caps[a.grande.cap] : undefined;
  const vale = (id: string): number => { const h = id === 'eu' ? [2, 2, 2] : a.eq.find(m => m.id === id)!.hab; return h.reduce((t, n, k) => t + Math.min(n, Math.max(0, g!.pede[k] - a.grande!.pts[k])), 0); };
  if (g) for (let n = 0; n < 3 && livres.length > 1; n++) { livres.sort((x, y) => vale(x) - vale(y)); onde[livres.pop()!] = 'gr'; }
  a.casos.forEach((c, k) => { while (livres.length && falta71(casoAno71(c.id)!.pede, time71({ ...a, onde }, `c${k}`, casoAno71(c.id)!.noite).tot) > 0) onde[livres.pop()!] = `c${k}`; }); if (!Object.keys(onde).length) onde.eu = 'c0'; return onde; };

describe('a agência entra sem tirar nada', () => {
  it('o dono da 70 segue igual até abrir o caixa; depois, vive da retirada, e a sala sai de um lugar só', () => {
    let v = VIDAS.so(); expect(v.agencia71).toBeUndefined(); expect(oferta70(v)).toBeTruthy(); expect(v.trabalho.atual!.salario).toBeGreaterThan(0); expect(custosDoTrabalho(v).length).toBeGreaterThan(0);
    const sem = ano(structuredClone(v)); expect(sem.agencia71).toBeUndefined();
    const antes = v.financas.conta; v = abre(v); const a = v.agencia71!; expect(v.financas.conta).toBeCloseTo(antes - a.caixa, 0); expect(a.eq).toEqual([]); expect(a.casos).toHaveLength(3);
    expect(v.trabalho.atual!.salario).toBe(a.ret); expect(custosDoTrabalho(v)).toEqual([]); expect(salaAno71(v)).toBeGreaterThan(0); expect(livroAtual70(v).sala).toBe(0); expect(oferta70(v)).toBeTruthy();
    const caixa = a.caixa, ret = a.ret; v = ano(v); const l = v.agencia71!.livros.slice(-1)[0]; expect(l.ret).toBe(ret * 12); expect(v.agencia71!.caixa).toBe(Math.round(caixa + l.entrou - l.sala - l.folha - l.ret)); expect(v.trabalho.atual!.salario).toBe(v.agencia71!.ret);
  });
  it('quem não é dono não abre; a retirada zero zera o salário', () => {
    const v = adulto(30, { semente: 5 }); expect(pode(v, { acao: 'abrir' })).toBe(false);
    let w = abre(VIDAS.so()); w = agir(w, { acao: 'retirada', n: 0 }); expect(w.trabalho.atual!.salario).toBe(0); w = ano(w); expect(w.trabalho.atual?.salario).toBe(0);
  });
});

describe('oito vidas, oito agências', () => {
  it('a equipe possível sai da vida de cada um, com o que a pessoa sabe', () => {
    const l = Object.entries(VIDAS).map(([, f]) => candidatos71(abre(f())).map(c => `${c.g.nome}|${c.de}`).join());
    expect(new Set(l).size).toBe(l.length);
    const de = (k: string) => candidatos71(abre(VIDAS[k]())).map(c => c.de).join(' / ');
    expect(de('so')).not.toMatch(/Seu |Sua |Mora com/); expect(de('soComAmigo')).toMatch(/Trabalhou com você/); expect(de('casal')).toMatch(/Mora com você/); expect(de('filhoAdulto')).toMatch(/Sua filha/); expect(de('irmaoPolicial')).toMatch(/Seu irmão, hoje: policial/);
    const p = candidatos71(abre(VIDAS.irmaoPolicial())).find(c => c.de.startsWith('Seu irmão'))!; expect(p.hab[0]).toBeGreaterThanOrEqual(3);
    expect(de('filhoNaEscola')).not.toMatch(/Seu filho/); expect(de('avo')).not.toMatch(/avó/i);
  });
  it('a ligação sem nome tem respostas da casa, e nenhuma impossível', () => {
    const l = Object.fromEntries(Object.entries(VIDAS).map(([k, f]) => [k, pressoes71(abre(f())).map(p => p.r).join(' / ')]));
    expect(new Set(Object.values(l)).size).toBeGreaterThanOrEqual(6);
    expect(l.filhoNaEscola).toMatch(/escola/); expect(l.so).not.toMatch(/escola|portaria|dormir na sala/); expect(l.cao).toMatch(/Thor/); expect(l.avo).toMatch(/um parente/); expect(l.soComAmigo).toMatch(/portaria/); expect(l.soComAmigo).toMatch(/noites na casa/); expect(l.casal).toMatch(/mesa da cozinha/);
  });
  it('os casos que nascem da vida só aparecem nela, e nada volta antes de onze anos', () => {
    for (const [k, f] of Object.entries(VIDAS)) {
      let v = abre(f()); const visto: Record<string, number> = {};
      for (let n = 0; n < 9 && v.agencia71; n++) {
        for (const [j, c] of v.agencia71.casos.entries()) {
          expect(visto[c.id], `${k} ${c.id} no ano ${n}, t ${v.t}/${v.agencia71.t}`).toBeUndefined(); visto[c.id] = n; const d = casoAno71(c.id)!;
          if (d.quem) expect(v.pessoas[c.q!]).toBeTruthy();
          if (d.id === 'escola') expect(Object.values(v.vinculos).some(x => x.parentesco === 'filho' && idadePessoa(v, v.pessoas[x.pessoaId]) >= 4 && idadePessoa(v, v.pessoas[x.pessoaId]) < 18), `${k}: escola sem filho em idade de escola`).toBe(true); // VIDA 77: o filho pode nascer durante os nove anos if (d.id === 'pet') expect(k).toBe('cao'); if (d.id === 'golpe_idoso') expect(k).toBe('avo');
          for (const q of ['t', 's', 'bom', 'ruim'] as const) expect(textoCaso71(v, j, q)).not.toMatch(/[{}—]|undefined/);
        }
        v.financas.conta = 400000; v.agencia71.caixa = 200000; v = ano(v);
      }
    }
  });
});

describe('a rodada', () => {
  it('a noite, a briga e o cansaço contam; quem não existe não vai', () => {
    let v = abre(VIDAS.soComAmigo()); for (const c of candidatos71(v).slice(0, 2)) v = agir(v, { acao: 'contratar', id: c.id }); const a = v.agencia71!; expect(a.eq).toHaveLength(2); expect(folhaAno71(a)).toBeGreaterThan(0);
    const [m, n] = a.eq; m.mania = 'cedo'; n.mania = 'mapa';
    expect(time71({ ...a, onde: { [m.id]: 'c0' } }, 'c0', true).tot).toEqual([0, 0, 0]); expect(time71({ ...a, onde: { [m.id]: 'c0' } }, 'c0').tot).toEqual(m.hab);
    m.mania = 'radio'; expect(time71({ ...a, onde: { [m.id]: 'c0', [n.id]: 'c0' } }, 'c0').briga).toBeTruthy(); n.mania = 'marmita'; expect(time71({ ...a, onde: { [m.id]: 'c0', [n.id]: 'c0' } }, 'c0').briga).toBeUndefined();
    m.cans = 3; expect(time71({ ...a, onde: { [m.id]: 'c0' } }, 'c0').tot.reduce((x, y) => x + y)).toBeLessThan(m.hab.reduce((x, y) => x + y));
    expect(pode(v, { acao: 'rodar', onde: { fulano: 'c0' } })).toBe(false); expect(pode(v, { acao: 'rodar', onde: { eu: 'gr' } })).toBe(false); expect(pode(v, { acao: 'rodar', onde: { eu: 'c9' } })).toBe(false);
    const cx = a.caixa; v = agir(v, { acao: 'rodar', onde: escala(a) }); expect(v.agencia71!.rodou).toBe(true); expect(v.agencia71!.caixa - cx).toBe(v.agencia71!.entrou); expect(pode(v, { acao: 'rodar', onde: { eu: 'c0' } })).toBe(false);
  });
  it('doze anos jogados: o caso grande anda de quatro a oito anos, toda decisão tem saída, o caixa fecha com a conta', () => {
    let grandes = 0, decisoes = 0; const diario: unknown[] = [];
    for (const f of [VIDAS.soComAmigo, VIDAS.casal, VIDAS.irmaoPolicial]) {
      let v = abre(f());
      for (let n = 0; n < 12 && v.agencia71; n++) {
        for (const c of candidatos71(v)) if (v.agencia71!.eq.length < 4) v = agir(v, { acao: 'contratar', id: c.id });
        if (grandeNaPorta71(v)) { v = agir(v, { acao: 'grande' }); expect(v.agencia71!.grande).toBeTruthy(); }
        const responde = () => { for (let k = 0; k < 4; k++) { const e = eventoAg71(v); if (e) { decisoes++; for (const t of [e.titulo, e.sobre, e.texto, ...e.ops.flatMap(o => [o.rotulo, o.ef])]) expect(t).not.toMatch(/[{}—]|undefined|NaN/); v.financas.conta = 400000; const o = e.ops.findIndex((_, j) => pode(v, { acao: 'evento', op: j })); expect(o).toBeGreaterThanOrEqual(0); v = agir(v, { acao: 'evento', op: o }); }
          const g = v.agencia71!.grande; if (g?.pronto) { decisoes++; if (g.cap === 3) { expect(finais71(v)).toHaveLength(3); const t0 = g.t; v = agir(v, { acao: 'cap', op: 0 }); grandes++; const anos = (v.t - t0) / 12; expect(anos).toBeGreaterThanOrEqual(3); expect(anos).toBeLessThanOrEqual(8); } else v = agir(v, { acao: 'cap', op: 0 }); } } };
        responde(); expect(v.agencia71!.casos).toHaveLength(3); expect(disponibilidade(v, op({ acao: 'rodar', onde: escala(v.agencia71!) })), JSON.stringify([v.morte?.causa ?? 'viva', v.agencia71!.ev, v.agencia71!.rodou, v.agencia71!.grande?.pronto, v.t - v.agencia71!.t])).toMatchObject({ grau: 'permitido' }); v = agir(v, { acao: 'rodar', onde: escala(v.agencia71!) });
        if (eventoAg71(v) || v.agencia71!.grande?.pronto) expect(esperas58(v).some(e => e.id.startsWith('agencia71'))).toBe(true);
        responde(); { const g = v.agencia71!.grande; diario.push([n, Math.round(v.detetive70!.rep), g?.cap, g?.pts, v.agencia71!.eq.length, v.agencia71!.grandes.length]); } v.agencia71!.caixa = Math.max(v.agencia71!.caixa, 300000); v = ano(v); if (v.agencia71) expect(Number.isFinite(v.agencia71.caixa)).toBe(true);
      }
    }
    expect(grandes, JSON.stringify(diario)).toBeGreaterThan(0); expect(decisoes).toBeGreaterThan(8);
  });
  it('sem jogar, o ano se resolve, e três anos no vermelho desmontam a equipe sem tirar o emprego', () => {
    let v = abre(VIDAS.so()); for (const c of candidatos71(v)) v = agir(v, { acao: 'contratar', id: c.id }); v.agencia71!.caixa = -400000;
    for (let k = 0; k < 3; k++) { v = ano(v); if (v.agencia71!.ev?.id === 'caixa') v.agencia71!.caixa = -400000; }
    expect(v.agencia71!.eq).toHaveLength(0); expect(v.agencia71!.caixa).toBe(0); expect(v.trabalho.atual!.ocupacaoId).toBe('detetive_agencia'); expect(v.agencia71!.ult.join()).toMatch(/vermelho/);
  });
});

describe('os casos grandes', () => {
  it('cada um tem quatro capítulos, saída com e sem prova forte, e texto sem marca sobrando', () => {
    const v = abre(VIDAS.soComAmigo()); v.t += 12;
    for (const d of GRANDES71) {
      v.agencia71!.grandes = GRANDES71.filter(g => g.id !== d.id).map(g => ({ id: g.id, t: v.t - 24, bom: 1, texto: '' })); v.agencia71!.grande = undefined;
      const w = agir(v, { acao: 'grande' }), g = w.agencia71!.grande!; expect(g.id).toBe(d.id); expect(d.caps).toHaveLength(4); expect(d.fim).toHaveLength(3);
      for (const c of d.caps.slice(0, 3)) { expect(c.ops.filter(o => o.prova).length).toBe(1); expect(c.ops.length).toBeGreaterThan(1); }
      for (const t of [d.abre, ...d.abertura.flat(), ...d.caps.flatMap(c => [c.s, c.fecha, ...c.ops.flatMap(o => [o.r, o.t, o.c[0], o.c[1]])]), ...d.fim.flatMap(f => [f.r, f.diz, f.dizMau ?? '', f.bom[0], f.mau?.[0] ?? ''])]) if (t) expect(textoGrande71(w, g, t), d.id).not.toMatch(/[{}—]|undefined/);
      g.cap = 3; g.pronto = true; g.provas = 3; const forte = finais71(w).map(f => f.ef).join(); g.provas = 0; expect(finais71(w).map(f => f.ef).join()).not.toBe(forte);
      const x = agir(w, { acao: 'cap', op: 0 }); expect(x.agencia71!.grande).toBeUndefined(); expect(x.agencia71!.grandes.slice(-1)[0].bom).toBe(1);
    }
  });
  it('o prazo avisa antes de vencer, na conta certa, e vence no ano que disse', () => {
    let v = abre(VIDAS.soComAmigo()); v.t += 12; v = agir(v, { acao: 'grande' }); const t0 = v.t, g = () => v.agencia71!.grande;
    const aviso = () => esperas58(v).find(e => e.id.startsWith('agencia71:prazo')); const limpa = () => { v.agencia71!.ev = undefined; };
    limpa(); expect(prazoGrande71(v)).toMatchObject({ rodadas: 8, faltam: 4, folga: 4, aperta: false }); expect(aviso()).toBeUndefined(); const fim = prazoGrande71(v)!.fim, vistos: string[] = [];
    // Ninguém vai ao caso grande: o ano roda só com os casos pequenos.
    for (let n = 0; n < 12 && g(); n++) {
      limpa(); const p = prazoGrande71(v)!; expect(p.fim).toBe(fim); expect(p.rodadas).toBe(8 - n); expect(p.aperta).toBe(p.folga <= 1);
      const e = aviso(); if (e) { vistos.push(e.id); expect(e.titulo).toMatch(new RegExp(String(fim))); expect(e.titulo).not.toMatch(/undefined|—/); }
      v = agir(v, { acao: 'rodar', onde: { eu: 'c0' } }); limpa(); expect(aviso()).toBeUndefined(); expect(prazoGrande71(v)!.rodadas).toBe(7 - n); v.agencia71!.caixa = 300000; v = ano(v);
    }
    expect((v.t - t0) / 12).toBe(8); expect(anoDe(v.t) - 1).toBe(fim); expect(vistos).toHaveLength(2); expect(new Set(vistos).size).toBe(2); expect(v.agencia71!.grandes).toHaveLength(1);
    // Com o último capítulo pela frente, o último ano tem o seu aviso, e quem fecha a tempo decide o final.
    let w = abre(VIDAS.soComAmigo()); w.t += 12; w = agir(w, { acao: 'grande' }); w.agencia71!.ev = undefined; w.agencia71!.grande!.cap = 3; w.agencia71!.grande!.t = w.t - 84;
    expect(prazoGrande71(w)).toMatchObject({ rodadas: 1, faltam: 1, folga: 0, aperta: true, fim: anoDe(w.t) }); expect(esperas58(w).find(e => e.id.endsWith(':fim'))?.titulo).toMatch(/último ano/);
    w.agencia71!.grande!.pronto = true; expect(prazoGrande71(w)!.aperta).toBe(false); expect(esperas58(w).find(e => e.id.includes(':cap:'))).toBeTruthy();
  });
  it('há casos bastantes para quem nunca mora com ninguém', () => expect(CASOS_DO_ANO71.filter(c => !c.quem && !c.quando).length).toBeGreaterThanOrEqual(33));
});

describe('o que muda em volta', () => {
  it('sair da profissão fecha a agência e devolve o caixa; a morte passa o caixa; quem se muda sai da equipe', () => {
    let v = abre(VIDAS.soComAmigo()); const m = candidatos71(v).find(c => c.p)!; v = agir(v, { acao: 'contratar', id: m.id }); const h = VIDAS.so(), c0 = h.financas.conta; passarA71(h, v, 'x', 'Fulana', v.t); expect(h.agencia71).toBeUndefined(); expect(h.financas.conta).toBe(c0 + v.agencia71!.caixa);
    const w = structuredClone(v); w.pessoas[m.p!].vivo = false; w.pessoas[m.p!].tMorte = w.t; const y = ano(w); expect(y.agencia71!.eq.some(e => e.p === m.p)).toBe(false);
    v.agencia71!.caixa = 50000; encerrarEmprego(v, 'pediu' as never); v.trabalho.atual = null as never; v = ano(v); expect(v.agencia71).toBeUndefined(); expect(v.biografia.some(b => /agência de detetives fechou/.test(b.texto))).toBe(true);
  });
});
