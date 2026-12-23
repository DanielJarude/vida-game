/**
 * VIDA 42 · O GRUPO, A ESCADA E A ÉPOCA DO ATLETA.
 *
 *   GRUPO   o vestiário (o técnico, o capitão, o veterano, o craque, o jovem da base, o concorrente de posição); a equipe
 *           de quem compete sozinho (o técnico, o preparador, a fisioterapeuta, o psicólogo); o córner do lutador; a line
 *           e o coach do e-sports. Cada um com nome e relação com você — a relação pesa no jogo (a confiança, o lugar).
 *   ESCADA  os degraus de cada família, com o que já foi feito e o que falta para o próximo.
 *   ÉPOCA   as regras que mudam a carreira: a Lei do Passe e a Lei Pelé, o caso Bosman, o amadorismo olímpico, a Bolsa
 *           Atleta, as regras unificadas do MMA, a profissionalização do e-sports.
 */
import type { CarreiraEsportiva, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { habilidade } from '../../sistemas/frentes';
import { paisDaCidade } from '../../dados/lugares';
import { nomeDaModalidade } from '../../sistemas/esporte';
import type { Esports25 } from '../../v25/esports/tipos25';
import { nivelDeJogo25 } from '../../v25/esports/esports25';
import type { Esp42, Familia42, Pessoa42 } from '../tipos42';
import { ano42, anoTemporada42, marca42, mudar, pessoa42, vivos42 } from '../comum42';

type Atleta42 = { familia: Familia42; e?: CarreiraEsportiva; es?: Esports25 };

const generoDe = (v: Vida) => ((v.eu as { genero?: string }).genero === 'feminino' ? 'feminino' : 'masculino') as 'masculino' | 'feminino';

/* ------------------------------------------------------------------ o grupo */

export function grupoInicial42(v: Vida, a: Atleta42, casa: string): Pessoa42[] {
  const s = (k: string) => `${casa}_${k}_${Math.floor(v.t / 12)}`;
  const g = generoDe(v);
  const i = idade(v);
  // VIDA 66: no time feminino, a capitã, a veterana, a jovem da base (antes: "Ana, o capitão").
  const f = (m: string, x: string) => (g === 'feminino' ? x : m);
  if (a.familia === 'coletivo') return [
    pessoa42(v, s('tecnico'), 'o técnico', 52, 'masculino', 'exigente'),
    pessoa42(v, s('capitao'), f('o capitão', 'a capitã'), Math.max(i + 4, 29), g, 'líder'),
    pessoa42(v, s('veterano'), f('o veterano', 'a veterana'), 34, g, f('conselheiro', 'conselheira')),
    pessoa42(v, s('craque'), f('o craque do time', 'a craque do time'), 26, g, f('vaidoso', 'vaidosa')),
    pessoa42(v, s('jovem'), f('o jovem da base', 'a jovem da base'), 18, g, f('tímido', 'tímida')),
    pessoa42(v, s('concorrente'), f('o concorrente de posição', 'a concorrente de posição'), Math.max(19, i - 2), g, f('ambicioso', 'ambiciosa'))
  ];
  if (a.familia === 'circuito') return [
    pessoa42(v, s('tecnico'), 'o técnico', 48, 'masculino', 'metódico'),
    pessoa42(v, s('preparador'), 'o preparador físico', 40, 'masculino', 'exigente'),
    pessoa42(v, s('fisio'), 'a fisioterapeuta', 36, 'feminino', 'cuidadosa'),
    pessoa42(v, s('psico'), 'o psicólogo do esporte', 45, 'masculino', 'calmo')
  ];
  if (a.familia === 'luta') return [
    pessoa42(v, s('tecnico'), 'o técnico (o córner)', 46, 'masculino', 'duro'),
    pessoa42(v, s('parceiro'), f('o parceiro de treino', 'a parceira de treino'), Math.max(20, i), g, 'leal'),
    pessoa42(v, s('empresario'), 'o empresário', 50, 'masculino', 'esperto'),
    pessoa42(v, s('nutri'), 'a nutricionista (o corte de peso)', 34, 'feminino', 'rigorosa')
  ];
  return [
    pessoa42(v, s('coach'), 'o coach', 31, 'masculino', 'analítico'),
    pessoa42(v, s('igl'), 'o capitão das calls', 23, 'masculino', 'mandão'),
    pessoa42(v, s('estrela'), 'a estrela da line', 21, 'masculino', 'vaidoso'),
    pessoa42(v, s('suporte'), 'o companheiro de dupla', 22, 'masculino', 'leal'),
    pessoa42(v, s('analista'), 'o analista', 27, 'masculino', 'quieto')
  ];
}

/** O que o grupo soma no jogo: o técnico do seu lado e o vestiário com você (±0,4). */
export function notaDoGrupo42(x: Esp42): number {
  const g = vivos42(x.grupo);
  if (!g.length) return 0;
  const tec = g.find(p => /técnico|coach/.test(p.papel));
  const media = g.reduce((s, p) => s + p.relacao, 0) / g.length;
  return Math.round(clamp(((tec?.relacao ?? 50) - 50) / 160 + (media - 50) / 200, -0.4, 0.4) * 100) / 100;
}

export type AcaoGrupo42 = 'aproximar' | 'cobrar' | 'conversar_tecnico' | 'defender_jovem' | 'pico' | 'corte' | 'treino_extra' | 'descansar';

export function textoDaAcaoDeGrupo42(x: Esp42, acao: AcaoGrupo42, alvo?: string): string {
  const p = alvo ? x.grupo.find(y => y.id === alvo) : undefined;
  switch (acao) {
    case 'aproximar': return p ? `Chegar junto de ${p.nome} (${p.papel})` : 'Chegar junto de alguém';
    case 'cobrar': return x.familia === 'coletivo' ? 'Cobrar o grupo no vestiário' : x.familia === 'esports' ? 'Cobrar a line depois da derrota' : 'Cobrar mais da equipe';
    case 'conversar_tecnico': return x.familia === 'esports' ? 'Uma conversa franca com o coach' : 'Uma conversa franca com o técnico';
    case 'defender_jovem': return /^a /.test(x.grupo.find(q => /jovem/.test(q.papel) && q.saiu === undefined)?.papel ?? '') ? 'Defender a jovem da base que errou' : 'Defender o jovem da base que errou';
    case 'pico': return 'Escolher o pico da temporada';
    case 'corte': return 'Decidir o corte de peso da temporada';
    case 'treino_extra': return 'Treino extra, sozinho, depois do treino';
    case 'descansar': return 'Uma semana de descanso de verdade';
  }
}

/** Ação de grupo (uma de cada por ano): devolve o texto do que aconteceu. */
export function fazerGrupo42(v: Vida, x: Esp42, acao: AcaoGrupo42, alvo?: string): string {
  const a = anoTemporada42(v);
  const r = rngDe(v.id, 'grupo42', acao, alvo ?? '', a);
  x.feitas[acao === 'aproximar' ? `aproximar:${alvo}` : acao] = a;
  const p = alvo ? x.grupo.find(y => y.id === alvo && y.saiu === undefined) : undefined;
  switch (acao) {
    case 'aproximar': {
      if (!p) return 'Não há com quem.';
      const ganho = p.traco === 'vaidoso' || p.traco === 'vaidosa' || p.traco === 'mandão' ? r.int(4, 9) : r.int(7, 14);
      p.relacao = mudar(p.relacao, ganho);
      x.moral = mudar(x.moral, 2);
      if (/técnico|coach/.test(p.papel)) x.confianca = mudar(x.confianca, 3);
      if (/concorrente/.test(p.papel)) return `Você e ${p.nome} conversaram fora do treino. A disputa continua — mas sem veneno.`;
      return `${p.nome} (${p.papel}) e você ficaram mais próximos: um almoço, uma conversa, um conselho.`;
    }
    case 'cobrar': {
      const peso = x.moral >= 55 ? 1 : -1;
      x.moral = mudar(x.moral, peso * r.int(3, 7));
      for (const q of vivos42(x.grupo)) if (!/técnico|coach/.test(q.papel)) q.relacao = mudar(q.relacao, peso > 0 ? (q.traco === 'vaidoso' || q.traco === 'vaidosa' ? -3 : 2) : -4);
      return peso > 0 ? 'Você falou alto no vestiário. O grupo ouviu: quem tem lugar pode cobrar.' : 'Você cobrou o grupo — e ouviu de volta: "quem é você para cobrar?". Ficou o clima.';
    }
    case 'conversar_tecnico': {
      const tec = vivos42(x.grupo).find(q => /técnico|coach/.test(q.papel));
      const boa = x.confianca >= 45 || r.chance(0.4);
      if (tec) tec.relacao = mudar(tec.relacao, boa ? 6 : -5);
      x.confianca = mudar(x.confianca, boa ? 6 : -3);
      return boa ? `${tec?.nome ?? 'O técnico'} ouviu, explicou o que espera de você e deu um caminho.` : `${tec?.nome ?? 'O técnico'} ouviu calado e disse que o campo responde. Saiu pior do que entrou.`;
    }
    case 'defender_jovem': {
      const j = vivos42(x.grupo).find(q => /jovem/.test(q.papel));
      if (j) j.relacao = mudar(j.relacao, 15);
      x.moral = mudar(x.moral, 4);
      return `Você saiu em defesa de ${j?.nome ?? 'o garoto'} na frente de todos. O vestiário reparou; ${/^a /.test(j?.papel ?? '') ? 'ela' : 'ele'} não vai esquecer.`;
    }
    case 'pico': {
      const j = x.jogos.find(y => y.id === alvo);
      x.pico = alvo;
      return j ? `A preparação do ano mira ${j.titulo.replace(/^O /, 'o ').replace(/^Os /, 'os ').replace(/^A /, 'a ')}: o pico vem ali; o resto do ano, no meio do caminho.` : 'Pico escolhido.';
    }
    case 'corte': {
      x.corte = alvo as Esp42['corte'];
      if (alvo === 'forte') { v.corpo.saude = clamp(v.corpo.saude - 3); return 'Corte forte: você vai lutar maior que os adversários — e chegar na pesagem no limite.'; }
      if (alvo === 'subir') return 'Subir de categoria: sem o sofrimento da balança, contra gente maior.';
      return 'Corte moderado: a balança sem drama.';
    }
    case 'treino_extra': {
      x.confianca = mudar(x.confianca, 3);
      v.mente.estresse = clamp(v.mente.estresse + 4);
      if (r.chance(0.12)) { v.corpo.saude = clamp(v.corpo.saude - 2); return 'O treino extra rendeu — e o corpo reclamou.'; }
      return 'Mais uma hora, todo dia, quando todo mundo já foi embora. O técnico viu.';
    }
    case 'descansar': {
      v.mente.estresse = clamp(v.mente.estresse - 8);
      v.corpo.saude = clamp(v.corpo.saude + 2);
      x.confianca = mudar(x.confianca, -1);
      return 'Uma semana longe de tudo. A cabeça voltou; o técnico achou cedo demais.';
    }
  }
}

/* ------------------------------------------------------------------ a escada */

export interface Degrau42 { nome: string; feito: boolean; falta?: string }

export function escadaDoAtleta42(_v: Vida, a: Atleta42, x: Esp42): Degrau42[] {
  if (a.familia === 'esports') {
    const es = a.es!;
    return [
      { nome: 'Ranqueado', feito: true },
      { nome: 'Cenário competitivo', feito: es.fase !== 'amador', falta: 'Uma equipe ou um bom resultado numa copa aberta.' },
      { nome: 'Profissional', feito: es.fase === 'profissional', falta: 'Um contrato com salário numa organização.' },
      { nome: 'Elite', feito: es.nivel >= 4, falta: 'Uma equipe da liga principal.' },
      { nome: 'Mundial', feito: es.nivel >= 5 || (es.temporadas ?? []).some(t => t.competicoes.some(c => c.tipo === 'mundial')), falta: 'Chegar ao torneio internacional.' }
    ];
  }
  const e = a.e!;
  const pais = paisDaCidade(e.municipioId);
  const fora = (e.transferencias ?? []).some(t => t.pais && t.pais !== 'BR') || pais !== 'BR';
  if (a.familia === 'coletivo') return [
    { nome: 'Base', feito: true },
    { nome: 'Profissional', feito: e.fase === 'profissional' },
    { nome: 'Titular', feito: e.espaco === 'titular', falta: 'Ganhar a posição: atuações nos jogos grandes, a confiança do técnico.' },
    { nome: 'Capitão', feito: !!e.capitao, falta: 'O vestiário e o técnico: tempo de casa, liderança, o lugar no grupo.' },
    { nome: 'Seleção', feito: !!e.selecao && ((e.selecao as { jogos?: number }).jogos ?? 1) > 0, falta: 'Destaque na divisão de cima, no ano certo.' },
    { nome: e.modalidade === 'futebol' ? (fora ? 'A elite, fora do país' : 'A elite (ou o exterior)') : 'A elite', feito: e.nivel >= 4, falta: 'Uma proposta de clube grande — duas boas temporadas seguidas.' }
  ];
  if (a.familia === 'circuito') {
    const med = (x.livro ?? []).flatMap(l => l.linhas).filter(l => /ouro|campeão/.test(l.resultado)).length;
    return [
      { nome: 'Regional', feito: true },
      { nome: 'Nacional', feito: e.nivel >= 2, falta: 'Resultados no estadual e o índice do nacional.' },
      { nome: 'Continental', feito: e.nivel >= 3, falta: 'A seletiva e o índice continental.' },
      { nome: 'Mundial', feito: e.nivel >= 4, falta: 'O índice (ou o ranking) mundial.' },
      { nome: e.modalidade === 'tenis' ? 'Campeão de um grande torneio' : 'Medalha olímpica', feito: med > 0 && e.nivel >= 4, falta: 'Ganhar onde todos olham.' }
    ];
  }
  const c = x.cartel;
  return [
    { nome: 'Amador', feito: true },
    { nome: 'Profissional regional', feito: e.nivel >= 1 },
    { nome: 'Evento nacional', feito: e.nivel >= 2, falta: 'Um cartel vencedor no regional.' },
    { nome: 'A grande promotora', feito: e.nivel >= 3, falta: 'Vencer no card principal de um evento nacional.' },
    { nome: 'O cinturão', feito: !!c?.cinturao, falta: c ? `Chegar ao top 3 do ranking (hoje: ${c.ranking}º).` : 'O top 3 do ranking.' }
  ];
}

/* ------------------------------------------------------------------ a época */

export interface Regra42 { titulo: string; texto: string }

export function regrasDaEpoca42(v: Vida, a: Atleta42): Regra42[] {
  const ano = ano42(v);
  const out: Regra42[] = [];
  if (a.familia === 'esports') {
    out.push(ano < 2011 ? { titulo: 'Antes da profissionalização', texto: 'Campeonatos em lan houses e premiações pequenas; quase ninguém vivia só de jogar.' } : { titulo: 'O cenário profissional', texto: 'Organizações com salário, gaming house, ligas franqueadas (a partir de meados da década de 2010) e transmissões com milhões de espectadores.' });
    return out;
  }
  const e = a.e!;
  const pais = paisDaCidade(e.municipioId);
  const br = pais === 'BR';
  const ue = ['PT', 'ES', 'IT', 'FR', 'DE', 'GB', 'NL', 'BE'].includes(pais);
  if (e.modalidade === 'futebol') {
    if (br) out.push(ano < 1998 ? { titulo: 'A Lei do Passe (Lei 6.354/1976)', texto: 'O clube é dono do seu "passe": mesmo com o contrato acabando, só sai com o clube concordando — ou pagando por você.' } : ano < 2001 ? { titulo: 'A Lei Pelé (Lei 9.615/1998)', texto: 'O passe está acabando: a partir de março de 2001, quem termina o contrato fica livre. Até lá, vale a transição.' } : { titulo: 'A Lei Pelé (Lei 9.615/1998)', texto: 'Sem passe: o vínculo é o contrato. A multa rescisória (a cláusula) é o preço de sair antes; no fim do contrato, você está livre.' });
    if (ue) out.push(ano < 1996 ? { titulo: 'Antes do caso Bosman', texto: 'Na Europa, cada time escala poucos estrangeiros, e o clube pode cobrar pela transferência mesmo com o contrato encerrado.' } : { titulo: 'O caso Bosman (dezembro de 1995)', texto: 'Na União Europeia, quem termina o contrato sai de graça, e os jogadores comunitários não contam como estrangeiros. Para um brasileiro, o passaporte europeu vale ouro.' });
  }
  if (e.modalidade === 'tenis') out.push(ano < 1968 ? { titulo: 'O tênis amador', texto: 'Os grandes torneios são só para amadores; quem vira profissional sai do circuito principal.' } : { titulo: 'A Era Aberta (1968)', texto: `Profissionais e amadores nos mesmos torneios.${ano >= 1988 ? ' O tênis voltou aos Jogos Olímpicos em 1988.' : ''}` });
  if (e.modalidade === 'basquete') out.push(ano < 1992 ? { titulo: 'Os Jogos ainda amadores', texto: 'Nos Jogos Olímpicos, os jogadores da liga profissional americana não podem jogar.' } : { titulo: 'O Dream Team (1992)', texto: 'Desde Barcelona, os profissionais jogam os Jogos Olímpicos.' });
  if (e.modalidade === 'volei' && br) out.push(ano < 1980 ? { titulo: 'O vôlei amador', texto: 'Treina-se depois do trabalho; poucos clubes pagam.' } : { titulo: 'O vôlei das empresas', texto: 'Desde os anos 1980, empresas patrocinam equipes inteiras: salário, estrutura e TV.' });
  if (e.modalidade === 'atletismo') out.push(ano < 1982 ? { titulo: 'O amadorismo', texto: 'Prêmio em dinheiro é proibido: quem recebe perde o direito de competir nos Jogos.' } : { titulo: 'O atletismo com prêmio', texto: 'Desde 1982, os atletas podem receber prêmios e cachês (por fundos fiduciários, no começo).' });
  if (e.modalidade === 'lutas') {
    const mma = v.lutas26?.estilo === 'mma';
    if (mma) out.push(ano < 1993 ? { titulo: 'O vale-tudo', texto: 'Desafios entre estilos, poucas regras, quase sem dinheiro.' } : ano < 2001 ? { titulo: 'Os primeiros eventos', texto: 'Desde 1993, eventos com poucas regras e categorias que ainda mudam.' } : { titulo: 'As regras unificadas (2000–2001)', texto: 'Rounds de cinco minutos, luvas, categorias de peso, golpes proibidos. O esporte entra na TV.' });
    else out.push({ titulo: 'O cartel e as federações', texto: 'O cartel (vitórias, derrotas, empates) decide quem te chama; nas lutas olímpicas, o ranking da federação decide os Jogos.' });
  }
  if (br && ano >= 2005 && a.familia !== 'coletivo') out.push({ titulo: 'A Bolsa Atleta (Lei 10.891/2004)', texto: 'O governo federal paga uma bolsa mensal a quem tem resultado em competição nacional, internacional ou olímpica.' });
  return out;
}

/* ------------------------------------------------------------------ o ano */

/** O vestiário (ou a equipe) que muda com o tempo: o técnico que cai, o veterano que para, o jovem que sobe, a rivalidade. */
export function anoDoGrupo42(v: Vida, x: Esp42, a: Atleta42, ano: number): void {
  const r = rngDe(v.id, 'grupo42_ano', ano);
  // As relações voltam devagar ao meio (o que não se cuida esfria).
  for (const p of vivos42(x.grupo)) p.relacao = mudar(p.relacao, p.relacao > 55 ? -3 : p.relacao < 45 ? 2 : 0);
  x.confianca = mudar(x.confianca, x.confianca > 60 ? -4 : 0);
  const lv = x.livro.find(l => l.ano === ano);
  const ruim = (lv?.soma ?? 0) < -0.2;
  const tec = vivos42(x.grupo).find(p => /técnico|coach/.test(p.papel));
  if (tec && (ruim ? r.chance(0.45) : r.chance(0.12))) {
    tec.saiu = v.t;
    const novo = pessoa42(v, `tecnico_${ano}_${x.clube}`, tec.papel, 50, 'masculino', r.pick(['exigente', 'paizão', 'estrategista']));
    novo.relacao = 45;
    x.grupo.push(novo);
    x.confianca = 50;
    const t = `${tec.nome} saiu; chegou ${novo.nome}, ${novo.traco}. Todo mundo começa do zero com ele — você também.`;
    escrever(v, { texto: t, relevancia: 'cotidiano', tema: 'trabalho' });
    x.livro.push({ ano, linhas: [], resumo: t });
  }
  if (a.familia === 'coletivo') {
    const vet = vivos42(x.grupo).find(p => /veteran/.test(p.papel));
    if (vet && r.chance(0.2)) { vet.saiu = v.t; x.livro.push({ ano, linhas: [], resumo: `${vet.nome}, ${vet.papel}, pendurou as chuteiras. ${vet.relacao >= 60 ? 'Deixou um conselho para você.' : ''}`.trim() }); }
    const jov = vivos42(x.grupo).find(p => /jovem/.test(p.papel));
    if (jov && jov.relacao >= 70 && r.chance(0.3)) { const ela = /^a /.test(jov.papel); jov.papel = `${ela ? 'a' : 'o'} jovem que virou titular`; marca42(v, `${jov.nome}, ${ela ? 'a garota' : 'o garoto'} que você defendeu, virou titular — e diz que aprendeu com você.`); }
  }
  // O rival de geração cresce (ou cai) também.
  if (x.rival) {
    const hab = a.e ? habilidade(v, a.e.modalidade) : nivelDeJogo25(a.es!);
    x.rival.forca = Math.round(clamp(x.rival.forca + (hab - x.rival.forca) * 0.2 + r.normal() * 2));
  }
  if (x.cartel) x.cartel.ranking = Math.max(1, Math.min(99, x.cartel.ranking + (x.cartel.cinturao ? 0 : 1)));
  if (x.familia === 'luta' && a.e && x.cartel) x.cartel.promotora = x.cartel.cinturao ? x.cartel.promotora : promotoraDoNivel(a.e.nivel);
}

function promotoraDoNivel(nivel: number): string {
  return ['', 'uma promotora regional', 'uma promotora nacional', 'a maior promotora do país', 'a maior organização do mundo'][nivel] ?? 'uma promotora';
}

export const nomeDoEsporte42 = (v: Vida, a: Atleta42) => (a.e ? nomeDaModalidade(v, a.e.modalidade) : 'e-sports');
