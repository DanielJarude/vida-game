/** VIDA 71 · o jogador automático das Vidas Desafio: joga a frente de verdade e acerta com a chance `mao` (o resto é acaso). */
import type { Vida } from '../tipos';
import { executar, disponibilidade, type Acao } from '../acoes';
import { avancarAno } from '../ano';
import { idade } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { criarRng, type Rng } from '../rng';

const embaralhar = <T,>(r: Rng, l: readonly T[]): T[] => l.map(x => [r.next(), x] as const).sort((a, b) => a[0] - b[0]).map(x => x[1]);
import { conferirDesafio70 } from '../sistemas/desafio70';
import { vagasDisponiveis } from '../sistemas/trabalho';
import { ofertasDeImoveis } from '../sistemas/mercado';
import { disponivel } from '../sistemas/dinheiro';
import { passoDoDesafio71 } from '../v71/desafios71';
import { cenaAgora71, livres71 } from '../v71/intercambio71';
import { ajudantes71, escondido71, idas71, meio71, obra71, partesDe71 } from '../v71/restauro71';
import { casosChef71, chefDe71, notaPrato71, sabe71, turno71, type Quem71 } from '../v71/chef71';
import { cozinha71 } from '../v71/dados/cozinhas71';
import { abertas71, pecas71, provas71 } from '../v71/inventor71';
import { INVENTOS_71 } from '../v71/dados/inventos71';
import { casaVista71, destinos71, escolhas71, faltaPartir71, ofertasArq71, terminado71 } from '../v71/arqueologia71';
import { sitio71 } from '../v71/dados/sitios71';
import { leitura71, situacao71 } from '../v71/parque71';
import { caixaDoParque71, PECAS_PARQUE71, u71 } from '../sistemas/parqueConta71';

/** A melhor resposta de cada conversa, para quem presta atenção. */
const BOAS: Record<string, string> = { aniversario: 'juntar', nota: 'grupo', leticia: 'pedir', carta: 'cofre', aula: 'curso', festa: 'ir', aoife: 'ir', aluguel: 'servico', paralama: 'onibus', chamas: 'chamas', volta: 'oficina', oito: 'cinco', esquina: 'folga', casas: 'segunda', cunhada: 'cozinha', buscar: 'buscar', terreno: 'mutirao', carne: 'quitar', laje: 'pagar', choveu: 'sair', fogo: 'sucata', patrao: 'busca', natal: 'linha', vaga: 'ir', cara: 'cafe', convite: 'dividir', corte: 'escola', eixo: 'trocar', fa: 'banda', rede: 'nao' };
const op = (o: object) => ({ tipo: 'personalizar', op: o } as unknown as Acao);

export class Jogador71 {
  v: Vida; r: Rng; mao: number; dito: string[] = [];
  constructor(v: Vida, mao: number, semente: number) { this.v = structuredClone(v); this.v.id += `j${semente}`; this.mao = mao; this.r = criarRng(9000 + semente * 13); }
  pode(o: object) { return podeTentar(disponibilidade(this.v, op(o))); }
  faz(o: object) { if (!this.pode(o)) return false; this.v = conferirDesafio70(executar(this.v, op(o)).vida); return true; }
  bem() { return this.r.next() < this.mao; }
  resolver() { for (let k = 0; k < 14 && this.v.momento && !this.v.morte; k++) { const l = this.v.momento.opcoes.filter(o => !o.bloqueio); this.v = conferirDesafio70(executar(this.v, { tipo: 'decidir', opcaoId: (l.length ? this.r.pick(l) : this.v.momento.opcoes[0]).id }).vida); } }
  get fim() { return !!this.v.morte || !!this.v.desafio70?.cumprido || !!this.v.desafio70?.perdido; }
  passos() {
    for (let k = 0; k < 4; k++) {
      const p = passoDoDesafio71(this.v); if (!p) return;
      const chave = BOAS[p.id.split(':')[0]]; if (p.ops.find(o => o.id === chave)?.nao && this.bem()) return; // espera ter o dinheiro
      const livres = p.ops.filter(o => !o.nao), b = livres.find(o => o.id === BOAS[p.id.split(':')[0]]), o = b && this.bem() ? b : this.r.pick(livres);
      if (!o) return; this.dito.push(`${idade(this.v)} ${p.id}=${o.id}`);
      if (!this.faz({ o: 'desafio71', acao: 'responder', passo: p.id, op: o.id })) return;
    }
  }
  intercambio() {
    for (let k = 0; k < 40 && this.v.intercambio71?.atual && !this.v.intercambio71.atual.pronto; k++) {
      const c = cenaAgora71(this.v), O = 'intercambio71';
      if (c && !c.feita) { if (!c.bem && this.bem()) this.faz({ o: O, acao: 'repetir' }); this.faz({ o: O, acao: 'cena', op: this.r.pick(c.ops).id }); if (this.v.intercambio71!.atual?.pronto) break; }
      const l = livres71(this.v); if (!l.length) break;
      this.faz({ o: O, acao: 'livre', oque: (this.bem() ? [...l].sort((a, b) => (b.ef.l ?? 0) - (a.ef.l ?? 0))[0] : this.r.pick(l)).id });
    }
  }
  restauro() {
    const O = 'restauro71';
    for (let n = 0; n < 90; n++) {
      const x = obra71(this.v); if (!x || x.fase === 'premio') return;
      const m = meio71(this.v); if (m) { const l = m.ops.filter(y => this.pode({ o: O, acao: 'meio', op: y.id })); if (!l.length) return; this.faz({ o: O, acao: 'meio', op: this.r.pick(l).id }); continue; }
      const partes = partesDe71(!x.partes.interior);
      if (x.fase === 'desmonte') { const e = escondido71(this.v); if (e?.ops.length && !e.feito) { this.faz({ o: O, acao: 'achado', op: this.r.pick(e.ops).id }); if (escondido71(this.v)?.ops.length) return; continue; } if (!this.faz({ o: O, acao: 'contas' })) return; continue; }
      if (x.fase === 'partida') { if (!x.ligou) { if (!this.faz(x.bat > 0 ? { o: O, acao: 'chave', pis: this.r.int(1, 4), afog: this.r.pick(['puxado', 'meio', 'solto']) } : { o: O, acao: 'empurrar' })) return; } else this.faz({ o: O, acao: 'encontro_ir' }); continue; }
      if (x.fase === 'encontro') { const i = idas71(this.v); if (!this.faz({ o: O, acao: 'encontro', cat: this.bem() ? (Object.values(x.partes).every(p => p!.peca === 'orig') && x.cor === x.orig ? 'orig' : 'jeito') : this.r.pick(['orig', 'jeito']), ida: this.r.pick(i).id })) return; continue; }
      if (x.m >= x.limite) return;
      this.passos();
      if (x.fase === 'pintura') { if (!this.faz({ o: O, acao: 'pintar', cor: this.bem() ? x.orig : this.r.int(0, 9), dois: this.r.chance(0.3), onde: this.bem() && this.pode({ o: O, acao: 'pintar', cor: x.orig, dois: false, onde: 'cabine' }) ? 'cabine' : 'casa' })) return; continue; }
      const k = partes.find(y => x.partes[y]!.q === undefined)!;
      if (!x.partes[k]!.peca) { if (!this.faz({ o: O, acao: 'peca', parte: k, tipo: this.bem() ? 'orig' : 'adapt' }) && !this.faz({ o: O, acao: 'peca', parte: k, tipo: 'adapt' })) return; continue; }
      const a = ajudantes71(this.v, k).filter(y => this.pode({ o: O, acao: 'fazer', parte: k, quem: y.id })); if (!a.length) return;
      this.faz({ o: O, acao: 'fazer', parte: k, quem: (this.bem() ? [...a].sort((p, q) => q.nota - p.nota)[0] : this.r.pick(a)).id });
    }
  }
  chef() {
    const O = 'chef71'; if (!chefDe71(this.v)) { this.faz({ o: O, acao: 'comecar' }); if (!chefDe71(this.v)) return; }
    const z = cozinha71(this.v.chef71!.coz);
    if (!this.v.chef71!.noites.length) for (const i of [0, 1, 2]) { const p0 = this.v.chef71!.pratos[i], l = z.juntos.flatMap((_, j) => z.toques.map((__, t) => ({ b: p0.b, j, t, preco: p0.preco }))); this.faz({ o: O, acao: 'prato', i, ...(this.bem() ? l.sort((a, b) => notaPrato71(z, b) - notaPrato71(z, a))[0] : this.r.pick(l)) }); }
    for (const c of casosChef71(this.v)) if (!c.feito) this.faz({ o: O, acao: 'caso', id: c.id, op: this.r.int(0, c.ops.length - 1) });
    for (const d of [0, 1]) {
      if (!this.faz({ o: O, acao: 'abrir', d })) continue;
      for (let k = 0; this.v.chef71?.noite && k < 70; k++) {
        const h = this.v.chef71, n = h.noite!; if (n.ev) { if (!this.faz({ o: O, acao: 'evento', op: this.r.int(0, 1) })) this.faz({ o: O, acao: 'evento', op: 0 }); continue; }
        const faz: Partial<Record<Quem71, number>> = {}, esp = n.mesas.filter(m => !m.come && z.bases[h.pratos[m.p].b].posto !== n.para).sort((a, b) => a.pac - (a.esp ? 1.5 : 0) - b.pac + (b.esp ? 1.5 : 0));
        if (this.bem()) { const livres = new Set(turno71(n)); for (const m of esp) { const posto = z.bases[h.pratos[m.p].b].posto, q = [...livres].filter(x => sabe71(this.v, h, x).includes(posto) && (n.e[x] >= 42 || m.pac === 1)).sort((a, b) => sabe71(this.v, h, a).length - sabe71(this.v, h, b).length || n.e[b] - n.e[a])[0]; if (q) { faz[q] = m.m; livres.delete(q); } } }
        else { const ms = embaralhar(this.r, esp.map(m => m.m)); for (const q of turno71(n)) if (this.r.chance(0.75) && ms.length) faz[q] = ms.pop()!; }
        if (!this.faz({ o: O, acao: 'mandar', faz })) this.faz({ o: O, acao: 'mandar', faz: {} });
      }
    }
  }
  invento() {
    const O = 'inventor71';
    for (let k = 0; k < 40; k++) {
      const x = this.v.inventor71?.proj; if (!x) return;
      if (x.et === 1) {
        if (!x.montado) { if (!this.faz({ o: O, acao: 'montar' })) return; continue; }
        const i = INVENTOS_71.find(y => y.id === x.id)!, ids = pecas71(x.id, x.pec).map(p => p.id), ruim = abertas71(x).find(p => x.vistos.includes(p.id));
        if (ruim && this.r.chance(0.85) && this.faz({ o: O, acao: 'consertar', id: ruim.id })) continue;
        if (ids.includes(i.briga[0]) && ids.includes(i.briga[1]) && this.bem()) { const vaga = i.vagas.findIndex(([, l]) => l.some(p => p.id === i.briga[1])); if ([0, 1, 2].some(j => i.vagas[vaga][1][j]?.id !== i.briga[1] && this.faz({ o: O, acao: 'peca', vaga, k: j }))) continue; }
        const p = provas71(this.v).filter(y => this.pode({ o: O, acao: 'testar', prova: y.id }));
        if (!x.ok && p.length && (x.testes < 2 || this.bem())) { this.faz({ o: O, acao: 'testar', prova: this.r.pick(p).id }); this.passos(); continue; }
        if (!x.ok && !p.length && this.bem()) return; // espera o ano que vem para testar mais
        if (!this.faz({ o: O, acao: 'papel' })) return; continue;
      }
      this.passos();
      if (x.et === 2) { if (!x.busca && this.bem()) this.faz({ o: O, acao: 'busca' }); if (!this.faz({ o: O, acao: 'direito', dir: this.bem() ? 'patente' : this.r.pick(['patente', 'modelo', 'segredo']) })) return; continue; }
      if (!this.faz({ o: O, acao: 'mercado', como: this.bem() ? this.r.pick(['licenca', 'fabrica']) : this.r.pick(['venda', 'licenca', 'fabrica']) })) return;
    }
  }
  escava() {
    const O = 'arqueologia71', X = () => this.v.arqueologia71?.exp;
    if (!X()) { const l = ofertasArq71(this.v); if (!l.length || !this.faz({ o: O, acao: 'aceitar', s: this.r.pick(l).id })) return; }
    this.passos();
    for (let n = 0; n < 140; n++) {
      const x = X(); if (!x) return; const S = sitio71(x.s)!;
      if (x.et === 0) {
        if (!x.verba) { const l = Object.keys(S.verbas).filter(k => this.pode({ o: O, acao: 'verba', k })); if (!l.length) return; this.faz({ o: O, acao: 'verba', k: this.r.pick(l) }); continue; }
        if (x.lic === undefined) { this.faz({ o: O, acao: 'licenca', op: this.bem() ? 0 : 1 }); continue; }
        const c = x.casa?.op === undefined ? casaVista71(this.v, 'casa') : undefined; if (c) { const l = c.ops.filter(o => this.pode({ o: O, acao: 'casa', op: o.i })); if (!l.length) return; this.faz({ o: O, acao: 'casa', op: this.r.pick(l).i }); continue; }
        if (x.eq.length < 2) { const k = this.r.pick(['chao', 'des', 'aj'].filter(y => !x.eq.includes(y as never))); this.faz({ o: O, acao: 'equipe', k }); continue; }
        if (faltaPartir71(this.v).length || !this.faz({ o: O, acao: 'partir' })) return; continue;
      }
      if (x.et === 1) {
        if (x.ev) { const l = (x.ev === 'liga' ? casaVista71(this.v, 'liga')!.ops.map(o => o.i) : escolhas71(this.v).map((_, k) => k)).filter(i => this.pode({ o: O, acao: 'evento', op: i })); if (!l.length) return; this.faz({ o: O, acao: 'evento', op: this.r.pick(l) }); continue; }
        const q = Array.from({ length: 12 }, (_, k) => k).filter(k => !terminado71(x, k)); if (x.dias <= 0 || !q.length) { if (!this.faz({ o: O, acao: 'fechar' })) return; continue; }
        const em = (k: number) => Object.entries(S.ACH).find(([, a]) => a.q === k && a.c === x.fundo[k])?.[1], alvo = this.bem() ? q.find(k => em(k)) ?? this.r.pick(q) : this.r.pick(q), a = em(alvo);
        if (!this.faz({ o: O, acao: 'cavar', q: alvo, f: Math.min(x.dias, a && this.bem() ? a.dur : this.r.int(1, 3)) })) this.faz({ o: O, acao: 'cavar', q: alvo, f: 1 }); continue;
      }
      if (x.et === 2) {
        const p = S.PERG.find(y => !x.escrito[y.id]);
        if (p) { const h = this.bem() ? p.certa : this.r.pick(p.ops)[0]; const pr = (this.bem() ? p.vale : Object.keys(x.tem)).filter(k => x.tem[k]).slice(0, 3); if (!this.faz({ o: O, acao: 'escrever', p: p.id, h, pr }) && !this.faz({ o: O, acao: 'escrever', p: p.id, h: 'nao', pr: [] })) return; continue; }
        if (!this.faz({ o: O, acao: 'fechar' })) return; continue;
      }
      if (!x.dest) { for (const k of embaralhar(this.r, Object.keys(S.gente)).slice(0, 2)) if (this.bem()) this.faz({ o: O, acao: 'visitar', k }); const d = destinos71(this.v).filter(y => !y.nao && (y.k !== 'rico' || !this.bem())); if (d.length) { this.faz({ o: O, acao: 'destino', k: this.r.pick(d).k }); continue; } }
      if (this.pode({ o: O, acao: 'par', op: 0 })) { this.faz({ o: O, acao: 'par', op: 0 }); continue; }
      const tem = Object.keys(x.tem), boa = S.PERG.map(p => p.vale.find(k => x.tem[k])).filter((k, i, l): k is string => !!k && l.indexOf(k) === i);
      if (!this.faz({ o: O, acao: 'abrir', sala: (this.bem() ? boa : tem).slice(0, 3) })) this.faz({ o: O, acao: 'abrir', sala: tem.slice(0, 1) });
      if (X()) { this.faz({ o: O, acao: 'abrir', sala: [] }); }
      return;
    }
  }
  parque() {
    const m = () => this.v.financas.empresas?.find(e => e.id === this.v.desafio70?.alvo), P = () => m()!.setor!.parque71!;
    if (!m() || m()!.estado !== 'operando') return; const f = (o: object) => this.faz({ o: 'parque71', em: m()!.id, ...o });
    if (!f({ acao: 'semanas' })) return;
    for (let k = 0; k < 5; k++) {
      for (const i of [...P().itens].filter(y => PECAS_PARQUE71[y.t].atrai)) if (i.lacrado ? caixaDoParque71(this.v, m()!) > 55000 * u71(this.v, m()!) && this.bem() : i.d >= 58 && this.bem()) f({ acao: 'revisar', i: i.id, tudo: true });
      for (let n = 0; n < 30; n++) { const l = leitura71(this.v, m()!), p = P(); if (p.equipe < l.precisa ? !f({ acao: 'equipe', d: 1 }) : p.equipe > l.precisa ? !f({ acao: 'equipe', d: -1 }) : p.preco < l.justo ? !f({ acao: 'preco', d: 5 }) : p.preco > l.justo + 5 ? !f({ acao: 'preco', d: -5 }) : true) break; }
      if (!f({ acao: 'abrir' })) return;
      const s = situacao71(this.v, m()!); if (s) f({ acao: 'responder', op: this.r.pick(s.ops.filter(x => !x.nao)).id });
      f({ acao: 'seguir' });
    }
  }
  /** Ganhar a vida: o emprego que der, e a casa quando a entrada couber. */
  casa() { this.emprego(); this.comprar(); }
  emprego() {
    if (!this.v.trabalho.atual) for (const x of vagasDisponiveis(this.v).filter(y => podeTentar(y.veredito)).sort((a, b) => b.oc.salario - a.oc.salario).slice(0, 5)) { const a = { tipo: 'candidatar', ocupacaoId: x.oc.id } as Acao; if (podeTentar(disponibilidade(this.v, a))) { this.v = executar(this.v, a).vida; this.resolver(); } if (this.v.trabalho.atual) break; }
  }
  comprar() {
    if (this.v.moradia.tipo !== 'propria') {
      const o = ofertasDeImoveis(this.v, 'venda').sort((a, b) => a.preco - b.preco)[0], tem = disponivel(this.v); if (!o) return;
      // À vista; ou com metade na mão e o resto do banco, para pagar antes do prazo.
      for (const a of [{ financiar: false }, ...(tem > o.preco * 0.5 ? [{ financiar: true, entrada: Math.round(tem - o.preco * 0.06) }] : [])]) { const x = { tipo: 'comprar_imovel', ofertaId: o.id, morar: true, ...a } as Acao; if (podeTentar(disponibilidade(this.v, x))) { this.v = conferirDesafio70(executar(this.v, x).vida); this.dito.push(`${idade(this.v)} comprou`); break; } }
    }
    const d = this.v.financas.dividas.find(y => y.bemId && y.bemId === this.v.moradia.imovelId && y.saldo > 0);
    if (d) { const x = { tipo: 'amortizar', dividaId: d.id, valor: Math.min(d.saldo, Math.max(0, Math.floor(disponivel(this.v) - 1500))) } as Acao; if (podeTentar(disponibilidade(this.v, x))) this.v = conferirDesafio70(executar(this.v, x).vida); }
  }
  ano() {
    const d = this.v.desafio70!.id;
    this.passos();
    if (d === 'junho') { if (this.v.intercambio71?.atual) this.intercambio(); else if (idade(this.v) >= 18) this.emprego(); }
    if (d === 'galpao') this.restauro();
    if (d === 'estrela') this.chef();
    if (d === 'agua') { if (!this.v.desafio70!.obra) this.casa(); else this.emprego(); }
    if (d === 'patente') this.invento();
    if (d === 'verba') this.escava();
    if (d === 'parque') this.parque();
    this.passos();
    if (this.fim) return;
    const t = this.v.t; for (let k = 0; k < 6 && this.v.t === t; k++) { this.v = conferirDesafio70(avancarAno(this.v).vida); this.resolver(); }
  }
  ateOFim(max = 12) { for (let k = 0; k < max && !this.fim; k++) this.ano(); return this; }
}
