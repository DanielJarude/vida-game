/**
 * VIDA 42 · O PROJETO EM ETAPAS. A obra deixa de ser um clique: o álbum (composição, produção, gravação, lançamento), a peça
 * (o texto, o elenco, os ensaios, a estreia), o espetáculo de dança (a concepção, os ensaios, a luz e o figurino, a
 * estreia), o livro (a escrita, o manuscrito, a edição, o lançamento) e o papel no audiovisual (a preparação, a filmagem, a
 * divulgação). Cada etapa tem escolhas — algumas só existem na época certa (a TV de auditório, o estúdio em casa, a
 * playlist, a Flip) — que somam na crítica e no público, custam dinheiro, mexem no grupo e ficam no livro do projeto.
 *
 * O desfecho é o de sempre: `arte.lancarObra` (a recepção, a renda, o prêmio, o convite), com o que as etapas somaram; o
 * papel, `audiovisual.concluirProducao`, pelo gancho.
 */
import type { Dominio, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever } from '../../nucleo';
import { economiaLocal } from '../../dados/lugares';
import { pagar } from '../../sistemas/dinheiro';
import { lancarObra } from '../../sistemas/arte';
import { emProducao } from '../../sistemas/audiovisual';
import { GANCHOS_AV42 } from '../../sistemas/audiovisual';
import type { Art42, Projeto42, TipoProjeto42 } from '../tipos42';
import { ano42, anoTemporada42, marca42, mudar, vivos42 } from '../comum42';

export type Linguagem42 = 'musica' | 'cena' | 'danca' | 'escrita';

export interface OpcaoDeEtapa42 { id: string; rotulo: string; sobre: string; critica: number; publico: number; custo: number; grupo?: number; de?: number; ate?: number; renda?: number }
export interface Etapa42 { id: string; nome: string; opcoes: OpcaoDeEtapa42[] }

export const custoBase42 = (v: Vida) => Math.round(3500 * economiaLocal(v.moradia.municipioId).custo / 100) * 100;

/** O tipo de projeto de cada linguagem (o ator: a peça própria; o papel vem da produção em andamento). */
export const PROJETO_DA_LINGUAGEM42: Record<Linguagem42, TipoProjeto42> = { musica: 'album', cena: 'peca', danca: 'espetaculo', escrita: 'livro' };
export const DOMINIO_DA_LINGUAGEM42: Record<Linguagem42, Dominio> = { musica: 'musica', cena: 'teatro', danca: 'danca', escrita: 'escrita' };
export const NOME_DO_PROJETO42: Record<TipoProjeto42, string> = { album: 'o álbum', peca: 'a peça', espetaculo: 'o espetáculo', livro: 'o livro', papel: 'o papel' };

const O = (id: string, rotulo: string, sobre: string, critica: number, publico: number, custo: number, extra: Partial<OpcaoDeEtapa42> = {}): OpcaoDeEtapa42 => ({ id, rotulo, sobre, critica, publico, custo, ...extra });

export const ETAPAS42: Record<TipoProjeto42, Etapa42[]> = {
  album: [
    { id: 'composicao', nome: 'A composição', opcoes: [
      O('autoral', 'Compor do jeito que só você compõe', 'A crítica repara; o rádio, nem sempre.', 0.07, -0.02, 0.1),
      O('comercial', 'Mirar o refrão que gruda', 'Mais chance de tocar; menos de ser lembrado.', -0.03, 0.07, 0.1),
      O('parceria', 'Compor em parceria com outro nome', 'Os dois públicos se somam; os direitos se dividem.', 0.03, 0.04, 0.2, { renda: 0.85 })
    ] },
    { id: 'producao', nome: 'A produção', opcoes: [
      O('voce', 'Produzir você mesmo', 'Barato e do seu jeito; sem ouvido de fora.', 0.01, -0.01, 0.1),
      O('produtor', 'Chamar um produtor com nome', 'Caro. Abre portas e arredonda o som.', 0.05, 0.05, 1.2),
      O('banda', 'Arranjar tudo junto com a banda', 'O grupo se sente dono do disco.', 0.03, 0, 0.3, { grupo: 8 })
    ] },
    { id: 'gravacao', nome: 'A gravação', opcoes: [
      O('estudio_grande', 'Um estúdio grande', 'O som que o mercado espera.', 0.04, 0.03, 1.5),
      O('estudio_pequeno', 'Um estúdio pequeno, com tempo', 'Tempo para errar e acertar.', 0.03, 0, 0.6),
      O('ao_vivo', 'Gravar ao vivo, todo mundo junto', 'Cru e verdadeiro — ou cru demais.', 0.05, -0.02, 0.4, { grupo: 4 }),
      O('em_casa', 'Gravar em casa, no computador', 'Quase de graça; soa como soa.', 0, 0, 0.05, { de: 2000 })
    ] },
    { id: 'lancamento', nome: 'O lançamento', opcoes: [
      O('radio', 'Trabalhar a música nas rádios', 'O caminho do sucesso por décadas — e do jabá.', -0.01, 0.07, 0.6, { ate: 2015 }),
      O('tv', 'Um programa de auditório na TV', 'O país inteiro num domingo.', -0.03, 0.09, 0.8, { de: 1960, ate: 2010 }),
      O('shows', 'Lançar no palco, cidade por cidade', 'Devagar; quem vê, fica.', 0.03, 0.03, 0.3),
      O('internet', 'Pôr na internet, sem gravadora', 'Qualquer um ouve; quase ninguém acha.', 0.01, 0.03, 0.05, { de: 2005 }),
      O('playlist', 'Brigar por playlists nas plataformas', 'O algoritmo dá — e tira.', -0.02, 0.08, 0.5, { de: 2014 }),
      O('viral', 'Apostar num trecho para viralizar', 'Explode ou some em uma semana.', -0.04, 0.1, 0.2, { de: 2017 })
    ] }
  ],
  peca: [
    { id: 'texto', nome: 'O texto', opcoes: [
      O('classico', 'Montar um clássico', 'O público conhece; a crítica compara.', 0.03, 0.03, 0.1),
      O('autoral', 'Um texto inédito, seu ou de alguém da cena', 'Pode ser a peça do ano — ou ninguém entender.', 0.07, -0.02, 0.1),
      O('comedia', 'Uma comédia', 'Lota a sala; a crítica torce o nariz.', -0.04, 0.08, 0.1)
    ] },
    { id: 'elenco', nome: 'O elenco', opcoes: [
      O('amigos', 'Os amigos de sempre', 'Barato, confiável, sem nome.', 0.01, -0.01, 0.1, { grupo: 5 }),
      O('nome', 'Chamar um nome conhecido da TV', 'Vende ingresso; cobra caro e manda.', -0.01, 0.08, 1.3, { grupo: -4 }),
      O('teste', 'Teste aberto, para achar gente nova', 'Leva tempo; às vezes acha alguém.', 0.04, 0, 0.3)
    ] },
    { id: 'ensaios', nome: 'Os ensaios', opcoes: [
      O('curtos', 'Seis semanas e estreia', 'Na correria; o que não ficou pronto, fica no improviso.', -0.03, 0, 0.2),
      O('longos', 'Três meses de ensaio', 'Caro e cansativo; a peça chega pronta.', 0.06, 0.01, 0.9),
      O('laboratorio', 'Um laboratório com o elenco', 'A peça nasce do grupo.', 0.05, -0.01, 0.6, { grupo: 6 })
    ] },
    { id: 'estreia', nome: 'A estreia', opcoes: [
      O('sala_pequena', 'Uma sala pequena, alternativa', 'Lota fácil; pouca gente.', 0.02, 0, 0.2),
      O('teatro_grande', 'Um teatro grande da capital', 'Se não lotar, é prejuízo.', 0, 0.06, 1.2),
      O('festival', 'Estrear num festival', 'Crítica e programadores na plateia.', 0.05, 0.02, 0.5)
    ] }
  ],
  espetaculo: [
    { id: 'concepcao', nome: 'A concepção', opcoes: [
      O('repertorio', 'Uma remontagem do repertório', 'Seguro; a técnica aparece.', 0.02, 0.03, 0.1),
      O('contemporanea', 'Uma criação contemporânea', 'Arrisca; pode dividir a plateia.', 0.07, -0.02, 0.1),
      O('popular', 'Danças populares, com música ao vivo', 'O público se reconhece.', 0.02, 0.06, 0.3)
    ] },
    { id: 'ensaios', nome: 'Os ensaios', opcoes: [
      O('intensivo', 'Ensaio intensivo, oito horas por dia', 'O corpo cobra; o espetáculo agradece.', 0.06, 0, 0.5),
      O('equilibrado', 'Ensaio no ritmo da companhia', 'Sem lesão, sem milagre.', 0.02, 0, 0.3),
      O('coletivo', 'Criar junto com os bailarinos', 'O grupo se sente parte.', 0.04, 0, 0.4, { grupo: 7 })
    ] },
    { id: 'figurino_luz', nome: 'A luz e o figurino', opcoes: [
      O('simples', 'Luz e figurino simples', 'O corpo é o espetáculo.', 0.01, 0, 0.1),
      O('assinado', 'Um figurinista e um iluminador com nome', 'Caro e bonito.', 0.04, 0.03, 1.1),
      O('projecao', 'Projeções e cenário digital', 'Impressiona; envelhece rápido.', 0.01, 0.05, 0.9, { de: 2005 })
    ] },
    { id: 'estreia', nome: 'A estreia', opcoes: [
      O('teatro_cidade', 'O teatro municipal', 'O palco da cidade.', 0.02, 0.04, 0.6),
      O('festival', 'Um festival de dança', 'Os programadores estão lá.', 0.05, 0.02, 0.4),
      O('rua', 'Na rua, de graça', 'Gente que nunca viu dança.', 0.02, 0.05, 0.2)
    ] }
  ],
  livro: [
    { id: 'escrita', nome: 'A escrita', opcoes: [
      O('rigor', 'Reescrever até ficar certo', 'Anos de trabalho; a crítica sente.', 0.07, -0.01, 0),
      O('fluxo', 'Escrever rápido, no embalo', 'Sai vivo — e com arestas.', 0.01, 0.03, 0),
      O('genero', 'Um livro de gênero (policial, romance, fantasia)', 'O leitor fiel do gênero vem junto.', -0.02, 0.07, 0)
    ] },
    { id: 'manuscrito', nome: 'O manuscrito', opcoes: [
      O('editora_grande', 'Mandar para as editoras grandes', 'Muita recusa; um sim muda tudo.', 0.02, 0.06, 0.05),
      O('editora_pequena', 'Uma editora pequena que gosta de você', 'Cuidado com o texto, pouca distribuição.', 0.04, 0, 0.05),
      O('agente', 'Procurar um agente literário', 'Leva o livro onde você não chega — e fica com uma parte.', 0.01, 0.05, 0.2, { de: 1995, renda: 0.85 }),
      O('autopublicar', 'Publicar por conta própria', 'Tudo seu: o lucro e a venda.', -0.02, 0.01, 0.4, { de: 2010, renda: 1.3 })
    ] },
    { id: 'edicao', nome: 'A edição', opcoes: [
      O('aceitar', 'Aceitar os cortes do editor', 'Um livro mais enxuto.', 0.03, 0.02, 0),
      O('brigar', 'Brigar pelo texto inteiro', 'O livro é seu; o editor, menos amigo.', 0.02, -0.01, 0, { grupo: -6 }),
      O('revisao', 'Pagar uma revisão a mais', 'Menos erro, mais cuidado.', 0.03, 0, 0.3)
    ] },
    { id: 'lancamento', nome: 'O lançamento', opcoes: [
      O('livraria', 'Noite de autógrafos numa livraria', 'Os amigos, os leitores, a foto.', 0.01, 0.03, 0.1),
      O('imprensa', 'Correr atrás de resenhas na imprensa', 'A crítica decide quem é lido.', 0.04, 0.03, 0.3, { ate: 2015 }),
      O('feira', 'Uma feira literária', 'Mesa, plateia, mediador.', 0.03, 0.04, 0.3, { de: 1970 }),
      O('redes', 'Os leitores das redes (resenhistas, clubes do livro)', 'O boca a boca de agora.', 0, 0.07, 0.2, { de: 2012 })
    ] }
  ],
  papel: [
    { id: 'preparacao', nome: 'A preparação', opcoes: [
      O('metodo', 'Mergulhar no personagem (meses de preparação)', 'A atuação cresce; a vida em volta some.', 0.07, 0.01, 0.2),
      O('tecnica', 'Preparar com técnica, um preparador de elenco', 'Seguro e profissional.', 0.04, 0.01, 0.4),
      O('natural', 'Chegar e fazer', 'Às vezes é o que o papel pede.', 0, 0, 0)
    ] },
    { id: 'filmagem', nome: 'A gravação', opcoes: [
      O('direcao', 'Seguir a direção à risca', 'O diretor confia; a cena sai como ele quer.', 0.02, 0.01, 0, { grupo: 5 }),
      O('propor', 'Propor, discutir, improvisar', 'Às vezes vira a melhor cena; às vezes, a briga.', 0.06, 0.02, 0, { grupo: -3 }),
      O('estrela', 'Exigir: o camarim, o horário, o texto', 'O set aprende o seu nome — do jeito errado.', -0.02, 0, 0, { grupo: -10 })
    ] },
    { id: 'divulgacao', nome: 'A divulgação', opcoes: [
      O('entrevistas', 'A maratona de entrevistas', 'Todo programa, toda revista.', 0, 0.06, 0),
      O('redes', 'Os bastidores nas redes', 'O público de agora.', 0, 0.05, 0, { de: 2010 }),
      O('discreta', 'Falar pouco, deixar o trabalho falar', 'A crítica respeita.', 0.03, -0.01, 0)
    ] }
  ]
};

/** As opções de uma etapa que existem no ano (o estúdio em casa não existe em 1980; a TV de auditório acabou). */
export function opcoesDaEtapa42(tipo: TipoProjeto42, etapa: number, ano: number): OpcaoDeEtapa42[] {
  const e = ETAPAS42[tipo][etapa];
  return e ? e.opcoes.filter(o => (o.de === undefined || ano >= o.de) && (o.ate === undefined || ano <= o.ate)) : [];
}

export const etapaAtual42 = (p: Projeto42) => p.etapas.length;
export const projetoPronto42 = (p: Projeto42) => p.etapas.length >= ETAPAS42[p.tipo].length;

/** Os títulos possíveis (do universo desta vida). */
const TITULOS42: Record<TipoProjeto42, string[]> = {
  album: ['Volta pra Casa', 'Avenida', 'Sal', 'O Lado de Fora', 'Noturno', 'Concreto e Flor', 'Estrada Velha', 'Respira', 'Febre', 'Quarto Escuro', 'Canto Livre', 'Depois da Chuva'],
  peca: ['A Última Ceia de Domingo', 'Os Inquilinos', 'Quem Apagou a Luz', 'O Silêncio dos Pais', 'Casa de Vidro', 'A Festa', 'Sem Saída'],
  espetaculo: ['Gravidade', 'Raiz', 'Fôlego', 'Margem', 'Pele', 'Correnteza', 'Eixo'],
  livro: ['O Inverno da Família Prado', 'Cartas Que Não Mandei', 'A Cidade Submersa', 'Os Anos Ruins', 'Sob a Mesma Lua', 'Ninguém Volta Igual', 'O Mapa da Casa'],
  papel: []
};

export function tituloNovo42(v: Vida, tipo: TipoProjeto42, k: number): string {
  const l = TITULOS42[tipo];
  return l.length ? l[(k + Math.floor(v.t / 12) * 3) % l.length] : 'o papel';
}

/** VIDA 71: a produção em andamento cujo papel ainda não foi preparado (com duas produções, a segunda nunca tinha a vez dela). */
export const papelAPreparar71 = (v: Vida, x: Art42) => emProducao(v).find(c => !x.projetos.some(p => p.tipo === 'papel' && p.producao === c.id));

/** Começa um projeto (ou o papel da produção em andamento). */
export function comecarProjeto42(v: Vida, x: Art42, tipo: TipoProjeto42, titulo?: string): Projeto42 {
  const n = x.projetos.length + (x.projeto ? 1 : 0);
  const prod = tipo === 'papel' ? papelAPreparar71(v, x) : undefined;
  const p: Projeto42 = { id: `pj42_${v.t}_${n}`, tipo, titulo: tipo === 'papel' ? (prod?.titulo ?? 'o trabalho') : titulo?.trim() || tituloNovo42(v, tipo, n), linguagem: x.linguagem, inicio: v.t, etapas: [], ...(prod ? { producao: prod.id } : {}) };
  x.projeto = p;
  return p;
}

/** Quantas etapas cabem num ano: duas (o álbum leva dois anos; o papel, o tempo da produção). */
export const ETAPAS_POR_ANO42 = 2;
/** VIDA 71: a produção dura meses, e o papel tem três etapas: com duas por ano, a preparação nunca acabava a tempo de contar. */
export const etapasPorAno71 = (p: Pick<Projeto42, 'tipo'>) => (p.tipo === 'papel' ? 3 : ETAPAS_POR_ANO42);
export const etapasNoAno42 = (p: Projeto42, ano: number) => p.etapas.filter(e => Math.floor((e.t + 6) / 12) === ano).length;

/** Faz a etapa: paga, soma, mexe no grupo, escreve; na última, lança (ou registra o papel). */
export function fazerEtapa42(v: Vida, x: Art42, escolha: string): string {
  const p = x.projeto!;
  const k = etapaAtual42(p);
  const et = ETAPAS42[p.tipo][k];
  const op = opcoesDaEtapa42(p.tipo, k, ano42(v)).find(o => o.id === escolha)!;
  const custo = Math.round(custoBase42(v) * op.custo / 100) * 100;
  if (custo > 0) pagar(v, custo);
  // O contrato manda um pouco no trabalho: a gravadora (ou a editora grande) puxa para o que vende.
  const ctl = x.contrato?.controle ?? 0;
  const r = rngDe(v.id, 'etapa42', p.id, k);
  const critica = op.critica * (1 - ctl * 0.3) + r.normal() * 0.01;
  const publico = op.publico + ctl * 0.02;
  if (op.grupo) for (const g of vivos42(x.grupo)) g.relacao = mudar(g.relacao, op.grupo);
  const texto = `${et.nome} ${NOME_DO_PROJETO42[p.tipo].replace(/^o /, 'do ').replace(/^a /, 'da ')} "${p.titulo}": ${op.rotulo.charAt(0).toLowerCase()}${op.rotulo.slice(1)}.`;
  p.etapas.push({ etapa: et.id, escolha: op.id, critica: Math.round(critica * 1000) / 1000, publico: Math.round(publico * 1000) / 1000, custo, texto, t: v.t });
  if (!projetoPronto42(p)) return `${texto}${custo ? ` Custou ${custo.toLocaleString('pt-BR')}.` : ''}`;
  return concluirProjeto42(v, x, p);
}

const somaDe = (p: Projeto42) => ({ critica: p.etapas.reduce((s, e) => s + e.critica, 0), publico: p.etapas.reduce((s, e) => s + e.publico, 0), renda: p.etapas.reduce((m, e) => m * (ETAPAS42[p.tipo].find(et => et.id === e.etapa)?.opcoes.find(o => o.id === e.escolha)?.renda ?? 1), 1) });

/** O fim do projeto: a obra sai (com o que as etapas somaram); o papel fica guardado para o fim da produção. */
function concluirProjeto42(v: Vida, x: Art42, p: Projeto42): string {
  const s = somaDe(p);
  p.fim = v.t;
  x.projeto = undefined;
  x.projetos.push(p);
  if (x.projetos.length > 12) x.projetos.splice(0, x.projetos.length - 12);
  if (p.tipo === 'papel') {
    somarNoPapel71(x, p);
    return `A preparação, a gravação e a divulgação de "${p.titulo}" estão feitas. A recepção vem quando a produção terminar.`;
  }
  const r = rngDe(v.id, 'obra42', p.id);
  // O que a mesa deixou para este ano (a metáfora contra o censor, o dueto, a novela) entra na obra.
  const b = v.c42?.bonus && v.c42.bonus.ano === anoTemporada42(v) ? v.c42.bonus : undefined;
  if (b) { s.critica += b.critica ?? 0; s.publico += b.publico ?? 0; }
  const fatorContrato = x.contrato ? x.contrato.royalties / 0.5 : 1;
  const obra = lancarObra(v, r, { critica: s.critica, publico: s.publico + (x.contrato ? [0, 0.01, 0.03, 0.07][alcanceDoContrato(x)] : 0), titulo: p.titulo, renda: s.renda * fatorContrato * fatorDaEpoca42(v, x.linguagem), linguagem: DOMINIO_DA_LINGUAGEM42[x.linguagem as Linguagem42] });
  v.fatos['arte_lancou'] = v.t;
  p.recepcao = obra.recepcao;
  p.comercial = obra.comercial ?? obra.recepcao;
  // Os fãs: a obra que o público abraçou traz gente nova; a que passou em branco, não.
  x.fas = mudar(x.fas, [-2, 3, 8, 14][p.comercial]);
  if (Math.max(p.recepcao, p.comercial) >= 3) marca42(v, `${NOME_DO_PROJETO42[p.tipo].charAt(0).toUpperCase()}${NOME_DO_PROJETO42[p.tipo].slice(1)} "${p.titulo}" marcou: crítica ${['fria', 'morna', 'boa', 'consagradora'][p.recepcao]}, público ${['pequeno', 'fiel', 'grande', 'enorme'][p.comercial]}.`);
  return `${NOME_DO_PROJETO42[p.tipo].charAt(0).toUpperCase()}${NOME_DO_PROJETO42[p.tipo].slice(1)} "${p.titulo}" saiu. Crítica: ${['passou em branco', 'teve leitores atentos', 'elogiou', 'consagrou'][p.recepcao]}; público: ${['quase ninguém', 'o seu público', 'muita gente', 'o país inteiro'][p.comercial]}.`;
}

/** 0 independente · 1 casa pequena · 2 média · 3 grande. */
export const alcanceDoContrato = (x: Art42) => (!x.contrato ? 0 : x.contrato.tipo === 'gravadora' || x.contrato.tipo === 'editora_grande' || x.contrato.tipo === 'emissora' ? 3 : x.contrato.tipo === 'selo' || x.contrato.tipo === 'editora_pequena' ? 1 : 2);

/** Música: o suporte da época muda o que a obra rende (o CD foi o auge; o download, a pirataria). */
export function suporteDaEpoca42(ano: number): { nome: string; renda: number } {
  if (ano < 1964) return { nome: 'o 78 rotações, o LP e o rádio', renda: 0.9 };
  if (ano < 1990) return { nome: 'o LP e a fita cassete', renda: 1 };
  if (ano < 2005) return { nome: 'o CD', renda: 1.25 };
  if (ano < 2014) return { nome: 'o download — e a pirataria', renda: 0.6 };
  return { nome: 'o streaming', renda: 0.8 };
}
export const fatorDaEpoca42 = (v: Vida, ling: string) => (ling === 'musica' ? suporteDaEpoca42(ano42(v)).renda : 1);

/* ------------------------------------------------------------------ o gancho do audiovisual */

/** O que a preparação fez entra na conta do trabalho (junto do que as datas da produção já somaram). */
function somarNoPapel71(x: Art42, p: Projeto42): void {
  const s = somaDe(p), k = p.producao ?? p.id, a = x.av?.[k] ?? { critica: 0, publico: 0 };
  (x.av ??= {})[k] = { critica: Math.round((a.critica + s.critica) * 1000) / 1000, publico: Math.round((a.publico + s.publico) * 1000) / 1000 };
}
/** A produção acabou com o papel em preparo: fecha o projeto (ficava aberto para sempre, travando o próximo). */
GANCHOS_AV42.fim = (v, id) => {
  const x = v.c42?.art, p = x?.projeto;
  if (!x || p?.tipo !== 'papel' || p.producao !== id) return;
  p.fim = v.t;
  x.projeto = undefined;
  x.projetos.push(p);
  if (x.projetos.length > 12) x.projetos.splice(0, x.projetos.length - 12);
};
const parcial71 = (v: Vida, id: string) => { const p = v.c42?.art?.projeto; return p?.tipo === 'papel' && p.producao === id ? somaDe(p) : { critica: 0, publico: 0 }; };
GANCHOS_AV42.critica = (v, id) => clamp((v.c42?.art?.av?.[id]?.critica ?? 0) + parcial71(v, id).critica, -0.1, 0.15);
GANCHOS_AV42.publico = (v, id) => clamp((v.c42?.art?.av?.[id]?.publico ?? 0) + parcial71(v, id).publico, -0.1, 0.15);

/** Quem abandona o projeto: o que foi gasto fica gasto; o grupo lembra. */
export function abandonarProjeto42(v: Vida, x: Art42): string {
  const p = x.projeto!;
  p.abandonado = true; p.fim = v.t;
  x.projeto = undefined;
  x.projetos.push(p);
  for (const g of vivos42(x.grupo)) g.relacao = mudar(g.relacao, -4);
  escrever(v, { texto: `Você engavetou ${NOME_DO_PROJETO42[p.tipo]} "${p.titulo}" na ${p.etapas.length + 1}ª etapa.`, relevancia: 'cotidiano', tema: 'trabalho' });
  return `"${p.titulo}" foi para a gaveta. O que foi gasto, foi.`;
}

