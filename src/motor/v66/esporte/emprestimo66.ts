/**
 * VIDA 66 · O EMPRÉSTIMO POR DENTRO. O vínculo, a volta e a compra continuam em `sistemas/esporte`. Aqui: a meta de jogos
 * combinada com o clube dono, a ligação dele depois do segundo jogo marcante, e o pedido (voltar já, ou ficar de vez).
 * A volta antecipada usa a mesma `voltarDoEmprestimo` do fim do prazo: o calendário troca de clube como em toda mudança.
 */
import type { CarreiraEsportiva, Vida } from '../../tipos';
import type { Emprestimo66, Meta66 } from './tipos66';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { aoClube, noClube, oClube } from '../../dados/clubes';
import { habilidade } from '../../sistemas/frentes';
import { barraDeTitular, jogosDaTemporada, propostaNaMesa, voltarDoEmprestimo } from '../../sistemas/esporte';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { rodizio53 } from '../../v53/vistos53';
import { mudar, vivos42 } from '../../v42/comum42';
import { atletaAtivo42, esp42De } from '../../v42/esporte/temporada42';
import { sincronizar42 } from '../../v42/esporte/torcida42';
import { cap66 } from './comum66';

export type Ligacao66 = 'sincero' | 'prometer' | 'reclamar';
export type OpEmprestimo66 =
  | { o: 'emprestimo66'; acao: 'meta'; meta: Meta66 }
  | { o: 'emprestimo66'; acao: 'ligacao'; resposta: Ligacao66 }
  | { o: 'emprestimo66'; acao: 'pedir'; pedido: 'voltar' | 'ficar' };

const emprestado = (v: Vida): CarreiraEsportiva | undefined => { const e = v.caminhos.esporte; return e?.fase === 'profissional' && e.emprestimo ? e : undefined; };
/** O registro deste empréstimo (sem gravar). */
export function lerEmprestimo66(v: Vida, e: CarreiraEsportiva): Emprestimo66 {
  const x = v.esp66?.emprestimo, m = e.emprestimo!;
  return x && x.dono === m.clube && x.clube === e.clube && x.desde === m.desde ? x : { clube: e.clube, dono: m.clube, desde: m.desde };
}
const gravar = (v: Vida, e: CarreiraEsportiva): Emprestimo66 => ((v.esp66 ??= {}).emprestimo = lerEmprestimo66(v, e));

export const METAS_EMPRESTIMO66: Record<Meta66, { nome: string; parte: number; rep: number; perde: number; sobre: string }> = {
  segura: { nome: 'Meta segura', parte: 0.35, rep: 2, perde: 2, sobre: 'Cumprir: reputação +2. Falhar: −2.' },
  justa: { nome: 'Meta justa', parte: 0.55, rep: 4, perde: 3, sobre: 'Cumprir: reputação +4 e o técnico do clube dono de olho em você. Falhar: −3.' },
  alta: { nome: 'Meta alta', parte: 0.75, rep: 6, perde: 5, sobre: 'Cumprir: reputação +6 e, na volta, briga por titular mesmo um pouco abaixo da régua. Falhar: −5.' }
};
export const jogosDaMeta66 = (e: CarreiraEsportiva, m: Meta66) => { const de = jogosDaTemporada(e.modalidade, e.nivel); return { jogos: Math.round(de * METAS_EMPRESTIMO66[m].parte), de }; };

/** Quantos jogos marcantes já se jogou pelo clube de agora: a ligação vem depois do segundo. */
export function andamento66(v: Vida): { jogados: number; media: number } {
  if (!atletaAtivo42(v)) return { jogados: 0, media: 6 };
  const f = esp42De(v)!.jogos.filter(j => j.feito && (!j.clube || j.clube === v.caminhos.esporte!.clube));
  return { jogados: f.length, media: f.length ? f.reduce((s, j) => s + j.feito!.nota, 0) / f.length : 6 };
}

/** A chance de o clube dono chamar de volta já: precisa de você (a técnica contra a régua dele) e viu você jogar bem. */
export function chanceDeVoltar66(v: Vida, e: CarreiraEsportiva): number {
  const x = lerEmprestimo66(v, e), a = andamento66(v);
  return Math.round(clamp(0.3 + (habilidade(v, e.modalidade) - barraDeTitular(e.modalidade, e.emprestimo!.nivel)) / 30 + (a.media - 6) / 8 + (x.ligou?.resposta === 'reclamar' ? 0.1 : x.ligou?.resposta === 'sincero' ? 0.05 : 0), 0.05, 0.85) * 100) / 100;
}

export function dispEmprestimo66(v: Vida, op: OpEmprestimo66): Veredito {
  const e = emprestado(v);
  if (!e) return bloqueio('requisito', 'Só durante um empréstimo.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const x = lerEmprestimo66(v, e), n = andamento66(v).jogados;
  if (op.acao === 'meta') {
    if (!METAS_EMPRESTIMO66[op.meta]) return bloqueio('impossivel', 'Essa meta não existe.');
    if (x.meta) return bloqueio('incompativel', 'A meta deste empréstimo já foi combinada.');
    return n >= 2 ? bloqueio('incompativel', 'A meta se combina no começo; a temporada já vai no meio.') : PERMITIDO;
  }
  if (op.acao === 'ligacao') {
    if (!['sincero', 'prometer', 'reclamar'].includes(op.resposta)) return bloqueio('impossivel', 'Essa resposta não existe.');
    if (x.ligou) return bloqueio('incompativel', 'Vocês já se falaram neste empréstimo.');
    return n >= 2 ? PERMITIDO : bloqueio('requisito', 'O clube dono liga no meio do ano, depois do segundo jogo marcante.');
  }
  if (op.pedido !== 'voltar' && op.pedido !== 'ficar') return bloqueio('impossivel', 'Esse pedido não existe.');
  if (x.pedido) return bloqueio('incompativel', 'O pedido deste empréstimo já foi feito.');
  if (propostaNaMesa(v)) return bloqueio('incompativel', 'Há uma proposta na mesa: responda a ela antes.');
  return n >= 2 ? PERMITIDO : bloqueio('requisito', 'Cedo demais: jogue ao menos dois jogos marcantes por aqui.');
}

export function fazerEmprestimo66(v: Vida, op: OpEmprestimo66): string {
  const e = emprestado(v)!, x = gravar(v, e), ano = anoDe(v.t);
  const y = atletaAtivo42(v) ? esp42De(v) : undefined;
  const tecnico = y && vivos42(y.grupo).find(p => /técnico|coach/.test(p.papel));
  if (op.acao === 'meta') {
    x.meta = { qual: op.meta, ...jogosDaMeta66(e, op.meta) };
    if (op.meta === 'alta') v.mente.estresse = clamp(v.mente.estresse + 3);
    return `Combinado com ${oClube(x.dono)}: ${x.meta.jogos} jogos como titular, de ${x.meta.de}. No fim da temporada, alguém vai contar.`;
  }
  if (op.acao === 'ligacao') {
    const bem = andamento66(v).media >= 6.3;
    let texto: string;
    if (op.resposta === 'sincero') {
      e.reputacao = clamp((e.reputacao ?? 30) + (bem ? 2 : 1));
      texto = bem ? `Você contou o que vai bem e o que falta. ${cap66(oClube(x.dono))} já tinha visto os jogos e gostou de ouvir o mesmo.` : `Você contou que não anda fácil. Do outro lado, um silêncio e um "obrigado por não enfeitar".`;
    } else if (op.resposta === 'prometer') {
      if (x.meta) x.meta.jogos = Math.min(x.meta.de, x.meta.jogos + Math.max(1, Math.round(x.meta.de * 0.08)));
      e.reputacao = clamp((e.reputacao ?? 30) + 3); v.mente.estresse = clamp(v.mente.estresse + 4);
      texto = `Você prometeu mais do que o combinado${x.meta ? `: agora são ${x.meta.jogos} jogos como titular` : ''}. A diretoria anotou, e promessa anotada é cobrada.`;
    } else {
      if (tecnico) tecnico.relacao = mudar(tecnico.relacao, -8);
      if (y) y.confianca = mudar(y.confianca, -5);
      texto = `Você reclamou ${tecnico ? `de ${tecnico.nome} e ` : ''}do tempo em campo. ${cap66(oClube(x.dono))} ligou para cá no mesmo dia; aqui, ninguém gostou, mas a porta da volta ficou mais aberta.`;
    }
    x.ligou = { t: v.t, resposta: op.resposta, texto };
    return texto;
  }
  if (op.pedido === 'ficar') {
    const texto = `Você disse à diretoria que quer ficar. ${cap66(oClube(e.clube))} abriu conversa com ${oClube(x.dono)}; a resposta depende da sua temporada (nota 6,5 ou mais).`;
    x.pedido = { t: v.t, o: 'ficar', texto };
    if (tecnico) tecnico.relacao = mudar(tecnico.relacao, 5);
    if (y) { y.torcida = mudar(y.torcida, 4); sincronizar42(y); }
    return texto;
  }
  const sim = rngDe(v.id, 'emprestimo66_voltar', x.dono, ano).chance(chanceDeVoltar66(v, e));
  if (!sim) {
    if (tecnico) tecnico.relacao = mudar(tecnico.relacao, -10);
    if (y) y.confianca = mudar(y.confianca, -8);
    const texto = `${cap66(oClube(x.dono))} respondeu que o combinado é até o fim do prazo. ${tecnico ? `${tecnico.nome} soube do pedido pela imprensa.` : 'Aqui, todo mundo soube do pedido.'}`;
    x.pedido = { t: v.t, o: 'voltar', aceito: false, texto };
    return texto;
  }
  const onde = e.clube;
  x.pedido = { t: v.t, o: 'voltar', aceito: true, texto: `${cap66(oClube(x.dono))} pediu a volta antes do prazo.` };
  x.fim = { t: v.t, titular: 0, texto: `A volta veio antes do prazo; a meta combinada ficou ${noClube(onde)}.` };
  escrever(v, { texto: `Pediu para voltar do empréstimo ${aoClube(onde)}, e ${oClube(x.dono)} chamou.`, relevancia: 'biografia', tema: 'trabalho', escolha: true });
  return `${cap66(oClube(x.dono))} precisava de gente e aceitou. ${voltarDoEmprestimo(v, e)}`;
}

/** O fim da temporada: a conta da meta (a volta e a compra já foram decididas pela base). */
export function anoDoEmprestimo66(v: Vida): void {
  const x = v.esp66?.emprestimo, e = v.caminhos.esporte;
  if (!x) return;
  if (!e || e.fase !== 'profissional' || (x.fim && v.t - x.fim.t >= 24)) { delete v.esp66!.emprestimo; return; }
  if (x.fim) return;
  const t = [...(e.temporadas ?? [])].reverse().find(y => y.clube === x.clube && y.emprestado === x.dono);
  const acabou = !e.emprestimo || v.t >= e.emprestimo.ate;
  if (!t || !acabou) return;
  const m = x.meta;
  const voltou = !e.emprestimo && e.clube === x.dono;
  if (!m) {
    x.fim = { t: v.t, titular: t.titular, texto: `${t.titular} ${t.titular === 1 ? 'jogo' : 'jogos'} como titular ${noClube(x.clube)}, sem meta combinada: ninguém cobrou, ninguém elogiou.` };
    return;
  }
  const cumpriu = t.titular >= m.jogos, k = METAS_EMPRESTIMO66[m.qual];
  e.reputacao = clamp((e.reputacao ?? 30) + (cumpriu ? k.rep : -k.perde - (x.ligou?.resposta === 'prometer' ? 1 : 0)));
  if (cumpriu && m.qual !== 'segura') v.fatos['esp_treinador_ok'] = v.t;
  if (cumpriu && m.qual === 'alta' && voltou && e.espaco === 'reserva' && habilidade(v, e.modalidade) >= barraDeTitular(e.modalidade, e.nivel) - 4) e.espaco = 'titular';
  const dono = cap66(oClube(x.dono));
  const texto = cumpriu
    ? rodizio53(v, 'emprestimo66_sim', [`${t.titular} jogos como titular ${noClube(x.clube)}, para uma meta de ${m.jogos}. ${dono} cumprimentou por telefone.`, `Meta de ${m.jogos}, ${t.titular} jogados: ${oClube(x.dono)} mandou o vídeo dos seus lances para o grupo da comissão.`])
    : rodizio53(v, 'emprestimo66_nao', [`${t.titular} jogos como titular ${noClube(x.clube)}; o combinado eram ${m.jogos}. ${dono} não disse nada, e isso disse bastante.`, `Faltaram ${m.jogos - t.titular} jogos para a meta do empréstimo. ${dono} pediu o relatório médico e o dos treinos.`]);
  x.fim = { t: v.t, cumpriu, titular: t.titular, texto };
  escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho', tom: cumpriu ? 'bom' : 'ruim' });
}

/** O que o cartão mostra: durante o empréstimo, e o resultado por um ano depois. */
export function leituraEmprestimo66(v: Vida) {
  const e = emprestado(v);
  if (!e) { const x = v.esp66?.emprestimo; return x?.fim && v.t - x.fim.t < 12 ? { fim: x.fim } : undefined; }
  const x = lerEmprestimo66(v, e), a = andamento66(v);
  return { e, x, ...a, cedo: a.jogados < 2, voltar: chanceDeVoltar66(v, e), fim: x.fim };
}

registrarExtra38(['emprestimo66'], dispEmprestimo66 as never, fazerEmprestimo66 as never);
registrarGanchoDoAno39(anoDoEmprestimo66);
