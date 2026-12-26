/**
 * VIDA 71 · O PARQUE DE DIVERSÕES: você monta o mapa, escolhe a cada ano entre jogar as cinco semanas ou deixar o ano com
 * quem gerencia, responde ao que acontece com os portões abertos e vê a conta fechar.
 *
 * O estado mora em `Empresa.setor.parque71`; a conta, em `sistemas/parqueConta71` (uma fonte só, lida por `contasDoAno`).
 * Aqui ficam as ações, a escolha das situações e o que a tela lê.
 */
import type { Empresa, Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { mae, pai } from '../nucleo';
import { sortearNome } from '../dados/nomes';
import { municipio } from '../dados/lugares';
import { registrarExtra38 } from '../sistemas/extras38';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { competenciaDaGestao, empresa, empresasAtivas } from '../sistemas/empresas';
import {
  caixaDoParque71, custoRevisao71, EMPRESTIMO71, existe71, fecharSemana71, funciona71, gerenteJoga71, ler71, livre71, montar71, movimento71, nomeDaTemporada71, novaTemporada71, PECAS_PARQUE71,
  SEMANAS_DO_ANO71, SEM_EV71, temporadaViva71, TERRENO71, u71, zona71, type Item71, type Jeito71, type Leitura71, type Parque71, type Queixa71, type Temporada71, type Tipo71
} from '../sistemas/parqueConta71';
import { rodizio53 } from '../v53/vistos53';
import { humor70, laco70 } from '../v70/efeitos70';
import { NOME_CEU71, ORIGENS_P71, RELATO71, SITUACOES_P71, TEMAS_P71, type CtxP71, type EfeitoP71, type Gente71, type OpP71, type SituacaoP71 } from './dados/parque71';
import { retrato71, sortear71 } from './retrato71';

export type { Parque71, Temporada71, Tipo71, Item71, Jeito71 } from '../sistemas/parqueConta71';
export type OpParque71 = { o: 'parque71'; em: string } & (
  | { acao: 'semanas' | 'abrir' | 'seguir' | 'terreno' | 'emprestimo' | 'antecipado' }
  | { acao: 'ano'; jeito: Jeito71 }
  | { acao: 'montar'; t: Tipo71; x: number; y: number } | { acao: 'mover'; i: number; x: number; y: number } | { acao: 'vender'; i: number }
  | { acao: 'revisar'; i: number; tudo: boolean } | { acao: 'preco' | 'equipe'; d: number } | { acao: 'responder'; op: string }
);
const MOVER = 1500;

/* ------------------------------------------------------------------ ler */

export const parqueDe71 = (e?: Empresa): Parque71 | undefined => e?.setor?.parque71;
/** Um valor de base, como se vê aqui: arredondado e na moeda da vida. */
export const valor71 = (v: Vida, e: Empresa, base: number): number => { const x = base * u71(v, e), p = Math.abs(x) >= 10000 ? 100 : Math.abs(x) >= 500 ? 10 : 1; return Math.round(x / p) * p; };
const R = (v: Vida, e: Empresa, base: number) => fmt(valor71(v, e, base));
const caixaBase = (v: Vida, e: Empresa) => caixaDoParque71(v, e) / u71(v, e);
export const longe71 = (v: Vida, e: Empresa): boolean => e.municipioId !== v.moradia.municipioId;
/** A leitura da semana de agora, com o mapa como está. */
export function leitura71(v: Vida, e: Empresa): Leitura71 {
  const p = parqueDe71(e)!, t = temporadaViva71(p), ult = t && (t.fase === 'conta' || t.fase === 'fim');
  return ler71(p, e.reputacao, t?.climas[Math.min(t.k, SEMANAS_DO_ANO71 - 1)] ?? 'sol', movimento71(v, e), ult ? t.extra ?? SEM_EV71 : SEM_EV71, (t?.antec?.faltam ?? 0) > 0 ? 0.67 : 1);
}
export const custoDaSemana71 = (l: Leitura71, t?: Temporada71): number => l.folha + l.fixo + Math.min(EMPRESTIMO71.parcela, t?.emp ?? 0);
/** Quem trabalha no parque, sempre os mesmos enquanto ficarem. */
export function equipe71(v: Vida, e: Empresa): { mec: Gente71; bil: Gente71; ani: Gente71; ger?: Gente71 } {
  const p = parqueDe71(e)!, pais = municipio(e.municipioId).pais, daCasa = new Set([mae(v)?.nome, pai(v)?.nome].map(x => x?.split(' ')[0]));
  const g = (k: 0 | 1 | 2): Gente71 => { const r = rngDe(v.id, e.id, 'gente71', k, p.eq[k]), f = r.chance(0.5); const nasc = anoDe(p.desde) - r.int(22, 48); let n = ''; for (let j = 0; j < 6 && (!n || daCasa.has(n)); j++) n = sortearNome(r, f ? 'feminino' : 'masculino', nasc, pais).split(' ')[0]; return { n, f }; };
  const nome = e.gestao.quem === 'contratada' ? (e.gestao.nome ?? '').split(' ')[0] : '';
  return { mec: g(0), bil: g(1), ani: g(2), ...(nome && !/^a$/i.test(nome) ? { ger: { n: nome, f: /a$/.test(nome) } } : {}) };
}
export const nomeDaSemana71 = (t: Temporada71, k: number): { n: string; t: string } => { const x = TEMAS_P71.find(y => y.id === t.temas[k]); return x ? { n: x.n, t: x.t } : { n: NOME_CEU71[t.climas[k]], t: '' }; };
export const temporadaDaqui71 = (e: Empresa): string => nomeDaTemporada71(zona71(e.municipioId));
export function ctxP71(v: Vida, e: Empresa, qid?: string): CtxP71 {
  const p = parqueDe71(e)!, t = temporadaViva71(p)!, k = Math.min(t.k, SEMANAS_DO_ANO71 - 1), clima = t.climas[k], l = leitura71(v, e), g = equipe71(v, e);
  const abre = p.itens.filter(i => PECAS_PARQUE71[i.t].atrai && !i.fechado && !i.lacrado && funciona71(i.t, clima)), r = retrato71(v);
  return {
    v, r, e, p, ano: r.ano, clima, zona: zona71(e.municipioId), pais: municipio(e.municipioId).pais, k, vis: l.vis, filaMax: Math.max(0, ...Object.values(l.filas)), falta: Math.max(0, l.precisa - p.equipe), caixa: caixaBase(v, e),
    tem: x => (PECAS_PARQUE71[x].atrai ? abre.some(i => i.t === x) : p.itens.some(i => i.t === x)), cobertos: abre.filter(i => PECAS_PARQUE71[i.t].coberto).length, abertos: abre.length,
    gasto: abre.filter(i => i.d >= 60).sort((a, b) => b.d - a.d)[0]?.t, peca: x => `${PECAS_PARQUE71[x].art} ${PECAS_PARQUE71[x].n.toLowerCase()}`, ...g, q: qid ? v.pessoas[qid] : undefined
  };
}
/** Os valores de uma situação acompanham o tamanho do movimento. */
const escala = (c: CtxP71) => Math.max(0.5, Math.min(3, Math.sqrt(c.vis / 900)));
export const efeitoReal71 = (c: CtxP71, x: EfeitoP71): EfeitoP71 => (x.caixa ? { ...x, caixa: Math.round(x.caixa * escala(c) / 10) * 10 } : x);
export function dizerEfeito71(c: CtxP71, bruto: EfeitoP71): string {
  const x = efeitoReal71(c, bruto), out: string[] = [], pc = Math.round(Math.abs((x.vis ?? 1) - 1) * 100);
  if (x.caixa) out.push(`${x.caixa < 0 ? 'custa' : 'entram'} ${R(c.v, c.e, Math.abs(x.caixa))}`);
  if (pc) out.push(`vem ${pc}% ${x.vis! > 1 ? 'mais' : 'menos'} gente`);
  if (x.ale) out.push(`o público sai ${Math.abs(x.ale) >= 6 ? 'bem ' : ''}${x.ale > 0 ? 'mais' : 'menos'} contente`);
  if (x.rep) out.push(`a fama ${x.rep > 0 ? 'sobe' : 'cai'} ${Math.abs(x.rep)}`);
  if (x.d) out.push(x.d > 0 ? 'os brinquedos gastam mais' : 'os brinquedos ficam mais firmes');
  if (x.laco && c.q) out.push(`o laço com ${c.q.nome} ${x.laco > 0 ? 'melhora' : 'piora'}`);
  if (x.feliz) out.push(`o seu ânimo ${x.feliz > 0 ? 'sobe' : 'cai'} ${Math.abs(x.feliz)}`);
  if (x.estresse) out.push(`o seu estresse ${x.estresse > 0 ? 'sobe' : 'cai'} ${Math.abs(x.estresse)}`);
  const s = out.join('; '); return s ? `${s.charAt(0).toUpperCase()}${s.slice(1)}` : 'Nada muda na conta';
}
export interface SituacaoNaTela71 { id: string; texto: string; q?: Pessoa; ops: (OpP71 & { ef: string })[]; op?: OpP71 }
export function situacao71(v: Vida, e: Empresa): SituacaoNaTela71 | undefined {
  const t = temporadaViva71(parqueDe71(e)); if (!t?.ev) return undefined;
  const s = SITUACOES_P71.find(x => x.id === t.ev!.id), q = t.ev.q ? v.pessoas[t.ev.q] : undefined;
  if (!s || (t.ev.q && (!q || (!q.vivo && s.id !== 'saudade')))) return undefined;
  const c = ctxP71(v, e, t.ev.q), ops = s.ops(c);
  return { id: s.id, texto: s.t(c), q, ops: ops.map(o => ({ ...o, ef: dizerEfeito71(c, o.e) })), op: ops.find(o => o.id === t.ev!.op) };
}
const NQ = (q: Queixa71) => { const x = q.t ? PECAS_PARQUE71[q.t] : undefined; return x ? `${x.art} ${x.n.toLowerCase()}` : ''; };
/** Por que não há brinquedo aberto: o lacre, a escolha de quem manda ou o tempo. */
const fechados71 = (e: Empresa) => { const xs = (parqueDe71(e)?.itens ?? []).filter(i => PECAS_PARQUE71[i.t].atrai); return xs.length && xs.every(i => i.lacrado) ? 'Todos os brinquedos estão lacrados. Só abrem depois da revisão.' : xs.length && xs.every(i => i.lacrado || i.fechado) ? 'Nenhum brinquedo está aberto: os que não têm lacre estão fechados por você.' : 'Com este tempo, não há brinquedo aberto.'; };
const comDe = (x: string) => (x.startsWith('o ') ? `do ${x.slice(2)}` : `da ${x.slice(2)}`);
export function textoDaQueixa71(v: Vida, e: Empresa, q: Queixa71): string {
  const n = NQ(q);
  return ({
    fila: `Fila de ${q.n} minutos: ${n.slice(2)}.`, sol: `Fila no sol, sem árvore ao lado: ${n.slice(2)}.`, barulho: `O barulho da montanha-russa assusta as crianças ${comDe(n)}.`, giro: `Comida e giro não combinam. A lanchonete está ao lado ${comDe(n)}.`,
    longe: `O banheiro fica longe ${comDe(n)}.`, fechado: fechados71(e), sembanheiro: 'Não há banheiro no parque.', semcomida: 'Não há o que comer.', colado: 'A lanchonete está colada no banheiro.',
    caro: `Ingresso caro para o que o parque tem. Por aqui, uns ${R(v, e, q.n ?? 0)}.`, equipe: `${q.n === 1 ? 'Falta 1 pessoa' : `Faltam ${q.n} pessoas`} na equipe. As filas andam devagar.`, velho: `Faz ${q.n} anos que não chega brinquedo novo.`
  } as Record<Queixa71['k'], string>)[q.k];
}
/** O que quem gerenciou o ano conta depois. */
export function relatoDoAno71(t: Temporada71): string[] {
  const nomes = (k: string) => [...new Set(t.notas.filter(n => n.startsWith(`${k}:`)).map(n => PECAS_PARQUE71[n.split(':')[1] as Tipo71].n.toLowerCase()))], out: string[] = [];
  const novo = nomes('novo'), fez = nomes('montou'), rev = nomes('revisou'), par = nomes('parou');
  if (novo.length) out.push(`Chegou brinquedo novo: ${novo.join(', ')}.`);
  if (fez.length) out.push(`Montou o que faltava: ${fez.join(', ')}.`);
  if (rev.length) out.push(`Passou por revisão: ${rev.join(', ')}.`);
  if (par.length) out.push(`Parou com gente, e todos saíram bem: ${par.join(', ')}.`);
  return [...out, ...t.notas.filter(n => n.startsWith('diz:')).map(n => RELATO71.find(x => x.id === n.slice(4))?.t).filter((x): x is string => !!x)];
}
const JEITOS71: { id: Jeito71; r: string; ef: string }[] = [
  { id: 'cuidar', r: 'Cuidar do que existe', ef: 'Revisa cedo, preço justo, equipe completa' },
  { id: 'crescer', r: 'Pôr um brinquedo novo', ef: 'Compra o que mais rende, se o caixa aguentar' },
  { id: 'guardar', r: 'Gastar o mínimo', ef: 'Gasta menos agora; brinquedo e público sentem' }
];
/** O que cada ordem para o ano faz neste parque de agora. */
export const jeitos71 = (e: Empresa) => { const n = parqueDe71(e)?.itens.filter(i => PECAS_PARQUE71[i.t].atrai).length ?? 0; return JEITOS71.map(j => (n < 3 && j.id !== 'crescer' ? { ...j, ef: `${j.ef}. Com ${n < 2 ? 'um brinquedo só' : 'dois brinquedos'}, o ano fecha no vermelho` } : j)); };
/** Quanto entra vendendo ingresso antes da hora. */
export const antecipado71 = (v: Vida, e: Empresa): number => Math.min(24000, Math.round(leitura71(v, e).bilhete * 0.55 / 100) * 100);
export const origemP71 = (v: Vida, e: Empresa): string => {
  const p = parqueDe71(e)!, o = ORIGENS_P71.find(x => x.id === p.origem) ?? ORIGENS_P71[ORIGENS_P71.length - 1], velho = p.itens.find(i => i.id === 1)?.t ?? 'carrossel';
  const q = p.quem ? v.pessoas[p.quem] : undefined;
  return (o.quem && !q ? ORIGENS_P71[ORIGENS_P71.length - 1] : o).t(v, `${PECAS_PARQUE71[velho].art === 'a' ? 'uma' : 'um'} ${PECAS_PARQUE71[velho].n.toLowerCase()}`, q).replace('{cidade}', municipio(e.municipioId).nome);
};
function acharOrigem(v: Vida, e: Empresa): void {
  const p = parqueDe71(e)!; if (p.origem) return;
  const cab = ORIGENS_P71.map(o => ({ o, q: o.quem?.(v) })).filter(x => (!x.o.quem || x.q) && (!x.o.cabe || x.o.cabe(v, e.municipioId, anoDe(v.t))));
  const x = rngDe(v.id, e.id, 'origemP71').weighted(cab, y => y.o.peso)!;
  p.origem = x.o.id; p.quem = x.q?.id;
}

/* ------------------------------------------------------------------ pode? */

function dispParque71(v: Vida, op: OpParque71): Veredito {
  const e = empresa(v, op.em), p = parqueDe71(e);
  if (!e || !p || e.estado === 'encerrada') return bloqueio('impossivel', 'Esse parque não existe mais.');
  if (e.papel === 'investidor') return bloqueio('incompativel', 'Quem só investe não decide.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não. O parque segue com quem está lá.');
  const t = temporadaViva71(p), falta = (base: number) => { const d = base - caixaBase(v, e); return d > 0.5 ? bloqueio('requisito', `Faltam ${R(v, e, d)} no caixa do parque.`) : undefined; };
  if (op.acao === 'ano') {
    if (e.gestao.quem !== 'contratada') return bloqueio('requisito', 'Hoje quem toca é você. Para deixar o ano, contrate alguém em Gestão e diretoria.');
    return t && (t.k >= SEMANAS_DO_ANO71 || t.fase === 'fim') ? bloqueio('incompativel', 'A temporada deste ano já acabou.') : PERMITIDO;
  }
  if (longe71(v, e)) return bloqueio('incompativel', `O parque fica em ${municipio(e.municipioId).nome}. De longe, só deixando o ano com quem gerencia.`);
  if (op.acao === 'semanas') return t ? bloqueio('incompativel', 'A temporada deste ano já começou.') : PERMITIDO;
  if (!t || t.fase === 'fim') return bloqueio('incompativel', t ? 'A temporada deste ano já acabou.' : 'Primeiro, abrir a temporada.');
  if (op.acao === 'responder') { const s = t.fase === 'aberto' ? situacao71(v, e) : undefined, o = s?.ops.find(x => x.id === op.op); return !o ? bloqueio('impossivel', 'Isso já passou.') : o.nao ? bloqueio('requisito', o.nao) : PERMITIDO; }
  if (op.acao === 'seguir') return t.fase === 'conta' || (t.fase === 'aberto' && !situacao71(v, e)) ? PERMITIDO : bloqueio('incompativel', 'Ainda não.');
  if (t.fase !== 'plano') return bloqueio('incompativel', 'Com os portões abertos, não. Só entre uma semana e outra.');
  const it = 'i' in op ? p.itens.find(i => i.id === op.i) : undefined;
  switch (op.acao) {
    case 'abrir': return PERMITIDO;
    case 'montar': {
      const c = PECAS_PARQUE71[op.t];
      if (!c || !existe71(op.t, anoDe(v.t))) return bloqueio('impossivel', 'Ainda não inventaram.');
      return !livre71(p, op.t, op.x, op.y) ? bloqueio('incompativel', c.larg ? `${c.art.toUpperCase()} ${c.n.toLowerCase()} precisa de dois lotes livres lado a lado.` : 'Esse lote está ocupado.') : falta(c.preco) ?? PERMITIDO;
    }
    case 'mover': return !it ? bloqueio('impossivel', 'Não está mais no parque.') : !livre71(p, it.t, op.x, op.y, it.id) ? bloqueio('incompativel', PECAS_PARQUE71[it.t].larg ? 'Precisa de dois lotes livres lado a lado.' : 'Esse lote está ocupado.') : falta(MOVER) ?? PERMITIDO;
    case 'vender': return it ? PERMITIDO : bloqueio('impossivel', 'Não está mais no parque.');
    case 'revisar': return !it || !PECAS_PARQUE71[it.t].atrai ? bloqueio('impossivel', 'Não há o que revisar.') : it.fechado ? bloqueio('incompativel', 'Já está em revisão nesta semana.') : it.d < 12 && !it.lacrado ? bloqueio('incompativel', 'Está como novo.') : it.lacrado && !op.tudo ? bloqueio('requisito', 'Lacrado: só com a revisão completa.') : falta(custoRevisao71(it, op.tudo)) ?? PERMITIDO;
    case 'preco': return p.preco + op.d < 5 || p.preco + op.d > 200 ? bloqueio('incompativel', 'Mais que isso, não.') : PERMITIDO;
    case 'equipe': return p.equipe + op.d < 3 ? bloqueio('incompativel', 'Com menos de três, os portões não abrem.') : p.equipe + op.d > 40 ? bloqueio('incompativel', 'Não cabe mais gente no vestiário.') : PERMITIDO;
    case 'terreno': return p.linhas >= 6 ? bloqueio('incompativel', 'O parque já vai até a estrada.') : falta(TERRENO71) ?? PERMITIDO;
    case 'emprestimo': return t.pegou ? bloqueio('incompativel', 'O banco só empresta uma vez por temporada.') : PERMITIDO;
    case 'antecipado': return t.antec ? bloqueio('incompativel', 'Você já vendeu nesta temporada.') : t.k >= SEMANAS_DO_ANO71 - 1 ? bloqueio('incompativel', 'A temporada está acabando.') : antecipado71(v, e) < 2000 ? bloqueio('incompativel', 'Pouca gente compraria hoje.') : PERMITIDO;
  }
  return bloqueio('impossivel', 'Isso não dá.');
}

/* ------------------------------------------------------------------ fazer */

const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** A situação da semana: só o que cabe nesta vida, neste parque e neste céu; dez anos até o mesmo assunto voltar. */
function sortearSituacao(v: Vida, e: Empresa, t: Temporada71): void {
  const c = ctxP71(v, e), p = parqueDe71(e)!, gente = new Map<string, Pessoa | undefined>();
  const cabe = (s: SituacaoP71) => { if (!s.quem) return !s.quando || s.quando(c); const q = s.quem(c); if (!q) return false; gente.set(s.id, q); return !s.quando || s.quando({ ...c, q }); };
  const lista = SITUACOES_P71.filter(cabe).map(s => ({ id: s.id, peso: s.peso, regra: { espera: 10 } }));
  const s = sortear71(v, 'parque', lista, c, rngDe(v.id, e.id, 'situacao71', p.n, t.k));
  t.ev = s ? { id: s.id, q: gente.get(s.id)?.id } : undefined;
}
function comecar(v: Vida, e: Empresa): Temporada71 {
  const p = parqueDe71(e)!, z = zona71(e.municipioId), ano = anoDe(v.t); acharOrigem(v, e);
  const t = novaTemporada71(v, e, 'semanas');
  t.temas = t.climas.map((c, k) => { const xs = TEMAS_P71.filter(x => x.c === c && (!x.quando || x.quando(z, ano, k))); return xs.length ? rodizio53(v, `parque71:${c}:${k === 0 ? 'a' : k === 4 ? 'f' : 'm'}`, xs).id : ''; });
  p.temp = t; return t;
}
function contar(v: Vida, e: Empresa, t: Temporada71): void {
  const p = parqueDe71(e)!, c = { ano: anoDe(v.t), zona: zona71(e.municipioId), res: t.sems.reduce((s, x) => s + x.res, 0), rep: e.reputacao }, xs = RELATO71.filter(x => !x.quando || x.quando(c)).map(x => ({ id: x.id }));
  const r = rngDe(v.id, e.id, 'relato71', p.n), a = sortear71(v, 'parqueRelato', xs, c, r), b = sortear71(v, 'parqueRelato', xs, c, r);
  for (const x of [a, b]) if (x) t.notas.push(`diz:${x.id}`);
}
function fazerParque71(v: Vida, op: OpParque71): string {
  const e = empresa(v, op.em)!, p = parqueDe71(e)!, t = temporadaViva71(p), nome = (i: Item71) => PECAS_PARQUE71[i.t].n;
  switch (op.acao) {
    case 'semanas': comecar(v, e); return '';
    case 'ano': {
      acharOrigem(v, e); if (!t) p.temp = novaTemporada71(v, e, 'gerente');
      const x = p.temp!; x.modo = 'gerente';
      gerenteJoga71(v, e, op.jeito, competenciaDaGestao(v, e), rngDe(v.id, e.id, 'gerente71', p.n)); contar(v, e, x);
      return `${equipe71(v, e).ger?.n ?? 'Quem gerencia'} fechou a temporada e trouxe as contas numa pasta.`;
    }
    case 'montar': montar71(p, t!, op.t, op.x, op.y); return `${PECAS_PARQUE71[op.t].n}: montad${PECAS_PARQUE71[op.t].art}. ${PECAS_PARQUE71[op.t].atrai ? 'A tinta ainda está fresca.' : 'Já dá para usar.'}`;
    case 'mover': { const i = p.itens.find(x => x.id === op.i)!; i.x = op.x; i.y = op.y; t!.consertos += MOVER; return `${nome(i)}: em outro lugar. Ficou a marca na grama.`; }
    case 'vender': { const i = p.itens.find(x => x.id === op.i)!, c = PECAS_PARQUE71[i.t].preco; p.itens = p.itens.filter(x => x.id !== i.id); t!.obras -= c * 0.5; return `${nome(i)}: foi embora numa carreta, por ${R(v, e, c * 0.5)}.`; }
    case 'revisar': {
      const i = p.itens.find(x => x.id === op.i)!, c = custoRevisao71(i, op.tudo); t!.consertos += c;
      if (op.tudo) { i.fechado = i.lacrado ? undefined : true; i.lacrado = undefined; i.d = 4; return `${nome(i)}: ${rodizio53(v, 'revisao71', ['revisão completa. Trocaram onze parafusos e acharam um dente de leite.', `desmontad${PECAS_PARQUE71[i.t].art}, limp${PECAS_PARQUE71[i.t].art} e montad${PECAS_PARQUE71[i.t].art} de novo. Sobrou uma arruela, e ninguém dormiu até achar de onde.`, 'revisão completa. O rangido foi embora. Faz falta.', 'eixo novo, graxa nova e um ninho de passarinho mudado de endereço.', 'revisão completa. O laudo cabe numa página e tem um desenho de sorriso.'])}`; }
      i.d = Math.max(4, i.d - 28); return `${nome(i)}: apertad${PECAS_PARQUE71[i.t].art} e com graxa nova.`;
    }
    case 'preco': p.preco += op.d; return '';
    case 'equipe': p.equipe += op.d; return '';
    case 'terreno': p.linhas++; for (const i of p.itens) i.y++; t!.obras += TERRENO71; return 'A cerca do fundo caiu. São seis lotes a mais.';
    case 'emprestimo': t!.pegou = true; t!.emp = EMPRESTIMO71.devolve; return 'Quem assinou pelo banco pediu para dar uma volta antes.';
    case 'antecipado': { const a = antecipado71(v, e); t!.antec = { v: a, faltam: 2 }; return `Saíram ${R(v, e, a)} em ingressos antecipados. Os canhotos ficaram numa lata de biscoito.`; }
    case 'abrir': t!.fase = 'aberto'; t!.extra = undefined; t!.avisos = []; sortearSituacao(v, e, t!); if (!t!.ev) fechar(v, e, t!, undefined); return '';
    case 'responder': { const s = situacao71(v, e)!, o = s.ops.find(x => x.id === op.op)!; t!.ev!.op = o.id; if (s.id === 'eq_ani_circo' && o.id === 'vai') p.eq[2]++; fechar(v, e, t!, o); return o.diz; }
    case 'seguir': {
      if (t!.fase === 'aberto') { t!.ev = undefined; fechar(v, e, t!, undefined); return ''; }
      t!.k++; t!.ev = undefined; t!.extra = undefined; t!.avisos = []; t!.fase = t!.k >= SEMANAS_DO_ANO71 ? 'fim' : 'plano'; return '';
    }
  }
}
function fechar(v: Vida, e: Empresa, t: Temporada71, o: OpP71 | undefined): void {
  const p = parqueDe71(e)!, c = ctxP71(v, e, t.ev?.q), x = o ? efeitoReal71(c, o.e) : {};
  t.extra = { vis: x.vis ?? 1, ale: x.ale ?? 0, caixa: x.caixa ?? 0, rep: x.rep ?? 0 };
  const f = fecharSemana71(v, e, t.extra);
  if (x.d) for (const i of p.itens) if (f.r.filas[i.id] !== undefined) i.d = Math.round(clamp(i.d + x.d));
  laco70(v, t.ev?.q, x.laco); humor70(v, { feliz: x.feliz, estresse: x.estresse });
  const n = f.parou.length, quais = f.parou.map((i, k) => (k ? PECAS_PARQUE71[i.t].n.toLowerCase() : PECAS_PARQUE71[i.t].n)).join(', ').replace(/, ([^,]*)$/, ' e $1');
  t.avisos = n ? [`${quais}: ${f.parou.some(i => i.t === 'espelhos') ? (n > 1 ? 'pararam com gente dentro. Saíram' : 'uma porta emperrou com gente dentro. Saíram') : `${n > 1 ? 'pararam' : 'parou'} no meio da volta, com gente em cima. Desceram`} todos em vinte minutos, com susto e sem um arranhão. A fiscalização lacrou${n > 1 ? ' tudo' : ''}.`] : [];
  if (f.multa) t.avisos.push(`Foi a segunda vez na temporada: multa de ${R(v, e, f.multa)}, e o jornal na porta.`);
  t.fase = 'conta';
}

/** Antes de o caixa virar: mais um ano igual ao último, e ele acaba. Some quando a temporada nova começa. */
export function aperto71(e: Empresa): string | undefined {
  const p = parqueDe71(e), r = e.ultimo?.resultado ?? 0;
  if (!p || e.papel === 'investidor' || temporadaViva71(p) || r >= 0 || e.caixa < 0 || e.caixa >= -r * 1.6) return undefined;
  return `o último ano levou ${fmt(-r)}, e o caixa tem ${fmt(e.caixa)}`;
}
ESPERAS58.push(v => {
  if (v.justica?.prisao) return undefined;
  const e = empresasAtivas(v).find(x => aperto71(x)), p = parqueDe71(e);
  // O modo rápido para uma vez a cada quatro temporadas de aperto; o Hoje mostra enquanto durar.
  return e && p ? { id: `parque71cx:${e.id}:${Math.floor(p.n / 4)}`, titulo: `${maiuscula(e.nome)}: ${aperto71(e)}`, onde: 'Patrimônio › Empresas' } : undefined;
});
ESPERAS58.push(v => {
  if (v.justica?.prisao) return undefined;
  const e = empresasAtivas(v).find(x => { const t = temporadaViva71(parqueDe71(x)); return x.papel !== 'investidor' && !longe71(v, x) && t && t.modo === 'semanas' && t.fase !== 'fim'; });
  const t = temporadaViva71(parqueDe71(e)); return e && t ? { id: `parque71:${e.id}:${parqueDe71(e)!.n}`, titulo: `${maiuscula(e.nome)}: a temporada está no meio, na semana ${Math.min(5, t.k + 1)} de 5`, onde: 'Patrimônio › Empresas' } : undefined;
});
registrarExtra38(['parque71'], dispParque71 as never, fazerParque71 as never);
