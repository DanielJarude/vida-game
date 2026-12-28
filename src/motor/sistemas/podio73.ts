/**
 * VIDA 73 — O PÓDIO QUE FICA. As competições jogadas na agenda do ano (os Jogos Olímpicos, o Mundial, o Pan, o
 * Sul-Americano, o campeonato nacional, o estadual, o cinturão) contavam a vitória numa frase e não registravam nada: sem
 * medalha, sem troféu, sem prêmio. Aqui a colocação vira conquista no palmarés (a mesma lista que a ficha, a galeria e
 * a biografia leem), medalha pelo país quando é competição de países, nome e, nos Jogos, o prêmio do comitê.
 */
import type { CarreiraEsportiva, Dominio, Vida } from '../tipos';
import { clamp } from '../rng';
import { escrever, idade } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiroCurto, flex, ge } from '../texto';
import { lancar } from './extrato';
import { marcar } from './marcas';
import { registrarConquista } from './palmares';
import { naProva, provaDe } from './provas';
import { paisEsportivo, representacaoDe } from './selecao';

export type Escopo73 = 'jogos' | 'mundial' | 'continental' | 'nacional' | 'regional' | 'cinturao';
const METAL = ['', 'ouro', 'prata', 'bronze'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const semArtigo = (s: string) => s.replace(/^(os|as|o|a|uma|um) /i, '');
/** "do US Open", "de um Masters 1000", "de Wimbledon", "dos Jogos": o nome da competição com a preposição certa. */
export function deCompeticao73(nome: string): string {
  const m = /^(os|as|o|a|uma|um) (.+)$/i.exec(nome);
  if (!m) return `de ${nome}`;
  const a = m[1].toLowerCase();
  return `${a === 'um' || a === 'uma' ? `de ${a}` : `d${a}`} ${m[2]}`;
}

/** Que competição é esta, pelo nome que a agenda dá (a seletiva não é título). */
export function escopo73(titulo: string): Escopo73 | undefined {
  if (/Jogos Ol[ií]mpicos/i.test(titulo)) return 'jogos';
  if (/Campeonato Mundial/i.test(titulo)) return 'mundial';
  if (/Pan-Americanos|Sul-Americano|campeonato continental/i.test(titulo)) return 'continental';
  if (/seletiva/i.test(titulo)) return undefined;
  return /estadual|regional/i.test(titulo) ? 'regional' : 'nacional';
}

/** Os prêmios que o Comitê Olímpico do Brasil paga por medalha individual (tabela de Paris 2024) e o do time, por atleta. */
const PREMIO_INDIVIDUAL = [0, 350000, 210000, 140000], PREMIO_TIME = [0, 87500, 52500, 35000];
export function premioDosJogos73(v: Vida, ano: number, lugar: 1 | 2 | 3, pais: string, equipe: boolean): string {
  if (pais !== 'BR' || ano < 2016) return '';
  const x = (equipe ? PREMIO_TIME : PREMIO_INDIVIDUAL)[lugar];
  v.financas.conta += x;
  lancar(v, `Prêmio do comitê olímpico pela medalha de ${METAL[lugar]}`, 'renda', x);
  return ` O comitê olímpico pagou ${dinheiroCurto(x)} pela medalha.`;
}

export interface Podio73 { nome: string; ano: number; lugar: number; escopo: Escopo73; /** Onde: a prova, a categoria. */ onde?: string }

/** Registra o resultado. Devolve o que a tela acrescenta ao texto (vazio quando não houve pódio). */
export function registrarPodio73(v: Vida, e: CarreiraEsportiva, p: Podio73): string {
  const metal = p.lugar >= 1 && p.lugar <= 3 ? METAL[p.lugar] : undefined;
  const internacional = p.escopo === 'jogos' || p.escopo === 'mundial' || p.escopo === 'continental';
  const prova = p.onde ?? (e.modalidade === 'natacao' || e.modalidade === 'atletismo' ? provaDe(v, e.modalidade)?.nome : undefined);
  const onde = prova ? (p.escopo === 'cinturao' ? `, na categoria ${prova}` : `, ${naProva(prova)}`) : '';
  const nome = semArtigo(p.nome);
  const g = ge(v);
  if (!internacional) {
    if (p.lugar === 1) {
      const texto = `${flex(g, 'Campeão', 'Campeã', 'Campeão')} ${deCompeticao73(p.nome)}${onde}`;
      registrarConquista(v, { tipo: 'titulo', modalidade: e.modalidade, ano: p.ano, competicao: cap(nome), papel: 'protagonista', texto, trofeuId: `agenda73:${e.modalidade}:${p.ano}:${nome}` });
      escrever(v, { texto: `${texto} (${p.ano}).`, relevancia: p.escopo === 'regional' ? 'biografia' : 'marco', tema: 'trabalho', tom: 'bom' });
      marcar(v, 'conquista', `${texto} (${p.ano}).`, p.escopo === 'regional' ? 2 : 3, { dominio: e.modalidade });
      e.reputacao = clamp((e.reputacao ?? 30) + (p.escopo === 'regional' ? 1 : 2));
      return p.escopo === 'cinturao' ? '' : ' O troféu já está na sua galeria.';
    }
    if (metal && p.escopo === 'nacional') registrarConquista(v, { tipo: 'marco', modalidade: e.modalidade, ano: p.ano, competicao: cap(nome), papel: 'protagonista', texto: `Medalha de ${metal} — ${nome}${onde}` });
    return '';
  }
  // Pelo país: quem vai aos Jogos, ao Mundial ou ao Pan é da seleção (e a convocação fica dita).
  const nac = representacaoDe(v, e.modalidade);
  const pela = nac.naSelecao.replace(/^na /, 'pela ').replace(/^no /, 'pelo ');
  const sel = (e.selecao ??= { radar: v.t, convocacoes: 0, jogos: 0, gols: 0, torneios: [], pais: paisEsportivo(v) });
  if (sel.torneios.some(q => q.agenda73 && q.ano === p.ano && q.nome === p.nome)) return '';
  if (!sel.convocacoes) {
    sel.convocacoes = 1; sel.tPrimeira = v.t; sel.tUltima = v.t;
    registrarConquista(v, { tipo: 'selecao', modalidade: e.modalidade, ano: p.ano, competicao: 'seleção', texto: `Primeira convocação, aos ${idade(v)}` });
  }
  const campanha = metal ? `medalha de ${metal}` : p.lugar <= 8 ? 'final' : 'eliminação nas eliminatórias';
  sel.torneios.push({ ano: p.ano, nome: p.nome, campanha, jogos: 1, agenda73: true });
  sel.jogos += 1;
  if (!metal) {
    registrarConquista(v, { tipo: 'selecao', modalidade: e.modalidade, ano: p.ano, competicao: p.nome, papel: 'protagonista', texto: `${cap(p.nome)}: ${campanha}` });
    escrever(v, { texto: `Disputou ${p.nome} ${pela}: ${campanha}.`, relevancia: 'biografia', tema: 'trabalho' });
    return '';
  }
  sel.medalhas = (sel.medalhas ?? 0) + 1;
  const texto = `Medalha de ${metal} n${/^(os|as|o|a) /.test(p.nome) ? p.nome : `o ${p.nome}`}${onde}, ${pela}.`;
  registrarConquista(v, { tipo: 'selecao', modalidade: e.modalidade, ano: p.ano, competicao: p.nome, papel: 'protagonista', texto: `Medalha de ${metal} — ${nome}${onde}` });
  escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom', ...(anoDe(v.t) !== p.ano ? { t: p.ano * 12 + 8 } : {}) });
  marcar(v, 'conquista', texto, 3, { dominio: e.modalidade });
  const jogos = p.escopo === 'jogos';
  e.reputacao = clamp((e.reputacao ?? 30) + (p.lugar === 1 ? 4 : 2));
  v.mente.felicidade = clamp(v.mente.felicidade + (jogos ? 8 : 4));
  const nota = v.notoriedade;
  if (nota) { nota.valor = clamp(nota.valor + (jogos ? (p.lugar === 1 ? 10 : 5) : p.lugar === 1 ? 4 : 2)); nota.pico = Math.max(nota.pico, nota.valor); }
  return ` A medalha é sua: está na galeria e na ficha.${jogos ? premioDosJogos73(v, p.ano, p.lugar as 1 | 2 | 3, sel.pais ?? 'BR', false) : ''}`;
}

const CIRCUITO: Dominio[] = ['natacao', 'atletismo', 'tenis'];
/** As vidas salvas: o pódio que a história contou e o palmarés não tem volta para o lugar (uma vez; sem prêmio nem nome). */
export function normalizarPodios73(v: Vida): void {
  const cs = [v.caminhos?.esporte, ...(v.caminhos?.carreirasEsportivas ?? [])].filter((c): c is CarreiraEsportiva => !!c && CIRCUITO.includes(c.modalidade));
  if (!cs.length || v.fatos?.podio73 !== undefined) return;
  for (const b of v.biografia ?? []) {
    const m = /^((?:Os|O|A) [^:]{4,60}): (ouro|prata|bronze|campeão|campeã|vice)\b/.exec(b.texto ?? '');
    const escopo = m && escopo73(m[1]);
    if (!m || !escopo) continue;
    const ano = anoDe(b.t);
    const e = cs.filter(c => c.tInicio <= b.t).sort((a, c) => c.tInicio - a.tInicio)[0];
    if (!e || (e.modalidade === 'tenis' && escopo !== 'jogos')) continue;
    const metal = /ouro|campe/.test(m[2]) ? 'ouro' : m[2] === 'vice' ? 'prata' : m[2], nome = semArtigo(m[1]);
    const pais = escopo === 'jogos' || escopo === 'mundial' || escopo === 'continental';
    if ((v.caminhos.palmares ?? []).some(c => c.ano === ano && c.modalidade === e.modalidade && c.texto.startsWith('Medalha') && c.texto.includes(escopo === 'jogos' ? 'Jogos' : nome))) continue;
    if (!pais) { if (metal === 'ouro') registrarConquista(v, { tipo: 'titulo', modalidade: e.modalidade, ano, competicao: cap(nome), papel: 'protagonista', texto: `${flex(ge(v), 'Campeão', 'Campeã', 'Campeão')} ${deCompeticao73(m[1])}`, trofeuId: `agenda73:${e.modalidade}:${ano}:${nome}` }); continue; }
    registrarConquista(v, { tipo: 'selecao', modalidade: e.modalidade, ano, competicao: m[1].replace(/^O/, 'o'), papel: 'protagonista', texto: `Medalha de ${metal} — ${nome}` });
    if (e.selecao) { e.selecao.medalhas = (e.selecao.medalhas ?? 0) + 1; e.selecao.torneios.push({ ano, nome: m[1].replace(/^O/, 'o'), campanha: `medalha de ${metal}`, jogos: 1, agenda73: true }); }
  }
  v.fatos.podio73 = v.t;
}
