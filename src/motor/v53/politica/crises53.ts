/**
 * VIDA 53 · AS CRISES DO MANDATO. Antes eram três para o vereador e o deputado (o aliado, a votação, o pedido) e cinco
 * para o prefeito, sorteadas sem memória: a mesma crise voltava com o mesmo texto. Agora cada tipo pertence a uma
 * família de respostas (gestão, aliado, votação, pedido) e traz o seu título, o seu texto e o seu desfecho; o sorteio
 * passa pela memória única (`v53/vistos53`).
 *
 * As do governador e do presidente continuam em `dados/presidencia129.ts` (têm cena própria).
 */

export type FamiliaCrise53 = 'gestao' | 'aliado' | 'votacao' | 'pedido';

export interface TipoCrise53 {
  familia: FamiliaCrise53;
  titulo: string;
  texto: string;
  /** Como a crise é lembrada depois ("a greve dos professores"). */
  nome: string;
  /** Para a família gestão: o desfecho quando dá certo e quando não dá, por resposta. */
  fim?: { frente: [string, string]; tecnica: [string, string] };
  /** Só para quem governa (prefeito) ou só para quem legisla. Ausente: os dois. */
  so?: 'executivo' | 'legislativo';
}

export const TIPOS_CRISE53: Record<string, TipoCrise53> = {
  /* ------------------------------------------------ gestão (quem governa a cidade) */
  chuva: {
    familia: 'gestao', so: 'executivo', titulo: 'A chuva', nome: 'a chuva que alagou os bairros',
    texto: 'Uma chuva de uma noite derrubou uma barreira e alagou três bairros. Tem gente dormindo na escola.',
    fim: { frente: ['As famílias voltaram para casa em uma semana; a barreira foi refeita.', 'O abrigo na escola durou um mês.'], tecnica: ['O plano de contenção das encostas virou obra no orçamento.', 'O plano ficou no papel.'] }
  },
  greve: {
    familia: 'gestao', so: 'executivo', titulo: 'A greve', nome: 'a greve dos professores',
    texto: 'Os professores entraram em greve: o reajuste prometido não veio.',
    fim: { frente: ['A greve acabou num acordo costurado por você, na mesa com o sindicato.', 'A greve continuou depois que as câmeras saíram.'], tecnica: ['Com os números na mesa, o reajuste saiu parcelado e as aulas voltaram.', 'Os números não convenceram o sindicato; a greve seguiu.'] }
  },
  verba: {
    familia: 'gestao', so: 'executivo', titulo: 'O dinheiro que não fecha', nome: 'o dinheiro que não fechava',
    texto: 'A arrecadação caiu e o dinheiro não fecha a folha do fim do ano.',
    fim: { frente: ['A folha fechou: você cortou na própria carne e explicou na rua.', 'A folha atrasou duas semanas.'], tecnica: ['O corte técnico fechou a conta sem atrasar salário.', 'A conta não fechou mesmo assim.'] }
  },
  obra: {
    familia: 'gestao', so: 'executivo', titulo: 'A obra parada', nome: 'a obra parada',
    texto: 'A obra que era a vitrine do mandato parou: a empreiteira sumiu no meio do caminho.',
    fim: { frente: ['A obra recomeçou com outra empresa em três meses.', 'A obra continuou parada.'], tecnica: ['A nova licitação saiu rápida e limpa.', 'A licitação nova empacou.'] }
  },
  posto: {
    familia: 'gestao', so: 'executivo', titulo: 'A fila do posto', nome: 'a fila do posto de saúde',
    texto: 'Um vídeo de uma senhora esperando atendimento no chão do posto de saúde rodou a cidade inteira em uma tarde.',
    fim: { frente: ['Você passou o dia no posto. Em um mês, o horário estendido e dois médicos a mais acabaram com a fila da madrugada.', 'Você foi, ouviu, prometeu. A fila da madrugada continuou.'], tecnica: ['O mutirão de consultas zerou a espera de seis meses. O vídeo virou o "antes" de outro vídeo.', 'O plano de atendimento esbarrou na falta de médico: ninguém quis vir.'] }
  },
  onibus: {
    familia: 'gestao', so: 'executivo', titulo: 'Os ônibus parados', nome: 'a greve dos motoristas de ônibus',
    texto: 'Os motoristas pararam: a empresa de ônibus diz que a tarifa não paga a conta e quer subsídio da prefeitura.',
    fim: { frente: ['Você sentou com a empresa e com o sindicato na mesma sala. Os ônibus voltaram em dois dias.', 'Três dias de cidade parada. Os ônibus voltaram, mas a conta ficou com você.'], tecnica: ['A auditoria nas contas da empresa mostrou o que era verdade e o que não era. O subsídio saiu menor do que pediam.', 'A auditoria demorou e a cidade ficou uma semana a pé.'] }
  },
  lixo: {
    familia: 'gestao', so: 'executivo', titulo: 'O lixo na rua', nome: 'o lixo acumulado nas ruas',
    texto: 'A empresa de coleta de lixo parou de passar: diz que a prefeitura está devendo três meses.',
    fim: { frente: ['Você mandou a frota da prefeitura para a rua enquanto renegociava. Em uma semana a cidade estava limpa.', 'A frota da prefeitura não deu conta. O cheiro ficou na memória da cidade.'], tecnica: ['O contrato novo, com outra empresa, saiu mais barato e com multa por atraso.', 'O contrato emergencial ficou caro — e virou pergunta da oposição.'] }
  },
  agua: {
    familia: 'gestao', so: 'executivo', titulo: 'A torneira seca', nome: 'a falta d\'água',
    texto: 'A seca baixou o reservatório e metade da cidade está com água em dias alternados.',
    fim: { frente: ['Os caminhões-pipa nos bairros altos e a campanha de economia seguraram até a chuva voltar.', 'Os caminhões-pipa não chegaram a todo lugar. A conta política chegou.'], tecnica: ['O plano de rodízio, com mapa e horário, foi seguido. Ninguém gostou; todo mundo entendeu.', 'O rodízio no papel não bateu com a torneira de verdade.'] }
  },
  escola: {
    familia: 'gestao', so: 'executivo', titulo: 'O teto da escola', nome: 'o teto da escola que caiu',
    texto: 'Parte do forro de uma escola municipal desabou de madrugada. Ninguém se feriu — por sorte, e todo mundo sabe disso.',
    fim: { frente: ['As aulas foram para um prédio provisório em três dias, e a reforma das escolas virou prioridade do ano.', 'As crianças ficaram duas semanas sem aula.'], tecnica: ['A vistoria em todas as escolas achou outras três com risco — e consertou antes.', 'A vistoria virou relatório e o relatório virou gaveta.'] }
  },
  violencia: {
    familia: 'gestao', so: 'executivo', titulo: 'A onda de assaltos', nome: 'a onda de assaltos',
    texto: 'Uma sequência de assaltos no centro virou assunto de toda conversa. Os comerciantes falam em fechar as portas mais cedo.',
    fim: { frente: ['A iluminação nova, a guarda municipal no centro e a conversa com a polícia baixaram os casos.', 'A presença durou o tempo da foto. Os assaltos, mais.'], tecnica: ['O mapa dos casos mostrou onde estava o problema. As câmeras e a luz foram para lá.', 'O mapa ficou bonito. O centro, não.'] }
  },
  enchente: {
    familia: 'gestao', so: 'executivo', titulo: 'O rio subiu', nome: 'a enchente do rio',
    texto: 'O rio que corta a cidade saiu do leito. Ruas inteiras debaixo d\'água e famílias no ginásio.',
    fim: { frente: ['A defesa civil, o ginásio aberto e você lá: ninguém ficou sem teto. A obra no rio entrou no orçamento.', 'O socorro chegou atrasado em dois bairros, e ali ninguém esquece.'], tecnica: ['O estudo da bacia do rio virou projeto com dinheiro federal.', 'O estudo ficou pronto depois da próxima cheia.'] }
  },
  posse_terra: {
    familia: 'gestao', so: 'executivo', titulo: 'A ocupação', nome: 'a ocupação do terreno',
    texto: 'Trezentas famílias ocuparam um terreno abandonado da prefeitura. O dono do terreno vizinho exige a reintegração.',
    fim: { frente: ['Você foi até lá e negociou: cadastro das famílias e um conjunto habitacional no plano. A saída foi pacífica.', 'A conversa não andou e a reintegração veio com a polícia. A imagem ficou.'], tecnica: ['A regularização do terreno virou programa de moradia.', 'O processo de regularização parou na justiça.'] }
  },
  /* ------------------------------------------------ o aliado */
  aliado: { familia: 'aliado', titulo: 'O aliado no noticiário', nome: 'o aliado no noticiário', texto: 'Um aliado próximo apareceu no noticiário num caso mal explicado. Os jornalistas ligam para você.' },
  assessor: { familia: 'aliado', titulo: 'O assessor', nome: 'o assessor que devolvia o salário', texto: 'Um ex-funcionário do seu gabinete diz a um jornal que devolvia parte do salário a um assessor seu. O assessor nega.' },
  parente: { familia: 'aliado', titulo: 'O parente nomeado', nome: 'o parente nomeado', texto: 'Uma reportagem mostra que o cunhado de um aliado seu foi nomeado num cargo que você indicou.' },
  doador: { familia: 'aliado', titulo: 'O doador da campanha', nome: 'o doador investigado', texto: 'Um dos maiores doadores da sua campanha foi preso numa operação da polícia. A foto de vocês dois juntos voltou a circular.' },
  /* ------------------------------------------------ a votação */
  votacao: { familia: 'votacao', so: 'legislativo', titulo: 'A votação', nome: 'a votação contra a promessa', texto: 'O seu grupo quer o seu voto num projeto que contraria o que você prometeu na campanha.' },
  salario: { familia: 'votacao', so: 'legislativo', titulo: 'O próprio aumento', nome: 'o voto no próprio aumento', texto: 'Entrou em pauta o aumento do salário dos próprios parlamentares. A votação é nominal e a imprensa vai publicar a lista.' },
  costumes: { familia: 'votacao', so: 'legislativo', titulo: 'O projeto que divide', nome: 'o projeto que dividiu a base', texto: 'Um projeto de costumes rachou a sua base ao meio: metade dos seus eleitores quer o sim, a outra metade, o não.' },
  urgencia: { familia: 'votacao', so: 'legislativo', titulo: 'A urgência', nome: 'a votação a toque de caixa', texto: 'O governo pediu urgência num projeto de duzentas páginas que chegou ontem à noite. A votação é hoje.' },
  /* ------------------------------------------------ o pedido */
  pedido: { familia: 'pedido', titulo: 'O pedido', nome: 'o pedido de um apoiador', texto: 'Um apoiador de campanha pede "uma força" num contrato público. Diz que é tudo dentro da lei.' },
  emenda: { familia: 'pedido', titulo: 'A emenda em troca', nome: 'a emenda pedida em troca de apoio', texto: 'Um prefeito do interior promete trazer a cidade inteira para você na próxima eleição. Em troca, quer uma emenda para uma obra que ninguém viu o projeto.' },
  lobby: { familia: 'pedido', titulo: 'A viagem oferecida', nome: 'a viagem oferecida pelo lobista', texto: 'Uma associação de empresas convida você para um "seminário" de uma semana num resort, com tudo pago. O projeto que interessa a eles entra em pauta no mês seguinte.' },
  vaga: { familia: 'pedido', titulo: 'A vaga no hospital', nome: 'o pedido de vaga no hospital', texto: 'A mãe de um eleitor precisa de uma cirurgia e a fila é de oito meses. Ele pede que você "dê um jeito" — passando na frente de quem espera.' }
};

const GESTAO53 = Object.entries(TIPOS_CRISE53).filter(([, t]) => t.so !== 'legislativo').map(([k]) => k);
const LEGISLATIVO53 = Object.entries(TIPOS_CRISE53).filter(([, t]) => t.so !== 'executivo').map(([k]) => k);

/** Os tipos de crise que cabem no cargo. `especificos`: os do governador e do presidente (cena própria). */
export function crisesDoMandato53(_cargo: string, executivo: boolean, especificos?: readonly string[]): readonly string[] {
  if (especificos) return especificos;
  return executivo ? GESTAO53 : LEGISLATIVO53;
}

export const familiaDaCrise53 = (tipo: string): FamiliaCrise53 | undefined => TIPOS_CRISE53[tipo]?.familia;
