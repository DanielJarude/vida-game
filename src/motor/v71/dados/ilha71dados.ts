/**
 * VIDA 71 · o programa da ilha em dados: os lugares, o tempo, as provas, quem está lá e o que acontece no acampamento
 * (folha). Cada temporada sorteia o lugar, a sequência do tempo, cinco provas e sete pessoas; a segunda evita a primeira.
 */
import type { Caso71 } from '../retrato71';
import type { Dominio } from '../../tipos';

export type Clima71 = 'sol' | 'chuva' | 'vento' | 'frio';
export interface Lugar71i { t: string; s: string; climas: Clima71[]; /** O que a noite come a mais, e o que cada tarefa rende. */ sede: number; brasa: number; agua: number; comida: [number, number]; pesca: string; folha: string; amuleto: string }
export const LUGARES71: Record<string, Lugar71i> = {
  coral: { t: 'Uma praia de coqueiros', s: 'Bonita na foto. A água doce fica a dois quilômetros.', climas: ['sol', 'chuva', 'vento', 'chuva', 'sol', 'sol'], sede: 4, brasa: 0, agua: 38, comida: [5, 55], pesca: 'Pescar com linha', folha: 'folha de coqueiro', amuleto: 'uma concha pintada' },
  mangue: { t: 'Um braço de mangue', s: 'Lama até o joelho, caranguejo e mosquito. Água não falta.', climas: ['chuva', 'chuva', 'sol', 'vento', 'chuva', 'sol'], sede: -4, brasa: 5, agua: 42, comida: [14, 44], pesca: 'Catar caranguejo', folha: 'galho trançado', amuleto: 'um osso entalhado' },
  rochedo: { t: 'Uma ilha de pedra', s: 'Vento, frio e ninguém por perto além das gaivotas.', climas: ['vento', 'frio', 'sol', 'vento', 'chuva', 'frio'], sede: -6, brasa: 7, agua: 38, comida: [16, 40], pesca: 'Arrancar mexilhão da pedra', folha: 'pedra e musgo', amuleto: 'uma pedra furada' },
  duna: { t: 'Uma costa de dunas', s: 'Areia de um lado, mar do outro, e uma sombra só.', climas: ['sol', 'vento', 'sol', 'frio', 'vento', 'sol'], sede: 6, brasa: -4, agua: 40, comida: [8, 52], pesca: 'Pescar na arrebentação', folha: 'capim seco', amuleto: 'uma garrafa com um nó dentro' }
};
export const CEU71: Record<Clima71, string> = {
  sol: 'Céu limpo, muito calor: a água acaba mais rápido', chuva: 'Vem chuva à noite: sem abrigo, o fogo apaga', vento: 'Vem ventania: o abrigo vai perder uma parte', frio: 'Vem noite gelada: sem fogo, ninguém dorme'
};

export type Forca71 = 'corpo' | 'agua' | 'pe' | 'cabeca' | 'mao';
export const FORCA71: Record<Forca71, { diz: string; ajuda: Dominio[] }> = {
  corpo: { diz: 'conta o preparo do corpo', ajuda: ['atletismo', 'lutas'] }, agua: { diz: 'conta saber nadar', ajuda: ['natacao'] }, pe: { diz: 'conta o equilíbrio', ajuda: ['danca'] }, cabeca: { diz: 'conta a cabeça', ajuda: ['exatas', 'xadrez'] }, mao: { diz: 'conta a habilidade com as mãos', ajuda: ['manual', 'desenho'] }
};
export interface Prova71i { id: string; grupo: boolean; t: string; s: string; forca: Forca71 }
const p = (id: string, grupo: boolean, forca: Forca71, t: string, s: string): Prova71i => ({ id, grupo, forca, t, s });
export const PROVAS71: Prova71i[] = [
  p('corda', true, 'corpo', 'A corda no mar', 'As duas tribos puxam. A que largar perde.'), p('balde', true, 'corpo', 'O balde furado', 'Encher um tonel com um balde que vaza, correndo.'), p('jangada', true, 'agua', 'A jangada de quatro nós', 'Montar, embarcar e chegar à boia sem desmontar.'),
  p('caixote', true, 'cabeca', 'Os caixotes trocados', 'Passar doze caixotes por uma porta em que cabem onze.'), p('ponte', true, 'mao', 'A ponte de tábuas', 'Seis tábuas para um vão de sete. Alguém tem que pensar.'), p('fila', true, 'pe', 'A fila na trave', 'A tribo inteira sobre um tronco, trocando de lugar.'),
  p('trave', false, 'pe', 'A trave sobre a água', 'Em pé, sem apoio. Fica imune quem cair por último.'), p('casco', false, 'agua', 'O quebra-cabeça de casco', 'Mergulhar pelas peças e montar na areia.'), p('tocha', false, 'corpo', 'A mão na tocha', 'Segurar a tocha erguida até o braço desistir.'),
  p('no', false, 'mao', 'Doze nós', 'Desfazer doze nós que outra pessoa fez com raiva.'), p('memoria', false, 'cabeca', 'O baú de vinte coisas', 'Um minuto para olhar. Depois, a lista de cabeça.'), p('mastro', false, 'corpo', 'O mastro ensebado', 'Subir, tocar o sino e não cair em cima da câmera.'),
  p('remo', false, 'agua', 'Contra a maré', 'Uma prancha, um remo de pau e a correnteza.'), p('fogo_corda', false, 'mao', 'Queimar a corda', 'Fazer um fogo alto o bastante para queimar a corda lá de cima.'), p('passo', false, 'pe', 'Bandeja de barro', 'Oito tigelas empilhadas, trinta metros e uma ladeira.'), p('mapa', false, 'cabeca', 'O mapa rasgado', 'Três pedaços de mapa e um enterrado que não é o seu.')
];

export const TIPOS71I: Record<string, { s: string; forte: number }> = {
  pesca: { s: 'Pesca com a mão', forte: 3 }, conselho: { s: 'Dá conselho até para a fogueira', forte: 0 }, dorme: { s: 'Dorme em qualquer chão', forte: 1 }, politica: { s: 'Combina com todo mundo', forte: 0 }, provas: { s: 'Vive para as provas', forte: 6 }, aguenta: { s: 'Aguenta mais do que parece', forte: 4 },
  sabe: { s: 'Sabe de tudo antes', forte: 0 }, canta: { s: 'Canta na hora errada', forte: 1 }, escoteiro: { s: 'Trouxe um apito e não larga', forte: 2 }, luxo: { s: 'Pergunta quando chega o hotel', forte: -1 }, calado: { s: 'Conta as pessoas toda manhã', forte: 2 }, piada: { s: 'Faz graça até com fome', forte: 1 }
};

export interface CtxSit71 { r: number; lugar: string; clima: Clima71; agua: number; fogo: number; comida: number; abrigo: number; en: number; junta: boolean; gente: number; alianca: boolean; amuleto: boolean; tipoK: string; confK: number; aliadoK: boolean; idade: number; setor?: string; trilha?: string; nada: number; manual: number; cozinha: number; filhos: boolean; medida: number }
export interface EfSit71 { agua?: number; fogo?: number; comida?: number; abrigo?: number; en?: number; k?: number; todos?: number; pub?: number }
export interface OpSit71 { r: string; e?: EfSit71; txt?: string; sorte?: { p: number; bem: { e: EfSit71; txt: string }; mal: { e: EfSit71; txt: string } }; se?: (c: CtxSit71) => boolean }
export interface Sit71 extends Caso71<CtxSit71> { t: string; x: string; ops: OpSit71[] }
const s = (id: string, t: string, x: string, ops: OpSit71[], m: Partial<Sit71> = {}): Sit71 => ({ id, t, x, ops, ...m });

export const SITUACOES71I: Sit71[] = [
  s('arroz', 'Alguém comeu arroz de noite', 'Faltam dois punhados. {k} tem um grão no queixo.', [
    { r: 'Falar com {k} em particular', e: { k: 9 }, txt: '{k} chorou de vergonha e de fome. Agora deve uma a você.' }, { r: 'Contar para todos', e: { k: -14, todos: 4, pub: 3 }, txt: '{k} lavou a panela por três dias.' }, { r: 'Guardar o arroz debaixo da sua cabeça', e: { comida: 6, todos: -4 }, txt: 'Você dormiu em cima do jantar. Ninguém achou bonito.' }], { quando: c => c.comida >= 15 }),
  s('cobra', 'Uma cobra no teto', 'Ela chegou antes de vocês, pensando bem.', [
    { r: 'Tirar com uma vara', e: { todos: 6, pub: 4, en: -5 }, txt: 'Você levou a cobra até o fim da praia, conversando com ela.' }, { r: 'Dormir do lado de fora', e: { en: -8 }, txt: 'O chão estava duro, e a cobra, muito confortável.' }, { r: 'Desmanchar aquele canto do teto', e: { abrigo: -14, todos: 2 }, txt: 'A cobra foi embora com metade da folha.' }], { quando: c => c.lugar !== 'rochedo' && c.abrigo >= 25 }),
  s('mosquito', 'Mosquito', 'Ninguém dormiu. {k} se estapeou até de manhã.', [
    { r: 'Fazer fumaça a noite toda', e: { fogo: -12, en: 6, todos: 4 }, txt: 'Todos com cheiro de presunto, e todos dormindo.', se: c => c.fogo >= 15 }, { r: 'Passar lama no corpo', e: { en: 4, pub: 4 }, txt: 'Funciona. A foto também funcionou, no país inteiro.' }, { r: 'Dar a sua coberta a {k}', e: { en: -7, k: 14 }, txt: '{k} dormiu. Os mosquitos ficaram com você.' }], { quando: c => c.lugar === 'mangue' }),
  s('gaivota', 'A gaivota levou o jantar', 'Um peixe inteiro, na cara de todo mundo.', [
    { r: 'Correr atrás', e: { en: -9, pub: 5 }, txt: 'Você correu meio quilômetro. Ela comeu olhando para trás.' }, { r: 'Achar o ninho', sorte: { p: 0.5, bem: { e: { comida: 18, todos: 3 }, txt: 'Quatro ovos. Vocês deixaram dois, por respeito.' }, mal: { e: { en: -8 }, txt: 'Achou o ninho e as três irmãs dela.' } } }, { r: 'Rir', e: { todos: 5, comida: -8 }, txt: '{k} imitou a gaivota até o fim do programa.' }], { quando: c => c.lugar === 'rochedo' && c.comida >= 12 }),
  s('miragem', 'Um barco no horizonte', '{k} jura que é um barco. Pode ser o calor.', [
    { r: 'Acender um sinal', e: { fogo: -14, todos: 5 }, txt: 'Era a balsa da produção, com o almoço da equipe.' }, { r: 'Pôr {k} na sombra', e: { k: 11, agua: -8 }, txt: 'Meio litro de água depois, o barco sumiu.' }, { r: 'Acenar junto', e: { pub: 4, k: 5 }, txt: 'Vocês acenaram para o nada por dez minutos. Foi bom.' }], { quando: c => c.lugar === 'duna' || c.lugar === 'coral' }),
  s('goteira', 'Uma goteira em cima de {k}', 'Só ali. Pingo por pingo, desde o começo da noite.', [
    { r: 'Trocar de lugar', e: { k: 14, en: -7 }, txt: '{k} dormiu na hora. Você contou os pingos: mil e onze.' }, { r: 'Consertar no escuro', e: { abrigo: 12, en: -9, todos: 3 }, txt: 'O remendo ficou torto e durou até o fim.' }, { r: 'Fingir que dorme', e: { k: -10 }, txt: '{k} sabe como você respira quando dorme. Não era assim.' }], { quando: c => c.clima === 'chuva' && c.abrigo >= 20 }),
  s('fome_plano', 'Uma troca com a produção', 'Oferecem um saco de arroz em troca de uma lona, da panela ou da sua cama.', [
    { r: 'Dar a lona', e: { comida: 30, abrigo: -26 }, txt: 'Jantaram muito bem, olhando as estrelas pelo teto.' }, { r: 'Dar a panela', e: { comida: 22, fogo: -10, agua: -8 }, txt: 'Cozinharam numa lata. A água de beber tem gosto de sardinha.' }, { r: 'Recusar', e: { todos: -3, pub: 5 }, txt: 'O país aplaudiu. O acampamento, com fome, nem tanto.' }], { quando: c => c.comida < 35 && c.abrigo >= 30, peso: 3 }),
  s('nome_areia', 'O seu nome na areia', 'Escreveram e apagaram com o pé. Sobrou a última letra.', [
    { r: 'Perguntar a {k}', sorte: { p: 0.55, bem: { e: { k: 10 }, txt: '{k} contou quem escreveu. Não foi quem você pensava.' }, mal: { e: { k: -10 }, txt: 'Foi {k}.' } } }, { r: 'Escrever o nome de todos em volta', e: { todos: 5, pub: 3 }, txt: 'Virou um desenho. A maré levou todo mundo junto.' }, { r: 'Não comentar', e: { en: -4 }, txt: 'Você dormiu de olho na última letra.' }], { quando: c => c.confK < 45 }),
  s('aliado_medo', '{k} quer desistir', 'A sua aliança está com a mochila nas costas, olhando o mar.', [
    { r: 'Sentar junto até passar', e: { k: 12, en: -6 }, txt: 'Passou às quatro da manhã. A mochila virou travesseiro.' }, { r: 'Lembrar do que {k} deixou para trás', e: { k: 7, pub: 3 }, txt: '{k} falou de casa por uma hora e pôs a mochila no chão.' }, { r: 'Dizer que a decisão é de {k}', e: { k: -8 }, txt: '{k} ficou. E decidiu sem você.' }], { quando: c => c.aliadoK, peso: 3 }),
  s('segredo_amuleto', '{k} viu você cavando', 'E viu você parar de cavar de repente, com a mão no bolso.', [
    { r: 'Mostrar o amuleto e pedir segredo', e: { k: 16 }, txt: 'Agora são duas pessoas que sabem. Uma delas pisca demais.' }, { r: 'Dizer que era um siri', sorte: { p: 0.5, bem: { e: { pub: 4 }, txt: '{k} passou a tarde evitando a sua mão.' }, mal: { e: { k: -14, todos: -3 }, txt: '{k} pediu para ver o siri.' } } }, { r: 'Enterrar em outro lugar', e: { en: -6 }, txt: 'Você decorou o lugar: três passos da pedra que parece um sapato.' }], { quando: c => c.amuleto, peso: 4 }),
  s('sede', 'A última caneca', 'É o que resta até alguém ir buscar mais. {k} tossiu a noite toda.', [
    { r: 'Dar a {k}', e: { k: 16, en: -10, pub: 4 }, txt: '{k} bebeu devagar, olhando para você a cada gole.' }, { r: 'Dividir em goles iguais', e: { todos: 5, en: -4 }, txt: 'Um gole cada. O mais bem medido da história da televisão.' }, { r: 'Beber e ir buscar mais', e: { agua: 24, en: -6, k: -6 }, txt: 'Você foi e voltou no escuro. Perdoaram, depois de beber.' }], { quando: c => c.agua < 25, peso: 4 }),
  s('fogo_morre', 'O fogo está morrendo', 'Alguém tinha que vigiar. Era a vez de {k}.', [
    { r: 'Soprar até voltar', e: { fogo: 24, en: -8 }, txt: 'Quarenta minutos de sopro. Você viu estrelas que não estavam lá.' }, { r: 'Queimar uma parte do abrigo', e: { fogo: 30, abrigo: -18 }, txt: 'Quente e arejado.' }, { r: 'Acordar {k}', e: { fogo: 16, k: -8 }, txt: '{k} cuidou do fogo e guardou a cara de quem o acordou.' }], { quando: c => c.fogo > 0 && c.fogo < 30, peso: 4 }),
  s('banquete', 'Um cardume na maré baixa', 'Mais peixe do que vocês conseguem carregar.', [
    { r: 'Secar uma parte ao sol', e: { comida: 28, en: -8 }, txt: 'O acampamento ficou com cheiro de porto. E com almoço.' }, { r: 'Fazer uma festa', e: { comida: 12, todos: 9 }, txt: '{k} discursou para um peixe. O peixe foi comido em seguida.' }, { r: 'Levar um pouco à outra tribo', e: { comida: 10, pub: 8, todos: -3 }, txt: 'Receberam com desconfiança e com as duas mãos.', se: c => !c.junta }], { quando: c => c.lugar !== 'duna' && c.comida < 60 }),
  s('machucado', '{k} pisou num ouriço', 'São onze espinhos. Você trabalha com saúde, e {k} já esticou o pé.', [
    { r: 'Tirar os onze, um por um', e: { k: 20, en: -6, pub: 5 }, txt: 'Você cantou para distrair. {k} pediu que não cantasse e agradeceu pelo resto.' }, { r: 'Ensinar {k} a tirar', e: { k: 8 }, txt: '{k} tirou nove e deu nome aos outros dois.' }], { quando: c => c.setor === 'saude', peso: 6 }),
  s('viga', 'A viga vai cair', 'Você olhou e soube na hora: vive disso.', [
    { r: 'Refazer a estrutura', e: { abrigo: 34, en: -12, todos: 7 }, txt: 'Dois encaixes e nenhum prego. {k} passou a mão na madeira como quem faz carinho.' }, { r: 'Escorar com um tronco', e: { abrigo: 14, en: -4 }, txt: 'Feio e firme. Você já entregou coisa pior.' }], { quando: c => ['construcao', 'manutencao', 'engenharia'].includes(c.setor ?? ''), peso: 6 }),
  s('raiz', 'Você conhece esta planta', 'Os outros passaram por ela dez vezes. Quem é da terra sabe o que há embaixo.', [
    { r: 'Cavar com todos olhando', e: { comida: 26, en: -8, todos: 6 }, txt: 'Raízes do tamanho de um braço. {k} pediu desculpa à planta.' }, { r: 'Cavar e guardar o segredo', e: { comida: 20, todos: -5, en: 5 }, txt: 'Você engordou numa ilha. Notaram.' }], { quando: c => c.setor === 'agro', peso: 6 }),
  s('aula_noite', 'Uma aula na fogueira', '{k} nunca aprendeu a dividir direito, e você ensina para viver.', [
    { r: 'Ensinar com conchas', e: { k: 14, todos: 4 }, txt: '{k} dividiu o arroz em partes iguais pela primeira vez. Todos perceberam a diferença.' }, { r: 'Contar uma história da sua turma', e: { todos: 7 }, txt: 'A do menino que levou uma galinha. Pediram bis.' }], { quando: c => c.setor === 'educacao' && c.fogo > 0, peso: 6 }),
  s('patrulha', 'Sumiu a faca', 'Pela sua profissão, olham primeiro para você. Depois, uns para os outros.', [
    { r: 'Procurar com método', e: { todos: 7, en: -5, pub: 3 }, txt: 'Estava espetada no tronco de sempre. {k} tinha sentado em cima do cabo.' }, { r: 'Descobrir quem mente', e: { k: -9, pub: 6 }, txt: '{k} confessou outra coisa: tinha comido o coco.' }], { quando: c => c.setor === 'seguranca', peso: 6 }),
  s('panela', 'Peixe com o quê?', 'Peixe cozido, quinta noite. {k} disse que prefere a fome.', [
    { r: 'Inventar um caldo com o que há', e: { comida: 10, todos: 9, en: 4 }, txt: 'Água do mar medida em gotas, folha azeda e calma. Lamberam a panela.' }, { r: 'Assar enrolado em alga', e: { todos: 5, pub: 4 }, txt: 'O programa de culinária ligou no dia seguinte.' }], { quando: c => c.cozinha >= 35 && c.comida >= 20 && c.fogo > 0, peso: 5 }),
  s('mar_ruim', 'O mar levou a caixa', 'A caixa de ferramentas boia a cem metros. Quase ninguém ali nada bem.', [
    { r: 'Nadar até ela', e: { abrigo: 16, en: -9, todos: 7, pub: 4 }, txt: 'Você voltou empurrando a caixa com a testa.' }, { r: 'Esperar a maré trazer', sorte: { p: 0.45, bem: { e: { abrigo: 10 }, txt: 'A maré devolveu, com um siri morando dentro.' }, mal: { e: { todos: -3 }, txt: 'A maré tinha outros planos.' } } }], { quando: c => c.nada >= 30, peso: 5 }),
  s('joelho', 'O seu joelho', 'Ele avisou na subida. Os outros têm vinte anos a menos.', [
    { r: 'Pedir as tarefas de sentar', e: { en: 9, todos: -2 }, txt: 'Você virou a pessoa oficial da linha, da agulha e das opiniões.' }, { r: 'Não contar a ninguém', e: { en: -6, todos: 3 }, txt: '{k} notou e carregou o seu balde sem comentar.' }, { r: 'Trocar histórias por descanso', e: { en: 5, todos: 4, pub: 3 }, txt: 'Cada história valeu um balde. Você tem muitas.' }], { quando: c => c.idade >= 50, peso: 4 }),
  s('boneca', 'Um brinquedo na maré', 'Uma boneca sem um braço. Você pensou em casa antes de pensar em qualquer coisa.', [
    { r: 'Lavar e pôr no abrigo', e: { todos: 6, pub: 5 }, txt: 'Ela ganhou nome e lugar à mesa.' }, { r: 'Contar dos seus a {k}', e: { k: 13 }, txt: '{k} também tem alguém esperando. Vocês fizeram as contas dos dias.' }, { r: 'Guardar na mochila', e: { en: 6 }, txt: 'Você dormiu bem, com o braço que falta.' }], { quando: c => c.filhos, peso: 3 }),
  s('dois_grupos', 'Dois grupos na mesma praia', 'Desde a junção, uns jantam de um lado e outros do outro. {k} faz sinal para você sentar.', [
    { r: 'Sentar com {k}', e: { k: 13, todos: -3 }, txt: 'O outro lado viu. O outro lado sempre vê.' }, { r: 'Puxar os dois grupos para o mesmo fogo', e: { todos: 7, fogo: -8 }, txt: 'Foi um jantar tenso, e foi um jantar só.' }, { r: 'Comer em pé, no meio', e: { pub: 5, en: -3 }, txt: 'A imagem abriu o programa da semana.' }], { quando: c => c.junta, peso: 3 }),
  s('favorito', 'Você está bem demais', 'Magro ninguém fica igual. {k} comentou alto que você parece descansar escondido.', [
    { r: 'Carregar água na frente de todos', e: { agua: 18, en: -9, todos: 5 }, txt: 'Você fez três viagens e cantou na última.' }, { r: 'Mancar um pouco', sorte: { p: 0.6, bem: { e: { todos: 5 }, txt: 'Ninguém vota em quem manca.' }, mal: { e: { todos: -6, pub: 4 }, txt: 'Você trocou a perna sem perceber.' } } }, { r: 'Responder que é talento', e: { k: -9, pub: 6 }, txt: '{k} não achou graça. O público achou por {k}.' }], { quando: c => c.en >= 75 && c.r >= 1 }),
  s('noite_fria', 'Todos num canto só', 'O vento gelou, e há uma coberta para cada três.', [
    { r: 'Ficar na ponta', e: { todos: 8, en: -8 }, txt: 'A ponta é o lugar de quem gosta dos outros.' }, { r: 'Ficar no meio', e: { en: 8, todos: -4 }, txt: 'Você dormiu como um pão no forno.' }, { r: 'Esquentar pedras no fogo', e: { fogo: -10, en: 6, todos: 5 }, txt: 'Uma pedra quente por pessoa. {k} deu um beijo na sua.', se: c => c.fogo >= 20 }], { quando: c => c.clima === 'frio', peso: 3 }),
  s('camera', 'O cinegrafista dormiu', 'Ele está sentado, com a câmera ligada apontada para o próprio pé.', [
    { r: 'Fazer um discurso ao pé dele', e: { pub: 7 }, txt: 'Foi ao ar inteiro. O pé ganhou fã-clube.' }, { r: 'Cobrir com uma lona', e: { pub: 3, todos: 3 }, txt: 'Ele acordou seco e passou a filmar o seu lado bom.' }, { r: 'Ver o que tem na mochila dele', sorte: { p: 0.5, bem: { e: { comida: 14, todos: 4 }, txt: 'Quatro barras de cereal. Combinaram que nunca aconteceu.' }, mal: { e: { pub: -5 }, txt: 'A segunda câmera estava acordada.' } } }]),
  s('jogo_pedras', 'Um campeonato de pedrinhas', 'Não há nada para fazer, e {k} levou o jogo a sério.', [
    { r: 'Deixar {k} ganhar', e: { k: 8 }, txt: '{k} comemorou como se houvesse taça. Fizeram uma, de coco.' }, { r: 'Ganhar de todos', e: { pub: 4, todos: -3 }, txt: 'Você ganhou. Ninguém quis a revanche, e isso diz alguma coisa.' }, { r: 'Aproveitar para ouvir conversas', e: { k: 3, en: -2 }, txt: 'Entre uma pedra e outra, soube em quem dois pensam em votar.' }])
];
export const TAREFAS71 = ['agua', 'fogo', 'pescar', 'abrigo', 'dormir', 'amuleto', 'oficio'] as const;
export type Tarefa71 = (typeof TAREFAS71)[number];
/** A tarefa que só quem tem aquele ofício (ou aquela mão) sabe fazer. */
export const OFICIOS71I: { id: string; cabe: (c: CtxSit71) => boolean; r: string; ef: string; e: EfSit71; txt: string }[] = [
  { id: 'saude', cabe: c => c.setor === 'saude', r: 'Cuidar dos machucados', ef: 'O acampamento confia mais em você. Cansa pouco.', e: { todos: 7, en: -5 }, txt: 'Fila de quatro pés e uma mão. Você atendeu por ordem de reclamação.' },
  { id: 'obra', cabe: c => ['construcao', 'manutencao', 'engenharia'].includes(c.setor ?? ''), r: 'Fazer móveis de galho', ef: 'O abrigo melhora e todos dormem melhor', e: { abrigo: 20, todos: 4, en: -9 }, txt: 'Um banco, uma prateleira e um cabide, que ninguém entendeu e todos usaram.' },
  { id: 'terra', cabe: c => c.setor === 'agro', r: 'Procurar raiz e folha de comer', ef: 'Comida certa, sem depender do mar', e: { comida: 28, en: -9 }, txt: 'Você voltou com os braços cheios de coisas que os outros chamam de mato.' },
  { id: 'cozinha', cabe: c => c.cozinha >= 35 && c.fogo > 0 && c.comida >= 15, r: 'Cozinhar para todos', ef: 'Gasta um pouco da comida; o acampamento gosta', e: { comida: -6, todos: 8, en: 3 }, txt: 'Caldo quente. Alguém disse que lembrava a avó, e ninguém riu.' },
  { id: 'aula', cabe: c => ['educacao', 'comunicacao', 'criativo'].includes(c.setor ?? '') && c.fogo > 0, r: 'Contar histórias na fogueira', ef: 'O acampamento e o público gostam', e: { todos: 6, pub: 4 }, txt: 'Você parou na melhor parte. Amanhã tem mais, e agora precisam de você amanhã.' },
  { id: 'nado', cabe: c => c.nada >= 30, r: 'Mergulhar atrás de lagosta', ef: 'Mais comida que na linha; o acampamento gosta', e: { comida: 34, en: -11, todos: 3 }, txt: 'Duas lagostas e um arranhão. Valeu o arranhão.' },
  { id: 'conserto', cabe: c => c.manual >= 30, r: 'Trançar uma rede', ef: 'Comida para esta noite e as próximas', e: { comida: 24, en: -7 }, txt: 'A rede tem um buraco. Os peixes inteligentes já sabem onde.' }
];
