/**
 * REWORK 10.5 · CAR-06 / CAR-09 / CAR-11 — AS PRODUÇÕES TÊM IDENTIDADE.
 *
 * Antes, uma proposta de atuação era título + tipo de papel + duração + cachê; o título saía de uma lista de dez por
 * tipo, sem lembrar dos que já tinham passado ("O Contador de Histórias" várias vezes na mesma carreira; "Laços de
 * Maré" oferecida de novo como inédita); o prêmio era "o prêmio da crítica de televisão", igual para série e novela.
 *
 * Agora cada produção nasce com uma FICHA (fictícia, do universo desta vida): um identificador estável, o título (que
 * não se repete numa carreira — a não ser como continuação dita: a segunda temporada, a sequência, a remontagem), o
 * gênero, uma sinopse curta, a personagem, a importância do papel e o canal. O prêmio tem nome, categoria, edição
 * (o ano) e a obra — e a categoria é a da obra e do papel (ninguém ganha prêmio de cinema por uma série, nem de música
 * por atuar). Nenhuma premiação real é usada: os nomes são inventados, com o alcance dito (da cidade, nacional,
 * internacional).
 *
 * Só importa dados, o gerador derivado e tipos: o sorteio de cada ficha não mexe na sequência da vida.
 */

import { celularNaEpoca } from '../eras/base/contexto';
import { clamp, rngDe, type Rng } from '../rng';
import type { ContratoAV, ItemCurriculo, Vida } from '../tipos';
import { anoDe } from '../tempo';
import { nomeDoAnuncio, premioDaTela } from './midias71';
import { SINOPSES71 } from './sinopses71';
import { paisDaVida } from '../mundo/vida';
import { sortearNome } from '../dados/nomes';

type Tipo = ItemCurriculo['tipo'];

/* ------------------------------------------------------------ Títulos */

const TITULOS_PECA = ['O Quarto de Cima', 'Vento Norte', 'A Última Festa', 'Rua das Palmeiras', 'Os Dias Contados', 'Casa de Farinha', 'Travessia Noturna', 'O Peso das Coisas', 'Mar de Dentro', 'Retrato de Família'];
const TITULOS_TELA = ['Horizonte Partido', 'Os Herdeiros da Serra', 'Pelas Margens', 'Rota 116', 'A Cidade Acorda', 'Fronteira Sul', 'Laços de Maré', 'O Contador de Histórias', 'Sol de Inverno', 'Terra Vermelha'];
/** As peças que compõem títulos novos (combinações: mais de mil por tipo, nenhuma repetida numa carreira). */
const NUCLEOS = ['Casa', 'Rua', 'Noite', 'Ilha', 'Ponte', 'Fronteira', 'Estação', 'Herança', 'Varanda', 'Cidade', 'Serra', 'Margem', 'Promessa', 'Memória', 'Travessia', 'Fábrica', 'Colheita', 'Janela', 'Viagem', 'Sombra'];
const COMPLEMENTOS = ['do Sul', 'Vazia', 'de Vidro', 'das Águas', 'sem Nome', 'de Outubro', 'dos Ventos', 'Partida', 'de Sal', 'do Meio-Dia', 'Esquecida', 'dos Outros', 'de Fogo', 'Distante', 'do Avesso', 'Calada'];
const ARTIGO: Record<string, string> = { Casa: 'A', Rua: 'A', Noite: 'A', Ilha: 'A', Ponte: 'A', Fronteira: 'A', Estação: 'A', Herança: 'A', Varanda: 'A', Cidade: 'A', Serra: 'A', Margem: 'A', Promessa: 'A', Memória: 'A', Travessia: 'A', Fábrica: 'A', Colheita: 'A', Janela: 'A', Viagem: 'A', Sombra: 'A' };
/** VIDA 71: o que se anuncia em cada época (o banco digital de 1988 e a montadora de 1932 saíram): [produto, desde, até]. */
const PRODUTOS: [string, number, number][] = [
  ['uma rede de farmácias', 1935, 9999], ['uma farmácia do centro', 0, 1950], ['um banco digital', 2015, 9999], ['um banco', 1920, 9999], ['uma marca de refrigerante', 1930, 9999],
  ['um supermercado da região', 1958, 9999], ['um armazém de secos e molhados', 0, 1955], ['uma loja de eletrodomésticos', 1950, 9999], ['uma operadora de celular', 1999, 9999],
  ['uma montadora', 1957, 9999], ['uma marca de cosméticos', 1920, 9999], ['um sabão em pó', 1955, 9999], ['um sabonete', 0, 1975], ['uma pomada para dor', 0, 1995], ['uma marca de café', 0, 9999],
  ['uma caderneta de poupança', 1968, 1995], ['uma marca de jeans', 1970, 9999], ['um curso de inglês', 1965, 9999], ['um aplicativo de entrega', 2014, 9999], ['uma marca de sandálias', 1962, 9999]
];

/** Os títulos que esta carreira já viveu ou recebeu (o currículo e as propostas). */
export function titulosJaVistos(v: Vida): Set<string> {
  return new Set([...(v.caminhos.curriculo ?? []).map(x => x.titulo), ...(v.caminhos.audiovisual?.contratos ?? []).map(x => x.titulo)]);
}

/**
 * Um título NOVO para esta carreira: primeiro os da lista de sempre (os que ainda não passaram por ela), depois
 * combinações — nunca um que já esteja no currículo ou numa proposta. A publicidade é do produto (pode repetir a marca).
 */
export function tituloNovo(v: Vida, tipo: Tipo, salt: string): string {
  const r = rngDe(v.id, 'titulo', tipo, v.t, salt, v.caminhos.curriculo?.length ?? 0);
  if (tipo === 'publicidade') {
    // O produto que ainda não passou por esta carreira vem antes (o mesmo refrigerante não volta três anos seguidos).
    const a = anoDe(v.t), feitos = (v.caminhos.curriculo ?? []).filter(x => x.tipo === 'publicidade').slice(-8).map(x => x.titulo);
    const daEpoca = PRODUTOS.filter(([p, de, ate]) => a >= de && a <= ate && (celularNaEpoca(v) || !/celular|digital|aplicativo/.test(p))).map(([p]) => `${nomeDoAnuncio(v)} de ${p}`);
    const novos = daEpoca.filter(t => !feitos.includes(t));
    return r.pick(novos.length ? novos : daEpoca);
  }
  const vistos = titulosJaVistos(v);
  const lista = (tipo === 'serie' || tipo === 'novela' || tipo === 'filme' || tipo === 'curta') ? TITULOS_TELA : TITULOS_PECA;
  const livres = lista.filter(t => !vistos.has(t) && (paisDaVida(v) === 'BR' || !/Farinha|Rota 116|Palmeiras/.test(t)));
  if (livres.length && r.chance(0.6)) return r.pick(livres);
  for (let k = 0; k < 40; k++) {
    const n = r.pick(NUCLEOS);
    const t = `${ARTIGO[n] ?? 'O'} ${n} ${r.pick(COMPLEMENTOS)}`;
    if (!vistos.has(t)) return t;
  }
  return `${r.pick(NUCLEOS)} ${anoDe(v.t)}`;
}

/* ------------------------------------------------------------ A ficha */

const GENEROS: Partial<Record<Tipo, string[]>> = {
  novela: ['drama', 'comédia romântica', 'drama de época', 'suspense'],
  serie: ['drama policial', 'comédia', 'suspense', 'drama médico', 'ficção científica', 'drama juvenil'],
  filme: ['drama', 'comédia', 'suspense', 'aventura', 'romance', 'biografia'],
  teatro: ['drama', 'comédia', 'musical', 'tragédia'],
  curta: ['drama', 'experimental', 'comédia']
};
const PERSONAGENS_F = ['Helena', 'Marta', 'Celina', 'Joana', 'Íris', 'Lúcia', 'Dora', 'Vera', 'Rita', 'Glória', 'Sônia', 'Clara'];
const PERSONAGENS_M = ['Augusto', 'Raul', 'Tomás', 'Otávio', 'Caetano', 'Bento', 'Joel', 'Vicente', 'Davi', 'Hélio', 'Severino', 'Leonel'];

/** A importância do papel, pelo nome que ele tem na proposta. */
export function importanciaDoPapel(papel: string): 'protagonista' | 'destaque' | 'coadjuvante' | 'participacao' | 'elenco' | 'figuracao' {
  return /protagonista/.test(papel) ? 'protagonista' : /destaque/.test(papel) ? 'destaque' : /participação/.test(papel) ? 'participacao' : /coadjuvante/.test(papel) ? 'coadjuvante' : /figura/.test(papel) ? 'figuracao' : 'elenco';
}
export const ROTULO_IMPORTANCIA = { protagonista: 'protagonista', destaque: 'papel de destaque', coadjuvante: 'coadjuvante', participacao: 'participação especial', elenco: 'elenco de apoio', figuracao: 'figuração' } as const;

/** A ficha de uma produção (estável: o mesmo id dá a mesma ficha). */
export interface FichaDaProducao { producaoId: string; genero?: string; sinopse?: string; personagem?: string }
export function fichaDaProducao(v: Vida, tipo: Tipo, titulo: string, id: string): FichaDaProducao {
  const r = rngDe(v.id, 'ficha', id, titulo);
  const genero = GENEROS[tipo] ? r.pick(GENEROS[tipo]!) : undefined;
  // VIDA 71: a história cabe na época e no país, e não repete a das últimas propostas; a personagem tem nome do lugar.
  const pais = paisDaVida(v), ja = new Set((v.caminhos.audiovisual?.contratos ?? []).map(c => c.sinopse));
  const cabem = (SINOPSES71[genero ?? 'drama'] ?? SINOPSES71.drama).filter(s => anoDe(v.t) >= (s[1] ?? 0) && (!s[2] || pais === 'BR')).map(s => s[0]), novas = cabem.filter(s => !ja.has(s));
  const sinopse = genero ? r.pick(novas.length ? novas : cabem) : undefined;
  const g = v.eu.genero === 'masculino' || v.eu.genero === 'feminino' ? v.eu.genero : r.chance(0.5) ? 'feminino' : 'masculino';
  const personagem = tipo === 'publicidade' ? undefined : pais === 'BR' ? r.pick(g === 'feminino' ? PERSONAGENS_F : PERSONAGENS_M) : sortearNome(r, g, anoDe(v.t) - 35, pais);
  return { producaoId: id, ...(genero ? { genero } : {}), ...(sinopse ? { sinopse } : {}), ...(personagem ? { personagem } : {}) };
}

/* ------------------------------------------------------------ Continuações */

/** O nome da obra sem o que diz que é continuação (o travessão é dos saves de antes da 71). */
const baseDoTitulo = (t: string) => t.replace(/( — .*|, \d+ª temporada| \(remontagem\))$/, '');
/**
 * A continuação legítima: a segunda temporada da série que repercutiu, a sequência do filme, a remontagem da peça —
 * só de um trabalho que esta carreira FEZ, que repercutiu, há poucos anos, e que ainda não teve continuação. O título
 * diz o que é (", 2ª temporada"), e a ficha aponta para a original.
 */
export function continuacaoPossivel(v: Vida, tipos: Tipo[], r: Rng): { titulo: string; de: ItemCurriculo; numero: number } | undefined {
  const cv = v.caminhos.curriculo ?? [];
  const cands = cv.filter(x => tipos.includes(x.tipo) && x.repercussao >= 2 && v.t - x.t <= 72 && ['serie', 'novela', 'filme', 'teatro'].includes(x.tipo) && x.tipo !== 'novela'
    && !cv.some(y => y.continuacaoDe !== undefined && y.continuacaoDe === (x.producaoId ?? x.titulo)) && !(v.caminhos.audiovisual?.contratos ?? []).some(c => c.continuacaoDe === (x.producaoId ?? x.titulo)));
  if (!cands.length || !r.chance(0.35)) return undefined;
  const de = r.pick(cands);
  const anteriores = cv.filter(y => y.titulo.startsWith(baseDoTitulo(de.titulo))).length;
  const numero = anteriores + 1;
  const base = baseDoTitulo(de.titulo).replace(/ \d+$/, '');
  const titulo = de.tipo === 'serie' ? `${base}, ${numero}ª temporada` : de.tipo === 'filme' ? `${base} ${numero}` : `${base} (remontagem)`;
  return { titulo, de, numero };
}

/* ------------------------------------------------------------ Prêmios */

export interface PremioIdentificado { nome: string; venceu: boolean; categoria?: string; edicao?: number; obra?: string; alcance?: 'local' | 'nacional' | 'internacional' }

/** As premiações (fictícias) de cada tipo de obra, pelo porte da produção (o alcance cresce com ele). */
function premiacaoDe(v: Vida, tipo: Tipo, porte: number): { nome: string; alcance: 'local' | 'nacional' | 'internacional' } | undefined {
  if (tipo === 'teatro') return porte >= 2 ? { nome: 'o Prêmio Ribalta de teatro', alcance: 'nacional' } : { nome: 'o prêmio de teatro da cidade', alcance: 'local' };
  // VIDA 71: o filme pequeno concorre em casa; a mostra nacional é da produção que chega lá.
  if (tipo === 'filme' && porte < 2) return { nome: 'a mostra de cinema da cidade', alcance: 'local' };
  if (tipo === 'filme') return porte >= 3 ? { nome: 'o Festival Internacional do Atlântico', alcance: 'internacional' } : { nome: 'a Mostra Nacional de Cinema', alcance: 'nacional' };
  if (tipo === 'curta') return { nome: 'o Festival de Curtas da capital', alcance: 'local' };
  if (tipo === 'serie' || tipo === 'novela') return { nome: premioDaTela(v), alcance: 'nacional' };
  return undefined;
}

/** A categoria certa para a obra e o papel (série tem categoria de série; novela, de novela; o começo de carreira, revelação). */
export function categoriaDoPremio(tipo: Tipo, papel: string, genero: string, revelacao: boolean): string {
  const a = genero === 'feminino' ? 'atriz' : genero === 'masculino' ? 'ator' : 'atuação';
  const imp = importanciaDoPapel(papel);
  if (revelacao) return genero === 'feminino' ? 'Atriz revelação' : genero === 'masculino' ? 'Ator revelação' : 'Revelação';
  const coad = imp !== 'protagonista' && imp !== 'destaque';
  const em = tipo === 'serie' ? ' em série' : tipo === 'novela' ? ' de novela' : tipo === 'curta' ? ' em curta-metragem' : '';
  return `${a === 'atuação' ? 'Melhor atuação' : `Melhor ${a}`}${coad ? ' coadjuvante' : ''}${em}`;
}

/** VIDA 71: o prêmio grande (do país ou de fora) e o pequeno (da cidade, de curtas, o voto do público) são coisas diferentes. */
export const premioGrande71 = (p?: Pick<PremioIdentificado, 'alcance' | 'categoria'>): boolean => !!p && p.alcance !== 'local' && p.categoria !== 'Voto popular';
/** A chance de ser lembrado e, lembrado, de ganhar: só a entrega (0..100, `ator71.entrega71`) conta; aceitar mais papéis não. */
export const chancesDoPremio71 = (entrega: number, grande: boolean, peso = 1): { indica: number; vence: number } => (grande
  ? { indica: clamp((entrega - 66) / 60, 0, 0.45) * peso, vence: clamp((entrega - 72) / 70, 0, 0.35) }
  : { indica: clamp((entrega - 35) / 85, 0, 0.6) * (0.5 + peso / 2), vence: clamp((entrega - 30) / 110, 0.05, 0.6) });

/**
 * A indicação (e, mais raro, o prêmio). VIDA 71: nascia da habilidade, do porte e de um sorteio por contrato, e quem aceitava
 * tudo ganhava tanto quanto quem fazia bem. Agora vem da entrega: de onde saiu a personagem, as cenas, o ensaio.
 */
export function premioDoTrabalho(v: Vida, c: Pick<ContratoAV, 'tipo' | 'papel' | 'porte' | 'titulo'>, repercussao: number, habilidade: number, r: Rng | undefined, publico = 0, entrega?: number): PremioIdentificado | undefined {
  const p = premiacaoDe(v, c.tipo, c.porte);
  if (!p || !r) return undefined;
  const imp = importanciaDoPapel(c.papel);
  // VIDA 55 · item 94: casa cheia também dá prêmio, o do voto popular, para quem carregou a produção. A crítica não precisa gostar.
  if (repercussao < 2) {
    if (publico < 3 || imp !== 'protagonista') return undefined;
    const sorte = rngDe(v.id, 'premio55', c.titulo, v.t);
    return sorte.chance(0.35) ? { nome: p.nome, venceu: sorte.chance(0.5), categoria: 'Voto popular', edicao: anoDe(v.t), obra: c.titulo, alcance: 'local' } : undefined;
  }
  // Sem a conta da entrega (um trabalho de antes da 71), o que a crítica achou e a técnica dizem o bastante.
  const e = entrega ?? clamp(52 + (repercussao === 3 ? 14 : 0) + (habilidade - 60) / 3);
  const peso = imp === 'protagonista' ? 1 : imp === 'destaque' || imp === 'coadjuvante' ? 0.75 : 0.2;
  const revelacao = (v.caminhos.curriculo ?? []).filter(x => ['serie', 'novela', 'filme', 'curta', 'teatro'].includes(x.tipo)).length <= 2;
  const dar = (q: { nome: string; alcance: 'local' | 'nacional' | 'internacional' }): PremioIdentificado | undefined => {
    const k = chancesDoPremio71(e, q.alcance !== 'local', peso);
    return r.chance(k.indica) ? { nome: q.nome, venceu: r.chance(k.vence), categoria: categoriaDoPremio(c.tipo, c.papel, v.eu.genero, revelacao), edicao: anoDe(v.t), obra: c.titulo, alcance: q.alcance } : undefined;
  };
  // A sala pequena também recebe a comissão do prêmio grande, quando se fala muito do que acontece lá.
  const maior = p.alcance === 'local' && c.porte >= 1 && e >= 78 ? premiacaoDe(v, c.tipo, 2) : undefined;
  return (maior && maior.alcance !== 'local' ? dar(maior) : undefined) ?? dar(p);
}

/** O prêmio em palavras: "Melhor atriz coadjuvante em série — Troféu Antena 2071, por 'X'". */
export function textoDoPremio(p: PremioIdentificado): string {
  const nome = p.nome.replace(/^o |^a /, '');
  return p.categoria ? `${p.categoria} — ${nome.charAt(0).toUpperCase() + nome.slice(1)}${p.edicao ? ` ${p.edicao}` : ''}${p.obra ? `, por "${p.obra}"` : ''}` : `${nome}${p.obra ? `, por "${p.obra}"` : ''}`;
}

/** O quanto um prêmio põe o nome na frente do público (o da cidade não é o internacional). */
export const PESO_DO_PREMIO = { local: 1, nacional: 3, internacional: 6 } as const;
