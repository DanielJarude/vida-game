/**
 * VIDA 71 · o que cada programa deixa na mesa quando acaba (folha). Dois casos por temporada, conforme o lugar em que a
 * pessoa ficou, quem ela conheceu e a vida para onde ela volta. As propostas da fama continuam na VIDA 70.
 */
import type { Genero, Dominio } from '../../tipos';
import type { CtxVida71, Programa71 } from './vidaNoReality71';

export interface CtxDepois71 { c: CtxVida71; lugar: number; de: number; pub: number; /** Quem do elenco mais confia e quem menos confia em você. */ perto?: { nome: string; genero: Genero; conf: number }; longe?: { nome: string; genero: Genero; conf: number }; alianca: boolean; feito: string; saude: number; hab: number }
/** d: sai (ou entra, se negativo), em valor de base; nome: fama; h: quanto se aprende. */
export interface EfDepois71 { d?: number; nome?: number; feliz?: number; e?: number; saude?: number; h?: number; job?: number; par?: number; cria?: number }
export interface Depois71 { id: string; f: Programa71; quando: (x: CtxDepois71) => boolean; peso?: number; t: string; x: string; ops: { r: string; e: EfDepois71; txt: string }[] }
export const HAB71: Record<Programa71, Dominio> = { cozinha: 'cozinha', ilha: 'natacao', musica: 'musica' };
const daComida = (x: CtxDepois71) => x.c.oc?.setor === 'alimentacao';
const d = (f: Programa71, id: string, quando: Depois71['quando'], t: string, x: string, ops: Depois71['ops'], peso = 1): Depois71 => ({ f, id, quando, t, x, ops, peso });

export const DEPOIS71: Depois71[] = [
  d('cozinha', 'jantares', x => x.lugar <= 2 && !daComida(x), 'Oito lugares na sua sala', 'Desconhecidos querem pagar para jantar na sua casa aos sábados, comendo "{feito}".', [
    { r: 'Abrir a sala aos sábados', e: { d: -9000, h: 3, e: 5 }, txt: 'O primeiro mês esgotou em um dia. Um cliente lavou a louça sem ninguém pedir.' }, { r: 'Fazer um jantar só, para amigos', e: { d: 500, feliz: 6 }, txt: 'Vieram onze para oito lugares. Alguém comeu em pé, feliz.' }, { r: 'Guardar a panela', e: { e: -4 }, txt: 'No sábado, você jantou pão com ovo. Estava ótimo.' }], 3),
  d('cozinha', 'colega_panela', x => daComida(x), 'O balcão encheu', 'Quem vive de comida e aparece na televisão tem fila na porta. Todos pedem "{feito}".', [
    { r: 'Pôr o prato no cardápio', e: { job: 8, e: 4, h: 2 }, txt: 'Quarenta por dia. Você já sonha com ele, e não é um sonho bom.' }, { r: 'Servir só às sextas', e: { job: 4, nome: 1 }, txt: 'A sexta virou assunto da semana inteira.' }, { r: 'Não servir', e: { feliz: 3, job: -2 }, txt: 'Você explicou que aquilo foi um dia. Metade entendeu.' }], 5),
  d('cozinha', 'video_erro', x => x.lugar >= 4, 'O vídeo do seu erro', 'Dois milhões de pessoas viram você provar "{feito}" e fazer aquela cara.', [
    { r: 'Rir junto e ensinar o prato certo', e: { nome: 2, h: 2 }, txt: 'O segundo vídeo passou o primeiro. Título: "Agora vai".' }, { r: 'Sumir das redes por um mês', e: { e: -6, nome: -1 }, txt: 'Em três semanas, o assunto era outro.' }], 3),
  d('cozinha', 'caderno', x => (x.perto?.conf ?? 0) >= 60, '{perto} mandou um caderno', 'Receitas escritas à mão, com manchas de verdade. Uma delas é a sua, copiada da bancada.', [
    { r: 'Copiar tudo e devolver', e: { h: 4, feliz: 4 }, txt: 'Você copiou em três noites. Devolveu com uma receita a mais.' }, { r: 'Cozinhar uma por semana', e: { d: 700, h: 6 }, txt: 'Na oitava semana, a sua casa cheirava a outra família.' }], 2),
  d('cozinha', 'em_casa', x => x.c.r.mora.some(m => !m.p.especie), 'Em casa, ninguém cozinha mais', 'Desde que você voltou, todos sentam e esperam. Alguém já perguntou se tem menu.', [
    { r: 'Fazer uma escala', e: { feliz: 3, e: -3 }, txt: 'Terça é dia de macarrão queimado. Todos elogiam, por solidariedade.' }, { r: 'Cozinhar todos os dias', e: { h: 4, e: 6 }, txt: 'Comeram muito bem. Você, de pé, depois.' }], 2),
  d('cozinha', 'pote', x => !!x.c.oc && !daComida(x), 'O seu pote de almoço', 'No trabalho, abrem a geladeira só para ver o que você trouxe.', [
    { r: 'Levar para todos numa sexta', e: { d: 350, job: 6 }, txt: 'Sobrou uma colher. Houve disputa.' }, { r: 'Trancar o pote', e: { job: -2, feliz: 2 }, txt: 'Cadeado pequeno, recado claro.' }], 2),

  d('ilha', 'corpo_volta', x => x.saude < 85, 'O corpo voltou diferente', 'Você acorda às cinco, come depressa e guarda castanha no bolso.', [
    { r: 'Fazer os exames e descansar', e: { d: 900, saude: 6, e: -4 }, txt: 'Ferro baixo, sono em dia. O bolso do casaco ainda tem castanha.' }, { r: 'Voltar direto à rotina', e: { e: 5, h: 1 }, txt: 'No terceiro dia, você olhou pela janela e calculou onde faria o abrigo.' }], 3),
  d('ilha', 'turma', x => x.alianca, 'Um encontro da turma', '{perto} quer juntar todo mundo. Sem câmera e com comida.', [
    { r: 'Fazer na sua casa', e: { d: 600, feliz: 7 }, txt: 'Acabou o arroz às nove da noite. Ninguém reclamou: era arroz.' }, { r: 'Ir por uma hora', e: { feliz: 3 }, txt: 'Vocês riram do conselho. Quase todos.' }, { r: 'Não ir', e: { feliz: -2, e: -2 }, txt: 'Mandaram uma foto. Havia uma cadeira vazia com o seu nome num coco.' }], 3),
  d('ilha', 'palestra', x => !x.alianca, 'Uma palestra sobre equipe', 'Uma empresa quer ouvir você sobre trabalho em grupo. Ninguém contou que você não fez aliança.', [
    { r: 'Contar a verdade', e: { d: -5000, nome: 1, feliz: 3 }, txt: 'O título virou "O que não fazer numa ilha". Pediram bis.' }, { r: 'Dizer o que querem ouvir', e: { d: -7000, feliz: -3 }, txt: 'Bateram palma na palavra sinergia. Você também, sem querer.' }, { r: 'Recusar', e: {}, txt: 'Chamaram outra pessoa do elenco. Falou por três horas.' }], 3),
  d('ilha', 'banho', x => x.c.r.mora.some(m => !m.p.especie), 'Quarenta minutos de banho', 'A porta do banheiro está fechada, a água correndo, e há fila em casa.', [
    { r: 'Sair e pedir desculpa', e: { feliz: 3 }, txt: 'Você saiu de toalha e contou da água racionada. Deram mais dez minutos.' }, { r: 'Ficar até a água esfriar', e: { e: -6, d: 150 }, txt: 'Foi o melhor dia desde a balsa.' }]),
  d('ilha', 'quintal', x => !!(x.c.crianca ?? x.c.neto), 'Um abrigo no quintal', 'Uma criança da família quer dormir num teto de folha, igual ao da televisão.', [
    { r: 'Fazer juntos', e: { feliz: 7, cria: 6, e: -2 }, txt: 'Aguentou até as onze. Depois, os dois no sofá, com folha no cabelo.' }, { r: 'Ensinar só o fogo de mentira', e: { feliz: 3, cria: 3 }, txt: 'Papel laranja e uma lanterna. Esquentou do mesmo jeito.' }], 4),
  d('ilha', 'traidor', x => (x.longe?.conf ?? 100) <= 22, '{longe} no mesmo mercado', 'Diante das bananas. Da última vez, havia uma tocha entre vocês.', [
    { r: 'Oferecer a melhor penca', e: { feliz: 5, e: -3 }, txt: 'Riram os dois. A moça do caixa quis foto.' }, { r: 'Virar no corredor dos sabões', e: { e: 3 }, txt: 'Vocês se encontraram de novo no caixa, com o mesmo sabão.' }], 2),

  d('musica', 'contrato', x => x.lugar <= 2, 'Um contrato de quarenta páginas', 'Cinco anos, três discos e uma cláusula estranha na página trinta e um.', [
    { r: 'Assinar agora', e: { d: -45000, nome: 3, e: 8, feliz: -3 }, txt: 'O primeiro disco saiu em dois meses. Você não escolheu nenhuma música.' }, { r: 'Levar a alguém que entenda', e: { d: -21000, nome: 2 }, txt: 'A cláusula dava a eles o seu nome artístico. Saiu.' }, { r: 'Recusar e cantar onde quiser', e: { h: 4, feliz: 6 }, txt: 'Na sexta, no bar da esquina, cantaram junto do primeiro verso ao último.' }], 5),
  d('musica', 'bar', x => x.lugar > 2, 'As sextas de um bar', 'Cachê pequeno, plateia fiel e um microfone que dá choque.', [
    { r: 'Aceitar por uma temporada', e: { d: -4200, h: 5, e: 3 }, txt: 'Na terceira sexta, uma mesa pediu "{feito}" duas vezes.' }, { r: 'Cantar uma noite só', e: { d: -500, feliz: 4 }, txt: 'Você cantou de casaco, por causa do choque.' }, { r: 'Guardar o microfone', e: { e: -3 }, txt: 'O chuveiro ficou com exclusividade.' }], 3),
  d('musica', 'dueto', x => (x.perto?.conf ?? 0) >= 62, '{perto} quer gravar com você', 'Uma tarde, um microfone, e uma música que vocês dois sabem.', [
    { r: 'Gravar', e: { d: 800, nome: 1, feliz: 6, h: 2 }, txt: 'Na gravação dá para ouvir alguém rindo no segundo verso. Ficou.' }, { r: 'Deixar para um dia', e: { feliz: 1 }, txt: 'Chegou um áudio com a outra metade da música. Só para lembrar.' }], 3),
  d('musica', 'garganta', x => x.c.r.idade >= 40 || x.saude < 65, 'A garganta reclama', 'Três meses de agudo. De manhã, a voz chega meia hora depois de você.', [
    { r: 'Fazer sessões com quem cuida de voz', e: { d: 1200, h: 3, saude: 2 }, txt: 'Canudo, copo de água e bolhas. A vizinhança prefere assim.' }, { r: 'Falar menos por um mês', e: { e: -4 }, txt: 'Descobriram em casa que você ouve muito bem.' }], 2),
  d('musica', 'casamento', x => !!(x.c.irmao ?? x.c.amigo), 'Pedem para você cantar numa festa', 'Um casamento na família. Acham que é presente; você acha que é trabalho.', [
    { r: 'Cantar de presente', e: { feliz: 5, h: 1 }, txt: 'Choraram na entrada, na valsa e na conta do bolo.' }, { r: 'Cobrar metade', e: { d: -1200, feliz: -1 }, txt: 'Pagaram num envelope. No cartão, um desenho de microfone.' }, { r: 'Ir só para comer', e: { feliz: 2, e: -2 }, txt: 'Às onze, alguém pôs o microfone na sua mão mesmo assim.' }]),
  d('musica', 'fila_banco', () => true, 'Cantaram para você na rua', 'Na fila, uma pessoa começou "{feito}" no tom errado e olhou, esperando.', [
    { r: 'Entrar na segunda voz', e: { nome: 1, feliz: 5 }, txt: 'A fila inteira cantou o refrão. Perderam a senha.' }, { r: 'Aplaudir', e: { feliz: 2 }, txt: 'Você aplaudiu de verdade. Fizeram uma reverência.' }])
];
