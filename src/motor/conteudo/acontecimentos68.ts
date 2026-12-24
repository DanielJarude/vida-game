/**
 * VIDA 68 · OS PAÍSES NOVOS POR DENTRO — o que só acontece morando neles: a sirene e a convocação da reserva num país em
 * guerra, a decisão de ficar ou ir embora de quem é de fora, o visto que é do emprego no Golfo, o Ramadã de quem chegou
 * há pouco e o futebol jogado depois das nove da noite por causa do calor.
 *
 * Regras da casa: a opção diz antes o que muda; ninguém morre numa cena (o risco é ferimento e estresse); nada descreve
 * procedimento militar; nenhum texto toma lado.
 */
import type { Conteudo, Ctx } from './base';
import { custa, dinheiro as pagar, estresse, fato, feliz, local, saude } from './efeitos';
import { idade } from '../nucleo';
import { dinheiro } from '../texto';
import { noPais } from '../mundo/registro';
import { anosNoPais, nacionalidadesDaVida, paisDaVida, perfilDaVida } from '../mundo/vida';
import { convocadoPorLei } from '../sistemas/militar';
import { FE_DA_VIDA } from '../sistemas/rotinasSociais';
import { conflitoNoMes68, type Conflito68 } from '../v68/conflitos68';

const solto = (c: Ctx) => !c.v.justica?.prisao;
const guerra = (c: Ctx): Conflito68 | undefined => conflitoNoMes68(c.v.id, paisDaVida(c.v), c.v.t);
const deFora = (c: Ctx) => !nacionalidadesDaVida(c.v).includes(paisDaVida(c.v));
const GOLFO = new Set(['SA', 'AE', 'QA']);
const noGolfo = (c: Ctx) => GOLFO.has(paisDaVida(c.v));
const jaServiu = (c: Ctx) => ['exercito', 'marinha', 'aeronautica'].some(f => c.v.fatos[`serviu_${f}`] !== undefined);
const naFarda = (c: Ctx) => c.v.trabalho.atual?.contrato === 'militar';
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const ACONTECIMENTOS_68: Conteudo[] = [
  { id: 'c68_sirene', tipo: 'decisao', idade: [12, 90], tema: 'lugar', garantido: true, prioritario: true, prioridade: 3, repetir: 8,
    quando: c => solto(c) && !naFarda(c) && (guerra(c)?.intensidade ?? 0) >= 2,
    titulo: 'A sirene',
    texto: c => `${cap(guerra(c)!.nome)} chegou à cidade pelo som. Quando a sirene toca, a rua inteira para, e depois cada um volta ao que estava fazendo como se fosse possível. A escola avisa por mensagem se abre. O mercado fecha mais cedo.`,
    opcoes: [
      { id: 'rotina', texto: 'Manter a rotina o quanto der', comportamento: { disciplina: 1 }, consequencia: () => 'O dia tem forma. O sono, nem sempre.',
        resolver: c => ({ texto: 'Você aprendeu a contar os segundos até o abrigo e a deixar o sapato virado para a porta. O resto do dia continuou sendo dia.', memoria: `Viveu ${guerra(c)!.nome} tentando manter a rotina.`, relevancia: 'biografia' as const, tom: 'ruim' as const, efeito: () => { estresse(c, 9); feliz(c, -4); fato(c, 'viveu_guerra68'); } }) },
      { id: 'ajudar', texto: 'Ajudar no abrigo do bairro', disponivel: c => (idade(c.v) >= 16 ? true : false), comportamento: { empatia: 2, generosidade: 1 }, consequencia: () => 'Cansa mais. A rua fica mais perto.',
        resolver: c => ({ texto: 'Água, cobertor, lista de quem mora sozinho. Numa madrugada, uma vizinha que nunca tinha dito bom-dia segurou a sua mão até o alarme parar.', memoria: `Durante ${guerra(c)!.nome}, ajudou a cuidar do abrigo do bairro.`, relevancia: 'biografia' as const, efeito: () => { estresse(c, 7); feliz(c, 1); fato(c, 'viveu_guerra68'); } }) },
      { id: 'interior', texto: 'Passar uns meses na casa de alguém, longe da cidade', disponivel: c => (idade(c.v) >= 18 ? custa(c, local(c, 2500)) : false), consequencia: c => `Custa perto de ${dinheiro(local(c, 2500))}. Descansa, e tira você do trabalho e dos amigos.`,
        resolver: c => ({ texto: 'Na casa emprestada, o silêncio demorou a parecer bom. Todo barulho de moto era outra coisa.', memoria: `Passou meses fora da cidade por causa d${guerra(c)!.nome}.`, relevancia: 'biografia' as const, efeito: () => { pagar(c, -local(c, 2500)); estresse(c, 3); feliz(c, -3); fato(c, 'viveu_guerra68'); } }) }
    ] },

  { id: 'c68_reserva', tipo: 'decisao', idade: [19, 45], tema: 'escolha', garantido: true, prioritario: true, prioridade: 4, repetir: 6,
    quando: c => solto(c) && !naFarda(c) && jaServiu(c) && !deFora(c) && convocadoPorLei(c.v) && perfilDaVida(c.v).militar.servico === 'obrigatorio' && (guerra(c)?.intensidade ?? 0) >= 2,
    titulo: 'A reserva',
    texto: c => `Quem já serviu continua na lista. Com ${guerra(c)!.nome}, a mensagem chegou no meio de um dia comum: apresentar-se em quarenta e oito horas.`,
    opcoes: [
      { id: 'ir', texto: 'Apresentar-se', comportamento: { disciplina: 1 }, consequencia: () => 'Meses longe de casa, com soldo. Há risco de voltar ferido.',
        resolver: c => {
          const ferido = c.r.chance(guerra(c)!.intensidade === 3 ? 0.14 : 0.07);
          return ferido
            ? { texto: 'Você voltou antes dos outros, numa ambulância. A perna sarou no tempo que o médico disse. O barulho demorou mais.', memoria: `Foi chamad${c.g('o', 'a', 'e')} de volta à farda n${guerra(c)!.nome} e voltou ferid${c.g('o', 'a', 'e')}.`, relevancia: 'marco' as const, tom: 'ruim' as const, efeito: () => { saude(c, -14); estresse(c, 16); feliz(c, -7); pagar(c, local(c, 6000)); fato(c, 'viveu_guerra68'); fato(c, 'veterano_guerra403'); } }
            : { texto: 'Meses de espera, turno e café ruim, e alguns dias que você não conta. A mochila ficou no corredor muito tempo depois da volta.', memoria: `Foi chamad${c.g('o', 'a', 'e')} de volta à farda n${guerra(c)!.nome}.`, relevancia: 'marco' as const, efeito: () => { estresse(c, 13); feliz(c, -4); pagar(c, local(c, 6000)); fato(c, 'viveu_guerra68'); fato(c, 'veterano_guerra403'); } };
        } },
      { id: 'adiar', texto: 'Pedir dispensa por causa da família, do trabalho ou da saúde', consequencia: () => 'Pode ser aceita ou não. Se não for, você vai.',
        resolver: c => (c.r.chance(0.45)
          ? { texto: 'Aceitaram. No grupo da antiga unidade, as mensagens continuaram chegando, e você lia todas.', memoria: `Pediu dispensa da reserva n${guerra(c)!.nome}, e aceitaram.`, relevancia: 'biografia' as const, efeito: () => { estresse(c, 6); } }
          : { texto: 'Negado, com um carimbo e sem explicação. Você se apresentou no dia seguinte e ficou meses num depósito, longe da frente.', memoria: `Teve a dispensa negada e serviu na reserva n${guerra(c)!.nome}.`, relevancia: 'marco' as const, efeito: () => { estresse(c, 11); feliz(c, -4); pagar(c, local(c, 5000)); fato(c, 'viveu_guerra68'); } }) }
    ] },

  { id: 'c68_ficar_ou_ir', tipo: 'decisao', idade: [18, 80], tema: 'lugar', garantido: true, prioritario: true, prioridade: 3, repetir: 6,
    quando: c => solto(c) && !naFarda(c) && deFora(c) && (guerra(c)?.intensidade ?? 0) >= 2,
    titulo: 'O e-mail do consulado',
    texto: c => `O consulado pede que os seus cidadãos avaliem sair enquanto há voo. ${cap(guerra(c)!.nome)} ocupa todas as telas, e a sua família liga três vezes por dia. ${c.v.trabalho.atual ? `No trabalho, ${c.v.trabalho.atual.empregador} promete um adicional a quem ficar.` : 'Os amigos de fora estão fazendo as malas.'}`,
    opcoes: [
      { id: 'ficar', texto: 'Ficar', comportamento: { impulsividade: 1 }, consequencia: c => (c.v.trabalho.atual ? `Recebe um adicional de ${dinheiro(local(c, 9000))}. A tensão fica junto.` : 'A casa continua sua. A tensão fica junto.'),
        resolver: c => ({ texto: 'O aeroporto encheu, e depois esvaziou. Você ficou, com a mala pronta atrás da porta por muito tempo.', memoria: `Ficou no país quando ${guerra(c)!.nome} fez muita gente de fora ir embora.`, relevancia: 'biografia' as const, efeito: () => { if (c.v.trabalho.atual) pagar(c, local(c, 9000)); estresse(c, 10); fato(c, 'viveu_guerra68'); } }) },
      { id: 'temporada', texto: 'Sair por uns meses e voltar quando acalmar', disponivel: c => custa(c, local(c, 7000)), consequencia: c => `Custa perto de ${dinheiro(local(c, 7000))}. A mudança de vez se faz em Mundo.`,
        resolver: c => ({ texto: 'Você passou meses num quarto emprestado, trabalhando em fuso trocado e vendo a sua rua pelo jornal. Voltou com as mesmas duas malas.', memoria: `Passou meses fora do país por causa d${guerra(c)!.nome}.`, relevancia: 'biografia' as const, efeito: () => { pagar(c, -local(c, 7000)); estresse(c, 4); feliz(c, -2); } }) }
    ] },

  { id: 'c68_silencio', tipo: 'acontecimento', idade: [12, 90], tema: 'lugar', garantido: true, repetir: 8,
    quando: c => solto(c) && c.v.fatos['viveu_guerra68'] !== undefined && c.v.t - c.v.fatos['viveu_guerra68'] >= 12 && !guerra(c) && c.v.fatos['silencio68'] === undefined,
    narrar: c => ({ texto: 'Faz tempo que nenhuma sirene toca. Você percebeu numa tarde qualquer, porque uma porta bateu e o corpo ainda levantou sozinho.', relevancia: 'cotidiano' as const, efeito: () => { fato(c, 'silencio68'); estresse(c, -5); feliz(c, 2); } }) },

  { id: 'c68_visto_do_emprego', tipo: 'decisao', idade: [18, 64], tema: 'trabalho', garantido: true,
    quando: c => solto(c) && noGolfo(c) && deFora(c) && !!c.v.trabalho.atual && c.v.trabalho.atual.contrato !== 'autonomo' && anosNoPais(c.v) >= 1,
    titulo: 'O visto é do emprego',
    texto: c => `Aqui, a residência depende do contrato. Um colega perdeu a vaga na terça e, na quinta, já fazia as contas do prazo para sair do país. No salário não há desconto de imposto. Também não há garantia de ficar: quem é de fora quase nunca vira ${c.g('cidadão', 'cidadã', 'cidadane')}.`,
    opcoes: [
      { id: 'reserva', texto: 'Montar uma reserva de volta', disponivel: c => custa(c, local(c, 3000)), comportamento: { disciplina: 1 }, consequencia: c => `Separa ${dinheiro(local(c, 3000))} para passagem, frete e depósito já pagos. Dorme melhor.`,
        resolver: c => ({ texto: 'Passagem em aberto, depósito em outro país, uma lista do que cabe em duas malas. Depois disso, você conseguiu pendurar um quadro na parede.', memoria: `Guardou uma reserva de volta enquanto trabalhava ${noPais(paisDaVida(c.v))}.`, relevancia: 'cotidiano' as const, efeito: () => { pagar(c, -local(c, 3000)); estresse(c, -7); fato(c, 'reserva_de_volta68'); } }) },
      { id: 'viver', texto: 'Viver o agora, enquanto o contrato durar', consequencia: () => 'Mais leve hoje. O prazo continua lá.',
        resolver: c => ({ texto: 'Fim de semana no deserto, jantar com gente de nove países, ninguém perguntando até quando. Todos sabiam que cada um tinha uma data.', memoria: null, efeito: () => { feliz(c, 5); estresse(c, 2); } }) }
    ] },

  { id: 'c68_ramada_de_fora', tipo: 'decisao', idade: [14, 80], tema: 'lugar', garantido: true,
    quando: c => solto(c) && ['SA', 'AE', 'QA', 'IR', 'IQ', 'EG', 'TR'].includes(paisDaVida(c.v)) && deFora(c) && anosNoPais(c.v) <= 3 && FE_DA_VIDA.de?.(c.v) !== 'islamismo',
    titulo: 'O primeiro Ramadã',
    texto: () => 'O dia encurtou: quase tudo abre mais tarde e fecha mais cedo, e a cidade só acorda depois do pôr do sol. Um vizinho convidou você para quebrar o jejum com a família dele.',
    opcoes: [
      { id: 'ir', texto: 'Aceitar o convite', comportamento: { sociabilidade: 2 }, consequencia: () => 'Uma noite longa, com gente nova.',
        resolver: c => ({ texto: 'Tâmara, água, sopa, e só então a conversa. À meia-noite ainda chegava parente. Você voltou com um pote de comida e três convites.', memoria: 'No primeiro Ramadã no país, quebrou o jejum na casa de um vizinho.', relevancia: 'biografia' as const, efeito: () => { feliz(c, 6); estresse(c, -3); } }) },
      { id: 'jejuar', texto: 'Tentar jejuar um dia, para entender', comportamento: { disciplina: 1, empatia: 1 }, consequencia: () => 'Um dia difícil. As pessoas reparam.',
        resolver: c => ({ texto: 'Às três da tarde, a água virou o único assunto da sua cabeça. Às seis e pouco, o primeiro gole teve plateia e aplauso.', memoria: 'Jejuou um dia de Ramadã junto com os colegas.', relevancia: 'cotidiano' as const, efeito: () => { feliz(c, 4); } }) },
      { id: 'agradecer', texto: 'Agradecer e deixar para outro dia', resolver: c => ({ texto: 'Ele entendeu, e mandou um prato mesmo assim.', memoria: null, efeito: () => { feliz(c, 1); } }) }
    ] },

  { id: 'c68_futebol_no_golfo', tipo: 'decisao', idade: [18, 42], tema: 'trabalho', garantido: true,
    quando: c => solto(c) && noGolfo(c) && deFora(c) && c.v.caminhos.esporte?.modalidade === 'futebol' && c.v.caminhos.esporte.fase === 'profissional',
    titulo: 'O jogo das nove da noite',
    texto: () => 'Treino depois do pôr do sol, jogo às nove da noite, condomínio fechado com três companheiros de time no mesmo quarteirão. O salário cai inteiro. No grupo dos amigos, alguém pergunta se você ainda joga bola ou se já se aposentou.',
    opcoes: [
      { id: 'provar', texto: 'Treinar por conta, para ninguém dizer que veio passear', comportamento: { disciplina: 2 }, consequencia: () => 'Mais forma e mais desgaste.',
        resolver: c => ({ texto: 'Academia às cinco da manhã, antes do calor. No fim da temporada, um técnico de fora ligou só para perguntar como você estava.', memoria: 'No futebol do Golfo, treinou como quem ainda queria voltar.', relevancia: 'biografia' as const, efeito: () => { c.v.corpo.forma = Math.min(100, c.v.corpo.forma + 5); estresse(c, 4); } }) },
      { id: 'raizes', texto: 'Fazer do lugar uma casa', comportamento: { sociabilidade: 1 }, consequencia: () => 'A vida fica mais leve.',
        resolver: c => ({ texto: 'Você aprendeu a pedir café em árabe, a esperar o fim da oração para começar o aquecimento e o nome dos filhos do roupeiro.', memoria: 'No futebol do Golfo, fez do lugar uma casa.', relevancia: 'biografia' as const, efeito: () => { feliz(c, 7); estresse(c, -4); } }) }
    ] }
];
