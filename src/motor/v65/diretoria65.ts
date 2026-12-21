/**
 * VIDA 65 · O QUE FAZ UM DIRETOR E UM VICE. Quem estava na diretoria só tinha "trabalhar a pasta", "discursar" e "bater de
 * frente"; o vice, "substituir" e "preparar a sucessão". Aqui entram as rotinas do cargo: o projeto da pasta, o orçamento
 * defendido no conselho, a equipe, a entrevista, a crise, a parceria, o balanço; e, para o vice, representar o clube, conduzir
 * a reunião, receber a torcida, mediar o presidente e um diretor, montar a equipe da chapa, negociar votos.
 *
 * Cada ação vale uma vez por ano (`socio41`), pesa em prestígio e no apoio da situação, e conta uma cena diferente a cada vez
 * (`rodizio53`) — a pasta decide de que se trata (o elenco, o caixa, a obra, a marca, o clube social).
 */
import type { Rng } from '../rng';
import type { Vida } from '../tipos';
import { escrever } from '../nucleo';
import { rodizio53 } from '../v53/vistos53';

export type AcaoDiretoria65 =
  | 'd_projeto' | 'd_orcamento' | 'd_equipe' | 'd_imprensa' | 'd_base' | 'd_crise' | 'd_parceria' | 'd_balanco'
  | 'v_representar' | 'v_reuniao' | 'v_torcida' | 'v_mediar' | 'v_chapa' | 'v_camarote' | 'v_votos' | 'v_federacao';

/** O que a ação precisa do estado do sócio (sem importar `socio41`, para não fechar ciclo de módulos). */
export interface Estado65 { prestigio: number; situacao: number; pasta?: 'futebol' | 'financas' | 'patrimonio' | 'marketing' | 'social'; presidente: { nome: string }; grupo?: string }

export const CARGO_DA_ACAO65: Record<AcaoDiretoria65, number> = {
  d_projeto: 2, d_orcamento: 2, d_equipe: 2, d_imprensa: 2, d_base: 2, d_crise: 2, d_parceria: 2, d_balanco: 2,
  v_representar: 3, v_reuniao: 3, v_torcida: 3, v_mediar: 3, v_chapa: 3, v_camarote: 3, v_votos: 3, v_federacao: 3
};

export const ROTULO_DIRETORIA65: Record<AcaoDiretoria65, string> = {
  d_projeto: 'Montar um projeto novo para a pasta',
  d_orcamento: 'Defender o orçamento da pasta no conselho',
  d_equipe: 'Montar a equipe da pasta',
  d_imprensa: 'Dar entrevista como diretor',
  d_base: 'Visitar a base, o CT e a sede com a equipe',
  d_crise: 'Resolver uma crise da pasta',
  d_parceria: 'Fechar uma parceria para a pasta',
  d_balanco: 'Apresentar o balanço da pasta à diretoria',
  v_representar: 'Representar o clube num evento',
  v_reuniao: 'Conduzir a reunião da diretoria',
  v_torcida: 'Receber a torcida organizada',
  v_mediar: 'Mediar o presidente e um diretor',
  v_chapa: 'Montar a equipe da chapa para a eleição',
  v_camarote: 'Receber convidados no camarote',
  v_votos: 'Conversar com os conselheiros, um a um',
  v_federacao: 'Ir à federação defender o clube'
};

export const SOBRE_DIRETORIA65: Record<AcaoDiretoria65, string> = {
  d_projeto: 'Um projeto com o seu nome: dá prestígio se der certo, e cobrança se não.',
  d_orcamento: 'Mostrar números e pedir verba. O conselho vota; a oposição pergunta.',
  d_equipe: 'Quem você põe na equipe diz quem você é.',
  d_imprensa: 'A palavra do diretor vira manchete — para o bem e para o mal.',
  d_base: 'Quem é visto de perto é lembrado na hora do voto.',
  d_crise: 'Uma crise resolvida rende; uma crise mal resolvida corrói.',
  d_parceria: 'Um parceiro de fora traz recurso — e traz exigências.',
  d_balanco: 'Prestar contas, com números, ao presidente e aos colegas.',
  v_representar: 'Você vai no lugar do presidente: a foto e o discurso são seus.',
  v_reuniao: 'Presidir a reunião mostra que você sabe conduzir (ou não).',
  v_torcida: 'A organizada ouve a diretoria; quem dá a cara ganha ou perde voto na arquibancada.',
  v_mediar: 'Um conflito que ninguém quer resolver é uma oportunidade — e um risco.',
  v_chapa: 'Quem monta a chapa cedo escolhe os aliados antes dos outros.',
  v_camarote: 'Conversa de camarote é política: o jogo é pretexto.',
  v_votos: 'Voto de conselheiro se conquista na conversa, não no discurso.',
  v_federacao: 'Defender o clube em quem decide calendário e punição.'
};

const COISA: Record<NonNullable<Estado65['pasta']>, { area: string; projeto: string; problema: string; parceiro: string; gente: string }> = {
  futebol: { area: 'o futebol', projeto: 'um programa de olheiros nos bairros e cidades vizinhas', problema: 'um atraso nos salários de dois atletas do elenco', parceiro: 'uma rede de clínicas de fisioterapia', gente: 'o técnico e o preparador físico' },
  financas: { area: 'as finanças', projeto: 'a renegociação de uma dívida com juros altos', problema: 'um bloqueio de conta por um processo antigo', parceiro: 'um banco regional', gente: 'o contador e a assessoria jurídica' },
  patrimonio: { area: 'o patrimônio', projeto: 'a reforma do vestiário e do gramado', problema: 'uma infiltração no CT que interditou os alojamentos', parceiro: 'uma construtora local', gente: 'o engenheiro e o zelador' },
  marketing: { area: 'o marketing', projeto: 'uma campanha de sócio-torcedor para os mais jovens', problema: 'um patrocinador ameaçando sair depois de uma polêmica', parceiro: 'uma marca de material esportivo', gente: 'a agência e o gerente de redes' },
  social: { area: 'o clube social', projeto: 'a reforma das piscinas e a volta das escolinhas', problema: 'uma queixa coletiva de sócios sobre a manutenção', parceiro: 'uma rede de academias da cidade', gente: 'os professores e a gerência do clube' }
};

export const ehAcaoDiretoria65 = (a: string): a is AcaoDiretoria65 => a in CARGO_DA_ACAO65;

export interface Efeito65 { texto: string; prestigio: number; situacao?: number; marco?: boolean }

export function fazerDiretoria65(v: Vida, s: Estado65, acao: AcaoDiretoria65, r: Rng): Efeito65 {
  const pasta = COISA[s.pasta ?? 'social'];
  const pres = s.presidente.nome;
  const forca = s.prestigio / 300;
  const ok = (base: number) => r.chance(Math.min(0.9, base + forca));
  const T = (chave: string, xs: string[]) => rodizio53(v, `dir65_${chave}`, xs);
  switch (acao) {
    case 'd_projeto': {
      const deu = ok(0.5);
      return deu
        ? { prestigio: 6, situacao: 2, texto: T('proj_ok', [`Você levou ao presidente ${pasta.projeto}. ${pres} gostou, o conselho aprovou e o projeto saiu do papel antes do fim do ano.`, `O projeto de ${pasta.projeto} ganhou apoio dentro da diretoria e a imprensa do clube fez matéria. Seu nome ficou no topo.`]) }
        : { prestigio: -3, texto: T('proj_ruim', [`O projeto de ${pasta.projeto} esbarrou no orçamento e na pressa. Ficou na gaveta — e na boca da oposição.`, `Você apresentou ${pasta.projeto}, mas o conselho achou prematuro. Voltou para refazer as contas.`]) };
    }
    case 'd_orcamento': {
      const deu = ok(0.45);
      return deu
        ? { prestigio: 5, situacao: 2, texto: T('orc_ok', [`No conselho, você defendeu a verba d${pasta.area.startsWith('o ') ? pasta.area.replace(/^o /, 'o ') : pasta.area.replace(/^as /, 'as ')} com números na mão. A votação passou com folga.`, `A oposição pediu esclarecimentos e você respondeu a cada linha. O orçamento passou e o conselho aplaudiu.`]) }
        : { prestigio: -2, texto: T('orc_ruim', ['O orçamento foi cortado pela metade. Você saiu de lá com a sensação de ter explicado mal.', 'A oposição questionou três linhas que você não tinha na ponta da língua. A verba ficou para a próxima reunião.']) };
    }
    case 'd_equipe':
      return { prestigio: 3, situacao: 1, texto: T('equipe', [`Você montou a equipe d${pasta.area === 'o futebol' ? 'o futebol' : pasta.area.replace(/^o /, 'o ').replace(/^as /, 'as ')} com gente de confiança e uma ou duas indicações que o presidente pediu. Funciona — por enquanto.`, `Você chamou ${pasta.gente} para um café e distribuiu as tarefas. A equipe ganhou ritmo.`]) };
    case 'd_imprensa': {
      const deu = ok(0.55);
      return deu
        ? { prestigio: 4, texto: T('imp_ok', ['Numa entrevista ao rádio, você explicou a pasta em linguagem simples. O torcedor entendeu — e a diretoria também.', 'Você deu uma entrevista tranquila e firme. O clipe circulou entre sócios.']) }
        : { prestigio: -4, situacao: -1, texto: T('imp_ruim', ['Uma frase solta em entrevista foi lida como crítica ao presidente. Você passou dois dias dando explicação.', 'A pergunta pegou você desprevenido: a resposta virou manchete do dia seguinte.']) };
    }
    case 'd_base':
      return { prestigio: 3, texto: T('base', [`Você passou um dia inteiro com ${pasta.gente}, almoçou no refeitório e conheceu quem faz o clube funcionar. A notícia circulou.`, 'Uma visita sem aviso à base e ao CT. Os funcionários mais antigos lembraram de você como "o diretor que aparece".', 'Você visitou a sede num sábado. O zelador contou que não via um diretor ali havia anos.']) };
    case 'd_crise': {
      const deu = ok(0.5);
      return deu
        ? { prestigio: 7, situacao: 2, marco: true, texto: T('crise_ok', [`Você enfrentou ${pasta.problema} de frente: reunião, acordo, prazo. A crise acabou em duas semanas e ${pres} agradeceu em público.`, `Quando ${pasta.problema} estourou, você foi quem atendeu o telefone às seis da manhã. Resolveu — e ficou conhecido por isso.`]) }
        : { prestigio: -5, situacao: -3, texto: T('crise_ruim', [`${pasta.problema.charAt(0).toUpperCase()}${pasta.problema.slice(1)} escalou antes de você agir. A oposição pediu a sua cabeça na reunião seguinte.`, `Você demorou a reagir a ${pasta.problema}. O presidente cobrou, o conselho cobrou e a imprensa registrou.`]) };
    }
    case 'd_parceria': {
      const deu = ok(0.5);
      return deu
        ? { prestigio: 5, situacao: 1, texto: T('parc_ok', [`Você fechou uma parceria com ${pasta.parceiro}: recurso novo para a pasta, sem abrir mão do essencial.`, `A conversa com ${pasta.parceiro} deu certo. O contrato saiu em um mês, e o conselho aprovou sem objeção.`]) }
        : { prestigio: -2, texto: T('parc_ruim', [`A parceria com ${pasta.parceiro} caiu na última hora: eles queriam mais do que o clube podia dar.`, `${pasta.parceiro.charAt(0).toUpperCase()}${pasta.parceiro.slice(1)} pediu exclusividade, e o presidente não topou. A conversa esfriou.`]) };
    }
    case 'd_balanco':
      return { prestigio: 3, situacao: 1, texto: T('balanco', [`Você apresentou o balanço d${pasta.area === 'o futebol' ? 'o futebol' : pasta.area.replace(/^o /, 'o ').replace(/^as /, 'as ')}: o que entrou, o que saiu, o que ficou de erro. A franqueza foi notada.`, 'Um relatório curto, com três números e uma lista do que deu errado. O presidente leu inteiro e comentou na reunião.']) };
    case 'v_representar':
      return { prestigio: 4, texto: T('repr', [`${pres} não pôde ir e você representou o clube num jantar de gala. Falou três minutos e foi aplaudido.`, 'Você foi à cerimônia de entrega de prêmios no lugar do presidente. A foto saiu no site da federação.', 'Num evento beneficente da cidade, você levou a camisa do clube e foi ovacionado pelos sócios presentes.']) };
    case 'v_reuniao': {
      const deu = ok(0.6);
      return deu
        ? { prestigio: 5, situacao: 2, texto: T('reun_ok', ['Você conduziu a reunião da diretoria em hora e meia, com pauta curta e votação limpa. Ninguém perdeu a tarde.', 'Na ausência do presidente, você presidiu uma reunião tensa e a fechou com consenso. O vice virou cogitado para o topo.']) }
        : { prestigio: -3, situacao: -1, texto: T('reun_ruim', ['A reunião se arrastou por quatro horas e acabou sem votação. O presidente leu a ata em silêncio.', 'Dois diretores bateram boca e você não soube pôr ordem. A reunião foi encerrada no susto.']) };
    }
    case 'v_torcida': {
      const deu = ok(0.5);
      return deu
        ? { prestigio: 5, situacao: 1, texto: T('torc_ok', ['Você recebeu a organizada na sede, ouviu a pauta e prometeu ingressos e diálogo. Saíram cantando o seu nome — um pouco.', 'A conversa com a torcida foi dura e honesta. No fim, apertaram sua mão e voltaram para casa.']) }
        : { prestigio: -4, texto: T('torc_ruim', ['A organizada saiu irritada da reunião: "promessa de diretoria". Dois dias depois, um protesto na porta da sede.', 'Você prometeu o que não podia cumprir. A torcida lembrou no jogo seguinte, em uma faixa só para você.']) };
    }
    case 'v_mediar': {
      const deu = ok(0.5);
      return deu
        ? { prestigio: 6, situacao: 3, texto: T('med_ok', [`${pres} e o diretor de ${pasta.area.replace(/^o |^as /, '')} não se falavam havia semanas. Você os sentou na mesma sala e saíram com um acordo.`, 'Você ouviu os dois separadamente e depois juntos. O conflito perdeu força — e a sua posição ganhou.']) }
        : { prestigio: -3, situacao: -2, texto: T('med_ruim', ['A mediação não colou: cada lado achou que você tinha escolhido o outro.', `${pres} achou que você se metia onde não era chamado. O diretor, também.`]) };
    }
    case 'v_chapa':
      return { prestigio: 4, situacao: 2, texto: T('chapa', ['Você começou a conversar com possíveis nomes para a chapa: um jurista, um ex-atleta, uma conselheira respeitada. A lista já tem forma.', 'Uma reunião de café com seis futuros aliados definiu quem toma conta de quê numa eventual gestão sua.']) };
    case 'v_camarote':
      return { prestigio: 3, texto: T('cam', ['Você recebeu empresários e conselheiros no camarote. O jogo foi ruim, a conversa, ótima.', 'No camarote, dois conselheiros indecisos conversaram com você por uma hora. Saíram simpáticos.', 'Num clássico, você levou representantes da prefeitura ao camarote. A relação do clube com a cidade melhorou.']) };
    case 'v_votos': {
      const deu = ok(0.45);
      return deu
        ? { prestigio: 5, situacao: 3, texto: T('voto_ok', ['Uma semana de cafés e telefonemas rendeu o apoio de cinco conselheiros que estavam em cima do muro.', 'Você ouviu as queixas de cada conselheiro e anotou. Na reunião seguinte, três votaram com a situação.']) }
        : { prestigio: -2, texto: T('voto_ruim', ['Os conselheiros indecisos ouviram, agradeceram e não prometeram nada. Tempo gasto.', 'Alguém vazou que você estava "contando votos". O presidente pediu discrição.']) };
    }
    case 'v_federacao': {
      const deu = ok(0.5);
      return deu
        ? { prestigio: 5, situacao: 1, marco: true, texto: T('fed_ok', ['Na federação, você defendeu o clube num recurso de punição e saiu com a pena reduzida.', 'Você foi à reunião do calendário e conseguiu mover dois jogos para datas melhores para o clube.']) }
        : { prestigio: -2, texto: T('fed_ruim', ['A federação manteve a decisão. Você voltou sem vitória — e com o recado de que o clube precisa de mais peso político.', 'O recurso foi indeferido. Ao menos, os dirigentes agora conhecem o seu rosto.']) };
    }
  }
}

/** Para a UI e para o relatório: a ação vale uma vez por ano, como as demais do sócio. */
export function registrarMarco65(v: Vida, texto: string, clube: string): void {
  escrever(v, { texto: `${texto} (${clube})`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
}
