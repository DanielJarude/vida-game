/**
 * VIDA 71 · OS TRÊS PROGRAMAS NOVOS DO REALITY: a cozinha (Fogo Baixo), a ilha (Maré Alta) e a música (Primeira Nota),
 * cada um com o seu jogo. A inscrição, o convite, o emprego, a fama e quem fica na vida continuam em `v70/reality70`; a
 * temporada antiga já aberta termina no motor de lá.
 */
import type { Vida } from '../tipos';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { ABRIR71 } from '../v70/reality70';
import { FORMATOS70 } from '../v70/dados/reality70dados';
import { dizerFora71, fazerDepois71, fazerFora71, podeDepois71, podeFora71 } from './reality71base';
import { abrirCozinha71, correrCoz71, depoisDeForaCoz71, fazerCoz71, podeCoz71, type Coz71, type OpCoz71 } from './realityCozinha71';
import { abrirIlha71, correrIlha71, depoisDeForaIlha71, fazerIlha71, podeIlha71, type Mata71, type OpIlha71 } from './realityIlha71';
import { abrirMusica71, correrMusica71, depoisDeForaMusica71, fazerMus71, podeMus71, type Mus71, type OpMus71 } from './realityMusica71';

export type Reality71 = Coz71 | Mata71 | Mus71;
export type OpReality71 = { o: 'reality71' } & (
  | { acao: 'correr' | 'resto' } | { acao: 'fora'; op: number } | { acao: 'depois' } | { acao: 'apos'; id: string; op: number }
  | { acao: 'cozinha'; op: OpCoz71 } | { acao: 'ilha'; op: OpIlha71 } | { acao: 'musica'; op: OpMus71 });

/** A temporada em curso (a encerrada fica até o ano virar, para reler). */
export const emCurso71 = (v: Vida): Reality71 | undefined => (v.reality71 && !v.reality71.fim ? v.reality71 : undefined);
const NAO = bloqueio('impossivel', 'Agora não.');

export function dispReality71(v: Vida, op: OpReality71): Veredito {
  if (v.justica?.prisao) return bloqueio('impossivel', 'Da prisão, não.');
  if (op.acao === 'apos') return v.reality71?.fim ? podeDepois71(v, v.reality71, op.id, op.op) : NAO;
  const t = emCurso71(v);
  if (!t) return bloqueio('impossivel', 'Não há temporada em curso.');
  if (op.acao === 'correr' || op.acao === 'resto') return PERMITIDO;
  if (op.acao === 'fora') return t.fase === 'fora' ? podeFora71(v, t, op.op) : NAO;
  if (op.acao === 'depois') return t.fase === 'fora' && t.fora?.feito ? PERMITIDO : NAO;
  if (op.acao === 'cozinha') return t.f === 'cozinha' ? podeCoz71(v, t, op.op) : NAO;
  if (op.acao === 'ilha') return t.f === 'ilha' ? podeIlha71(v, t, op.op) : NAO;
  if (op.acao === 'musica') return t.f === 'musica' ? podeMus71(v, t, op.op) : NAO;
  return NAO;
}
function voltar(v: Vida, t: Reality71): void { if (t.f === 'cozinha') depoisDeForaCoz71(t); else if (t.f === 'ilha') depoisDeForaIlha71(t); else depoisDeForaMusica71(v, t); }
/** Uma etapa sem escolhas suas. O que veio de casa se resolve pela primeira saída que não custa dinheiro. */
function correr(v: Vida, t: Reality71): string {
  if (t.fase === 'fora') {
    if (!t.fora?.feito) { const ops = dizerFora71(v, t)?.ops ?? [], o = ops.find(x => !x.custo) ?? ops.find(x => podeFora71(v, t, x.k).grau === 'permitido'); if (o) fazerFora71(v, t, o.k); }
    voltar(v, t);
  }
  return t.f === 'cozinha' ? correrCoz71(v, t) : t.f === 'ilha' ? correrIlha71(v, t) : correrMusica71(v, t);
}
export function resto71(v: Vida, t: Reality71): string { let s = ''; for (let k = 0; k < 24 && !t.fim; k++) s = correr(v, t); return t.fim?.texto ?? s; }

/** Dentro do programa, a tela já conta o que houve: o aviso por cima taparia os botões. */
function gestoReality71(v: Vida, op: OpReality71): string { const s = fazerReality71(v, op); return ['correr', 'resto', 'apos'].includes(op.acao) ? s : ''; }
export function fazerReality71(v: Vida, op: OpReality71): string {
  if (op.acao === 'apos') return fazerDepois71(v, v.reality71!, op.id, op.op);
  const t = emCurso71(v)!;
  switch (op.acao) {
    case 'correr': return correr(v, t);
    case 'resto': return resto71(v, t);
    case 'fora': return fazerFora71(v, t, op.op);
    case 'depois': voltar(v, t); return '';
    case 'cozinha': return fazerCoz71(v, t as Coz71, op.op);
    case 'ilha': return fazerIlha71(v, t as Mata71, op.op);
    case 'musica': return fazerMus71(v, t as Mus71, op.op);
    default: return '';
  }
}
registrarExtra38(['reality71'], (v, op) => dispReality71(v, op as unknown as OpReality71), (v, op) => gestoReality71(v, op as unknown as OpReality71));

ABRIR71.cozinha = (v, famoso, w) => { v.reality71 = abrirCozinha71(v, famoso, w); };
ABRIR71.ilha = (v, famoso, w) => { v.reality71 = abrirIlha71(v, famoso, w); };
ABRIR71.musica = (v, famoso, w) => { v.reality71 = abrirMusica71(v, famoso, w); };

/** O Hoje mostra, e o modo rápido para: a temporada espera por você em Carreira, como na VIDA 70. */
ESPERAS58.push(v => { const t = emCurso71(v); return t ? { id: `reality70:temporada:${anoDe(v.t)}`, titulo: `Você está no "${FORMATOS70[t.f].nome}"`, onde: 'Carreira' } : undefined; });

registrarGanchoAntesDoAno43(v => {
  const t = v.reality71;
  if (!t) return;
  if (t.fim) { if (t.ano < anoDe(v.t)) v.reality71 = undefined; return; }
  if (v.justica?.prisao) { v.reality71 = undefined; escrever(v, { texto: `O "${FORMATOS70[t.f].nome}" seguiu sem você.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'ruim' }); return; }
  resto71(v, t);
});
