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
import { flex, ge } from '../../texto';
import { somarAoNome } from '../../sistemas/notoriedade';
import { oClube } from '../../dados/clubes';
import type { Esp42, Feito42, Jogo42, TorcidaDoAtleta42 } from '../tipos42';
import { ano42, anoTemporada42, marca42, mudar } from '../comum42';
import { rodizio53 } from '../../v53/vistos53';

export type StatusTorcida42 = 'idolo' | 'querido' | 'respeitado' | 'cobrado' | 'vaiado';

export function statusDaTorcida42(rel: number): StatusTorcida42 {
  return rel >= 85 ? 'idolo' : rel >= 70 ? 'querido' : rel >= 45 ? 'respeitado' : rel >= 30 ? 'cobrado' : 'vaiado';
}

export const NOME_STATUS42: Record<StatusTorcida42, string> = { idolo: 'ídolo', querido: 'querido', respeitado: 'respeitado', cobrado: 'cobrado', vaiado: 'vaiado' };
/** VIDA 66: as mesmas palavras, na concordância da vida ('ídolo' é uma palavra só para todos). */
export const nomeDoStatus42 = (v: Vida, st: StatusTorcida42): string => (st === 'idolo' ? 'ídolo' : flex(ge(v), NOME_STATUS42[st], NOME_STATUS42[st].replace(/o$/, 'a')));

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
    if (beijo !== undefined && v.t - beijo <= 24) { t.relacao = Math.round(clamp(t.relacao - 30)); t.ultimo = { ano: ano42(v), texto: 'beijou o escudo e saiu' }; delete v.fatos['torcida42_escudo']; escrever(v, { texto: `Você tinha beijado o escudo d${artigo(kDe)} ${kDe} — e saiu. A torcida de lá não esqueceu: virou ${flex(ge(v), 'traidor', 'traidora')}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); }
  }
  const kPara = x.familia === 'coletivo' ? para : x.familia === 'esports' ? `org:${para}` : 'publico';
  const nova = ts[kPara];
  // Torcida nova: começa no meio — mais desconfiada se você saiu brigado de um rival dela.
  x.torcida = nova ? nova.relacao : 50 - Math.round((x.odios?.[para] ?? 0) / 4);
  // VIDA 53: a chegada (e a volta) ficam marcadas — o menu da torcida muda com elas.
  const t = (ts[kPara] ??= { relacao: x.torcida, gritos: 0, vaias: 0 });
  t.chegou = anoTemporada42(v);
  if (nova) t.voltou = anoTemporada42(v); else delete t.voltou;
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
  // VIDA 58: o apelido combina com a posição (antes, o atacante virava "Muralha"). Os de defesa são de quem defende; os
  // de gol são de quem ataca. Fora do futebol (sem posição), a lista inteira vale.
  const pos = v.caminhos.esporte?.posicao;
  const defende = pos === 'goleiro' || pos === 'zagueiro' || pos === 'volante';
  const DE_DEFESA = /Muralha|Pared|Xerife/, DE_ATAQUE = /Matador|Foguete|Furacão|Mágic/;
  const cabe = pos ? lista.filter(a => (defende ? !DE_ATAQUE.test(a) : !DE_DEFESA.test(a))) : lista;
  return cabe[k % cabe.length].replace(/^(o|a) /, '');
}
/** Só para o teste: o apelido que sairia para esta vida com o sorteio `k`. */
export const apelidoDeTeste58 = (v: Vida, k: number) => apelido42(v, k);

/* ------------------------------------------------------------------ as ações com a torcida */

export type AcaoTorcida42 = 'comemorar' | 'escudo' | 'responder' | 'organizada' | 'desculpas' | 'autografos'
  | 'apresentacao' | 'historia' | 'renovacao' | 'projeto' | 'conversa_ct' | 'calar' | 'reencontro'
  // VIDA 65: mais jeitos de falar com quem canta por você.
  | 'treino_aberto' | 'video_fas' | 'camisa_sorteio' | 'visita_escola' | 'hino' | 'bastidores' | 'carta_aberta';

export const ROTULO_TORCIDA42: Record<AcaoTorcida42, string> = {
  comemorar: 'Correr para a torcida na comemoração',
  escudo: 'Beijar o escudo (e prometer ficar)',
  responder: 'Responder às vaias, no gesto e na entrevista',
  organizada: 'Visitar a sede da organizada',
  desculpas: 'Pedir desculpas publicamente',
  autografos: 'Ficar uma hora depois do treino para fotos e autógrafos',
  apresentacao: 'Pedir para ser apresentado no meio da torcida',
  historia: 'Estudar a história do clube e falar dela na entrevista',
  renovacao: 'Dizer em público que quer renovar',
  projeto: 'Levar a sua fama a um projeto social do bairro',
  conversa_ct: 'Chamar a organizada para uma conversa no CT',
  calar: 'Sair das redes e responder em campo',
  reencontro: 'Agradecer à torcida que te recebeu de volta',
  treino_aberto: 'Abrir um treino para a torcida',
  video_fas: 'Responder vídeos de fãs, um por um',
  camisa_sorteio: 'Sortear camisas usadas em jogo entre os sócios',
  visita_escola: 'Visitar uma escola do bairro do clube',
  hino: 'Cantar o hino junto com a arquibancada',
  bastidores: 'Mostrar os bastidores do dia nas redes',
  carta_aberta: 'Escrever uma carta aberta à torcida'
};

export const SOBRE_TORCIDA42: Record<AcaoTorcida42, string> = {
  comemorar: 'A arquibancada gosta de quem comemora com ela.',
  escudo: 'Sobe muito — e se você sair logo depois, a torcida não perdoa.',
  responder: 'Às vezes vira personalidade; quase sempre vira problema.',
  organizada: 'A organizada vira aliada; a imprensa e parte da torcida comum torcem o nariz.',
  desculpas: 'Depois de um jogo ruim ou de uma polêmica, baixa a temperatura.',
  autografos: 'Devagar, mas de verdade: a torcida comum, as crianças, os vídeos nas redes.',
  apresentacao: 'Quem acaba de chegar e vai até a arquibancada começa com crédito. Se jogar mal, a foto volta.',
  historia: 'Citar o ídolo antigo e o título de 30 anos atrás: a torcida sente que você entendeu onde está.',
  renovacao: 'O ídolo pede, a torcida pressiona, a diretoria escuta. Se não renovar, a torcida cobra a diretoria — e você.',
  projeto: 'Pouco efeito no placar, muito no bairro: a torcida comum não esquece.',
  conversa_ct: 'Quem é contestado e encara a organizada pode virar o jogo — ou ouvir o que não quer.',
  calar: 'Sem redes, sem entrevista: a pressão baixa devagar, e só um bom jogo vira a chave.',
  reencontro: 'A torcida que te recebeu de volta quer ouvir que você voltou por ela.',
  treino_aberto: 'Os torcedores veem o dia a dia de perto — e o treino ruim também aparece.',
  video_fas: 'Pouco tempo, muito carinho: os fãs lembram da resposta por anos.',
  camisa_sorteio: 'Um presente que a torcida de verdade valoriza (e que você não vai ter de volta).',
  visita_escola: 'As crianças levam o clube para casa — e os pais também.',
  hino: 'Entrar no ritmo da arquibancada. Funciona quando o time está bem.',
  bastidores: 'Dá intimidade; um deslize vira polêmica.',
  carta_aberta: 'Explica uma fase ruim sem desculpa. Pode acalmar — ou esticar o assunto.'
};

/** VIDA 53 · 5.2: a fase com a torcida de agora — o menu muda com ela. */
export type FaseTorcida42 = 'recem' | 'voltou' | 'idolo' | 'contestado' | 'normal';
export function faseDaTorcida42(x: Esp42, ano?: number): FaseTorcida42 {
  const t = x.torcidas?.[chaveDaTorcida42(x)];
  const st = statusDaTorcida42(x.torcida);
  if (st === 'cobrado' || st === 'vaiado') return 'contestado';
  if (ano !== undefined && t?.voltou !== undefined && ano - t.voltou <= 1) return 'voltou';
  if (ano !== undefined && t?.chegou !== undefined && ano - t.chegou <= 0) return 'recem';
  if (st === 'idolo' || st === 'querido') return 'idolo';
  return 'normal';
}
export const NOME_FASE_TORCIDA42: Record<FaseTorcida42, string> = { recem: 'Recém-chegado', voltou: 'O que voltou', idolo: 'Ídolo da casa', contestado: 'Contestado', normal: 'Do elenco' };
export const nomeDaFaseTorcida42 = (v: Vida, f: FaseTorcida42): string => flex(ge(v), NOME_FASE_TORCIDA42[f], f === 'recem' ? 'Recém-chegada' : f === 'voltou' ? 'A que voltou' : f === 'contestado' ? 'Contestada' : NOME_FASE_TORCIDA42[f], NOME_FASE_TORCIDA42[f]);
export const rotuloDaTorcida42 = (v: Vida, a: AcaoTorcida42): string => (a === 'apresentacao' ? flex(ge(v), ROTULO_TORCIDA42[a], 'Pedir para ser apresentada no meio da torcida', 'Pedir uma apresentação no meio da torcida') : ROTULO_TORCIDA42[a]);

export function acoesDaTorcida42(x: Esp42, ano?: number): AcaoTorcida42[] {
  const f = faseDaTorcida42(x, ano);
  if (x.familia === 'coletivo') {
    switch (f) {
      case 'recem': return ['apresentacao', 'historia', 'comemorar', 'autografos', 'hino', 'visita_escola'];
      case 'voltou': return ['reencontro', 'comemorar', 'escudo', 'autografos', 'carta_aberta'];
      case 'idolo': return ['renovacao', 'projeto', 'comemorar', 'escudo', 'organizada', 'autografos', 'treino_aberto', 'camisa_sorteio', 'video_fas', 'visita_escola'];
      case 'contestado': return ['conversa_ct', 'calar', 'desculpas', 'responder', 'carta_aberta', 'treino_aberto'];
      default: return ['comemorar', 'escudo', 'organizada', 'autografos', 'responder', 'hino', 'video_fas', 'bastidores', 'visita_escola'];
    }
  }
  if (f === 'contestado') return ['calar', 'desculpas', 'responder', 'carta_aberta', 'video_fas'];
  if (f === 'idolo') return ['projeto', 'comemorar', 'autografos', 'video_fas', 'bastidores', 'visita_escola'];
  return ['comemorar', 'autografos', 'responder', 'video_fas', 'bastidores'];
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
      texto = ok ? 'Você mandou a torcida ficar quieta — e depois resolveu o jogo. Virou personalidade.' : 'O gesto para a arquibancada virou capa: "' + flex(ge(v), 'jogador', 'jogadora') + ' desafia a torcida". A diretoria pediu calma.';
      break;
    }
    case 'organizada': x.torcida = mudar(x.torcida, r.int(4, 8)); somarAoNome(v, 'esporte', 0.5); texto = 'Você passou na sede da organizada: foto com a bateria, camisa autografada na parede. Parte da imprensa criticou.'; break;
    case 'desculpas': { const antes = x.torcida; x.torcida = mudar(x.torcida, antes < 45 ? r.int(6, 11) : r.int(1, 3)); texto = antes < 45 ? 'O pedido de desculpas baixou a temperatura. Vão esperar para ver.' : 'Um pedido de desculpas sem crise para resolver soou estranho — mas não fez mal.'; break; }
    case 'autografos': x.torcida = mudar(x.torcida, r.int(2, 5)); v.mente.estresse = clamp(v.mente.estresse - 1); texto = 'Uma hora de fotos e autógrafos. Um menino chorou de emoção; o vídeo rodou.'; break;
    case 'apresentacao': x.torcida = mudar(x.torcida, r.int(5, 9)); texto = 'Você subiu a arquibancada com a camisa nova. A bateria tocou o hino, e um senhor te deu um tapinha: "agora é com você".'; break;
    case 'historia': x.torcida = mudar(x.torcida, r.int(3, 6)); texto = 'Na entrevista, você falou do ídolo dos anos de ouro e do título que a torcida ainda canta. O vídeo rodou nos grupos.'; break;
    case 'renovacao': {
      x.torcida = mudar(x.torcida, r.int(3, 6));
      v.fatos['torcida42_pediu_renovar'] = v.t;
      texto = '"Quero ficar." A frase virou faixa no jogo seguinte: "Renova já". A diretoria ligou para o seu empresário na segunda.';
      break;
    }
    case 'projeto': x.torcida = mudar(x.torcida, r.int(2, 4)); somarAoNome(v, 'esporte', 0.5); v.mente.felicidade = clamp(v.mente.felicidade + 2); texto = 'Uma tarde numa escolinha do bairro do clube. As crianças não acreditaram. A mãe de uma delas chorou.'; break;
    case 'conversa_ct': {
      const ok = r.chance(0.55);
      x.torcida = mudar(x.torcida, ok ? 8 : -4);
      texto = ok ? 'Você encarou a organizada no CT e falou olhando no olho. Saíram com um "vamos ver" — e, no jogo seguinte, cantaram o seu nome uma vez.' : 'A conversa no CT foi dura: ouviu o que não queria. Saiu de cabeça baixa, e a foto vazou.';
      break;
    }
    case 'calar': x.torcida = mudar(x.torcida, r.int(1, 4)); v.mente.estresse = clamp(v.mente.estresse - 3); texto = 'Você saiu das redes e cortou as entrevistas. O barulho baixou — agora falta o jogo.'; break;
    case 'treino_aberto': {
      const ruim = r.chance(0.22);
      x.torcida = mudar(x.torcida, ruim ? -2 : r.int(3, 6));
      texto = ruim ? 'Você abriu o treino e errou três passes seguidos na frente de quinhentas pessoas. Alguém gravou.' : rodizio53(v, 'torcida65_aberto', [
        'Cinco mil torcedores nas grades do CT: a bateria tocou do início ao fim e o técnico pediu mais ritmo no segundo tempo.',
        'Você terminou o treino e foi à grade. Uma criança entregou um desenho do seu gol.',
        'O treino aberto lotou a arquibancada. Uma faixa dizia: "aqui é a nossa casa".']);
      break;
    }
    case 'video_fas':
      x.torcida = mudar(x.torcida, r.int(2, 5)); v.mente.felicidade = clamp(v.mente.felicidade + 1);
      texto = rodizio53(v, 'torcida65_video', [
        'Você gravou vinte vídeos curtos para fãs. Um deles chorou na resposta e o clube repostou.',
        'Uma tarde respondendo vídeos de torcedores: o aniversário de uma avó, o pedido de casamento de um casal, uma criança que não quer ir à escola.',
        'Você respondeu um por um. O perfil do clube dobrou o engajamento no mês.']);
      break;
    case 'camisa_sorteio':
      x.torcida = mudar(x.torcida, r.int(4, 7)); somarAoNome(v, 'esporte', 0.4);
      texto = rodizio53(v, 'torcida65_sorteio', [
        'Você sorteou a camisa do último jogo entre os sócios. Uma senhora de 72 anos ganhou e foi à TV.',
        'O sorteio da camisa autografada parou as redes do clube por um dia. O vencedor era filho de um antigo roupeiro.',
        'Você mandou três camisas para sorteio. A torcida pediu mais — e a diretoria concordou.']);
      break;
    case 'visita_escola':
      x.torcida = mudar(x.torcida, r.int(2, 5)); v.mente.felicidade = clamp(v.mente.felicidade + 2);
      texto = rodizio53(v, 'torcida65_escola', [
        'Numa escola do bairro, as crianças fizeram um coro com o seu nome. Você aprendeu uma música nova.',
        'Você jogou uma pelada com uma turma do quinto ano. Perdeu, de propósito (um pouco).',
        'Uma professora disse que um menino calado falou pela primeira vez no dia em que você apareceu.']);
      break;
    case 'hino': {
      const bem = x.moral >= 50;
      x.torcida = mudar(x.torcida, bem ? r.int(3, 6) : r.int(0, 2));
      texto = bem ? 'Na entrada, você cantou o hino de peito aberto. A arquibancada respondeu mais alto do que o sistema de som.' : 'Você cantou o hino sem muita voz: o time vinha mal e a torcida sentiu.';
      break;
    }
    case 'bastidores': {
      const ok = r.chance(0.75);
      x.torcida = mudar(x.torcida, ok ? r.int(2, 4) : -3);
      texto = ok ? rodizio53(v, 'torcida65_basti', [
        'Você mostrou o dia: o café, o fisioterapeuta, o ônibus. A torcida adorou a parte da música desafinada.',
        'Um vídeo do vestiário, sem tática, só brincadeira. O clube pediu para repostar.']) : 'Uma câmera pegou um colega xingando o árbitro. O vídeo foi parar nos jornais e ' + flex(ge(v), 'você foi cobrado.', 'você foi cobrada.', 'você foi cobrade.');
      break;
    }
    case 'carta_aberta': {
      const ok = r.chance(0.6);
      x.torcida = mudar(x.torcida, ok ? r.int(4, 8) : -2);
      texto = ok ? 'A carta foi simples: "estou errando, estou trabalhando, e entendo a cobrança". Muitos torcedores compartilharam.' : 'A carta foi lida como desculpa e virou meme. A torcida pediu resultado em campo.';
      break;
    }
    case 'reencontro': x.torcida = mudar(x.torcida, r.int(5, 9)); texto = 'Na primeira entrada em campo, você foi até a arquibancada e bateu no peito. A torcida respondeu com a sua música antiga.'; break;
  }
  sincronizar42(x);
  return texto;
}
