/**
 * A arquitetura de navegação. REWORK 9 — a vida organizada: SEIS áreas
 * estáveis, que não mudam de lugar a cada aniversário (muda o conteúdo, o
 * destaque, o que está disponível). Cada área responde a uma pergunta:
 *
 *   História       o que aconteceu (a Linha da Vida, as trajetórias, o ano que passou)
 *   Você           quem eu sou: corpo, cabeça, aparência, habilidades
 *   Pessoas        com quem vivo e me relaciono
 *   Caminhos       estudos, trabalho e trajetória — UMA área (antes, Formação e
 *                  Trabalho eram duas). REWORK 9.6: uma página inicial curta e
 *                  quatro divisões que não se misturam — Estudos e Trabalho (cada
 *                  um com agora, desempenho, oportunidades e histórico), Vida
 *                  pública e Esporte, arte e fé
 *   Semana   como organizo o tempo: a agenda, o corpo, os hobbies, sair, o celular
 *   Vida           a vida concreta: casa, dinheiro, compras, pertences, cidade, viagens
 *
 * Os ids internos de duas áreas ficam os de antes ('linha' = História, 'tempo'
 * = Semana): só o nome mudou. Os destinos antigos ('formacao',
 * 'trabalho', 'estudos', 'viagens' em Tempo livre) continuam aceitos e levam
 * ao lugar novo. O MAPA DE INTENÇÕES é a fonte única de "onde começo?": o menu
 * o mostra e os testes de navegação o percorrem.
 */

import { corrigirBusca55 } from '../motor/v55/buscaParecida55';
export type Area = 'linha' | 'voce' | 'pessoas' | 'caminhos' | 'tempo' | 'vida';
export type SecaoVida = 'casa' | 'dinheiro' | 'compras' | 'pertences' | 'cidade' | 'viagens' | 'campo' | 'apostas';
/** As abas da Semana: a agenda primeiro; depois "quero fazer algo físico", "um hobby", "sair, ver gente", "o celular". */
export type SecaoTempo = 'semana' | 'corpo' | 'atividades' | 'clubes' | 'gente' | 'redes';
/**
 * REWORK 9.6 · UX-09/10 — as DIVISÕES de Carreira: uma página inicial curta (a situação, o próximo passo, as entradas)
 * e quatro experiências que não se misturam. Estudos (a escola, o boletim, os cursos, o histórico acadêmico); Trabalho
 * (o emprego, as vagas, as candidaturas, o negócio, o histórico profissional); Vida pública (concursos, política,
 * serviço público); Esporte, arte e fé (esporte, arte, a universidade como carreira, os projetos).
 */
export type DivisaoCaminhos = 'inicio' | 'estudos' | 'trabalho' | 'publica' | 'outros' | 'guia' | 'submundo';
/** As partes de Estudos e de Trabalho: o que ocupa agora, como venho me saindo, o que está ao alcance, por onde passei. */
export type ParteCaminhos = 'agora' | 'desenvolvimento' | 'oportunidades' | 'historico';

/** Um destino: uma área, uma seção de Vida, uma aba da Semana, uma parte de Carreira — ou um nome antigo que continua aceito. */
export type Aba = Area | SecaoVida | SecaoTempo | ParteCaminhos | 'estudos' | 'formacao' | 'trabalho' | 'cursos' | 'vagas' | 'concursos' | 'negocio' | 'vida_publica' | 'outros_caminhos' | 'inicio_caminhos' | 'prontuario' | 'resumo_eu' | 'submundo'
  /** REWORK 10.6 · C2/C3: os destinos das ações principais (entrar na faculdade, as bolsas, o histórico acadêmico, a carreira). */
  | 'faculdade' | 'bolsas' | 'historico_academico' | 'minha_carreira' | 'conquistas'
  /** VIDA 26: o explorador dos caminhos de carreira (Carreira · Caminhos de carreira). */
  | 'guia_carreiras'
  /** VIDA 67: as partes que ganharam endereço (a política, o esporte, o estresse, a torcida…). */
  | 'politica' | 'esporte' | 'pistas' | 'arte' | 'fe' | 'estresse' | 'praticas' | 'calendario' | 'torcida' | 'samba' | 'tiro' | 'casa_por_dentro' | 'garagem' | 'empresas' | 'fama'
  /** VIDA 70: as partes novas com endereço. */
  | 'casa_dividida' | 'casa_equipe' | 'casa_desastre' | 'grande_viagem' | 'brincar' | 'contas' | 'processos'
  /** VIDA 71: a semana das crianças entre as duas casas. */
  | 'duas_casas'
  /** VIDA 77: o testamento, em Pessoas. */
  | 'testamento'
  /** VIDA 71: a adolescência e o ano fora. */
  | 'turma71' | 'intercambio71'
  /** VIDA 71: a oficina do inventor. */
  | 'oficina';

export interface Lugar {
  area: Area;
  secao?: SecaoVida;
  aba?: SecaoTempo;
  /** Em Caminhos, a divisão (ausente: a que estava aberta — ou a inicial). */
  divisao?: DivisaoCaminhos;
  parte?: ParteCaminhos;
  /** VIDA 67: a parte (segundo nível) dentro da divisão, da aba ou da seção do destino. Ausente: a que o estado da vida pede. */
  sub?: string;
  /** Em Caminhos, qual dos dois lados o destino quer à vista (a formação ou o trabalho). */
  foco?: 'formacao' | 'trabalho';
  /** Em Carreira · Oportunidades, o que procurar (vagas, concursos, negócio). */
  explorar?: 'vagas' | 'concursos' | 'negocio' | 'faculdade' | 'bolsas';
  /** REWORK 10 · UX-13: em Você, a parte do retrato (Resumo, Saúde, Habilidades, Aparência, No mundo). */
  voce?: 'resumo' | 'saude' | 'habilidades' | 'aparencia' | 'gostos' | 'objetivos' | 'fama' | 'mundo';
  /** VIDA 71: em Pessoas, a parte que abre. */
  pessoas?: 'casas' | 'testamento';
  /** REWORK 10: na História, a parte (o Agora ou a Biografia). */
  historia?: 'agora' | 'biografia';
  /** VIDA 64: em Eu · Aparência, a categoria que abre (tatuagens, cabelo…): a busca por "tatuagem" cai na aba Tatuagens. */
  aparencia?: string;
  /** VIDA 64: abre o celular neste app (a busca por "zap" ou "mensagem" cai nas Mensagens). */
  celular?: string;
  /** HOTFIX 11.5.1: em Dinheiro e lugares · Compras, o segmento (Veículos, Serviços…). */
  segmento?: string;
  /** VIDA 53: em Dinheiro e lugares · Patrimônio, a parte (Empresas, Garagem…) e, em Empresas, a aba — antes, o destino abria o resumo. */
  patrimonio?: 'resumo' | 'imoveis' | 'garagem' | 'colecao' | 'empresas' | 'objetos';
  empresas?: 'minhas' | 'esporte' | 'abrir';
  /** VIDA 66: mora no próprio Menu (as cores, exportar, trocar de vida): a busca desce até lá, sem fechar o Menu nem trocar de tela. */
  menu?: boolean;
}

const DE_TEMPO = new Set<string>(['semana', 'corpo', 'atividades', 'clubes', 'gente', 'redes']);
const DE_VIDA = new Set<string>(['casa', 'dinheiro', 'compras', 'pertences', 'cidade', 'viagens', 'campo', 'apostas']);
const DE_CAMINHOS = new Set<string>(['agora', 'desenvolvimento', 'oportunidades', 'historico']);
/** VIDA 67: os destinos que abrem uma parte. */
const SUBS67: Partial<Record<Aba, Lugar>> = {
  concursos: { area: 'caminhos', divisao: 'publica', sub: 'concursos' }, politica: { area: 'caminhos', divisao: 'publica', sub: 'politica' },
  esporte: { area: 'caminhos', divisao: 'outros', sub: 'esporte' }, pistas: { area: 'caminhos', divisao: 'outros', sub: 'pistas' }, arte: { area: 'caminhos', divisao: 'outros', sub: 'arte' }, fe: { area: 'caminhos', divisao: 'outros', sub: 'fe' },
  estresse: { area: 'tempo', aba: 'semana', sub: 'carga' }, praticas: { area: 'tempo', aba: 'semana', sub: 'praticas' }, calendario: { area: 'tempo', aba: 'semana', sub: 'calendario' },
  torcida: { area: 'tempo', aba: 'clubes', sub: 'torcida' }, samba: { area: 'tempo', aba: 'clubes', sub: 'samba' }, tiro: { area: 'tempo', aba: 'clubes', sub: 'tiro' },
  fama: { area: 'voce', voce: 'fama' },
  casa_dividida: { area: 'vida', secao: 'casa', sub: 'divide' }, casa_equipe: { area: 'vida', secao: 'casa', sub: 'equipe' }, casa_desastre: { area: 'vida', secao: 'casa', sub: 'desastre' }, grande_viagem: { area: 'vida', secao: 'viagens', sub: 'grande' }, brincar: { area: 'tempo', aba: 'atividades', sub: 'brincar' }, oficina: { area: 'tempo', aba: 'atividades', sub: 'oficina' },
  turma71: { area: 'tempo', aba: 'atividades', sub: 'turma' },
  contas: { area: 'vida', secao: 'dinheiro', sub: 'contas' }, processos: { area: 'vida', secao: 'dinheiro', sub: 'justica' }, conquistas: { area: 'linha', historia: 'biografia', sub: 'conquistas' },
  duas_casas: { area: 'pessoas', pessoas: 'casas' }, testamento: { area: 'pessoas', pessoas: 'testamento' },
  casa_por_dentro: { area: 'vida', secao: 'casa', sub: 'dentro' }, garagem: { area: 'vida', secao: 'pertences', patrimonio: 'garagem' }, empresas: { area: 'vida', secao: 'pertences', patrimonio: 'empresas' }
};
/** O nome das partes que um destino pode pedir (o mesmo da aba). */
export const ROTULO_DA_PARTE67: Record<string, string> = {
  concursos: 'Concursos', politica: 'Política', carreiras: 'Carreiras públicas', esporte: 'Esporte', pistas: 'E-sports e pistas', arte: 'Arte e universidade', fe: 'Vida religiosa',
  carga: 'Carga e estresse', praticas: 'O que você pratica', calendario: 'Calendário', torcida: 'Torcida', samba: 'Escola de samba', tiro: 'Clube de tiro', dentro: 'Por dentro',
  divide: 'Quem divide', equipe: 'Quem trabalha aqui', desastre: 'O desastre', grande: 'A grande viagem', brincar: 'Brincar', turma: 'A turma', oficina: 'A oficina', contas: 'As contas', justica: 'Justiça', conquistas: 'Conquistas', ajudar: 'Ajudar a cidade'
};
/** A seção a que uma parte pertence (a chave em que a parte aberta fica guardada). */
export const chaveDaParte67 = (l: Lugar): string | undefined => l.divisao ?? l.aba ?? l.secao ?? l.historia;

export function resolverDestino(d: Aba): Lugar {
  const s67 = SUBS67[d];
  if (s67) return { ...s67 };
  if (d === 'estudos' || d === 'formacao') return { area: 'caminhos', divisao: 'estudos', parte: 'agora', foco: 'formacao' };
  if (d === 'trabalho') return { area: 'caminhos', divisao: 'trabalho', parte: 'agora', foco: 'trabalho' };
  if (d === 'intercambio71') return { area: 'caminhos', divisao: 'estudos', parte: 'agora', foco: 'formacao' };
  if (d === 'cursos') return { area: 'caminhos', divisao: 'estudos', parte: 'oportunidades', foco: 'formacao' };
  // REWORK 10.6 · C2: "Entrar na faculdade" e "Bolsas e auxílios" abrem direto o lugar (Carreira · Estudos · Cursos e faculdade).
  if (d === 'faculdade' || d === 'bolsas') return { area: 'caminhos', divisao: 'estudos', parte: 'oportunidades', foco: 'formacao', explorar: d };
  if (d === 'historico_academico') return { area: 'caminhos', divisao: 'estudos', parte: 'historico', foco: 'formacao' };
  if (d === 'minha_carreira') return { area: 'caminhos', divisao: 'trabalho', parte: 'historico', foco: 'trabalho' };
  if (d === 'vagas' || d === 'negocio') return { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades', foco: 'trabalho', explorar: d };
  // Os concursos são vida pública (antes, uma pasta da procura de emprego).
  if (d === 'vida_publica') return { area: 'caminhos', divisao: 'publica' };
  if (d === 'outros_caminhos') return { area: 'caminhos', divisao: 'outros' };
  if (d === 'guia_carreiras') return { area: 'caminhos', divisao: 'guia' };
  if (d === 'inicio_caminhos') return { area: 'caminhos', divisao: 'inicio' };
  // REWORK 10.5 · CRI-02: o crime que existe (a trajetória, os contatos, o processo, a ficha) tem porta própria.
  if (d === 'submundo') return { area: 'caminhos', divisao: 'submundo' };
  // REWORK 10.5 · SAU-02: o prontuário (Você · Saúde) — onde se procura o médico, não o Resumo dos atributos.
  // VIDA 66: a barra Felicidade, na página inicial de Eu, levava à própria página (o toque não fazia nada).
  if (d === 'resumo_eu') return { area: 'voce', voce: 'resumo' };
  if (d === 'prontuario') return { area: 'voce', voce: 'saude' };
  if (DE_VIDA.has(d)) return { area: 'vida', secao: d as SecaoVida };
  if (DE_TEMPO.has(d)) return { area: 'tempo', aba: d as SecaoTempo };
  if (DE_CAMINHOS.has(d)) return { area: 'caminhos', parte: d as ParteCaminhos };
  return { area: d as Area };
}

export const SECOES_TEMPO: { id: SecaoTempo; rotulo: string; oque: string }[] = [
  { id: 'semana', rotulo: 'Agenda', oque: 'A semana em horários: cada compromisso, os conflitos, o tempo livre — e o estresse' },
  { id: 'corpo', rotulo: 'Corpo e mente', oque: 'Esporte, academia, corrida, terapia, descanso' },
  { id: 'atividades', rotulo: 'Hobbies', oque: 'Arte, música, leitura, estudo, ofícios, videogame — e, à parte, o dinheiro por fora' },
  { id: 'clubes', rotulo: 'Torcida e clubes', oque: 'A torcida organizada, a escola de samba, o clube de tiro' },
  { id: 'gente', rotulo: 'Sair e ver gente', oque: 'Comunidade, noite, família, voluntariado — e com quem fazer' },
  { id: 'redes', rotulo: 'Redes sociais', oque: 'As redes sociais: Instagram, TikTok, YouTube, X, Facebook, Twitch, OnlyFans (o celular, com mensagens, namoro e notícias, fica no topo da tela)' }
];

export const DIVISOES_CAMINHOS: { id: DivisaoCaminhos; rotulo: string; oque: string }[] = [
  { id: 'inicio', rotulo: 'Minha trajetória', oque: 'Onde você está, o próximo degrau, os próximos passos, as portas abertas e os outros caminhos' },
  { id: 'estudos', rotulo: 'Estudos', oque: 'Escola, boletim, cursos, técnico, faculdade, qualificações, histórico acadêmico, preparação para provas' },
  { id: 'trabalho', rotulo: 'Trabalho', oque: 'O emprego de agora, vagas, candidaturas, promoções, experiência, o próprio negócio, histórico profissional' },
  { id: 'publica', rotulo: 'Vida pública', oque: 'Concursos, política, serviço público, farda' },
  { id: 'outros', rotulo: 'Esporte, arte e fé', oque: 'Esporte, arte, a universidade como carreira, os projetos' },
  // VIDA 26: a consulta dos caminhos profissionais (esporte, e-sports, pistas): do hobby ao profissional e ao depois.
  { id: 'guia', rotulo: 'Caminhos de carreira', oque: 'O explorador de trajetórias: esporte, e-sports, pistas e profissões — como começam, as etapas, os destinos, o depois e onde você está' },
  // REWORK 10.5 · CRI-02: antes, a vida à margem era a primeira seção de "Esporte, arte e fé" (e só para quem já estava nela).
  { id: 'submundo', rotulo: 'Submundo', oque: 'O crime: o que você faz por fora, quem sabe o seu nome, a confiança do meio, investigações, processos, a ficha' }
];

/** Os rótulos das partes, em cada divisão (a mesma estrutura, o nome de cada lugar). */
export const PARTES_DA_DIVISAO: Record<'estudos' | 'trabalho', { id: ParteCaminhos; rotulo: string; oque: string }[]> = {
  estudos: [
    // REWORK 10.6 · C2: os nomes dizem o que o jogador procura ("Cursos e faculdade", não só "Cursos").
    { id: 'agora', rotulo: 'Minha formação', oque: 'A formação de agora (escola, curso, faculdade), o próximo marco e as ações principais' },
    { id: 'desenvolvimento', rotulo: 'Boletim', oque: 'Como você vem se saindo: as matérias, a nota, a frequência' },
    { id: 'oportunidades', rotulo: 'Cursos e faculdade', oque: 'Entrar na faculdade, cursos, técnico, pós, bolsas e auxílios, a preparação para provas' },
    { id: 'historico', rotulo: 'Histórico', oque: 'O histórico acadêmico: as escolas, as disciplinas e notas, os diplomas' }
  ],
  trabalho: [
    // REWORK 10.6 · C3: meu trabalho, procurar trabalho, minha carreira (e o desempenho de agora).
    { id: 'agora', rotulo: 'Meu trabalho', oque: 'O trabalho de agora (ou a procura), o dia a dia, o que corre em paralelo' },
    { id: 'desenvolvimento', rotulo: 'Desempenho', oque: 'O desempenho, o salário, o que você está construindo, os retornos das tentativas' },
    { id: 'oportunidades', rotulo: 'Procurar trabalho', oque: 'Vagas, candidaturas, entrevistas, trabalhar por conta, abrir um negócio' },
    { id: 'historico', rotulo: 'Minha carreira', oque: 'A experiência, o currículo, as promoções, os projetos e o reconhecimento' }
  ]
};

export const SECOES_CAMINHOS: { id: ParteCaminhos; rotulo: string; oque: string }[] = [
  { id: 'agora', rotulo: 'Agora', oque: 'O que ocupa a sua vida agora: a escola, o curso, o trabalho, a carreira — e o que dá para fazer neles' },
  { id: 'desenvolvimento', rotulo: 'Desenvolvimento', oque: 'Como você vem se saindo: as matérias, as competências, a experiência, o desempenho' },
  { id: 'oportunidades', rotulo: 'Oportunidades', oque: 'O que está ao alcance: cursos, vagas, seleções, concursos, propostas, outros caminhos' },
  { id: 'historico', rotulo: 'Histórico', oque: 'Por onde você passou: escolas, diplomas, empregos, temporadas, conquistas' }
];

export const AREAS: { id: Area; rotulo: string; curto: string; icone: string }[] = [
  // VIDA 31: a antiga História virou HOJE — o centro do jogo (o ano, o que pede atenção, o que passou; a biografia fica dentro).
  { id: 'linha', rotulo: 'Hoje', curto: 'Hoje', icone: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' },
  // VIDA 31: Você virou EU.
  { id: 'voce', rotulo: 'Eu', curto: 'Eu', icone: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm-7.5 9a7.5 7.5 0 0 1 15 0' },
  { id: 'pessoas', rotulo: 'Pessoas', curto: 'Pessoas', icone: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3' },
  // Caminhos: a estrada que se bifurca (a formação e o trabalho são partes de uma trajetória só).
  { id: 'caminhos', rotulo: 'Carreira', curto: 'Carreira', icone: 'M12 21v-7M12 14l-6-6M12 14l6-6M6 8V4M18 8V4M4 6l2-2 2 2M16 6l2-2 2 2' },
  { id: 'tempo', rotulo: 'Semana', curto: 'Semana', icone: 'M4 6.5h16V20H4zM4 10.5h16M8.5 4v4M15.5 4v4M8 14h3M13 14h3M8 17h3' },
  { id: 'vida', rotulo: 'Dinheiro e lugares', curto: 'Dinheiro', icone: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9z' }
];

/** VIDA 31 · o que a barra mostra: Hoje, Eu, Pessoas, Caminhos, Semana (com as abas de sempre), Vida. */
export const AREAS_DA_BARRA = AREAS;
/** A entrada da barra acesa para cada área. */
export const areaDaBarra = (a: Area): Area => a;

export const SECOES_VIDA: { id: SecaoVida; rotulo: string; oque: string }[] = [
  { id: 'casa', rotulo: 'Casa', oque: 'Onde e com quem você mora; sair de casa, voltar' },
  { id: 'dinheiro', rotulo: 'Dinheiro', oque: 'O mês, o patrimônio e as dívidas; a ajuda da família' },
  { id: 'compras', rotulo: 'Compras', oque: 'Imóveis, carros, motos, bicicletas, óculos e roupas, serviços, banco' },
  // REWORK 4: o que é seu (e o que dá para fazer com isso) saiu de Casa — Casa é onde e com quem se mora.
  // REWORK 9.5: Pertences virou PATRIMÔNIO — o inventário inteiro (o balanço, os imóveis, os veículos, o aplicado, os
  // objetos). O id fica 'pertences' (destinos antigos continuam valendo); Dinheiro fica com o mês e a família.
  { id: 'pertences', rotulo: 'Patrimônio', oque: 'O que é seu: imóveis, veículos, aplicações e objetos — o estado, usar, vender' },
  { id: 'cidade', rotulo: 'Cidade', oque: 'Onde você vive, quanto custa viver aqui, o trajeto, mudar de cidade ou de país' },
  // REWORK 9: as viagens são experiência material (destino, custo, com quem) — saíram do tempo livre para Vida.
  { id: 'viagens', rotulo: 'Viagens', oque: 'Viagens e experiências: destino, duração, com quem' },
  // REWORK 10 · JOG-01: a loteria e o cassino, com o dinheiro do jogo (carregados sob demanda).
  // VIDA 18: a vida rural — as propriedades (sítio, fazenda, chácara, haras...), a lavoura, o rebanho, as festas do campo.
  { id: 'campo', rotulo: 'Campo', oque: 'Sítio, fazenda, chácara, haras: comprar, arrendar, plantar, criar, as festas do campo' },
  { id: 'apostas', rotulo: 'Apostas', oque: 'Loterias, apostas esportivas, turfe, bingo e cassino (onde a lei permite) — só com o dinheiro do jogo, para maiores de idade' }
];

const PARTE_VOCE: Record<NonNullable<Lugar['voce']>, string> = { resumo: 'Resumo', saude: 'Saúde', habilidades: 'Habilidades', aparencia: 'Aparência', gostos: 'Gostos e cultura', objetivos: 'Objetivos', fama: 'Fama', mundo: 'No mundo' };
export const rotuloDoLugar = (l: Lugar): string => {
  // VIDA 67: o destino diz também a parte ("Semana · Torcida e clubes · Escola de samba").
  // VIDA 71: 'dia' e 'emprego' só existem em trabalhos com tela própria; nos outros a página é uma só, e o nome do lugar não muda.
  if (l.sub && l.sub !== 'dia' && l.sub !== 'emprego') return `${rotuloDoLugar({ ...l, sub: undefined })} · ${ROTULO_DA_PARTE67[l.sub]}`;
  const a = AREAS.find(x => x.id === l.area)!.rotulo;
  if (l.menu) return 'Menu · O jogo';
  if (l.celular) return `Celular · ${l.celular === 'mensagens' ? 'Mensagens' : l.celular}`;
  if (l.aparencia && l.voce) return `${a} · ${PARTE_VOCE[l.voce]} · ${l.aparencia === 'tatuagens' ? 'Tatuagens' : l.aparencia}`;
  // REWORK 10.5 · UX-20: o destino diz a parte (antes, "Você" — e o jogador caía no Resumo procurando o médico).
  if (l.voce) return `${a} · ${PARTE_VOCE[l.voce]}`;
  if (l.historia) return `${a} · ${l.historia === 'agora' ? 'Agora' : 'Biografia'}`;
  if (l.aba) return `${a} · ${SECOES_TEMPO.find(x => x.id === l.aba)!.rotulo}`;
  if (l.divisao && l.divisao !== 'inicio') {
    const div = DIVISOES_CAMINHOS.find(x => x.id === l.divisao)!.rotulo;
    const parte = l.parte && (l.divisao === 'estudos' || l.divisao === 'trabalho') ? PARTES_DA_DIVISAO[l.divisao].find(x => x.id === l.parte)!.rotulo : undefined;
    return parte && parte !== 'Agora' ? `${a} · ${div} · ${parte}` : `${a} · ${div}`;
  }
  if (l.parte) return `${a} · ${SECOES_CAMINHOS.find(x => x.id === l.parte)!.rotulo}`;
  if (!l.secao) return a;
  return `${a} · ${SECOES_VIDA.find(x => x.id === l.secao)!.rotulo}`;
};

/**
 * "Eu quero fazer X. Onde eu começo?" Cada intenção aponta para UM lugar
 * (a área e, em Vida, a seção) e diz o que procurar lá. É o teste mental
 * da navegação, escrito — e usado pelo menu e pelos testes.
 */
export interface Intencao {
  id: string; quero: string; lugar: Lugar; la: string;
  /** REWORK 10.5 · UX-20: outras palavras que levam aqui ("médico", "sintoma", "consulta"…). */
  chaves?: string;
  /** Fazer algo, ver uma informação ou acompanhar um problema (a busca mostra a diferença). Ausente: deduzido do verbo. */
  tipo?: 'fazer' | 'ver' | 'acompanhar';
}

/**
 * VIDA 26.1 — AS ÁREAS DA CENTRAL "Onde fica cada coisa": a intenção é agrupada pela FINALIDADE (o que a pessoa quer
 * resolver), não pela tela onde mora. Cada intenção pertence a uma área só (`GRUPO_DA_INTENCAO`); a tela mostra as áreas
 * primeiro, a busca atravessa todas. O lugar (a tela de destino) continua o mesmo — nenhum id ou destino mudou.
 */
export type GrupoDeIntencao = 'pessoas' | 'estudos' | 'trabalho' | 'esporte' | 'lazer' | 'semana' | 'corpo' | 'dinheiro' | 'casa' | 'publica' | 'historia';
export const GRUPOS_DE_INTENCAO: { id: GrupoDeIntencao; rotulo: string; oque: string }[] = [
  { id: 'pessoas', rotulo: 'Pessoas e relacionamentos', oque: 'Família, amizades, namoro, casamento, criar os filhos, cuidar de alguém, quem se foi' },
  { id: 'estudos', rotulo: 'Estudos', oque: 'Escola, faculdade, cursos, bolsas, boletim e histórico' },
  { id: 'trabalho', rotulo: 'Trabalho e carreira', oque: 'Emprego, negócio, o dia a dia do trabalho, a carreira' },
  { id: 'esporte', rotulo: 'Esportes e competição', oque: 'Praticar, peneira e base, os jogos que decidem, técnico, dono de clube, a torcida, e-sports, kart, o depois' },
  { id: 'lazer', rotulo: 'Hobbies, lazer e redes', oque: 'Música, arte, videogame, sair, redes sociais, o celular' },
  { id: 'semana', rotulo: 'Rotina e semana', oque: 'A agenda, a dedicação a cada atividade, o estresse, o que você pratica' },
  { id: 'corpo', rotulo: 'Corpo, saúde e aparência', oque: 'Médico, tratamento, cabeça, atributos, o corpo, cabelo e estilo' },
  { id: 'dinheiro', rotulo: 'Dinheiro, compras e patrimônio', oque: 'O mês, compras, veículos, o que é seu, apostas, o campo' },
  { id: 'casa', rotulo: 'Casa, cidade e viagens', oque: 'Onde morar, mudar de cidade ou de país, viajar, custo de vida' },
  { id: 'publica', rotulo: 'Vida pública e outros rumos', oque: 'Concursos, farda, inteligência, campanha e mandato, o crime e a Justiça' },
  { id: 'historia', rotulo: 'História, avisos e o jogo', oque: 'A biografia, as conquistas, os convites com prazo, as cores do jogo' }
];
export const GRUPO_DA_INTENCAO: Record<string, GrupoDeIntencao> = {
  // VIDA 71
  turma: 'lazer', intercambio: 'estudos',
  // VIDA 70
  dividir_casa: 'casa', funcionarios: 'casa', grande_viagem: 'casa', brincar: 'lazer', oficina: 'lazer', festa: 'pessoas', album_familia: 'pessoas', duas_casas: 'pessoas', origem: 'pessoas', lista_vida: 'historia', autobiografia: 'historia', memoria: 'corpo', detetive: 'trabalho', arqueologia: 'trabalho', reality: 'lazer',
  // VIDA 57
  agencia: 'esporte', fama: 'lazer', comprar: 'dinheiro', garagem: 'dinheiro', estrada: 'trabalho', patrimonio: 'dinheiro', aposentadoria: 'trabalho', astronauta: 'trabalho', carnaval: 'lazer', sindicato: 'trabalho',
  reitoria: 'trabalho', hospital_direcao: 'trabalho', justica: 'publica', cidade: 'casa', cartao: 'historia', salvar: 'historia',
  estudar: 'estudos', atividade_escolar: 'estudos', faculdade: 'estudos', cursos: 'estudos', bolsa: 'estudos', historico_escolar: 'estudos', boletim: 'estudos',
  convite: 'historia', conquistas: 'historia', historia: 'historia', aparencia: 'historia',
  pedir_compra: 'dinheiro', carro: 'dinheiro', caminhoes: 'dinheiro', usar_carro: 'dinheiro', dinheiro: 'dinheiro', quanto_ganho: 'dinheiro', apostar: 'dinheiro', campo: 'dinheiro', pertences: 'dinheiro',
  falar_mae: 'pessoas', namoro: 'pessoas', romance_amigo: 'pessoas', fazer_junto: 'pessoas', sair_amigo: 'pessoas', cuidar_de_alguem: 'pessoas', familia_aconteceu: 'pessoas', homenagear: 'pessoas', agradecer: 'pessoas',
  agir_trabalho: 'trabalho', emprego: 'trabalho', negocio: 'trabalho', carreira: 'trabalho', profissional: 'trabalho',
  futebol: 'esporte', carreira_esporte: 'esporte', estilo_luta: 'esporte', base_esporte: 'esporte', formacao_atleta: 'esporte', esports: 'esporte', kart: 'esporte', pos_carreira: 'esporte', caminhos_carreira: 'esporte',
  hobby: 'lazer', violao: 'lazer', sair: 'lazer', rede: 'lazer', celular: 'lazer', videogame: 'lazer',
  estresse: 'semana', agenda: 'semana', dedicacao: 'semana', praticas: 'semana',
  condicionamento: 'corpo', cabelo: 'corpo', cirurgia: 'corpo', saude: 'corpo', tratamento: 'corpo', cabeca: 'corpo', atributos: 'corpo', triste: 'corpo', corpo_capacidades: 'corpo',
  viajar: 'casa', casa: 'casa', onde_moro: 'casa', mudar_cidade: 'casa', mudar_pais: 'casa', custo_de_vida: 'casa', nacionalidade: 'casa', em_casa: 'casa',
  concurso: 'publica', submundo: 'publica',
  // VIDA 52 · menus: o que veio da VIDA 40 em diante.
  casar: 'pessoas', criar_filho: 'pessoas', testamento: 'pessoas', filho_adulto: 'pessoas', rotina_aposentado: 'pessoas', valor_imovel: 'pessoas', comunidade_fe: 'pessoas', modo_rapido: 'pessoas', compartilhar_vida: 'pessoas', ajudar_cidade: 'pessoas',
  faculdade_viva: 'estudos',
  oficio: 'trabalho', empresa: 'trabalho', espiao: 'trabalho', farda: 'publica', politica_mandato: 'publica',
  temporada: 'esporte', tecnico: 'esporte', dono_clube: 'esporte', socio_clube: 'esporte', torcida: 'esporte', arte_carreira: 'trabalho',
  clube_tiro: 'lazer',
  velhice: 'corpo', vicios: 'corpo', tatuagem: 'corpo',
  // VIDA 52 · auditoria dos menus (antes da publicação): o que o jogo faz e o mapa ainda não dizia onde.
  cnh: 'dinheiro', pet: 'casa', adotar_crianca: 'pessoas', religiao: 'publica', colecao: 'dinheiro', investir: 'dinheiro', plano_saude: 'corpo',
  processar: 'publica', pedir_aumento: 'trabalho', trancar: 'estudos', bico: 'trabalho', passear: 'lazer', carta: 'pessoas', trajeto: 'semana',
  mobiliar: 'casa', cavalo: 'esporte', gostos: 'lazer', objetivo: 'historia',
  // VIDA 64
  mensagens: 'pessoas', enem: 'estudos', material_escolar: 'dinheiro'
};
export const grupoDaIntencao = (x: Intencao): GrupoDeIntencao => GRUPO_DA_INTENCAO[x.id] ?? 'historia';

/**
 * VIDA 64 · UMA TAXONOMIA SÓ. O Menu agrupava as ações em onze áreas próprias, que não eram as seis abas do topo: o jogador
 * aprendia dois mapas. Agora o Menu lista as mesmas seis áreas das abas (Hoje, Eu, Pessoas, Carreira, Semana, Dinheiro e
 * lugares), e cada ação cai na área do lugar para onde leva (`x.lugar.area`). Os onze grupos continuam exportados (a busca e
 * os testes de cobertura os usam), mas a tela não os mostra.
 */
export const OQUE_DA_AREA: Record<Area, string> = {
  linha: 'O ano, o que pede você agora, a biografia, as conquistas, os convites com prazo',
  voce: 'Corpo, cabeça, saúde, habilidades, aparência, gostos, objetivos, fama',
  pessoas: 'Família, amizades, namoro, casamento, filhos, quem se foi',
  caminhos: 'Escola, faculdade, cursos, emprego, negócio, esportes, arte, concursos, política',
  tempo: 'A agenda, hobbies, esporte e corpo, sair, redes sociais',
  vida: 'Casa, dinheiro, compras, patrimônio, cidade, viagens, campo'
};
export const areaDaIntencao = (x: Intencao): Area => x.lugar.area;

export const MAPA_DE_INTENCOES: Intencao[] = [
  { id: 'estudar', quero: 'Estudar, ver a escola, a faculdade', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'agora' }, la: 'a escola ou o curso, as atividades de lá (os cursos possíveis estão em Cursos)' },
  { id: 'atividade_escolar', quero: 'Entrar numa atividade da escola ou da faculdade', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'agora' }, la: '"O que dá para fazer aqui"' },
  { id: 'faculdade', quero: 'Entrar na faculdade (graduação)', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'oportunidades', explorar: 'faculdade' }, la: '"Entrar na faculdade": os cursos, o que cada um pede, quanto custa, as bolsas — candidatar-se e confirmar a matrícula', chaves: 'faculdade universidade graduacao vestibular enem sisu matricula curso superior', tipo: 'fazer' },
  { id: 'cursos', quero: 'Fazer um curso técnico, de qualificação ou uma pós', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'oportunidades' }, la: 'os cursos ao alcance, a preparação para provas', chaves: 'tecnico qualificacao pos mestrado doutorado curso livre', tipo: 'fazer' },
  { id: 'bolsa', quero: 'Conseguir bolsa, crédito ou auxílio para estudar', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'oportunidades', explorar: 'bolsas' }, la: '"Bolsas e auxílios": o que existe aqui e o que está ao seu alcance', chaves: 'bolsa prouni fies credito auxilio cota financiamento', tipo: 'fazer' },
  { id: 'convite', quero: 'Responder a um convite, uma proposta com prazo', lugar: { area: 'linha' }, la: 'a lista "Agora", no alto do Hoje: um toque abre o convite, com quem chamou, o prazo e o que muda', chaves: 'convite proposta projeto porta prazo oportunidade chamou', tipo: 'acompanhar' },
  { id: 'pedir_compra', quero: 'Pedir aos responsáveis para comprar algo (criança)', lugar: { area: 'vida', secao: 'compras' }, la: 'a loja: o preço, o que você tem, o que falta — "Pedir para comprar" ou "Pedir ajuda para completar"', chaves: 'pedir comprar mesada pai mae responsavel dinheiro crianca brinquedo chuteira', tipo: 'fazer' },
  { id: 'conquistas', quero: 'Ver as minhas conquistas e marcos', lugar: { area: 'linha', historia: 'biografia', sub: 'conquistas' }, la: 'Hoje · Biografia · Conquistas: os marcos ano a ano (e "A conquista do ano" depois de cada ano)', chaves: 'conquista premio marco titulo medalha', tipo: 'ver' },
  { id: 'falar_mae', quero: 'Falar com a mãe, com a família', lugar: { area: 'pessoas' }, la: 'o rosto de quem você quer' },
  { id: 'namoro', quero: 'Procurar alguém para namorar', lugar: { area: 'pessoas' }, la: '"Conhecer alguém"' },
  // FIX pós-playtest humano: da amizade ao romance — na ficha, "Algo mais".
  { id: 'romance_amigo', quero: 'Tentar transformar uma amizade em romance', lugar: { area: 'pessoas' }, la: 'o rosto da pessoa: "Algo mais" (demonstrar interesse — a resposta é dela)' },
  { id: 'fazer_junto', quero: 'Fazer algo com quem eu amo, com o meu filho, com um amigo', lugar: { area: 'pessoas' }, la: 'o rosto da pessoa: "Fazer juntos" (cinema, jantar, parque, ensinar, viajar)' },
  { id: 'agir_trabalho', quero: 'Agir no trabalho: um projeto, a chefia, o treino de atleta', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora', sub: 'dia' }, la: '"No dia a dia do trabalho"' },
  { id: 'emprego', quero: 'Procurar emprego, mudar de trabalho', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades' }, la: 'Carreira · Trabalho · Procurar trabalho: as vagas, o que cada uma pede, as candidaturas (os concursos ficam em Vida pública)', chaves: 'emprego vaga trabalho curriculo entrevista candidatura estagio aprendiz demissao salario carteira assinada', tipo: 'fazer' },
  { id: 'negocio', quero: 'Abrir um negócio', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades', explorar: 'negocio' }, la: 'a pasta "Negócio próprio"', chaves: 'empresa abrir empresa mei cnpj padaria restaurante loja lanchonete salao oficina comercio transportadora firma' },
  { id: 'futebol', quero: 'Jogar futebol, treinar, fazer algo físico', lugar: { area: 'tempo', aba: 'corpo' }, la: 'esportes, academia, corrida (o time da escola fica em Carreira)' },
  { id: 'hobby', quero: 'Praticar um hobby: música, desenho, leitura', lugar: { area: 'tempo', aba: 'atividades' }, la: 'as atividades por tipo' },
  { id: 'sair', quero: 'Sair, ver gente, fazer algo com alguém', lugar: { area: 'tempo', aba: 'gente' }, la: 'o que fazer com quem — e as atividades com gente' },
  { id: 'estresse', quero: 'Entender (e diminuir) o meu estresse', lugar: { area: 'tempo', aba: 'semana', sub: 'carga' }, la: '"Estresse": o que pesa, o que ajuda, o que dá para fazer' },
  { id: 'viajar', quero: 'Viajar (sozinho ou com a família)', lugar: { area: 'vida', secao: 'viagens' }, la: 'Dinheiro e lugares · Viagens · Para onde ir: uma lista só, com busca, região e preço; o motivo (férias, trabalho, evento, visitar a família, romaria), o meio que a época permite e a conta inteira antes', chaves: 'viagem passagem ferias hotel turismo excursao aviao passaporte exterior praia destino mochilao cruzeiro romaria peregrinacao navio trem rodoviaria visitar parente conhecer o mundo europa' },
  { id: 'carro', quero: 'Comprar carro, moto ou bicicleta', lugar: { area: 'vida', secao: 'compras', segmento: 'veiculos' }, la: 'concessionária, usados, motos e bicicletas (barcos, na loja náutica das cidades de mar ou rio)', chaves: 'carro moto bicicleta concessionaria usado zero barco lancha iate veleiro jet ski nautica' },
  { id: 'casa', quero: 'Procurar casa, sair da casa dos pais', lugar: { area: 'vida', secao: 'casa' }, la: '"Procurar um lugar para morar"', chaves: 'aluguel alugar imovel comprar casa apartamento financiamento morar moradia republica' },
  { id: 'onde_moro', quero: 'Saber onde moro e com quem', lugar: { area: 'vida', secao: 'casa' }, la: 'a casa, no alto' },
  { id: 'mudar_cidade', quero: 'Mudar de cidade', lugar: { area: 'vida', secao: 'cidade' }, la: '"Mudar de cidade"' },
  { id: 'mudar_pais', quero: 'Mudar de país, estudar ou trabalhar fora', lugar: { area: 'vida', secao: 'cidade' }, la: '"Mudar de país": o motivo, o país (com a porta de cada um), a cidade', chaves: 'morar fora visto imigrar emigrar exterior intercambio cidadania' },
  { id: 'custo_de_vida', quero: 'Saber quanto custa viver aqui', lugar: { area: 'vida', secao: 'cidade' }, la: 'a moeda, o custo do mês, o salário mínimo, a saúde' },
  { id: 'nacionalidade', quero: 'Onde nasci, minha nacionalidade, onde moro', lugar: { area: 'voce', voce: 'mundo' }, la: 'Eu · "No mundo"' },
  { id: 'pertences', quero: 'Usar o que é meu: tocar o violão, jogar, fotografar', lugar: { area: 'vida', secao: 'pertences' }, la: 'cada coisa sua, com o que dá para fazer com ela' },
  { id: 'rede', quero: 'Postar no Instagram, crescer no YouTube, as redes sociais', lugar: { area: 'tempo', aba: 'redes' }, la: 'cada plataforma: postar, crescer, monetizar, apagar a conta', chaves: 'tiktok seguidores influenciador influencer streamer live canal video viralizar' },
  { id: 'usar_carro', quero: 'Usar o meu carro, a moto, a bicicleta', lugar: { area: 'vida', secao: 'pertences' }, la: 'o veículo, com o que dá para fazer com ele' },
  { id: 'dinheiro', quero: 'Ver meu dinheiro, pedir ajuda à família', lugar: { area: 'vida', secao: 'dinheiro' }, la: 'o mês, o que é seu, a família', chaves: 'extrato mes orcamento gastos contas a pagar imposto impostos renda mesada' },
  { id: 'apostar', quero: 'Jogar na loteria, apostar no futebol, no turfe, no cassino', lugar: { area: 'vida', secao: 'apostas' }, la: 'Dinheiro e lugares · Apostas: Mega-Sena e as outras loterias, bolões, futebol, turfe, bingo, cassino' },
  { id: 'campo', quero: 'Comprar um sítio ou uma fazenda, plantar, criar gado', lugar: { area: 'vida', secao: 'campo' }, la: 'Dinheiro e lugares · Campo: as ofertas da região, a lavoura, o rebanho, as estruturas, as festas' },
  { id: 'cabelo', quero: 'Mudar o cabelo, a barba, pôr óculos', lugar: { area: 'voce', voce: 'aparencia' }, la: 'Eu · "Aparência e estilo"' },
  { id: 'cirurgia', quero: 'Fazer uma cirurgia plástica (nariz, orelhas, cabelo, lifting)', lugar: { area: 'vida', secao: 'compras', segmento: 'servicos' }, la: '"Você": a clínica de cirurgia plástica' },
  // REWORK 10.5 · SAU-02 / UX-20: "saúde" e "cuidar" levam ao atendimento (o prontuário, com o médico), não aos atributos.
  { id: 'saude', quero: 'Ir ao médico (consulta, exames), cuidar da saúde', lugar: { area: 'voce', voce: 'saude' }, la: 'Eu · Saúde: o prontuário, os sinais do corpo e "Atendimento médico" (criança: pedir aos responsáveis)', chaves: 'medico consulta sintoma sinal doenca exame hospital posto pediatra remedio dor diagnostico check-up cuidar atendimento', tipo: 'fazer' },
  { id: 'tratamento', quero: 'Acompanhar um tratamento, uma condição de saúde', lugar: { area: 'voce', voce: 'saude' }, la: 'Eu · Saúde: o histórico com data (exame, diagnóstico, internação, cirurgia, lesão), a etapa do tratamento, a fila em meses, a carência do plano, a sequela e o que ela fecha — parar (com o risco dito antes) ou retomar', chaves: 'tratamento condicao cancer pressao diabetes fila remedio acompanhamento parar retomar abandonar historico de saude ficha medica sequela carencia negativa do plano etapa internacao', tipo: 'acompanhar' },
  { id: 'cabeca', quero: 'Cuidar da cabeça, do estresse e do humor', lugar: { area: 'voce', voce: 'resumo' }, la: 'Eu · Resumo: a cabeça e o humor, o que pesa e o que ajuda (terapia, descanso)', chaves: 'estresse ansiedade terapia psicologo humor triste cansado depressao tristeza saude mental psiquiatra panico', tipo: 'fazer' },
  { id: 'atributos', quero: 'Ver os meus atributos (saúde, físico, felicidade, beleza, inteligência)', lugar: { area: 'voce', voce: 'resumo' }, la: 'Eu · Resumo: a ficha dos cinco atributos, com as causas', chaves: 'atributo saude fisico felicidade beleza inteligencia', tipo: 'ver' },
  { id: 'cuidar_de_alguem', quero: 'Cuidar de alguém da família que adoeceu', lugar: { area: 'pessoas' }, la: 'a ficha da pessoa: "Família e cuidado" (acompanhar a consulta, ajudar, visitar)', chaves: 'cuidar doente pai mae filho avo hospital visitar', tipo: 'fazer' },
  { id: 'historia', quero: 'Acompanhar a minha história', lugar: { area: 'linha' }, la: 'a biografia, ano a ano' },
  // REWORK 7: os testes de intenção do playtest — cada um com um lugar previsível (e conferido por `navegacao.test`).
  { id: 'sair_amigo', quero: 'Sair com um amigo', lugar: { area: 'pessoas' }, la: 'o rosto do amigo: "Fazer juntos"' },
  { id: 'violao', quero: 'Começar a tocar violão (ou outro instrumento)', lugar: { area: 'tempo', aba: 'atividades' }, la: '"Tocar um instrumento" — e o violão, nas lojas de Dinheiro e lugares · Compras' },
  { id: 'condicionamento', quero: 'Melhorar o condicionamento', lugar: { area: 'tempo', aba: 'corpo' }, la: 'academia, corrida, um esporte (Você mostra como o corpo está)', chaves: 'dieta emagrecer peso musculacao correr' },
  { id: 'praticas', quero: 'Ver o que eu pratico e como venho evoluindo', lugar: { area: 'tempo', aba: 'semana', sub: 'praticas' }, la: '"O que você pratica": um toque abre a história de cada atividade' },
  { id: 'carreira', quero: 'Ver a minha carreira', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'historico' }, la: 'a situação em Agora; "Por onde você passou" em Currículo' },
  { id: 'quanto_ganho', quero: 'Saber quanto ganho e quanto gasto', lugar: { area: 'vida', secao: 'dinheiro' }, la: 'o mês: o que entra, o que sai, o que sobra', chaves: 'grana pix gasto gastar salario contas boleto' },
  { id: 'em_casa', quero: 'Ver o que tenho em casa', lugar: { area: 'vida', secao: 'casa' }, la: '"O que há em casa" (usar e vender, em Patrimônio)' },
  { id: 'historico_escolar', quero: 'Ver o meu histórico escolar', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'historico' }, la: 'a formação que já é sua e a história de cada escola' },
  { id: 'familia_aconteceu', quero: 'Saber o que aconteceu com a minha família', lugar: { area: 'pessoas' }, la: '"Pedem atenção", a ficha de cada um — e, no Hoje, "Enquanto isso", depois de cada ano' },
  // REWORK 7.5 — as intenções do playtest das interfaces do cotidiano.
  { id: 'agenda', quero: 'Consultar a minha semana, a agenda', lugar: { area: 'tempo', aba: 'semana' }, la: 'a agenda: cada compromisso no seu horário, os conflitos, o tempo livre' },
  { id: 'dedicacao', quero: 'Diminuir (ou aumentar) a dedicação a uma atividade', lugar: { area: 'tempo', aba: 'semana' }, la: 'na agenda, "Mais leve" e "Mais a sério" — ou na ficha da prática' },
  // VIDA 64: as mensagens têm destino próprio (antes, "zap" caía em beleza, cuidado e juiz).
  { id: 'mensagens', quero: 'Ver e responder as mensagens', lugar: { area: 'pessoas', celular: 'mensagens' }, la: 'o celular, no app Mensagens: quem escreveu e espera resposta', chaves: 'zap zapzap whatsapp whats wpp mensagem mensagens recado conversa conversar sms torpedo responder', tipo: 'fazer' },
  { id: 'enem', quero: 'Fazer o ENEM (ou o exame do país), a prova do ano', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'agora', foco: 'formacao' }, la: 'Carreira · Estudos: a prova do ano, com a nota e o cursinho (o aviso também vem no Hoje, em Agora)', chaves: 'enem prova exame vestibular cursinho nota sisu gaokao sat ebau', tipo: 'fazer' },
  { id: 'material_escolar', quero: 'Lista de material, brinquedo e coisas de criança', lugar: { area: 'vida', secao: 'compras' }, la: 'Compras: o que a criança pede aos responsáveis (a lista de material da escola, o brinquedo, a mesada)', chaves: 'material lista de material escolar caderno mochila brinquedo brinquedos boneca bola mesada', tipo: 'fazer' },
  { id: 'celular', quero: 'Abrir o celular, o Instagram, publicar um vídeo', lugar: { area: 'tempo', aba: 'redes' }, la: 'o celular: um app por rede, a tela inicial com o que chegou', chaves: 'celular telefone aplicativo app mensagem mensagens noticia noticias e-mail redes sociais' },
  { id: 'homenagear', quero: 'Homenagear alguém que morreu, ir ao velório, visitar o túmulo', lugar: { area: 'pessoas' }, la: '"Em memória" (ou "Quem se foi"): a ficha da pessoa, "Lembrar de…"' },
  { id: 'agradecer', quero: 'Agradecer a alguém por uma ajuda', lugar: { area: 'pessoas' }, la: 'a ficha da pessoa, "Conversar": só aparece pelo que ela fez de verdade' },
  { id: 'triste', quero: 'Saber por que ainda estou triste', lugar: { area: 'voce', voce: 'resumo' }, la: 'Eu · Resumo: toque em Felicidade, e veja a Cabeça — o que pesa (o luto que se acalma, um acontecimento recente) e o que ajuda' },
  { id: 'aparencia', quero: 'Mudar a aparência do jogo, as cores', lugar: { area: 'linha', menu: true }, la: 'aqui no Menu, em "O jogo": "Aparência", com as quatro paletas; o som e o tamanho da letra também', chaves: 'tema claro escuro cores som letra maior contraste animacoes acessibilidade' },
  { id: 'profissional', quero: 'Ver as minhas informações profissionais', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora', sub: 'emprego' }, la: 'o ofício, a situação agora; a trajetória em Currículo' },
  // REWORK 9.6 · UX-09/10: as divisões novas de Carreira.
  { id: 'concurso', quero: 'Prestar concurso, entrar na política', lugar: { area: 'caminhos', divisao: 'publica', sub: 'concursos' }, la: 'os editais abertos, o preparo, a política, as carreiras de farda' },
  { id: 'carreira_esporte', quero: 'Seguir carreira no esporte ou na arte', lugar: { area: 'caminhos', divisao: 'outros', sub: 'esporte' }, la: 'as peneiras, as seletivas, a banda, o grupo — e como cada caminho começa', chaves: 'selecao convocacao convocado copa do mundo mundial olimpiada olimpiadas jogos olimpicos medalha futebol feminino atleta jogador jogadora transferencia mudar de clube trocar de clube proposta contrato' },
  { id: 'submundo', quero: 'Entrar para o crime, ver o processo e os antecedentes', lugar: { area: 'caminhos', divisao: 'submundo' }, la: 'Carreira · Submundo: a situação, os contatos, o risco, o processo e a ficha', chaves: 'crime ilegal esquema por fora policia processo prisao antecedentes advogado submundo bicho jogo do bicho banca apontador bicheiro banqueiro traficante trafico boca estelionato estelionatario golpe golpista agiota agiotagem assalto assaltante ladrao roubo furto contrabando faccao ficha criminal tornozeleira cadeia preso pena regime', tipo: 'fazer' },
  { id: 'boletim', quero: 'Ver o meu boletim, as minhas notas', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'desenvolvimento' }, la: 'o boletim: as matérias, a nota, a frequência' },
  // VIDA 26.1 — esportes, e-sports, pistas, o depois da competição, o corpo, os caminhos de carreira (cada um com o lugar real).
  { id: 'caminhos_carreira', quero: 'Explorar caminhos de carreira: do hobby ao profissional', lugar: { area: 'caminhos', divisao: 'guia' }, la: 'Carreira · Caminhos de carreira: cada esporte, jogo, as pistas e as profissões — como começa, as etapas, o depois', chaves: 'carreira trajetoria caminho profissao futuro sonho virar ser jogador atleta lutador piloto profissional explorar possibilidades', tipo: 'ver' },
  { id: 'base_esporte', quero: 'Fazer uma peneira ou seletiva, entrar numa base', lugar: { area: 'caminhos', divisao: 'outros', sub: 'esporte' }, la: 'Carreira · Esporte, arte e fé: "Esporte" — pedir um teste num clube, o convite, a base', chaves: 'peneira seletiva base escolinha clube teste categoria sub futebol futsal basquete volei tenis natacao atletismo luta lutas arte marcial muay thai jiu jitsu judo boxe karate mma futebol feminino', tipo: 'fazer' },
  { id: 'formacao_atleta', quero: 'Ver a minha formação de atleta e os meus atributos', lugar: { area: 'caminhos', divisao: 'outros', sub: 'esporte' }, la: 'na base: a formação ano a ano, a leitura da comissão (capacidade, potencial, prontidão) e a ficha; no profissional, em Trabalho', chaves: 'formacao base categoria avaliacao comissao potencial prontidao atributo ficha atleta jogador', tipo: 'ver' },
  { id: 'esports', quero: 'Competir em e-sports (CS, VALORANT, LoL, Fortnite...)', lugar: { area: 'caminhos', divisao: 'outros', sub: 'pistas' }, la: 'Carreira · Esporte, arte e fé: "E-sports" — escolher o jogo, treinar a sério, peneiras, equipes', chaves: 'esports e-sports counter strike cs csgo cs2 valorant lol league of legends fortnite r6 rainbow six siege rocket league videogame competitivo gamer equipe campeonato', tipo: 'fazer' },
  { id: 'kart', quero: 'Correr de kart, tentar chegar à Fórmula 1', lugar: { area: 'caminhos', divisao: 'outros', sub: 'pistas' }, la: 'Carreira · Esporte, arte e fé: "Automobilismo" — o kart, as categorias de fórmula, a F1', chaves: 'kart automobilismo formula f1 f2 f3 f4 piloto corrida carro pista', tipo: 'fazer' },
  { id: 'pos_carreira', quero: 'Depois de competir: treinador, analista, comentarista', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades' }, la: '"Depois de competir": as portas que a sua carreira abriu (aparece para quem encerrou uma carreira esportiva ou de e-sports)', chaves: 'treinador tecnico auxiliar comentarista analista professor preparador dirigente gerente caster narrador streamer aposentar aposentadoria pos carreira', tipo: 'fazer' },
  { id: 'estilo_luta', quero: 'Escolher o estilo de luta (Muay Thai, boxe, jiu-jitsu, judô...)', lugar: { area: 'tempo', aba: 'corpo' }, la: 'Semana · Corpo e mente: a luta — o estilo, a faixa e o que falta para a próxima; trocar de estilo (a técnica de cada um fica guardada)', chaves: 'estilo luta lutas arte marcial muay thai boxe jiu jitsu judo karate taekwondo mma faixa graduacao', tipo: 'fazer' },
  { id: 'videogame', quero: 'Jogar videogame por diversão', lugar: { area: 'tempo', aba: 'atividades' }, la: '"Jogar videogame" — o hobby (e, se quiser, a porta para os e-sports)', chaves: 'videogame jogo jogar console pc gamer playstation xbox', tipo: 'fazer' },
  { id: 'corpo_capacidades', quero: 'Ver o meu corpo e as capacidades físicas', lugar: { area: 'voce', voce: 'aparencia' }, la: 'Eu · Aparência · Corpo: a condição atual, as capacidades (força, velocidade...), a evolução, o objetivo, a constituição', chaves: 'corpo forca velocidade capacidade fisica musculo gordura peso altura treino academia condicionamento', tipo: 'ver' },
  // VIDA 52 · menus — o que chegou da VIDA 40 em diante (a torcida, o clube, o banco, o dono, a política, a vida pessoal).
  { id: 'temporada', quero: 'Jogar os jogos que decidem a temporada (atleta)', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora' }, la: '"A temporada": os cinco jogos da liga que decidem (o clássico, a reta final), a copa fase a fase contra o adversário de verdade', chaves: 'jogo jogos decisivo final classico copa campeonato temporada partida rodada tabela atleta jogador' },
  { id: 'tecnico', quero: 'Ser técnico: escalar, o plano do jogo, a diretoria', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora' }, la: 'o banco: a prancheta, os cinco jogos que decidem, o intervalo, a diretoria — para quem é técnico (o caminho, em Caminhos de carreira)', chaves: 'tecnico treinador banco escalar tatica prancheta comissao intervalo' },
  { id: 'dono_clube', quero: 'Comprar um clube, fundar um time, montar uma org de e-sports', lugar: { area: 'vida', secao: 'pertences', patrimonio: 'empresas', empresas: 'esporte' }, la: 'Patrimônio · Empresas · "Esporte": os seus clubes e times, comprar ou fundar, a org de e-sports — a mesa do dono, as copas, os patrocínios', chaves: 'dono clube saf comprar fundar time org organizacao esports line gaming house patrocinio estadio' },
  { id: 'socio_clube', quero: 'Virar sócio do clube, chegar ao conselho e à presidência', lugar: { area: 'vida', secao: 'pertences', patrimonio: 'empresas', empresas: 'esporte' }, la: 'Patrimônio · Empresas · "Esporte": o clube de coração — virar sócio, o conselho, a diretoria, a eleição', chaves: 'socio conselho conselheiro presidente clube eleicao chapa mandato' },
  { id: 'torcida', quero: 'Entrar na torcida organizada, ir ao estádio, caravana', lugar: { area: 'tempo', aba: 'clubes', sub: 'torcida' }, la: 'Semana · Torcida e clubes: "A torcida" — o ano da torcida (o momento do clube, as situações), os jogos de verdade, a caravana, o cargo', chaves: 'torcida organizada estadio arquibancada caravana bateria bandeira sede jogo classico' },
  { id: 'arte_carreira', quero: 'Viver da arte: o projeto, o grupo, a turnê', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora' }, la: 'a obra: o projeto em etapas, o grupo, a escada da carreira (para começar: Carreira · Esporte, arte e fé)', chaves: 'arte artista musica banda ator atriz show turne disco livro exposicao diretor de cinema cinema filme direcao dirigir roteirista roteiro produtor produtora cantor cantora novela pintura pintor escritor samba compositor' },
  { id: 'oficio', quero: 'Crescer numa profissão comum (balcão, obra, escritório, volante)', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora', sub: 'emprego' }, la: '"O ofício": as cenas do trabalho, o cliente difícil, o reconhecimento — em cada profissão', chaves: 'oficio profissao comum balcao obra escritorio motorista vendedor garcom cozinheiro caminhao caminhoneiro frete onibus taxista entregador professor' },
  { id: 'empresa', quero: 'Cuidar da minha empresa: o ano, os marcos, a sociedade', lugar: { area: 'vida', secao: 'pertences', patrimonio: 'empresas', empresas: 'minhas' }, la: 'Patrimônio · Empresas: cada empresa em abas (o ano, as contas, a história) — e "Abrir ou comprar"', chaves: 'empresa negocio socio lucro caixa funcionarios dividendos mei cnpj padaria restaurante loja mercado farmacia posto bar fabrica industria transportadora firma patrao dono' },
  { id: 'espiao', quero: 'Trabalhar na inteligência: missões, fontes, cobertura', lugar: { area: 'caminhos', divisao: 'publica', sub: 'concursos' }, la: 'os concursos do serviço de inteligência; as missões, no trabalho de quem entrou', chaves: 'espiao espionagem inteligencia abin agente missao' },
  { id: 'farda', quero: 'Seguir na farda: a unidade, as missões, as medalhas', lugar: { area: 'caminhos', divisao: 'publica', sub: 'concursos' }, la: 'as carreiras de farda (o concurso); a corporação por dentro, no trabalho de quem entrou', chaves: 'farda militar policia exercito bombeiro medalha missao guerra alistamento servico militar quartel soldado marinha aeronautica' },
  { id: 'politica_mandato', quero: 'Fazer campanha, governar, fundar um partido', lugar: { area: 'caminhos', divisao: 'publica', sub: 'politica' }, la: 'a campanha vivida, o mandato por dentro, o partido, a Mesa, o plenário', chaves: 'campanha eleicao candidato partido mandato deputado vereador prefeito governador senador presidente plenario' },
  { id: 'casar', quero: 'Casar, cuidar do casamento ou da união', lugar: { area: 'pessoas' }, la: 'a ficha de quem você ama: as fases da relação, o combinado da casa (quem paga as contas, quem cuida), a crise com as saídas, o pedido, o casamento; depois da separação, a guarda dos filhos', chaves: 'casar casamento noivado alianca uniao divorcio marido esposa separacao separar partilha pensao ciume traicao regime de bens guarda dos filhos crise no casamento terapia de casal contas da casa dividir as contas meio a meio combinado' },
  // VIDA 57 · fases 13 e 14: o filho adulto e o testamento.
  { id: 'testamento', quero: 'Fazer o testamento, decidir a herança', lugar: { area: 'pessoas', pessoas: 'testamento' }, la: 'Pessoas · Testamento (a partir dos 50) — a parte de cada herdeiro em reais, favorecer alguém, deixar para uma causa, a carta; a conversa da herança com os filhos aparece em cima', chaves: 'testamento herdeiro herdeiros deixar bens deserdar cartorio legitima' },
  { id: 'filho_adulto', quero: 'Ajudar um filho adulto: dinheiro, casa, neto, emprego', lugar: { area: 'pessoas' }, la: 'Pessoas: o pedido do filho aparece em cima; na ficha dele, "A vida de…" — o que faz, onde mora, com quem vive e o que ele lembra de você', chaves: 'filho adulto filha adulta ajudar filho emprestar dinheiro ao filho filho voltou para casa cuidar do neto emprego para o filho filho cuida de mim' },
  // VIDA 57 · fases 14 a 16: a rotina do aposentado, a cidade que muda, a comunidade de fé.
  { id: 'rotina_aposentado', quero: 'Encher os dias depois de aposentar', lugar: { area: 'voce', voce: 'resumo' }, la: 'Eu · Resumo: "Os dias de agora" (a partir dos 60, sem trabalho em tempo integral) — a horta, o clube, o bico, a viagem, o neto, de onde vem o dinheiro', chaves: 'rotina do aposentado horta bico hidroginastica baile dias vazios o que fazer aposentado neto com nome' },
  { id: 'valor_imovel', quero: 'Saber por que o imóvel vale o que vale', lugar: { area: 'vida', secao: 'cidade' }, la: 'Dinheiro e lugares · Cidade (e o mapa do celular): "O que é seu" na cidade — o que o bairro fez ao valor (asfalto, metrô, shopping, violência, enchente), o que você fez na cidade e o que ela lembra', chaves: 'valor do imovel bairro valorizou desvalorizou metro asfalto shopping enchente violencia no bairro casa perdeu valor voltar a cidade natal' },
  // VIDA 57 · fases 18 e 19: o modo rápido e o link da vida.
  { id: 'modo_rapido', quero: 'Jogar mais depressa: andar sozinho até a próxima decisão que pesa', lugar: { area: 'linha' }, la: 'No fim de qualquer página, junto de "Viver mais um ano": o modo rápido (anda sozinho, para no que pesa, resume o trecho em três linhas; dá para sair quando quiser)', chaves: 'modo rapido rapida acelerar pular anos avancar sozinho automatico depressa vida curta quinze minutos passar o tempo' },
  { id: 'compartilhar_vida', quero: 'Mandar a minha vida para alguém; o desafio da semana', lugar: { area: 'linha' }, la: 'Na tela final da vida: o link (o resumo vai dentro do endereço, só para ler). O desafio da semana fica na tela inicial: todo mundo nasce igual, com um objetivo', chaves: 'compartilhar link mandar enviar mostrar vida amigo desafio da semana semanal objetivo copiar endereco' },
  { id: 'comunidade_fe', quero: 'Frequentar a igreja, o templo, o terreiro; fazer promessa', lugar: { area: 'voce', voce: 'resumo' }, la: 'Eu · Resumo: "A comunidade" — o seu lugar nela, a gente de lá, a promessa com prazo, o serviço, a cobrança', chaves: 'promessa voto pagar promessa romaria peregrinacao dizimo oferta comunidade paroquia culto missa terreiro mesquita sinagoga templo servir pastoral ministerio' },
  { id: 'criar_filho', quero: 'Criar um filho: a escola, os limites, quem ele vira', lugar: { area: 'pessoas' }, la: 'a ficha do filho: "A criação" — as fases, as conversas, o que fica', chaves: 'filho filha criar criacao educar escola limites adolescente' },
  { id: 'faculdade_viva', quero: 'Viver a faculdade: provas, estágio, TCC, república', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'agora' }, la: '"A faculdade": o semestre, as provas, o estágio, o TCC, a formatura', chaves: 'faculdade semestre prova estagio tcc republica formatura calouro' },
  { id: 'velhice', quero: 'Envelhecer bem: a aposentadoria, os netos, a saúde', lugar: { area: 'voce', voce: 'resumo' }, la: 'Eu · Resumo: "A velhice" (a partir dos 55) — o tempo, o corpo, os netos, o que se deixa', chaves: 'velhice idoso aposentadoria netos envelhecer terceira idade inss previdencia aposentar heranca testamento inventario herdeiro legado' },
  { id: 'vicios', quero: 'Parar de fumar, beber menos, largar um vício', lugar: { area: 'tempo', aba: 'corpo' }, la: 'Semana · Corpo e mente: os vícios — o que pesa, tentar parar, a recaída', chaves: 'vicio fumar cigarro beber alcool parar largar dependencia bebida droga drogas maconha cocaina alcoolismo' },
  { id: 'tatuagem', quero: 'Fazer uma tatuagem, pôr piercing ou joias', lugar: { area: 'voce', voce: 'aparencia', aparencia: 'tatuagens' }, la: 'Eu · Aparência: tatuagens (projetos e estúdios), piercings, joias', chaves: 'tatuagem tatuagens tatuar tattoo tatoo piercing brinco joia anel corrente' },
  { id: 'clube_tiro', quero: 'Clube de tiro, caça, arma legal', lugar: { area: 'tempo', aba: 'clubes', sub: 'tiro' }, la: 'Semana · Torcida e clubes: o clube de tiro e a caça (as armas legais, em Dinheiro e lugares · Compras)', chaves: 'tiro arma caca clube de tiro cr atirador pistola espingarda' },
  { id: 'ajudar_cidade', quero: 'Ajudar a cidade: voluntariado, doação, causa', lugar: { area: 'tempo', aba: 'gente', sub: 'ajudar' }, la: 'Semana · Sair e ver gente · Ajudar a cidade (a partir dos 16)', chaves: 'voluntario voluntariado doar doacao caridade causa comunidade' },
  // VIDA 52 · auditoria dos menus: o que já existia em alguma tela e não tinha entrada.
  { id: 'cnh', quero: 'Tirar a carteira de motorista', lugar: { area: 'vida', secao: 'compras', segmento: 'veiculos' }, la: 'Dinheiro e lugares · Compras · Veículos: a autoescola (a matrícula, a prova teórica, a prática)', chaves: 'cnh carteira motorista habilitacao autoescola dirigir prova' },
  { id: 'pet', quero: 'Ter um bicho: adotar, comprar, cuidar', lugar: { area: 'vida', secao: 'compras', segmento: 'servicos' }, la: 'Dinheiro e lugares · Compras · Serviços e bichos: a adoção e as lojas de animais (o cuidado, em Pessoas)', chaves: 'pet cachorro gato bicho animal adotar estimacao' },
  { id: 'adotar_crianca', quero: 'Adotar uma criança', lugar: { area: 'pessoas' }, la: 'em Pessoas: o pedido de adoção (sozinho, ou com quem você vive, na ficha dela: "Decisões")', chaves: 'adotar adocao crianca filho' },
  { id: 'religiao', quero: 'Seguir a fé: frequentar, servir, a vida religiosa', lugar: { area: 'caminhos', divisao: 'outros', sub: 'fe' }, la: 'Carreira · Esporte, arte e fé: "Vida religiosa" (a partir dos 14); a crença, em Eu · Resumo', chaves: 'religiao fe igreja templo padre pastor freira terreiro sacerdote missa culto promessa romaria comunidade dizimo oracao rezar centro espirita sinagoga mesquita candomble umbanda evangelico catolico' },
  { id: 'colecao', quero: 'Colecionar: arte, relógios, vinhos, carros clássicos', lugar: { area: 'vida', secao: 'pertences' }, la: 'Patrimônio: a coleção (avaliar, vender, emprestar); comprar, em Compras · Luxo e coleção', chaves: 'colecao colecionar arte relogio vinho antiguidade leilao classico' },
  { id: 'investir', quero: 'Investir, pegar um empréstimo, financiar', lugar: { area: 'vida', secao: 'compras', segmento: 'servicos' }, la: 'Dinheiro e lugares · Compras · Serviços e bichos: o banco — aplicar, empréstimo, financiamento', chaves: 'investir aplicar banco emprestimo financiamento juros poupanca acoes' },
  { id: 'plano_saude', quero: 'Contratar um plano de saúde', lugar: { area: 'vida', secao: 'dinheiro', sub: 'contas' }, la: 'Dinheiro e lugares · Dinheiro · As contas: o plano de saúde (o custo do mês, quem entra)', chaves: 'plano de saude convenio medico sus fila hospital publico' },
  { id: 'processar', quero: 'Processar alguém, acompanhar um processo', lugar: { area: 'vida', secao: 'dinheiro' }, la: 'Dinheiro e lugares · Dinheiro: "Na Justiça" — as causas cíveis, trabalhistas, de consumo, as multas', chaves: 'processo processar justica advogado causa trabalhista multa indenizacao' },
  { id: 'pedir_aumento', quero: 'Pedir aumento, promoção — ou pedir demissão', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora', sub: 'dia' }, la: '"No dia a dia do trabalho": pedir aumento, a promoção, sair do emprego', chaves: 'aumento promocao salario demissao demitir sair do emprego chefe' },
  { id: 'trancar', quero: 'Trancar ou largar a faculdade, o curso', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'agora' }, la: 'a formação de agora: trancar, destrancar, abandonar (com o que muda, dito antes)', chaves: 'trancar trancamento largar abandonar faculdade curso parar de estudar' },
  { id: 'bico', quero: 'Fazer um bico, uma renda por fora', lugar: { area: 'tempo', aba: 'atividades' }, la: 'Semana · Hobbies: "Fazer um bico" (a partir dos 14) e o dinheiro por fora', chaves: 'bico extra renda por fora freela freelance mei' },
  { id: 'passear', quero: 'Passear: parque, praia, um programa', lugar: { area: 'tempo', aba: 'atividades' }, la: 'Semana · Hobbies: os passeios (e com quem ir, em Sair e ver gente)', chaves: 'passear passeio parque praia programa domingo' },
  { id: 'carta', quero: 'Escrever uma carta, mandar um presente', lugar: { area: 'tempo', aba: 'gente' }, la: 'Semana · Sair e ver gente: cartas e presentes (o presente, também na ficha da pessoa)', chaves: 'carta presente presentear escrever lembranca' },
  { id: 'trajeto', quero: 'Mudar o jeito de ir ao trabalho ou à escola', lugar: { area: 'tempo', aba: 'semana' }, la: 'Semana · Agenda: "O trajeto de todo dia" — a pé, de bicicleta, de ônibus, de carro', chaves: 'trajeto transporte onibus metro bicicleta ir ao trabalho deslocamento' },
  { id: 'mobiliar', quero: 'Mobiliar e decorar a casa, reformar', lugar: { area: 'vida', secao: 'casa', sub: 'dentro' }, la: 'Dinheiro e lugares · Casa: os cômodos e o que há neles (os móveis, nas lojas de Compras · Casa)', chaves: 'moveis mobiliar decorar decoracao reforma comodo sala quarto' },
  { id: 'cavalo', quero: 'Montar a cavalo, rodeio, vaquejada, ter um haras', lugar: { area: 'vida', secao: 'campo' }, la: 'Dinheiro e lugares · Campo: a montaria, as provas, o haras (com uma propriedade no campo)', chaves: 'cavalo montaria rodeio vaquejada haras hipismo peao' },
  { id: 'gostos', quero: 'Ir a shows e exposições, ver o que eu gosto', lugar: { area: 'voce', voce: 'gostos' }, la: 'Eu · Gostos e cultura: o que você ouve e gosta; shows, exposições, obras', chaves: 'show exposicao museu musica cultura gosto teatro cinema' },
  { id: 'objetivo', quero: 'Definir um objetivo de vida', lugar: { area: 'voce', voce: 'objetivos' }, la: 'Eu · Objetivos: as metas escolhidas, o quanto falta, o reconhecimento (a partir dos 12)', chaves: 'objetivo meta sonho plano de vida' },
  // VIDA 57 · fase 3: os sistemas que a busca não achava pelo nome que o jogador usa.
  { id: 'agencia', quero: 'Ser agente de jogadores, cuidar da agência', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades', explorar: 'negocio' }, la: 'Abrir: Carreira · Trabalho · Procurar trabalho, em Negócio próprio (a partir dos 21, para quem não joga mais). Aberta, a agência fica em Agora: a licença, a carteira, as negociações, a sede', chaves: 'agente agencia empresario de jogador empresario de atletas agenciar carteira comissao licenca fifa representar' },
  { id: 'fama', quero: 'Ver a minha fama, os convites e os patrocínios', lugar: { area: 'voce', voce: 'mundo' }, la: 'Eu · No mundo: até onde o seu nome chega. Quando ele começa a circular, aparece a aba Fama: de onde o nome vem, a imagem, a agenda de convites e o que a fama pagou', chaves: 'fama famoso famosa nome conhecido patrocinio patrocinador publicidade marca contrato de imagem convite entrevista paparazzi celebridade' },
  { id: 'comprar', quero: 'Comprar alguma coisa (casa, roupa, eletrônico, móvel)', lugar: { area: 'vida', secao: 'compras' }, la: 'Dinheiro e lugares · Compras: as lojas, com busca — geladeira, sofá, televisão, celular, computador, roupa', chaves: 'comprar loja geladeira fogao sofa cama tv televisao computador notebook roupa tenis sapato movel eletrodomestico eletronico shopping mercado', tipo: 'fazer' },
  { id: 'garagem', quero: 'Ver a minha garagem, cuidar dos veículos', lugar: { area: 'vida', secao: 'pertences', patrimonio: 'garagem' }, la: 'Dinheiro e lugares · Patrimônio · Garagem: cada veículo, o estado, a personalização, vender', chaves: 'garagem veiculo veiculos carro moto revisao conserto vender carro seguro ipva oficina' },
  // VIDA 57 · fase 6: a estrada (o caminhão e o ônibus como ferramenta de trabalho).
  // VIDA 70
  { id: 'dividir_casa', quero: 'Dividir a casa com amigos', lugar: { area: 'vida', secao: 'casa' }, la: 'Dinheiro e lugares · Casa · Quem divide (a partir dos 18, em república ou aluguel com quarto sobrando): chamar gente, as contas, a louça e as conversas', chaves: 'república dividir aluguel quarto amigos morar colega', tipo: 'fazer' },
  { id: 'funcionarios', quero: 'Contratar gente para a casa', lugar: { area: 'vida', secao: 'casa' }, la: 'Dinheiro e lugares · Casa · Quem trabalha aqui: quem você emprega, quanto custa por mês, como anda', chaves: 'empregada motorista jardineiro cozinheira segurança funcionario padrao de vida', tipo: 'fazer' },
  { id: 'grande_viagem', quero: 'Fazer uma grande viagem', lugar: { area: 'vida', secao: 'viagens', sub: 'grande' }, la: 'Dinheiro e lugares · Viagens · A grande viagem: vários países num ano só, com rota e gente junto', chaves: 'volta ao mundo mochilao ano sabatico motorhome estrada', tipo: 'fazer' },
  { id: 'turma', quero: 'Sair com a turma, tocar no festival, namorar na adolescência', lugar: { area: 'tempo', aba: 'atividades' }, la: 'Semana · Hobbies · A turma (dos 13 aos 17 anos): os amigos, a hora de voltar, o festival', chaves: 'adolescencia adolescente banda castigo primeiro amor paquera festa formatura', tipo: 'fazer' },
  { id: 'intercambio', quero: 'Fazer intercâmbio, passar um ano na casa de uma família de fora', lugar: { area: 'caminhos', divisao: 'estudos', parte: 'oportunidades' }, la: 'Carreira · Formação · Oportunidades: "Um ano fora" (dos 15 aos 17 na escola, ou na faculdade até os 28). O de um filho fica na ficha dele', chaves: 'exterior ano fora familia anfitria outra lingua folheto', tipo: 'fazer' },
  { id: 'brincar', quero: 'Brincar com a turma da rua', lugar: { area: 'tempo', aba: 'atividades' }, la: 'Semana · Hobbies · Brincar (dos 3 aos 12 anos): a turma, o clubinho, as figurinhas', chaves: 'infancia clubinho figurinhas amigo imaginario crianca', tipo: 'fazer' },
  { id: 'oficina', quero: 'Inventar alguma coisa, ter uma oficina', lugar: { area: 'tempo', aba: 'atividades', sub: 'oficina' }, la: 'Semana · Hobbies · A oficina (a partir dos 18): um incômodo da sua casa vira projeto, prova, patente e mercado', chaves: 'inventor invencao inventar patente prototipo oficina', tipo: 'fazer' },
  { id: 'festa', quero: 'Organizar uma festa', lugar: { area: 'pessoas' }, la: 'Pessoas · Festas: o motivo, os convidados, as mesas e o dia', chaves: 'festa casamento aniversario convidados debutante bodas', tipo: 'fazer' },
  { id: 'duas_casas', quero: 'Combinar a semana dos filhos com o ex', lugar: { area: 'pessoas', pessoas: 'casas' }, la: 'Pessoas · Duas casas: onde cada um dorme, a pensão, as datas e a Justiça', chaves: 'guarda pensao separacao divorcio ex enteado juiz visita semana filhos duas casas', tipo: 'fazer' },
  { id: 'album_familia', quero: 'Ver a árvore e o álbum da família', lugar: { area: 'pessoas' }, la: 'Pessoas · Álbum da família: a árvore, os objetos, as fotos e as vidas de antes', chaves: 'arvore genealogica album fotos antepassados linhagem', tipo: 'ver' },
  { id: 'origem', quero: 'Procurar a minha origem', lugar: { area: 'pessoas' }, la: 'Pessoas · A sua origem: a pergunta em casa, os papéis, o exame de DNA e o encontro', chaves: 'adocao adotado dna pais biologicos meio-irmao', tipo: 'fazer' },
  { id: 'lista_vida', quero: 'Escrever a lista antes de morrer', lugar: { area: 'voce', voce: 'objetivos' }, la: 'Eu · Objetivos · Antes de morrer (a partir dos 60, ou com doença grave)', chaves: 'lista desejos bucket velhice', tipo: 'fazer' },
  { id: 'autobiografia', quero: 'Escrever a minha autobiografia', lugar: { area: 'linha', historia: 'agora' }, la: 'Hoje · Diário · A sua história (a partir dos 60): os capítulos, os nomes e a editora', chaves: 'livro memorias escrever publicar', tipo: 'fazer' },
  { id: 'memoria', quero: 'Cuidar da memória que falha', lugar: { area: 'voce', voce: 'saude' }, la: 'Eu · Saúde, ou a ficha da pessoa: o que decidir cedo e o que ajuda a lembrar. Dá para desligar no Menu', chaves: 'esquecer alzheimer demencia memoria', tipo: 'acompanhar' },
  { id: 'detetive', quero: 'Trabalhar como detetive', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades', explorar: 'vagas' }, la: 'Começar: Carreira · Estudos (o curso de investigador particular) e Procurar trabalho. Os casos ficam em Carreira · Trabalho', chaves: 'investigador particular casos pistas crime agencia equipe', tipo: 'fazer' },
  { id: 'arqueologia', quero: 'Trabalhar com arqueologia', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades', explorar: 'vagas' }, la: 'Começar: Carreira · Estudos (o curso de Arqueologia ou o de História) e Procurar trabalho. As expedições ficam em Carreira · Trabalho', chaves: 'arqueologo escavacao expedicao sitio museu historia', tipo: 'fazer' },
  { id: 'reality', quero: 'Entrar num reality show', lugar: { area: 'caminhos', divisao: 'outros', sub: 'arte' }, la: 'Carreira · Esporte, arte e fé · Arte: a inscrição, a casa, as provas e a votação', chaves: 'reality big brother televisao fama confinamento', tipo: 'fazer' },
  { id: 'estrada', quero: 'Trabalhar com caminhão, van ou ônibus próprio', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades', explorar: 'negocio' }, la: 'Começar: Carreira · Trabalho · Procurar trabalho, em Negócio próprio. Quem já vive da estrada a encontra em Agora: o veículo de trabalho, a habilitação C, D e E, o frete com a conta antes, a revisão', chaves: 'estrada caminhao caminhoneiro carreta truck toco frete carga onibus van micro-onibus fretamento transporte escolar excursao categoria c d e habilitacao de caminhao pedagio diesel tacografo boleia', tipo: 'fazer' },
  // VIDA 66: comprar um caminhão só para ter.
  { id: 'caminhoes', quero: 'Comprar um caminhão ou um ônibus', lugar: { area: 'vida', secao: 'compras', segmento: 'veiculos' }, la: 'Dinheiro e lugares · Compras · Veículos: Caminhões e ônibus. O que você compra fica em Patrimônio · Garagem', chaves: 'comprar caminhao onibus van carreta truck toco micro-onibus garagem colecao', tipo: 'fazer' },
  { id: 'patrimonio', quero: 'Ver tudo o que é meu e quanto vale', lugar: { area: 'vida', secao: 'dinheiro' }, la: 'Dinheiro e lugares · Dinheiro: "De onde vem o patrimônio" — cada parte, as dívidas e o que anda ao lado sem ser seu', chaves: 'patrimonio quanto tenho bens fortuna riqueza divida negativado nome sujo dividas imovel imoveis heranca', tipo: 'ver' },
  { id: 'aposentadoria', quero: 'Me aposentar: quanto falta', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'historico' }, la: 'Carreira · Trabalho · Minha carreira, em "Por onde você passou": quanto falta de idade e de contribuição, e o pedido quando chegar a hora', chaves: 'aposentar aposentadoria aposentado aposentar-se pensao inss previdencia contribuicao tempo de servico reserva', tipo: 'acompanhar' },
  { id: 'astronauta', quero: 'Ser astronauta, entrar no programa espacial', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'oportunidades' }, la: 'Carreira · Trabalho · Procurar trabalho: "Astronauta" — a seleção (país com programa espacial, idade, a Força Aérea ou o diploma certo); o que falta aparece no painel "O que falta"', chaves: 'astronauta espaco espacial nasa foguete missao cosmonauta' },
  { id: 'carnaval', quero: 'Sair na escola de samba, o carnaval', lugar: { area: 'tempo', aba: 'clubes', sub: 'samba' }, la: 'Semana · Torcida e clubes: "A escola de samba" — a ala, a bateria, o enredo, o desfile, a apuração (o convite vem do bairro, a partir dos 16)', chaves: 'samba escola de samba carnaval desfile bateria ala enredo passista porta bandeira mestre sala sambodromo' },
  { id: 'sindicato', quero: 'Entrar no sindicato, fazer greve, a campanha salarial', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora', sub: 'emprego' }, la: 'Carreira · Trabalho: "O sindicato" (para quem tem carteira assinada ou é servidor) — filiar-se, a chapa, a campanha, a greve', chaves: 'sindicato greve sindicalista filiar assembleia campanha salarial dissidio delegado sindical' },
  { id: 'reitoria', quero: 'Subir na universidade: chefe de departamento, reitor', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora', sub: 'dia' }, la: 'Carreira · Trabalho: "A universidade" (para o professor universitário concursado) — a escada, a consulta, o conselho', chaves: 'reitor reitoria reitora universidade departamento pro reitor diretor de unidade campus' },
  { id: 'hospital_direcao', quero: 'Dirigir um hospital', lugar: { area: 'caminhos', divisao: 'trabalho', parte: 'agora', sub: 'dia' }, la: 'Carreira · Trabalho: "A direção do hospital" (médico ou enfermagem, com anos de casa) — chefe de serviço, diretor clínico, técnico, geral', chaves: 'hospital direcao diretor de hospital diretor clinico diretor tecnico diretor geral chefe de servico uti leitos acreditacao' },
  { id: 'justica', quero: 'Ser juiz, promotor, defensor ou delegado', lugar: { area: 'caminhos', divisao: 'publica' }, la: 'Carreira · Vida pública: os concursos da Justiça e da polícia (o diploma de Direito, a prática, a idade); o gabinete, no trabalho de quem entrou', chaves: 'juiz juiza promotor promotora defensor delegado desembargador magistratura ministerio publico tribunal forum justica' },
  { id: 'cidade', quero: 'Ver a minha cidade e o meu bairro', lugar: { area: 'vida', secao: 'cidade' }, la: 'Dinheiro e lugares · Cidade: o lugar onde você mora, o bairro, o custo, o que há por perto — e mudar', chaves: 'cidade bairro vizinhanca mapa rua prefeitura', tipo: 'ver' },
  { id: 'cartao', quero: 'Compartilhar a minha vida, o cartão da vida', lugar: { area: 'linha', historia: 'biografia' }, la: 'no fim da vida: a tela final tem o Cartão da Vida (uma imagem para mandar); antes disso, a Biografia', chaves: 'compartilhar cartao da vida mandar enviar imagem print amigo desafio link', tipo: 'ver' },
  { id: 'salvar', quero: 'Salvar o jogo, trocar de vida', lugar: { area: 'linha', menu: true }, la: 'o jogo grava sozinho, no aparelho; aqui no Menu, "Exportar esta vida" guarda uma cópia, e os três espaços de vida ficam na tela inicial ("Voltar ao início")', chaves: 'salvar save gravar espaco slot carregar backup copia de seguranca outra vida', tipo: 'ver' }
];

/** O que a intenção é: fazer algo, ver uma informação, acompanhar um problema (dito ou deduzido do verbo). */
export function tipoDaIntencao(x: Intencao): 'fazer' | 'ver' | 'acompanhar' {
  if (x.tipo) return x.tipo;
  return /^(Ver|Saber|Consultar|Entender|Onde)/.test(x.quero) ? 'ver' : /^Acompanhar/.test(x.quero) ? 'acompanhar' : 'fazer';
}

/** Sem acento, minúsculo, sem hífen (Counter-Strike = counter strike = counterstrike). */
export const normalizarBusca = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-_./]/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * VIDA 26.1 — palavras que querem dizer a mesma coisa na busca (o jogador escreve como fala). Cada palavra buscada vale
 * também pelas suas equivalentes; nada aqui leva a lugar que a intenção não declara.
 */
const SINONIMOS: Record<string, string[]> = {
  namorar: ['namoro', 'romance', 'paquera', 'conhecer alguem'], paquera: ['namoro'], romance: ['namoro'], crush: ['namoro', 'romance'],
  dinheiro: ['salario', 'conta', 'gasto', 'ganho', 'mes'], grana: ['dinheiro', 'salario'], financas: ['dinheiro'], investir: ['patrimonio', 'aplicacoes'],
  faculdade: ['universidade', 'graduacao'], universidade: ['faculdade', 'graduacao'], escola: ['estudar', 'boletim'], estudar: ['escola', 'faculdade', 'curso'],
  futebol: ['bola', 'peneira', 'base'], bola: ['futebol'], soccer: ['futebol'],
  cs: ['counter strike'], counterstrike: ['counter strike'], csgo: ['counter strike'], valorant: ['esports'], lol: ['league of legends'], fortnite: ['esports'],
  muay: ['luta', 'lutas', 'arte marcial'], thai: ['luta', 'lutas'], muaythai: ['luta', 'lutas', 'arte marcial'], luta: ['lutas', 'arte marcial'], lutador: ['luta', 'lutas'],
  boxe: ['luta', 'lutas'], judo: ['luta', 'lutas'], jiujitsu: ['luta', 'lutas'], karate: ['luta', 'lutas'], mma: ['luta', 'lutas'],
  emprego: ['trabalho', 'vaga'], trabalhar: ['trabalho', 'emprego'], profissao: ['carreira', 'trabalho'], carreira: ['trajetoria', 'profissao'],
  atleta: ['esporte', 'carreira'], jogador: ['atleta', 'esporte', 'peneira'], gamer: ['videogame', 'esports'], jogo: ['videogame'], game: ['videogame', 'esports'],
  piloto: ['kart', 'formula'], f1: ['formula'], corrida: ['kart', 'correr'],
  mae: ['familia'], pai: ['familia'], filho: ['familia', 'filhos'], amigo: ['amizade'],
  morar: ['casa', 'moro'], apartamento: ['casa'], mudar: ['mudar de cidade'], viagem: ['viajar'],
  carro: ['veiculo', 'moto'], moto: ['carro', 'veiculo'], celular: ['redes', 'instagram'], instagram: ['redes'],
  doente: ['saude', 'medico'], hospital: ['saude', 'medico'], academia: ['condicionamento', 'treinar', 'fisico'], musculo: ['corpo'],
  treinador: ['tecnico', 'depois de competir'], comentarista: ['depois de competir'], aposentar: ['depois de competir', 'aposentadoria']
};

const prefixoComum = (a: string, b: string) => { let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++; return k; };
/** Uma letra a mais, a menos ou trocada (o erro de digitação), só em palavras de 5+ letras. */
function quase(a: string, b: string): boolean {
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, erros = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++erros > 1) return false;
    if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
  }
  return erros + (a.length - i) + (b.length - j) <= 1;
}
/** A palavra (ou uma equivalente) está no texto: inteira, no texto colado ou pelo radical (5+ letras em comum). */
function bate(w: string, texto: string): boolean {
  const colado = texto.replace(/ /g, '');
  const cands = [w, ...(SINONIMOS[w] ?? [])];
  const palavras = texto.split(' ');
  return cands.some(c => texto.includes(c) || (c.length >= 3 && colado.includes(c.replace(/ /g, '')))) ||
    palavras.some(t => (w.length >= 5 && t.length >= 5 && prefixoComum(w, t) >= Math.min(w.length, t.length, 6) - 1 && prefixoComum(w, t) >= 5));
}
/**
 * A pontuação de um item na busca: TODA palavra buscada precisa bater em algum campo; o campo pesa (o pedido > as
 * palavras-chave > o destino > a explicação). 0 = não é resultado. Usada também pelas trajetórias da central.
 */
export function pontuarBusca(busca: string, campos: [texto: string, peso: number][]): number {
  const palavras = normalizarBusca(busca).split(' ').filter(Boolean);
  if (!palavras.length) return 0;
  const cs = campos.map(([t, p]) => [normalizarBusca(t), p] as const);
  let total = 0;
  for (const w of palavras) {
    // VIDA 55: a palavra só parecida (um erro de digitação) vale metade: "banca" achava "dança" antes do bicho.
    // VIDA 57: a palavra inteira vale mais que a de mesmo radical ("missa" achava "missão" antes da igreja; "partilha", "partido").
    const melhor = Math.max(0, ...cs.map(([t, p]) => (bate(w, t) ? p + (t.split(/[^a-z0-9]+/).includes(w) ? 1.5 : 0) : t.split(' ').some(x => quase(w, x)) ? p / 2 : 0)));
    if (!melhor) return 0;
    total += melhor;
  }
  return total;
}

/**
 * REWORK 10.5 · UX-20 — a busca de "onde fica": todas as palavras precisam aparecer (no que se quer, nas palavras-chave,
 * no "lá" ou no destino), e o que bate no PEDIDO vem antes do que só bate na explicação. VIDA 26.1: com sinônimos,
 * variação de escrita, radical comum e um erro de digitação (`pontuarBusca`); sem repetir resultado.
 */
export function buscarIntencoes(busca: string, corrigida = false): Intencao[] {
  if (!normalizarBusca(busca)) return MAPA_DE_INTENCOES;
  const pontos = (x: Intencao) => {
    const p = pontuarBusca(busca, [[x.quero, 4], [x.chaves ?? '', 3], [rotuloDoLugar(x.lugar), 1.5], [x.la, 1]]);
    return p ? p + (tipoDaIntencao(x) === 'fazer' ? 0.2 : 0) : 0;
  };
  const certas = MAPA_DE_INTENCOES.map(x => ({ x, p: pontos(x) })).filter(y => y.p > 0).sort((a, b) => b.p - a.p).map(y => y.x);
  if (certas.length || corrigida) return certas;
  // VIDA 55: nada com a palavra como foi escrita: procura com a mais próxima.
  const c = corrigirBusca55(busca, MAPA_DE_INTENCOES.flatMap(x => [x.quero, x.chaves ?? '', rotuloDoLugar(x.lugar)]));
  return c ? buscarIntencoes(c, true) : certas;
}
