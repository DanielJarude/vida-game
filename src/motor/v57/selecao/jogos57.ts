/**
 * VIDA 57 · fase 8: A COPA DO MUNDO E OS JOGOS OLÍMPICOS, JOGADOS. Antes, o torneio da seleção era uma conta só, com
 * uma linha na história ("caiu nas quartas"). Agora, quem é convocado em ano de Copa ou de Jogos joga o torneio fase a
 * fase: uma decisão antes de cada jogo ou de cada prova, a narração depois, os pênaltis com escolha, o banco que entra
 * ou não entra. O resultado jogado é o que vai para a história, para o palmarés e para a ficha (o mesmo registro de
 * `sistemas/selecao`). O que ficar sem jogar se resolve sozinho, pelo caminho mais comum, na virada do ano.
 *
 * O calendário é o real (`dados57/calendario57`): os anos sem Jogos, os boicotes, 2020 em 2021, o amadorismo e o limite
 * de idade do futebol olímpico, a Copa feminina desde 1991. O placar é o da vida jogada.
 */
import type { CarreiraEsportiva, Dominio, TrajetoriaNaSelecao, Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { flex, ge } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { nomeDoPais } from '../../mundo/registro';
import { marcar } from '../../sistemas/marcas';
import { premioDosJogos73 } from '../../sistemas/podio73';
import { registrarConquista } from '../../sistemas/palmares';
import { forcaDaSelecao, idDaSelecao, partidaDeCopa, torneioDeSelecoes } from '../../sistemas/competicoes';
import { TORNEIO_JOGADO57, paisEsportivo, representacaoDe, reguaDaSelecao57 } from '../../sistemas/selecao';
import { carreirasEsportivas } from '../../sistemas/esporte';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { BOICOTES57, OLIMPICO57, copaDoAno57, jogosDoAno57, podeNosJogos57, semCopa57, semJogos57 } from '../../dados57/calendario57';
import type { OpJogos57 } from '../ops57';

export type { OpJogos57 };
export interface Fase57 {
  id: string;
  nome: string;
  adversario?: string;
  /** A força de quem está do outro lado (seleções) ou o corte da fase (provas), na escala do placar mostrado. */
  corte: number;
  feito?: { escolha: string; texto: string; ok: boolean };
}
export interface Torneio57 {
  id: string;
  tipo: 'copa' | 'jogos';
  modalidade: Dominio;
  ano: number;
  /** O nome como vai para a história ("a Copa do Mundo", "os Jogos Olímpicos de Paris"). */
  nome: string;
  sede: string;
  pais: string;
  equipe: boolean;
  titular: boolean;
  /** O quanto se está acima da linha de convocação (pontos da régua). */
  margem: number;
  fases: Fase57[];
  i: number;
  pts: number;
  jogos: number;
  gols: number;
  /** O que a escolha anterior deixou para a fase seguinte (descanso, desgaste, a vaga no time). */
  proximo: number;
  /** Os pênaltis à espera do chute. */
  penaltis?: boolean;
  tAberto: number;
  fim?: { k: number; campanha: string; medalha?: 'ouro' | 'prata' | 'bronze'; texto: string };
}
export interface Jogos57 {
  torneio?: Torneio57;
  /** A volta para casa do último torneio: a festa, o aplauso ou a cobrança. */
  volta?: { ano: number; tipo: 'festa' | 'aplauso' | 'cobranca'; texto: string };
  /** O que não aconteceu e já foi dito (o ano sem Jogos, o boicote): para dizer uma vez só. */
  ditos: Record<string, true>;
}
const estado = (v: Vida): Jogos57 => (v.jogos57 ??= { ditos: {} });
export const jogos57De = (v: Vida) => v.jogos57;
export const torneioAberto57 = (v: Vida) => (v.jogos57?.torneio && !v.jogos57.torneio.fim ? v.jogos57.torneio : undefined);

const INDIVIDUAIS: Dominio[] = ['natacao', 'atletismo', 'lutas', 'tenis'];
const FASES_COPA = ['caiu na fase de grupos', 'caiu nas oitavas', 'caiu nas quartas', 'caiu na semifinal', 'perdeu a final', 'foi campeã'];
const POOL = ['BR', 'AR', 'DE', 'FR', 'IT', 'ES', 'GB', 'NL', 'PT', 'UY', 'US', 'MX', 'JP', 'KR', 'AU', 'CA', 'CL', 'CO', 'SE', 'RU', 'CN', 'NG', 'EG', 'ZA', 'PL', 'TR'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ abrir */

function montarFases(r: Rng, t: Pick<Torneio57, 'tipo' | 'equipe' | 'modalidade' | 'pais'>): Fase57[] {
  if (!t.equipe) {
    if (t.modalidade === 'tenis') return [
      { id: 'vila', nome: 'A vila olímpica', corte: 0 }, { id: 'r1', nome: 'A primeira rodada', corte: 40 }, { id: 'quartas', nome: 'As quartas de final', corte: 55 },
      { id: 'semi', nome: 'A semifinal', corte: 68 }, { id: 'final', nome: 'A final', corte: 80 }
    ];
    return [
      { id: 'seletiva', nome: 'A seletiva', corte: 30 }, { id: 'vila', nome: 'A vila olímpica', corte: 0 },
      { id: 'eliminatoria', nome: t.modalidade === 'lutas' ? 'As primeiras lutas' : 'A eliminatória', corte: 40 }, { id: 'semi', nome: 'A semifinal', corte: 60 }, { id: 'final', nome: 'A final', corte: 72 }
    ];
  }
  // Os adversários: três do grupo (mais fracos, em média) e os do mata-mata, cada vez mais fortes.
  const outros = POOL.filter(p => p !== t.pais).map(p => ({ p, f: forcaDaSelecao(p, t.modalidade) + r.normal() * 0.25 })).sort((a, b) => a.f - b.f);
  const pega = (de: number, ate: number) => { const fatia = outros.slice(Math.floor(outros.length * de), Math.max(Math.floor(outros.length * de) + 1, Math.floor(outros.length * ate))); const x = r.pick(fatia); outros.splice(outros.indexOf(x), 1); return x; };
  const jogo = (id: string, nome: string, de: number, ate: number): Fase57 => { const x = pega(de, ate); return { id, nome, adversario: nomeDoPais(x.p), corte: Math.round(x.f * 100) / 100 }; };
  const grupo = [jogo('g1', 'Primeiro jogo do grupo', 0, 0.45), jogo('g2', 'Segundo jogo do grupo', 0.2, 0.7), jogo('g3', 'Terceiro jogo do grupo', 0.35, 0.85)];
  const mata = t.tipo === 'copa'
    ? [jogo('oitavas', 'As oitavas de final', 0.4, 0.8), jogo('quartas', 'As quartas de final', 0.55, 0.9), jogo('semi', 'A semifinal', 0.7, 1), jogo('final', 'A final', 0.8, 1)]
    : [jogo('quartas', 'As quartas de final', 0.5, 0.85), jogo('semi', 'A semifinal', 0.65, 1), jogo('final', 'A final', 0.8, 1), jogo('bronze', 'A disputa do bronze', 0.6, 0.9)];
  return [...grupo, ...mata];
}

/** Abre o torneio para ser jogado. */
function abrir(v: Vida, e: CarreiraEsportiva, ano: number, tipo: 'copa' | 'jogos', nome: string, sede: string, titular: boolean, margem: number): void {
  const x = estado(v);
  const pais = e.selecao?.pais ?? paisEsportivo(v);
  const equipe = !INDIVIDUAIS.includes(e.modalidade);
  const base = { tipo, equipe, modalidade: e.modalidade, pais };
  x.torneio = { id: `${tipo}:${e.modalidade}:${ano}`, ...base, ano, nome, sede, titular, margem: Math.round(margem * 10) / 10, fases: montarFases(rngDe(v.id, 'jogos57_chave', e.modalidade, ano), base), i: 0, pts: 0, jogos: 0, gols: 0, proximo: 0, tAberto: v.t };
  escrever(v, { texto: tipo === 'copa' ? `Convocação para a Copa do Mundo de ${ano} (${sede}).`.replace('Convocação', flex(ge(v), 'Convocado', 'Convocada')) : `Vai aos Jogos Olímpicos de ${ano} (${sede}).`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
}

/** A carreira a que o torneio aberto pertence. */
const carreiraDo = (v: Vida, t: Torneio57) => carreirasEsportivas(v).find(c => c.modalidade === t.modalidade && c.selecao);

/* ------------------------------------------------------------------ as escolhas (ditas antes) */

export interface Escolha57 { id: string; r: string; e: string }
/** O que dá para decidir antes da fase que vem. O efeito de cada escolha, com o tamanho do risco, vai escrito. */
export function escolhasDaFase57(t: Torneio57): Escolha57[] {
  const f = t.fases[t.i];
  if (t.penaltis) return [
    { id: 'canto', r: 'Bater no canto', e: 'Três em quatro entram. Se entrar, a seleção fica mais perto de passar.' },
    { id: 'meio', r: 'Bater no meio, com força', e: 'Duas em três entram. Entrando, derruba a confiança do goleiro deles: vale mais.' },
    { id: 'outro', r: 'Deixar para outro batedor', e: 'A decisão fica com os colegas: metade para cada lado, um pouco a favor de quem é melhor.' }
  ];
  if (!t.equipe) {
    if (f.id === 'seletiva') return [
      { id: 'pico', r: 'Fazer a melhor marca já na seletiva', e: 'Garante a vaga. Chega aos Jogos um pouco gasto (3 pontos a menos na eliminatória).' },
      { id: 'segurar', r: 'Só classificar, guardando o melhor para os Jogos', e: 'Uma em cinco: fica fora dos Jogos por centésimos. Passando, chega inteiro (5 pontos a mais).' }
    ];
    if (f.id === 'vila') return [
      { id: 'descansar', r: 'Dormir cedo e seguir a rotina', e: 'Sem risco: 3 pontos a mais na primeira prova.' },
      { id: 'viver', r: 'Viver a vila: gente do mundo inteiro, a festa, as fotos', e: 'Faz bem a você. Uma em três: chega cansado (6 pontos a menos).' },
      { id: 'treinar', r: 'Treinar mais forte do que o plano', e: 'Três em quatro: 6 pontos a mais. Uma em quatro: sente a musculatura (10 pontos a menos).' }
    ];
    return [
      { id: 'plano', r: 'Seguir o plano do técnico', e: 'Sem risco a mais: vale o seu número, e o dia põe ou tira até uns 12 pontos.' },
      { id: 'tudo', r: 'Dar tudo agora', e: '8 pontos a mais nesta fase; 5 a menos na seguinte.' },
      ...(f.id === 'final' ? [] : [{ id: 'poupar', r: 'Passar gastando o mínimo', e: '6 pontos a menos nesta fase (pode não passar); 5 a mais na seguinte.' }])
    ];
  }
  if (t.titular) return [
    { id: 'time', r: 'Jogar para o time', e: 'Sem risco: a sua parte soma um pouco à força da seleção.' },
    { id: 'arriscar', r: 'Chamar o jogo', e: 'Metade das vezes decide a favor (soma muito); na outra metade, o erro pesa contra.' },
    { id: 'poupar', r: 'Jogar no limite do seguro, guardando a perna', e: 'Soma menos hoje; no próximo jogo, você chega inteiro e soma mais.' }
  ];
  return [
    { id: 'esperar', r: 'Esperar a chance no banco', e: 'Uma em três de entrar no segundo tempo.' },
    { id: 'pedir', r: 'Pedir para entrar', e: 'Metade de chance de entrar. Se o técnico não gostar, você fica mais longe do time no próximo jogo.' },
    { id: 'treino', r: 'Trabalhar quieto', e: 'Hoje não entra. No próximo jogo, quatro em dez de começar jogando.' }
  ];
}
/** O seu número e o corte da fase (para a tela dizer antes): seleção contra adversário, ou a sua marca contra o corte. */
export function numerosDaFase57(t: Torneio57): { seu: number; corte: number; unidade: string } {
  const f = t.fases[t.i];
  if (t.equipe) return { seu: Math.round(forcaDaSelecao(t.pais, t.modalidade) * 100) / 100, corte: f.corte, unidade: 'força da seleção' };
  return { seu: Math.round(clamp(25 + t.margem * 3.3 + t.proximo, 5, 95)), corte: f.corte, unidade: 'pontos' };
}

/* ------------------------------------------------------------------ jogar */

const placar = (r: Rng, x: 'v' | 'e' | 'd', d: Dominio): string => {
  if (d === 'volei') return x === 'v' ? r.pick(['3 a 0', '3 a 1', '3 a 2']) : r.pick(['0 a 3', '1 a 3', '2 a 3']);
  if (d === 'basquete') { const a = r.int(68, 96), dif = r.int(2, 18); return x === 'v' ? `${a + dif} a ${a}` : `${a} a ${a + dif}`; }
  return x === 'v' ? r.pick(['1 a 0', '2 a 1', '2 a 0', '3 a 1']) : x === 'e' ? r.pick(['0 a 0', '1 a 1', '2 a 2']) : r.pick(['0 a 1', '1 a 2', '0 a 2']);
};

function jogarEquipe(v: Vida, t: Torneio57, escolha: string, r: Rng): string {
  const f = t.fases[t.i];
  const grupo = f.id.startsWith('g');
  let extra = t.proximo, jogou = t.titular, nota = '';
  t.proximo = 0;
  if (t.titular) {
    if (escolha === 'arriscar') { if (r.chance(0.5)) { extra += 0.35; nota = 'Você chamou o jogo, e deu certo.'; } else { extra -= 0.15; nota = 'Você chamou o jogo e errou onde não podia.'; } }
    else if (escolha === 'poupar') { extra -= 0.03; t.proximo = 0.14; nota = 'Você jogou o necessário.'; }
    else { extra += 0.1; nota = 'Você jogou para o time.'; }
  } else if (escolha === 'pedir') {
    if (r.chance(0.5)) { jogou = true; extra += 0.06; nota = 'Você pediu para entrar, e o técnico pôs.'; } else { t.proximo = -0.05; nota = 'Você pediu para entrar. O técnico olhou e não respondeu.'; }
  } else if (escolha === 'treino') { if (r.chance(0.4)) { t.titular = true; nota = 'Você ficou no banco o jogo todo. No treino seguinte, o colete de titular era seu.'; } else nota = 'Você ficou no banco o jogo todo, e treinou depois que o estádio esvaziou.'; }
  else if (r.chance(0.33)) { jogou = true; extra += 0.04; nota = 'Você entrou no segundo tempo.'; } else nota = 'Você ficou no banco.';
  // O vôlei e o basquete não têm empate.
  let x = partidaDeCopa(r, forcaDaSelecao(t.pais, t.modalidade) + extra - f.corte);
  if (x === 'e' && t.modalidade !== 'futebol') x = r.chance(0.5) ? 'v' : 'd';
  if (jogou) t.jogos++;
  const p = placar(r, x, t.modalidade);
  let gol = '';
  if (jogou && t.modalidade === 'futebol' && x !== 'd' && r.chance(escolha === 'arriscar' ? 0.4 : 0.2)) { t.gols++; gol = ' Um dos gols foi seu.'; }
  const contra = `contra ${f.adversario}`;
  if (grupo) {
    t.pts += x === 'v' ? 3 : x === 'e' ? 1 : 0;
    const base = `${x === 'v' ? 'Vitória' : x === 'e' ? 'Empate' : 'Derrota'} ${contra}: ${p}. ${nota}${gol}`;
    f.feito = { escolha, texto: base, ok: x !== 'd' };
    if (f.id !== 'g3') { t.i++; return base; }
    const passa = t.pts >= 4 || (t.pts === 3 && r.chance(0.5));
    if (!passa) return encerrar(v, t, 0, `${base} Com ${t.pts} ${t.pts === 1 ? 'ponto' : 'pontos'}, a seleção ficou na fase de grupos.`);
    t.i++;
    return `${base} Com ${t.pts} pontos, a seleção passou de fase${t.pts === 3 ? ', pelo saldo dos outros jogos' : ''}.`;
  }
  if (x === 'e') {
    f.feito = { escolha, texto: `Empate ${contra}: ${p}. ${nota}`, ok: true };
    if (jogou) { t.penaltis = true; return `Empate ${contra}: ${p}, e nada mudou na prorrogação. ${nota} Vai para os pênaltis, e você está na lista dos batedores.`; }
    return decidirPenaltis(v, t, r, 0, `Empate ${contra}: ${p}. ${nota} Nos pênaltis, do banco, você só pôde olhar.`);
  }
  f.feito = { escolha, texto: `${x === 'v' ? 'Vitória' : 'Derrota'} ${contra}: ${p}. ${nota}${gol}`, ok: x === 'v' };
  return avancarMataMata(v, t, x === 'v', f.feito.texto);
}

function decidirPenaltis(v: Vida, t: Torneio57, r: Rng, bonus: number, antes: string): string {
  const f = t.fases[t.i];
  const passou = r.chance(clamp(0.5 + (forcaDaSelecao(t.pais, t.modalidade) - f.corte) * 0.05 + bonus, 0.2, 0.85));
  t.penaltis = undefined;
  const texto = `${antes} ${passou ? 'A seleção passou nos pênaltis.' : 'A seleção caiu nos pênaltis.'}`;
  f.feito = { escolha: f.feito?.escolha ?? '', texto, ok: passou };
  return avancarMataMata(v, t, passou, texto);
}

function avancarMataMata(v: Vida, t: Torneio57, passou: boolean, texto: string): string {
  const f = t.fases[t.i];
  if (t.tipo === 'copa') {
    const k = ['oitavas', 'quartas', 'semi', 'final'].indexOf(f.id) + 1;
    if (!passou) return encerrar(v, t, k, texto);
    if (f.id === 'final') return encerrar(v, t, 5, texto);
    t.i++;
    return `${texto} A seleção segue.`;
  }
  // Os Jogos: quem perde a semifinal disputa o bronze.
  if (f.id === 'quartas') { if (!passou) return encerrar(v, t, 2, texto); t.i++; return `${texto} A seleção está na semifinal, a um jogo da medalha.`; }
  if (f.id === 'semi') { if (passou) { t.i++; return `${texto} A seleção está na final: a medalha está garantida.`; } t.i = t.fases.findIndex(q => q.id === 'bronze'); return `${texto} Resta a disputa do bronze.`; }
  if (f.id === 'final') return encerrar(v, t, passou ? 5 : 4, texto, passou ? 'ouro' : 'prata');
  return encerrar(v, t, 3, texto, passou ? 'bronze' : undefined);
}

function jogarProva(v: Vida, t: Torneio57, escolha: string, r: Rng): string {
  const f = t.fases[t.i];
  if (f.id === 'seletiva') {
    if (escolha === 'segurar' && r.chance(0.2)) { f.feito = { escolha, texto: 'Você guardou demais: ficou fora dos Jogos por centésimos.', ok: false }; return encerrar(v, t, -1, f.feito.texto); }
    t.proximo = escolha === 'segurar' ? 5 : -3;
    f.feito = { escolha, texto: escolha === 'segurar' ? 'Você classificou sem mostrar tudo. A vaga é sua.' : 'A melhor marca do ano saiu na seletiva. A vaga é sua.', ok: true };
    t.i++; return f.feito.texto;
  }
  if (f.id === 'vila') {
    let texto = 'Você manteve a rotina: comida de sempre, quarto escuro, despertador.';
    if (escolha === 'viver') { v.mente.felicidade = clamp(v.mente.felicidade + 6); if (r.chance(0.33)) { t.proximo -= 6; texto = 'Você viveu a vila inteira, e dormiu pouco. As pernas sentiram.'; } else texto = 'Você trocou broches, tirou fotos e conheceu gente de quarenta países. E dormiu o bastante.'; }
    else if (escolha === 'treinar') { if (r.chance(0.25)) { t.proximo -= 10; texto = 'O treino a mais cobrou: uma fisgada dois dias antes da prova.'; } else { t.proximo += 6; texto = 'O treino a mais encaixou. Você nunca esteve tão bem.'; } }
    else t.proximo += 3;
    f.feito = { escolha, texto, ok: true };
    t.i++; return texto;
  }
  const base = clamp(25 + t.margem * 3.3 + t.proximo, 5, 95);
  t.proximo = escolha === 'tudo' ? -5 : escolha === 'poupar' ? 5 : 0;
  const marca = Math.round(base + (escolha === 'tudo' ? 8 : escolha === 'poupar' ? -6 : 0) + r.normal() * 8);
  t.jogos++;
  const numero = `Você fez ${marca}; o corte era ${f.corte}.`;
  if (f.id !== 'final') {
    const passou = marca >= f.corte;
    f.feito = { escolha, texto: `${f.nome}: ${numero} ${passou ? 'Passou.' : 'Não passou.'}`, ok: passou };
    if (!passou) return encerrar(v, t, f.id === 'semi' || f.id === 'quartas' ? 1 : 0, f.feito.texto);
    t.i++; return f.feito.texto;
  }
  // A final: o ouro pede 88, a prata 80, o bronze 72 (no tênis, a final é o jogo do ouro: quem perde fica com a prata).
  const medalha = t.modalidade === 'tenis' ? (marca >= f.corte ? 'ouro' : 'prata') : marca >= 88 ? 'ouro' : marca >= 80 ? 'prata' : marca >= f.corte ? 'bronze' : undefined;
  f.feito = { escolha, texto: `A final: ${t.modalidade === 'tenis' ? `você fez ${marca}; para vencer, ${f.corte}.` : `você fez ${marca}. O ouro pedia 88, a prata 80, o bronze ${f.corte}.`}`, ok: !!medalha };
  return encerrar(v, t, medalha === 'ouro' ? 5 : medalha === 'prata' ? 4 : medalha === 'bronze' ? 3 : 2, f.feito.texto, medalha);
}

/* ------------------------------------------------------------------ o fim: a história, o palmarés, a volta */

function encerrar(v: Vida, t: Torneio57, k: number, antes: string, medalha?: 'ouro' | 'prata' | 'bronze'): string {
  const x = estado(v), e = carreiraDo(v, t), g = ge(v);
  const nac = representacaoDe(v, t.modalidade);
  const pela = nac.naSelecao.replace(/^na /, 'pela ').replace(/^no /, 'pelo ');
  let campanha: string, texto: string;
  if (t.tipo === 'jogos' && (medalha || !t.equipe)) {
    campanha = medalha ? `medalha de ${medalha}` : k < 0 ? 'ficou fora na seletiva' : ['eliminação nas eliminatórias', 'semifinal', 'final'][Math.min(2, k)];
    texto = medalha ? `Medalha de ${medalha} n${t.nome}, ${pela}.` : k < 0 ? `Ficou fora d${t.nome} na seletiva.` : `Disputou ${t.nome} ${pela}: ${campanha}.`;
  } else {
    campanha = FASES_COPA[k];
    texto = k === 5 ? `${flex(g, 'Campeão', 'Campeã', 'Campeão')} ${t.nome.replace(/^a /, 'da ').replace(/^os /, 'dos ')} de ${t.ano} com ${nac.selecao}${t.titular ? `, ${flex(g, 'titular', 'titular')}` : ', no grupo'}.` : `Disputou ${t.nome} de ${t.ano} com ${nac.selecao}${t.titular ? ', como titular' : ''}: a seleção ${campanha}.`;
  }
  t.fim = { k, campanha, ...(medalha ? { medalha } : {}), texto };
  const bom = !!medalha || k === 5;
  if (e?.selecao) {
    const sel: TrajetoriaNaSelecao = e.selecao;
    sel.torneios.push({ ano: t.ano, nome: t.nome, campanha, jogos: t.jogos });
    sel.jogos += t.jogos; sel.gols += t.gols;
    if (medalha) sel.medalhas = (sel.medalhas ?? 0) + 1;
    e.reputacao = clamp((e.reputacao ?? 30) + (k === 5 ? 4 : bom ? 2 : 0));
  }
  // VIDA 59: o torneio resolvido depois (na virada, ou quando a convocação seguinte chega) entra na história no ano em
  // que foi disputado. Antes, a Copa de 2046 aparecia na linha de 2047 ou 2048.
  escrever(v, { texto, relevancia: bom || t.tipo === 'copa' ? 'marco' : 'biografia', tema: 'trabalho', tom: bom ? 'bom' : k >= 3 ? undefined : 'ruim', ...(anoDe(v.t) !== t.ano ? { t: t.tAberto } : {}) });
  const id = t.tipo === 'copa' ? torneioDeSelecoes(t.pais, t.ano) ?? idDaSelecao('mundial') : undefined;
  registrarConquista(v, { tipo: 'selecao', modalidade: t.modalidade, ano: t.ano, competicao: t.nome, ...(id ? { competicaoId: id } : {}), papel: t.titular || !t.equipe ? 'protagonista' : 'elenco', texto: medalha ? `Medalha de ${medalha} — ${t.nome.replace(/^os /, '')}` : k === 5 ? `${flex(g, 'Campeão', 'Campeã', 'Campeão')} ${t.nome.replace(/^a /, 'da ').replace(/^os /, 'dos ')}` : `${cap(t.nome)}: ${t.equipe ? `a seleção ${campanha}` : campanha}` });
  if (bom) marcar(v, 'conquista', texto, 3, { dominio: t.modalidade });
  // A volta para casa: contra o que se esperava do país (ou do atleta).
  const esperado = t.equipe ? (forcaDaSelecao(t.pais, t.modalidade) >= 3.6 ? 3 : forcaDaSelecao(t.pais, t.modalidade) >= 3 ? 2 : 1) : t.margem >= 12 ? 2 : 1;
  const tipo: 'festa' | 'aplauso' | 'cobranca' = bom || k > esperado ? 'festa' : k < esperado ? 'cobranca' : 'aplauso';
  const nota = v.notoriedade;
  if (tipo === 'festa') { v.mente.felicidade = clamp(v.mente.felicidade + 8); if (nota) { nota.valor = clamp(nota.valor + (k === 5 || medalha === 'ouro' ? 10 : 5)); nota.pico = Math.max(nota.pico, nota.valor); } }
  else if (tipo === 'cobranca') { v.mente.felicidade = clamp(v.mente.felicidade - 6); v.mente.estresse = clamp(v.mente.estresse + 8); if (nota) nota.valor = clamp(nota.valor + 1); if (e) e.reputacao = clamp((e.reputacao ?? 30) - 1); }
  else v.mente.felicidade = clamp(v.mente.felicidade + 2);
  const volta = tipo === 'festa' ? 'Na volta, a rua de casa estava enfeitada, e teve carro de bombeiro.' : tipo === 'cobranca' ? 'Na volta, o aeroporto tinha torcida cobrando, e o muro do clube amanheceu pichado.' : 'Na volta, a família no aeroporto e alguns aplausos no saguão.';
  x.volta = { ano: anoDe(v.t), tipo, texto: volta };
  // VIDA 73: a medalha dos Jogos tem o prêmio do comitê (o ouro, a prata e o bronze), e a tela diz onde ela ficou.
  const premio = medalha ? ` A medalha está na sua galeria.${premioDosJogos73(v, t.ano, medalha === 'ouro' ? 1 : medalha === 'prata' ? 2 : 3, t.pais, t.equipe)}` : '';
  return `${antes} ${texto}${premio} ${volta}`;
}

export function dispJogos57(v: Vida, o: OpJogos57): Veredito {
  const t = torneioAberto57(v);
  if (!t) return bloqueio('impossivel', 'Não há torneio em andamento.');
  return escolhasDaFase57(t).some(x => x.id === o.escolha) ? PERMITIDO : bloqueio('impossivel', 'Essa escolha não existe nesta fase.');
}
export function fazerJogos57(v: Vida, o: OpJogos57): string {
  const t = torneioAberto57(v)!;
  const r = rngDe(v.id, 'jogos57', t.id, t.i, t.penaltis ? 'p' : 'j');
  if (t.penaltis) {
    if (o.escolha === 'outro') return decidirPenaltis(v, t, r, 0, 'Você deixou a cobrança para outro.');
    const entrou = r.chance(o.escolha === 'canto' ? 0.75 : 0.67);
    return decidirPenaltis(v, t, r, entrou ? (o.escolha === 'meio' ? 0.18 : 0.12) : -0.15, entrou ? (o.escolha === 'meio' ? 'Você bateu no meio, forte, e o goleiro já tinha caído.' : 'Você bateu no canto, e a bola entrou.') : (o.escolha === 'meio' ? 'Você bateu no meio, e o goleiro ficou.' : 'Você bateu no canto, e o goleiro buscou.'));
  }
  return t.equipe ? jogarEquipe(v, t, o.escolha, r) : jogarProva(v, t, o.escolha, r);
}
/** Joga o que falta pelo caminho mais comum (a primeira escolha de cada fase). */
export function simularOResto57(v: Vida): void {
  for (let n = 0; n < 20; n++) { const t = torneioAberto57(v); if (!t) return; fazerJogos57(v, { o: 'jogos57', escolha: escolhasDaFase57(t)[t.penaltis ? 2 : 0].id }); }
}

/* ------------------------------------------------------------------ o calendário na convocação */

function dizerUmaVez(v: Vida, chave: string, texto: string): void {
  const x = estado(v);
  if (x.ditos[chave]) return;
  x.ditos[chave] = true;
  escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
}

/** Chamado por `sistemas/selecao` quando a convocação do ano sai: abre a Copa ou os Jogos, se é ano deles. */
function aoConvocar(v: Vida, e: CarreiraEsportiva, ano: number, titular: boolean, margem: number): { pular: boolean } | undefined {
  const d = e.modalidade, feminino = v.eu.genero === 'feminino';
  const pais = e.selecao?.pais ?? paisEsportivo(v);
  if (torneioAberto57(v)) simularOResto57(v);
  if (d === 'futebol') {
    const copa = copaDoAno57(ano, feminino);
    if (copa) { abrir(v, e, ano, 'copa', 'a Copa do Mundo', copa.onde, titular, margem); return { pular: true }; }
    // No ano em que o calendário do jogo esperava a Copa e ela não existiu (a guerra; a Copa feminina antes de 1991).
    if (ano % 4 === 2) {
      if (!feminino && semCopa57(ano)) dizerUmaVez(v, `copa${ano}`, `Não houve Copa do Mundo em ${ano}: ${semCopa57(ano)}.`);
      if (feminino || semCopa57(ano) || ano < 1930) return { pular: true };
    }
  }
  if (!OLIMPICO57[d]) return undefined;
  const generico = ano % 4 === 0 && d !== 'futebol' && d !== 'tenis';
  const j = jogosDoAno57(ano);
  if (!j) {
    if (generico && semJogos57(ano)) { dizerUmaVez(v, `jogos${ano}`, `Não houve Jogos Olímpicos em ${ano}: ${semJogos57(ano)}.`); return { pular: true }; }
    return undefined;
  }
  // VIDA 73: quem já disputou estes Jogos na agenda do ano não os disputa de novo.
  if (e.selecao?.torneios.some(q => q.agenda73 && q.ano === ano && /Jogos Olímpicos/.test(q.nome))) return { pular: generico };
  const jaCopa = !!e.selecao?.torneios.some(x => x.nome.startsWith('a Copa do Mundo'));
  const pode = podeNosJogos57(d, ano, feminino, pais, idade(v), jaCopa);
  if (!pode.ok) {
    if (BOICOTES57[ano]?.paises.includes(pais)) dizerUmaVez(v, `boicote${ano}`, `Ficou fora dos Jogos Olímpicos de ${j.edicao}: ${BOICOTES57[ano].motivo}.`);
    return generico ? { pular: true } : undefined;
  }
  // O futebol olímpico masculino, de 1996 em diante: até 23 anos, ou como um dos três mais velhos (só quem é titular).
  if (d === 'futebol' && !feminino && ano >= 1996 && idade(v) > 23 && !titular) return undefined;
  abrir(v, e, ano, 'jogos', `os Jogos Olímpicos de ${j.cidade}`, `${j.cidade}, ${j.onde}`, titular, margem);
  return generico ? { pular: true } : undefined;
}

/* ------------------------------------------------------------------ o ciclo e a pré-lista (para a tela) */

export interface AnoDoCiclo57 { ano: number; oque: string; grande: boolean; agora: boolean }
/** Os quatro anos à frente: o que cada um traz para esta carreira (a Copa, os Jogos, o continental, as eliminatórias). */
export function ciclo57(v: Vida, e: CarreiraEsportiva): AnoDoCiclo57[] {
  const agora = anoDe(v.t), feminino = v.eu.genero === 'feminino', d = e.modalidade;
  return [0, 1, 2, 3].map(k => {
    const ano = agora + k;
    const copa = d === 'futebol' ? copaDoAno57(ano, feminino) : undefined;
    const j = OLIMPICO57[d] ? jogosDoAno57(ano) : undefined;
    const partes: string[] = [];
    if (copa) partes.push(`a Copa do Mundo (${copa.onde})`);
    if (j) partes.push(`os Jogos Olímpicos de ${j.cidade}${d === 'futebol' && !feminino ? ' (até 23 anos)' : ''}`);
    if (d !== 'futebol' && semJogos57(ano)) partes.push(`sem Jogos (${semJogos57(ano)})`);
    if (!partes.length) partes.push(d === 'futebol' ? (ano % 4 === 0 ? 'o torneio continental' : 'eliminatórias e amistosos') : (ano % 2 === 1 ? 'o campeonato mundial' : 'as seletivas e o índice'));
    return { ano, oque: partes.join(' e '), grande: !!copa || !!j, agora: k === 0 };
  });
}

export interface NomeDaLista57 { nome: string; numero: number; voce: boolean; dentro: boolean }
/** A pré-lista: os concorrentes da sua vaga, com o número de cada um contra o seu, e a linha de corte. */
export function preLista57(v: Vida, e: CarreiraEsportiva): { nomes: NomeDaLista57[]; corte: number; vagas: number } | undefined {
  const regua = reguaDaSelecao57(v, e);
  if (!regua || !e.selecao) return undefined;
  const r = rngDe(v.id, 'prelista57', e.modalidade, anoDe(v.t));
  const vagas = 3;
  const rival = e.selecao.rival53?.nome;
  const base = ['Almeida', 'Castro', 'Duarte', 'Ferraz', 'Lacerda', 'Moura', 'Nogueira', 'Pacheco', 'Queiroz', 'Teles'];
  const outros = [9, 5, 1, -2, -6].map((dif, k) => ({ nome: k === 2 && rival ? rival : r.pick(base.filter(n => n !== rival)) + ' ' + String.fromCharCode(65 + r.int(0, 25)) + '.', numero: Math.round(regua.convocacao + dif + r.normal() * 1.5), voce: false }));
  const todos = [...outros, { nome: v.eu.nome, numero: Math.round(regua.olhar), voce: true }].sort((a, b) => b.numero - a.numero);
  return { nomes: todos.map((x, k) => ({ ...x, dentro: k < vagas })), corte: Math.round(regua.convocacao), vagas };
}

TORNEIO_JOGADO57.aoConvocar = aoConvocar;
registrarExtra38(['jogos57'], dispJogos57 as never, fazerJogos57 as never);
// O torneio que ficou sem jogar se resolve na virada do ano seguinte, pelo caminho mais comum.
registrarGanchoDoAno39(v => { const t = torneioAberto57(v); if (t && v.t - t.tAberto >= 10) simularOResto57(v); });
