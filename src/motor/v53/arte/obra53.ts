/**
 * VIDA 53 · Fase 6 — A OBRA: cada carreira artística com o seu ciclo. Modelo: Temporada + Projeto (a obra).
 *
 * Até aqui, a dança e a escrita eram o molde da VIDA 42 com outros dados; o músico de orquestra e o produtor musical
 * recebiam o ciclo do artista de palco (o show de lançamento, o álbum); e sete profissões visuais não tinham ciclo
 * nenhum. Agora cada uma tem a sua obra, que anda etapa por etapa, cada etapa com escolha, custo e risco ditos antes:
 *
 *   DANÇA      a temporada (a audição, os ensaios, a estreia, a turnê); a companhia ou a vida independente; o corpo é a
 *              ferramenta — a lesão vem, e depois dos trinta pode encerrar a carreira; a transição para coreógrafo.
 *   ESCRITA    o livro: o manuscrito → o agente ou a editora (as recusas, uma a uma) → a edição → o lançamento → as
 *              vendas, os prêmios, a adaptação.
 *   ORQUESTRA  o concurso para subir (fila → chefe de naipe → spalla → maestro), a temporada de concertos, a turnê.
 *   PRODUTOR   os artistas que você produz (com nome): estouram ou somem; o crédito e os royalties.
 *   VISUAIS    o portfólio: a encomenda de cada ofício (a marca, a capa, a tatuagem, o casamento, o clipe, a peça), a
 *              exposição, o estúdio próprio.
 *   CINEMA     (carreira nova) o filme: o roteiro, a captação (o que a época e o país oferecem), o elenco, a filmagem, a
 *              montagem, o festival ou o lançamento — e a escada do curta ao autor reconhecido ou ao blockbuster.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { somarAoNome } from '../../sistemas/notoriedade';
import { lancar } from '../../sistemas/extrato';
import { habilidade } from '../../sistemas/frentes';
import { paisDaVida } from '../../mundo/vida';
import { anoTemporada42, nome42 } from '../../v42/comum42';
import { dinheiro } from '../../texto';
import { sm44 } from '../../v44/criacao/criacao44';
import { registrarNoCurriculo } from '../../sistemas/cena';
import { rendaDasObras71 } from './cinema71';
import { GANCHO_DA_OBRA71, rendaDeClientela } from '../../sistemas/trabalho';
import { DO_ATELIE71 } from '../../sistemas/portas71';
import { subirPublico } from '../../sistemas/palco';
import { ocupacao } from '../../dados/ocupacoes';
import { PERFIL_DA_OC53, type Feito53, type Obra53, type Perfil53, type Projeto53 } from './tiposObra53';

/* ------------------------------------------------------------------ quem tem obra */

export { PERFIL_DA_OC53 };
export const NOME_PERFIL53: Record<Perfil53, string> = { danca: 'A dança', escrita: 'A escrita', orquestra: 'A orquestra', produtor: 'O estúdio', visual: 'O portfólio', cinema: 'O cinema' };
const DOMINIO: Record<Perfil53, string> = { danca: 'danca', escrita: 'escrita', orquestra: 'musica', produtor: 'musica', visual: 'desenho', cinema: 'teatro' };
const DOMINIO_DA_OC: Record<string, string> = { fotografo: 'fotografia', fotografo_estudio: 'fotografia', produtor_audiovisual: 'fotografia', artesao: 'manual' };

const ano = (v: Vida) => anoTemporada42(v);
const br = (v: Vida) => paisDaVida(v) === 'BR';
const fem = (v: Vida) => v.eu.genero === 'feminino';
const hab = (v: Vida, x: Obra53) => habilidade(v, (DOMINIO_DA_OC[x.oc] ?? DOMINIO[x.perfil]) as never);

/** A obra da vida (criada ao chegar ao ofício; outra ocupação, outra obra). */
export function obra53De(v: Vida): Obra53 | undefined {
  const e = v.trabalho.atual;
  const perfil = e ? PERFIL_DA_OC53[e.ocupacaoId] : undefined;
  if (!e || !perfil || v.morte || idade(v) < 16) return undefined;
  let x = v.obra53;
  if (!x || x.oc !== e.ocupacaoId) {
    // VIDA 55: a obra do ofício de antes fica guardada (era apagada: o escritor que virava ator perdia os livros).
    // VIDA 71: o que está em curso também se guarda (o filme pela metade sumia ao trocar de trabalho), e quem volta ao ofício
    // volta à sua obra: a escada, os filmes e o projeto parado.
    if (x && (x.feitos.length || x.projeto)) ((v.passado55 ??= {}).obras ??= []).push({ ...x, ate: x.ano });
    const antes = v.passado55?.obras ?? [];
    const k = antes.map(o => o.oc).lastIndexOf(e.ocupacaoId);
    if (k >= 0) { const { ate: _ate, ...o } = antes[k]; antes.splice(k, 1); x = v.obra53 = { ...o, feitasNoAno: {}, etapasNoAno: 0 }; }
    else x = v.obra53 = { oc: e.ocupacaoId, perfil, desde: ano(v), ano: ano(v), degrau: degrauInicial(v, e.ocupacaoId, perfil), feitos: [], feitasNoAno: {}, etapasNoAno: 0, livro: [], ...(perfil === 'danca' ? { vinculo: 'companhia' as const, lesoes: 0 } : {}) };
  }
  if (x.ano !== ano(v)) { x.ano = ano(v); x.feitasNoAno = {}; x.etapasNoAno = 0; }
  return x;
}
const degrauInicial = (_v: Vida, oc: string, perfil: Perfil53) => (perfil === 'visual' && oc === 'diretor_arte' ? 1 : 0);

/* ------------------------------------------------------------------ a escada */

interface Degrau53 { nome: (v: Vida, x: Obra53) => string; feitos: number; sobre: string }
const g = (v: Vida, m: string, f: string) => (fem(v) ? f : m);
export const ESCADA53: Record<Perfil53, Degrau53[]> = {
  danca: [
    { nome: () => 'Corpo de baile', feitos: 0, sobre: 'Dançar o que a companhia manda, na fila de trás.' },
    { nome: () => 'Solista', feitos: 2, sobre: 'Um solo por espetáculo. O nome no programa.' },
    { nome: v => g(v, 'Primeiro bailarino', 'Primeira bailarina'), feitos: 5, sobre: 'O papel principal. A companhia gira em torno de você.' },
    { nome: v => g(v, 'Coreógrafo', 'Coreógrafa'), feitos: 8, sobre: 'Criar o que os outros dançam (a partir dos trinta, ou quando o corpo pedir).' }
  ],
  escrita: [
    { nome: v => g(v, 'Autor inédito', 'Autora inédita'), feitos: 0, sobre: 'O manuscrito na gaveta.' },
    { nome: () => 'O primeiro livro', feitos: 1, sobre: 'Um livro na livraria — e a pergunta: e o segundo?' },
    { nome: v => g(v, 'Autor publicado', 'Autora publicada'), feitos: 3, sobre: 'A editora espera o próximo.' },
    { nome: v => g(v, 'Autor premiado', 'Autora premiada'), feitos: 5, sobre: 'O nome na capa vende o livro.' }
  ],
  orquestra: [
    { nome: v => g(v, 'Músico de fila', 'Musicista de fila'), feitos: 0, sobre: 'Uma cadeira no naipe.' },
    { nome: () => 'Chefe de naipe', feitos: 2, sobre: 'O primeiro da sua família de instrumentos.' },
    { nome: () => 'Spalla', feitos: 4, sobre: 'O primeiro violino: a ponte entre o maestro e a orquestra.' },
    { nome: v => g(v, 'Maestro', 'Maestrina'), feitos: 7, sobre: 'A batuta.' }
  ],
  produtor: [
    { nome: v => g(v, 'Produtor iniciante', 'Produtora iniciante'), feitos: 0, sobre: 'Um home studio e um artista que acredita em você.' },
    { nome: v => g(v, 'Produtor de estúdio', 'Produtora de estúdio'), feitos: 2, sobre: 'As gravadoras ligam.' },
    { nome: v => g(v, 'Produtor de sucessos', 'Produtora de sucessos'), feitos: 4, sobre: 'O seu nome no encarte vende.' },
    { nome: v => g(v, 'Produtor consagrado', 'Produtora consagrada'), feitos: 7, sobre: 'Os artistas fazem fila.' }
  ],
  visual: [
    { nome: () => 'O portfólio', feitos: 0, sobre: 'Os primeiros trabalhos, quase de graça, para ter o que mostrar.' },
    { nome: () => 'Clientela fixa', feitos: 3, sobre: 'Os clientes voltam e indicam.' },
    { nome: () => 'Nome no mercado', feitos: 6, sobre: 'Pedem por você, pelo nome.' },
    { nome: () => 'Estúdio próprio', feitos: 9, sobre: 'O seu espaço, a sua equipe, o seu preço.' }
  ],
  cinema: [
    { nome: () => 'Curta-metragista', feitos: 0, sobre: 'Os curtas, com os amigos, para os festivais.' },
    { nome: () => 'Os curtas que viajaram', feitos: 1, sobre: 'O curta abriu portas: dá para tentar um longa.' },
    { nome: () => 'O primeiro longa', feitos: 2, sobre: 'Um longa com o seu nome.' },
    { nome: v => g(v, 'Diretor estabelecido', 'Diretora estabelecida'), feitos: 4, sobre: 'Os produtores ligam com projetos.' },
    { nome: (v, x) => (x.rumo === 'blockbuster' ? g(v, 'Diretor de blockbuster', 'Diretora de blockbuster') : g(v, 'Autor reconhecido', 'Autora reconhecida')), feitos: 7, sobre: 'O topo: o cinema de autor nos festivais, ou a bilheteria dos grandes.' }
  ]
};
export const nomeDoDegrau53 = (v: Vida, x: Obra53) => ESCADA53[x.perfil][x.degrau].nome(v, x);
const sucessos = (x: Obra53) => x.feitos.filter(f => f.resultado !== 'fracasso').length;

/** O que falta para o próximo degrau (a orquestra sobe por concurso; a dança só vira coreografia depois dos trinta). */
export function proximoDegrau53(v: Vida, x: Obra53): { nome: string; falta: string } | undefined {
  const esc = ESCADA53[x.perfil];
  const d = esc[x.degrau + 1];
  if (!d) return undefined;
  const nome = d.nome(v, x);
  if (x.perfil === 'orquestra') return { nome, falta: `Passar no concurso interno (${sucessos(x) >= d.feitos ? 'você já tem temporadas para tentar' : d.feitos - sucessos(x) === 1 ? 'mais uma temporada bem-feita ajuda' : `mais ${d.feitos - sucessos(x)} temporadas bem-feitas ajudam`}).` };
  if (x.perfil === 'visual' && x.degrau === 2) return { nome, falta: 'Abrir o estúdio (uma ação, com custo).' };
  const faltam = Math.max(0, d.feitos - sucessos(x));
  if (x.perfil === 'danca' && x.degrau === 2) return { nome, falta: faltam ? `${faltam === 1 ? 'Mais uma temporada boa' : `Mais ${faltam} temporadas boas`} e trinta anos (ou o corpo pedir).` : idade(v) >= 30 ? 'Pronto: a próxima temporada boa leva você à coreografia.' : 'Os trinta anos.' };
  return { nome, falta: faltam ? `${faltam === 1 ? 'Mais uma obra que dê certo' : `Mais ${faltam} obras que deem certo`}.` : 'Pronto: a próxima obra boa leva você lá.' };
}

function subir(v: Vida, x: Obra53, quanto = 1): void {
  const esc = ESCADA53[x.perfil];
  const de = x.degrau;
  x.degrau = Math.min(esc.length - 1, x.degrau + quanto);
  if (x.degrau === de) return;
  const e = v.trabalho.atual;
  // VIDA 71: para quem vive de encomenda, o aumento sumia na virada do ano (a renda é recalculada pela freguesia): o degrau traz
  // gente nova, e o nome no mercado passa a contar no preço (`rendaDeClientela`).
  if (e?.clientela !== undefined) { e.clientela = Math.round(subirPublico(e.clientela, 18)); e.salario = rendaDeClientela(v, ocupacao(e.ocupacaoId), e.clientela, e); }
  else if (e) e.salario = Math.round(e.salario * 1.25);
  const nome = nomeDoDegrau53(v, x);
  x.livro.push({ ano: ano(v), texto: `Virou: ${nome.toLowerCase()}.` });
  escrever(v, { texto: `${nome}: ${esc[x.degrau].sobre.charAt(0).toLowerCase()}${esc[x.degrau].sobre.slice(1)}`, relevancia: 'marco', tema: 'trabalho', tom: 'bom' });
}

function talvezSubir(v: Vida, x: Obra53): void {
  if (x.perfil === 'orquestra' || (x.perfil === 'visual' && x.degrau >= 2)) return;
  const d = ESCADA53[x.perfil][x.degrau + 1];
  if (!d || sucessos(x) < d.feitos) return;
  if (x.perfil === 'danca' && x.degrau === 2 && idade(v) < 30) return;
  subir(v, x);
}

/* ------------------------------------------------------------------ as etapas da obra */

export interface Escolha53 {
  id: string;
  rotulo: string;
  /** O que a escolha faz, dito antes. */
  sobre: string;
  /** O efeito na obra. */
  q?: number;
  risco?: number;
  /** Em salários mínimos (negativo = entra dinheiro). */
  custo?: number;
  /** Só aparece quando cabe (a época, o país, o degrau). */
  cabe?: (v: Vida, x: Obra53) => boolean;
  /** A marca que fica para o texto do fim. */
  marca?: string;
  /** A etapa não anda (a recusa da editora): a chance de passar. */
  passa?: (v: Vida, x: Obra53, p: Projeto53) => number;
  /** O texto de quando dá (ou, com `passa`, de quando não dá). */
  texto: string;
  naoPassou?: string;
  /** Muda o fim (o lançamento em festival, o rumo do cinema). */
  rumo?: 'autor' | 'blockbuster';
}
export interface Etapa53 { titulo: string; texto: (v: Vida, x: Obra53, p: Projeto53) => string; escolhas: Escolha53[] }
export interface TipoProjeto53 { id: string; nome: string; sobre: string; cabe?: (v: Vida, x: Obra53) => boolean; titulo: (v: Vida, x: Obra53, r: Rng) => { titulo: string; quem?: string }; etapas: Etapa53[]; renda: number; anosDeRenda: number; fama: number }

const anoV = (v: Vida) => ano(v);
const TITULOS_LIVRO = ['A casa do fim da rua', 'O verão das mangas', 'Os que ficaram', 'A última linha do trem', 'Água parada', 'O inventário', 'O quarto dos fundos', 'As cartas que não mandei', 'O mapa da cidade antiga', 'Sal'];
const TITULOS_FILME = ['O peso do mar', 'Depois da chuva', 'A rua de cima', 'Sertão de dentro', 'O último cinema', 'Ninguém dorme', 'O vizinho', 'Asfalto', 'Os invisíveis', 'Três dias em março'];
const FILME_A = ['O fim', 'A volta', 'O silêncio', 'A casa', 'O inverno', 'A primeira noite', 'O caminho', 'A outra margem', 'O verão', 'A fila', 'O retrato', 'A promessa', 'O ensaio', 'A dívida', 'O recado'];
const FILME_B = ['da rua onze', 'de Helena', 'dos meus tios', 'do trem das seis', 'sem legenda', 'de quem ficou', 'na casa ao lado', 'da costureira', 'dos dias úteis', 'do meu pai', 'da última balsa', 'de duas irmãs', 'do farol', 'da fábrica', 'depois do almoço'];
/** VIDA 71: um título que esta carreira ainda não usou (o mesmo "Asfalto" voltava três vezes em quinze anos). */
function tituloDeFilme71(v: Vida, x: Obra53, r: Rng): string {
  const vistos = new Set([...x.feitos, ...(v.passado55?.obras ?? []).flatMap(o => o.feitos)].map(f => f.titulo));
  const livres = TITULOS_FILME.filter(t => !vistos.has(t) && (br(v) || !/Sertão/.test(t)));
  if (livres.length && r.chance(0.5)) return pick(r, livres);
  for (let k = 0; k < 60; k++) { const t = `${pick(r, FILME_A)} ${pick(r, FILME_B)}`; if (!vistos.has(t)) return t; }
  return livres.length ? pick(r, livres) : `Filme de ${ano(v)}`;
}
const TITULOS_DANCA = ['Raiz', 'O corpo e a cidade', 'Giselle', 'O lago dos cisnes', 'Vento sul', 'Travessia', 'Chão batido', 'Silêncio'];
const LIVRO_B = ['do meu avô', 'das duas irmãs', 'sem retrato', 'da estação velha', 'depois do jantar', 'da rua sem saída', 'de quem partiu', 'no fim de maio', 'da casa vazia', 'dos vizinhos', 'da costureira', 'em voz baixa'];
/** VIDA 71: os dez títulos de livro e os oito de dança voltavam; agora só voltam quando acabam os que esta carreira não usou. */
function tituloNovo71(v: Vida, x: Obra53, r: Rng, lista: string[], livro: boolean): string {
  const vistos = new Set([...x.feitos, ...(v.passado55?.obras ?? []).flatMap(o => o.feitos)].map(f => f.titulo));
  const livres = lista.filter(t => !vistos.has(t));
  if (livres.length) return pick(r, livres);
  if (!livro) { const t = pick(r, lista); for (let k = 2; k < 40; k++) if (!vistos.has(`${t} (${k}ª montagem)`)) return `${t} (${k}ª montagem)`; return t; }
  for (let k = 0; k < 60; k++) { const t = `${pick(r, FILME_A)} ${pick(r, LIVRO_B)}`; if (!vistos.has(t)) return t; }
  return pick(r, lista);
}
const pick = <T,>(r: Rng, xs: T[]) => xs[r.int(0, xs.length - 1)];

/** `desde`: o ano a partir do qual a encomenda existe (o site em 1955, a ONG em 1960). */
const ENCOMENDAS: Record<string, { titulo: string; cliente: string; desde?: number }[]> = {
  designer: [{ titulo: 'A marca nova', cliente: 'uma padaria que virou rede' }, { titulo: 'O site', cliente: 'uma clínica', desde: 1997 }, { titulo: 'O cartaz', cliente: 'um teatro' }, { titulo: 'A embalagem', cliente: 'uma marca de café' }],
  diretor_arte: [{ titulo: 'A campanha', cliente: 'um banco' }, { titulo: 'O filme publicitário', cliente: 'uma montadora' }, { titulo: 'A identidade', cliente: 'um festival' }],
  ilustrador: [{ titulo: 'O livro infantil', cliente: 'uma editora' }, { titulo: 'A capa', cliente: 'um romance' }, { titulo: 'O mural', cliente: 'uma escola' }],
  tatuador: [{ titulo: 'O fechamento de braço', cliente: 'um cliente fiel' }, { titulo: 'A cobertura', cliente: 'alguém que quer apagar um nome' }, { titulo: 'O desenho autoral', cliente: 'quem confia no seu traço' }],
  fotografo: [{ titulo: 'O casamento', cliente: 'um casal' }, { titulo: 'O ensaio de moda', cliente: 'uma marca' }, { titulo: 'A cobertura do evento', cliente: 'uma empresa' }],
  fotografo_estudio: [{ titulo: 'O catálogo', cliente: 'uma loja' }, { titulo: 'As fotos de formatura', cliente: 'uma escola' }],
  produtor_audiovisual: [{ titulo: 'O clipe', cliente: 'uma banda', desde: 1982 }, { titulo: 'O institucional', cliente: 'uma prefeitura' }, { titulo: 'O documentário curto', cliente: 'uma ONG', desde: 1990 }, { titulo: 'O filme da festa da cidade', cliente: 'um clube' }],
  artesao: [{ titulo: 'A encomenda grande', cliente: 'uma loja de decoração' }, { titulo: 'A feira de artesanato', cliente: 'os turistas' }, { titulo: 'As lembranças do casamento', cliente: 'uma noiva' }]
};

export const PROJETOS53: Record<Perfil53, TipoProjeto53[]> = {
  escrita: [{
    id: 'livro', nome: 'Um livro', sobre: 'Do manuscrito à livraria: as recusas, a edição, o lançamento.', renda: 1.2, anosDeRenda: 4, fama: 1.5,
    titulo: (v, x, r) => ({ titulo: tituloNovo71(v, x, r, TITULOS_LIVRO, true) }),
    etapas: [
      { titulo: 'O manuscrito', texto: (_v, _x, p) => `"${p.titulo}" está na sua cabeça. Falta pôr no papel.`, escolhas: [
        { id: 'devagar', rotulo: 'Escrever devagar, reescrevendo', sobre: 'Melhor livro; um ano a mais de vida em cima dele.', q: 14, texto: 'Três versões. A terceira, enfim, era o livro.' },
        { id: 'rapido', rotulo: 'Escrever de uma vez, no embalo', sobre: 'Sai rápido; sai cru.', q: 4, risco: 8, texto: 'Seis meses de madrugada. O livro saiu inteiro — e com as costuras aparecendo.' },
        { id: 'oficina', rotulo: 'Levar a uma oficina de escrita', sobre: 'Outros olhos; custa a mensalidade.', q: 10, custo: 1, texto: 'A oficina leu cada capítulo. Doeu; melhorou.' }
      ] },
      { titulo: 'O agente ou a editora', texto: (_v, _x, p) => (p.recusas ? `${p.recusas === 1 ? 'Uma recusa' : `${p.recusas} recusas`} até aqui. A próxima porta:` : 'O manuscrito pronto. Agora, quem vai querer?'), escolhas: [
        { id: 'grande', rotulo: 'Mandar às editoras grandes', sobre: 'A vitrine maior — e as recusas mais secas.', passa: (v, x, p) => clamp((p.qualidade - 45) / 60 + sucessos(x) * 0.08 + hab(v, x) / 400, 0.05, 0.85), marca: 'a editora grande', texto: 'Uma editora grande respondeu: "queremos publicar".', naoPassou: 'A resposta veio em três linhas: "não se encaixa no nosso catálogo".' },
        { id: 'agente', rotulo: 'Procurar um agente literário', sobre: 'O agente fica com uma parte; abre portas.', cabe: v => anoV(v) >= 1990, passa: (_v, _x, p) => clamp((p.qualidade - 35) / 60, 0.1, 0.8), marca: 'um agente', q: 4, texto: 'O agente leu num fim de semana e ligou na segunda: "vamos vender esse livro".', naoPassou: 'O agente disse que gostou, mas "o mercado está difícil".' },
        { id: 'pequena', rotulo: 'Uma editora pequena, independente', sobre: 'Aceitam mais fácil; vendem menos.', passa: () => 0.75, marca: 'uma editora pequena', q: -2, texto: 'A editora pequena aceitou. Tiragem de mil exemplares.', naoPassou: 'Até a editora pequena passou. Disseram para voltar com outro.' },
        { id: 'proprio', rotulo: 'Publicar por conta própria', sobre: 'Sai com certeza; você paga e você vende.', custo: 3, q: -6, marca: 'a edição independente', texto: 'Você pagou a gráfica. As caixas chegaram na sala de casa.' }
      ] },
      { titulo: 'A edição', texto: () => 'A editora devolveu o texto cheio de marcas vermelhas: cortar quarenta páginas, mudar o final.', escolhas: [
        { id: 'aceitar', rotulo: 'Aceitar quase tudo', sobre: 'O livro fica mais enxuto. E um pouco menos seu.', q: 8, texto: 'Você cortou. O livro respirou.' },
        { id: 'brigar', rotulo: 'Defender o final', sobre: 'O livro é seu. A editora fica de cara feia.', q: 3, risco: 4, texto: 'O final ficou. A editora disse "você que sabe".' },
        { id: 'revisor', rotulo: 'Pagar uma revisão extra, a sua', sobre: 'Mais polido; custa.', q: 6, custo: 1, texto: 'Uma revisora de confiança passou o pente fino.' }
      ] },
      { titulo: 'O lançamento', texto: (_v, _x, p) => `"${p.titulo}" chega às livrarias. Onde lançar?`, escolhas: [
        { id: 'livraria', rotulo: 'Noite de autógrafos na livraria do bairro', sobre: 'Amigos, família, vinho barato.', q: 2, texto: 'A fila deu a volta na livraria. Metade era família.' },
        { id: 'feira', rotulo: 'Lançar numa feira ou bienal', sobre: 'Mais gente; mais custo de viagem.', q: 5, custo: 1, texto: 'Mesa cheia na feira. Um jornalista anotou o seu nome.' },
        { id: 'redes', rotulo: 'Lançar pelas redes, com leitores influentes', sobre: 'Alcance grande se pegar.', cabe: v => anoV(v) >= 2012, q: 4, risco: 3, texto: 'Os vídeos de leitores rodaram por uma semana.' }
      ] }
    ]
  }],
  danca: [{
    id: 'temporada', nome: 'A temporada', sobre: 'A audição, os ensaios, a estreia, a turnê.', renda: 0.6, anosDeRenda: 1, fama: 1,
    titulo: (v, x, r) => ({ titulo: tituloNovo71(v, x, r, TITULOS_DANCA, false) }),
    etapas: [
      { titulo: 'O papel', texto: (_v, x, p) => (x.vinculo === 'independente' ? `"${p.titulo}" é um projeto seu: falta elenco, sala e dinheiro.` : `A companhia vai montar "${p.titulo}". A audição para os papéis é na semana que vem.`), escolhas: [
        { id: 'principal', rotulo: 'Disputar o papel principal', sobre: 'Se pegar, o espetáculo é seu. Se não, a fila de trás.', passa: (v, x) => clamp(0.25 + x.degrau * 0.18 + (hab(v, x) - 70) / 100, 0.1, 0.9), q: 8, texto: 'O papel é seu. A diretora disse só: "não me decepcione".', naoPassou: 'O papel ficou com a rival. Você dança no conjunto — e ensaia o principal por conta própria, por via das dúvidas.' },
        { id: 'conjunto', rotulo: 'Ficar no papel seguro', sobre: 'Sem disputa; sem holofote.', q: 2, texto: 'Você ficou com o papel que conhece.' },
        { id: 'edital', rotulo: 'Inscrever o seu projeto num edital de dança', sobre: 'Independente: dinheiro público, se sair.', cabe: (v, x) => x.vinculo === 'independente' && anoV(v) >= 1990, passa: (_v, _x, p) => clamp(p.qualidade / 120, 0.2, 0.7), q: 6, custo: -3, texto: 'O edital saiu: dá para pagar a sala e os bailarinos por seis meses.', naoPassou: 'O edital não saiu. Vai ser com o dinheiro do bolso.' }
      ] },
      { titulo: 'Os ensaios', texto: () => 'Oito horas por dia de sala. O corpo dói em lugares que você não sabia que existiam.', escolhas: [
        { id: 'tudo', rotulo: 'Ensaiar além do horário', sobre: 'O movimento fica perfeito. O corpo cobra (mais risco de lesão).', q: 12, risco: 10, texto: 'Todo dia, a luz da sala só apagou depois de você.' },
        { id: 'fisio', rotulo: 'Ensaiar e pagar fisioterapia', sobre: 'Menos risco de lesão; custa.', q: 8, custo: 1, texto: 'Fisioterapia três vezes por semana. O corpo aguentou.' },
        { id: 'normal', rotulo: 'Cumprir o horário', sobre: 'O corpo agradece.', q: 4, texto: 'Ensaios no horário. Na estreia, alguns detalhes ainda escapavam.' }
      ] },
      { titulo: 'A estreia', texto: (_v, _x, p) => `A estreia de "${p.titulo}". O teatro está cheio; a crítica, na terceira fila.`, escolhas: [
        { id: 'arriscar', rotulo: 'Arriscar o salto que ninguém faz', sobre: 'Pode ser a noite da sua vida. Pode ser a queda.', q: 10, risco: 12, texto: 'Você tentou o salto.' },
        { id: 'limpo', rotulo: 'Dançar limpo, sem riscos', sobre: 'Correto. Esquecível.', q: 3, texto: 'Uma apresentação limpa. Aplausos educados.' }
      ] },
      { titulo: 'A turnê', texto: () => 'O espetáculo pode viajar: o interior, outras capitais — ou um festival lá fora.', escolhas: [
        { id: 'exterior', rotulo: 'O festival internacional', sobre: 'A vitrine do mundo; custa a viagem se a companhia não pagar.', q: 6, custo: 2, cabe: (_v, x) => x.degrau >= 1, texto: 'O festival lá fora. Um programador de outra companhia pegou o seu contato.' },
        { id: 'interior', rotulo: 'A turnê pelo interior', sobre: 'Teatros pequenos, plateias que nunca viram dança.', q: 4, risco: 3, texto: 'Doze cidades. Numa delas, uma menina esperou na saída para pedir um autógrafo.' },
        { id: 'parar', rotulo: 'Encerrar a temporada aqui', sobre: 'O corpo descansa.', q: 0, texto: 'A temporada acabou. O corpo agradeceu.' }
      ] }
    ]
  }],
  orquestra: [{
    id: 'temporada', nome: 'A temporada de concertos', sobre: 'O repertório, os ensaios, o concerto, a turnê.', renda: 0.4, anosDeRenda: 1, fama: 0.5,
    titulo: (v, _x, r) => ({ titulo: `A temporada ${anoV(v)}: ${pick(r, ['Beethoven e Villa-Lobos', 'Os russos', 'Mahler', 'Brahms e Guarnieri', 'A ópera do ano', 'Os concertos para a juventude'])}` }),
    etapas: [
      { titulo: 'O repertório', texto: () => 'O maestro distribuiu as partituras. Há um solo difícil no segundo movimento.', escolhas: [
        { id: 'solo', rotulo: 'Pedir o solo', sobre: 'O holofote — e o risco de errar na frente de todos.', q: 10, risco: 8, texto: 'O solo é seu.' },
        { id: 'estudar', rotulo: 'Estudar a parte em casa, todo dia', sobre: 'Seguro; o vizinho reclama.', q: 7, texto: 'Duas horas por dia, em casa. A parte ficou nos dedos.' },
        { id: 'leitura', rotulo: 'Ler na hora, como sempre', sobre: 'Você é profissional. Quase sempre dá.', q: 2, risco: 4, texto: 'Você confiou na leitura à primeira vista.' }
      ] },
      { titulo: 'Os ensaios', texto: () => 'O maestro está impossível: para a orquestra a cada oito compassos.', escolhas: [
        { id: 'paciencia', rotulo: 'Ter paciência', sobre: 'O resultado aparece.', q: 6, texto: 'Na quarta semana, a orquestra soava como uma só.' },
        { id: 'comissao', rotulo: 'Levar a queixa à comissão de músicos', sobre: 'O ambiente melhora — ou piora para você.', q: 2, risco: 3, texto: 'A comissão conversou com o maestro. Ele parou menos — e olhou mais para você.' }
      ] },
      { titulo: 'O concerto', texto: (v, _x, p) => `${p.titulo}. A sala está cheia${anoV(v) >= 1935 ? '; o concerto vai ao vivo no rádio' : ', com gente em pé no fundo'}.`, escolhas: [
        { id: 'entrega', rotulo: 'Tocar com tudo', sobre: 'A música pede.', q: 6, risco: 3, texto: 'No fim, o maestro apontou para você na hora do aplauso.' },
        { id: 'seguro', rotulo: 'Tocar seguro', sobre: 'Sem erro; sem brilho.', q: 2, texto: 'Correto, do primeiro ao último compasso.' }
      ] },
      { titulo: 'A turnê', texto: () => 'A orquestra foi convidada para uma turnê. Três semanas longe de casa.', escolhas: [
        { id: 'internacional', rotulo: 'A turnê internacional', sobre: 'As grandes salas do mundo; três semanas fora.', cabe: (_v, x) => x.degrau >= 1, q: 6, texto: 'As grandes salas lá fora. Na última noite, o público pediu bis duas vezes.' },
        { id: 'nacional', rotulo: 'A turnê pelas capitais', sobre: 'Os teatros do país.', q: 3, texto: 'Oito capitais em três semanas.' },
        { id: 'ficar', rotulo: 'Pedir dispensa', sobre: 'A família agradece; o maestro anota.', q: 0, texto: 'Você ficou. Um substituto foi no seu lugar.' }
      ] }
    ]
  }],
  produtor: [{
    id: 'disco', nome: 'Produzir um artista', sobre: 'Um artista com nome, o disco dele — e o seu crédito no encarte.', renda: 1.5, anosDeRenda: 5, fama: 1,
    titulo: (v, x, r) => { const quem = nome42(v, `artista_prod53_${x.feitos.length}_${r.int(0, 999)}`, 24); return { titulo: `O disco de ${quem}`, quem }; },
    etapas: [
      { titulo: 'O artista', texto: (_v, _x, p) => `${p.quem} chegou ao estúdio com vinte músicas e uma vontade enorme. Qual é o disco?`, escolhas: [
        { id: 'autoral', rotulo: 'Apostar nas músicas mais autorais', sobre: 'Pode ser o disco do ano para a crítica. Pode não tocar no rádio.', q: 10, risco: 8, marca: 'autoral', texto: 'Vocês escolheram as dez mais estranhas — e mais bonitas.' },
        { id: 'radio', rotulo: 'Escolher as que tocam no rádio', sobre: 'Chance de sucesso de público.', q: 6, marca: 'comercial', texto: 'Dez músicas com refrão que gruda.' },
        { id: 'regravar', rotulo: 'Incluir uma regravação famosa', sobre: 'Um atalho para o público; a crítica torce o nariz.', q: 4, custo: 1, texto: 'A regravação abriu o disco.' }
      ] },
      { titulo: 'A gravação', texto: () => 'O estúdio custa por hora. Os músicos de estúdio também.', escolhas: [
        { id: 'grande', rotulo: 'O estúdio grande, com músicos de primeira', sobre: 'Som de primeira; conta alta.', q: 12, custo: 4, texto: 'Os músicos gravaram em dois takes o que outros levariam vinte.' },
        { id: 'casa', rotulo: 'O seu home studio', sobre: 'Mais tempo, menos dinheiro.', q: 6, cabe: v => anoV(v) >= 1995, texto: 'Três meses no seu quarto de gravação.' },
        { id: 'ao_vivo', rotulo: 'Gravar ao vivo, a banda junta', sobre: 'Energia; os erros ficam.', q: 7, risco: 5, texto: 'Ao vivo, numa tarde só. Os erros viraram charme.' }
      ] },
      { titulo: 'A mixagem', texto: v => (anoV(v) >= 1980 ? 'A gravadora quer a voz mais na frente e um remix para as pistas.' : 'A gravadora quer a voz mais na frente e a música mais curta, para caber no rádio.'), escolhas: [
        { id: 'ceder', rotulo: 'Ceder à gravadora', sobre: 'Mais comercial.', q: 3, texto: 'A voz foi para a frente, e o disco tocou nas festas.' },
        { id: 'manter', rotulo: 'Manter o som que vocês criaram', sobre: 'Mais artístico; a gravadora pode segurar a divulgação.', q: 6, risco: 4, texto: 'O som ficou como vocês queriam.' }
      ] },
      { titulo: 'O lançamento', texto: (_v, _x, p) => `O disco de ${p.quem} sai.`, escolhas: [
        { id: 'radio', rotulo: 'Pagar a divulgação do disco', sobre: 'Mais gente ouve; aumenta a chance de estourar.', q: 6, custo: 2, texto: 'A música entrou nas listas.' },
        { id: 'shows', rotulo: 'Deixar o artista divulgar nos shows', sobre: 'Devagar e de graça.', q: 2, texto: 'O disco foi crescendo de show em show.' }
      ] }
    ]
  }],
  visual: [
    {
      id: 'encomenda', nome: 'Uma encomenda grande', sobre: 'Um cliente, um prazo, um trabalho com o seu nome.', cabe: (_v, x) => !DO_ATELIE71.has(x.oc), renda: 0, anosDeRenda: 0, fama: 0.4,
      titulo: (v, x, r) => { const e = pick(r, (ENCOMENDAS[x.oc] ?? ENCOMENDAS.designer).filter(y => !y.desde || anoV(v) >= y.desde)); return { titulo: e.titulo, quem: e.cliente }; },
      etapas: [
        { titulo: 'A proposta', texto: (_v, _x, p) => `${p.titulo}, para ${p.quem}. Quanto cobrar?`, escolhas: [
          { id: 'caro', rotulo: 'Cobrar o que vale', sobre: 'Pode perder o cliente. Se fechar, paga bem.', passa: (v, x) => clamp(0.35 + x.degrau * 0.15 + (hab(v, x) - 60) / 100, 0.15, 0.9), custo: -4, texto: 'O cliente topou sem pechinchar.', naoPassou: 'O cliente achou caro e foi com outro. Na semana seguinte, outro apareceu.' },
          { id: 'justo', rotulo: 'Um preço de mercado', sobre: 'Fecha fácil.', custo: -2, texto: 'Fechado, com metade adiantada.' },
          { id: 'barato', rotulo: 'Fazer barato para o portfólio', sobre: 'Quase de graça — mas fica bonito no portfólio.', custo: -0.5, q: 6, texto: 'Barato, mas com liberdade total.' }
        ] },
        { titulo: 'A criação', texto: v => `O prazo é curto, e o cliente ${anoV(v) >= 2013 ? 'manda áudio às onze da noite' : anoV(v) >= 1960 ? 'liga na hora do jantar' : 'aparece sem avisar no fim da tarde'}.`, escolhas: [
          { id: 'autoral', rotulo: 'Fazer do seu jeito', sobre: 'O trabalho fica com a sua cara. O cliente pode não gostar.', q: 12, risco: 8, texto: 'Você fez do seu jeito.' },
          { id: 'cliente', rotulo: 'Fazer exatamente o que o cliente pediu', sobre: 'O cliente fica feliz.', q: 4, texto: 'Exatamente o que ele pediu.' },
          { id: 'equipe', rotulo: 'Chamar um parceiro para ajudar', sobre: 'Divide o pagamento; entrega melhor.', q: 8, custo: 1, texto: 'Vocês dois viraram duas noites.' }
        ] },
        { titulo: 'A entrega', texto: (_v, _x, p) => `${p.titulo} está pronto.`, escolhas: [
          { id: 'mostrar', rotulo: 'Postar no portfólio e nas redes', sobre: 'Vitrine para os próximos.', q: 4, cabe: v => anoV(v) >= 2005, texto: 'O trabalho rodou. Três pedidos de orçamento na mesma semana.' },
          { id: 'entregar', rotulo: 'Entregar e seguir', sobre: 'O próximo cliente.', q: 1, texto: 'Entregue no prazo.' }
        ] }
      ]
    },
    {
      id: 'exposicao', nome: 'A exposição', sobre: 'Uma mostra com o seu trabalho: a curadoria, a montagem, a abertura.', renda: 0.3, anosDeRenda: 2, fama: 1.2,
      cabe: (_v, x) => x.degrau >= 1 && ['ilustrador', 'fotografo', 'artesao', 'tatuador', 'designer', 'produtor_audiovisual'].includes(x.oc),
      titulo: (_v, x, r) => ({ titulo: x.oc === 'fotografo' ? pick(r, ['Gente da rua', 'A cidade de madrugada', 'Retratos']) : pick(r, ['Traço', 'O que as mãos fazem', 'Caderno de viagem', 'Primeira gaveta']) }),
      etapas: [
        { titulo: 'O espaço', texto: () => 'Onde expor?', escolhas: [
          { id: 'galeria', rotulo: 'Propor a uma galeria', sobre: 'Prestígio, se aceitarem.', passa: (_v, x) => clamp(0.3 + x.degrau * 0.15, 0.2, 0.8), q: 8, texto: 'A galeria topou.', naoPassou: 'A galeria disse que a agenda está fechada por dois anos.' },
          { id: 'centro', rotulo: 'Um centro cultural público', sobre: 'Mais gente, menos venda.', q: 5, texto: 'O centro cultural abriu a sala grande.' },
          { id: 'bar', rotulo: 'Um bar ou café com paredes vazias', sobre: 'Barato e informal.', q: 2, texto: 'As paredes do café ficaram suas por um mês.' }
        ] },
        { titulo: 'A montagem', texto: () => 'Molduras, iluminação, impressão: tudo custa.', escolhas: [
          { id: 'caprichar', rotulo: 'Caprichar na montagem', sobre: 'Fica bonito; custa.', q: 8, custo: 3, texto: 'Cada peça com a sua luz.' },
          { id: 'simples', rotulo: 'Montar simples', sobre: 'O trabalho fala por si. Ou não.', q: 2, texto: 'Fita, prego e boa vontade.' }
        ] },
        { titulo: 'A abertura', texto: () => 'A noite de abertura.', escolhas: [
          { id: 'festa', rotulo: 'Fazer da abertura uma festa', sobre: 'Gente, imprensa, venda.', q: 5, custo: 1, texto: 'A abertura lotou. Vendeu-se a primeira peça antes das nove.' },
          { id: 'quieta', rotulo: 'Uma abertura discreta', sobre: 'Os que vierem, vieram pelo trabalho.', q: 2, texto: 'Pouca gente. Gente boa.' }
        ] }
      ]
    }
  ],
  cinema: [{
    id: 'filme', nome: 'Um filme', sobre: 'O roteiro, a captação, o elenco, a filmagem, a montagem, o lançamento.', renda: 2, anosDeRenda: 3, fama: 2.5,
    titulo: (v, x, r) => ({ titulo: tituloDeFilme71(v, x, r) }),
    etapas: [
      { titulo: 'O roteiro', texto: (_v, x, p) => `${x.degrau === 0 ? 'Um curta' : 'Um longa'}: "${p.titulo}". De onde vem a história?`, escolhas: [
        { id: 'proprio', rotulo: 'Um roteiro seu, original', sobre: 'Mais autoral; mais difícil de vender.', q: 10, risco: 4, marca: 'o roteiro original', texto: 'Oito tratamentos. O nono foi para a gaveta; o décimo, para o set.' },
        { id: 'adaptado', rotulo: 'Adaptar um livro conhecido', sobre: 'O público já conhece a história; os direitos custam.', q: 6, custo: 2, marca: 'a adaptação', texto: 'Os direitos do livro foram comprados num almoço.' },
        { id: 'encomenda', rotulo: 'Aceitar um roteiro de encomenda', sobre: 'Um produtor paga você para dirigir. Menos seu; mais garantido.', q: 3, custo: -3, cabe: (_v, x) => x.degrau >= 2, marca: 'a encomenda', rumo: 'blockbuster', texto: 'O produtor tinha o roteiro, o elenco e o dinheiro. Faltava você.' }
      ] },
      { titulo: 'A captação', texto: (v, x) => `O dinheiro para filmar.${x.degrau === 0 ? ' Um curta custa pouco — mas custa.' : ''}${br(v) && anoV(v) >= 1993 && anoV(v) < 2001 ? ' A Lei do Audiovisual acabou de reabrir a torneira.' : ''}`, escolhas: [
        { id: 'embrafilme', rotulo: 'Pedir à Embrafilme', sobre: 'A estatal do cinema financia; a fila é longa.', cabe: v => br(v) && anoV(v) >= 1970 && anoV(v) <= 1989, passa: (_v, x) => clamp(0.3 + x.degrau * 0.12, 0.2, 0.8), custo: -8, marca: 'a Embrafilme', texto: 'A Embrafilme aprovou.', naoPassou: 'A Embrafilme pôs o projeto na fila do ano que vem.' },
        { id: 'lei', rotulo: 'Captar pela lei de incentivo', sobre: 'Empresas investem e abatem do imposto; é preciso convencer cada uma.', cabe: v => br(v) && anoV(v) >= 1993, passa: (_v, x, p) => clamp(0.25 + x.degrau * 0.1 + p.qualidade / 300, 0.15, 0.8), custo: -10, marca: 'a lei de incentivo', texto: 'Uma estatal de energia entrou como patrocinadora principal.', naoPassou: 'Seis meses batendo de porta em porta. Nenhuma empresa topou ainda.' },
        { id: 'edital', rotulo: 'O edital público de cinema', sobre: 'Dinheiro público por concurso; depende do projeto.', cabe: v => (br(v) ? anoV(v) >= 2002 : anoV(v) >= 1960), passa: (_v, _x, p) => clamp(p.qualidade / 110, 0.15, 0.75), custo: -12, marca: 'o edital', texto: 'O projeto foi aprovado no edital.', naoPassou: 'O edital saiu. O seu projeto não estava na lista.' },
        { id: 'streaming', rotulo: 'Vender para uma plataforma de streaming', sobre: 'Dinheiro grande e rápido; o filme é deles.', cabe: (v, x) => anoV(v) >= 2016 && x.degrau >= 2, passa: (_v, x) => clamp(0.2 + x.degrau * 0.12, 0.2, 0.75), custo: -20, risco: 2, marca: 'o streaming', rumo: 'blockbuster', texto: 'A plataforma comprou. O contrato tinha oitenta páginas.', naoPassou: 'A plataforma disse que "não é o perfil da casa".' },
        { id: 'produtora', rotulo: 'Fechar com uma produtora', sobre: 'Eles põem o dinheiro e mandam junto.', q: -2, custo: -6, marca: 'a produtora', texto: 'A produtora entrou. O produtor-executivo também.' },
        { id: 'bolso', rotulo: 'Filmar com o próprio dinheiro', sobre: 'Liberdade total; a conta é sua.', custo: 5, q: 4, marca: 'o dinheiro do bolso', rumo: 'autor', texto: 'Você raspou a conta. O filme é seu, inteiro.' }
      ] },
      { titulo: 'O elenco', texto: () => 'Quem está na frente da câmera?', escolhas: [
        { id: 'famosos', rotulo: 'Atores conhecidos', sobre: 'Público garantido; cachês altos.', q: 8, custo: 4, marca: 'o elenco famoso', texto: 'Dois nomes conhecidos aceitaram. Os cachês comeram um terço do orçamento.' },
        { id: 'novos', rotulo: 'Elenco novo, de teatro', sobre: 'Barato; pode revelar alguém.', q: 6, risco: 4, marca: 'o elenco novo', texto: 'Testes com cem atores de teatro. Escolheu uma desconhecida para o papel principal.' },
        { id: 'nao_atores', rotulo: 'Gente da rua, não atores', sobre: 'Verdade na tela; o set fica difícil.', q: 9, risco: 8, marca: 'os não atores', rumo: 'autor', texto: 'Os atores eram os moradores do lugar.' }
      ] },
      { titulo: 'A filmagem', texto: () => 'Seis semanas de set. Na terceira, choveu cinco dias seguidos e o ator principal brigou com o diretor de fotografia.', escolhas: [
        { id: 'estourar', rotulo: 'Estender a filmagem e estourar o orçamento', sobre: 'Filma o que precisa; a conta fica.', q: 10, custo: 3, texto: 'Mais duas semanas. O filme ficou inteiro.' },
        { id: 'cortar', rotulo: 'Cortar cenas e fechar no prazo', sobre: 'O orçamento fica; o filme perde.', q: 2, texto: 'Doze cenas viraram três.' },
        { id: 'conversar', rotulo: 'Parar um dia e apaziguar o set', sobre: 'O clima melhora; um dia a mais.', q: 6, custo: 1, risco: -3, texto: 'Um churrasco no meio da semana. O set voltou a ser um time.' }
      ] },
      { titulo: 'A montagem', texto: () => 'Quarenta horas de material. O filme se faz de novo na ilha de edição.', escolhas: [
        { id: 'longa', rotulo: 'A versão do diretor, longa e sua', sobre: 'Os festivais gostam; as salas, menos.', q: 8, marca: 'a versão do diretor', rumo: 'autor', texto: 'Duas horas e meia. Do jeito que você queria.' },
        { id: 'enxuta', rotulo: 'Uma versão enxuta, para o público', sobre: 'Mais ritmo; mais bilheteria.', q: 5, rumo: 'blockbuster', texto: 'Noventa e cinco minutos. O filme corre.' },
        { id: 'teste', rotulo: 'Fazer sessão-teste com público', sobre: 'O público diz o que funciona; custa.', q: 7, custo: 1, texto: 'A sessão-teste riu onde você não esperava. Você ajustou.' }
      ] },
      { titulo: 'O lançamento', texto: (_v, _x, p) => `"${p.titulo}" está pronto.`, escolhas: [
        { id: 'festival', rotulo: 'Estrear num festival', sobre: 'A crítica e os prêmios. Bilheteria pequena.', q: 6, marca: 'o festival', rumo: 'autor', texto: 'A estreia foi no festival.' },
        { id: 'circuito', rotulo: 'Estrear no circuito comercial', sobre: 'Muitas salas; bilheteria.', q: 4, custo: 2, cabe: (_v, x) => x.degrau >= 1, marca: 'o circuito', rumo: 'blockbuster', texto: 'No fim de semana de estreia, o cartaz estava na porta de cada cinema da cidade.' },
        { id: 'plataforma', rotulo: 'Lançar direto numa plataforma', sobre: 'Muita gente vê; pouca gente lembra.', q: 2, custo: -2, cabe: v => anoV(v) >= 2016, marca: 'a plataforma', texto: 'O filme entrou no catálogo numa sexta-feira.' }
      ] }
    ]
  }]
};

export const projetosQueCabem53 = (v: Vida, x: Obra53) => PROJETOS53[x.perfil].filter(t => !t.cabe || t.cabe(v, x));
export const tipoDoProjeto53 = (x: Obra53, id: string) => PROJETOS53[x.perfil].find(t => t.id === id);
export function etapaAtual53(x: Obra53): Etapa53 | undefined {
  const p = x.projeto;
  return p ? tipoDoProjeto53(x, p.tipo)?.etapas[p.etapa] : undefined;
}
export const escolhasDaEtapa53 = (v: Vida, x: Obra53) => (etapaAtual53(x)?.escolhas ?? []).filter(e => !e.cabe || e.cabe(v, x));
/** O custo da escolha em dinheiro (o curta custa um quinto). */
export const custoDaEscolha53 = (v: Vida, x: Obra53, e: Escolha53) => (e.custo ? sm44(v, e.custo * (x.perfil === 'cinema' && x.degrau === 0 ? 0.2 : x.perfil === 'cinema' && x.degrau >= 3 ? 2.5 : 1)) : 0);
/** A chance de passar (as escolhas que dependem de alguém dizer sim). */
export const chanceDaEscolha53 = (v: Vida, x: Obra53, e: Escolha53) => (e.passa && x.projeto ? Math.round(e.passa(v, x, x.projeto) * 100) : undefined);

/* ------------------------------------------------------------------ as ações especiais */

export interface Especial53 { id: string; rotulo: string; sobre: string; custo?: number }
export function especiais53(v: Vida, x: Obra53): Especial53[] {
  const out: Especial53[] = [];
  const feito = (id: string) => x.feitasNoAno[id] !== undefined;
  if (x.perfil === 'orquestra' && x.degrau < 3 && !feito('concurso')) out.push({ id: 'concurso', rotulo: `Prestar o concurso para ${ESCADA53.orquestra[x.degrau + 1].nome(v, x).toLowerCase()}`, sobre: `Uma banca, uma peça de confronto, uma vaga. A chance: ${chanceConcurso53(v, x)}%.` });
  if (x.perfil === 'danca' && !x.fimDoCorpo && !feito('vinculo')) out.push(x.vinculo === 'companhia'
    ? { id: 'independente', rotulo: 'Sair da companhia e dançar por conta própria', sobre: 'Os seus projetos, os editais, a liberdade. Sem salário fixo (metade do que ganha).' }
    : { id: 'companhia', rotulo: 'Fazer audição para uma companhia', sobre: 'Salário fixo e o repertório deles.' });
  if (x.perfil === 'danca' && x.fimDoCorpo) {
    out.push({ id: 'coreografar', rotulo: `Virar ${g(v, 'coreógrafo', 'coreógrafa')}`, sobre: 'Parar de dançar e criar para os outros.' });
    out.push({ id: 'voltar', rotulo: 'Tentar voltar ao palco', sobre: `Cirurgia, fisioterapia, um ano de volta. A chance: ${Math.max(10, 60 - (idade(v) - 30) * 6)}%.`, custo: sm44(v, 4) });
  }
  if (x.perfil === 'visual' && x.degrau === 2 && !x.estudio) out.push({ id: 'estudio', rotulo: x.oc === 'artesao' ? 'Abrir o seu ateliê' : x.oc === 'tatuador' ? 'Abrir o seu estúdio de tatuagem' : 'Abrir o seu estúdio', sobre: 'O seu espaço: o preço sobe, a renda também. Custa o aluguel e a reforma.', custo: sm44(v, 12) });
  if (x.perfil === 'escrita' && !feito('oficina') && x.degrau >= 1) out.push({ id: 'oficina', rotulo: 'Dar uma oficina de escrita', sobre: 'Um dinheiro extra e alunos que viram leitores.' });
  return out;
}
export const chanceConcurso53 = (v: Vida, x: Obra53) => Math.round(clamp(0.15 + (hab(v, x) - 75) / 60 + Math.max(0, sucessos(x) - ESCADA53.orquestra[x.degrau + 1].feitos + 2) * 0.08 - x.degrau * 0.05, 0.05, 0.85) * 100);

/* ------------------------------------------------------------------ as operações */

export type OpObra53 =
  | { o: 'obra53'; acao: 'comecar'; tipo: string }
  | { o: 'obra53'; acao: 'etapa'; escolha: string }
  | { o: 'obra53'; acao: 'especial'; id: string };

export function dispObra53(v: Vida, op: OpObra53): Veredito {
  const x = obra53De(v);
  if (!x) return bloqueio('requisito', 'Não há uma obra em curso nesta carreira.');
  if (op.acao === 'comecar') {
    if (x.projeto) return bloqueio('requisito', 'Já há uma obra em curso: termine antes de começar outra.');
    const outro71 = v.c42?.art?.projeto;
    if (outro71 && (x.perfil === 'escrita' && outro71.tipo === 'livro' || x.perfil === 'danca' && outro71.tipo === 'espetaculo')) return bloqueio('requisito', `"${outro71.titulo}" ainda está em curso: termine (ou engavete) antes.`);
    if (x.fimDoCorpo) return bloqueio('requisito', 'O corpo pediu uma decisão antes.');
    const t = projetosQueCabem53(v, x).find(y => y.id === op.tipo);
    return t ? PERMITIDO : bloqueio('requisito', 'Essa obra não cabe agora.');
  }
  if (op.acao === 'etapa') {
    if (!x.projeto) return bloqueio('requisito', 'Não há obra em curso.');
    if (x.etapasNoAno >= 3) return bloqueio('incompativel', 'Três etapas por ano: o resto fica para o ano que vem.');
    const e = escolhasDaEtapa53(v, x).find(y => y.id === op.escolha);
    if (!e) return bloqueio('requisito', 'Essa escolha não cabe agora.');
    const c = custoDaEscolha53(v, x, e);
    return c > 0 && v.financas.conta + (x.projeto.verba ?? 0) < c ? bloqueio('requisito', x.perfil === 'cinema' ? 'Não há esse dinheiro na verba do filme nem na conta.' : 'Não há esse dinheiro na conta.') : PERMITIDO;
  }
  const s = especiais53(v, x).find(y => y.id === op.id);
  if (!s) return bloqueio('requisito', 'Isso não cabe agora.');
  return s.custo && v.financas.conta < s.custo ? bloqueio('requisito', 'Não há esse dinheiro na conta.') : PERMITIDO;
}

const din = (v: Vida, n: number, rotulo: string) => { if (!n) return; v.financas.conta += n; lancar(v, rotulo, 'escolha', n); };

export function fazerObra53(v: Vida, op: OpObra53): string {
  const x = obra53De(v)!;
  const r = rngDe(v.id, 'obra53', v.t, op.acao, 'escolha' in op ? op.escolha : 'id' in op ? op.id : op.tipo, x.feitos.length);
  if (op.acao === 'comecar') {
    const t = tipoDoProjeto53(x, op.tipo)!;
    const { titulo, quem } = t.titulo(v, x, r);
    x.projeto = { tipo: t.id, titulo, etapa: 0, qualidade: Math.round(30 + hab(v, x) * 0.25), risco: 10, gasto: 0, recusas: 0, inicio: ano(v), marcas: [], ...(quem ? { quem } : {}) };
    return `Começou: ${t.nome.toLowerCase()} — "${titulo}".`;
  }
  if (op.acao === 'etapa') return andar(v, x, op.escolha, r);
  return especial(v, x, op.id, r);
}

function andar(v: Vida, x: Obra53, id: string, r: Rng): string {
  const p = x.projeto!;
  const t = tipoDoProjeto53(x, p.tipo)!;
  const e = escolhasDaEtapa53(v, x).find(y => y.id === id)!;
  const c = custoDaEscolha53(v, x, e);
  x.etapasNoAno++;
  const nome = `${t.nome}: ${e.rotulo.toLowerCase()}`;
  if (c > 0) { const daVerba = Math.min(p.verba ?? 0, c); if (daVerba) p.verba = (p.verba ?? 0) - daVerba; din(v, -(c - daVerba), nome); p.gasto += c; }
  if (e.passa && !r.chance(e.passa(v, x, p))) {
    p.recusas++;
    p.qualidade = Math.round(clamp(p.qualidade + 1));
    return e.naoPassou ?? 'Não deu desta vez.';
  }
  // VIDA 71: o dinheiro de fora só entra quando alguém diz sim (o edital recusado pagava do mesmo jeito). No cinema, ele é a
  // verba do filme: paga a produção, e o cachê da direção é uma parte dita.
  let daCasa = '';
  if (c < 0) {
    if (x.perfil === 'cinema') { const cache = Math.round(-c * 0.15 / 10) * 10; p.verba = (p.verba ?? 0) - c - cache; din(v, cache, `Direção de "${p.titulo}"`); daCasa = ` A verba do filme: ${dinheiro(p.verba)}. O seu cachê de direção: ${dinheiro(cache)}.`; }
    else din(v, -c, nome);
  }
  p.qualidade = Math.round(clamp(p.qualidade + (e.q ?? 0)));
  p.risco = Math.round(clamp(p.risco + (e.risco ?? 0)));
  if (e.marca) p.marcas.push(e.marca);
  if (e.rumo && x.perfil === 'cinema') x.rumo = e.rumo;
  let texto = e.texto + daCasa;
  // A dança: o ensaio puxado e o salto arriscado pesam no corpo.
  if (x.perfil === 'danca' && (e.risco ?? 0) >= 10 && r.chance(0.12 + Math.max(0, idade(v) - 28) * 0.02)) { texto += ' ' + lesionar(v, x, r); }
  p.etapa++;
  if (p.etapa >= t.etapas.length) texto += ' ' + concluir(v, x, t, r);
  return texto;
}

function concluir(v: Vida, x: Obra53, t: TipoProjeto53, r: Rng): string {
  const p = x.projeto!;
  x.projeto = undefined;
  const nota = p.qualidade + r.normal() * 10 - (r.chance(p.risco / 100) ? 25 : 0);
  const resultado: Feito53['resultado'] = nota >= 72 ? 'sucesso' : nota >= 50 ? 'morno' : 'fracasso';
  const curta = x.perfil === 'cinema' && x.degrau === 0;
  const peso = (curta ? 0.25 : 1) * (1 + x.degrau * 0.35) * (resultado === 'sucesso' ? 1 : resultado === 'morno' ? 0.4 : 0);
  const renda = t.renda * peso;
  const premio = resultado === 'sucesso' && r.chance(clamp((p.qualidade - 70) / 50, 0, 0.6)) ? premioDe(v, x, r) : undefined;
  const ano0 = ano(v);
  const texto = fimDoTexto(v, x, p, resultado, premio);
  const f: Feito53 = { titulo: p.titulo, tipo: t.id, ano: ano0, resultado, texto, ...(renda > 0 && t.anosDeRenda ? { renda: Math.round(renda * 10) / 10, ate: ano0 + t.anosDeRenda } : {}), ...(premio ? { premio } : {}) };
  x.feitos.push(f);
  x.livro.push({ ano: ano0, texto });
  // VIDA 71: o filme conta no currículo e no prestígio (o prêmio da direção não entrava em lugar nenhum).
  if (x.perfil === 'cinema') registrarNoCurriculo(v, { tipo: curta ? 'curta' : 'filme', titulo: p.titulo, papel: 'direção', onde: 'o seu filme', repercussao: resultado === 'sucesso' ? (premio ? 3 : 2) : resultado === 'morno' ? 1 : 0, porte: curta ? 0 : x.degrau >= 3 ? 3 : 2, ...(premio ? { premio: { nome: premio, venceu: true, categoria: 'Direção', edicao: ano0, obra: p.titulo, alcance: /internacional/.test(premio) ? 'internacional' as const : 'nacional' as const } } : {}) });
  // O primeiro ano de renda entra agora (as visuais recebem o pagamento todo na entrega).
  if (renda > 0) din(v, sm44(v, renda), `${p.titulo}: ${t.anosDeRenda ? 'o primeiro ano de direitos' : 'o pagamento'}`);
  if (resultado !== 'fracasso') somarAoNome(v, 'arte', t.fama * (resultado === 'sucesso' ? 1 : 0.4) * (curta ? 0.4 : 1) + (premio ? 2 : 0));
  v.mente.felicidade = Math.round(clamp(v.mente.felicidade + (resultado === 'sucesso' ? 6 : resultado === 'fracasso' ? -5 : 1)));
  escrever(v, { texto, relevancia: resultado === 'sucesso' || premio ? 'marco' : 'biografia', tema: 'trabalho', tom: resultado === 'fracasso' ? 'ruim' : 'bom' });
  talvezSubir(v, x);
  return texto;
}

/** VIDA 71: a peça que saiu do ateliê (`v71/atelie71`) entra no portfólio e conta para os degraus dele. O dinheiro e o ânimo já foram de lá. */
export function entregarNoPortfolio71(v: Vida, p: { titulo: string; quem: string; resultado: Feito53['resultado']; texto: string }): void {
  const x = obra53De(v);
  if (!x || x.perfil !== 'visual') return;
  x.feitos.push({ titulo: `${p.titulo}, para ${p.quem}`, tipo: 'encomenda', ano: ano(v), resultado: p.resultado, texto: p.texto });
  if (p.resultado !== 'fracasso') somarAoNome(v, 'arte', p.resultado === 'sucesso' ? 0.4 : 0.15);
  talvezSubir(v, x);
}

function premioDe(v: Vida, x: Obra53, r: Rng): string {
  const b = br(v);
  const a = ano(v);
  if (x.perfil === 'escrita') return b ? (a >= 1959 && r.chance(0.6) ? 'o Prêmio Jabuti' : 'um prêmio literário nacional') : 'um prêmio literário nacional';
  if (x.perfil === 'cinema') return x.rumo === 'blockbuster' ? 'o prêmio do público' : r.chance(0.6) ? 'o prêmio de direção da Mostra Nacional de Cinema' : 'um prêmio num festival internacional';
  if (x.perfil === 'produtor') return b && a >= 2000 ? 'um Grammy Latino' : 'o prêmio da música do ano';
  if (x.perfil === 'danca') return 'o prêmio da crítica de dança';
  if (x.perfil === 'orquestra') return 'o prêmio da crítica de música clássica';
  return 'o prêmio do setor';
}

function fimDoTexto(_v: Vida, x: Obra53, p: Projeto53, res: Feito53['resultado'], premio?: string): string {
  const m = p.marcas.length ? ` (${p.marcas.slice(-2).join(', ')})` : '';
  const pr = premio ? ` E levou ${premio}.` : '';
  switch (x.perfil) {
    case 'escrita': return res === 'sucesso' ? `"${p.titulo}"${m} entrou nas listas dos mais vendidos e na conversa dos jornais.${pr}` : res === 'morno' ? `"${p.titulo}"${m} vendeu a primeira tiragem e teve duas resenhas boas.` : `"${p.titulo}"${m} passou quase em silêncio. Sobraram caixas.`;
    case 'cinema': return res === 'sucesso' ? `"${p.titulo}"${m} ${x.rumo === 'blockbuster' ? 'fez a bilheteria do mês' : 'foi aplaudido de pé na estreia'}.${pr}` : res === 'morno' ? `"${p.titulo}"${m} teve uma carreira discreta: críticas mornas, público pequeno.` : `"${p.titulo}"${m} não encontrou o seu público. Uma semana em cartaz.`;
    case 'produtor': return res === 'sucesso' ? `${p.titulo}${m} estourou: a música tocou em todo canto, e o seu nome estava no encarte.${pr}` : res === 'morno' ? `${p.titulo}${m} teve uma música que tocou. ${p.quem} seguiu na estrada.` : `${p.titulo}${m} não aconteceu. ${p.quem} voltou a tocar em bar.`;
    case 'danca': return res === 'sucesso' ? `"${p.titulo}" foi a temporada da sua vida: a crítica escreveu o seu nome.${pr}` : res === 'morno' ? `"${p.titulo}" cumpriu a temporada, com casa média.` : `"${p.titulo}" saiu de cartaz antes do previsto.`;
    case 'orquestra': return res === 'sucesso' ? `${p.titulo}: a temporada mais aplaudida em anos.${pr}` : res === 'morno' ? `${p.titulo}: uma temporada correta.` : `${p.titulo}: uma temporada que a crítica preferiu esquecer.`;
    default: return res === 'sucesso' ? `${p.titulo}${p.quem ? `, para ${p.quem},` : ''} ficou entre os melhores trabalhos do seu portfólio.${pr}` : res === 'morno' ? `${p.titulo}${p.quem ? `, para ${p.quem},` : ''} foi entregue. O cliente pagou e não voltou.` : `${p.titulo}${p.quem ? `, para ${p.quem},` : ''} deu dor de cabeça: o cliente pediu para refazer.`;
  }
}

function lesionar(v: Vida, x: Obra53, r: Rng): string {
  x.lesoes = (x.lesoes ?? 0) + 1;
  const grave = r.chance(0.25 + (x.lesoes - 1) * 0.15 + Math.max(0, idade(v) - 30) * 0.04);
  x.lesao = { ano: ano(v), grave };
  v.corpo.saude = Math.round(clamp(v.corpo.saude - (grave ? 12 : 5)));
  if (grave && idade(v) >= 30) { x.fimDoCorpo = ano(v); return 'Na queda, o joelho estalou. O médico disse a frase que ninguém que dança quer ouvir: "talvez seja hora de parar".'; }
  return grave ? 'Uma lesão séria: três meses fora.' : 'Uma lesão leve: duas semanas de gelo.';
}

/** VIDA 71: a metade do salário de quem saiu da companhia voltava sozinha no ano seguinte, e a volta dobrava o que já tinha voltado. */
function faixaDaCompanhia71(e: NonNullable<Vida['trabalho']['atual']>): void {
  if ((e.faixa ?? 1) > 0.5) return;
  e.faixa = (e.faixa ?? 1) * 2;
  if (e.faixa === 1) delete e.faixa;
  e.salario = Math.round(e.salario * 2);
}

function especial(v: Vida, x: Obra53, id: string, r: Rng): string {
  x.feitasNoAno[id] = ano(v);
  const e = v.trabalho.atual!;
  switch (id) {
    case 'concurso': {
      if (r.chance(chanceConcurso53(v, x) / 100)) { subir(v, x); return `${g(v, 'Aprovado', 'Aprovada')}: ${nomeDoDegrau53(v, x).toLowerCase()}.`; }
      x.livro.push({ ano: ano(v), texto: 'Prestou o concurso interno e não passou.' });
      return 'A banca escolheu outro candidato. O próximo concurso é no ano que vem.';
    }
    case 'independente': x.feitasNoAno.vinculo = ano(v); x.vinculo = 'independente'; e.salario = Math.round(e.salario * 0.5); e.faixa = (e.faixa ?? 1) * 0.5; x.livro.push({ ano: ano(v), texto: 'Saiu da companhia para dançar por conta própria.' }); return 'Você saiu da companhia. A sala de ensaio agora é alugada por hora.';
    case 'companhia': {
      x.feitasNoAno.vinculo = ano(v);
      if (!r.chance(clamp(0.3 + x.degrau * 0.15 + (hab(v, x) - 70) / 80, 0.15, 0.85))) return 'A audição foi boa, mas a companhia escolheu alguém mais jovem.';
      x.vinculo = 'companhia'; faixaDaCompanhia71(e); x.livro.push({ ano: ano(v), texto: 'Voltou a uma companhia.' }); return `${g(v, 'Aprovado', 'Aprovada')} na audição: salário fixo e o repertório da casa.`;
    }
    case 'coreografar': x.fimDoCorpo = undefined; x.degrau = 3; x.livro.push({ ano: ano(v), texto: `Parou de dançar e virou ${g(v, 'coreógrafo', 'coreógrafa')}.` }); escrever(v, { texto: `Você parou de dançar. Agora cria o que os outros dançam.`, relevancia: 'marco', tema: 'trabalho' }); return 'A primeira coreografia sua estreia no ano que vem.';
    case 'voltar': {
      din(v, -sm44(v, 4), 'Cirurgia e fisioterapia');
      x.fimDoCorpo = undefined;
      if (r.chance(Math.max(10, 60 - (idade(v) - 30) * 6) / 100)) { x.livro.push({ ano: ano(v), texto: 'Voltou ao palco depois da lesão.' }); return 'Um ano de fisioterapia. Na volta, a plateia aplaudiu antes do primeiro passo.'; }
      x.fimDoCorpo = ano(v);
      return 'O joelho não voltou. O médico repetiu a frase, agora sem o "talvez".';
    }
    case 'estudio': din(v, -sm44(v, 12), 'Abertura do estúdio'); x.estudio = ano(v); subir(v, x); return 'As chaves do seu espaço. Na porta, o seu nome.';
    case 'oficina': din(v, sm44(v, 1.5), 'Oficina de escrita'); return 'Doze alunos, oito semanas. Três deles vão escrever livros.';
  }
  return '';
}

registrarExtra38(['obra53'], dispObra53 as never, fazerObra53 as never);

/* ------------------------------------------------------------------ o ano */

registrarGanchoDoAno39((v: Vida) => {
  const x = v.obra53;
  const a = ano(v);
  rendaDasObras71(v, a);
  if (!x) return;
  if (v.trabalho.atual?.ocupacaoId !== x.oc) return;
  // O estúdio próprio rende.
  if (x.estudio) din(v, sm44(v, 3), 'O estúdio');
  // A dança: o corpo cobra mesmo sem salto (a idade).
  if (x.perfil === 'danca' && !x.fimDoCorpo && x.degrau < 3) {
    const r = rngDe(v.id, 'obra53_corpo', a);
    if (r.chance(Math.max(0, idade(v) - 31) * 0.05)) { const t = lesionar(v, x, r); x.livro.push({ ano: a, texto: t }); escrever(v, { texto: t, relevancia: 'biografia', tema: 'saude', tom: 'ruim' }); }
  }
});

/* VIDA 71: a carreira anda por aqui, e a frase de Carreira dizia "é o topo" a quem ainda era do corpo de baile. */
GANCHO_DA_OBRA71.horizonte = v => {
  const e = v.trabalho.atual, x = v.obra53;
  const perfil = e && PERFIL_DA_OC53[e.ocupacaoId];
  if (!e || !perfil || !['danca', 'escrita', 'orquestra'].includes(perfil)) return undefined;
  const y = x?.oc === e.ocupacaoId ? x : ({ oc: e.ocupacaoId, perfil, degrau: 0, feitos: [] } as unknown as Obra53);
  const p = proximoDegrau53(v, y);
  return p ? `Hoje: ${nomeDoDegrau53(v, y).toLowerCase()}. O próximo passo é ${p.nome.toLowerCase()}. ${p.falta}` : `Hoje: ${nomeDoDegrau53(v, y).toLowerCase()}, o alto dessa carreira.`;
};
GANCHO_DA_OBRA71.preco = (v, oc) => (v.obra53?.oc === oc && v.obra53.perfil !== 'cinema' ? 1 + v.obra53.degrau * 0.1 : 1);

export const statusDaObra53 = (v: Vida) => { const x = obra53De(v); return x ? { perfil: x.perfil, degrau: nomeDoDegrau53(v, x), projeto: x.projeto?.titulo, feitos: x.feitos.length } : undefined; };
