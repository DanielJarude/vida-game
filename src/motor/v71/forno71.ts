/**
 * VIDA 71 · QUEM VIVE DO FOGÃO E DO FORNO, na casa dos outros ou por conta: o cozinheiro, o padeiro e o confeiteiro.
 *
 *   a gente       dois pedidos por vez, com nome (`fio71`); no confeiteiro, uma família volta por vinte anos
 *   o jogo do ano  cozinheiro: o caderno (três provas por ano; o prato mostrado à chefia pode entrar no cardápio da casa) ·
 *                 padeiro: a fornada (dois pães, cinco horas e três pessoas esperando) · confeiteiro: o sábado mais cheio
 *   o rumo        muda quem procura
 *
 * O prato é o mesmo do chef (`cozinhas71`, `notaPrato71`): quem vira chef ou abre a casa leva o caderno (`chef71.comecar`).
 * O caderno e o fermento ficam guardados quando a pessoa muda de trabalho.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { paisDaVida } from '../mundo/vida';
import { habilidade } from '../sistemas/frentes';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ofForno71, type OfForno71 } from '../sistemas/portas71';
import { gente70, type Gente70 } from '../v70/dados/molde70';
import { sortear71 } from './retrato71';
import { aberto71, anoDosFios71, aplicaEf71, ctxFio71, despede71, dizFio71, encheFios71, escolheRumo71, novaLida71, pendentes71, podeRumo71, responde71, valor71, type Cfg71, type Lida71 } from './fio71';
import { nomePrato71, notaPrato71, provou71 } from './chef71';
import { cozinha71, cozinhaDoPais71 } from './dados/cozinhas71';
import { FIOS_FOGAO, RUMOS_FOGAO } from './dados/fogao71';
import { FIOS_PAO, FREGUESES71, GOSTO71, HORAS_MADRUGADA71, PAES71, RUMOS_PAO, VAGAS_FORNO71, type GostoPao71, type Pao71 } from './dados/pao71';
import { ENCOMENDAS71, FIOS_BOLO, HORAS_NOITE71, HORAS_SABADO71, RUMOS_BOLO, type Encomenda71 } from './dados/bolo71';

/** Um prato do caderno; `casa`: o ano em que entrou no cardápio. */
export interface Receita71 { b: number; j: number; t: number; casa?: number }
export interface Pedido71f { id: string; g: Gente70; /** O gosto de agora, quando a pessoa volta. */ q?: GostoPao71; bem?: boolean }
export interface Regular71 { id: string; g: Gente70; t: number; n: number }
export interface Forno71 extends Lida71 {
  of: OfForno71; dorme?: true;
  coz: string; caderno: Receita71[]; provas: number; ultima?: Receita71; mostrou?: string;
  fermento?: number; casa: Regular71[]; pedidos: Pedido71f[];
  feito?: { quais: string[]; linhas: string[]; bem: number };
  feitos: { ano: number; t: string; n: number }[];
}
export type OpForno71 =
  | { o: 'forno71'; acao: 'comecar' | 'guardar' | 'fermento' }
  | { o: 'forno71'; acao: 'aluno'; i: number; op: number }
  | { o: 'forno71'; acao: 'rumo'; id: string }
  | { o: 'forno71'; acao: 'provar'; b: number; j: number; t: number }
  | { o: 'forno71'; acao: 'mostrar' | 'riscar'; k: number }
  | { o: 'forno71'; acao: 'fornada'; quais: string[] }
  | { o: 'forno71'; acao: 'sabado'; quais: string[]; noite: boolean; capricho?: string };

export const PROVAS71 = 3, CADERNO71 = 6;
const comum = { lugares: 2, base: () => ({ p: 3, q: 0 }), hab: (v: Vida) => habilidade(v, 'cozinha') };
export const CFG_FORNO71: Record<OfForno71, Cfg71> = {
  fogao: { ...comum, id: 'fogao', meta: 'a receita', vontade: 'a paciência', fios: FIOS_FOGAO, rumos: RUMOS_FOGAO, pagamento: 'Cozinha à parte' },
  pao: { ...comum, id: 'pao', meta: 'o pão', vontade: 'a confiança', fios: FIOS_PAO, rumos: RUMOS_PAO, pagamento: 'Encomendas de pão' },
  bolo: { ...comum, id: 'bolo', meta: 'o bolo', vontade: 'a confiança', fios: FIOS_BOLO, rumos: RUMOS_BOLO, pagamento: 'Encomendas de festa' }
};
export const fornoDe71 = (v: Vida): Forno71 | undefined => (v.forno71 && !v.forno71.dorme && v.forno71.of === ofForno71(v) ? v.forno71 : undefined);
export const cfgForno71 = (h: Forno71): Cfg71 => CFG_FORNO71[h.of];

/* ------------------------------------------------------------------ o caderno do cozinheiro */

const P = (x: Receita71) => ({ b: x.b, j: x.j, t: x.t, preco: 0 });
export const notaReceita71 = (h: Forno71, x: Receita71): number => notaPrato71(cozinha71(h.coz), P(x));
export const nomeReceita71 = (h: Forno71, x: Receita71): string => nomePrato71(cozinha71(h.coz), P(x));
export const provouReceita71 = (h: Forno71, x: Receita71): string => provou71(cozinha71(h.coz), P(x));
export const chanceMostrar71 = (v: Vida, h: Forno71, x: Receita71): number => clamp((notaReceita71(h, x) - 48) / 46 + ((v.trabalho.atual?.desempenho ?? 60) - 60) / 250 - h.caderno.filter(y => y.casa).length * 0.05, 0.05, 0.93);
const ENTROU71 = ['{p}: está no quadro, com giz novo. Na primeira noite, saíram onze.', 'A chefia comeu em pé, pediu outro garfo e mandou escrever no quadro: {p}.', '{p} entrou no cardápio. O garçom já inventou uma história para ele.', '{p} entrou no lugar de um prato que ninguém vai defender.', 'Uma mesa pediu {p} duas vezes na mesma noite. A chefia fingiu que esperava por isso.', '{p}: no cardápio, embaixo dos clássicos. Alguém copiou na casa da frente em três semanas.'];
const AINDA71 = ['A chefia provou {p}, limpou a boca e disse "ainda não".', '{p} foi para o jantar da equipe. A equipe gostou. A chefia disse que a equipe tem fome.', 'A chefia mastigou {p} por muito tempo e perguntou quanto custava.', '"Bonito", disse a chefia de {p}. Era o começo da frase. O fim não veio.', '{p} ficou no quadro por um dia, em letra pequena, e alguém apagou com o cotovelo.', 'A chefia comeu {p} até o fim e disse que faltava uma coisa. Não disse qual.', '{p}: "no inverno, quem sabe". Era inverno.', 'A chefia dividiu {p} com a pessoa do caixa. A do caixa votou a favor, e o voto não contou.', '{p} perdeu para o prato de sempre, por um garfo.'];

/* ------------------------------------------------------------------ a fornada do padeiro */

const MENOS71: Readonly<Record<string, string>> = { bairro: 'frances', lento: 'rustico', doce: 'rosca' };
/** O rumo poupa uma hora no seu pão; o fermento de cinco anos, uma no pão que demora. */
export const horasDoPao71 = (v: Vida, h: Forno71, p: Pao71): number => p.h - (h.rumo && MENOS71[h.rumo] === p.id ? 1 : 0) - (p.lento && h.fermento !== undefined && v.t - h.fermento >= 60 ? 1 : 0);
/** Por que alguém que já vinha quer outra coisa agora. */
const VOLTA71: Readonly<Record<GostoPao71, [string, string, string]>> = {
  macio: ['{a} arrancou um dente ontem.', '{a} comeu do lado bom, sem um ai.', '{a} chupou a casca por uma hora.'],
  cedo: ['{a} trocou de turno e agora entra às seis.', '{a} passou às cinco e quarenta e saiu soprando os dedos.', '{a} passou às cinco e quarenta e viu o forno ainda cheio.'],
  doce: ['{a} vai receber visita e quer fazer bonito.', 'A visita de {a} pediu o endereço da padaria.', 'A visita de {a} trouxe a própria sobremesa.'],
  dura: ['{a} vai viajar por seis dias de ônibus.', '{a} mandou um cartão do quinto dia: "ainda bom".', '{a} jogou o pão fora na segunda parada.'],
  barato: ['{a} ficou sem trabalho neste mês.', '{a} levou o de sempre e pagou sem baixar os olhos.', '{a} disse que tinha pão em casa. Não tinha.'],
  escuro: ['{a} prometeu mudar de vida depois de um exame.', '{a} trouxe o exame novo para você ver.', '{a} mudou de vida por um dia e meio.'],
  casca: ['{a} passou um mês no hospital, comendo papinha, e saiu hoje.', '{a} mordeu a casca na porta, e a rua ouviu.', '{a} mordeu, e não estalou nada.']
};
export function telaPedido71(v: Vida, x: Pedido71f): { nome: string; texto: string; quer: string } {
  const f = FREGUESES71.find(y => y.id === x.id)!, q = x.q ?? f.q;
  return { nome: x.g.nome, texto: dizFio71(v, x, x.q ? VOLTA71[x.q][0] : f.x), quer: GOSTO71[q] };
}
const gostoDe = (x: Pedido71f): GostoPao71 => x.q ?? FREGUESES71.find(y => y.id === x.id)!.q;
export const servePao71 = (quais: readonly string[], x: Pedido71f): boolean => quais.some(id => PAES71.find(p => p.id === id)?.g.includes(gostoDe(x)));

/* ------------------------------------------------------------------ o sábado do confeiteiro */

export const encomenda71 = (id: string): Encomenda71 => ENCOMENDAS71.find(x => x.id === id)!;
export const horasDoSabado71 = (quais: readonly string[], capricho?: string): number => quais.reduce((s, id) => s + encomenda71(id).h, 0) + (capricho && quais.includes(capricho) ? 1 : 0);
export const chanceSabado71 = (v: Vida, horas: number, noite: boolean): number => clamp(0.95 - Math.max(0, horas - 7) * 0.05 - (noite ? 0.08 : 0) + (habilidade(v, 'cozinha') - 60) / 400, 0.3, 0.96);

/* ------------------------------------------------------------------ o ano */

function abreAno(v: Vida, h: Forno71): void {
  const cfg = cfgForno71(h);
  encheFios71(v, h, cfg);
  const c = ctxFio71(v, h, cfg), r = rngDe(v.id, 'anoforno71', h.of, v.t), us = new Set([v.eu.nome, ...h.fios.map(x => x.g.nome), ...h.casa.map(x => x.g.nome)]);
  h.provas = PROVAS71; h.ultima = undefined; h.mostrou = undefined; h.feito = undefined; h.pedidos = [];
  if (h.of === 'pao') {
    // Um dos três é gente que já vinha, com outra vida e outro gosto.
    const velho = h.casa.filter(x => v.t - x.t >= 18).sort((a, b) => a.t - b.t)[0];
    if (velho) { const f = FREGUESES71.find(x => x.id === velho.id)!, gs = (Object.keys(GOSTO71) as GostoPao71[]).filter(g => g !== f.q); h.pedidos.push({ id: velho.id, g: velho.g, q: gs[r.int(0, gs.length - 1)] }); }
    while (h.pedidos.length < 3) {
      const x = sortear71(v, 'fregues', FREGUESES71.filter(f => !h.pedidos.some(p => p.id === f.id) && !h.casa.some(p => p.id === f.id)).map(f => ({ id: f.id, f, quando: f.quando, regra: { espera: 6 } })), c, r);
      if (!x) break;
      h.pedidos.push({ id: x.id, g: gente70(r, c.pais, c.ano, r.int(x.f.i[0], x.f.i[1]), us, x.f.i[2] === 'f' ? 'feminino' : x.f.i[2] === 'm' ? 'masculino' : undefined) });
    }
  }
  if (h.of === 'bolo') while (h.pedidos.length < 3) {
    const x = sortear71(v, 'encomenda', ENCOMENDAS71.filter(e => !h.pedidos.some(p => p.id === e.id) && (!e.rumo || e.rumo === h.rumo)).map(e => ({ id: e.id, e, quando: e.quando, peso: e.rumo ? 2.5 : 1, regra: { espera: 11 } })), c, r);
    const e = x?.e ?? ENCOMENDAS71.find(y => !y.rumo && !h.pedidos.some(p => p.id === y.id))!;
    h.pedidos.push({ id: e.id, g: gente70(r, c.pais, c.ano, r.int(e.i[0], e.i[1]), us, e.i[2] === 'f' ? 'feminino' : e.i[2] === 'm' ? 'masculino' : undefined) });
  }
}

export function dispForno71(v: Vida, op: OpForno71): Veredito {
  const of = ofForno71(v), h = fornoDe71(v);
  if (!of) return bloqueio('requisito', 'Só para quem vive da cozinha.');
  if (op.acao === 'comecar') return h ? bloqueio('incompativel', 'O avental já está posto.') : PERMITIDO;
  if (!h) return bloqueio('requisito', 'Primeiro, ponha o avental.');
  const cfg = cfgForno71(h), z = cozinha71(h.coz);
  switch (op.acao) {
    case 'aluno': { const x = h.fios[op.i], s = x && aberto71(v, cfg, x); return s?.ops[op.op] ? PERMITIDO : bloqueio('impossivel', 'Isso já passou.'); }
    case 'rumo': return !cfg.rumos.some(r => r.id === op.id) ? bloqueio('impossivel', 'Esse rumo não existe.') : h.rumo === op.id ? bloqueio('incompativel', 'É o seu rumo de agora.') : podeRumo71(v, h) ? PERMITIDO : bloqueio('requisito', `Você mudou há pouco. Dá para mudar de novo em ${anoDe(h.tRumo! + 36)}.`);
    case 'provar': return h.of !== 'fogao' || !z.bases[op.b] || !z.juntos[op.j] || !z.toques[op.t] ? bloqueio('impossivel', 'Esse prato não existe.') : h.provas < 1 ? bloqueio('requisito', 'As três provas do ano já foram.') : PERMITIDO;
    case 'guardar': return h.of !== 'fogao' || !h.ultima ? bloqueio('impossivel', 'Falta provar um prato.') : h.caderno.some(x => x.b === h.ultima!.b && x.j === h.ultima!.j && x.t === h.ultima!.t) ? bloqueio('incompativel', 'Esse já está no caderno.') : h.caderno.length >= CADERNO71 ? bloqueio('requisito', 'O caderno está cheio. Risque um prato antes.') : PERMITIDO;
    case 'riscar': return h.of !== 'fogao' || !h.caderno[op.k] ? bloqueio('impossivel', 'Esse prato não está no caderno.') : h.caderno[op.k].casa ? bloqueio('incompativel', 'Esse está no cardápio da casa.') : PERMITIDO;
    case 'mostrar': return h.of !== 'fogao' || !h.caderno[op.k] ? bloqueio('impossivel', 'Esse prato não está no caderno.') : h.caderno[op.k].casa ? bloqueio('incompativel', 'Esse já está no cardápio.') : h.mostrou ? bloqueio('requisito', 'A chefia já provou um neste ano.') : PERMITIDO;
    case 'fermento': return h.of !== 'pao' ? bloqueio('impossivel', 'Isso é com quem faz pão.') : h.fermento !== undefined ? bloqueio('incompativel', 'Você já tem um, e ele está com fome.') : PERMITIDO;
    case 'fornada': {
      const ps = op.quais.map(id => PAES71.find(p => p.id === id));
      if (h.of !== 'pao' || !ps.length || ps.length > VAGAS_FORNO71 || ps.some(p => !p) || new Set(op.quais).size !== ps.length) return bloqueio('impossivel', `Escolha até ${VAGAS_FORNO71} pães.`);
      if (h.feito) return bloqueio('requisito', 'A fornada deste ano já saiu.');
      if (h.fermento === undefined && ps.some(p => p!.lento)) return bloqueio('requisito', 'Esse pão pede um fermento seu.');
      return ps.reduce((s, p) => s + horasDoPao71(v, h, p!), 0) > HORAS_MADRUGADA71 ? bloqueio('requisito', `A madrugada tem ${HORAS_MADRUGADA71} horas.`) : PERMITIDO;
    }
    case 'sabado': return h.of !== 'bolo' || op.quais.some(id => !h.pedidos.some(p => p.id === id)) || new Set(op.quais).size !== op.quais.length || !op.quais.length ? bloqueio('impossivel', 'Aceite pelo menos uma encomenda.') : h.feito ? bloqueio('requisito', 'O sábado deste ano já foi.') : horasDoSabado71(op.quais, op.capricho) > HORAS_SABADO71 + (op.noite ? HORAS_NOITE71 : 0) ? bloqueio('requisito', op.noite ? 'Nem virando a noite cabe.' : 'Não cabe no sábado. Recuse uma ou vire a noite.') : PERMITIDO;
    default: return bloqueio('impossivel', 'Isso não existe.');
  }
}
const junta = (l: string[]) => l.join(' ');

export function fazerForno71(v: Vida, op: OpForno71): string {
  if (op.acao === 'comecar') {
    const e = v.trabalho.atual!, of = ofForno71(v)!, antes = v.forno71, coz = cozinhaDoPais71(paisDaVida(v));
    v.forno71 = { ...novaLida71(v, `${of}:${e.tInicio}`), of, coz, caderno: antes && antes.coz === coz ? antes.caderno : [], provas: PROVAS71, ...(antes?.fermento !== undefined ? { fermento: antes.fermento } : {}), casa: [], pedidos: [], feitos: [], anos: Math.min(12, Math.floor((v.t - e.tInicio) / 12)) };
    abreAno(v, v.forno71);
    return { fogao: 'Você pôs um caderno pequeno no bolso do avental. A primeira página ainda está limpa.', pao: 'Duas da manhã. A luz da padaria é a única acesa na rua.', bolo: 'Você abriu o livro de encomendas e escreveu a data.' }[of];
  }
  const h = fornoDe71(v)!, cfg = cfgForno71(h);
  switch (op.acao) {
    case 'aluno': return responde71(v, h, cfg, op.i, op.op);
    case 'rumo': return escolheRumo71(v, h, cfg, op.id);
    case 'provar': h.provas--; h.ultima = { b: op.b, j: op.j, t: op.t }; return `"${provouReceita71(h, h.ultima)}"`;
    case 'guardar': h.caderno.push(h.ultima!); return `${nomeReceita71(h, h.ultima!)}: no caderno, com a letra corrida e uma mancha de óleo.`;
    case 'riscar': { const [x] = h.caderno.splice(op.k, 1); return `Você riscou ${nomeReceita71(h, x).toLowerCase()}. Dá para ler por baixo do risco.`; }
    case 'mostrar': {
      const x = h.caderno[op.k], r = rngDe(v.id, 'mostrar71', v.t, x.b, x.j, x.t), bem = r.chance(chanceMostrar71(v, h, x)), l = bem ? ENTROU71 : AINDA71;
      h.mostrou = junta([l[(h.feitos.length + (bem ? 0 : h.anos)) % l.length].replace('{p}', nomeReceita71(h, x))]).replace(/^(.)/, y => y.toUpperCase());
      if (bem) {
        x.casa = anoDe(v.t); aplicaEf71(v, h, cfg, { rep: 5, f: 5, d: 0.25 }); h.feitos = [{ ano: x.casa, t: nomeReceita71(h, x), n: notaReceita71(h, x) }, ...h.feitos].slice(0, 12);
        escrever(v, { texto: `Um prato seu entrou no cardápio: ${nomeReceita71(h, x).toLowerCase()}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
      } else aplicaEf71(v, h, cfg, { f: -1 });
      return h.mostrou;
    }
    case 'fermento': h.fermento = v.t; return 'Farinha, água e um vidro com pano por cima. No quinto dia, uma bolha. É seu.';
    case 'fornada': {
      const linhas = h.pedidos.map(x => { const f = FREGUESES71.find(y => y.id === x.id)!, bem = servePao71(op.quais, x); x.bem = bem; return dizFio71(v, x, x.q ? VOLTA71[x.q][bem ? 1 : 2] : bem ? f.bom : f.mau); });
      const n = h.pedidos.filter(x => x.bem).length;
      for (const x of h.pedidos) {
        const y = h.casa.find(k => k.id === x.id);
        if (x.bem) { if (y) { y.n++; y.t = v.t; } else h.casa = [...h.casa, { id: x.id, g: x.g, t: v.t, n: 1 }].slice(-6); } else if (y) h.casa = h.casa.filter(k => k !== y);
      }
      aplicaEf71(v, h, cfg, { rep: [-1, 1, 3, 5][n], f: [-2, 0, 2, 5][n], ...(n === 3 ? { d: 0.2 } : n === 2 ? { d: 0.08 } : {}) });
      h.feito = { quais: op.quais, linhas, bem: n };
      h.feitos = [{ ano: anoDe(v.t), t: op.quais.map(id => PAES71.find(p => p.id === id)!.n.toLowerCase()).join(', '), n }, ...h.feitos].slice(0, 12);
      return junta(linhas);
    }
    case 'sabado': {
      const horas = horasDoSabado71(op.quais, op.capricho), ch = chanceSabado71(v, horas, op.noite), linhas: string[] = [];
      let bem = 0, d = 0;
      for (const id of op.quais) {
        const e = encomenda71(id), x = h.pedidos.find(p => p.id === id)!, ok = id === op.capricho || rngDe(v.id, 'sabado71', v.t, id, op.quais.length).chance(ch);
        x.bem = ok; if (ok) bem++; d += e.d * (ok ? 1 : 0.5);
        linhas.push(dizFio71(v, x, ok ? e.bom : e.mau));
      }
      const mal = op.quais.length - bem;
      aplicaEf71(v, h, cfg, { d, rep: Math.min(5, bem * 2 - mal * 2), f: mal > bem ? -2 : 3, ...(op.noite ? { e: 6 } : {}) });
      h.feito = { quais: op.quais, linhas, bem };
      h.feitos = [{ ano: anoDe(v.t), t: op.quais.map(id => encomenda71(id).t.split(',')[0].toLowerCase()).join(', '), n: bem }, ...h.feitos].slice(0, 12);
      return junta(linhas);
    }
    default: return '';
  }
}
/** O que o sábado paga, em dinheiro de hoje. */
export const pagaEncomenda71 = (v: Vida, e: Encomenda71): number => valor71(v, e.d);
/** Quantas coisas esperam por você. */
export const pedeForno71 = (v: Vida): number => { const h = fornoDe71(v); return h ? pendentes71(v, h, cfgForno71(h)).length : 0; };

registrarExtra38(['forno71'], dispForno71, fazerForno71);

registrarGanchoAntesDoAno43(v => {
  const h = v.forno71;
  if (!h || h.dorme) return;
  if (h.of !== ofForno71(v)) {
    despede71(v, h, n => `Você pendurou o avental. ${n} ${n.includes(' e ') ? 'souberam' : 'soube'} por outra pessoa e ${n.includes(' e ') ? 'mandaram' : 'mandou'} um abraço.`);
    // O caderno e o vidro do fermento vão para casa.
    if (h.caderno.length || h.fermento !== undefined) { h.dorme = true; h.pedidos = []; h.casa = []; h.feitos = []; h.antes = []; h.feito = undefined; h.ultima = undefined; } else v.forno71 = undefined;
    return;
  }
  if (h.mun !== v.moradia.municipioId) { despede71(v, h, n => `${n} ${n.includes(' e ') ? 'ficaram' : 'ficou'} na cidade de antes. Você deixou a receita por escrito.`); h.mun = v.moradia.municipioId; h.casa = []; }
  const coz = cozinhaDoPais71(paisDaVida(v));
  if (coz !== h.coz) { h.coz = coz; h.caderno = []; }
  const semJogo = !h.feito && h.of !== 'fogao';
  anoDosFios71(v, h, cfgForno71(h));
  if (semJogo) h.novas.push(h.of === 'pao' ? 'O ano passou no pão de sempre. Ninguém reclamou, e ninguém comentou.' : 'O sábado mais cheio do ano ficou com quem chegou primeiro. Correu bem.');
  h.novas = h.novas.slice(0, 3);
  abreAno(v, h);
});
