/**
 * VIDA 74 · O ANO DE QUEM MORA NO ALOJAMENTO DO CLUBE. São as situações da cidade nova: o quarto, a escola em que ninguém
 * conhece você, a visita da família, a estrada de volta. Só acontecem com quem está lá (`noAlojamento74`), e cada uma
 * acontece uma vez; as que voltam mudam com a idade.
 */
import type { Conteudo, Ctx } from './base';
import { cognicao, estresse, feliz, forma, prox } from './efeitos';
import * as P from './papeis';
import { municipio } from '../dados/lugares';
import { noAlojamento74 } from '../sistemas/domicilio';
import { oClube } from '../dados/clubes';

const la = (c: Ctx) => noAlojamento74(c.v);
const aqui = (c: Ctx) => municipio(c.v.moradia.municipioId).nome;
const casa = (c: Ctx) => municipio(c.v.moradia.alojamento74!.casa.municipioId).nome;
const clube = (c: Ctx) => oClube(c.v.caminhos.esporte!.clube);
const novo = (c: Ctx) => c.v.t - c.v.moradia.tInicio <= 12;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const ACONTECIMENTOS_74_ALOJAMENTO: Conteudo[] = [
  { id: 'aloj74_chegada', tipo: 'decisao', idade: [14, 21], tema: 'lugar', garantido: true, prioritario: true, prioridade: 4, papeis: { adulto: P.genitor },
    quando: c => la(c) && novo(c),
    titulo: c => `A primeira noite em ${aqui(c)}`,
    texto: c => `Quatro beliches, oito armários, uma janela que dá para o campo de treino. ${c.p.adulto.nome} arrumou a sua cama, arrumou de novo e ficou sem mais nada para arrumar. O ônibus de volta para ${casa(c)} sai às seis.`,
    opcoes: [
      { id: 'portao', texto: 'Ir até o portão e acenar até o fim', consequencia: () => 'Dói mais hoje. Vocês saem mais perto.',
        resolver: c => ({ texto: `${c.p.adulto.nome} acenou do ônibus com o lado errado da mão, segurando o lenço. Você voltou para o quarto e já sabia onde ficava o interruptor.`, memoria: `Foi morar no alojamento, em ${aqui(c)}, e acenou no portão até o ônibus sumir.`, relevancia: 'biografia' as const, efeito: () => { prox(c, 'adulto', 6); estresse(c, 3); } }) },
      { id: 'quarto', texto: 'Despedir-se logo e conhecer o quarto', consequencia: () => 'Mais leve hoje. O time conhece você primeiro.',
        resolver: c => ({ texto: 'Em dez minutos você sabia o apelido de todo mundo e já tinha o seu. Só de noite viu o bilhete embaixo do travesseiro.', memoria: `Foi morar no alojamento, em ${aqui(c)}. Na primeira noite, achou um bilhete de ${c.p.adulto.nome} no travesseiro.`, relevancia: 'biografia' as const, efeito: () => { feliz(c, 3); prox(c, 'adulto', 2); } }) }
    ] },
  { id: 'aloj74_visita', tipo: 'decisao', idade: [14, 21], tema: 'familia', repetir: 3, papeis: { adulto: P.genitor },
    quando: c => la(c) && !novo(c),
    titulo: 'Visita no domingo',
    texto: c => c.vezes ? `${c.p.adulto.nome} veio de novo de ${casa(c)}, com a mesma bolsa térmica. Desta vez trouxe comida para o quarto inteiro, porque da outra não sobrou para você.` : `${c.p.adulto.nome} viajou de ${casa(c)} para ver o jogo. Você passou os noventa minutos no banco.`,
    opcoes: [
      { id: 'cidade', texto: c => `Mostrar ${aqui(c)}`, consequencia: () => 'Um dia bom, de pernas cansadas.',
        resolver: c => ({ texto: `Você mostrou a padaria, a praça e o caminho da escola. ${c.p.adulto.nome} perguntou o preço de tudo e concluiu que dava para viver ali.`, memoria: null, efeito: () => { prox(c, 'adulto', 6); feliz(c, 4); } }) },
      { id: 'verdade', texto: 'Contar que está difícil', consequencia: () => 'Alivia você. Preocupa quem veio.',
        resolver: c => ({ texto: `${c.p.adulto.nome} ouviu sem interromper e disse que a sua cama continuava feita. Não disse para voltar. Você reparou nisso.`, memoria: `Contou a ${c.p.adulto.nome} que a vida no alojamento estava difícil.`, efeito: () => { prox(c, 'adulto', 8); estresse(c, -7); } }) }
    ] },
  { id: 'aloj74_corte', tipo: 'decisao', idade: [14, 21], tema: 'amizade',
    quando: c => la(c) && !novo(c),
    titulo: 'O armário vazio',
    texto: c => `Depois do almoço, chamaram um nome na secretaria. Às três da tarde, o armário ao lado do seu estava aberto e vazio. ${cap(clube(c))} dispensou quem dormia na cama de cima.`,
    opcoes: [
      { id: 'rodoviaria', texto: 'Ir junto até a rodoviária', consequencia: () => 'Você perde o treino da tarde.',
        resolver: c => ({ texto: 'Vocês falaram de videogame até o ônibus encostar. No último minuto veio um abraço rápido e um par de chuteiras: "ficam apertadas em mim mesmo".', memoria: 'Levou à rodoviária um colega que o clube dispensou, e voltou com um par de chuteiras.', relevancia: 'biografia' as const, efeito: () => { feliz(c, 1); estresse(c, 2); forma(c, -1); } }) },
      { id: 'treino', texto: 'Treinar mais forte', consequencia: () => 'O corpo responde. O medo vai junto.',
        resolver: c => ({ texto: 'Ninguém falou do armário no vestiário. Todo mundo correu um pouco mais.', memoria: null, efeito: () => { forma(c, 4); estresse(c, 5); } }) }
    ] },
  { id: 'aloj74_sotaque', tipo: 'acontecimento', idade: [14, 21], tema: 'lugar', quando: c => la(c),
    narrar: c => ({ texto: `Em ${aqui(c)}, riam do jeito como você falava. No feriado, em ${casa(c)}, disseram que você tinha voltado falando diferente.`, relevancia: 'cotidiano' }) },
  { id: 'aloj74_prova', tipo: 'decisao', idade: [14, 18], tema: 'estudo', quando: c => la(c) && !!c.v.educacao.basica,
    titulo: 'Prova na segunda, jogo no domingo',
    texto: () => 'A viagem são quatro horas de ônibus para ir e quatro para voltar. A prova é às sete da manhã de segunda, e a matéria está inteira na mochila, fechada.',
    opcoes: [
      { id: 'onibus', texto: 'Estudar no ônibus, com a lanterna', consequencia: () => 'A escola agradece. O descanso, não.',
        resolver: c => ({ texto: 'Alguém dormiu no seu ombro na página doze. Na segunda, três do time pediram o seu resumo.', memoria: null, efeito: () => { cognicao(c, 2); estresse(c, 3); } }) },
      { id: 'dormir', texto: 'Dormir e jogar bem', consequencia: () => 'As pernas chegam descansadas ao jogo. A prova fica por conta da sorte.',
        resolver: c => ({ texto: 'Jogou bem. Na prova, desenhou um campo no canto da folha e entregou cedo.', memoria: null, efeito: () => { forma(c, 2); feliz(c, 2); cognicao(c, -1); } }) }
    ] },
  { id: 'aloj74_cozinha', tipo: 'acontecimento', idade: [14, 21], tema: 'amizade', quando: c => la(c) && !novo(c),
    narrar: c => ({ texto: 'A cozinheira do alojamento guarda em segredo o prato de quem chega tarde do treino. Você descobriu que o segredo era para todos os trinta e dois.', relevancia: 'cotidiano', efeito: () => feliz(c, 2) }) },
  { id: 'aloj74_ferias', tipo: 'acontecimento', idade: [15, 21], tema: 'familia', quando: c => la(c) && !novo(c) && P.genitor(c.v).length > 0,
    narrar: c => ({ texto: `Nas férias do clube, voltou para ${casa(c)}. O quarto era o mesmo, com uma tábua de passar no meio. Na segunda semana, já sentia falta do barulho do beliche.`, relevancia: 'cotidiano', efeito: () => { feliz(c, 3); estresse(c, -4); } }) },
  { id: 'aloj74_falta', tipo: 'decisao', idade: [14, 21], tema: 'familia', papeis: { avo: P.avo }, quando: c => la(c) && !novo(c),
    titulo: 'A festa que cai em dia de jogo',
    texto: c => `${c.p.avo.nome} faz aniversário no sábado, em ${casa(c)}, com a família toda. No mesmo sábado, você pode jogar.`,
    opcoes: [
      { id: 'jogar', texto: 'Ficar e jogar', consequencia: () => 'O time conta com você. A cadeira fica vazia lá.',
        resolver: c => ({ texto: `Você entrou aos vinte do segundo tempo. À noite recebeu uma foto da mesa, com um prato feito na frente da sua cadeira.`, memoria: `Perdeu a festa de ${c.p.avo.nome} para jogar.`, efeito: () => { forma(c, 2); prox(c, 'avo', -2); } }) },
      { id: 'ir', texto: 'Pedir dispensa e ir à festa', consequencia: () => 'A família não esquece. O treinador também não.',
        resolver: c => ({ texto: `${c.p.avo.nome} apresentou você a cada convidado como "o futuro da família". O time ganhou sem você, e isso você também soube.`, memoria: `Deixou de jogar para ir à festa de ${c.p.avo.nome}.`, efeito: () => { prox(c, 'avo', 8); feliz(c, 4); estresse(c, 3); } }) }
    ] },
  { id: 'aloj74_bairro', tipo: 'acontecimento', idade: [15, 21], tema: 'lugar', quando: c => la(c) && c.v.t - c.v.moradia.tInicio >= 18,
    narrar: c => ({ texto: `Uma pessoa perdida pediu informação na rua, em ${aqui(c)}, e você soube responder. Foi o dia em que a cidade virou sua.`, relevancia: 'cotidiano', efeito: () => feliz(c, 3) }) }
];
