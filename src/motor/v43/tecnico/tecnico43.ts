/**
 * VIDA 43 · A TEMPORADA DO TÉCNICO (modelo Temporada + Grupo + Escada): cinco jogos marcantes por ano — a estreia do
 * estadual, o clássico, o mata-mata da copa, o jogo da pressão e o jogo do ano —, cada um em dois tempos:
 *
 *   antes do jogo   o plano (ofensivo, equilibrado, retranca, pressão alta, lançar o garoto, poupar os titulares);
 *                   o plano que combina com o jogo (o favorito que ataca, o azarão que se fecha) rende mais — e a
 *                   leitura do técnico aumenta o quanto rende
 *   no intervalo    com o placar do primeiro tempo na frente: manter, pôr um atacante, fechar a casinha, trocar os
 *                   cansados, a bronca ou a conversa calma — as trocas que a regra da época permite (nenhuma antes
 *                   de 1970; duas; três desde 1995; cinco desde 2020)
 *
 * O resto da temporada continua simulado pelo motor do técnico (`sistemas/tecnico`): os cinco somam o que fugiu do
 * esperado (o saldo contra o que a força dos dois times prometia) na força do time no ano (±1) e nos jogos que
 * decidem. O elenco tem nome (o capitão, o craque, o garoto da base, o veterano, o encrenqueiro), a comissão e o
 * presidente também; a torcida do clube tem relação com você ("Fica, professor!" ou o grito de "burro").
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever } from '../../nucleo';
import { habilidade } from '../../sistemas/frentes';
import { marcar } from '../../sistemas/marcas';
import { GANCHOS_TECNICO43, OCUPACAO_TECNICO, passagemAtual, resumoDoTecnico, trabalhoDoTecnico } from '../../sistemas/tecnico';
import { clubesNaDivisao, forcaNaLiga } from '../../sistemas/ligas';
import { chaveCopa50, idDaCopa, nomeDoEstadualDaCidade } from '../../sistemas/competicoes';
import { clubePorNome, clubesDoPais, divisaoDoNivel, doClube, oClube } from '../../dados/clubes';
import { municipio, paisDaCidade } from '../../dados/lugares';
import type { PassagemDeTecnico } from '../../tipos';
import { anoQueFecha42, anoTemporada42, mudar, nome42, sigmoide } from '../../v42/comum42';
import { classicosDe42 } from '../../v42/esporte/temporada42';
import type { Atleta43, FeitoTec43, JogoTec43, Livro43, Tec43 } from '../tipos43';
import { vagas53 } from '../../v53/vagas53';
import { c43De, marca43 } from '../comum43';

/* ------------------------------------------------------------------ quem está no banco */

/** O técnico no comando de um clube agora (a seleção joga outro calendário: fica com o motor de sempre). */
export function tecnicoAtivo43(v: Vida): PassagemDeTecnico | undefined {
  const p = passagemAtual(v);
  if (!p || p.selecao || v.trabalho.atual?.ocupacaoId !== OCUPACAO_TECNICO || v.caminhos.tecnico?.tFim !== undefined) return undefined;
  return p;
}

const paisDe = (p: PassagemDeTecnico) => paisDaCidade(p.municipioId);

/* ------------------------------------------------------------------ o elenco */

const POSICOES: Atleta43['posicao'][] = ['goleiro', 'goleiro', 'defesa', 'defesa', 'defesa', 'defesa', 'defesa', 'defesa', 'meio', 'meio', 'meio', 'meio', 'meio', 'ataque', 'ataque', 'ataque', 'ataque', 'ataque'];
export const NOME_POSICAO43: Record<NonNullable<Atleta43['posicao']>, string> = { goleiro: 'goleiro', defesa: 'zagueiro', meio: 'meio-campo', ataque: 'atacante' };

/** A régua do elenco na divisão: 60 é o titular comum dela; o clube grande tem mais. */
function reguaDoElenco(p: PassagemDeTecnico): number {
  const c = clubePorNome(p.clube, paisDe(p));
  return 50 + p.nivel * 4 + (c?.porte === 'grande' ? 5 : c?.porte === 'tradicional' ? 2 : 0);
}

function atleta(v: Vida, semente: string, posicao: Atleta43['posicao'], forca: number, idade: number, papel: string, traco?: string): Atleta43 {
  const r = rngDe(v.id, 'tec43_atleta', semente);
  return { id: `a43_${semente}`, nome: nome42(v, `tec43_${semente}`, idade, 'masculino'), papel, relacao: 45 + r.int(0, 15), desde: v.t, posicao, forca: Math.round(clamp(forca, 30, 95)), idade, ...(traco ? { traco } : {}) };
}

export function elencoInicial43(v: Vida, p: PassagemDeTecnico): Atleta43[] {
  const r = rngDe(v.id, 'tec43_elenco', p.clube, p.desde);
  const reg = reguaDoElenco(p);
  const out = POSICOES.map((pos, k) => {
    const idade = r.int(20, 32);
    const titular = k === 0 || [2, 3, 4, 5, 8, 9, 10, 13, 14, 15].includes(k);
    return atleta(v, `${p.clube}_${p.desde}_${k}`, pos, reg + (titular ? 2 : -5) + r.normal() * 5, idade, titular ? 'titular' : 'reserva');
  });
  // Os papéis com história: o craque (o melhor da linha), o veterano (o mais velho, capitão), dois garotos da base, um encrenqueiro.
  const linha = out.filter(a => a.posicao !== 'goleiro');
  const craque = [...linha].sort((a, b) => (b.forca ?? 0) - (a.forca ?? 0))[0];
  craque.papel = 'o craque'; craque.forca = Math.round(clamp((craque.forca ?? 60) + 6, 30, 95)); craque.traco = r.pick(['vaidoso', 'decisivo', 'quieto']);
  const vet = out.find(a => a !== craque && a.posicao === 'defesa')!;
  vet.papel = 'o capitão'; vet.idade = r.int(32, 34); vet.traco = 'liderança';
  const enc = out.find(a => a.papel === 'reserva' && a.posicao === 'ataque') ?? out[out.length - 1];
  enc.papel = 'reserva'; enc.traco = 'encrenqueiro';
  for (const k of [12, 17]) { const g = out[k]; g.papel = 'garoto da base'; g.idade = r.int(17, 19); g.forca = Math.round(reg - 6 + r.int(0, 8)); g.traco = r.pick(['promessa', 'abusado', 'tímido']); }
  return out;
}

function staffInicial(v: Vida, p: PassagemDeTecnico): Atleta43[] {
  const s = `${p.clube}_${p.desde}`;
  return [
    atleta(v, `${s}_aux`, undefined, 0, 44, 'o auxiliar', 'leal'),
    atleta(v, `${s}_prep`, undefined, 0, 40, 'o preparador físico'),
    atleta(v, `${s}_dir`, undefined, 0, 50, 'o diretor de futebol', rngDe(v.id, 'tec43_dir', s).pick(['ansioso', 'político', 'paciente'])),
    atleta(v, `${s}_pres`, undefined, 0, 62, 'o presidente do clube', rngDe(v.id, 'tec43_pres', s).pick(['vaidoso', 'paciente', 'mão de ferro']))
  ].map(a => ({ ...a, posicao: undefined, forca: undefined }));
}

/**
 * VIDA 55 · sugestão 11 (item 72): a escalação. O desenho diz quantos jogam em cada setor e o que muda no jogo; quem é
 * escalado à mão entra primeiro no seu setor. Cada desenho ganha de um lado o que perde do outro.
 */
export interface Desenho55 { id: string; sobre: string; defesa: number; meio: number; ataque: number; nos: number; eles: number; desde?: number }
export const DESENHOS55: Desenho55[] = [
  { id: '4-3-3', sobre: 'O desenho de partida: equilibrado.', defesa: 4, meio: 3, ataque: 3, nos: 1, eles: 1 },
  { id: '4-2-4', sobre: 'Mais gol dos dois lados.', defesa: 4, meio: 2, ataque: 4, nos: 1.14, eles: 1.15 },
  { id: '4-4-2', sobre: 'Meio cheio: menos gol dos dois lados.', defesa: 4, meio: 4, ataque: 2, nos: 0.94, eles: 0.94 },
  { id: '3-5-2', sobre: 'Três zagueiros e a bola no meio: ataca mais, deixa espaço atrás.', defesa: 3, meio: 5, ataque: 2, nos: 1.07, eles: 1.07, desde: 1984 },
  { id: '5-3-2', sobre: 'Trancado: pouco gol, dos dois lados.', defesa: 5, meio: 3, ataque: 2, nos: 0.85, eles: 0.84 }
];
export const desenhosDaEpoca55 = (ano: number) => DESENHOS55.filter(d => !d.desde || ano >= d.desde);
export const desenhoDe55 = (x: Tec43) => DESENHOS55.find(d => d.id === x.desenho) ?? DESENHOS55[0];

/** Os onze que jogam (os escalados à mão, depois os melhores de cada setor, sem os barrados): a média deles contra a régua. */
export function onze43(x: Tec43, ano: number): Atleta43[] {
  const livres = x.elenco.filter(a => a.saiu === undefined && a.barrado !== ano);
  const pega = (pos: Atleta43['posicao'], n: number) => livres.filter(a => a.posicao === pos).sort((a, b) => Number(x.escalados?.includes(b.id) ?? false) - Number(x.escalados?.includes(a.id) ?? false) || (b.forca ?? 0) - (a.forca ?? 0)).slice(0, n);
  const d = desenhoDe55(x);
  return [...pega('goleiro', 1), ...pega('defesa', d.defesa), ...pega('meio', d.meio), ...pega('ataque', d.ataque)];
}
const mediaDoOnze = (x: Tec43, ano: number) => { const o = onze43(x, ano); return o.length ? o.reduce((s, a) => s + (a.forca ?? 60), 0) / o.length : 60; };

/* ------------------------------------------------------------------ o estado */

/** VIDA 56: quem mais entra no elenco quando ele é montado e a cada temporada (os atletas que você agenciou e jogam neste clube). */
export const AO_MONTAR_ELENCO43: ((v: Vida, x: Tec43) => void)[] = [];

export function tec43De(v: Vida, ano = anoTemporada42(v)): Tec43 | undefined {
  const p = tecnicoAtivo43(v);
  if (!p) return undefined;
  const c = c43De(v);
  if (!c.tec || c.tec.clube !== p.clube) {
    const antes = c.tec;
    if (antes) antes.torcidas[antes.clube] = { ...(antes.torcidas[antes.clube] ?? { gritos: 0, vaias: 0 }), relacao: antes.torcida };
    const torcidas = antes?.torcidas ?? {};
    const lembrada = torcidas[p.clube];
    c.tec = { clube: p.clube, ano: 0, jogos: [], elenco: elencoInicial43(v, p), staff: staffInicial(v, p), torcida: lembrada?.relacao ?? 50, torcidas, feitas: {}, livro: antes?.livro ?? [] };
    if (antes) c.tec.livro.push({ ano: anoTemporada42(v), linhas: [], resumo: `Deixou ${oClube(antes.clube)} e assumiu ${oClube(p.clube)}.` });
    c.tec.capitao = c.tec.elenco.find(a => a.papel === 'o capitão')?.id;
  }
  const x = c.tec;
  if (x.ano !== ano) { for (const f of AO_MONTAR_ELENCO43) f(v, x); x.ano = ano; x.jogos = calendarioTec43(v, p, x, ano); }
  return x;
}

/** A escalação mudou: a força dos jogos que faltam é refeita com os onze de agora. */
export function refazerForcas55(v: Vida, x: Tec43): void {
  const p = tecnicoAtivo43(v);
  if (p) for (const j of x.jogos) if (!j.feito && !j.meio) j.dif = dif43(v, p, x, j.adversario, j.casa, x.ano);
}

/* ------------------------------------------------------------------ o calendário */

const dif43 = (v: Vida, p: PassagemDeTecnico, x: Tec43, adv: string, casa: boolean, ano: number) => {
  const pais = paisDe(p);
  const elenco = (mediaDoOnze(x, ano) - reguaDoElenco(p)) / 5;
  return Math.round(((forcaNaLiga(p.clube, pais) - forcaNaLiga(adv, pais)) * 1.2 + trabalhoDoTecnico(v) * 0.5 + (p.vestiario - 50) / 25 + elenco + (casa ? 0.5 : -0.3) + (x.torcida - 50) / 60) * 10) / 10;
};

export function calendarioTec43(v: Vida, p: PassagemDeTecnico, x: Tec43, ano: number): JogoTec43[] {
  const r = rngDe(v.id, 'tec43_cal', ano, p.clube);
  const pais = paisDe(p);
  const br = pais === 'BR';
  const uf = br ? municipio(p.municipioId).uf : '';
  const doEstado = clubesDoPais(pais).filter(k => k.nome !== p.clube && (!br || municipio(k.cidade).uf === uf));
  const pequeno = doEstado.filter(k => k.porte !== 'grande');
  // VIDA 53 (0.3): o clássico muda de rival de um ano para o outro, quando a cidade tem mais de um.
  const cls = classicosDe42(p.clube, pais);
  const classico = (cls.length ? vagas53(v, `tec53_classico_${p.clube}`, cls, k => k, ano, 1, 2)[0] : undefined) ?? doEstado.sort((a, b) => (b.porte === 'grande' ? 1 : 0) - (a.porte === 'grande' ? 1 : 0))[0]?.nome ?? 'o rival da cidade';
  const naDiv = clubesNaDivisao(v, p.nivel, p.clube, pais).map(k => k.nome);
  const outroPais = clubesDoPais(pais).filter(k => k.nome !== p.clube && k.nome !== classico).map(k => k.nome);
  const pega = (l: string[], fb: string) => (l.length ? r.pick(l) : fb);
  const estadual = br ? nomeDoEstadualDaCidade(p.municipioId) : 'a copa nacional';
  const liga = divisaoDoNivel(Math.max(1, p.nivel), pais) || 'a liga';
  const elite = p.nivel === 4;
  const jogos: Omit<JogoTec43, 'dif'>[] = [
    { id: `t43_${ano}_1`, ano, mes: 1, tipo: 'estreia', titulo: br ? `A estreia no ${estadual.replace(/^(o|a) /, '')}` : 'A estreia da temporada', adversario: pega(pequeno.map(k => k.nome), 'um time do interior'), peso: 1, casa: true },
    { id: `t43_${ano}_2`, ano, mes: 3, tipo: 'classico', titulo: 'O clássico', adversario: classico, peso: 2, casa: r.chance(0.5) },
    { id: `t43_${ano}_3`, ano, mes: 5, tipo: 'copa', titulo: p.nivel === 1 ? 'A semifinal do estadual' : br ? 'O mata-mata da copa' : 'O mata-mata da copa nacional', adversario: pega(p.nivel === 1 ? doEstado.map(k => k.nome) : outroPais, 'um time da capital'), peso: 2, casa: r.chance(0.5) },
    // VIDA 53 (0.3): a vaga de agosto sai de um banco com memória (a pressão, a viagem, o desfalque, o tabu).
    (() => {
      const [m] = vagas53(v, 'tec53_agosto', [
        { tipo: 'pressao' as const, titulo: 'O jogo da pressão' },
        { tipo: 'viagem' as const, titulo: 'A viagem mais longa do ano' },
        { tipo: 'desfalque' as const, titulo: 'O jogo sem o capitão (machucado na semana)' },
        { tipo: 'tabu' as const, titulo: 'O tabu: anos sem vencer naquele estádio' }
      ], y => y.tipo, ano, 1, 2);
      return { id: `t43_${ano}_4`, ano, mes: 8, tipo: m.tipo, titulo: m.titulo, adversario: pega(naDiv.filter(n => n !== classico), 'um rival da tabela'), peso: 1 as const, casa: m.tipo === 'viagem' || m.tipo === 'tabu' ? false : r.chance(0.5) };
    })(),
    { id: `t43_${ano}_5`, ano, mes: 11, tipo: 'decisivo', titulo: p.nivel === 1 ? 'A final pela vaga' : elite ? `O jogo do título da ${liga.replace(/^(a|o) /, '')}` : 'O jogo do acesso', adversario: pega(naDiv.filter(n => n !== classico), 'o adversário direto'), peso: 3, casa: r.chance(0.5) }
  ];
  return jogos.map(j => ({ ...j, dif: dif43(v, p, x, j.adversario, j.casa, ano) }));
}

/* ------------------------------------------------------------------ as regras da época */

/** Quantas trocas o regulamento deixa fazer (a Copa de 1970 trouxe as duas; 1995, a terceira; 2020, as cinco). */
export const trocasDaEpoca43 = (ano: number) => (ano < 1970 ? 0 : ano < 1995 ? 2 : ano < 2020 ? 3 : 5);
export const vitoriaVale43 = (ano: number, pais: string) => (ano >= (pais === 'BR' ? 1995 : 1994) ? 3 : 2);

export function regrasDoTecnico43(ano: number, pais: string): { titulo: string; texto: string }[] {
  const br = pais === 'BR';
  const t = trocasDaEpoca43(ano);
  const out = [
    { titulo: 'As substituições', texto: t === 0 ? 'Não há substituição: quem começa termina (só o goleiro machucado sai, e nem sempre). No intervalo, o que muda é a conversa e o desenho.' : `${t} trocas por jogo${t === 5 ? ' (desde 2020, em três paradas)' : t === 3 ? ' (desde 1995)' : ' (desde a Copa de 1970)'}.` },
    { titulo: 'A vitória', texto: `Vale ${vitoriaVale43(ano, pais)} pontos${vitoriaVale43(ano, pais) === 3 ? ` (desde ${br ? '1995 no Brasil' : 'a Copa de 1994'}): empatar ficou caro, e o time que só se defende perde a tabela` : ': o empate fora de casa é resultado'}.` },
    { titulo: 'Os cartões', texto: ano >= 1970 ? 'Amarelo e vermelho (desde 1970): o juiz mostra, a torcida entende.' : 'Sem cartões: o juiz anota e expulsa na palavra — e a confusão é maior.' }
  ];
  if (ano >= 1992) out.push({ titulo: 'O recuo', texto: 'Desde 1992, o goleiro não pega com a mão a bola recuada com o pé: acabou a cera de recuar para o goleiro.' });
  if (br) out.push({ titulo: 'O Brasileirão', texto: ano >= 2003 ? 'Pontos corridos (desde 2003): o título é de quem é regular o ano inteiro, sem final.' : 'Com mata-mata no fim: quem chega bem em novembro pode ser campeão.' });
  if (br && ano >= 1998) out.push({ titulo: 'O passe', texto: 'A Lei Pelé (1998) acabou com o passe: o jogador sai no fim do contrato, e o elenco muda mais.' });
  if (ano >= (br ? 2019 : 2018)) out.push({ titulo: 'O VAR', texto: `Desde ${br ? '2019 no Brasileirão' : '2018'}, o vídeo revê gol, pênalti e expulsão: a comemoração espera.` });
  return out;
}

/* ------------------------------------------------------------------ o plano e o intervalo */

export interface Plano43 { id: string; rotulo: string; sobre: string; nos: number; eles: number; encaixa?: 'favorito' | 'azarao' | 'parelho'; bloqueado?: string }

export const contexto43 = (dif: number): 'favorito' | 'azarao' | 'parelho' => (dif >= 1.5 ? 'favorito' : dif <= -1.5 ? 'azarao' : 'parelho');

export function planos43(x: Tec43, j: JogoTec43): Plano43[] {
  const garoto = x.elenco.find(a => a.papel === 'garoto da base' && a.saiu === undefined);
  const out: Plano43[] = [
    { id: 'ofensivo', rotulo: 'Ir para cima: três atacantes', sobre: 'O favorito que ataca resolve cedo; o azarão que ataca se abre.', nos: 1.3, eles: 1.25, encaixa: 'favorito' },
    { id: 'equilibrado', rotulo: 'O time de sempre, equilibrado', sobre: 'Sem surpresa para ninguém — nem para você.', nos: 1, eles: 1 },
    { id: 'retranca', rotulo: 'Fechar e sair no contra-ataque', sobre: 'Contra quem é mais forte, é o plano. Em casa, contra o pequeno, a torcida não perdoa.', nos: 0.72, eles: 0.62, encaixa: 'azarao' },
    { id: 'pressao', rotulo: 'Marcar lá em cima, desde o primeiro minuto', sobre: 'Sufoca o igual; cansa o time no segundo tempo.', nos: 1.2, eles: 1.05, encaixa: 'parelho' }
  ];
  if (garoto) out.push({ id: 'garoto', rotulo: `Lançar ${garoto.nome.split(' ')[0]}, o garoto da base`, sobre: 'Ele pode decidir — ou tremer. O vestiário olha como você trata quem sobe.', nos: 1 + ((garoto.forca ?? 55) - mediaDoOnze(x, j.ano)) / 80, eles: 1.02 });
  if (j.peso === 1) out.push({ id: 'poupar', rotulo: 'Poupar os titulares para o próximo', sobre: 'Perder este jogo é possível; o próximo grande chega com o time inteiro.', nos: 0.8, eles: 1.1 });
  return out;
}

export interface Troca43 { id: string; rotulo: string; sobre: string; nos: number; eles: number }

export function trocas43(j: JogoTec43): Troca43[] {
  const n = trocasDaEpoca43(j.ano);
  const [a, b] = j.meio?.placar ?? [0, 0];
  const atras = a < b, frente = a > b;
  const out: Troca43[] = [{ id: 'manter', rotulo: 'Manter tudo como está', sobre: frente ? 'Está dando certo — por que mexer?' : 'Confiar no que foi treinado.', nos: 1, eles: 1 }];
  if (n >= 1) {
    out.push({ id: 'atacante', rotulo: 'Tirar um volante, pôr um atacante', sobre: atras ? 'O empate não serve: arriscar.' : 'Matar o jogo — e abrir espaço atrás.', nos: 1.4, eles: 1.22 });
    out.push({ id: 'fechar', rotulo: 'Pôr mais um zagueiro e segurar', sobre: frente ? 'Segurar o resultado. A torcida aguenta o sufoco?' : 'Não tomar mais — e quase não chegar.', nos: 0.68, eles: 0.6 });
  } else out.push({ id: 'desenho', rotulo: 'Mudar o desenho sem trocar ninguém', sobre: 'O ponta vira meia, o meia vira ponta: é o que dá para fazer.', nos: 1.15, eles: 1.08 });
  if (n >= 3) out.push({ id: 'folego', rotulo: 'Três trocas de uma vez: pernas novas', sobre: 'O time cansado ganha fôlego; quem sai não gosta.', nos: 1.12, eles: 0.9 });
  out.push({ id: 'bronca', rotulo: 'A bronca no vestiário', sobre: 'Às vezes acorda o time; às vezes perde o grupo.', nos: 1, eles: 1 });
  out.push({ id: 'calma', rotulo: 'A conversa calma: corrigir dois detalhes', sobre: 'Menos erro atrás; nada de milagre na frente.', nos: 0.97, eles: 0.86 });
  return out;
}

/* ------------------------------------------------------------------ jogar */

/** Gols de um tempo (Poisson pela média). */
function gols(r: Rng, media: number): number {
  const L = Math.exp(-Math.max(0.02, media));
  let k = 0, p = 1;
  do { k++; p *= r.next(); } while (p > L && k < 9);
  return k - 1;
}

const medias = (dif: number) => ({ nos: 0.66 * Math.exp(0.13 * dif), eles: 0.6 * Math.exp(-0.13 * dif) });
/** O saldo que a força dos dois times prometia (o jogo de sempre, sem plano). */
export const saldoEsperado43 = (dif: number) => { const m = medias(dif); return Math.round((m.nos - m.eles) * 2 * 100) / 100; };

function encaixe(v: Vida, j: JogoTec43, pl: Plano43): number {
  if (!pl.encaixa) return 1;
  const ganho = 0.06 + Math.max(0, trabalhoDoTecnico(v)) * 0.02;
  const ctx = contexto43(j.dif);
  if (pl.encaixa === ctx) return 1 + ganho;
  // O plano que vai contra o jogo: o favorito que se fecha, o azarão que se abre.
  return (pl.encaixa === 'favorito' && ctx === 'azarao') || (pl.encaixa === 'azarao' && ctx === 'favorito') ? 1 - ganho : 1;
}

function folegoDe(x: Tec43, j: JogoTec43): number { return x.folego && x.folego.ano === j.ano ? x.folego.valor : 0; }

/** O primeiro tempo: o plano escolhido. */
export function jogarPlano43(v: Vida, id: string, plano: string, ano = anoTemporada42(v)): string {
  const x = tec43De(v, ano);
  const j = x?.jogos.find(y => y.id === id);
  if (!x || !j || j.feito || j.meio) return 'O jogo não aconteceu.';
  const pl = planos43(x, j).find(o => o.id === plano) ?? planos43(x, j)[1];
  const r = rngDe(v.id, 'tec43_1t', j.id, pl.id);
  const fol = folegoDe(x, j);
  const m = medias(j.dif + fol);
  const enc = encaixe(v, j, pl);
  const a = gols(r, m.nos * pl.nos * enc * desenhoDe55(x).nos), b = gols(r, m.eles * pl.eles / enc * desenhoDe55(x).eles);
  if (pl.id !== 'poupar' && fol) x.folego = undefined;
  if (pl.id === 'poupar') x.folego = { ano: j.ano, valor: 0.6 };
  const placar: [number, number] = [a, b];
  const texto = a > b ? `${placar.join('–')} no intervalo: o plano funcionou.` : a < b ? `${placar.join('–')} no intervalo: ${oClube(j.adversario)} saiu na frente.` : `${placar.join('–')} no intervalo: jogo travado.`;
  j.meio = { plano: pl.id, placar, texto };
  return `${texto} O que você diz no vestiário?`;
}

function lider(v: Vida) { return habilidade(v, 'lideranca'); }

/** O segundo tempo: a decisão do intervalo — e o jogo fecha. */
export function jogarIntervalo43(v: Vida, id: string, troca: string, simulado = false, ano = anoTemporada42(v)): FeitoTec43 | undefined {
  const x = tec43De(v, ano);
  const p = tecnicoAtivo43(v);
  const j = x?.jogos.find(y => y.id === id);
  if (!x || !p || !j || j.feito || !j.meio) return undefined;
  const pl = planos43(x, j).find(o => o.id === j.meio!.plano) ?? planos43(x, j)[1];
  const op = trocas43(j).find(o => o.id === troca) ?? trocas43(j)[0];
  const r = rngDe(v.id, 'tec43_2t', j.id, pl.id, op.id);
  const m = medias(j.dif);
  const enc = encaixe(v, j, pl);
  let nos = m.nos * pl.nos * enc * op.nos * desenhoDe55(x).nos, eles = m.eles * pl.eles / enc * op.eles * desenhoDe55(x).eles;
  if (pl.id === 'pressao') nos *= 0.9;
  let bronca: boolean | undefined;
  if (op.id === 'bronca') { bronca = r.chance(clamp(0.45 + (lider(v) - 50) / 200 + (p.vestiario - 50) / 300, 0.2, 0.8)); nos *= bronca ? 1.3 : 0.9; eles *= bronca ? 0.9 : 1.1; }
  const [a1, b1] = j.meio.placar;
  const a = a1 + gols(r, nos), b = b1 + gols(r, eles);
  const res: FeitoTec43['resultado'] = a > b ? 'v' : a < b ? 'd' : 'e';
  const esperado = saldoEsperado43(j.dif);
  const desvio = Math.round(clamp(a - b - esperado, -4, 4) * 100) / 100;
  const heroi = heroiDo(x, j.ano, a, b, r);
  const f: FeitoTec43 = { plano: pl.id, troca: op.id, intervalo: [a1, b1], placar: [a, b], resultado: res, esperado, desvio, texto: textoDoJogo(x, j, pl, op, a, b, a1, b1, res, heroi, bronca, r), ...(heroi ? { heroi } : {}), ...(simulado ? { simulado: true } : {}) };
  j.feito = f;
  j.meio = undefined;
  consequencias(v, p, x, j, pl, op, f, bronca);
  // VIDA 50: o mata-mata da copa é a fase de oitavas de verdade (empate: os pênaltis, pelo moral do grupo).
  if (j.tipo === 'copa' && p.nivel >= 2) {
    const passou = res === 'v' || (res === 'e' && rngDe(v.id, 'tec50_pen', j.id).chance(clamp(0.5 + (p.vestiario - 50) / 200, 0.3, 0.7)));
    if (res === 'e') f.texto += passou ? ' Nos pênaltis, passaram.' : ' Nos pênaltis, caíram.';
    ((v.copas50 ??= {})[chaveCopa50(idDaCopa(paisDaCidade(p.municipioId)), j.ano, p.clube)] ??= {})['1'] = passou ? 'v' : 'd';
  }
  return f;
}

function heroiDo(x: Tec43, ano: number, a: number, b: number, r: Rng): string | undefined {
  const onze = onze43(x, ano);
  if (a > 0) {
    const frente = onze.filter(y => y.posicao === 'ataque' || y.posicao === 'meio');
    const w = frente.map(y => (y.forca ?? 60) - 40 + (y.papel === 'o craque' ? 25 : 0));
    let s = r.next() * w.reduce((t, k) => t + Math.max(1, k), 0);
    for (let i = 0; i < frente.length; i++) { s -= Math.max(1, w[i]); if (s <= 0) return frente[i].nome; }
    return frente[0]?.nome;
  }
  if (b === 0) return onze.find(y => y.posicao === 'goleiro')?.nome;
  return undefined;
}

function textoDoJogo(x: Tec43, j: JogoTec43, pl: Plano43, op: Troca43, a: number, b: number, a1: number, b1: number, res: FeitoTec43['resultado'], heroi: string | undefined, bronca: boolean | undefined, r: Rng): string {
  const placar = `${a}–${b}`;
  const reserva = x.elenco.filter(y => y.saiu === undefined && y.papel === 'reserva' && y.posicao === (op.id === 'fechar' ? 'defesa' : 'ataque'));
  const quem = reserva.length ? r.pick(reserva).nome : 'o reserva';
  const virada = a1 < b1 && a > b, cedeu = a1 > b1 && a < b;
  const meio =
    op.id === 'atacante' ? `${quem} entrou no lugar do volante${a > a1 ? ' e mudou o jogo' : ''}.`
      : op.id === 'fechar' ? `${quem} entrou para fechar${b > b1 ? ', e mesmo assim o gol saiu' : ''}.`
        : op.id === 'folego' ? 'As três trocas de uma vez deram outro ritmo.'
          : op.id === 'bronca' ? (bronca ? 'A bronca no vestiário acordou o time.' : 'A bronca não pegou: o time voltou nervoso.')
            : op.id === 'calma' ? 'A conversa calma arrumou a defesa.'
              : op.id === 'desenho' ? 'O desenho novo, sem troca nenhuma, confundiu a marcação.' : '';
  const fim = virada ? `Virada: ${placar}.` : cedeu ? `Tinha o jogo na mão e cedeu: ${placar}.` : res === 'v' ? `Vitória por ${placar}.` : res === 'd' ? `Derrota por ${placar}.` : `Empate em ${placar}.`;
  const h = heroi && res !== 'd' ? (b === 0 && a === 0 ? ` ${heroi} fechou o gol.` : ` ${heroi} foi o nome do jogo.`) : '';
  const ret = pl.id === 'retranca' && j.casa && res !== 'v' && j.dif > 0 ? ' Na saída, a torcida chamou o time de retranqueiro.' : '';
  return `${fim} ${meio}${h}${ret}`.replace(/\s+/g, ' ').trim();
}

/* ------------------------------------------------------------------ o que o jogo deixa */

function consequencias(v: Vida, p: PassagemDeTecnico, x: Tec43, j: JogoTec43, pl: Plano43, op: Troca43, f: FeitoTec43, bronca: boolean | undefined): void {
  const peso = j.peso * (j.tipo === 'classico' ? 1.5 : 1);
  const res = f.resultado;
  // A torcida: o resultado, o clássico, o jeito (a retranca em casa, o garoto que deu certo).
  let t = res === 'v' ? 3 * peso : res === 'd' ? -3.5 * peso : (j.dif > 1 ? -1 : 1) * peso * 0.5;
  if (pl.id === 'retranca' && j.casa && res !== 'v' && j.dif > 0) t -= 3;
  if (pl.id === 'ofensivo' && res === 'v') t += 1;
  // VIDA 42 · a mesma regra: perto do topo, sobe devagar (o "fica, professor" se ganha com o tempo).
  if (t > 0 && x.torcida > 70) t *= x.torcida > 80 ? 0.35 : 0.5;
  x.torcida = mudar(x.torcida, t);
  const tc = (x.torcidas[x.clube] ??= { relacao: x.torcida, gritos: 0, vaias: 0 });
  tc.relacao = x.torcida;
  if (res === 'v' && j.peso >= 2 && x.torcida >= 70) { tc.gritos++; tc.ultimo = { ano: j.ano, texto: `Gritaram o seu nome depois d${j.tipo === 'classico' ? 'o clássico' : 'o jogo'} contra ${oClube(j.adversario).replace(/^o /, 'o ')}.` }; }
  if (res === 'd' && x.torcida <= 30) { tc.vaias++; tc.ultimo = { ano: j.ano, texto: `"Burro!": o grito veio da arquibancada inteira contra ${oClube(j.adversario)}.` }; }
  // A diretoria: a pressão do cargo.
  p.pressao = Math.round(clamp(p.pressao + (res === 'v' ? -2 * j.peso : res === 'd' ? 3 * j.peso : 0.5)));
  // O vestiário: a bronca, o garoto, quem foi poupado.
  if (bronca !== undefined) p.vestiario = Math.round(clamp(p.vestiario + (bronca ? 2 : -4)));
  if (op.id === 'folego') for (const a of onze43(x, j.ano).slice(-3)) a.relacao = mudar(a.relacao, -2);
  if (pl.id === 'garoto') {
    const g = x.elenco.find(a => a.papel === 'garoto da base' && a.saiu === undefined);
    if (g) { const deu = res !== 'd'; g.relacao = mudar(g.relacao, deu ? 8 : 3); g.forca = Math.round(clamp((g.forca ?? 55) + (deu ? 2 : 1), 30, 95)); if (deu && f.heroi === g.nome) marca43(v, `Lançou ${g.nome}, da base, ${j.tipo === 'classico' ? 'no clássico' : `contra ${oClube(j.adversario)}`} — e ele decidiu.`); }
  }
  if (f.heroi) { const h = x.elenco.find(a => a.nome === f.heroi); if (h) h.relacao = mudar(h.relacao, 2); }
  const car = v.caminhos.tecnico;
  if (car && j.peso === 3) car.reputacao = clamp(car.reputacao + (res === 'v' ? 1 : res === 'd' ? -0.5 : 0));
  if (j.peso >= 2 && !f.simulado) escrever(v, { texto: `${j.titulo}, contra ${oClube(j.adversario)}: ${f.texto}`, relevancia: j.peso === 3 ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: res === 'v' ? 'bom' : res === 'd' ? 'ruim' : undefined });
  if (j.peso === 3 && res === 'v' && f.placar[0] - f.placar[1] >= 2) marcar(v, 'conquista', `${j.titulo}: ${f.placar.join('–')} sobre ${oClube(j.adversario)}, com você no banco.`, 2, { dominio: 'futebol', ocupacaoId: OCUPACAO_TECNICO });
}

/* ------------------------------------------------------------------ o ano */

/** O que o ano não jogou: o plano de sempre e o intervalo sem mudança. */
export function simularPendentesTec43(v: Vida, ano: number): void {
  const x = tec43De(v, ano);
  if (!x) return;
  for (const j of x.jogos) {
    if (j.feito) continue;
    if (!j.meio) jogarPlano43(v, j.id, 'equilibrado', ano);
    jogarIntervalo43(v, j.id, 'manter', true, ano);
  }
}

export function somaDosJogosTec43(x: Tec43, ano: number): number {
  const js = x.jogos.filter(j => j.ano === ano && j.feito);
  if (!js.length) return 0;
  const p = js.reduce((s, j) => s + j.peso, 0);
  const m = js.reduce((s, j) => s + j.feito!.desvio * j.peso, 0) / p;
  return Math.round(clamp(m * 0.45, -1, 1) * 10) / 10;
}

export function fecharLivroTec43(v: Vida, ano: number): Livro43 | undefined {
  const x = v.c43?.tec;
  if (!x || x.livro.some(l => l.ano === ano && l.linhas.length)) return undefined;
  const js = x.jogos.filter(j => j.ano === ano && j.feito);
  if (!js.length) return undefined;
  const vit = js.filter(j => j.feito!.resultado === 'v').length;
  const soma = somaDosJogosTec43(x, ano);
  const l: Livro43 = { ano, soma, linhas: js.map(j => ({ titulo: `${j.titulo} · ${oClube(j.adversario)}`, resultado: `${j.feito!.placar.join('–')}${j.feito!.simulado ? ' (sem você decidir)' : ''}` })), resumo: `${vit} ${vit === 1 ? 'vitória' : 'vitórias'} nos ${js.length} jogos marcantes ${doClube(x.clube)}; ${soma > 0.15 ? `as suas decisões levantaram o time no ano (+${soma.toFixed(1)})` : soma < -0.15 ? `as decisões pesaram contra (${soma.toFixed(1)})` : 'os jogos grandes não mudaram o ano'}.` };
  x.livro.push(l);
  if (x.livro.length > 30) x.livro.splice(0, x.livro.length - 30);
  return l;
}

/** O elenco envelhece: o veterano para, o garoto cresce, o craque às vezes é vendido, sobe outro da base. */
function anoDoElenco43(v: Vida, p: PassagemDeTecnico, x: Tec43, ano: number): void {
  const r = rngDe(v.id, 'tec43_ano', ano, x.clube);
  const reg = reguaDoElenco(p);
  for (const a of x.elenco) {
    if (a.saiu !== undefined) continue;
    a.idade = (a.idade ?? 25) + 1;
    const i = a.idade;
    a.forca = Math.round(clamp((a.forca ?? 60) + (i <= 21 ? r.int(1, 4) : i <= 27 ? r.int(0, 2) : i >= 31 ? -r.int(1, 3) : 0), 30, 95));
    if (a.papel === 'garoto da base' && i >= 21) a.papel = (a.forca ?? 0) >= reg ? 'titular' : 'reserva';
    if (i >= 35 && r.chance(0.6)) { a.saiu = v.t; x.livro.push({ ano, linhas: [], resumo: `${a.nome} pendurou as chuteiras${a.papel === 'o capitão' ? ' — o capitão' : ''}.` }); }
    else if (a.papel === 'o craque' && r.chance(p.nivel <= 2 ? 0.3 : 0.12)) { a.saiu = v.t; x.livro.push({ ano, linhas: [], resumo: `${a.nome}, o craque, foi vendido.${a.relacao >= 65 ? ' Ligou para agradecer.' : ''}` }); }
    else if (a.papel === 'reserva' && a.relacao <= 25 && r.chance(0.5)) { a.saiu = v.t; x.livro.push({ ano, linhas: [], resumo: `${a.nome} pediu para sair: não queria mais ficar no banco.` }); }
    if (a.barrado !== undefined && a.barrado < ano) a.barrado = undefined;
  }
  // Repor quem saiu (a diretoria contrata; a base sobe um garoto por ano).
  const vivos = x.elenco.filter(a => a.saiu === undefined);
  for (const pos of ['goleiro', 'defesa', 'meio', 'ataque'] as const) {
    const precisa = { goleiro: 2, defesa: 6, meio: 5, ataque: 5 }[pos] - vivos.filter(a => a.posicao === pos).length;
    for (let k = 0; k < precisa; k++) x.elenco.push(atleta(v, `${x.clube}_${ano}_${pos}_${k}`, pos, reg + r.normal() * 5, r.int(22, 30), 'reserva'));
  }
  if (!x.elenco.some(a => a.papel === 'o craque' && a.saiu === undefined)) {
    const melhor = x.elenco.filter(a => a.saiu === undefined && a.posicao !== 'goleiro').sort((a, b) => (b.forca ?? 0) - (a.forca ?? 0))[0];
    if (melhor) melhor.papel = 'o craque';
  }
  x.elenco.push({ ...atleta(v, `${x.clube}_${ano}_base`, r.pick(['meio', 'ataque', 'defesa'] as const), reg - 7 + r.int(0, 9), 17, 'garoto da base'), traco: r.pick(['promessa', 'abusado', 'tímido']) });
  if (!x.elenco.some(a => a.id === x.capitao && a.saiu === undefined)) {
    const novo = x.elenco.filter(a => a.saiu === undefined).sort((a, b) => (b.idade ?? 0) + b.relacao / 10 - ((a.idade ?? 0) + a.relacao / 10))[0];
    x.capitao = novo?.id;
    if (novo && novo.papel !== 'o craque') novo.papel = 'o capitão';
  }
  // Os que saíram ficam por um tempo na lista (a tela mostra os últimos); os muito antigos somem.
  x.elenco = x.elenco.filter(a => a.saiu === undefined || v.t - a.saiu < 36);
}

export function anoDoTec43(v: Vida): void {
  const p = tecnicoAtivo43(v);
  const x = v.c43?.tec;
  if (!x) return;
  const ano = anoQueFecha42(v);
  if (!p || x.clube !== p.clube) {
    // Saiu no meio do caminho (demitido, pediu para sair): o livro fecha com o que se jogou, e os outros jogos ficam sem você.
    const l = fecharLivroTec43(v, ano);
    if (l) l.resumo += ` O ano ${doClube(x.clube)} terminou sem você no banco.`;
    return;
  }
  simularPendentesTec43(v, ano);
  fecharLivroTec43(v, ano);
  anoDoElenco43(v, p, x, ano);
  if (x.torcida < 85) x.torcida = mudar(x.torcida, x.torcida > 55 ? -2 : x.torcida < 45 ? 2 : 0);
  (x.torcidas[x.clube] ??= { relacao: x.torcida, gritos: 0, vaias: 0 }).relacao = x.torcida;
}

/* ------------------------------------------------------------------ a torcida e a escada */

export function statusTorcidaTec43(rel: number): 'fica' | 'aprovado' | 'paciente' | 'desconfiada' | 'burro' {
  return rel >= 80 ? 'fica' : rel >= 62 ? 'aprovado' : rel >= 42 ? 'paciente' : rel >= 24 ? 'desconfiada' : 'burro';
}
export const NOME_TORCIDA_TEC43: Record<ReturnType<typeof statusTorcidaTec43>, string> = { fica: 'fica, professor!', aprovado: 'aprovado', paciente: 'paciente', desconfiada: 'desconfiada', burro: 'o grito de burro' };

export function escadaDoTecnico43(v: Vida): { nome: string; feito: boolean; falta?: string }[] {
  const c = v.caminhos.tecnico;
  const pais = c?.passagens.length ? paisDaCidade(c.passagens[c.passagens.length - 1].municipioId) : 'BR';
  const nivelMax = Math.max(0, ...(c?.passagens.filter(p => !p.selecao).flatMap(p => [p.nivel, ...p.temporadas.map(t => t.nivel)]) ?? []));
  const titulosElite = c?.passagens.some(p => p.temporadas.some(t => t.nivel === 4 && t.colocacao === 1)) ?? false;
  const continental = c?.passagens.some(p => p.temporadas.some(t => t.continental?.fase === 'campeão')) ?? false;
  const selecao = c?.passagens.some(p => p.selecao) ?? false;
  const res = c ? resumoDoTecnico(c) : undefined;
  const div = (n: number) => divisaoDoNivel(n, pais) || `a divisão ${n}`;
  return [
    { nome: 'O primeiro comando', feito: !!c?.passagens.length },
    { nome: `No banco ${div(2).replace(/^(a|o|as|os) /, '')}`, feito: nivelMax >= 2, falta: 'Um acesso, ou um convite de um clube das divisões nacionais.' },
    { nome: `No banco ${div(3).replace(/^(a|o|as|os) /, '')}`, feito: nivelMax >= 3, falta: 'Subir com o time, ou fazer nome para ser chamado de cima.' },
    { nome: `Na elite (${div(4).replace(/^(a|o) /, '')})`, feito: nivelMax >= 4, falta: 'A elite chama quem sobe e quem segura vestiário: títulos, acessos, poucas demissões.' },
    { nome: 'Campeão da elite', feito: titulosElite, falta: `Ganhar ${div(4)}.${res ? ` Até aqui: ${res.titulos} ${res.titulos === 1 ? 'título' : 'títulos'} na carreira.` : ''}` },
    { nome: 'A copa continental', feito: continental, falta: 'Classificar na elite e ganhar a copa do continente.' },
    { nome: 'A seleção', feito: selecao, falta: 'Nome grande e títulos na elite: a federação liga.' }
  ];
}

/* ------------------------------------------------------------------ o gancho da temporada */

GANCHOS_TECNICO43.temporada = (v: Vida, p: PassagemDeTecnico) => {
  if (p.selecao || tecnicoAtivo43(v) !== p) return { forca: 0, decisivo: 0 };
  const ano = anoQueFecha42(v);
  simularPendentesTec43(v, ano);
  const x = v.c43?.tec;
  const s = x ? somaDosJogosTec43(x, ano) : 0;
  // VIDA 50: os jogos de liga valem na tabela — o jogo do título (ou do acesso) mais que todos.
  const PESO: Record<string, number> = { estreia: 0.3, classico: 0.5, pressao: 0.45, decisivo: 1.6 };
  let liga = 0;
  for (const j of x?.jogos ?? []) if (j.ano === ano && j.feito && PESO[j.tipo]) liga += j.feito.resultado === 'v' ? PESO[j.tipo] : j.feito.resultado === 'e' ? 0 : -PESO[j.tipo] * 0.8;
  return { forca: Math.round((s + liga) * 100) / 100, decisivo: Math.round(s * 5) / 10 };
};

/** A chance de vitória (para a tela: favorito, azarão), pela força dos dois. */
export const chanceDoJogo43 = (dif: number) => Math.round(sigmoide(dif / 2.2) * 100);
