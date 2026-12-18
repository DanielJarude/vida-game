/**
 * VIDA 56 · fase 8, O BERÇO (pedido do dono do jogo): nascer numa família pobre ou numa família bilionária tem de mudar
 * a vida. O que muda:
 *   as contas       a fortuna é um degrau próprio (`sistemas/origem`): mesada, estudo, ajuda fora de casa, o pedido de
 *                   socorro e a herança saem dela, com valores dela (antes paravam no teto da classe média alta);
 *   o que o berço dá agora   a lista do que a casa de origem cobre neste momento, em dinheiro, lida das mesmas contas;
 *   as situações    cada berço vive os seus anos: a luz cortada, o bico depois da aula e o primeiro salário que vai para
 *                   casa, de um lado; a babá, o colégio, o segurança, o presente dos dezoito, o fundo e a sucessão, do
 *                   outro. Uma por ano, no máximo, com as saídas e o efeito de cada uma ditos antes.
 * Modelo de caminho: MESA (uma situação por ano, da idade e do berço) + o DESENHO da casa de origem.
 * A situação sem resposta até a virada do ano é decidida pela família (a saída marcada como padrão), e isso fica escrito.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal } from '../../dados/lugares';
import { ocupacao } from '../../dados/ocupacoes';
import { abalar } from '../../sistemas/abalo';
import { receberGanho } from '../../sistemas/fortuna129';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import {
  ajudaMensalDaFamilia, bercoDe56, familiaPagaCursinho, familiaPagaEstudo, fortunaDaFamilia56, mesadaDaFamilia, NOME_BERCO56, principal, recursosDaFamilia, type Berco56
} from '../../sistemas/origem';
import { contratar } from '../../sistemas/trabalho';
import { moraComFamiliaDeOrigem } from '../../sistemas/domicilio';
import { dinheiro as fmt } from '../../texto';
import type { OpBerco56 } from '../ops56';

export interface EstadoBerco56 {
  /** A situação à espera da sua resposta, e o ano em que chegou. */
  caso?: string;
  ano: number;
  vistos: Record<string, number>;
  /** O fundo que a família deposita todo mês, até o ano marcado. */
  fundo?: { mensal: number; ate: number };
  livro: { ano: number; texto: string }[];
}

export interface Ctx56 { v: Vida; b: EstadoBerco56; r: Rng; ano: number }
export interface Saida56 { id: string; nome: string; sobre: string; padrao?: boolean; fazer: (c: Ctx56) => string }
export interface CasoBerco56 { id: string; quem: Berco56[]; de: number; ate: number; quando?: (v: Vida) => boolean; titulo: string; texto: (v: Vida) => string; saidas: (v: Vida) => Saida56[] }

/* ------------------------------------------------------------------ os verbos */

/** Um valor em reais de hoje, no custo de vida de onde você mora. */
export const valor56 = (v: Vida, reais: number) => Math.sign(reais) * Math.max(10, Math.round(Math.abs(reais) * economiaLocal(v.moradia.municipioId).custo / 10) * 10);
const ganhar = (c: Ctx56, reais: number, motivo: string) => { receberGanho(c.v, valor56(c.v, reais), motivo); };
const perder = (c: Ctx56, reais: number) => { c.v.financas.conta -= Math.min(Math.max(0, c.v.financas.conta), valor56(c.v, reais)); };
const casa = (c: Ctx56, prox: number, tensao = 0) => { const pr = principal(c.v); if (pr) { pr.vin.proximidade = clamp(pr.vin.proximidade + prox); pr.vin.tensao = clamp(pr.vin.tensao + tensao); } };
const nota = (c: Ctx56, n: number) => { const b = c.v.educacao.basica; if (b) b.desempenho = clamp(b.desempenho + n); const m = c.v.educacao.matricula; if (!b && m) m.desempenho = clamp(m.desempenho + n); };
const reserva = (c: Ctx56, reais: number) => { c.v.origem.reserva = Math.max(0, Math.round((c.v.origem.reserva ?? 0) + valor56(c.v, reais))); };
const sente = (c: Ctx56, texto: string, humor: number, cabeca = 0) => abalar(c.v, texto, humor, cabeca);
const s = (id: string, nome: string, sobre: string, fazer: (c: Ctx56) => string, padrao = false): Saida56 => ({ id, nome, sobre, fazer, ...(padrao ? { padrao } : {}) });
const quem = (v: Vida) => principal(v)?.p.nome ?? 'a sua família';
const RICOS: Berco56[] = ['milionaria', 'bilionaria'];
const ABASTADOS: Berco56[] = ['rica', 'milionaria', 'bilionaria'];

/* ------------------------------------------------------------------ as situações */

export const CASOS_BERCO56: CasoBerco56[] = [
  /* ---------- a família pobre ---------- */
  { id: 'p_material', quem: ['pobre'], de: 7, ate: 9, titulo: 'A lista de material',
    texto: v => `A escola mandou a lista de material. ${quem(v)} leu duas vezes e guardou no bolso sem falar nada.`,
    saidas: () => [
      s('usado', 'Usar o caderno do ano passado, com as folhas que sobraram', 'Não custa nada à casa. Na sala, todo mundo vê.', c => { sente(c, 'o caderno usado', -4); casa(c, 4); return 'Você arrancou as folhas escritas e começou o ano no meio do caderno. Ninguém em casa precisou escolher entre a lista e a feira.'; }, true),
      s('pedir', 'Pedir o material novo', 'A casa dá um jeito, tirando de outro lugar.', c => { reserva(c, -120); casa(c, -2, 3); sente(c, 'o material novo', 4); return 'O material veio, novo. Naquele mês, a janta foi mais simples.'; }),
      s('vizinha', 'Aceitar o material que a vizinha ofereceu', 'É de graça, e é esmola.', c => { sente(c, 'o material da vizinha', -2); return 'A mochila tinha o nome de outro menino escrito por dentro. Serviu o ano inteiro.'; })
    ] },
  { id: 'p_luz', quem: ['pobre'], de: 9, ate: 11, titulo: 'A luz cortada',
    texto: () => 'Cortaram a luz de casa por falta de pagamento. A semana de provas começa amanhã, e à noite não dá para ler.',
    saidas: () => [
      s('vela', 'Estudar com vela, na mesa da cozinha', 'Dá para estudar. Cansa os olhos, e a vela também custa.', c => { nota(c, 2); sente(c, 'a luz cortada', -3, 3); return 'Você estudou com a vela pingando no caderno. Foi bem em duas das três provas.'; }, true),
      s('vizinho', 'Estudar na casa de um colega', 'Tem luz, tem lanche, e ele fica sabendo.', c => { nota(c, 3); sente(c, 'a casa do colega', -2); return 'A mãe dele serviu bolo e não perguntou nada. No dia seguinte, a sala inteira sabia.'; }),
      s('deixar', 'Não estudar', 'Não é culpa sua.', c => { nota(c, -4); return 'As provas vieram do jeito que vieram. A luz voltou no fim do mês.'; })
    ] },
  { id: 'p_quarto', quem: ['pobre'], de: 11, ate: 12, titulo: 'O quarto de todos',
    texto: () => 'A casa tem um quarto só, e nele dormem todos. Fazer o dever é na cama ou no chão, com a televisão ligada.',
    saidas: () => [
      s('biblioteca', 'Ficar na biblioteca da escola depois da aula', 'Um lugar quieto, e duas horas a menos em casa.', c => { nota(c, 4); casa(c, -2); return 'A bibliotecária passou a guardar uma mesa para você. Em casa, sentiram a sua falta na hora de ajudar.'; }),
      s('cedo', 'Acordar às cinco, quando a casa dorme', 'Uma hora de silêncio, paga com sono.', c => { nota(c, 3); sente(c, 'acordar às cinco', -2, 4); return 'Uma hora por dia, antes do sol. Você aprendeu a matéria e a dormir no ônibus.'; }),
      s('jeito', 'Fazer como der', 'É a casa que há.', c => { nota(c, -2); casa(c, 2); return 'O dever saiu com a novela ao fundo. Alguns dias saiu, outros não.'; }, true)
    ] },
  { id: 'p_bico', quem: ['pobre'], de: 12, ate: 14, titulo: 'O bico depois da aula',
    texto: v => `Um vizinho oferece um bico: ajudar na feira aos sábados e em duas tardes da semana. Paga pouco, e em casa esse pouco pesa. ${quem(v)} não pediu, mas olhou para você.`,
    saidas: () => [
      s('aceitar', 'Aceitar, e dar o dinheiro em casa', `Uns ${fmt(180)} por mês para a casa. Menos tempo para a escola.`, c => { reserva(c, 180 * 10); casa(c, 8); nota(c, -4); c.v.trabalho.experiencia.comercio = (c.v.trabalho.experiencia.comercio ?? 0) + 8; sente(c, 'o bico na feira', -2, 3); return 'Você aprendeu a fazer troco de cabeça e a gritar preço. A sua nota caiu, e a conta de luz ficou em dia.'; }),
      s('metade', 'Aceitar só os sábados, e ficar com uma parte', 'Um pouco para a casa, um pouco para você.', c => { reserva(c, 500); ganhar(c, 300, 'o bico de sábado'); casa(c, 3); nota(c, -1); c.v.trabalho.experiencia.comercio = (c.v.trabalho.experiencia.comercio ?? 0) + 4; return 'Sábado na feira, domingo dormindo. Foi o primeiro dinheiro que você teve de seu.'; }, true),
      s('recusar', 'Recusar: a escola primeiro', 'A casa segue apertada, e você sabe disso.', c => { nota(c, 2); casa(c, -4, 4); return 'Você disse que precisava estudar. Ninguém discutiu. O silêncio durou uns dias.'; })
    ] },
  { id: 'p_tenis', quem: ['pobre'], de: 13, ate: 15, titulo: 'O tênis',
    texto: () => 'O seu único tênis abriu na frente. Na escola já repararam. Um novo custa o que a casa gasta de comida em uma semana.',
    saidas: () => [
      s('colar', 'Colar e seguir usando', 'Dura mais uns meses. As piadas também.', c => { sente(c, 'o tênis colado', -5); casa(c, 3); return 'Cola de sapateiro e fita por dentro. Você aprendeu a rir primeiro, antes dos outros.'; }, true),
      s('juntar', 'Juntar dinheiro você mesmo, de bico em bico', 'Leva três meses.', c => { sente(c, 'o tênis comprado com o próprio dinheiro', 5); c.v.trabalho.experiencia.comercio = (c.v.trabalho.experiencia.comercio ?? 0) + 3; nota(c, -1); return 'Três meses carregando sacola. O tênis novo foi o primeiro objeto que você comprou sem pedir a ninguém.'; }),
      s('pedir', 'Pedir em casa', 'A casa compra, e deixa de pagar outra coisa.', c => { reserva(c, -200); casa(c, -2, 4); sente(c, 'o tênis novo', 3); return 'Veio o tênis. Naquele mês, o gás acabou antes do dia.'; })
    ] },
  { id: 'p_aprendiz', quem: ['pobre'], de: 15, ate: 16, titulo: 'A vaga de aprendiz',
    texto: () => 'Abriu uma vaga de aprendiz numa empresa do centro: meio período, carteira assinada, meio salário. Fica a uma hora e meia de ônibus da escola.',
    saidas: () => [
      s('pegar', 'Pegar a vaga e estudar à noite', `Uns ${fmt(700)} por mês e experiência. O dia fica com dezesseis horas.`, c => { ganhar(c, 700 * 6, 'o salário de aprendiz'); reserva(c, 700 * 4); nota(c, -5); casa(c, 6); c.v.trabalho.experiencia.administrativo = (c.v.trabalho.experiencia.administrativo ?? 0) + 12; sente(c, 'o trabalho e a escola à noite', -3, 6); return 'Você descobriu o que é um crachá, um chefe e um vale-transporte. Dormia nas aulas da noite, e pagava a conta de água.'; }),
      s('tentar', 'Tentar conciliar sem mudar de turno', 'Pode não dar.', c => { if (c.r.chance(0.5)) { ganhar(c, 700 * 4, 'o salário de aprendiz'); nota(c, -2); c.v.trabalho.experiencia.administrativo = (c.v.trabalho.experiencia.administrativo ?? 0) + 8; return 'Deu, com o almoço comido no ônibus. Você ficou o ano inteiro.'; } nota(c, -3); return 'No terceiro mês, a escola avisou das faltas. Você largou a vaga.'; }, true),
      s('nao', 'Ficar só na escola', 'O estudo inteiro, e a casa sem esse dinheiro.', c => { nota(c, 3); casa(c, -3, 3); return 'Você ficou na escola de dia. Em casa, a conta continuou a mesma, com um adulto a menos trabalhando do que podia haver.'; })
    ] },
  { id: 'p_largar', quem: ['pobre'], de: 16, ate: 17, quando: v => !!v.educacao.basica && !v.educacao.evadiu, titulo: 'Quem perdeu o emprego',
    texto: v => `${quem(v)} perdeu o trabalho. A conta é simples e ninguém a diz em voz alta: se você trabalhar o dia inteiro, a casa fecha o mês.`,
    saidas: () => [
      s('noite', 'Trabalhar de dia e passar para a escola noturna', 'A casa fecha o mês. Você termina a escola, mais devagar e mais cansado.', c => { reserva(c, 1400 * 8); nota(c, -6); casa(c, 8); sente(c, 'sustentar a casa aos dezesseis', -4, 8); c.v.trabalho.experiencia.comercio = (c.v.trabalho.experiencia.comercio ?? 0) + 12; return 'Balcão de dia, sala de aula à noite. Você terminou o ano. Aprendeu a contar o dinheiro da casa inteira.'; }, true),
      s('escola', 'Ficar na escola e procurar bico de fim de semana', 'A casa passa aperto de verdade por uns meses.', c => { reserva(c, -600); nota(c, 1); casa(c, -4, 6); sente(c, 'a casa sem dinheiro', -5, 4); return 'Meses de arroz e ovo. A escola ficou. O emprego novo veio quando ninguém mais esperava.'; }),
      s('ajuda', 'Procurar a assistência social e a escola, com a família', 'Pedir é difícil. Pode vir uma cesta, uma bolsa, uma vaga.', c => { if (c.r.chance(0.6)) { reserva(c, 900); casa(c, 3); return 'A escola conseguiu uma bolsa pequena e a assistência social, a cesta. Não resolveu; segurou.'; } sente(c, 'a fila da assistência', -3); return 'Três manhãs de fila, dois formulários, e a resposta de que a renda da casa "estava acima do critério".'; })
    ] },
  { id: 'p_cursinho', quem: ['pobre'], de: 17, ate: 18, titulo: 'O cursinho que não cabe',
    texto: () => 'Os colegas que vão tentar a universidade estão no cursinho. A mensalidade de um deles é a renda da sua casa em um mês.',
    saidas: () => [
      s('popular', 'Entrar no cursinho popular da igreja, aos sábados', 'De graça, com professores voluntários. Um dia por semana.', c => { nota(c, 5); sente(c, 'o cursinho popular', 4); return 'Sábado inteiro numa sala emprestada, com professores que davam aula de graça. Um deles tinha sido aluno ali.'; }, true),
      s('sozinho', 'Estudar por conta, com livros da biblioteca', 'Não custa nada. Ninguém explica nada.', c => { nota(c, 3); sente(c, 'estudar sem ninguém', -2, 3); return 'Você fez o próprio horário e as próprias provas. Algumas matérias andaram; outras, não.'; }),
      s('desistir', 'Deixar a universidade para depois', 'Primeiro, um emprego.', c => { casa(c, 3); sente(c, 'a universidade adiada', -4); return 'Você guardou a ideia numa gaveta, sem data.'; })
    ] },
  { id: 'p_salario', quem: ['pobre'], de: 18, ate: 23, quando: v => !!v.trabalho.atual && moraComFamiliaDeOrigem(v), titulo: 'O primeiro salário',
    texto: v => `Você recebeu. ${quem(v)} não pediu nada. A geladeira, sim.`,
    saidas: () => [
      s('combinado', 'Combinar uma parte fixa para a casa', 'O que a casa precisa de quem ganha. O resto é seu.', c => { c.v.origem.contribuicao = 'combinado'; casa(c, 6); return 'Vocês sentaram e fizeram a conta juntos. Passou a haver um dia do mês em que você é quem paga a luz.'; }, true),
      s('mais', 'Dar mais do que o combinado', 'A casa respira. Você demora mais para sair dela.', c => { c.v.origem.contribuicao = 'mais'; casa(c, 10); sente(c, 'sustentar a casa', 3, 2); return 'Quase tudo foi para a casa. Pela primeira vez em anos, sobrou no fim do mês — na casa, não na sua conta.'; }),
      s('nada', 'Guardar tudo para sair de casa', 'O dinheiro é seu. A casa repara.', c => { c.v.origem.contribuicao = 'nada'; casa(c, -8, 10); return 'Você guardou. Na janta, falou-se de outra coisa.'; })
    ] },
  { id: 'p_primeiro', quem: ['pobre'], de: 18, ate: 26, quando: v => !!v.educacao.matricula && !v.educacao.matricula.trancado, titulo: 'O primeiro da família',
    texto: v => `Ninguém da sua família tinha entrado numa faculdade. ${quem(v)} contou para a rua inteira, e não sabe o que é um crédito, um trancamento, um estágio.`,
    saidas: () => [
      s('contar', 'Explicar tudo em casa, com paciência', 'Leva tempo. Eles passam a entender o que você faz.', c => { casa(c, 8); sente(c, 'ser o primeiro da família na faculdade', 5); return 'Você desenhou a grade do curso num papel de pão. Passaram a perguntar das provas pelo nome das matérias.'; }, true),
      s('dois', 'Viver duas vidas: a de lá e a de casa', 'Mais fácil agora.', c => { casa(c, -4); sente(c, 'as duas vidas', -3, 3); return 'Na faculdade, você não falava de casa. Em casa, não falava da faculdade. Cansava dos dois lados.'; })
    ] },
  { id: 'p_conta', quem: ['pobre'], de: 24, ate: 40, quando: v => !!v.trabalho.atual && !moraComFamiliaDeOrigem(v), titulo: 'A família conta com você',
    texto: v => `Você é quem deu certo. ${quem(v)} ligou: o telhado da casa está caindo, e não há outro a quem pedir.`,
    saidas: v => [
      s('pagar', `Pagar o telhado (${fmt(valor56(v, 6000))})`, 'Sai da sua conta. A casa fica de pé.', c => { perder(c, 6000); casa(c, 10); sente(c, 'o telhado da casa dos pais', 3); return 'O telhado ficou pronto antes das chuvas. Você adiou o que ia comprar para você.'; }),
      s('parte', `Pagar uma parte (${fmt(valor56(v, 2500))}) e ajudar a achar o resto`, 'Menos peso para você; mais trabalho.', c => { perder(c, 2500); casa(c, 5); return 'Você pagou o material; um tio, a mão de obra. Demorou o dobro, e ficou pronto.'; }, true),
      s('nao', 'Dizer que não pode agora', 'A sua vida também tem conta.', c => { casa(c, -8, 8); sente(c, 'dizer não em casa', -4); return 'Puseram lona. Você pensa nisso quando chove.'; })
    ] },

  /* ---------- a família rica, a milionária e a bilionária ---------- */
  { id: 'r_baba', quem: RICOS, de: 6, ate: 8, titulo: 'Quem te cria',
    texto: v => `Quem te acorda, te dá banho e sabe o nome dos seus amigos é a babá. ${quem(v)} viaja a trabalho três semanas por mês.`,
    saidas: () => [
      s('baba', 'Ficar grudado na babá', 'Ela está sempre. Ela também é funcionária, e um dia vai embora.', c => { sente(c, 'a babá', 4); casa(c, -4); return 'Era para ela que você corria com o joelho ralado. Você tem mais fotos com ela do que com os seus pais.'; }, true),
      s('pedir', 'Pedir aos seus pais que fiquem', 'Criança pede. Às vezes ouvem.', c => { if (c.r.chance(0.4)) { casa(c, 10); return 'Um deles passou a jantar em casa às quartas. Você contava os dias pela quarta-feira.'; } casa(c, -2, 4); sente(c, 'os pais que não ficam', -4); return 'Explicaram que o trabalho paga tudo aquilo. Trouxeram um presente maior da viagem seguinte.'; })
    ] },
  { id: 'r_colegio', quem: ABASTADOS, de: 9, ate: 11, quando: v => !!v.educacao.basica, titulo: 'O colégio',
    texto: v => (fortunaDaFamilia56(v) === 'bilionaria' ? 'A família decide onde você estuda: o colégio internacional da cidade, um internato fora do país, ou a escola comum do bairro, "para ter os pés no chão".' : 'A família decide onde você estuda: o colégio mais caro da cidade, ou a escola boa e comum do bairro.'),
    saidas: v => [
      s('elite', 'O colégio mais caro', 'O melhor ensino que o dinheiro paga, e só gente como você em volta.', c => { const b = c.v.educacao.basica; if (b) { b.rede = 'privada'; b.desempenho = clamp(b.desempenho + 6); } reserva(c, -60000); return 'Três línguas, laboratório, turma de quinze. Você cresceu sem conhecer ninguém que andasse de ônibus.'; }, true),
      ...(fortunaDaFamilia56(v) === 'bilionaria' ? [s('internato', 'O internato fora do país', 'Outro idioma e portas no mundo inteiro. Você vê a família nas férias.', (c: Ctx56) => { const b = c.v.educacao.basica; if (b) { b.rede = 'privada'; b.desempenho = clamp(b.desempenho + 8); } reserva(c, -400000); casa(c, -10); sente(c, 'o internato', -6, 4); return 'Você aprendeu a língua em seis meses e a não chorar no dormitório em dois. Voltava no Natal, cada vez mais de visita.'; })] : []),
      s('comum', 'A escola comum do bairro', 'Gente de todo tipo. O sobrenome chama atenção.', c => { nota(c, 1); sente(c, 'a escola comum', 2); return 'O motorista parava a duas quadras, a seu pedido. Você fez amigos que frequentam a sua casa até hoje — e viu a cara deles na primeira vez em que entraram nela.'; })
    ] },
  { id: 'r_sobrenome', quem: RICOS, de: 12, ate: 13, titulo: 'O sobrenome',
    texto: () => 'Todo mundo na escola sabe de quem você é filho. Os convites chegam aos montes. Você não sabe quais são para você.',
    saidas: () => [
      s('testar', 'Passar um tempo sem convidar ninguém para a sua casa', 'Quem ficar, ficou por você. Podem ser poucos.', c => { sente(c, 'os amigos de verdade', 3, 2); return 'Sobraram dois. São os dois que você chama quando alguma coisa acontece.'; }, true),
      s('aproveitar', 'Aproveitar: a casa cheia, as festas, o grupo', 'É bom ser querido. Mesmo assim.', c => { sente(c, 'a casa cheia', 5); nota(c, -2); return 'A sua casa virou o lugar de todas as festas. Você nunca esteve sozinho, nem acompanhado.'; }),
      s('esconder', 'Esconder de quem você é filho, quando der', 'Em lugar novo, funciona por um tempo.', c => { sente(c, 'esconder o sobrenome', -2, 4); return 'No curso de férias, você deu só o primeiro nome. Foram as três melhores semanas do ano, até alguém procurar na internet.'; })
    ] },
  { id: 'r_seguranca', quem: ['bilionaria'], de: 14, ate: 15, titulo: 'O segurança',
    texto: () => 'Houve uma ameaça contra a família. A partir de hoje, você só sai de carro blindado, com dois seguranças. Os amigos combinaram de ir a pé ao cinema.',
    saidas: () => [
      s('aceitar', 'Aceitar as regras', 'Você fica seguro. A adolescência passa atrás de um vidro.', c => { sente(c, 'o carro blindado', -5, 3); casa(c, 3); return 'Você viu o filme com dois homens de terno na fileira de trás. Os amigos pararam de chamar para as coisas a pé.'; }, true),
      s('negociar', 'Negociar: seguranças à distância, sem terno', 'Meio-termo. Depende de convencer os seus pais.', c => { if (c.r.chance(0.6)) { casa(c, 2); sente(c, 'a liberdade combinada', 2); return 'Eles passaram a andar a trinta metros, de camiseta. Dava para fingir que não existiam.'; } casa(c, -3, 4); return 'Não houve acordo. "Quando você tiver filhos, vai entender."'; }),
      s('fugir', 'Escapar deles de vez em quando', 'Liberdade de verdade. Risco de verdade.', c => { if (c.r.chance(0.2)) { sente(c, 'o susto', -12, 10); casa(c, -6, 12); return 'Num sábado, um carro te seguiu por dez quadras. Não era nada, ou não foi desta vez. Você nunca mais escapou.'; } sente(c, 'as fugas', 6); casa(c, -4, 6); return 'Pela porta da cozinha, de boné. Foram as melhores tardes daquele ano. Em casa, ficaram sabendo de todas.'; })
    ] },
  { id: 'r_intercambio', quem: ABASTADOS, de: 15, ate: 16, quando: v => !!v.educacao.basica, titulo: 'O ano fora',
    texto: () => 'A família oferece um ano de intercâmbio: outro país, outra língua, tudo pago.',
    saidas: () => [
      s('ir', 'Ir', 'Uma língua a mais e um ano longe de todo mundo que você conhece.', c => { reserva(c, -90000); nota(c, 4); sente(c, 'o ano fora', 6, 3); c.v.fatos['berco56_intercambio'] = c.v.t; return 'Você voltou falando outra língua e sabendo lavar a própria roupa. Metade dos amigos daqui tinha mudado de turma.'; }, true),
      s('ficar', 'Ficar', 'Os amigos, o time, a vida que já existe.', c => { sente(c, 'ficar', 2); return 'Você ficou. Às vezes pensa em quem teria sido lá.'; })
    ] },
  { id: 'r_festa', quem: RICOS, de: 16, ate: 17, titulo: 'O cartão sem limite',
    texto: () => 'Você tem um cartão que nunca recusa. A turma descobriu. As noites ficaram longas, e a conta é sempre sua.',
    saidas: () => [
      s('freio', 'Pôr um limite para você mesmo', 'Alguns vão embora quando a conta deixa de ser sua.', c => { sente(c, 'pôr o próprio limite', 2); nota(c, 2); return 'Você passou a dividir a conta. O grupo encolheu pela metade em um mês.'; }, true),
      s('seguir', 'Seguir pagando', 'É só dinheiro, e há muito.', c => { reserva(c, -80000); nota(c, -5); sente(c, 'as noites longas', 4, 6); casa(c, -4, 6); return 'Um ano de noites que você lembra pela metade. A fatura chegou na mesa do seu pai.'; }),
      s('sumir', 'Largar essa turma', 'Fica mais quieto. Fica mais vazio.', c => { sente(c, 'largar a turma', -3); nota(c, 3); return 'Você parou de atender. Em dois meses, ninguém mais ligava.'; })
    ] },
  { id: 'r_dezoito', quem: ABASTADOS, de: 18, ate: 18, titulo: 'O presente dos dezoito',
    texto: v => `${quem(v)} pergunta o que você quer de dezoito anos.`,
    saidas: v => {
      const f = fortunaDaFamilia56(v);
      const carro = f === 'bilionaria' ? 900000 : f === 'milionaria' ? 220000 : 60000;
      const casaP = f === 'bilionaria' ? 6000000 : 900000;
      return [
        s('dinheiro', `O valor de um carro, em dinheiro (${fmt(valor56(v, carro))})`, 'Entra na sua conta. Você faz o que quiser.', c => { ganhar(c, carro, 'o presente de dezoito anos'); reserva(c, -carro); return `Caiu na conta: ${fmt(valor56(c.v, carro))}. Foi o primeiro dinheiro grande que era só seu.`; }, true),
        ...(f ? [s('casa', `O valor de um apartamento (${fmt(valor56(v, casaP))})`, 'Para sair de casa quando quiser. A família espera gratidão.', (c: Ctx56) => { ganhar(c, casaP, 'o presente de dezoito anos'); reserva(c, -casaP); casa(c, 2, 4); return `${fmt(valor56(c.v, casaP))} na conta, "para o seu apartamento". Veio com a frase: "agora é com você".`; })] : []),
        s('viagem', 'Uma viagem longa, sozinho', 'Nada que fique. Meses que ficam.', c => { reserva(c, -carro / 2); sente(c, 'a viagem dos dezoito', 10, -4); return 'Quatro meses de mochila, em lugares onde o seu sobrenome não queria dizer nada.'; }),
        s('nada', 'Nada', 'Você quer começar por conta própria.', c => { casa(c, 4); sente(c, 'não pedir nada', 3); return 'Você disse que não queria nada. O seu pai levou um tempo para entender, e depois contou para os amigos, orgulhoso.'; })
      ];
    } },
  { id: 'r_fundo', quem: RICOS, de: 18, ate: 21, titulo: 'O fundo',
    texto: v => `A família abriu um fundo no seu nome. ${quem(v)} quer combinar como ele funciona até os seus trinta anos.`,
    saidas: v => {
      const f = fortunaDaFamilia56(v);
      const mensal = f === 'bilionaria' ? 150000 : 25000;
      return [
        s('mesada', `Receber todo mês (${fmt(valor56(v, mensal))} até os 30)`, 'Você nunca vai precisar trabalhar. Nem vai saber se conseguiria.', c => { c.b.fundo = { mensal: valor56(c.v, mensal), ate: c.ano + Math.max(1, 30 - idade(c.v)) }; return `Combinado: ${fmt(valor56(c.v, mensal))} por mês, até os trinta. Aparece na conta no dia primeiro, haja o que houver.`; }, true),
        s('metade', `Receber a metade (${fmt(valor56(v, mensal / 2))}) enquanto estudar ou trabalhar`, 'Uma rede, não uma cama.', c => { c.b.fundo = { mensal: valor56(c.v, mensal / 2), ate: c.ano + Math.max(1, 30 - idade(c.v)) }; casa(c, 4); return 'Metade do valor, com uma condição que você mesmo propôs. O seu pai assinou sem discutir.'; }),
        s('recusar', 'Recusar o fundo', 'Você se sustenta. A porta fica aberta, e você sabe disso.', c => { casa(c, -2, 4); sente(c, 'recusar o fundo', 4, 3); return 'Você recusou. O fundo continua lá, com o seu nome, sem ninguém mexer.'; })
      ];
    } },
  { id: 'r_vaga', quem: RICOS, de: 21, ate: 27, quando: v => !v.trabalho.atual || v.trabalho.atual.salario < 12000, titulo: 'A vaga na empresa da família',
    texto: v => `${quem(v)} oferece um cargo na empresa da família: sala, salário de gerente, e o seu sobrenome na porta antes de você ter feito qualquer coisa.`,
    saidas: () => [
      s('aceitar', 'Aceitar', 'Você entra como gerente, hoje. Todos lá sabem por quê.', c => { contratar(c.v, c.r, ocupacao('gerente_adm'), 'oportunidade'); casa(c, 6); sente(c, 'a sala com o sobrenome', 2, 4); return 'Você ganhou uma sala e uma equipe que te chama de senhor. No café, as conversas param quando você chega.'; }),
      s('baixo', 'Aceitar, mas começando de baixo', 'Um cargo de entrada, com o salário dele. O respeito vem devagar, ou não vem.', c => { contratar(c.v, c.r, ocupacao('assistente_adm'), 'oportunidade'); casa(c, 3); sente(c, 'começar de baixo na empresa da família', 4); return 'Você pediu a mesa do fundo e o crachá comum. Metade achou admirável; a outra metade, teatro.'; }, true),
      s('fora', 'Recusar e fazer carreira fora', 'O que você conseguir será seu.', c => { casa(c, -4, 6); sente(c, 'fazer carreira fora', 3); return 'Você agradeceu e recusou. "A porta está aberta", disse o seu pai, e mudou de assunto.'; })
    ] },
  { id: 'r_sucessao', quem: RICOS, de: 28, ate: 40, titulo: 'A sucessão',
    texto: v => `${quem(v)} envelheceu e quer saber: você assume os negócios da família, ou eles vão para um gestor de fora?`,
    saidas: () => [
      s('assumir', 'Preparar-se para assumir', 'Anos aprendendo o negócio. A sua vida passa a ser a empresa.', c => { casa(c, 12); sente(c, 'a sucessão', 2, 8); c.v.fatos['berco56_sucessor'] = c.v.t; return 'Você passou a frequentar as reuniões do conselho, calado no primeiro ano. O seu nome entrou nos documentos.'; }),
      s('gestor', 'Deixar com um gestor e ficar como herdeiro', 'Você segue a sua vida. A empresa segue a dela.', c => { casa(c, -2, 2); return 'Contrataram um gestor de fora. Você recebe os relatórios uma vez por ano, e lê o resumo.'; }, true),
      s('abrir', 'Dizer que não quer nada disso', 'Liberdade inteira. Uma mágoa do mesmo tamanho.', c => { casa(c, -12, 14); sente(c, 'recusar a herança de trabalho', 4, 4); return 'Você disse que aquela vida não era a sua. O seu pai ouviu de pé, olhando a janela.'; })
    ] },
  { id: 'r_manchete', quem: ['bilionaria'], de: 19, ate: 45, titulo: 'A manchete',
    texto: () => 'Uma revista publicou a lista das maiores fortunas do país, com uma foto sua tirada na rua: "os herdeiros".',
    saidas: () => [
      s('silencio', 'Não responder', 'Passa em duas semanas. A foto fica na internet.', c => { sente(c, 'a manchete', -3, 3); return 'Você não respondeu. Durante duas semanas, desconhecidos te olharam com uma cara que você aprendeu a reconhecer.'; }, true),
      s('causa', 'Usar a atenção para uma causa', 'Vão dizer que é marketing. Algum dinheiro chega a quem precisa.', c => { reserva(c, -500000); sente(c, 'a causa', 5); return 'Você deu uma entrevista só, sobre uma fundação. Metade dos comentários era de deboche. A fundação recebeu doações por meses.'; }),
      s('sumir', 'Passar um tempo fora do país', 'Sossego, e distância de tudo.', c => { sente(c, 'o tempo fora', 2, -3); casa(c, -3); return 'Três meses num lugar onde ninguém lia aquela revista.'; })
    ] },
  { id: 'r_partilha', quem: ['bilionaria'], de: 30, ate: 50, titulo: 'A doação em vida',
    texto: v => `${quem(v)} quer adiantar uma parte da herança aos filhos, "para ver vocês usarem enquanto estou aqui".`,
    saidas: v => [
      s('aceitar', `Aceitar (${fmt(valor56(v, 40000000))})`, 'Uma fortuna no seu nome, agora. E os irmãos e a imprensa olhando o que você faz com ela.', c => { const q = Math.min(valor56(c.v, 40000000), Math.round((c.v.origem.reserva ?? 0) * 0.2)); receberGanho(c.v, q, 'a doação em vida da família'); c.v.origem.reserva = Math.max(0, (c.v.origem.reserva ?? 0) - q); casa(c, 4); return `${fmt(q)} passaram para o seu nome. Pela primeira vez, a fortuna era sua, e não "da família".`; }, true),
      s('esperar', 'Pedir que fique como está', 'Nada muda. Você não precisa.', c => { casa(c, 3); return 'Você disse que não tinha pressa. Ele pareceu aliviado, e um pouco decepcionado.'; })
    ] }
];
const casoDe = (id: string) => CASOS_BERCO56.find(c => c.id === id);

/* ------------------------------------------------------------------ o estado */

export const berco56De = (v: Vida): EstadoBerco56 => (v.berco56 ??= { ano: 0, vistos: {}, livro: [] });
const ctx = (v: Vida, id: string): Ctx56 => ({ v, b: berco56De(v), r: rngDe(v.id, 'berco56', id, anoDe(v.t)), ano: anoDe(v.t) });

/** A situação à espera de resposta (só lê). */
export function casoAberto56(v: Vida): { caso: CasoBerco56; texto: string; saidas: Saida56[] } | undefined {
  const c = v.berco56?.caso ? casoDe(v.berco56.caso) : undefined;
  return c ? { caso: c, texto: c.texto(v), saidas: c.saidas(v) } : undefined;
}
/** A situação que cabe neste ano: a mais antiga ainda não vivida, da idade e do berço de agora. */
export function proximoCaso56(v: Vida): CasoBerco56 | undefined {
  if (!principal(v)) return undefined;
  const i = idade(v), berco = bercoDe56(v), vistos = v.berco56?.vistos ?? {};
  return CASOS_BERCO56.filter(c => vistos[c.id] === undefined && c.quem.includes(berco) && i >= c.de && i <= c.ate && (!c.quando || c.quando(v))).sort((a, b) => a.ate - b.ate || a.de - b.de)[0];
}
function resolver(v: Vida, id: string, saidaId: string, pelaFamilia: boolean): string {
  const c = casoDe(id)!;
  const x = ctx(v, id);
  const o = c.saidas(v).find(y => y.id === saidaId)!;
  const t = o.fazer(x);
  x.b.vistos[id] = x.ano;
  x.b.caso = undefined;
  const texto = `${c.titulo}. ${pelaFamilia ? 'Você não decidiu, e a casa decidiu por você. ' : ''}${t}`;
  x.b.livro.unshift({ ano: x.ano, texto });
  if (x.b.livro.length > 30) x.b.livro.length = 30;
  escrever(v, { texto, relevancia: 'biografia', tema: 'familia', escolha: !pelaFamilia });
  return t;
}

/* ------------------------------------------------------------------ o que o berço dá agora */

export interface LinhaDoBerco56 { oque: string; valor: string; tem: boolean }
/** O que a casa de origem cobre neste momento, lido das mesmas contas que o orçamento usa. */
export function oQueOBercoDa56(v: Vida): LinhaDoBerco56[] {
  const i = idade(v);
  if (!principal(v)) return [];
  const rec = recursosDaFamilia(v);
  const out: LinhaDoBerco56[] = [];
  const linha = (oque: string, n: number, sem: string, sufixo = ' por mês') => out.push({ oque, valor: n > 0 ? `${fmt(n)}${sufixo}` : sem, tem: n > 0 });
  if (i >= 8 && i < 18) linha('Mesada', mesadaDaFamilia(v), 'não há: a casa não tem sobra');
  if (i >= 14 && i < 27) linha('Mensalidade de escola ou faculdade que a família aguenta', familiaPagaEstudo(v), 'não há: o estudo pago é com você');
  if (i >= 15 && i < 25) out.push({ oque: 'Cursinho', valor: familiaPagaCursinho(v) ? 'a família paga' : 'a família não consegue pagar', tem: familiaPagaCursinho(v) });
  if (i >= 17 && i < 26) linha('Ajuda para morar fora enquanto estuda', ajudaMensalDaFamilia(v) || 0, moraComFamiliaDeOrigem(v) ? 'só vale morando fora, estudando' : 'não há');
  const b = v.berco56?.fundo;
  if (b && anoDe(v.t) <= b.ate) out.push({ oque: 'O fundo no seu nome', valor: `${fmt(b.mensal)} por mês, até ${b.ate}`, tem: true });
  out.push({ oque: 'Guardado na casa de origem', valor: rec.reserva > 0 ? fmt(rec.reserva) : 'nada', tem: rec.reserva > 0 });
  return out;
}
export const nomeDoBerco56 = (v: Vida) => NOME_BERCO56[bercoDe56(v)];

/* ------------------------------------------------------------------ as ações e o ano */

export function dispBerco56(v: Vida, op: OpBerco56): Veredito {
  const a = casoAberto56(v);
  if (!a || a.caso.id !== op.id) return bloqueio('incompativel', 'Essa situação não está à sua espera.');
  return a.saidas.some(o => o.id === op.escolha) ? PERMITIDO : bloqueio('impossivel', 'Essa saída não existe.');
}
export function fazerBerco56(v: Vida, op: OpBerco56): string { return resolver(v, op.id, op.escolha, false); }

export function anoDoBerco56(v: Vida): void {
  const ano = anoDe(v.t);
  // O fundo: doze meses de depósito, enquanto a fortuna existir.
  const b = v.berco56;
  if (b?.fundo) {
    if (ano > b.fundo.ate || !fortunaDaFamilia56(v)) { b.livro.unshift({ ano, texto: ano > b.fundo.ate ? 'O fundo chegou ao fim combinado: os depósitos pararam.' : 'O fundo parou: a fortuna da família não existe mais.' }); b.fundo = undefined; }
    else { receberGanho(v, b.fundo.mensal * 12, 'o fundo da família'); v.origem.reserva = Math.max(0, (v.origem.reserva ?? 0) - b.fundo.mensal * 12); }
  }
  // A situação que ficou sem resposta: a casa decide.
  if (b?.caso) { const c = casoDe(b.caso); const padrao = c?.saidas(v).find(o => o.padrao) ?? c?.saidas(v)[0]; if (c && padrao) resolver(v, c.id, padrao.id, true); else b.caso = undefined; }
  if (v.morte) return;
  const prox = proximoCaso56(v);
  if (!prox) return;
  const e = berco56De(v);
  e.caso = prox.id; e.ano = ano;
  // Quem joga precisa saber que há algo à espera (a resposta fica em Dinheiro e lugares › Dinheiro, no berço).
  escrever(v, { texto: `Em casa: ${prox.titulo.charAt(0).toLowerCase() + prox.titulo.slice(1)}. A resposta é sua, em Dinheiro e lugares › Dinheiro; sem ela, a casa decide na virada do ano.`, relevancia: 'cotidiano', tema: 'familia' });
}

registrarExtra38(['berco56'], dispBerco56 as never, fazerBerco56 as never);
registrarGanchoDoAno39(v => anoDoBerco56(v));
