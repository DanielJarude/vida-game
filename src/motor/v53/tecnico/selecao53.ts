/**
 * VIDA 53 · Fase 2.2 — O TÉCNICO DE SELEÇÃO (modelo Temporada em ciclo de quatro anos + Grupo + Mesa).
 *
 *   o ciclo        renovação (o ano depois da Copa) → eliminatórias → a reta da vaga → a Copa (e, no meio, o torneio
 *                  continental). Cada ano tem os seus jogos que decidem, com o plano escolhido antes da bola rolar.
 *   a convocação   uma lista de verdade: nome, posição, clube, idade, a bola e a forma do ano. Quem fica de fora com a
 *                  forma lá em cima vira cobrança da imprensa ("por que não chamou fulano?").
 *   a mesa         a federação, a imprensa, o craque insatisfeito, o veterano que quer a última Copa, o clube que não
 *                  libera, o calendário. Cada escolha mostra o efeito antes.
 *   o peso         o técnico entra na campanha perto do que pesa um técnico de clube: o trabalho, o vestiário, a lista
 *                  e os jogos do ano (antes, cerca de 1/10 da força do país).
 *
 * O ano fecha no motor de sempre (`tecnico.jogarAnoDeSelecao`), que lê este módulo pelos ganchos `GANCHOS_SELECAO53`.
 */
import type { PassagemDeTecnico, Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever } from '../../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { habilidade } from '../../sistemas/frentes';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { GANCHOS_SELECAO53, OCUPACAO_TECNICO, passagemAtual, trabalhoDoTecnico } from '../../sistemas/tecnico';
import { confederacaoDe, forcaDaSelecao, torneioDeSelecoes, aCompeticaoId } from '../../sistemas/competicoes';
import { aSelecao, clubesDoPais, nomeDaSelecao } from '../../dados/clubes';
import { nacionalidadesDaVida } from '../../mundo/vida';
import { temPerfil } from '../../mundo/registro';
import { anoQueFecha42, anoTemporada42, mudar, nome42, sigmoide } from '../../v42/comum42';
import { rodizio53, sortear53 } from '../vistos53';
import type { CasoSel53, Convocavel53, FaseSel53, JogoSel53, PosicaoSel53, SelTec53 } from './tiposSel53';

/* ------------------------------------------------------------------ quem está no banco da seleção */

export function tecnicoDeSelecao53(v: Vida): PassagemDeTecnico | undefined {
  const p = passagemAtual(v);
  if (!p || !p.selecao || v.trabalho.atual?.ocupacaoId !== OCUPACAO_TECNICO || v.caminhos.tecnico?.tFim !== undefined) return undefined;
  return p;
}

const PAISES53 = ['BR', 'AR', 'UY', 'CL', 'CO', 'PE', 'ES', 'IT', 'GB', 'DE', 'FR', 'PT', 'MX', 'US', 'CA', 'CR', 'MA', 'ZA', 'NG', 'JP', 'KR', 'AU', 'AO', 'KE', 'CN', 'NZ', 'SA', 'AE', 'QA', 'IL', 'TR', 'IR', 'IQ', 'EG', 'NL', 'BE', 'PL', 'UA', 'RU', 'GR', 'HR', 'CH', 'SE', 'NO', 'PY', 'EC', 'BO', 'JM', 'SN', 'GH', 'CI', 'CM', 'SG', 'ID', 'TH', 'PH', 'PK', 'DK', 'IE', 'AT', 'CZ', 'RS', 'MZ', 'CV', 'DZ', 'ET', 'VN', 'MY', 'PA'];
const VITRINE53 = ['ES', 'GB', 'IT', 'DE', 'FR'];
export const POS_SEL53: Record<PosicaoSel53, string> = { goleiro: 'goleiro', defesa: 'defensor', meio: 'meio-campo', ataque: 'atacante' };

/** A fase do ciclo no ano: o calendário de sempre (a Copa nos anos 4k+2; o continental nos 4k). */
export function faseDoAno53(pais: string, ano: number): FaseSel53 {
  const t = torneioDeSelecoes(pais, ano);
  if (t === 'sel:mundial') return 'copa';
  if (t) return 'continental';
  return ano % 4 === 1 ? 'decisao' : ano % 4 === 3 ? 'renovacao' : 'eliminatorias';
}
export const NOME_FASE53: Record<FaseSel53, string> = {
  renovacao: 'A renovação (o ano depois da Copa)',
  eliminatorias: 'As eliminatórias',
  decisao: 'A reta da vaga',
  continental: 'O torneio continental',
  copa: 'A Copa do Mundo'
};
export const SOBRE_FASE53: Record<FaseSel53, string> = {
  renovacao: 'O ano de testar: amistosos, nomes novos, a despedida dos veteranos. Perder aqui custa pouco; acertar o grupo vale o ciclo.',
  eliminatorias: 'Os pontos começam a contar. Cada jogo soma para a vaga, e a imprensa já faz a conta.',
  decisao: 'O ano que decide a vaga na Copa. Ficar fora é o fim de quase todo técnico.',
  continental: 'O torneio do continente: a estreia e o jogo que decide o grupo são seus; o mata-mata vem com o grupo que você montou.',
  copa: 'A Copa. A estreia e o jogo que decide o grupo são seus; depois, o mata-mata, com a lista que você levou.'
};

/* ------------------------------------------------------------------ o grupo */

const POSICOES53: PosicaoSel53[] = ['goleiro', 'goleiro', 'goleiro', ...Array(10).fill('defesa'), ...Array(9).fill('meio'), ...Array(8).fill('ataque')];

function clubeDoConvocado(r: Rng, pais: string, bola: number): string {
  const fora = VITRINE53.includes(pais) ? 0 : clamp((bola - 70) / 25, 0, 0.75);
  const de = r.chance(fora) ? r.pick(VITRINE53) : pais;
  const cs = clubesDoPais(de).filter(c => (bola >= 80 ? c.porte === 'grande' : c.porte !== 'regional'));
  if (cs.length) return r.pick(cs).nome;
  const outros = clubesDoPais(pais);
  return outros.length ? r.pick(outros).nome : de === pais ? 'um clube do país' : 'um clube da Europa';
}

function convocavel(v: Vida, x: { pais: string; desde: number }, k: number, posicao: PosicaoSel53, idade: number, ajuste = 0): Convocavel53 {
  const r = rngDe(v.id, 'sel53_jog', x.desde, k);
  const base = 60 + forcaDaSelecao(x.pais) * 6;
  const bola = Math.round(clamp(base + ajuste + r.normal() * 4, 45, 95));
  return { id: `s53_${x.desde}_${k}`, nome: nome42(v, `sel53_${x.desde}_${k}`, idade, 'masculino'), posicao, clube: clubeDoConvocado(r, x.pais, bola), idade, bola, forma: Math.round(clamp(55 + r.normal() * 14, 20, 95)), relacao: 50 };
}

function grupoInicial53(v: Vida, x: { pais: string; desde: number }): Convocavel53[] {
  const r = rngDe(v.id, 'sel53_grupo', x.desde);
  const out = POSICOES53.map((pos, k) => convocavel(v, x, k, pos, r.int(21, 32), k % 3 === 0 ? 2 : 0));
  const linha = out.filter(a => a.posicao !== 'goleiro');
  const craque = [...linha].sort((a, b) => b.bola - a.bola)[0];
  craque.papel = 'o craque'; craque.bola = Math.min(97, craque.bola + 5); craque.idade = r.int(25, 29);
  const vet = out.find(a => a !== craque && a.posicao !== 'goleiro')!;
  vet.papel = 'o veterano'; vet.idade = r.int(33, 35);
  const ins = [...linha].filter(a => !a.papel).sort((a, b) => b.bola - a.bola)[4];
  if (ins) ins.papel = 'o insatisfeito';
  const pro = out.find(a => !a.papel && a.posicao === 'ataque' && a !== ins) ?? out[out.length - 1];
  pro.papel = 'a promessa'; pro.idade = r.int(18, 20); pro.bola = Math.max(50, pro.bola - 4);
  return out;
}

/** O valor do jogador no ano (a bola pesa mais; a forma diz o momento). */
export const valorSel53 = (a: Convocavel53) => a.bola * 0.7 + a.forma * 0.3;
const vivos = (x: SelTec53) => x.pool.filter(a => a.saiu === undefined);
const FORMACAO53: Record<PosicaoSel53, number> = { goleiro: 1, defesa: 4, meio: 3, ataque: 3 };

function onze(xs: Convocavel53[]): Convocavel53[] {
  const out: Convocavel53[] = [];
  for (const pos of Object.keys(FORMACAO53) as PosicaoSel53[]) out.push(...xs.filter(a => a.posicao === pos).sort((a, b) => valorSel53(b) - valorSel53(a)).slice(0, FORMACAO53[pos]));
  return out;
}
const media = (xs: Convocavel53[]) => (xs.length ? xs.reduce((s, a) => s + valorSel53(a), 0) / xs.length : 0);

/** A lista que a comissão monta sozinha: os melhores do ano, com as vagas por posição (3 goleiros, 8 defensores…). */
export function listaPelaForma53(x: SelTec53): string[] {
  const quer: Record<PosicaoSel53, number> = { goleiro: 3, defesa: 8, meio: 7, ataque: 5 };
  const out: string[] = [];
  for (const pos of Object.keys(quer) as PosicaoSel53[]) out.push(...vivos(x).filter(a => a.posicao === pos).sort((a, b) => valorSel53(b) - valorSel53(a)).slice(0, quer[pos]).map(a => a.id));
  return out;
}

export const naLista53 = (x: SelTec53) => x.lista.map(id => x.pool.find(a => a.id === id)).filter((a): a is Convocavel53 => !!a && a.saiu === undefined);

/**
 * O quanto a lista rende contra a melhor possível (0 = a melhor; negativo = deixou gente melhor de fora). Em força de
 * seleção: uma lista muito pior que a ideal custa até ~0,6.
 */
export function qualidadeDaLista53(x: SelTec53): number {
  const l = naLista53(x);
  if (l.length < 11) return -0.6;
  const q = (media(onze(l)) - media(onze(vivos(x)))) / 8;
  const semGoleiro = !l.some(a => a.posicao === 'goleiro');
  return Math.round(clamp(q - (semGoleiro ? 0.5 : 0), -0.6, 0) * 100) / 100;
}

/** O nome que a imprensa cobra: o de fora com a forma mais alta, se ele é claramente melhor que alguém da lista. */
export function cobradoDaVez53(x: SelTec53): Convocavel53 | undefined {
  const l = naLista53(x);
  const ids = new Set(l.map(a => a.id));
  const pior = Math.min(...l.map(valorSel53));
  return vivos(x).filter(a => !ids.has(a.id) && a.forma >= 70 && valorSel53(a) >= pior + 4).sort((a, b) => b.forma - a.forma)[0];
}

/* ------------------------------------------------------------------ o estado */

export function sel53De(v: Vida, ano = anoTemporada42(v)): SelTec53 | undefined {
  const p = tecnicoDeSelecao53(v);
  if (!p) return undefined;
  const pais = nacionalidadesDaVida(v)[0];
  if (!v.selTec53 || v.selTec53.desde !== p.desde) {
    const base = { pais, desde: p.desde };
    const x: SelTec53 = { desde: p.desde, pais, ano: 0, fase: faseDoAno53(pais, ano), pool: grupoInicial53(v, base), lista: [], jogos: [], casos: [], imprensa: 40, feitas: {}, livro: v.selTec53?.livro ?? [] };
    x.lista = listaPelaForma53(x);
    v.selTec53 = x;
  }
  const x = v.selTec53;
  if (x.ano !== ano) abrirAno53(v, p, x, ano);
  return x;
}

/** A força da sua seleção no ano (o país, o trabalho, o vestiário e a lista) — a mesma conta da campanha. */
export function extraDoTecnico53(v: Vida, p: PassagemDeTecnico, x: SelTec53): number {
  return trabalhoDoTecnico(v) * 0.3 + (p.vestiario - 50) / 40 + qualidadeDaLista53(x);
}

function adversarios53(pais: string, mesmo: boolean): string[] {
  const conf = confederacaoDe(pais);
  return PAISES53.filter(p => p !== pais && temPerfil(p) && (!mesmo || confederacaoDe(p) === conf));
}

function abrirAno53(v: Vida, p: PassagemDeTecnico, x: SelTec53, ano: number): void {
  const r = rngDe(v.id, 'sel53_ano', x.desde, ano);
  if (x.ano) anoDoGrupo53(v, x, r);
  x.ano = ano;
  x.fase = faseDoAno53(x.pais, ano);
  if (x.mexeu !== ano - 1 && x.mexeu !== ano) x.lista = listaPelaForma53(x);
  x.cobrado = cobradoDaVez53(x)?.id;
  const minha = forcaDaSelecao(x.pais);
  const pegar = (mesmo: boolean, forte?: boolean) => {
    let cs = adversarios53(x.pais, mesmo);
    if (!cs.length) cs = adversarios53(x.pais, false);
    if (forte) { const fs = cs.filter(c => forcaDaSelecao(c) >= minha - 0.4); if (fs.length) cs = fs; }
    return r.pick(cs.length ? cs : ['AR']);
  };
  const J = (k: number, mes: number, tipo: JogoSel53['tipo'], titulo: string, adv: string, casa: boolean): JogoSel53 => ({ id: `s53_${ano}_${k}`, ano, mes, tipo, titulo, adversario: adv, dif: Math.round((minha - forcaDaSelecao(adv)) * 100) / 100, casa });
  const foraDaCopa = x.fase === 'copa' && x.vaga?.copa === ano && !x.vaga.ok;
  switch (foraDaCopa ? 'renovacao' : x.fase) {
    case 'renovacao': x.jogos = [J(0, 3, 'amistoso', 'O amistoso de março: o primeiro do ciclo', pegar(false), true), J(1, 10, 'amistoso', 'O amistoso contra uma seleção forte', pegar(false, true), false)]; break;
    case 'eliminatorias': x.jogos = [J(0, 3, 'eliminatoria', 'A estreia nas eliminatórias', pegar(true), true), J(1, 9, 'eliminatoria', 'O clássico das eliminatórias, fora de casa', pegar(true, true), false)]; break;
    case 'decisao': x.jogos = [J(0, 3, 'eliminatoria', 'A rodada contra o rival direto pela vaga', pegar(true, true), true), J(1, 6, 'eliminatoria', 'O jogo fora, no estádio que ninguém gosta de visitar', pegar(true), false), J(2, 10, 'vaga', 'O jogo que vale a vaga na Copa', pegar(true), true)]; break;
    case 'continental':
    case 'copa': x.jogos = [J(0, 3, 'amistoso', 'O amistoso de preparação', pegar(false), true), J(1, 6, 'estreia', `A estreia ${x.fase === 'copa' ? 'na Copa' : 'no torneio'}`, pegar(x.fase === 'continental'), false), J(2, 6, 'grupo', 'O jogo que decide o grupo', pegar(x.fase === 'continental', true), false)]; break;
  }
  // A mesa do ano: dois casos (a memória da vida não deixa o mesmo voltar logo).
  x.casos = x.casos.filter(c => !c.resolvido && c.ano >= ano - 1);
  const cands = CASOS53.filter(c => !c.quando || c.quando(x));
  for (let k = 0; k < 2; k++) {
    const c = sortear53(v, 'sel53_mesa', cands.filter(c => !x.casos.some(y => y.tipo === c.tipo)), c => c.tipo, r, ano, { regra: { espera: 4 } });
    if (!c) break;
    x.casos.push({ id: `c53_${ano}_${k}`, tipo: c.tipo, ano, alvo: c.alvo?.(x, r)?.id });
  }
  void p;
}

/** A virada do ano no grupo: a idade, a bola de quem sobe e de quem desce, a forma nova, quem para e quem aparece. */
function anoDoGrupo53(v: Vida, x: SelTec53, r: Rng): void {
  for (const a of vivos(x)) {
    a.idade += 1;
    a.bola = Math.round(clamp(a.bola + (a.idade <= 24 ? r.int(1, 4) : a.idade >= 31 ? -r.int(1, 4) : r.int(-1, 2)), 40, 97));
    a.forma = Math.round(clamp(55 + r.normal() * 15 + (a.relacao - 50) / 10, 15, 97));
    if (a.idade >= 36 || (a.idade >= 33 && r.chance(0.25))) {
      a.saiu = x.ano;
      escrever(v, { texto: `${a.nome} anunciou que não joga mais pela seleção.`, relevancia: 'cotidiano', tema: 'trabalho' });
    }
  }
  const novos = 2 + r.int(0, 1);
  for (let k = 0; k < novos; k++) {
    const n = convocavel(v, x, 100 + x.ano * 10 + k, r.pick(['defesa', 'meio', 'ataque', 'ataque'] as PosicaoSel53[]), r.int(18, 21), -3);
    if (k === 0) n.papel = 'a promessa';
    x.pool.push(n);
  }
  if (!vivos(x).some(a => a.papel === 'o craque')) { const c = [...vivos(x)].filter(a => a.posicao !== 'goleiro').sort((a, b) => b.bola - a.bola)[0]; if (c) c.papel = 'o craque'; }
}

/* ------------------------------------------------------------------ os jogos */

export interface PlanoSel53 { id: string; rotulo: string; sobre: string }

export function planosSel53(x: SelTec53, j: JogoSel53): PlanoSel53[] {
  const out: PlanoSel53[] = [
    { id: 'equilibrado', rotulo: 'O time de sempre', sobre: 'Sem surpresa: a força dos dois decide.' },
    { id: 'ofensivo', rotulo: 'Ir para cima desde o começo', sobre: j.dif >= 0.3 ? 'Combina com este jogo: a sua seleção é favorita.' : 'Arriscado contra um time mais forte: mais chance de vencer e de perder feio.' },
    { id: 'fechado', rotulo: 'Fechar o time e sair no contra-ataque', sobre: j.dif <= -0.3 ? 'Combina com este jogo: o adversário é mais forte.' : 'Contra um time mais fraco, o empate vira derrota na imprensa.' }
  ];
  const craque = naLista53(x).find(a => a.papel === 'o craque');
  if (craque) out.push({ id: 'craque', rotulo: `Tudo pelo pé de ${craque.nome}`, sobre: craque.forma >= 65 ? `Ele vive boa fase (forma ${craque.forma >= 80 ? 'excelente' : 'boa'}): rende.` : 'Ele não vive boa fase: o time fica previsível.' });
  if (j.tipo === 'amistoso') out.push({ id: 'testar', rotulo: 'Testar os novos', sobre: 'Perde força no jogo; os garotos ganham confiança e o grupo se renova.' });
  return out;
}

function bonusDoPlano(x: SelTec53, j: JogoSel53, plano: string): { b: number; ruido: number } {
  switch (plano) {
    case 'ofensivo': return { b: j.dif >= 0.3 ? 0.3 : -0.15, ruido: 0.5 };
    case 'fechado': return { b: j.dif <= -0.3 ? 0.35 : -0.2, ruido: 0.2 };
    case 'craque': { const c = naLista53(x).find(a => a.papel === 'o craque'); return { b: c && c.forma >= 65 ? 0.3 : -0.25, ruido: 0.35 }; }
    case 'testar': return { b: -0.35, ruido: 0.3 };
    default: return { b: 0, ruido: 0.3 };
  }
}

/** A chance de vencer, pela força dos dois e o que o técnico acrescenta (o que a tela mostra antes do plano). */
export function chanceSel53(v: Vida, x: SelTec53, j: JogoSel53, plano = 'equilibrado'): number {
  const p = tecnicoDeSelecao53(v);
  const extra = p ? extraDoTecnico53(v, p, x) : 0;
  const z = j.dif * 0.9 + extra * 0.6 + bonusDoPlano(x, j, plano).b + (j.casa ? 0.2 : 0);
  return Math.round(sigmoide(z) * (1 - 0.26) * 100);
}

export function jogarSel53(v: Vida, id: string, plano: string, simulado = false): string {
  const x = v.selTec53!;
  const p = tecnicoDeSelecao53(v);
  const j = x.jogos.find(y => y.id === id);
  if (!j || j.feito) return 'Esse jogo já foi.';
  const r = rngDe(v.id, 'sel53_jogo', j.id, plano);
  const { b, ruido } = bonusDoPlano(x, j, plano);
  const extra = p ? extraDoTecnico53(v, p, x) : 0;
  const z = j.dif * 0.9 + extra * 0.6 + b + (j.casa ? 0.2 : 0) + r.normal() * ruido;
  const pv = sigmoide(z) * (1 - 0.26);
  const u = r.next();
  const resultado: 'v' | 'e' | 'd' = u < pv ? 'v' : u < pv + 0.26 ? 'e' : 'd';
  const g = r.int(1, plano === 'ofensivo' ? 4 : 3);
  const placar: [number, number] = resultado === 'v' ? [g, r.int(0, g - 1)] : resultado === 'e' ? [r.int(0, 2), 0] : [0, 0];
  if (resultado === 'e') placar[1] = placar[0];
  if (resultado === 'd') { placar[1] = g; placar[0] = r.int(0, g - 1); }
  const adv = aSelecao(nomeDaSelecao(j.adversario));
  const craque = naLista53(x).find(a => a.papel === 'o craque');
  const promessa = naLista53(x).find(a => a.papel === 'a promessa');
  const linhas: Record<'v' | 'e' | 'd', string[]> = {
    v: [
      `Vitória por ${placar.join(' a ')} sobre ${adv}.${plano === 'craque' && craque ? ` ${craque.nome} decidiu.` : ''}`,
      `${placar.join(' a ')} sobre ${adv}. No vestiário, os jogadores cantaram.`,
      `Vitória sobre ${adv} (${placar.join(' a ')}). A imprensa, pela primeira vez no ano, elogiou o plano.`,
      `${placar.join(' a ')}: ${adv} não viu a bola no segundo tempo.`,
    ],
    e: [
      `Empate com ${adv}, ${placar.join(' a ')}. Ninguém saiu satisfeito.`,
      `${placar.join(' a ')} com ${adv}. O ponto conta, a vaia na saída também.`,
      `Empate (${placar.join(' a ')}) com ${adv}: o time criou pouco e sofreu menos ainda.`,
    ],
    d: [
      `Derrota para ${adv}, ${placar[1]} a ${placar[0]}. A coletiva foi longa.`,
      `${adv.charAt(0).toUpperCase()}${adv.slice(1)} venceu por ${placar[1]} a ${placar[0]}. A manchete do dia seguinte tinha o seu nome.`,
      `Derrota (${placar[1]} a ${placar[0]}) para ${adv}. No avião, ninguém falou.`,
    ]
  };
  let texto = rodizio53(v, `_sel53_res_${resultado}`, linhas[resultado]);
  if (plano === 'testar') {
    for (const a of vivos(x).filter(a => a.idade <= 22)) { a.forma = Math.round(clamp(a.forma + 8, 15, 97)); a.relacao = mudar(a.relacao, 6); }
    texto += promessa ? ` ${promessa.nome} jogou os noventa minutos e não sentiu a camisa.` : ' Os novos jogaram; alguns ficam.';
  }
  j.feito = { plano, resultado, placar, texto, ...(simulado ? { simulado: true } : {}) };
  // O resultado mexe na imprensa e no vestiário (o decisivo, em dobro).
  const peso = j.tipo === 'vaga' || j.tipo === 'grupo' ? 2 : j.tipo === 'amistoso' ? 0.5 : 1;
  x.imprensa = mudar(x.imprensa, (resultado === 'v' ? -4 : resultado === 'd' ? 6 : 1) * peso);
  if (p) { p.vestiario = Math.round(clamp(p.vestiario + (resultado === 'v' ? 2 : resultado === 'd' ? -2 : 0) * peso)); p.pressao = Math.round(clamp(p.pressao + (resultado === 'd' ? 4 : resultado === 'v' ? -2 : 0) * peso)); }
  if (!simulado && (j.tipo === 'vaga' || j.tipo === 'grupo')) escrever(v, { texto: `${j.titulo}: ${texto}`, relevancia: 'biografia', tema: 'trabalho', tom: resultado === 'v' ? 'bom' : resultado === 'd' ? 'ruim' : undefined, escolha: true });
  return texto;
}

/** O saldo dos jogos do ano (vitória +1, derrota −1; o decisivo pesa o dobro, o amistoso a metade). */
export function saldoSel53(x: SelTec53, ano: number): number {
  return x.jogos.filter(j => j.ano === ano && j.feito).reduce((s, j) => s + (j.feito!.resultado === 'v' ? 1 : j.feito!.resultado === 'd' ? -1 : 0) * (j.tipo === 'vaga' || j.tipo === 'grupo' ? 2 : j.tipo === 'amistoso' ? 0.5 : 1), 0);
}

export function simularPendentesSel53(v: Vida, ano: number): void {
  const x = v.selTec53;
  if (!x || x.ano !== ano) return;
  for (const j of x.jogos) if (!j.feito) jogarSel53(v, j.id, 'equilibrado', true);
}

/* ------------------------------------------------------------------ a mesa da seleção */

interface OpcaoCaso53 { id: string; rotulo: string; sobre: string; pode?: (v: Vida, x: SelTec53) => string | undefined }
interface ModeloCaso53 {
  tipo: string;
  quando?: (x: SelTec53) => boolean;
  alvo?: (x: SelTec53, r: Rng) => Convocavel53 | undefined;
  titulo: (x: SelTec53, a?: Convocavel53) => string;
  texto: (x: SelTec53, a?: Convocavel53) => string;
  opcoes: (x: SelTec53, a?: Convocavel53) => OpcaoCaso53[];
  resolver: (v: Vida, x: SelTec53, p: PassagemDeTecnico, op: string, a?: Convocavel53) => string;
}

const lid = (v: Vida) => habilidade(v, 'lideranca');
const pegarPapel = (papel: string) => (x: SelTec53) => vivos(x).find(a => a.papel === papel);
const chamar = (x: SelTec53, a: Convocavel53, ano: number) => { if (!x.lista.includes(a.id)) x.lista.push(a.id); x.mexeu = ano; };
const tirar = (x: SelTec53, a: Convocavel53, ano: number) => { x.lista = x.lista.filter(id => id !== a.id); x.mexeu = ano; };
const pressao = (p: PassagemDeTecnico, d: number) => { p.pressao = Math.round(clamp(p.pressao + d)); };
const vest = (p: PassagemDeTecnico, d: number) => { p.vestiario = Math.round(clamp(p.vestiario + d)); };

export const CASOS53: ModeloCaso53[] = [
  {
    tipo: 'amistoso_caca_niquel',
    titulo: () => 'O amistoso do outro lado do mundo',
    texto: () => 'A federação vendeu um amistoso do outro lado do mundo, no meio da preparação: dinheiro bom para ela, trinta horas de viagem para o grupo.',
    opcoes: () => [
      { id: 'aceitar', rotulo: 'Ir sem reclamar', sobre: 'A federação fica do seu lado; o grupo volta cansado.' },
      { id: 'recusar', rotulo: 'Dizer não, em público', sobre: 'O vestiário gosta; a federação anota.' },
      { id: 'negociar', rotulo: 'Negociar: vai, mas com o time B', sobre: 'Pede liderança: com ela, ninguém sai perdendo.' }
    ],
    resolver: (v, x, p, op) => {
      if (op === 'aceitar') { pressao(p, -8); vest(p, -3); return 'Trinta horas de voo, um jogo morno, e a federação satisfeita. O grupo voltou se arrastando.'; }
      if (op === 'recusar') { pressao(p, 10); vest(p, 4); x.imprensa = mudar(x.imprensa, -4); return 'A entrevista em que você disse "não" rodou o país. O presidente da federação não atende mais as suas ligações.'; }
      const deu = lid(v) >= 50;
      pressao(p, deu ? -3 : 6); vest(p, deu ? 2 : -1);
      return deu ? 'O amistoso aconteceu com os reservas e os garotos. Todo mundo saiu com algo.' : 'A conversa não andou: a federação mandou o time principal e você ficou mal com os dois lados.';
    }
  },
  {
    tipo: 'imprensa_cobra',
    quando: x => !!cobradoDaVez53(x),
    alvo: x => cobradoDaVez53(x),
    titulo: (_x, a) => `"Por que não chamou ${a?.nome ?? 'ele'}?"`,
    texto: (_x, a) => a ? `${a.nome} (${POS_SEL53[a.posicao]}, ${a.clube}) vive a melhor fase da carreira, e ficou fora da lista. A pergunta abriu a coletiva, o programa de domingo e a capa do jornal.` : 'A imprensa cobra um nome que ficou fora.',
    opcoes: (_x, a) => [
      { id: 'chamar', rotulo: `Chamar ${a?.nome ?? 'o jogador'} na próxima lista`, sobre: 'A imprensa se acalma; quem perder a vaga para ele não vai gostar.' },
      { id: 'explicar', rotulo: 'Explicar a escolha na coletiva', sobre: 'Com liderança, convence; sem, vira meme.' },
      { id: 'ignorar', rotulo: 'Não comentar', sobre: 'A cobrança cresce a cada jogo ruim.' }
    ],
    resolver: (v, x, p, op, a) => {
      if (op === 'chamar' && a) { chamar(x, a, x.ano); a.relacao = mudar(a.relacao, 10); x.imprensa = mudar(x.imprensa, -10); vest(p, -2); x.cobrado = undefined; return `${a.nome} está na lista. A imprensa comemorou como se fosse um gol.`; }
      if (op === 'explicar') { const deu = lid(v) >= 50; x.imprensa = mudar(x.imprensa, deu ? -6 : 6); return deu ? 'Você explicou o desenho do time com calma. Na manhã seguinte, a pergunta tinha mudado.' : 'A explicação saiu atravessada, e o trecho da coletiva virou piada na internet.'; }
      x.imprensa = mudar(x.imprensa, 7); pressao(p, 3);
      return 'O silêncio virou manchete: "O técnico não responde".';
    }
  },
  {
    tipo: 'insatisfeito',
    quando: x => !!pegarPapel('o insatisfeito')(x),
    alvo: pegarPapel('o insatisfeito'),
    titulo: (_x, a) => `${a?.nome ?? 'Um jogador'} quer jogar`,
    texto: (_x, a) => `${a?.nome ?? 'O jogador'}, ${a?.clube ?? ''}, deu entrevista dizendo que "não veio para a seleção para ficar no banco". O vestiário leu.`,
    opcoes: () => [
      { id: 'minutos', rotulo: 'Prometer minutos', sobre: 'Ele se acalma; os titulares percebem que reclamar funciona.' },
      { id: 'dura', rotulo: 'Conversa dura, a portas fechadas', sobre: 'Com liderança, o recado vale para todos; sem, ele se fecha.' },
      { id: 'cortar', rotulo: 'Tirar da próxima lista', sobre: 'O grupo entende o recado; a imprensa adora a polêmica.' }
    ],
    resolver: (v, x, p, op, a) => {
      if (!a) return 'O caso perdeu o assunto.';
      if (op === 'minutos') { a.relacao = mudar(a.relacao, 10); vest(p, -2); return `${a.nome} agradeceu em público. Dois titulares pediram a mesma conversa.`; }
      if (op === 'dura') { const deu = lid(v) >= 55; a.relacao = mudar(a.relacao, deu ? 4 : -12); vest(p, deu ? 3 : -3); return deu ? `${a.nome} saiu da sala calado e treinou como nunca.` : `${a.nome} saiu da conversa direto para o telefone com o empresário.`; }
      tirar(x, a, x.ano); a.relacao = mudar(a.relacao, -20); vest(p, 2); x.imprensa = mudar(x.imprensa, 5);
      return `${a.nome} está fora. A notícia caiu bem no grupo e mal no clube dele.`;
    }
  },
  {
    tipo: 'veterano',
    quando: x => !!pegarPapel('o veterano')(x),
    alvo: pegarPapel('o veterano'),
    titulo: (_x, a) => `${a?.nome ?? 'O veterano'} quer a última Copa`,
    texto: (_x, a) => `${a?.nome ?? 'O veterano'}, ${a?.idade ?? 34} anos, pediu uma conversa. Quer se despedir numa Copa. A forma já não é a mesma; a voz no vestiário, sim.`,
    opcoes: () => [
      { id: 'garantir', rotulo: 'Garantir a vaga dele', sobre: 'O vestiário ganha um líder; a lista perde um pouco de força.' },
      { id: 'franco', rotulo: 'Ser franco: depende da forma', sobre: 'Justo com o grupo; ele leva para o lado pessoal.' },
      { id: 'papel', rotulo: 'Oferecer um papel fora de campo', sobre: 'Pede liderança: com ela, ele aceita e ajuda.' }
    ],
    resolver: (v, x, p, op, a) => {
      if (!a) return 'O caso perdeu o assunto.';
      if (op === 'garantir') { chamar(x, a, x.ano); a.relacao = mudar(a.relacao, 15); vest(p, 5); return `${a.nome} chorou na conversa. No treino seguinte, foi o primeiro a chegar.`; }
      if (op === 'franco') { a.relacao = mudar(a.relacao, -8); vest(p, -1); x.imprensa = mudar(x.imprensa, 4); return `${a.nome} entendeu, mas a entrevista dele na semana seguinte teve um tom de despedida que a imprensa explorou.`; }
      const deu = lid(v) >= 50;
      tirar(x, a, x.ano); a.relacao = mudar(a.relacao, deu ? 6 : -10); vest(p, deu ? 4 : -2);
      return deu ? `${a.nome} vai com o grupo, como uma espécie de auxiliar. Os jovens o ouvem mais do que a você.` : `${a.nome} recusou o "cargo de consolo" e disse isso na televisão.`;
    }
  },
  {
    tipo: 'clube_nao_libera',
    quando: x => naLista53(x).some(a => a.bola >= 75),
    alvo: (x, r) => r.pick(naLista53(x).filter(a => a.bola >= 75)),
    titulo: (_x, a) => `O clube de ${a?.nome ?? 'um titular'} não quer liberar`,
    texto: (_x, a) => `${a?.clube ?? 'O clube'} mandou um laudo: ${a?.nome ?? 'o jogador'} teria "um desconforto muscular". Ele treinou normalmente no fim de semana.`,
    opcoes: () => [
      { id: 'bater', rotulo: 'Exigir pela federação', sobre: 'Ele vem, mas de má vontade; o clube vira inimigo.' },
      { id: 'trocar', rotulo: 'Aceitar e chamar outro', sobre: 'Sem briga; a lista perde um titular.' },
      { id: 'ligar', rotulo: 'Ligar para o técnico do clube', sobre: 'Entre técnicos, às vezes se resolve.' }
    ],
    resolver: (v, x, p, op, a) => {
      if (!a) return 'O caso perdeu o assunto.';
      if (op === 'bater') { a.forma = Math.round(clamp(a.forma - 8, 15, 97)); a.relacao = mudar(a.relacao, -6); pressao(p, 3); return `${a.nome} se apresentou. Treinou separado e quase não falou.`; }
      if (op === 'trocar') { tirar(x, a, x.ano); return `${a.nome} fica no clube. A vaga vai para outro.`; }
      const deu = (v.caminhos.tecnico?.reputacao ?? 50) >= 60 || lid(v) >= 55;
      if (!deu) { tirar(x, a, x.ano); pressao(p, 2); }
      return deu ? 'O técnico do clube atendeu, ouviu e liberou o jogador. "Fico devendo uma", ele disse.' : 'O técnico do clube não atendeu. O jogador ficou por lá.';
    }
  },
  {
    tipo: 'patrocinador',
    quando: x => !!pegarPapel('o craque')(x),
    alvo: pegarPapel('o craque'),
    titulo: () => 'O patrocinador quer o craque na véspera',
    texto: (_x, a) => `O patrocinador da seleção quer ${a?.nome ?? 'o craque'} numa ação de marketing na véspera do jogo: fotos, vídeo, três horas em pé.`,
    opcoes: () => [
      { id: 'liberar', rotulo: 'Liberar o craque', sobre: 'A federação agradece; ele chega cansado.' },
      { id: 'proibir', rotulo: 'Proibir: véspera é concentração', sobre: 'O vestiário respeita; a federação, não.' }
    ],
    resolver: (_v, _x, p, op, a) => {
      if (op === 'liberar') { pressao(p, -6); if (a) a.forma = Math.round(clamp(a.forma - 5, 15, 97)); return 'A campanha ficou bonita. No treino da tarde, o craque pediu para sair mais cedo.'; }
      pressao(p, 6); vest(p, 3);
      return 'Você vetou. O diretor de marketing da federação saiu batendo a porta.';
    }
  },
  {
    tipo: 'festa',
    titulo: () => 'A festa na concentração',
    texto: x => { const xs = naLista53(x).slice(-6); return `Dois jogadores (${xs[0]?.nome ?? 'um reserva'} e ${xs[1]?.nome ?? 'outro'}) foram fotografados numa festa na madrugada da concentração. A foto já circula.`; },
    opcoes: () => [
      { id: 'cortar', rotulo: 'Cortar os dois', sobre: 'Disciplina: o grupo entende; a lista fica mais curta.' },
      { id: 'multa', rotulo: 'Multa e conversa interna', sobre: 'Resolve em casa; a imprensa acha pouco.' },
      { id: 'abafar', rotulo: 'Dizer que estavam liberados', sobre: 'Protege o grupo, se a história não piorar.' }
    ],
    resolver: (_v, x, p, op) => {
      const xs = naLista53(x).slice(-6).slice(0, 2);
      if (op === 'cortar') { for (const a of xs) tirar(x, a, x.ano); vest(p, 4); x.imprensa = mudar(x.imprensa, -6); return 'Os dois voltaram para casa no primeiro voo. No dia seguinte, o treino teve outro clima.'; }
      if (op === 'multa') { vest(p, 1); x.imprensa = mudar(x.imprensa, 3); return 'Multa pesada, conversa longa, e o assunto ficou na concentração.'; }
      const piorou = rngDe(`${x.desde}`, 'sel53_festa', x.ano).chance(0.5);
      x.imprensa = mudar(x.imprensa, piorou ? 12 : -2); if (piorou) pressao(p, 6);
      return piorou ? 'Apareceu um vídeo. A versão do "liberados" não durou uma tarde.' : 'A explicação colou. Os dois ficaram devendo uma a você.';
    }
  },
  {
    tipo: 'calendario',
    titulo: () => 'A liga não para na data das seleções',
    texto: () => 'A liga nacional marcou rodada na data das seleções. Os clubes ameaçam não liberar quem joga no país.',
    opcoes: () => [
      { id: 'brigar', rotulo: 'Brigar com os clubes', sobre: 'Vêm todos; os dirigentes ficam contra você.' },
      { id: 'fora', rotulo: 'Chamar só quem joga fora do país', sobre: 'Sem briga; a lista perde quem joga aqui.' },
      { id: 'acordo', rotulo: 'Propor um acordo: dois por clube', sobre: 'Pede liderança: com ela, todo mundo cede um pouco.' }
    ],
    resolver: (v, x, p, op) => {
      if (op === 'brigar') { pressao(p, 6); return 'Os clubes liberaram, reclamando. Os presidentes deram entrevista juntos contra você.'; }
      if (op === 'fora') { const aqui = naLista53(x).filter(a => clubesDoPais(x.pais).some(c => c.nome === a.clube)); for (const a of aqui.slice(0, 4)) tirar(x, a, x.ano); return `A lista saiu sem ${Math.min(4, aqui.length)} nomes que jogam no país.`; }
      const deu = lid(v) >= 50;
      pressao(p, deu ? -3 : 4);
      return deu ? 'O acordo saiu: cada clube cedeu dois. Ninguém ficou feliz, e ninguém brigou.' : 'Ninguém aceitou o acordo, e a lista saiu desfalcada mesmo assim.';
    }
  },
  {
    tipo: 'auxiliar_indicado',
    titulo: () => 'O auxiliar indicado pela federação',
    texto: () => 'O presidente da federação quer um homem dele na sua comissão técnica: "para ajudar na comunicação".',
    opcoes: () => [
      { id: 'aceitar', rotulo: 'Aceitar', sobre: 'Paz com a federação; um ouvido a mais no vestiário.' },
      { id: 'recusar', rotulo: 'Recusar', sobre: 'A comissão continua sua; o presidente anota.' }
    ],
    resolver: (_v, _x, p, op) => {
      if (op === 'aceitar') { pressao(p, -10); vest(p, -3); return 'O novo auxiliar chegou sorrindo. Na primeira semana, o vestiário já desconfiava dele.'; }
      pressao(p, 12);
      return 'Você recusou. O presidente da federação disse aos jornalistas que "respeita a autonomia do técnico". Ninguém acreditou.';
    }
  },
  {
    tipo: 'promessa_dupla',
    quando: x => !!pegarPapel('a promessa')(x),
    alvo: pegarPapel('a promessa'),
    titulo: (_x, a) => `${a?.nome ?? 'A promessa'} pode escolher outra seleção`,
    texto: (_x, a) => `${a?.nome ?? 'O garoto'}, ${a?.idade ?? 19} anos, tem dupla nacionalidade. A outra seleção já ligou: se não for chamado logo, ele escolhe por lá.`,
    opcoes: () => [
      { id: 'chamar', rotulo: 'Chamar agora', sobre: 'Ele fica; alguém mais experiente sai da lista.' },
      { id: 'esperar', rotulo: 'Esperar a hora dele', sobre: 'Ele pode ir embora para sempre.' }
    ],
    resolver: (_v, x, p, op, a) => {
      if (!a) return 'O caso perdeu o assunto.';
      if (op === 'chamar') { chamar(x, a, x.ano); a.relacao = mudar(a.relacao, 12); vest(p, -1); return `${a.nome} estreou num amistoso e disse que nunca pensou em outra camisa.`; }
      const foi = rngDe(a.id, 'sel53_dupla', x.ano).chance(0.5);
      if (foi) { a.saiu = x.ano; tirar(x, a, x.ano); x.imprensa = mudar(x.imprensa, 8); return `${a.nome} escolheu a outra seleção. A imprensa não perdoou.`; }
      return `${a.nome} esperou. Disse que "o sonho é aqui".`;
    }
  }
];

export const modeloSel53 = (tipo: string) => CASOS53.find(c => c.tipo === tipo);
export const alvoSel53 = (x: SelTec53, c: CasoSel53) => x.pool.find(a => a.id === c.alvo);
export function casoVisivel53(x: SelTec53, c: CasoSel53) {
  const m = modeloSel53(c.tipo)!;
  const a = alvoSel53(x, c);
  return { titulo: m.titulo(x, a), texto: m.texto(x, a), opcoes: m.opcoes(x, a) };
}

/* ------------------------------------------------------------------ as ações */

export type OpSelecao53 =
  | { o: 'sel53'; acao: 'plano'; id: string; plano: string }
  | { o: 'sel53'; acao: 'lista'; id: string; dentro: boolean }
  | { o: 'sel53'; acao: 'caso'; id: string; opcao: string };

export function dispSel53(v: Vida, op: OpSelecao53): Veredito {
  const x = sel53De(v);
  if (!x) return bloqueio('requisito', 'Só para quem dirige uma seleção.');
  switch (op.acao) {
    case 'plano': {
      const k = x.jogos.findIndex(j => j.id === op.id);
      if (k < 0) return bloqueio('impossivel', 'Esse jogo não é deste ano.');
      if (x.jogos[k].feito) return bloqueio('incompativel', 'Esse jogo já foi.');
      if (x.jogos.slice(0, k).some(j => !j.feito)) return bloqueio('incompativel', 'Um jogo de cada vez, na ordem do calendário.');
      if (!planosSel53(x, x.jogos[k]).some(p => p.id === op.plano)) return bloqueio('impossivel', 'Esse plano não cabe aqui.');
      return PERMITIDO;
    }
    case 'lista': {
      const a = x.pool.find(y => y.id === op.id && y.saiu === undefined);
      if (!a) return bloqueio('impossivel', 'Esse jogador não está mais à disposição.');
      const n = naLista53(x).length;
      if (op.dentro && x.lista.includes(a.id)) return bloqueio('incompativel', 'Ele já está na lista.');
      if (!op.dentro && !x.lista.includes(a.id)) return bloqueio('incompativel', 'Ele já está fora.');
      if (op.dentro && n >= 26) return bloqueio('incompativel', 'A lista tem no máximo 26 nomes: tire alguém antes.');
      if (!op.dentro && n <= 20) return bloqueio('incompativel', 'A lista precisa de pelo menos 20 nomes.');
      return PERMITIDO;
    }
    case 'caso': {
      const c = x.casos.find(y => y.id === op.id);
      if (!c || c.resolvido) return bloqueio('incompativel', 'Esse assunto já foi resolvido.');
      const m = modeloSel53(c.tipo);
      if (!m || !m.opcoes(x, alvoSel53(x, c)).some(o => o.id === op.opcao)) return bloqueio('impossivel', 'Essa saída não existe.');
      return PERMITIDO;
    }
  }
}

export function fazerSel53(v: Vida, op: OpSelecao53): string {
  const x = sel53De(v)!;
  const p = tecnicoDeSelecao53(v)!;
  switch (op.acao) {
    case 'plano': return jogarSel53(v, op.id, op.plano);
    case 'lista': {
      const a = x.pool.find(y => y.id === op.id)!;
      if (op.dentro) {
        chamar(x, a, x.ano);
        a.relacao = mudar(a.relacao, 6);
        if (x.cobrado === a.id) { x.cobrado = undefined; x.imprensa = mudar(x.imprensa, -6); return `${a.nome} está na lista. A imprensa, que cobrava o nome dele, aprovou.`; }
        return `${a.nome} (${POS_SEL53[a.posicao]}, ${a.clube}) entra na lista.`;
      }
      tirar(x, a, x.ano);
      a.relacao = mudar(a.relacao, -8);
      if (a.papel === 'o craque') { x.imprensa = mudar(x.imprensa, 15); vest(p, -4); return `Você tirou ${a.nome}, o craque, da lista. O país inteiro quer saber por quê.`; }
      if (a.papel === 'o veterano') { vest(p, -2); return `${a.nome} fica de fora. O vestiário sentiu a ausência do mais velho.`; }
      const c = cobradoDaVez53(x);
      if (c && c.id !== x.cobrado) { x.cobrado = c.id; x.imprensa = mudar(x.imprensa, 4); }
      return `${a.nome} sai da lista.`;
    }
    case 'caso': {
      const c = x.casos.find(y => y.id === op.id)!;
      const m = modeloSel53(c.tipo)!;
      c.resolvido = op.opcao;
      const t = m.resolver(v, x, p, op.opcao, alvoSel53(x, c));
      escrever(v, { texto: t, relevancia: 'cotidiano', tema: 'trabalho', escolha: true });
      return t;
    }
  }
}

registrarExtra38(['sel53'], dispSel53 as never, fazerSel53 as never);

/* ------------------------------------------------------------------ o fim do ano (os ganchos do motor de sempre) */

GANCHOS_SELECAO53.ano = (v, p, ano) => {
  const x = v.selTec53;
  if (!x || x.desde !== p.desde || x.ano !== ano) return undefined;
  simularPendentesSel53(v, ano);
  const saldo = saldoSel53(x, ano);
  // A imprensa alta vira pressão na federação.
  if (x.imprensa >= 70) p.pressao = Math.round(clamp(p.pressao + (x.imprensa - 65) / 3));
  const extra = clamp(extraDoTecnico53(v, p, x) + saldo * 0.06, -1.2, 1.6);
  const grupo = x.jogos.find(j => j.tipo === 'grupo')?.feito?.resultado;
  // A vaga na Copa: no fim do ano da reta, pelos pontos do ciclo e pelo jogo que vale a vaga.
  if (x.fase === 'decisao') {
    const vaga = x.jogos.find(j => j.tipo === 'vaga')?.feito?.resultado;
    const z = (forcaDaSelecao(x.pais) - 2.4) * 1.6 + saldo * 0.3 + (vaga === 'v' ? 0.9 : vaga === 'd' ? -0.9 : 0) + extra * 0.4;
    const ok = rngDe(v.id, 'sel53_vaga', ano).chance(sigmoide(z));
    x.vaga = { copa: ano + 1, ok };
    const sel = aSelecao(nomeDaSelecao(x.pais));
    escrever(v, { texto: ok ? `${sel.charAt(0).toUpperCase()}${sel.slice(1)} está classificada para a Copa, com você no banco.` : `${sel.charAt(0).toUpperCase()}${sel.slice(1)} ficou fora da Copa. O seu nome está em todas as manchetes.`, relevancia: 'marco', tema: 'trabalho', tom: ok ? 'bom' : 'ruim' });
    if (!ok) p.pressao = Math.round(clamp(p.pressao + 60));
  }
  const fora = x.fase === 'copa' && x.vaga?.copa === ano && !x.vaga.ok;
  return { extra, grupo: grupo === 'v' ? true : grupo === 'd' ? false : undefined, semTorneio: fora };
};

GANCHOS_SELECAO53.fechou = (v, ano, resumo) => {
  const x = v.selTec53;
  if (!x || x.ano !== ano) return;
  x.livro.push({ ano, linhas: x.jogos.filter(j => j.feito).map(j => ({ titulo: j.titulo, resultado: `${j.feito!.placar.join('–')}${j.feito!.simulado ? ' (sem você decidir)' : ''}` })), resumo: `${NOME_FASE53[x.fase]}. ${resumo}` });
};

registrarGanchoAntesDoAno43(v => { const x = v.selTec53; if (x && tecnicoDeSelecao53(v)) simularPendentesSel53(v, anoQueFecha42(v)); });
registrarGanchoDoAno39(v => { if (tecnicoDeSelecao53(v)) sel53De(v); });

/** O nome do torneio do ano (para a tela). */
export const torneioDoAnoSel53 = (x: SelTec53) => { const t = torneioDeSelecoes(x.pais, x.ano); return t ? aCompeticaoId(t) : undefined; };
