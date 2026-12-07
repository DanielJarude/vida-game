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
import type { Esports25 } from '../../v25/esports/tipos25';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { habilidade } from '../../sistemas/frentes';
import { marcar } from '../../sistemas/marcas';
import { lesaoAtiva, lesionar } from '../../sistemas/lesoes';
import { somarAoNome } from '../../sistemas/notoriedade';
import { GANCHOS_ESPORTE42, barraDaDivisao, nomeDaModalidade, nomeDeClube } from '../../sistemas/esporte';
import { clubesNaDivisao, forcaNaLiga } from '../../sistemas/ligas';
import { clubePorNome, clubesDoPais, doClube, oClube } from '../../dados/clubes';
import { paisDaCidade } from '../../dados/lugares';
import { ESTILOS26 } from '../../v26/esporte/estilos26';
import { GANCHOS_ESPORTS42, ativa25, equipesDoCenario29, forcaDoNivel, nivelDeJogo25 } from '../../v25/esports/esports25';
import { JOGOS25 } from '../../v25/esports/jogos25';
import type { Esp42, Familia42, Feito42, Jogo42, Livro42 } from '../tipos42';
import { ano42, anoQueFecha42, anoTemporada42, c42De, mudar, nome42, sigmoide } from '../comum42';
import { grupoInicial42, notaDoGrupo42 } from './grupo42';
import { pesoDaTorcida42, reagirAoJogo42, trocarDeTorcida42 } from './torcida42';

/* ------------------------------------------------------------------ quem é atleta agora */

export const FAMILIA_DA_MODALIDADE42: Partial<Record<Dominio, Familia42>> = { futebol: 'coletivo', futsal: 'coletivo', basquete: 'coletivo', volei: 'coletivo', tenis: 'circuito', natacao: 'circuito', atletismo: 'circuito', lutas: 'luta' };

/** O atleta profissional (com contrato ou competindo) desta vida — a carreira esportiva ou a de e-sports. */
export function atletaAtivo42(v: Vida): { familia: Familia42; e?: CarreiraEsportiva; es?: Esports25 } | undefined {
  const e = v.caminhos.esporte;
  if (e && e.fase === 'profissional' && e.suspensoAte === undefined && FAMILIA_DA_MODALIDADE42[e.modalidade]) return { familia: FAMILIA_DA_MODALIDADE42[e.modalidade]!, e };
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
    x.clube = casa;
    x.grupo = grupoInicial42(v, a, casa);
    x.confianca = 50; x.moral = 45;
  }
  if (a.familia === 'luta' && !x.cartel) x.cartel = { v: 0, d: 0, e: 0, nocautes: 0, finalizacoes: 0, promotora: promotora42(v, a.e!.nivel), ranking: 60 - a.e!.nivel * 10 };
  if (a.familia === 'circuito' && x.ranking === undefined) x.ranking = rankingInicial(a.e!);
  if (!x.rival && a.familia !== 'coletivo') x.rival = rivalInicial(v, a);
  if (x.ano !== ano) { x.ano = ano; x.jogos = calendario42(v, a, ano); x.pico = undefined; }
  return x;
}

const rankingInicial = (e: CarreiraEsportiva) => [0, 420, 180, 70, 25][e.nivel];

function rivalInicial(v: Vida, a: NonNullable<ReturnType<typeof atletaAtivo42>>): Esp42['rival'] {
  const hab = a.e ? habilidade(v, a.e.modalidade) : nivelDeJogo25(a.es!);
  return { nome: nome42(v, `rival_${a.familia}`, Math.max(18, idade(v) - 1), (v.eu as { genero?: string }).genero === 'feminino' ? 'feminino' : 'masculino'), forca: Math.round(clamp(hab + 2)), desde: v.t, vencidas: 0, perdidas: 0 };
}

export function promotora42(v: Vida, nivel: number): string {
  const br = paisDaCidade(v.caminhos.esporte?.municipioId ?? v.moradia.municipioId) === 'BR';
  return ['', br ? 'uma promotora regional' : 'a regional promotion', br ? 'uma promotora nacional' : 'a national promotion', 'a maior promotora do país', 'a maior organização do mundo'][nivel] ?? 'uma promotora';
}

/* ------------------------------------------------------------------ o calendário */

const anoOlimpico = (a: number) => (a % 4 === 0 && ![1916, 1940, 1944, 2020].includes(a)) || a === 2021;
const anoPan = (a: number) => a >= 1951 && (a - 1951) % 4 === 0;
const mundialNatacao = (a: number) => [1973, 1975, 1978, 1982, 1986, 1991, 1994, 1998].includes(a) || (a >= 2001 && (a % 2 === 1 || a === 2024));
const mundialAtletismo = (a: number) => a === 1983 || a === 1987 || (a >= 1991 && a % 2 === 1);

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
    const classico = futebol ? classicosDe42(e.clube, pais)[0] : undefined;
    const ex = (e.transferencias ?? []).filter(x => x.para === e.clube || x.de !== e.clube).map(x => x.de).filter(x => x && x !== e.clube && pool.includes(x))[0];
    const quadra = e.modalidade === 'basquete' || e.modalidade === 'volei';
    const nomeJogo = (x: string) => (futebol ? oClube(x) : x);
    const lista = [
      J(0, futebol && pais === 'BR' ? 1 : 2, 'estreia', 'A estreia da temporada', pegar(), 1),
      classico ? J(1, 4, 'classico', `O clássico contra ${nomeJogo(classico)}`, classico, 2) : J(1, 4, 'lider', 'O jogo contra o líder', pegar(), 2),
      J(2, 6, 'copa', quadra ? 'O jogo que decide a vaga nos playoffs' : futebol ? 'O mata-mata da copa' : 'O jogo grande da copa', pegar(), 2),
      ex ? J(3, 8, 'ex_clube', `Contra o ex-clube: ${nomeJogo(ex)}`, ex, 2) : J(3, 8, 'pressao', 'O jogo da pressão (o time vem de três sem vencer)', pegar(), 1),
      J(4, 11, 'final', quadra ? 'A final' : e.nivel <= 2 ? 'O jogo do acesso' : 'A reta final: o jogo que decide o ano', pegar(), 3)
    ];
    // Em casa: a estreia, o clássico (um ano em casa, outro fora) e o jogo que decide; fora: a copa e a volta ao ex-clube.
    lista.forEach((j, k) => { j.casa = k === 0 || k === 4 || (k === 1 && ano % 2 === 0) || (k === 3 && j.tipo === 'pressao'); });
    return lista;
  }
  if (a.familia === 'circuito') {
    const e = a.e!;
    const br = paisDaCidade(e.municipioId) === 'BR';
    const d = e.modalidade;
    const out: Jogo42[] = [];
    const adv = (k: number) => nome42(v, `adv42_${ano}_${k}`, 24);
    const rivalNome = c42De(v).esp?.rival?.nome;
    if (d === 'tenis') {
      const niv = [
        [],
        ['um torneio Future no interior', 'um Future fora do país', 'o primeiro Challenger do ano', 'o torneio da sua cidade', 'o Future que fecha a temporada'],
        ['um Challenger', 'o qualifying de um Grand Slam', 'um Challenger em saibro', 'um torneio do circuito principal (convite)', 'o Challenger que fecha o ano'],
        ['um torneio do circuito principal', ano >= 1990 ? 'um ATP 500' : 'um torneio grande do circuito', 'Roland Garros', 'Wimbledon', 'o US Open'],
        ['o Australian Open', ano >= 1990 ? 'um Masters 1000' : 'um torneio grande do circuito', 'Roland Garros', anoOlimpico(ano) && ano >= 1988 ? 'os Jogos Olímpicos' : 'Wimbledon', 'o US Open']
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
      [e.nivel >= 4 && anoOlimpico(ano) ? 'os Jogos Olímpicos' : e.nivel >= 4 && (d === 'natacao' ? mundialNatacao(ano) : mundialAtletismo(ano)) ? 'o Campeonato Mundial' : e.nivel >= 3 ? nac : 'a final do circuito', 'final', 3]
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
  consequencias(v, x, a, j, op, feito, r);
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
    const p = sigmoide((nota - 6) * 0.55 * peso + dif * 0.45 + (j.tipo === 'estreia' ? 0.1 : 0));
    const empata = futebol || e.modalidade === 'futsal' ? 0.24 : 0;
    const u = r.next();
    const resultado: Feito42['resultado'] = u < p * (1 - empata) ? 'v' : u < p * (1 - empata) + empata ? 'e' : 'd';
    const placar = placarColetivo(e.modalidade, resultado, r);
    const adv = futebol ? oClube(j.adversario) : j.adversario;
    const seu = lanceColetivo(v, e, nota, r, reserva);
    const tr = resultado === 'v' ? 'vitória' : resultado === 'e' ? 'empate' : 'derrota';
    const texto = `${j.titulo}: ${tr} por ${placar} sobre ${adv}${resultado === 'd' ? ' (contra você)' : ''}. ${expulso ? 'Você foi expulso — e o time pagou.' : reserva ? `Saiu do banco${nota >= 7.5 ? ' e mudou o jogo' : ''}. ${seu}` : seu}`.replace(' sobre ', resultado === 'd' ? ' para ' : resultado === 'e' ? ' com ' : ' sobre ');
    return { ...base, resultado, placar, texto: texto.trim() };
  }
  if (a.familia === 'circuito') {
    const e = a.e!;
    const tenis = e.modalidade === 'tenis';
    const forcaCampo = [0, 0.2, 0.5, 0.9, 1.3][e.nivel] * (j.peso === 3 ? 1.3 : 1);
    const q = nota - 6 - forcaCampo * 0.5 + (j.rival && x.rival ? (habilidade(v, e.modalidade) - x.rival.forca) / 8 : 0);
    const col = Math.round(clamp(5 - q * 1.6 + r.normal() * 1.1, 1, 16));
    const medalha = (col <= 3 ? col : undefined) as Feito42['medalha'];
    const resultado: Feito42['resultado'] = col === 1 ? 'v' : col <= 3 ? 'e' : 'd';
    const placar = tenis ? (col === 1 ? 'campeão' : col === 2 ? 'vice' : col <= 4 ? 'semifinal' : col <= 8 ? 'quartas de final' : col <= 12 ? 'segunda rodada' : 'estreia') : (col === 1 ? 'ouro' : col === 2 ? 'prata' : col === 3 ? 'bronze' : `${col}º lugar`);
    const texto = tenis ? `${j.titulo}: ${col === 1 ? 'campeão — o troféu é seu' : col === 2 ? 'vice, perdendo a final' : `parou ${placar === 'estreia' ? 'na estreia' : `na ${placar}`}`}${j.rival ? `, num jogo contra ${x.rival?.nome}` : ''}.` : `${j.titulo}: ${medalha ? `${placar}${medalha === 1 ? ', no lugar mais alto do pódio' : ''}` : `chegou em ${placar}`}${nota >= 8.6 ? ', com a melhor marca da vida' : ''}.`;
    return { ...base, resultado, placar, texto, ...(medalha ? { medalha } : {}) };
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

function lanceColetivo(_v: Vida, e: CarreiraEsportiva, nota: number, r: Rng, reserva: boolean): string {
  const pos = e.posicao;
  const sorte = r.next();
  if (e.modalidade === 'futebol') {
    if (pos === 'goleiro') return nota >= 8 ? 'Você fechou o gol: duas defesas que a torcida vai lembrar.' : nota <= 4.5 ? 'Uma bola que você devia ter pegado entrou.' : 'Seguro, sem sustos.';
    const ataque = pos === 'atacante' || pos === 'ponta' || pos === 'meia';
    if (nota >= 8.2 && ataque && sorte < 0.75) return r.chance(0.5) ? 'Você fez o gol do jogo.' : 'Gol e assistência: a noite foi sua.';
    if (nota >= 7.5) return ataque ? 'Você deu a assistência do gol mais bonito.' : 'Você anulou o melhor jogador deles.';
    if (nota <= 4.5) return ataque ? 'Perdeu um gol feito, na cara do goleiro.' : 'Errou o lance que virou o gol deles.';
    return reserva ? 'Correu, ajudou, pouco tempo para mais.' : 'Uma atuação correta.';
  }
  if (e.modalidade === 'basquete') return nota >= 8.2 ? `${r.int(24, 38)} pontos e a cesta da vitória nos segundos finais.` : nota >= 7 ? `${r.int(14, 22)} pontos, sólido nos dois lados.` : nota <= 4.5 ? 'Uma noite fria: pouco acerto, muitos erros.' : `${r.int(6, 13)} pontos.`;
  if (e.modalidade === 'volei') return nota >= 8.2 ? 'Você foi o maior pontuador e fechou o último set.' : nota >= 7 ? 'Bloqueios e ataques que seguraram o time.' : nota <= 4.5 ? 'O passe não entrou e o adversário mirou em você.' : 'Regular.';
  return nota >= 8 ? 'Você decidiu: dois gols, um deles no último minuto.' : nota <= 4.5 ? 'Um erro na saída de bola que virou gol deles.' : 'Uma atuação correta.';
}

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
    if (r.chance(risco)) { lesionar(v, r, op.id === 'sacrificio' && r.chance(0.5) ? 2 : 1, 'profissional'); f.lesao = true; f.texto += ' Saiu machucado.'; }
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
  if (!f.simulado && (grande || f.expulso || (peso >= 2 && f.nota >= 8.6))) {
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
  for (const j of x.jogos) if (!j.feito) jogar42(v, j.id, padrao, true, ano);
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
  const l: Livro42 = { ano, soma, linhas: js.map(j => ({ titulo: j.titulo, resultado: `${j.feito!.placar}${j.feito!.simulado ? ' (sem você decidir)' : ''}`, nota: j.feito!.nota })), resumo: `${vit} ${vit === 1 ? 'vitória' : 'vitórias'} nos ${js.length} eventos marcantes do ano no ${nome}; ${soma > 0.15 ? `eles levantaram a temporada (+${soma.toFixed(1)} na nota)` : soma < -0.15 ? `eles pesaram contra (${soma.toFixed(1)} na nota)` : 'eles não mudaram a temporada'}.` };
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

GANCHOS_ESPORTS42.forca = (v: Vida) => {
  const a = atletaAtivo42(v);
  if (!a || !a.es) return 0;
  const ano = anoQueFecha42(v);
  simularPendentes42(v, ano);
  const x = v.c42?.esp;
  return x ? somaDosMarcantes42(x, ano) * 4 : 0;
};
