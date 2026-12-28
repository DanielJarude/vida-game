/**
 * VIDA 42 · A TEMPORADA VIVIDA DO ATLETA. Cinco eventos marcantes por ano — o resto da temporada é simulado pelo motor
 * de sempre (`esporte.fecharTemporada`, `esports25.jogarTemporada`), e os cinco pesam na nota do ano (por um gancho).
 *
 *   COLETIVO  (futebol, futsal, basquete, vôlei)  a estreia, o clássico, o jogo grande da copa, o jogo de pressão, a reta
 *             final. Em cada um: arriscar, jogar para o time, provocar, poupar-se — ou jogar no sacrifício, machucado.
 *   CIRCUITO  (tênis, natação, atletismo)  as competições do ano no degrau (do torneio da cidade aos Jogos Olímpicos), o
 *             pico da preparação escolhido no começo do ano; em cada prova: atacar, ser consistente, só se classificar.
 *   LUTA      as lutas do ano, o corte de peso da temporada, a estratégia (pressão, contra-ataque, levar para o chão, pontos),
 *             o cartel, o ranking, o cinturão.
 *   ESPORTS   as partidas decisivas do split: a estreia, o clássico do cenário, a semifinal, a final, o Mundial.
 */
import type { CarreiraEsportiva, Dominio, Vida } from '../../tipos';
import type { Esports25, Temporada25 } from '../../v25/esports/tipos25';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { flex, ge } from '../../texto';
import { habilidade } from '../../sistemas/frentes';
import { marcar } from '../../sistemas/marcas';
import { categoriaDeLuta } from '../../sistemas/provas';
import { lesaoAtiva, lesionar } from '../../sistemas/lesoes';
import { somarAoNome } from '../../sistemas/notoriedade';
import { GANCHOS_ESPORTE42, barraDaDivisao, nomeDaModalidade, nomeDeClube, ultimoClubeDe } from '../../sistemas/esporte';
import { clubesNaDivisao, colocacaoNaTabela, forcaNaLiga, ligaDe, vagasContinentais, VAGAS_POR_DIVISAO } from '../../sistemas/ligas';
import { chaveCopa50, classificadoParaContinental, comFixos50, confederacaoDe, copaContinental, copaNacional, copasDeQuadra, idContinental, idDaCopa, idMundialDeClubes, mundialDeClubes, daCompeticaoId, nomeDaCompeticao, type Fixos50 } from '../../sistemas/competicoes';
import { clubePorNome, clubesDoPais, doClube, oClube, peloClube } from '../../dados/clubes';
import { paisDaCidade } from '../../dados/lugares';
import { ESTILOS26 } from '../../v26/esporte/estilos26';
import { GANCHOS_ESPORTS42, ativa25, equipesDoCenario29, forcaDoNivel, nivelDeJogo25 } from '../../v25/esports/esports25';
import { JOGOS25 } from '../../v25/esports/jogos25';
import type { Esp42, Familia42, Feito42, Jogo42, Livro42 } from '../tipos42';
import { ano42, anoQueFecha42, anoTemporada42, c42De, mudar, nome42, sigmoide } from '../comum42';
import { grupoInicial42, notaDoGrupo42 } from './grupo42';
import { vagas53 } from '../../v53/vagas53';
import { escopo73, registrarPodio73 } from '../../sistemas/podio73';
import { paisEsportivo } from '../../sistemas/selecao';
import { jogosDoAno57, podeNosJogos57 } from '../../dados57/calendario57';
import { pesoDaTorcida42, reagirAoJogo42, trocarDeTorcida42 } from './torcida42';

/* ------------------------------------------------------------------ quem é atleta agora */

export const FAMILIA_DA_MODALIDADE42: Partial<Record<Dominio, Familia42>> = { futebol: 'coletivo', futsal: 'coletivo', basquete: 'coletivo', volei: 'coletivo', tenis: 'circuito', natacao: 'circuito', atletismo: 'circuito', lutas: 'luta' };

/** O atleta profissional (com contrato ou competindo) desta vida — a carreira esportiva ou a de e-sports. */
export function atletaAtivo42(v: Vida): { familia: Familia42; e?: CarreiraEsportiva; es?: Esports25 } | undefined {
  const e = v.caminhos.esporte;
  // VIDA 66: sem clube (o contrato acabou e ninguém renovou), não há jogo, vestiário nem torcida até assinar de novo.
  if (e && e.fase === 'profissional' && e.suspensoAte === undefined && !ultimoClubeDe(e) && FAMILIA_DA_MODALIDADE42[e.modalidade]) return { familia: FAMILIA_DA_MODALIDADE42[e.modalidade]!, e };
  const es = v.esports25;
  if (ativa25(es) && (es.fase === 'profissional' || es.fase === 'competitivo')) return { familia: 'esports', es };
  return undefined;
}

/** Onde a carreira acontece (o clube, a academia, a equipe, a organização). */
export function casaDoAtleta42(a: NonNullable<ReturnType<typeof atletaAtivo42>>): string {
  return a.e ? a.e.clube : a.es?.equipe?.nome ?? 'sem equipe';
}

/* ------------------------------------------------------------------ o estado */

export function esp42De(v: Vida, ano = anoTemporada42(v)): Esp42 | undefined {
  const a = atletaAtivo42(v);
  if (!a) return undefined;
  const c = c42De(v);
  const casa = casaDoAtleta42(a);
  if (!c.esp || c.esp.familia !== a.familia) {
    c.esp = { familia: a.familia, ano: 0, jogos: [], grupo: [], confianca: 55, moral: 50, torcida: 50, feitas: {}, livro: [], clube: casa };
  }
  const x = c.esp;
  // Mudou de clube (ou de equipe): outro vestiário, outro técnico.
  if (x.clube !== casa || !x.grupo.length) {
    if (x.clube && x.clube !== casa) x.livro.push({ ano: ano42(v), linhas: [], resumo: `Saiu ${x.clube === 'sem equipe' ? 'de jogar por conta' : doClube(x.clube)} para ${casa === 'sem equipe' ? 'jogar por conta' : a.familia === 'coletivo' ? oClube(casa) : casa}.` });
    if (x.clube !== casa) trocarDeTorcida42(v, x, x.clube, casa);
    // VIDA 50: quem troca de clube no meio do ano não joga a mesma copa por dois — as fases pendentes saem; se ainda não
    // jogou nenhuma, as copas passam a ser as do clube novo.
    const jogouCopa = !!x.copas50?.[ano] && x.jogos.some(j => j.copa && j.feito && j.ano === ano);
    if (x.ano === ano) x.jogos = x.jogos.filter(j => !j.copa || j.feito);
    refazerCalendario66(v, x, a, x.clube, casa, ano);
    x.clube = casa;
    if (x.ano === ano && !jogouCopa && a.familia === 'coletivo' && a.e) prepararCopas50(v, x, a.e, paisDaCidade(a.e.municipioId), ano);
    x.grupo = grupoInicial42(v, a, casa);
    x.confianca = 50; x.moral = 45;
  }
  // VIDA 66: o save que já trazia o calendário do clube anterior (a troca era deste ano) se conserta na primeira leitura.
  else if (x.ano === ano && x.calendarioDe === undefined) {
    if (x.livro.some(l => !l.linhas.length && l.ano >= ano - 1 && l.resumo.startsWith('Saiu '))) refazerCalendario66(v, x, a, undefined, casa, ano);
    x.calendarioDe = casa;
  }
  if (a.familia === 'luta' && !x.cartel) x.cartel = { v: 0, d: 0, e: 0, nocautes: 0, finalizacoes: 0, promotora: promotora42(a.e!.nivel), ranking: 60 - a.e!.nivel * 10 };
  if (a.familia === 'circuito' && x.ranking === undefined) x.ranking = rankingInicial(a.e!);
  if (!x.rival && a.familia !== 'coletivo') x.rival = rivalInicial(v, a);
  if (x.ano !== ano) { x.ano = ano; x.jogos = calendario42(v, a, ano); x.calendarioDe = casa; x.pico = undefined; if (a.familia === 'coletivo' && a.e) prepararCopas50(v, x, a.e, paisDaCidade(a.e.municipioId), ano); }
  // VIDA 50: a vaga continental que dependia da tabela que ainda não tinha fechado.
  else if (a.e && x.copas50?.[ano] && x.copas50[ano].continental === undefined) {
    const pais = paisDaCidade(a.e.municipioId);
    const vaga = vagaContinental50(v, a.e, pais, ano);
    if (vaga !== undefined) { x.copas50[ano].continental = vaga; if (vaga) continental50(v, x, a.e, pais, ano); }
  }
  return x;
}

/**
 * VIDA 66 · A TROCA DE CLUBE NO CALENDÁRIO. A mesa do atleta lê a temporada nova assim que o ano fecha, antes de a
 * proposta ser respondida: o calendário nascia com o clube antigo e, depois do sim, só as copas eram refeitas — o ano
 * inteiro se jogava com a divisão, o clássico e os adversários de antes. Agora o que já foi jogado fica (marcado com o
 * clube por quem foi) e cada jogo que falta passa a ser o do clube novo. No circuito e na luta, quem compete é a
 * pessoa: o calendário não muda com a academia.
 */
function refazerCalendario66(v: Vida, x: Esp42, a: NonNullable<ReturnType<typeof atletaAtivo42>>, de: string | undefined, para: string, ano: number): void {
  if (x.ano !== ano || (a.familia !== 'coletivo' && a.familia !== 'esports')) return;
  if (de && de !== para) {
    for (const j of x.jogos) if (j.feito) j.clube ??= de;
    x.notas50 = x.notas50?.filter(n => n.ano !== ano);
  }
  const ficam = x.jogos.filter(j => j.feito || j.copa);
  const jogados = new Set(ficam.map(j => j.id));
  // E-sports: a final é de quem passou da semifinal com a equipe de agora.
  const semi = ficam.some(j => j.tipo === 'playoff');
  const novos = calendario42(v, a, ano).filter(j => !jogados.has(j.id) && !(semi && j.tipo === 'final' && a.familia === 'esports'));
  x.jogos = [...ficam, ...novos].sort((p, q) => p.mes - q.mes);
  x.calendarioDe = para;
}

/** O jogo foi pelo clube de agora? (O que se jogou por outro não mexe na tabela deste.) */
const deAgora66 = (x: Esp42, j: Jogo42) => j.clube === undefined || j.clube === x.clube;

const rankingInicial = (e: CarreiraEsportiva) => [0, 420, 180, 70, 25][e.nivel];

function rivalInicial(v: Vida, a: NonNullable<ReturnType<typeof atletaAtivo42>>): Esp42['rival'] {
  const hab = a.e ? habilidade(v, a.e.modalidade) : nivelDeJogo25(a.es!);
  return { nome: nome42(v, `rival_${a.familia}`, Math.max(18, idade(v) - 1), (v.eu as { genero?: string }).genero === 'feminino' ? 'feminino' : 'masculino'), forca: Math.round(clamp(hab + 2)), desde: v.t, vencidas: 0, perdidas: 0 };
}

export function promotora42(nivel: number): string {
  return ['', 'uma promotora regional', 'uma promotora nacional', 'a maior promotora do país', 'a maior organização do mundo'][nivel] ?? 'uma promotora';
}

/* ------------------------------------------------------------------ o calendário */

/** VIDA 73: os Jogos na agenda só no ano em que existem e quando a modalidade e o país podem ir (o calendário real). */
const anoOlimpico = (v: Vida, d: Dominio, a: number) => !!jogosDoAno57(a) && podeNosJogos57(d, a, v.eu.genero === 'feminino', paisEsportivo(v), idade(v), false).ok;
const anoPan = (a: number) => a >= 1951 && (a - 1951) % 4 === 0;
const mundialNatacao = (a: number) => [1973, 1975, 1978, 1982, 1986, 1991, 1994, 1998].includes(a) || (a >= 2001 && (a % 2 === 1 || a === 2022 || a === 2024));
const mundialAtletismo = (a: number) => a === 1983 || a === 1987 || a === 2022 || (a >= 1991 && a % 2 === 1);

/** As cidades do país onde há clube (para os adversários das quadras, que não têm catálogo). */
function cidadesDoPais(pais: string): string[] { return [...new Set(clubesDoPais(pais).map(c => c.cidade))]; }

/** Os rivais da cidade (ou do estado) no futebol — o clássico. */
export function classicosDe42(clube: string, pais: string): string[] {
  const c = clubePorNome(clube, pais);
  if (!c) return [];
  const todos = clubesDoPais(pais).filter(x => x.nome !== clube);
  const porte = (x: { porte: string }) => (x.porte === 'grande' ? 2 : x.porte === 'tradicional' ? 1 : 0);
  const mesma = todos.filter(x => x.cidade === c.cidade).sort((a, b) => porte(b) - porte(a));
  if (mesma.length) return mesma.slice(0, 3).map(x => x.nome);
  const uf = c.cidade.split('-').pop();
  return todos.filter(x => uf && x.cidade.endsWith(`-${uf}`)).sort((a, b) => porte(b) - porte(a)).slice(0, 2).map(x => x.nome);
}

export function calendario42(v: Vida, a: NonNullable<ReturnType<typeof atletaAtivo42>>, ano: number): Jogo42[] {
  const r = rngDe(v.id, 'cal42', ano, casaDoAtleta42(a));
  const J = (k: number, mes: number, tipo: string, titulo: string, adversario: string, peso: 1 | 2 | 3, rival?: boolean): Jogo42 => ({ id: `j42_${ano}_${k}`, ano, mes, tipo, titulo, adversario, peso, ...(rival ? { rival: true } : {}) });
  if (a.familia === 'coletivo') {
    const e = a.e!;
    const pais = paisDaCidade(e.municipioId);
    const futebol = e.modalidade === 'futebol';
    let pool: string[] = futebol ? clubesNaDivisao(v, e.nivel, e.clube, pais).map(c => c.nome) : [];
    if (!pool.length) { const cs = cidadesDoPais(pais).filter(m => m !== e.municipioId); for (let k = 0; k < 8 && cs.length; k++) pool.push(nomeDeClube(cs[Math.floor(r.next() * cs.length)], `adv42_${ano}_${k}`, e.modalidade)); }
    pool = [...new Set(pool)].filter(x => x !== e.clube);
    const pegar = () => pool.length ? pool.splice(Math.floor(r.next() * pool.length), 1)[0] : 'um time da divisão';
    // VIDA 53 (0.3): o clássico muda de rival de um ano para o outro, quando a cidade tem mais de um.
    const classicos = futebol ? classicosDe42(e.clube, pais) : [];
    const classico = classicos.length ? vagas53(v, `cal53_classico_${e.clube}`, classicos, x => x, ano, 1, 2)[0] : undefined;
    const ex = (e.transferencias ?? []).filter(x => x.para === e.clube || x.de !== e.clube).map(x => x.de).filter(x => x && x !== e.clube && pool.includes(x))[0];
    const nomeJogo = (x: string) => (futebol ? oClube(x) : x);
    // VIDA 50: os jogos da liga valem na tabela (o peso de cada um) e dizem o que está em jogo; a copa entra fase a fase
    // (`prepararCopas50`), com os adversários de verdade do caminho.
    const ctx = contextoDaLiga50(v, e, pais, ano);
    const decide = ctx.meta !== 'meio';
    // VIDA 53 (0.3): fixos só a estreia, o jogo grande (o clássico ou o líder) e o que decide; as duas vagas do meio saem
    // de um banco de datas com memória (o confronto direto, a volta ao ex-clube, a viagem longa, o desfalque, o tabu, a
    // sequência de três jogos em sete dias) — e pesam pela vaga (a de junho mais que a de agosto), não pelo tipo.
    const confronto = ctx.meta === 'rebaixamento' ? 'O confronto direto contra a queda' : ctx.meta === 'titulo' ? 'O confronto direto pelo topo' : ctx.meta === 'acesso' ? 'O confronto direto pelo acesso' : 'O jogo da pressão (o time vem de três sem vencer)';
    const banco: { id: string; tipo: string; titulo: () => string; adv: () => string; emJogo: string }[] = [
      { id: 'confronto', tipo: 'confronto', titulo: () => confronto, adv: pegar, emJogo: ctx.meta === 'meio' ? 'Uma vitória acaba com a crise; outra derrota a aprofunda.' : `Seis pontos: o adversário briga pelo mesmo que vocês. ${ctx.leitura}` },
      ...(ex ? [{ id: 'ex_clube', tipo: 'ex_clube', titulo: () => `Contra o ex-clube: ${nomeJogo(ex)}`, adv: () => ex, emJogo: 'O reencontro: a sua torcida antiga vai estar lá.' }] : []),
      { id: 'virada', tipo: 'virada', titulo: () => (ctx.meta === 'rebaixamento' ? 'A virada do turno, na beira da zona' : 'A virada do turno: o jogo que separa'), adv: pegar, emJogo: ctx.meta === 'meio' ? 'Metade do campeonato: daqui o time sobe para a briga ou afunda de vez.' : `A segunda metade começa aqui. ${ctx.leitura}` },
      { id: 'viagem', tipo: 'viagem', titulo: () => 'A viagem mais longa do ano', adv: pegar, emJogo: 'Horas de estrada ou de avião, gramado ruim e a torcida contra: ponto fora de casa vale ouro.' },
      { id: 'desfalque', tipo: 'desfalque', titulo: () => 'Sem o capitão: o colega se machucou na semana', adv: pegar, emJogo: 'O time sem a referência: alguém precisa chamar a responsabilidade.' },
      { id: 'tabu', tipo: 'tabu', titulo: () => 'O tabu: anos sem vencer naquele estádio', adv: pegar, emJogo: 'Quebrar o tabu vale mais que três pontos para a torcida.' },
      { id: 'maratona', tipo: 'maratona', titulo: () => 'O terceiro jogo em sete dias', adv: pegar, emJogo: 'O cansaço joga junto: quem aguentar o segundo tempo leva.' }
    ];
    const [m1, m2] = vagas53(v, `cal53_meio_${e.modalidade}`, banco, x => x.id, ano, 2, 3);
    const lista: Jogo42[] = [
      { ...J(0, futebol && pais === 'BR' ? 1 : 2, 'estreia', 'A estreia da temporada', pegar(), 1), liga: 0.04, emJogo: `A estreia na liga: a vitória já conta na tabela. ${ctx.leitura}` },
      classico ? { ...J(1, 4, 'classico', `O clássico contra ${nomeJogo(classico)}`, classico, 2), liga: 0.07, emJogo: 'Três pontos e a cidade: o clássico pesa na tabela e na torcida.' } : { ...J(1, 4, 'lider', 'O jogo contra o líder', pegar(), 2), liga: 0.07, emJogo: 'Encostar em cima ou ficar para trás: vale mais que três pontos.' },
      { ...J(2, 6, m1.tipo, m1.titulo(), m1.adv(), 2), liga: 0.08, emJogo: m1.emJogo },
      { ...J(3, 8, m2.tipo, m2.titulo(), m2.adv(), 1), liga: 0.05, emJogo: m2.emJogo },
      { ...J(4, 11, 'final', ctx.titulo, pegar(), 3), liga: decide ? 0.28 : 0.12, emJogo: ctx.final, meta50: ctx.meta }
    ];
    // Em casa: a estreia, o clássico (um ano em casa, outro fora) e o jogo que decide; fora: o confronto e a volta ao ex-clube.
    lista.forEach(j => { const k = Number(j.id.split('_').pop()); j.casa = k === 0 || k === 4 || (k === 1 && ano % 2 === 0); });
    return lista;
  }
  if (a.familia === 'circuito') {
    const e = a.e!;
    const br = paisDaCidade(e.municipioId) === 'BR';
    const d = e.modalidade;
    const out: Jogo42[] = [];
    // VIDA 66: o adversário é do mesmo naipe (antes, o nome saía ao acaso: a tenista enfrentava "Paulo"), e o torneio tem o
    // nome da época e do circuito dela (WTA) ou dele (ATP).
    const fem = v.eu.genero === 'feminino';
    const adv = (k: number) => nome42(v, `adv42_${ano}_${k}`, 24, fem ? 'feminino' : 'masculino');
    const t500 = fem ? (ano >= 2021 ? 'um WTA 500' : ano >= 2009 ? 'um WTA Premier' : 'um torneio grande do circuito') : ano >= 2009 ? 'um ATP 500' : 'um torneio grande do circuito';
    const t1000 = fem ? (ano >= 2021 ? 'um WTA 1000' : ano >= 2009 ? 'um WTA Premier' : 'um torneio grande do circuito') : ano >= 2009 ? 'um Masters 1000' : ano >= 1990 ? 'um Masters' : 'um torneio grande do circuito';
    const rivalNome = c42De(v).esp?.rival?.nome;
    if (d === 'tenis') {
      const niv = [
        [],
        ['um torneio Future no interior', 'um Future fora do país', 'o primeiro Challenger do ano', 'o torneio da sua cidade', 'o Future que fecha a temporada'],
        ['um Challenger', 'o qualifying de um Grand Slam', 'um Challenger em saibro', 'um torneio do circuito principal (convite)', 'o Challenger que fecha o ano'],
        ['um torneio do circuito principal', t500, 'Roland Garros', 'Wimbledon', 'o US Open'],
        ['o Australian Open', t1000, 'Roland Garros', anoOlimpico(v, d, ano) ? 'os Jogos Olímpicos' : 'Wimbledon', 'o US Open']
      ][e.nivel];
      niv.forEach((t, k) => out.push(J(k, [1, 3, 5, 7, 9][k], /Jogos/.test(t) ? 'olimpiada' : /Slam|Roland|Wimbledon|Open/.test(t) ? 'slam' : 'torneio', t.charAt(0).toUpperCase() + t.slice(1), k === 3 && rivalNome ? rivalNome : adv(k), (/Jogos|Wimbledon|Roland|Open$/.test(t) ? 3 : k === 4 ? 2 : 1) as 1 | 2 | 3, k === 3 && !!rivalNome)));
      return out;
    }
    const prova = d === 'natacao' ? 'a piscina' : 'a pista';
    const nac = br ? (d === 'natacao' ? 'o Troféu Brasil' : 'o Troféu Brasil de Atletismo') : 'o campeonato nacional';
    const lista: [string, string, 1 | 2 | 3][] = [
      [`o campeonato ${br ? 'estadual' : 'regional'}`, 'regional', 1],
      [e.nivel >= 2 ? nac : `o torneio aberto da capital`, 'nacional', e.nivel >= 2 ? 2 : 1],
      [e.nivel >= 3 ? (br ? 'o Sul-Americano' : 'o campeonato continental') : 'a seletiva para a seleção', 'seletiva', 2],
      [e.nivel >= 3 && anoPan(ano) ? 'os Jogos Pan-Americanos' : e.nivel >= 3 ? (d === 'atletismo' && ano >= 2010 ? 'uma etapa da Diamond League' : 'uma etapa da Copa do Mundo') : `o ${br ? 'Brasileiro' : 'nacional'} de inverno`, 'continental', 2],
      [e.nivel >= 4 && anoOlimpico(v, d, ano) ? 'os Jogos Olímpicos' : e.nivel >= 4 && (d === 'natacao' ? mundialNatacao(ano) : mundialAtletismo(ano)) ? 'o Campeonato Mundial' : e.nivel >= 3 ? nac : 'a final do circuito', 'final', 3]
    ];
    lista.forEach(([t, tipo, peso], k) => out.push(J(k, [2, 4, 6, 8, 10][k], /Olímpicos/.test(t) ? 'olimpiada' : /Mundial/.test(t) ? 'mundial' : tipo, `${t.charAt(0).toUpperCase()}${t.slice(1)}`, k >= 3 && rivalNome ? rivalNome : `${adv(k)} e o resto do quadro em ${prova}`, peso, k >= 3 && !!rivalNome)));
    return out;
  }
  if (a.familia === 'luta') {
    const e = a.e!;
    const x = c42De(v).esp;
    const cart = () => `${r.int(4, 18)}-${r.int(0, 6)}`;
    const rivalNome = x?.rival?.nome;
    const titulo = x?.cartel && x.cartel.ranking <= 3;
    return [0, 1, 2, 3, 4].map(k => {
      const ultima = k === 4;
      const nome = ultima && rivalNome ? rivalNome : nome42(v, `adv42_luta_${ano}_${k}`, 27, (v.eu as { genero?: string }).genero === 'feminino' ? 'feminino' : 'masculino');
      const tipo = ultima && titulo ? 'cinturao' : k === 2 ? 'card_principal' : 'luta';
      const t = tipo === 'cinturao' ? `A luta pelo cinturão, contra ${nome}` : tipo === 'card_principal' ? `A luta principal da noite, contra ${nome} (${cart()})` : `Luta contra ${nome} (${cart()})`;
      return J(k, [2, 4, 6, 8, 11][k], tipo, t, nome, (tipo === 'cinturao' ? 3 : tipo === 'card_principal' ? 2 : 1) as 1 | 2 | 3, ultima && !!rivalNome);
    }).slice(0, e.nivel >= 2 ? 5 : 4);
  }
  // E-sports.
  const es = a.es!;
  const br = paisDaCidade(v.moradia.municipioId) === 'BR';
  const pool = equipesDoCenario29(es.jogo, es.nivel, v.id, ano, br).filter(n => n !== es.equipe?.nome);
  const pegar = (k: number) => pool.length ? pool[(k * 7 + Math.floor(r.next() * pool.length)) % pool.length] : 'uma equipe do cenário';
  const solo = JOGOS25[es.jogo].porEquipe(ano) === 1;
  return [
    J(0, 2, 'estreia', solo ? 'A primeira etapa do circuito' : 'A estreia do split', pegar(0), 1),
    J(1, 4, 'classico', solo ? 'O confronto com o rival do cenário' : `O clássico do cenário contra ${pegar(1)}`, pegar(1), 2),
    J(2, 6, 'playoff', solo ? 'A etapa decisiva' : 'A semifinal dos playoffs', pegar(2), 2),
    J(3, 7, 'final', solo ? 'A final do circuito' : 'A final do split', pegar(3), 3),
    es.nivel >= 4 ? J(4, 10, 'mundial', 'O Mundial', pegar(4), 3) : J(4, 10, 'promocao', es.nivel <= 2 ? 'A série de promoção' : 'O torneio internacional (a vaga)', pegar(4), 2)
  ];
}


/* ------------------------------------------------------------------ VIDA 50: a temporada que se decide */

export type Meta50 = 'titulo' | 'continental' | 'acesso' | 'rebaixamento' | 'meio';

/** Onde o time deve brigar no ano (a projeção da mesma tabela do país) e o que o jogo que decide põe em jogo. */
export function contextoDaLiga50(v: Vida, e: CarreiraEsportiva, pais: string, ano: number): { projecao: number; meta: Meta50; titulo: string; final: string; leitura: string } {
  const n = e.nivel === 1 ? 12 : VAGAS_POR_DIVISAO;
  let projecao = 10;
  if (e.modalidade === 'futebol') { try { projecao = colocacaoNaTabela(v, pais, ano, e.clube, e.nivel, 0, 0); } catch { /* país sem tabela */ } }
  else { const ant = [...(e.temporadas ?? [])].reverse().find(t => t.clube === e.clube && t.nivel === e.nivel); if (ant) projecao = ant.colocacao; }
  const futebol = e.modalidade === 'futebol';
  const meta: Meta50 = projecao <= 2 ? 'titulo' : futebol && e.nivel === 4 && projecao <= vagasContinentais(pais) ? 'continental' : e.nivel < 4 && projecao <= 4 ? 'acesso' : e.nivel >= 2 && projecao >= n - 4 ? 'rebaixamento' : 'meio';
  const quadra = e.modalidade === 'basquete' || e.modalidade === 'volei';
  const cont = futebol ? nomeDaCompeticao(idContinental(confederacaoDe(pais))) : 'competição continental';
  const T: Record<Meta50, [string, string, string]> = {
    titulo: [quadra ? 'A final da liga' : 'O jogo que decide o título', 'Vencer deixa o título nas suas mãos; perder entrega a taça a quem vem atrás.', `A previsão do ano põe vocês entre os que brigam pelo título (${projecao}º).`],
    continental: [`O jogo da vaga na ${cont}`, `Vencer garante a vaga na ${cont}; perder pode tirá-la.`, `A previsão: vocês brigam por vaga na ${cont} (${projecao}º).`],
    acesso: ['O jogo do acesso', 'Vencer deixa o acesso perto; perder entrega a vaga a quem vem atrás.', `A previsão: vocês brigam pelo acesso (${projecao}º).`],
    rebaixamento: ['O jogo contra a queda', 'Vencer é escapar da queda; perder deixa o time na beira do rebaixamento.', `A previsão é de sufoco: o time briga contra a queda (${projecao}º).`],
    meio: ['A reta final: o último jogo grande do ano', 'Vencer sobe na tabela; perder desce.', `A previsão: um ano de meio de tabela (${projecao}º).`]
  };
  return { projecao, meta, titulo: T[meta][0], final: T[meta][1], leitura: T[meta][2] };
}

const TUDO50: Fixos50 = { g: 'v', '0': 'v', '1': 'v', '2': 'v', '3': 'v', '4': 'v', 'm:quartas': 'v', 'm:semifinal': 'v' };
const FASE50 = ['a primeira fase', 'as oitavas de final', 'as quartas de final', 'a semifinal', 'a final'];
const PROXIMA50 = ['as oitavas', 'as quartas', 'a semifinal', 'a final', 'o título'];
const MES50: Record<string, number[]> = { copa: [5, 6, 7, 8, 10], cont: [6, 7, 8, 9, 11] };
const doAdv50 = (x: string) => (/^(um|uma|o |a )/.test(x) ? x : oClube(x));
const ORDEM50 = ['primeira fase', 'oitavas', 'quartas', 'semifinal', 'vice', 'campeão'];

function fixos50(v: Vida, id: string, ano: number, clube: string): Fixos50 {
  return ((v.copas50 ??= {})[chaveCopa50(id, ano, clube)] ??= {});
}

/** Uma fase de copa como jogo do ano (o adversário de verdade do caminho; o que está em jogo). */
function jogoDeCopa50(id: string, ano: number, k: number, caminho: string[], comGrupos: boolean): Jogo42 {
  const adv = caminho[comGrupos ? k - 1 : k] ?? 'um adversário';
  const nome = nomeDaCompeticao(id);
  const da = daCompeticaoId(id);
  const mes = (id.startsWith('cont:') ? MES50.cont : MES50.copa)[k];
  return {
    id: `j42_${ano}_c${id.replace(/[^a-z0-9]/gi, '')}_${k}`, ano, mes, tipo: k === 4 ? 'copa_final' : 'copa', peso: k === 4 ? 3 : 2,
    titulo: `${nome}: ${FASE50[k]}, contra ${doAdv50(adv)}`, adversario: adv, casa: k % 2 === 0,
    copa: { id, k: String(k), caminho }, emJogo: k === 4 ? `A final ${da}: vencer é o título; perder é o vice.` : `Vencer: ${PROXIMA50[k]} ${da}. Perder: fora ${da}.`
  };
}

/**
 * As copas do ano como jogos de verdade: as fases de antes das quartas correm sozinhas (a força do time), e de lá em
 * diante cada fase é um jogo que você joga — vencer leva à próxima; perder acaba a campanha. A temporada, quando fecha,
 * respeita o que foi jogado (`competicoes.comFixos50`).
 */
export function prepararCopas50(v: Vida, x: Esp42, e: CarreiraEsportiva, pais: string, ano: number): void {
  x.copas50 = { ...Object.fromEntries(Object.entries(x.copas50 ?? {}).filter(([k]) => Number(k) >= ano - 2)), [ano]: { clube: e.clube, continental: vagaContinental50(v, e, pais, ano) } };
  const continental = !!x.copas50[ano].continental;
  try {
    if (e.modalidade === 'futebol' && e.nivel >= 2 && clubesDoPais(pais).length) {
      const id = idDaCopa(pais);
      const nat = comFixos50({}, () => copaNacional(v, pais, ano, e.clube, e.nivel, 0));
      const cam = comFixos50(TUDO50, () => copaNacional(v, pais, ano, e.clube, e.nivel, 0));
      if (nat && cam) {
        const f = fixos50(v, id, ano, e.clube);
        const ate = ORDEM50.indexOf(nat.fase);
        for (const k of [0, 1]) { f[String(k)] ??= ate > k ? 'v' : 'd'; if (f[String(k)] === 'd') break; }
        if (f['0'] === 'v' && f['1'] === 'v') x.jogos.push(jogoDeCopa50(id, ano, 2, cam.adversarios, false));
        else x.notas50 = [...(x.notas50 ?? []).filter(n => n.ano >= ano - 1), { ano, texto: `${nomeDaCompeticao(id)}: o time caiu ${ate <= 0 ? 'na primeira fase' : 'nas oitavas'}, antes de você ter um jogo decisivo nela.` }];
      }
      if (continental) continental50(v, x, e, pais, ano);
    }
    if ((e.modalidade === 'basquete' || e.modalidade === 'volei') && e.nivel === 4) {
      const ant = [...(e.temporadas ?? [])].reverse().find(t => t.ano === ano - 1 && t.nivel === 4);
      const nat = comFixos50({}, () => copasDeQuadra(v, e.modalidade as 'basquete', pais, ano, e.clube, e.nivel, ant?.colocacao, 0));
      const cam = comFixos50(TUDO50, () => copasDeQuadra(v, e.modalidade as 'basquete', pais, ano, e.clube, e.nivel, ant?.colocacao, 0));
      for (const c of nat) {
        const caminho = cam.find(y => y.id === c.id)?.adversarios ?? [];
        if (c.id.startsWith('cont:')) {
          const f = fixos50(v, c.id, ano, e.clube);
          f.g ??= c.fase !== 'primeira fase' ? 'v' : 'd';
          if (f.g === 'v') { const j = jogoDeCopa50(c.id, ano, 3, ['', '', ...caminho], false); x.jogos.push(j); }
        } else x.jogos.push(jogoDeCopa50(c.id, ano, 2, ['', '', ...caminho], false));
      }
    }
  } catch { /* um país sem copas no catálogo: só a liga */ }
  x.jogos.sort((a, b) => a.mes - b.mes);
}

/** A vaga continental do ano: a tabela do ano anterior — se ela ainda não fechou, fica para depois (`undefined`). */
function vagaContinental50(v: Vida, e: CarreiraEsportiva, pais: string, ano: number): boolean | undefined {
  if (e.modalidade !== 'futebol' || e.nivel !== 4) return false;
  if (classificadoParaContinental(v, pais, ano, e.clube)) return true;
  const ant = [...(e.temporadas ?? [])].reverse().find(t => t.ano === ano - 1 && t.clube === e.clube);
  if (ant) return ant.nivel === 4 && ant.colocacao <= vagasContinentais(pais);
  const u = ligaDe(v, pais).ultima;
  return u && u.ano >= ano - 1 ? false : undefined;
}

/** A copa continental do ano como jogos: o grupo e as oitavas correm sozinhos; das quartas em diante, você joga. */
function continental50(v: Vida, x: Esp42, e: CarreiraEsportiva, pais: string, ano: number): void {
  const id = idContinental(confederacaoDe(pais));
  const nat = comFixos50({}, () => copaContinental(v, pais, ano, e.clube, 0, true));
  const cam = comFixos50(TUDO50, () => copaContinental(v, pais, ano, e.clube, 0, true));
  if (nat && cam) {
    const f = fixos50(v, id, ano, e.clube);
    const ate = ORDEM50.indexOf(nat.fase);
    f.g ??= ate >= 1 ? 'v' : 'd';
    if (f.g === 'v') f['1'] ??= ate > 1 ? 'v' : 'd';
    if (f.g === 'v' && f['1'] === 'v') x.jogos.push(jogoDeCopa50(id, ano, 2, cam.adversarios, true));
    else x.notas50 = [...(x.notas50 ?? []).filter(n => n.ano >= ano - 1), { ano, texto: `${nomeDaCompeticao(id)}: o time caiu ${f.g === 'd' ? 'na fase de grupos' : 'nas oitavas'}, antes de você ter um jogo decisivo nela.` }];
  }
  x.jogos.sort((a, b) => a.mes - b.mes);
}

/** O jogo de copa jogado: o resultado fica (empate no mata-mata vai para os pênaltis); vencer abre a próxima fase. */
function registrarCopa50(v: Vida, x: Esp42, j: Jogo42, f: Feito42): void {
  if (!j.copa) return;
  const res: 'v' | 'd' = f.resultado === 'v' ? 'v' : f.resultado === 'd' ? 'd' : rngDe(v.id, 'pen50', j.id).chance(clamp(0.5 + (f.nota - 6) * 0.04, 0.35, 0.65)) ? 'v' : 'd';
  if (f.resultado === 'e') { f.penaltis = res; f.texto += res === 'v' ? ' Nos pênaltis, deu vocês.' : ' Nos pênaltis, deu eles.'; }
  fixos50(v, j.copa.id, j.ano, x.clube ?? "")[j.copa.k] = res;
  const da = daCompeticaoId(j.copa.id);
  if (res === 'd') { if (!f.simulado) escrever(v, { texto: j.copa.k === '4' || j.copa.k === 'm:final' ? `Vice ${da} de ${j.ano}.` : `Fora ${da} de ${j.ano}, ${j.copa.k === '3' ? 'na semifinal' : 'nas quartas'}.`, relevancia: 'cotidiano', tema: 'trabalho' }); return; }
  if (j.copa.k === 'm:final') return;
  const k = Number(j.copa.k);
  if (k < 4) { x.jogos.push(jogoDeCopa50(j.copa.id, j.ano, k + 1, j.copa.caminho ?? [], j.copa.id.startsWith('cont:') && !/:(basquete|volei)$/.test(j.copa.id))); x.jogos.sort((a, b) => a.mes - b.mes); return; }
  // Campeão continental (futebol): o Mundial de Clubes no fim do ano — as rodadas antes da final correm sozinhas.
  const e = v.caminhos.esporte;
  if (!e || e.modalidade !== 'futebol' || !j.copa.id.startsWith('cont:') || /:(basquete|volei)$/.test(j.copa.id)) return;
  const pais = paisDaCidade(e.municipioId);
  const idM = idMundialDeClubes(j.ano);
  const nat = comFixos50({}, () => mundialDeClubes(v, pais, j.ano, e.clube, 0));
  if (!nat) return;
  const fm = fixos50(v, idM, j.ano, e.clube);
  const chegou = nat.fase === 'vice' || nat.fase === 'campeão';
  for (const fase of ['quartas', 'semifinal']) fm[`m:${fase}`] ??= chegou || ORDEM50.indexOf(nat.fase) > ORDEM50.indexOf(fase) ? 'v' : 'd';
  if (!chegou) { x.notas50 = [...(x.notas50 ?? []).filter(n => n.ano >= j.ano - 1), { ano: j.ano, texto: `${nomeDaCompeticao(idM)}: o time caiu ${nat.fase === 'quartas' ? 'na estreia' : 'na semifinal'}.` }]; return; }
  const cam = comFixos50(TUDO50, () => mundialDeClubes(v, pais, j.ano, e.clube, 0));
  const adv = cam?.final?.adversario ?? 'o campeão do outro continente';
  const nm = nomeDaCompeticao(idM);
  x.jogos.push({ id: `j42_${j.ano}_mundial`, ano: j.ano, mes: 12, tipo: 'copa_final', peso: 3, titulo: `${nm}: a final, contra ${doAdv50(adv)}`, adversario: adv, copa: { id: idM, k: 'm:final' }, emJogo: `A final ${daCompeticaoId(idM)}: vencer é ser campeão do mundo.` });
}

/** Os jogos de liga jogados, em degraus de força: o que soma na tabela do ano (o jogo que decide pesa mais). */
export function pesoDaLiga50(x: Esp42, ano: number): number {
  let s = 0;
  for (const j of x.jogos) if (j.ano === ano && j.liga && j.feito && deAgora66(x, j)) s += j.feito.resultado === 'v' ? j.liga : j.feito.resultado === 'e' ? j.liga * 0.1 : -j.liga * 0.8;
  return Math.round(s * 100) / 100;
}

/** A tendência da tabela agora (a mesma projeção do começo do ano, com o que os jogos de liga já somaram). */
export function tendencia50(v: Vida): { antes: number; agora: number } | undefined {
  const a = atletaAtivo42(v);
  const e = a?.e;
  if (!a || !e || a.familia !== 'coletivo' || e.modalidade !== 'futebol') return undefined;
  const x = esp42De(v);
  if (!x) return undefined;
  const pais = paisDaCidade(e.municipioId);
  const ano = anoTemporada42(v);
  try {
    const antes = colocacaoNaTabela(v, pais, ano, e.clube, e.nivel, 0, 0);
    return { antes, agora: colocacaoNaTabela(v, pais, ano, e.clube, e.nivel, pesoDaLiga50(x, ano), 0) };
  } catch { return undefined; }
}

/* ------------------------------------------------------------------ as escolhas */

export interface Escolha42 { id: string; rotulo: string; sobre: string; media: number; variancia: number; lesao: number }

export function escolhasDo42(v: Vida, j: Jogo42, familia: Familia42): Escolha42[] {
  const les = !!lesaoAtiva(v);
  if (familia === 'coletivo') {
    const out: Escolha42[] = [
      { id: 'arriscar', rotulo: 'Chamar o jogo: arriscar a jogada', sobre: 'Mais chance de decidir — e de errar na frente de todo mundo.', media: 0.15, variancia: 1.5, lesao: 1.3 },
      { id: 'coletivo', rotulo: 'Jogar para o time', sobre: 'Menos brilho, menos erro; o vestiário repara.', media: 0, variancia: 0.7, lesao: 1 },
      { id: 'provocar', rotulo: 'Provocar, catimbar, entrar na cabeça deles', sobre: j.tipo === 'classico' ? 'No clássico, a torcida ama — e o juiz anota.' : 'Tira o adversário do jogo; às vezes tira você.', media: 0.2, variancia: 1.2, lesao: 1.1 },
      { id: 'poupar', rotulo: 'Poupar o corpo', sobre: 'Menos risco de lesão; o técnico vê quem se escondeu.', media: -0.6, variancia: 0.8, lesao: 0.3 }
    ];
    if (les) out.push({ id: 'sacrificio', rotulo: 'Jogar no sacrifício, machucado', sobre: 'O jogo pede; o corpo cobra depois.', media: -0.3, variancia: 1, lesao: 4 });
    return out;
  }
  if (familia === 'circuito') {
    const tenis = v.caminhos.esporte?.modalidade === 'tenis';
    const out: Escolha42[] = [
      { id: 'atacar', rotulo: tenis ? 'Jogar agressivo, buscar a linha' : 'Sair forte desde o começo', sobre: 'Quando entra, ninguém acompanha; quando não entra, acaba cedo.', media: 0.2, variancia: 1.5, lesao: 1.2 },
      { id: 'consistente', rotulo: tenis ? 'Jogar consistente, errar pouco' : 'Guardar para o fim da prova', sobre: 'O plano de quem treinou para isso.', media: 0.05, variancia: 0.75, lesao: 1 },
      { id: 'classificar', rotulo: 'Só passar de fase, guardar o corpo', sobre: 'Menos desgaste para o que vem; menos chance de medalha.', media: -0.5, variancia: 0.7, lesao: 0.4 }
    ];
    if (les) out.push({ id: 'sacrificio', rotulo: 'Competir com a lesão', sobre: 'Desistir agora custa ranking; competir pode custar a temporada.', media: -0.4, variancia: 1, lesao: 4 });
    return out;
  }
  if (familia === 'luta') {
    const estilo = v.lutas26?.estilo ? ESTILOS26[v.lutas26.estilo] : undefined;
    const chao = !estilo || estilo.familia !== 'em_pe';
    const out: Escolha42[] = [
      { id: 'pressao', rotulo: 'Pressionar desde o primeiro round', sobre: 'Busca o nocaute; abre a guarda para o contragolpe.', media: 0.2, variancia: 1.5, lesao: 1.4 },
      { id: 'contra', rotulo: 'Esperar e contra-atacar', sobre: 'Luta inteligente; os juízes às vezes não veem.', media: 0.05, variancia: 0.9, lesao: 1 },
      { id: 'pontos', rotulo: 'Lutar por pontos, sem se expor', sobre: 'Ganha de quem é pior; não tira ninguém do lugar.', media: -0.25, variancia: 0.6, lesao: 0.7 }
    ];
    if (chao) out.splice(2, 0, { id: 'chao', rotulo: estilo?.id === 'judo' ? 'Buscar a queda e o ippon' : 'Levar para o chão e buscar a finalização', sobre: 'Onde você é mais forte — se conseguir chegar lá.', media: 0.15, variancia: 1.2, lesao: 1 });
    if (les) out.push({ id: 'sacrificio', rotulo: 'Subir machucado (sem contar a ninguém)', sobre: 'A bolsa é agora; a lesão pode piorar no octógono.', media: -0.5, variancia: 1.1, lesao: 3 });
    return out;
  }
  return [
    { id: 'agressivo', rotulo: 'Draft agressivo, ditar o ritmo', sobre: 'Quando funciona, atropela; quando não, a partida acaba cedo.', media: 0.2, variancia: 1.4, lesao: 0 },
    { id: 'seguro', rotulo: 'Jogar seguro, esperar o erro deles', sobre: 'Menos risco; nas finais, às vezes falta ousadia.', media: 0, variancia: 0.7, lesao: 0 },
    { id: 'calls', rotulo: 'Assumir as calls', sobre: 'Você decide o que o time faz — e leva a culpa se der errado.', media: 0.1, variancia: 1.2, lesao: 0 },
    { id: 'confiar', rotulo: 'Confiar no plano do técnico', sobre: 'O plano estudado na semana; o técnico gosta.', media: 0.05, variancia: 0.8, lesao: 0 }
  ];
}

/* ------------------------------------------------------------------ jogar */

const r1 = (x: number) => Math.round(x * 10) / 10;

/** A força de base do atleta neste evento: o ofício contra a régua do degrau, o corpo, a cabeça, o grupo. */
function base42(v: Vida, x: Esp42, a: NonNullable<ReturnType<typeof atletaAtivo42>>): number {
  if (a.es) {
    const nj = nivelDeJogo25(a.es);
    return 6 + (nj - forcaDoNivel(a.es.jogo, a.es.nivel)) / 8 + (x.moral - 50) / 100 + (x.confianca - 50) / 120 + notaDoGrupo42(x);
  }
  const e = a.e!;
  const h = habilidade(v, e.modalidade);
  return 6 + (h - barraDaDivisao(e.modalidade, e.nivel)) / 4 + (v.corpo.forma - 70) / 25 + (x.moral - 50) / 100 + (x.confianca - 50) / 120 + notaDoGrupo42(x);
}

export function jogar42(v: Vida, id: string, escolha: string, simulado = false, ano = anoTemporada42(v)): Feito42 | undefined {
  const x = esp42De(v, ano);
  const a = atletaAtivo42(v);
  if (!x || !a) return undefined;
  const j = x.jogos.find(y => y.id === id);
  if (!j || j.feito) return undefined;
  const opcoes = escolhasDo42(v, j, a.familia);
  const op = opcoes.find(o => o.id === escolha) ?? opcoes[0];
  const r = rngDe(v.id, 'jogo42', j.id, op.id);
  const les = lesaoAtiva(v);
  const pico = a.familia === 'circuito' && x.pico ? (x.pico === j.id ? 0.8 : -0.25) : 0;
  const corte = a.familia === 'luta' ? (x.corte === 'forte' ? 0.35 : x.corte === 'subir' ? -0.3 : 0) : 0;
  const nervos = j.peso === 3 ? (x.confianca >= 55 ? 0.1 : -0.1) : 0;
  const reserva = a.e?.espaco === 'reserva' && a.familia === 'coletivo';
  const base = base42(v, x, a);
  const esperado = r1(clamp(base, 2, 10));
  let nota = base + pesoDaTorcida42(x, j) + op.media + pico + corte + nervos - (les && op.id !== 'sacrificio' ? 0.6 : 0) + r.normal() * op.variancia;
  // O bônus que a mesa deixou para esta temporada (a preparação, o técnico novo, a cabeça).
  const bonus = c42De(v).bonus;
  if (bonus?.nota && bonus.ano === j.ano) nota += bonus.nota * 0.5;
  let expulso = false;
  if (op.id === 'provocar' && r.chance(0.16)) { expulso = true; nota -= 2; }
  // O desvio cru (antes do teto de 10): o craque que joga o esperado não perde nada por bater no teto.
  const desvio = Math.round(clamp(nota - base, -6, 6) * 100) / 100;
  nota = r1(clamp(nota, 2, 10));
  const feito = resolver(v, x, a, j, op, nota, r, expulso, reserva);
  feito.simulado = simulado || undefined;
  feito.esperado = esperado;
  feito.desvio = desvio;
  j.feito = feito;
  podioDoJogo73(v, x, a, j, feito);
  consequencias(v, x, a, j, op, feito, r);
  registrarCopa50(v, x, j, feito);
  depoisDoJogo50(x, j, feito);
  return feito;
}

function resolver(v: Vida, x: Esp42, a: NonNullable<ReturnType<typeof atletaAtivo42>>, j: Jogo42, op: Escolha42, nota: number, r: Rng, expulso: boolean, reserva: boolean): Feito42 {
  const base = { escolha: op.id, nota, ...(expulso ? { expulso: true } : {}) };
  if (a.familia === 'coletivo') {
    const e = a.e!;
    const pais = paisDaCidade(e.municipioId);
    const futebol = e.modalidade === 'futebol';
    const dif = futebol ? forcaNaLiga(e.clube, pais) - forcaNaLiga(j.adversario, pais) : 0;
    const peso = reserva ? 0.35 : 1;
    const p = sigmoide((nota - 6) * 0.26 * peso + dif * 0.6 + (j.casa ? 0.1 : 0) + (j.tipo === 'estreia' ? 0.05 : 0));
    const empata = futebol || e.modalidade === 'futsal' ? 0.24 : 0;
    const u = r.next();
    const resultado: Feito42['resultado'] = u < p * (1 - empata) ? 'v' : u < p * (1 - empata) + empata ? 'e' : 'd';
    const placar = placarColetivo(e.modalidade, resultado, r);
    const adv = futebol ? oClube(j.adversario) : j.adversario;
    const seu = lanceColetivo(v, e, nota, r, reserva, Number(placar.split('–')[0]) || 0);
    const tr = resultado === 'v' ? 'vitória' : resultado === 'e' ? 'empate' : 'derrota';
    const texto = `${j.titulo}: ${tr} por ${placar} sobre ${adv}${resultado === 'd' ? ' (contra você)' : ''}. ${expulso ? `Você foi ${flex(ge(v), 'expulso', 'expulsa', 'expulse')} — e o time pagou.` : reserva ? `Saiu do banco${nota >= 7.5 ? ' e mudou o jogo' : ''}. ${seu}` : seu}`.replace(' sobre ', resultado === 'd' ? ' para ' : resultado === 'e' ? ' com ' : ' sobre ');
    return { ...base, resultado, placar, texto: texto.trim() };
  }
  if (a.familia === 'circuito') {
    const e = a.e!;
    const tenis = e.modalidade === 'tenis' && j.tipo !== 'olimpiada';
    const forcaCampo = [0, 0.2, 0.5, 0.9, 1.3][e.nivel] * (j.peso === 3 ? 1.3 : 1);
    const q = nota - 6 - forcaCampo * 0.5 + (j.rival && x.rival ? (habilidade(v, e.modalidade) - x.rival.forca) / 8 : 0);
    const col = Math.round(clamp(5 - q * 1.6 + r.normal() * 1.1, 1, 16));
    const medalha = (col <= 3 ? col : undefined) as Feito42['medalha'];
    const resultado: Feito42['resultado'] = col === 1 ? 'v' : col <= 3 ? 'e' : 'd';
    const placar = tenis ? (col === 1 ? 'título' : col === 2 ? 'vice' : col <= 4 ? 'semifinal' : col <= 8 ? 'quartas de final' : col <= 12 ? 'segunda rodada' : 'estreia') : (col === 1 ? 'ouro' : col === 2 ? 'prata' : col === 3 ? 'bronze' : `${col}º lugar`);
    const texto = tenis ? `${j.titulo}: ${col === 1 ? `${flex(ge(v), 'campeão', 'campeã')} — o troféu é seu` : col === 2 ? 'vice, perdendo a final' : `parou ${placar === 'quartas de final' ? 'nas' : 'na'} ${placar}`}${j.rival ? `, num jogo contra ${x.rival?.nome}` : ''}.` : `${j.titulo}: ${medalha ? `${placar}${medalha === 1 ? ', no lugar mais alto do pódio' : ''}` : `chegou em ${placar}`}${nota >= 8.6 ? ', com a melhor marca da vida' : ''}.`;
    return { ...base, resultado, placar, texto, col, ...(medalha ? { medalha } : {}) };
  }
  if (a.familia === 'luta') {
    const e = a.e!;
    const forcaAdv = [0, 0, 0.3, 0.6, 1][e.nivel] + (j.tipo === 'cinturao' ? 0.6 : 0) + (j.rival && x.rival ? (x.rival.forca - habilidade(v, e.modalidade)) / 8 : 0);
    const p = sigmoide((nota - 6 - forcaAdv) * 0.9);
    const ganhou = r.next() < p;
    const metodo = ganhou
      ? op.id === 'pressao' && r.chance(0.55) ? 'nocaute' : op.id === 'chao' && r.chance(0.55) ? 'finalização' : r.chance(0.12) ? 'nocaute' : 'decisão dos juízes'
      : op.id === 'pressao' && r.chance(0.35) ? 'nocaute' : r.chance(0.15) ? 'finalização' : 'decisão dos juízes';
    const round = metodo === 'decisão dos juízes' ? undefined : r.int(1, j.tipo === 'cinturao' ? 5 : 3);
    const placar = `${ganhou ? 'vitória' : 'derrota'} por ${metodo}${round ? ` no ${round}º round` : ''}`;
    const texto = `${j.titulo}: ${placar}.${j.tipo === 'cinturao' && ganhou ? ' O cinturão é seu.' : ''}`;
    return { ...base, resultado: ganhou ? 'v' : 'd', placar, texto };
  }
  const es = a.es!;
  const md = j.peso === 3 ? 5 : 3;
  const p = sigmoide((nota - 6) * 0.6 + (j.peso === 3 ? -0.1 : 0));
  let w = 0, l = 0;
  const precisa = Math.ceil(md / 2);
  while (w < precisa && l < precisa) { if (r.next() < p) w++; else l++; }
  const ganhou = w > l;
  const solo = JOGOS25[es.jogo].porEquipe(j.ano) === 1;
  const placar = solo ? (ganhou ? 'no topo da etapa' : 'fora do top') : `${w}–${l}`;
  const texto = `${j.titulo}${solo ? '' : `, contra ${j.adversario}`}: ${ganhou ? 'vitória' : 'derrota'} ${solo ? placar : `por ${placar}`}.${nota >= 8.5 ? ' A sua jogada virou clipe.' : nota <= 4 ? ' Uma partida para esquecer.' : ''}`;
  return { ...base, resultado: ganhou ? 'v' : 'd', placar, texto };
}

function placarColetivo(d: Dominio, res: Feito42['resultado'], r: Rng): string {
  if (d === 'volei') { const s = res === 'v' ? r.pick(['3–0', '3–1', '3–2']) : r.pick(['0–3', '1–3', '2–3']); return s; }
  if (d === 'basquete') { const a = r.int(68, 102), m = r.int(2, 18); return res === 'v' ? `${a + m}–${a}` : `${a}–${a + m}`; }
  if (d === 'futsal') { const g = r.int(0, 3); return res === 'v' ? `${g + r.int(1, 3)}–${g}` : res === 'e' ? `${g}–${g}` : `${g}–${g + r.int(1, 3)}`; }
  const g = r.int(0, 2);
  return res === 'v' ? `${g + r.int(1, 2)}–${g}` : res === 'e' ? `${g}–${g}` : `${g}–${g + r.int(1, 2)}`;
}

/** `gols`: quantos o SEU time fez. O lance não pode falar de gol que não houve (0 a 0 com "o gol mais bonito" era o erro). */
export function lanceColetivo(v: Vida, e: CarreiraEsportiva, nota: number, r: Rng, reserva: boolean, gols = 1): string {
  const pos = e.posicao;
  const g = v.eu ? ge(v) : 'masculino';
  const sorte = r.next();
  if (e.modalidade === 'futebol') {
    if (pos === 'goleiro') return nota >= 8 ? 'Você fechou o gol: duas defesas que a torcida vai lembrar.' : nota <= 4.5 ? 'Uma bola que você devia ter pegado entrou.' : flex(g, 'Seguro, sem sustos.', 'Segura, sem sustos.');
    const ataque = pos === 'atacante' || pos === 'ponta' || pos === 'meia';
    if (nota >= 8.2 && ataque && sorte < 0.75) {
      if (gols === 0) return r.pick(['Criou as melhores chances do time, mas a bola não quis entrar.', 'Bateu no travessão e parou no goleiro: a noite não deu o gol.', `Foi ${flex(g, 'o mais perigoso', 'a mais perigosa')} em campo; faltou só a bola entrar.`]);
      if (gols === 1) return r.pick(['Você fez o gol do jogo.', 'Foi seu o único gol da partida.']);
      return r.pick(['Você fez o gol do jogo.', 'Gol e assistência: a noite foi sua.', 'Dois lances seus decidiram o jogo.']);
    }
    if (nota >= 7.5) {
      if (!ataque) return r.pick(['Você anulou o melhor jogador deles.', 'Desarmou, cobriu e não deixou o ataque deles respirar.']);
      return gols === 0 ? r.pick(['Você arrancou, caiu pela ponta e levou perigo o jogo todo, sem sorte na finalização.', 'Lutou por cada bola; o gol não saiu.']) : r.pick(['Você deu a assistência de um dos gols.', 'Foi sua a jogada que abriu o placar.', 'Você puxou o contra-ataque que terminou em gol.']);
    }
    if (nota <= 4.5) return ataque ? 'Perdeu um gol feito, na cara do goleiro.' : 'Errou o lance que virou o gol deles.';
    return reserva ? 'Correu, ajudou, pouco tempo para mais.' : 'Uma atuação correta.';
  }
  if (e.modalidade === 'basquete') return nota >= 8.2 ? `${r.int(24, 38)} pontos e a cesta da vitória nos segundos finais.` : nota >= 7 ? `${r.int(14, 22)} pontos, ${flex(g, 'sólido', 'sólida')} nos dois lados.` : nota <= 4.5 ? 'Uma noite fria: pouco acerto, muitos erros.' : `${r.int(6, 13)} pontos.`;
  if (e.modalidade === 'volei') return nota >= 8.2 ? `Você foi ${flex(g, 'o maior pontuador', 'a maior pontuadora')} e fechou o último set.` : nota >= 7 ? 'Bloqueios e ataques que seguraram o time.' : nota <= 4.5 ? 'O passe não entrou e o adversário mirou em você.' : 'Regular.';
  return nota >= 8 ? (gols >= 2 ? 'Você decidiu: dois gols, um deles no último minuto.' : gols === 1 ? 'Você decidiu: o gol saiu dos seus pés.' : 'Você carregou o time, mas a bola não entrou.') : nota <= 4.5 ? 'Um erro na saída de bola que virou gol deles.' : 'Uma atuação correta.';
}

/**
 * VIDA 73: a colocação na agenda vira conquista na hora. Os Jogos que passaram sem ninguém jogar esperam a convocação do
 * ano: se ela abrir os Jogos fase a fase, vale o que for jogado lá; se não, vale este resultado (`depois73`).
 */
function podioDoJogo73(v: Vida, x: Esp42, a: NonNullable<ReturnType<typeof atletaAtivo42>>, j: Jogo42, f: Feito42): void {
  const e = a.e;
  if (!e) return;
  if (a.familia === 'luta') {
    if (j.tipo !== 'cinturao' || f.resultado !== 'v' || !x.cartel) return;
    registrarPodio73(v, e, { nome: x.cartel.promotora, ano: j.ano, lugar: 1, escopo: 'cinturao', onde: categoriaDeLuta(v) });
    f.podio73 = 'registrado';
    return;
  }
  if (a.familia !== 'circuito' || (e.modalidade === 'tenis' && j.tipo !== 'olimpiada')) return;
  const escopo = escopo73(j.titulo);
  if (!escopo || f.col === undefined) return;
  if (escopo === 'jogos' && f.simulado) { f.podio73 = 'espera'; return; }
  const jogos = escopo === 'jogos' ? jogosDoAno57(j.ano) : undefined;
  const nome = jogos ? `os Jogos Olímpicos de ${jogos.cidade}` : `${j.titulo.charAt(0).toLowerCase()}${j.titulo.slice(1)}`;
  f.texto += registrarPodio73(v, e, { nome, ano: j.ano, lugar: f.col, escopo });
  f.podio73 = 'registrado';
}

/** Depois da convocação do ano: os Jogos que ninguém jogou na agenda ou dão lugar aos da seleção, ou valem como foram. */
GANCHOS_ESPORTE42.depois73 = (v: Vida, e: CarreiraEsportiva, ano: number) => {
  const x = v.c42?.esp;
  const j = x?.jogos.find(y => y.ano === ano && y.tipo === 'olimpiada' && y.feito?.podio73 === 'espera');
  if (!x || !j) return;
  const t = v.jogos57?.torneio;
  if (t && t.tipo === 'jogos' && t.ano === ano && t.modalidade === e.modalidade) {
    x.jogos = x.jogos.filter(y => y !== j);
    for (const l of x.livro) if (l.ano === ano) l.linhas = l.linhas.filter(q => !/^Os Jogos Olímpicos/.test(q.titulo));
    return;
  }
  registrarPodio73(v, e, { nome: `os Jogos Olímpicos de ${jogosDoAno57(ano)?.cidade ?? ano}`, ano, lugar: j.feito!.col ?? 9, escopo: 'jogos' });
  j.feito!.podio73 = 'registrado';
};

function consequencias(v: Vida, x: Esp42, a: NonNullable<ReturnType<typeof atletaAtivo42>>, j: Jogo42, op: Escolha42, f: Feito42, r: Rng): void {
  const peso = j.peso;
  const bom = f.nota >= 7.5, ruim = f.nota <= 4.6;
  // O técnico vê quem se escondeu e quem decidiu; o vestiário vê quem jogou para o time.
  x.confianca = mudar(x.confianca, (bom ? 3 : ruim ? -4 : 0) * peso + (op.id === 'poupar' || op.id === 'classificar' ? -2 : 0) + (op.id === 'confiar' ? 2 : 0) + (f.expulso ? -6 : 0));
  x.moral = mudar(x.moral, (op.id === 'coletivo' ? 3 : op.id === 'arriscar' && ruim ? -3 : 0) + (f.resultado === 'v' ? 1 : f.resultado === 'd' ? -1 : 0) + (f.expulso ? -5 : 0));
  // A torcida: no coletivo e na luta, o resultado pesa; no circuito, o público do país olha o que você fez contra o
  // esperado (ninguém vaia quem caiu nas quartas de um Grand Slam) e a medalha. Acima de 70, sobe devagar: ídolo é raro.
  let dt = a.familia === 'circuito'
    ? Math.round(clamp((f.desvio ?? 0) * 2, -3, 3) * peso * 0.7) + (f.medalha ? (4 - f.medalha) * 2 : 0)
    : (f.resultado === 'v' ? 2 : f.resultado === 'd' ? -2 : 0) * peso + (bom ? 3 : ruim ? -3 : 0) + (op.id === 'provocar' && f.resultado === 'v' ? 4 : 0);
  dt += op.id === 'sacrificio' ? 3 : 0;
  if (dt > 0 && x.torcida >= 70) dt = Math.round(dt * (x.torcida >= 80 ? 0.35 : 0.5));
  x.torcida = mudar(x.torcida, dt);
  const reacao = reagirAoJogo42(v, x, j, f);
  if (reacao) f.texto += ` ${reacao}`;
  // O nome: o jogo grande que você decidiu fica.
  if (bom && f.resultado === 'v') somarAoNome(v, 'esporte', peso * (f.nota >= 8.6 ? 1.2 : 0.6));
  // O corpo.
  if (op.lesao > 0) {
    const risco = 0.025 * op.lesao * (a.familia === 'luta' ? 1.6 : 1) * (idade(v) >= 30 ? 1.3 : 1);
    if (r.chance(risco)) { lesionar(v, r, op.id === 'sacrificio' && r.chance(0.5) ? 2 : 1, 'profissional'); f.lesao = true; f.texto += ` Saiu ${flex(ge(v), 'machucado', 'machucada', 'machucade')}.`; }
  }
  // O rival de geração (circuito, luta): a contagem do confronto.
  if (j.rival && x.rival) {
    if (f.resultado === 'v') x.rival.vencidas++; else x.rival.perdidas++;
    x.rival.ultimo = { ano: j.ano, texto: f.texto };
  }
  // O cartel, o ranking e o cinturão.
  if (a.familia === 'luta' && x.cartel) {
    const c = x.cartel;
    if (f.resultado === 'v') { c.v++; if (/nocaute/.test(f.placar)) c.nocautes++; if (/finaliza/.test(f.placar)) c.finalizacoes++; c.ranking = Math.max(1, c.ranking - (j.peso === 3 ? 4 : j.peso === 2 ? 3 : 2)); }
    else { c.d++; c.ranking = Math.min(99, c.ranking + 3); if (c.cinturao && j.tipo === 'cinturao') c.cinturao = undefined; }
    if (j.tipo === 'cinturao' && f.resultado === 'v') { c.cinturao = `${c.promotora} (${j.ano})`; c.ranking = 1; }
  }
  if (a.familia === 'circuito' && x.ranking !== undefined) {
    const ganho = f.medalha ? [0, 30, 18, 10][f.medalha] * peso : f.resultado === 'd' && f.nota < 5 ? -6 : 2;
    x.ranking = Math.max(1, Math.round(x.ranking - ganho * Math.max(0.2, x.ranking / 120)));
  }
  // A biografia: o jogo do ano, o título, a medalha grande, a expulsão no clássico.
  const grande = (peso === 3 && (f.resultado === 'v' || f.nota >= 8)) || (f.medalha === 1 && peso >= 2) || (j.tipo === 'cinturao' && f.resultado === 'v');
  if (!f.simulado && !(f.podio73 && f.col !== undefined && f.col <= 3) && f.podio73 !== 'registrado' && (grande || f.expulso || (peso >= 2 && f.nota >= 8.6))) {
    escrever(v, { texto: f.texto, relevancia: grande ? 'marco' : 'biografia', tema: 'trabalho', tom: f.resultado === 'v' || f.nota >= 7.5 ? 'bom' : f.expulso ? 'ruim' : undefined, escolha: true });
    if (grande) marcar(v, 'conquista', f.texto, peso >= 3 ? 3 : 2, a.e ? { dominio: a.e.modalidade } : {});
  }
}

/** O que o ano não jogou (a temporada passou sem a escolha): simulado com a escolha mais comum. */
export function simularPendentes42(v: Vida, ano: number): void {
  const a = atletaAtivo42(v);
  const x = a ? esp42De(v, ano) : undefined;
  if (!x || !a) return;
  const padrao = a.familia === 'coletivo' ? 'coletivo' : a.familia === 'circuito' ? 'consistente' : a.familia === 'luta' ? 'contra' : 'seguro';
  // VIDA 50: vencer uma fase de copa abre a próxima — joga-se até não sobrar nada pendente.
  for (let volta = 0; volta < 12; volta++) {
    const pend = x.jogos.filter(j => !j.feito);
    if (!pend.length) break;
    for (const j of pend) jogar42(v, j.id, padrao, true, ano);
  }
}

/** E-sports: a final só se joga depois de vencer a semifinal (perder a semifinal acaba o split). */
function depoisDoJogo50(x: Esp42, j: Jogo42, f: Feito42): void {
  if (j.tipo === 'playoff' && f.resultado !== 'v') x.jogos = x.jogos.filter(y => y.feito || y.tipo !== 'final' || y.ano !== j.ano);
}

/** A soma dos cinco na nota da temporada: a média da atuação, pesada pelo tamanho de cada jogo (±1 ponto, no máximo). */
export function somaDosMarcantes42(x: Esp42, ano: number): number {
  const js = x.jogos.filter(j => j.ano === ano && j.feito);
  if (!js.length) return 0;
  const p = js.reduce((s, j) => s + j.peso, 0);
  const m = js.reduce((s, j) => s + (j.feito!.desvio ?? j.feito!.nota - (j.feito!.esperado ?? 6)) * j.peso, 0) / p;
  return r1(clamp(m * 0.5, -1, 1));
}

/** O livro da temporada que fechou (os cinco e o resumo). */
export function fecharLivro42(v: Vida, ano: number): Livro42 | undefined {
  const x = v.c42?.esp;
  if (!x || x.livro.some(l => l.ano === ano && l.linhas.length)) return undefined;
  const js = x.jogos.filter(j => j.ano === ano && j.feito);
  if (!js.length) return undefined;
  const vit = js.filter(j => j.feito!.resultado === 'v').length;
  const soma = somaDosMarcantes42(x, ano);
  const nome = v.caminhos.esporte ? nomeDaModalidade(v, v.caminhos.esporte.modalidade) : 'e-sports';
  const l: Livro42 = { ano, soma, linhas: js.map(j => ({ titulo: deAgora66(x, j) ? j.titulo : `${j.titulo} (${x.familia === 'coletivo' ? peloClube(j.clube!) : `pela ${j.clube}`})`,resultado: `${j.feito!.placar}${j.feito!.simulado ? ' (sem você decidir)' : ''}`, nota: j.feito!.nota })), resumo: `${vit} ${vit === 1 ? 'vitória' : 'vitórias'} nos ${js.length} eventos marcantes do ano no ${nome}; ${soma > 0.15 ? `eles levantaram a temporada (+${soma.toFixed(1)} na nota)` : soma < -0.15 ? `eles pesaram contra (${soma.toFixed(1)} na nota)` : 'eles não mudaram a temporada'}.` };
  x.livro.push(l);
  if (x.livro.length > 25) x.livro.splice(0, x.livro.length - 25);
  return l;
}

/* ------------------------------------------------------------------ os ganchos */

GANCHOS_ESPORTE42.nota = (v: Vida) => {
  const a = atletaAtivo42(v);
  if (!a || !a.e) return 0;
  const ano = anoQueFecha42(v);
  simularPendentes42(v, ano);
  const x = v.c42?.esp;
  return x ? somaDosMarcantes42(x, ano) : 0;
};

// VIDA 50: os jogos de liga mexem na tabela de verdade (o peso de cada um, em degraus de força).
GANCHOS_ESPORTE42.liga = (v: Vida) => {
  const a = atletaAtivo42(v);
  if (!a || !a.e || a.familia !== 'coletivo') return 0;
  const ano = anoQueFecha42(v);
  simularPendentes42(v, ano);
  const x = v.c42?.esp;
  return x ? pesoDaLiga50(x, ano) : 0;
};

// VIDA 50: os torneios, as provas e as lutas jogados como momento entram na temporada como foram.
// VIDA 50: sem tabela de clubes (basquete, vôlei, futsal), o jogo que decide põe a colocação no lugar que ele disse.
GANCHOS_ESPORTE42.faixa = (v: Vida, e: CarreiraEsportiva) => {
  const x = v.c42?.esp;
  const j = x?.jogos.find(y => y.ano === anoQueFecha42(v) && y.meta50 && y.feito && deAgora66(x, y));
  if (!j || e.modalidade === 'futebol') return undefined;
  const ganhou = j.feito!.resultado === 'v';
  const n = 20;
  return ({ titulo: ganhou ? [1, 1] : [2, 6], acesso: ganhou ? [1, 3] : [3, 9], rebaixamento: ganhou ? [8, n - 5] : [n - 4, n], continental: undefined, meio: undefined } as Record<string, [number, number] | undefined>)[j.meta50!];
};

// VIDA 50: de que clube são as copas do ano e se a vaga continental era dele.
GANCHOS_ESPORTE42.copas = (v: Vida) => v.c42?.esp?.copas50?.[anoQueFecha42(v)];

GANCHOS_ESPORTE42.eventos = (v: Vida) => {
  const a = atletaAtivo42(v);
  if (!a || !a.e || (a.familia !== 'circuito' && a.familia !== 'luta')) return [];
  const ano = anoQueFecha42(v);
  simularPendentes42(v, ano);
  const x = v.c42?.esp;
  if (!x) return [];
  // VIDA 73: os Jogos não são torneio do circuito de tênis; nas provas, o que é pelo país não decide o título nacional.
  return x.jogos.filter(j => j.ano === ano && j.feito && !(a.e!.modalidade === 'tenis' && j.tipo === 'olimpiada')).map(j => a.familia === 'luta'
    ? { nome: j.titulo, col: j.feito!.resultado === 'v' ? 1 : 2, peso: j.peso, antes: /nocaute|finaliza/.test(j.feito!.placar), titulo: j.tipo === 'cinturao' }
    : { nome: j.titulo, col: j.feito!.col ?? (j.feito!.resultado === 'v' ? 1 : j.feito!.resultado === 'e' ? 2 : 9), peso: j.peso, ...(['jogos', 'mundial', 'continental'].includes(escopo73(j.titulo) ?? '') ? { fora: true } : {}) });
};

// VIDA 50: no e-sports, a semifinal, a final e o Mundial jogados são a colocação do ano.
GANCHOS_ESPORTS42.ajustar = (v: Vida, _e: Esports25, t: Temporada25) => {
  const x = v.c42?.esp;
  const ano = t.ano;
  if (!x || x.familia !== 'esports') return;
  const jogo = (tipo: string) => x.jogos.find(j => j.ano === ano && j.tipo === tipo && j.feito && deAgora66(x, j));
  const liga = t.competicoes.find(c => c.tipo === 'liga');
  const semi = jogo('playoff'), fin = jogo('final'), mun = jogo('mundial'), promo = jogo('promocao');
  if (liga) {
    if (semi) liga.colocacao = semi.feito!.resultado === 'v' ? Math.min(liga.colocacao, 2) : Math.max(liga.colocacao, 3);
    if (fin) liga.colocacao = fin.feito!.resultado === 'v' ? 1 : 2;
    if (promo) liga.colocacao = promo.feito!.resultado === 'v' ? Math.min(liga.colocacao, 2) : Math.max(liga.colocacao, 3);
  }
  const m = t.competicoes.find(c => c.tipo === 'mundial');
  if (m && mun) m.colocacao = mun.feito!.resultado === 'v' ? (mun.feito!.nota >= 7 ? 1 : 2) : Math.max(m.colocacao, 5);
};

GANCHOS_ESPORTS42.forca = (v: Vida) => {
  const a = atletaAtivo42(v);
  if (!a || !a.es) return 0;
  const ano = anoQueFecha42(v);
  simularPendentes42(v, ano);
  const x = v.c42?.esp;
  return x ? somaDosMarcantes42(x, ano) * 4 : 0;
};
