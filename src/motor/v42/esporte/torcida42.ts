/**
 * VIDA 42 · O ATLETA E A TORCIDA. A arquibancada lembra de você: cada torcida por onde passou guarda a relação (do ídolo
 * com apelido e música ao vaiado na entrada em campo); a torcida rival guarda as provocações; e a relação pesa — nos
 * jogos em casa, na volta ao ex-clube, na mesa (a torcida que pede a renovação, o protesto no CT).
 *
 * No esporte individual, a "torcida" é o público do país (a que acorda de madrugada para ver a final); no e-sports, a
 * comunidade (o chat, as redes, o fã-clube da organização).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { somarAoNome } from '../../sistemas/notoriedade';
import { oClube } from '../../dados/clubes';
import type { Esp42, Feito42, Jogo42, TorcidaDoAtleta42 } from '../tipos42';
import { ano42, anoTemporada42, marca42, mudar } from '../comum42';

export type StatusTorcida42 = 'idolo' | 'querido' | 'respeitado' | 'cobrado' | 'vaiado';

export function statusDaTorcida42(rel: number): StatusTorcida42 {
  return rel >= 85 ? 'idolo' : rel >= 70 ? 'querido' : rel >= 45 ? 'respeitado' : rel >= 30 ? 'cobrado' : 'vaiado';
}

export const NOME_STATUS42: Record<StatusTorcida42, string> = { idolo: 'ídolo', querido: 'querido', respeitado: 'respeitado', cobrado: 'cobrado', vaiado: 'vaiado' };

export const SOBRE_STATUS42: Record<StatusTorcida42, string> = {
  idolo: 'A arquibancada canta o seu nome. O que você pedir, ela apoia — e a diretoria sabe disso.',
  querido: 'A torcida gosta de você: aplaude na entrada, perdoa um jogo ruim.',
  respeitado: 'A torcida espera para ver. Um jogo grande muda tudo, para um lado ou para o outro.',
  cobrado: 'Cada erro vira murmúrio. Nos jogos em casa, a arquibancada pesa contra.',
  vaiado: 'Vaia na entrada em campo, protesto na porta. Jogar em casa virou jogar fora.'
};

/** Quem é a torcida, conforme a família: a do clube, o público do país, a comunidade. */
export function quemTorce42(x: Esp42): string {
  if (x.familia === 'coletivo') return x.clube ? `a torcida ${x.clube === 'sem equipe' ? '' : `d${artigo(x.clube)} ${x.clube}`}`.trim() : 'a torcida';
  if (x.familia === 'esports') return 'a comunidade';
  return 'o público do país';
}
const artigo = (clube: string) => { try { return oClube(clube).startsWith('a ') ? 'a' : 'o'; } catch { return 'o'; } };

/** A chave da torcida de agora (o clube; no individual, o país; no e-sports, a comunidade da organização). */
export const chaveDaTorcida42 = (x: Esp42) => (x.familia === 'coletivo' ? x.clube ?? 'clube' : x.familia === 'esports' ? `org:${x.clube ?? ''}` : 'publico');

/** Garante a memória da torcida de agora e sincroniza o espelho `torcida`. */
export function torcidaDe42(x: Esp42): TorcidaDoAtleta42 {
  const ts = (x.torcidas ??= {});
  const k = chaveDaTorcida42(x);
  const t = (ts[k] ??= { relacao: x.torcida ?? 50, gritos: 0, vaias: 0 });
  return t;
}

export function sincronizar42(x: Esp42): void { const t = torcidaDe42(x); t.relacao = x.torcida; }

/** Ao trocar de clube: guarda a relação com a torcida antiga e carrega a da nova (que lembra se você já jogou lá). */
export function trocarDeTorcida42(v: Vida, x: Esp42, de: string | undefined, para: string): void {
  const ts = (x.torcidas ??= {});
  const kDe = x.familia === 'coletivo' ? de : undefined;
  if (kDe) {
    const t = (ts[kDe] ??= { relacao: x.torcida, gritos: 0, vaias: 0 });
    t.relacao = x.torcida;
    // Beijou o escudo e saiu em menos de dois anos: a torcida não perdoa.
    const beijo = v.fatos['torcida42_escudo'];
    if (beijo !== undefined && v.t - beijo <= 24) { t.relacao = Math.round(clamp(t.relacao - 30)); t.ultimo = { ano: ano42(v), texto: 'beijou o escudo e saiu' }; delete v.fatos['torcida42_escudo']; escrever(v, { texto: `Você tinha beijado o escudo d${artigo(kDe)} ${kDe} — e saiu. A torcida de lá não esqueceu: virou traidor.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); }
  }
  const kPara = x.familia === 'coletivo' ? para : x.familia === 'esports' ? `org:${para}` : 'publico';
  const nova = ts[kPara];
  // Torcida nova: começa no meio — mais desconfiada se você saiu brigado de um rival dela.
  x.torcida = nova ? nova.relacao : 50 - Math.round((x.odios?.[para] ?? 0) / 4);
}

/** O que a torcida soma (ou tira) no jogo: em casa, o ídolo joga com um a mais; o vaiado, com um a menos. */
export function pesoDaTorcida42(x: Esp42, j: Jogo42): number {
  const rel = x.torcida;
  if (j.tipo === 'ex_clube') {
    const antiga = x.torcidas?.[j.adversario];
    return antiga ? (antiga.relacao >= 70 ? 0.1 : antiga.relacao < 40 ? -0.25 : 0) : 0;
  }
  if (j.tipo === 'classico' && (x.odios?.[j.adversario] ?? 0) >= 60) return -0.1;
  if (!j.casa && x.familia === 'coletivo') return 0;
  return Math.round(clamp((rel - 50) / 150, -0.25, 0.25) * 100) / 100;
}

/** Depois de um jogo marcante: a arquibancada reage (gritos, vaias, o apelido, a música, o ódio do rival). */
export function reagirAoJogo42(v: Vida, x: Esp42, j: Jogo42, f: Feito42): string | undefined {
  const t = torcidaDe42(x);
  const antes = statusDaTorcida42(x.torcida);
  const r = rngDe(v.id, 'torcida42', j.id);
  let extra: string | undefined;
  if (j.tipo === 'ex_clube' && x.torcidas?.[j.adversario]) {
    const ant = x.torcidas[j.adversario];
    extra = ant.relacao >= 70 ? `A torcida ${oClube(j.adversario).replace(/^o /, 'do ').replace(/^a /, 'da ')} aplaudiu você de pé na entrada em campo.` : ant.relacao < 40 ? `A torcida ${oClube(j.adversario).replace(/^o /, 'do ').replace(/^a /, 'da ')} vaiou você o jogo inteiro.` : undefined;
  }
  if (f.escolha === 'provocar' && x.familia === 'coletivo') {
    const o = (x.odios ??= {});
    o[j.adversario] = Math.round(clamp((o[j.adversario] ?? 20) + (j.tipo === 'classico' ? 18 : 8)));
  }
  if (f.nota >= 7.8 && f.resultado !== 'd') { t.gritos++; }
  if (f.nota <= 4.6 || f.expulso) { t.vaias++; }
  sincronizar42(x);
  const depois = statusDaTorcida42(x.torcida);
  if (depois === 'idolo' && !t.apelido) {
    t.apelido = apelido42(v, r.int(0, 999));
    t.musica = true;
    const quem = quemTorce42(x);
    const texto = x.familia === 'coletivo' ? `Virou ídolo: ${quem} inventou um apelido — "${t.apelido}" — e uma música com o seu nome.` : x.familia === 'esports' ? `A comunidade te adotou: "${t.apelido}" virou emote, bordão e faixa no estúdio.` : `O país parou para te ver: "${t.apelido}", disseram os narradores — e pegou.`;
    escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
    marca42(v, texto);
    somarAoNome(v, 'esporte', 4);
    t.ultimo = { ano: ano42(v), texto };
    return extra ? `${extra} ${texto}` : texto;
  }
  if (antes !== depois && (depois === 'vaiado' || depois === 'cobrado') && (antes === 'respeitado' || antes === 'querido' || antes === 'idolo')) {
    const texto = depois === 'vaiado' ? `A relação com ${quemTorce42(x)} azedou: vaia na entrada, xingamento nas redes.` : `${quemTorce42(x).charAt(0).toUpperCase()}${quemTorce42(x).slice(1)} começou a cobrar: cada erro seu vira murmúrio.`;
    escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
    t.ultimo = { ano: ano42(v), texto };
    return extra ? `${extra} ${texto}` : texto;
  }
  return extra;
}

const APELIDOS = ['o Imperador', 'o Maestro', 'o Monstro', 'a Fera', 'o Mágico', 'o Muralha', 'o Furacão', 'o Xerife', 'o Pequeno Príncipe', 'o Matador', 'o Paredão', 'o Professor', 'o Trator', 'o Foguete', 'o Leão', 'a Muralha', 'o Gênio', 'o Guerreiro', 'o Dono da Bola', 'o Rei da Noite'];
function apelido42(v: Vida, k: number): string {
  const fem = (v.eu as { genero?: string }).genero === 'feminino';
  const lista = APELIDOS.map(a => (fem ? a.replace(/^o /, 'a ').replace('Imperador', 'Imperatriz').replace('Maestro', 'Maestrina').replace('Monstro', 'Monstra').replace('Mágico', 'Mágica').replace('Xerife', 'Xerife').replace('Pequeno Príncipe', 'Pequena Princesa').replace('Matador', 'Matadora').replace('Paredão', 'Paredona').replace('Professor', 'Professora').replace('Leão', 'Leoa').replace('Gênio', 'Gênia').replace('Guerreiro', 'Guerreira').replace('Dono', 'Dona').replace('Rei', 'Rainha').replace('Trator', 'Tratora').replace('Furacão', 'Furacão') : a));
  return lista[k % lista.length].replace(/^(o|a) /, '');
}

/* ------------------------------------------------------------------ as ações com a torcida */

export type AcaoTorcida42 = 'comemorar' | 'escudo' | 'responder' | 'organizada' | 'desculpas' | 'autografos';

export const ROTULO_TORCIDA42: Record<AcaoTorcida42, string> = {
  comemorar: 'Correr para a torcida na comemoração',
  escudo: 'Beijar o escudo (e prometer ficar)',
  responder: 'Responder às vaias, no gesto e na entrevista',
  organizada: 'Visitar a sede da organizada',
  desculpas: 'Pedir desculpas publicamente',
  autografos: 'Ficar uma hora depois do treino para fotos e autógrafos'
};

export const SOBRE_TORCIDA42: Record<AcaoTorcida42, string> = {
  comemorar: 'A arquibancada gosta de quem comemora com ela.',
  escudo: 'Sobe muito — e se você sair logo depois, a torcida não perdoa.',
  responder: 'Às vezes vira personalidade; quase sempre vira problema.',
  organizada: 'A organizada vira aliada; a imprensa e parte da torcida comum torcem o nariz.',
  desculpas: 'Depois de um jogo ruim ou de uma polêmica, baixa a temperatura.',
  autografos: 'Devagar, mas de verdade: a torcida comum, as crianças, os vídeos nas redes.'
};

export function acoesDaTorcida42(x: Esp42): AcaoTorcida42[] {
  if (x.familia === 'coletivo') return ['comemorar', 'escudo', 'responder', 'organizada', 'desculpas', 'autografos'];
  return ['comemorar', 'responder', 'desculpas', 'autografos'];
}

export function fazerTorcida42(v: Vida, x: Esp42, acao: AcaoTorcida42): string {
  const a = anoTemporada42(v);
  const r = rngDe(v.id, 'torcida42_acao', acao, a);
  x.feitas[`torcida:${acao}`] = a;
  const t = torcidaDe42(x);
  const st = statusDaTorcida42(x.torcida);
  let texto: string;
  switch (acao) {
    case 'comemorar': x.torcida = mudar(x.torcida, r.int(3, 6)); texto = x.familia === 'coletivo' ? 'No gol, você correu para o alambrado. A foto saiu em todo lugar.' : 'Na vitória, você foi até a grade, abraçou quem estava lá. O vídeo rodou.'; break;
    case 'escudo': x.torcida = mudar(x.torcida, r.int(6, 10)); (x.torcidas ??= {})[chaveDaTorcida42(x)] = t; t.ultimo = { ano: a, texto: 'beijou o escudo' }; v.fatos['torcida42_escudo'] = v.t; texto = 'Você beijou o escudo depois do gol. A arquibancada explodiu — e vai lembrar disso se você sair.'; break;
    case 'responder': {
      const ok = st !== 'vaiado' && r.chance(0.35);
      x.torcida = mudar(x.torcida, ok ? 6 : -9);
      x.confianca = mudar(x.confianca, ok ? 0 : -3);
      texto = ok ? 'Você mandou a torcida ficar quieta — e depois resolveu o jogo. Virou personalidade.' : 'O gesto para a arquibancada virou capa: "jogador desafia a torcida". A diretoria pediu calma.';
      break;
    }
    case 'organizada': x.torcida = mudar(x.torcida, r.int(4, 8)); somarAoNome(v, 'esporte', 0.5); texto = 'Você passou na sede da organizada: foto com a bateria, camisa autografada na parede. Parte da imprensa criticou.'; break;
    case 'desculpas': { const antes = x.torcida; x.torcida = mudar(x.torcida, antes < 45 ? r.int(6, 11) : r.int(1, 3)); texto = antes < 45 ? 'O pedido de desculpas baixou a temperatura. Vão esperar para ver.' : 'Um pedido de desculpas sem crise para resolver soou estranho — mas não fez mal.'; break; }
    case 'autografos': x.torcida = mudar(x.torcida, r.int(2, 5)); v.mente.estresse = clamp(v.mente.estresse - 1); texto = 'Uma hora de fotos e autógrafos. Um menino chorou de emoção; o vídeo rodou.'; break;
  }
  sincronizar42(x);
  return texto;
}
