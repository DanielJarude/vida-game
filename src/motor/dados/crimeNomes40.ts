/**
 * VIDA 40 · item 8 — os nomes das organizações criminosas (fictícios, críveis, por tipo e lugar) e os títulos da hierarquia
 * de cada tipo. Catálogo puro (sem imports): lido pelo Submundo de sempre (`sistemas/submundo`, `sistemas/faccoes`).
 */
/* ------------------------------------------------------------------ os nomes das organizações (fictícios, críveis) */

/** Nomes que NUNCA podem sair do gerador (grupos reais, atuais ou recentes). */
export const NOMES_REAIS_BLOQUEADOS40 = ['pcc', 'primeiro comando', 'comando vermelho', 'cv', 'terceiro comando', 'tcp', 'ada', 'amigos dos amigos', 'família do norte', 'fdn', 'bonde do maluco', 'sinaloa', 'jalisco', 'cjng', 'ndrangheta', "'ndrangheta", 'camorra', 'cosa nostra', 'yakuza', 'yamaguchi', 'ms-13', 'mara salvatrucha', 'barrio 18', 'los zetas', 'golfo', 'clan del golfo', 'tren de aragua'];

export const RAIZES_FACCAO40 = ['Norte', 'Sul', 'Litoral', 'Vale', 'Serra', 'Baixada', 'Planalto', 'Interior', 'Fronteira', 'Capital', 'Leste', 'Oeste'];
export const FORMAS_FACCAO40 = ['o Comando {R} Unido', 'a Terceira Força do {R}', 'a União do {R}', 'a Irmandade do {R}', 'a Frente {R}', 'a Liga do {R}'];
export const FORMAS_BONDE40 = ['o Bonde do {L}', 'a Tropa do {L}', 'o Bonde da {L}', 'a Família {L}'];
export const LUGARES_BONDE40 = ['Alto da Serra', 'Vila Nova', 'Morro Alto', 'Pedreira', 'Beira-Rio', 'Cruzeiro', 'Jardim', 'Paraíso', 'Matadouro', 'Ladeira'];
export const FORMAS_CARTEL40 = ['o Cartel del {L}', 'o grupo Los de la {L}', 'o Cartel de {L}'];
export const LUGARES_CARTEL40 = ['Valle Seco', 'Sierra Alta', 'Costa Norte', 'Río Bravo', 'Altiplano', 'Puerto Viejo'];
export const NOMES_DIGITAIS40 = ['o Grupo Hidra', 'o Sentinela Zero', 'o Lótus Negro', 'o Coletivo Abismo', 'a Rede Ômega', 'o Núcleo Fantasma'];

/** Os degraus de cada tipo de organização, com os títulos de quem está dentro. */
export const HIERARQUIA40: Record<string, string[]> = {
  faccao: ['colaborador de fora', 'soldado', 'olheiro de confiança', 'disciplina da área', 'gerente geral', 'sintonia (o conselho)', 'o geral'],
  familia: ['associado', 'soldado', 'homem de confiança', 'capo', 'consigliere', 'subchefe', 'o chefe'],
  rede: ['entregador', 'parte da rede', 'operador de confiança', 'coordenador de trecho', 'gerente regional', 'sócio da rede', 'o dono da rede'],
  circulo: ['indicado', 'participante', 'articulador', 'operador de confiança', 'padrinho regional', 'conselho do círculo', 'o presidente do círculo'],
  coletivo: ['iniciante', 'operador', 'veterano', 'coordenador de célula', 'administração', 'núcleo fundador', 'o fundador'],
  turma: ['menor', 'integrante', 'gente antiga do bonde', 'frente de um pedaço', 'frente do bonde', 'braço direito', 'o dono do bonde'],
  sindicato: ['associado', 'gente da milícia', 'cobrador de confiança', 'chefe de equipe', 'chefe de área', 'o conselho', 'o dono da milícia']
};

export type EstiloOrg40 = 'faccao' | 'familia' | 'rede' | 'circulo' | 'coletivo' | 'turma' | 'sindicato';
const ROTAS40 = ['a Rota {R}', 'o Corredor {R}', 'os {S} da Fronteira', 'a Rede {R}'];
const ESCRITORIOS40 = ['o grupo {S} & Associados', 'o escritório {S}', 'a consultoria {S}'];
const MILICIAS40 = ['a milícia da {L}', 'a milícia do {L}', 'os homens da {L}'];

const bloqueado = (nome: string) => {
  const n = ` ${nome.toLowerCase().replace(/[^a-zà-ú0-9' -]/g, ' ')} `;
  return NOMES_REAIS_BLOQUEADOS40.some(b => n.includes(` ${b} `));
};

/**
 * O nome de uma organização (fictício, crível): o tipo, o país e o lugar. `pick` é o sorteio de quem chama (estável por
 * cidade e organização); `sob` é um sobrenome do lugar. Nenhum nome de grupo real sai daqui (`NOMES_REAIS_BLOQUEADOS40`).
 */
export function nomeDeOrg40(estilo: EstiloOrg40, pais: string, pick: <T>(xs: readonly T[]) => T, sob: string): string {
  const P = pais.toUpperCase();
  for (let tentativa = 0; tentativa < 6; tentativa++) {
    const R = pick(RAIZES_FACCAO40), L = pick(LUGARES_BONDE40), C = pick(LUGARES_CARTEL40);
    const f = (s: string) => s.replace('{R}', R).replace('{L}', L).replace('{S}', sob);
    let nome: string;
    if ((P === 'MX' || P === 'CO') && (estilo === 'faccao' || estilo === 'familia' || estilo === 'sindicato')) nome = pick(FORMAS_CARTEL40).replace('{L}', C);
    else switch (estilo) {
      case 'faccao': nome = f(pick(FORMAS_FACCAO40)); break;
      case 'familia': nome = P === 'IT' || P === 'US' ? `a família ${sob}` : pick([`a família ${sob}`, `os ${sob}`]); break;
      case 'rede': nome = f(pick(ROTAS40)); break;
      case 'circulo': nome = f(pick(ESCRITORIOS40)); break;
      case 'coletivo': nome = pick(NOMES_DIGITAIS40); break;
      case 'turma': nome = f(pick(FORMAS_BONDE40)); break;
      case 'sindicato': nome = P === 'BR' ? f(pick(MILICIAS40)) : `a organização ${sob}`; break;
    }
    if (!bloqueado(nome)) return nome;
  }
  return `a família ${sob}`;
}

/** Os nomes antigos (VIDA 11.5–12.35) que soavam de brincadeira: quem os tem ganha um nome novo. */
export const NOME_ANTIGO40 = /^(o coletivo [A-ZÁ-Ú][a-zá-ú]+$|a turma do |o círculo de |o grupo do |a rede do |o pessoal dos |o sindicato )/;
