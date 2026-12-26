/**
 * VIDA 71 · OS DIAS QUE SÓ ESTE FILME TEM: um por roteiro (`hist`), e os que vêm do lugar e do ano. Os outros, que cabem em
 * qualquer filme, estão em `filme71`. {q} gente da vida · {a} quem faz o papel principal · {p} quem produz · {cidade} onde se filma
 */
import { municipio } from '../../dados/lugares';
import type { Fatos71 } from './contexto71';
import type { Dia71 } from './filme71';

const H = (hist: string, t: string, x: string, ops: Dia71['ops']): Dia71 => ({ id: `h_${hist}`, hist, t, x, ops });
const aqui = (f: Fatos71) => municipio(f.v.moradia.municipioId);
export const DIAS_HIST71: readonly Dia71[] = [
  H('pai_morto', 'A cadeira de verdade', 'O cenário pede uma cadeira. A de {q} está na sua casa, com a marca no braço.', [
    { r: 'Trazer a cadeira', dif: 0.3, arte: 9, pub: 2, cansa: 5, t: 'Ninguém sentou nela entre uma tomada e outra. Você não tinha pedido nada.', f: 'Quebrou um pé na mudança. Você filmou só o encosto e colou em casa, de madrugada.' },
    { r: 'Usar uma parecida', arte: 1, pub: 1, t: 'É igual. Só você evita olhar.' },
    { r: 'Tirar a cadeira da cena', dif: 0.4, arte: 7, pub: 0, t: 'Ficou o lugar vazio dela no tapete. Era mais forte.', f: 'Perguntaram por que {a} fala com um tapete.' }]),
  H('avos', 'A quarta versão', '{q} contou a história para o elenco no almoço. Mudou o final.', [
    { r: 'Filmar o final novo', dif: 0.35, arte: 8, pub: 4, t: 'Agora o cavalo volta. Ninguém na equipe conseguiu olhar para ninguém.', f: 'De noite, {q} disse que tinha inventado, para ver se vocês estavam ouvindo.' },
    { r: 'Ficar com o do roteiro', arte: 2, pub: 1, t: 'O elenco inteiro achou o outro melhor. Fizeram este com saudade daquele.' },
    { r: 'Gravar {q} contando', arte: 6, pub: 5, la: 3, t: 'A voz abre o filme. Dá para ouvir a colher batendo na xícara.' }]),
  H('pais_vivos', '{q} apareceu no set', 'Veio "só ver". Está atrás do monitor, corrigindo o penteado que você inventou.', [
    { r: 'Pedir que conte como foi', dif: 0.3, arte: 8, pub: 3, t: '"Não foi na estação, foi no banheiro da estação." Você mudou o cenário, e melhorou tudo.', f: '{q} contou outra história, de outra pessoa. Fez-se um silêncio de família.' },
    { r: 'Arrumar uma cadeira longe', arte: 1, pub: 0, t: 'Da cadeira longe, {q} ainda balançava a cabeça.' }]),
  H('separacao', 'A briga da cozinha', 'É a discussão que vocês tiveram, palavra por palavra. {a} faz o seu lado e pergunta: "Você falou assim mesmo?".', [
    { r: 'Admitir que falou pior', arte: 9, pub: 2, cansa: 5, t: '{a} fez pior. A equipe saiu para fumar, inclusive quem não fuma.' },
    { r: 'Trocar as falas entre os dois', dif: 0.35, arte: 8, pub: 4, t: 'Na boca do outro, a sua frase fez sentido. Você precisou de um minuto.', f: 'Trocadas, as falas ficaram iguais. Era sobre isso, talvez.' },
    { r: 'Dizer que é ficção', arte: 0, pub: 1, t: '{a} disse "claro" e fez muito bem. Fez uma cena de ficção.' }]),
  H('irmao', 'Quem fica com o quarto', 'Na cena, os dois irmãos dividem a casa com fita no chão. Os dois atores começaram a brigar de verdade pela metade maior.', [
    { r: 'Deixar a câmera ligada', dif: 0.35, arte: 9, pub: 3, t: 'Um deles chorou por causa de uma janela. Está no filme inteiro, sem corte.', f: 'A fita acabou antes da briga.' },
    { r: 'Medir a casa', arte: 1, pub: 3, t: 'As metades eram iguais. Eles ficaram ofendidos com a trena.' }]),
  H('filho', 'O formigueiro', 'A cena principal é com formigas. As contratadas foram embora.', [
    { r: 'Filmar o chão e esperar', dif: 0.45, arte: 9, pub: 4, t: 'Voltaram às quatro, em fila, carregando um pedaço do sanduíche da produção.', f: 'Veio uma. Olhou para a câmera.' },
    { r: 'Pôr a câmera onde a criança olharia', arte: 6, pub: 4, t: 'Você passou o dia de barriga no quintal. Os adultos do filme agora são só joelhos.' },
    { r: 'Espalhar açúcar', dif: 0.3, arte: 3, pub: 5, t: 'Formigas de sobra. Uma delas tem quase um papel.', f: 'Vieram as do vizinho, as de ferrão.' }]),
  H('terra', 'A rua não está mais lá', 'Onde ficava a sua rua há um depósito. O dono deixa filmar até as cinco.', [
    { r: 'Filmar o depósito', dif: 0.3, arte: 9, pub: 0, t: '{a} atravessa o depósito como quem procura o portão de casa. Não precisou de fala.', f: 'Ficou um filme sobre logística.' },
    { r: 'Achar outra rua', arte: 3, pub: 3, t: 'Três bairros adiante, uma rua mais parecida com a sua do que a sua.' },
    { r: 'Chamar quem morou ali', arte: 7, pub: 4, g: 0.02, t: 'Vieram onze. Desenharam a rua no chão com cal, casa por casa, e discordaram da padaria.' }]),
  H('estrangeiro', 'A cena sem legenda', '{a} vai pedir pão e ninguém entende. A equipe entende, e estraga a cena sorrindo.', [
    { r: 'Trocar a equipe da cena', dif: 0.3, arte: 8, pub: 1, t: 'Chamaram da rua quem não falava a língua. O padeiro ficou aflito de verdade.', f: 'Chamaram da rua um que falava seis.' },
    { r: 'Ensinar {a} a falar errado', arte: 4, pub: 3, t: 'Você ensinou os erros que eram seus. Todos.' }]),
  H('demissao', 'A festa de despedida', 'Bolo, copinho e a frase "a gente é uma família". Quem faz o chefe já foi chefe, e está à vontade demais.', [
    { r: 'Pedir que improvise', dif: 0.35, arte: 6, pub: 8, t: 'Ele agradeceu "a sua entrega" e entregou uma caneta. Metade da equipe já tinha essa caneta.', f: 'Ele falou por onze minutos. É muito verdadeiro e não acaba.' },
    { r: 'Cortar a fala dele', arte: 5, pub: 2, t: 'Só o barulho da faca de plástico no bolo. Dói mais.' }]),
  H('hospital', 'O corredor às quatro', 'Quem fez o cenário pôs flores no corredor. Você já trabalhou num corredor desses.', [
    { r: 'Tirar as flores e apagar metade das luzes', arte: 7, pub: 1, t: 'Agora zumbe. Quem veio trabalhar de figurante, e é da área, perguntou onde estava o café.' },
    { r: 'Ensinar {a} a andar cansado', dif: 0.3, arte: 7, pub: 3, t: 'É no calcanhar. {a} pegou na terceira volta.', f: '{a} mancou o filme inteiro, por engano.' }]),
  H('escola', 'Trinta crianças às duas da tarde', 'É a turma do filme, depois do almoço. Uma dorme, duas brigam, e o roteiro diz "silêncio atento".', [
    { r: 'Dar uma aula de verdade', dif: 0.3, arte: 8, pub: 6, t: 'Você explicou como a água sobe na planta. Aos poucos, houve silêncio atento. Estavam filmando.', f: 'Você explicou. Agora dormem quatro.' },
    { r: 'Filmar a bagunça', arte: 5, pub: 5, t: 'O roteiro perdeu uma página e ganhou uma turma.' }]),
  H('maos', 'A porta emperrada', 'A cena é alguém consertando uma porta. A pessoa contratada nunca segurou uma plaina.', [
    { r: 'Fazer as suas mãos aparecerem', arte: 7, pub: 1, t: 'No filme, {a} tem o rosto de {a} e as suas mãos. Ninguém reparou, e você repara sempre.' },
    { r: 'Ensinar por três dias', dif: 0.25, arte: 9, pub: 2, g: 0.04, t: 'No terceiro dia, a porta abriu com um dedo. Aplaudiram a porta.', f: 'A porta ficou pior, e agora não fecha também.' }]),
  H('palco', 'O camarim pequeno demais', 'Construíram o camarim com três paredes. Você sabe que o verdadeiro mal tem uma.', [
    { r: 'Apertar todo mundo num de verdade', dif: 0.3, arte: 8, pub: 4, t: 'Sete pessoas, um espelho e a câmera na pia. Está todo mundo lindo e sem ar.', f: 'A câmera embaçou. Todo mundo embaçou.' },
    { r: 'Encher o cenário de tralha', arte: 4, pub: 3, t: 'Você trouxe a sua caixa de maquiagem antiga. Ainda tem o cheiro.' }]),
  H('doenca', 'A sala de espera', 'Doze cadeiras, uma televisão muda e {a}, que olha a porta. Falta alguma coisa, e você sabe o quê.', [
    { r: 'Chamar todos os nomes, menos o da personagem', dif: 0.25, arte: 9, pub: 2, t: 'Chamaram oito nomes. A cada um, {a} quase se levantava.', f: 'Um figurante tinha mesmo aquele nome, e foi.' },
    { r: 'Pôr alguém contando piada', arte: 5, pub: 6, t: 'Sempre tem um. A sala inteira odiou e riu, na mesma ordem de sempre.' }]),
  H('bicho', 'A estrela do filme não quer sair do carro', 'O cachorro foi escolhido entre quarenta. Hoje, resolveu que o filme é sobre um banco de trás.', [
    { r: 'Filmar o banco de trás', dif: 0.35, arte: 7, pub: 6, t: 'Ele olha a cidade passar pela janela. Você jogou fora duas páginas.', f: 'Dormiu. É um belo sono, e longo.' },
    { r: 'Pôr {a} para correr com uma linguiça', arte: 2, pub: 9, t: '{a} correu quatro quarteirões. Atrás vinham o cachorro do filme e outros cinco.' },
    { r: 'Usar o irmão dele', arte: 1, pub: 3, t: 'O irmão tem uma orelha caída. No filme, a orelha cai na metade da tarde.' }]),
  H('vizinhos', 'Barulho no apartamento de cima', 'Você precisa do som de uma vida em cima do teto. Quem mora em cima se ofereceu para fazer.', [
    { r: 'Aceitar', dif: 0.3, arte: 8, pub: 4, t: 'Arrastaram uma cadeira, discutiram baixinho e regaram uma planta. Você ouve esse som há anos.', f: 'Sapatearam.' },
    { r: 'Fazer em estúdio', arte: 3, pub: 2, t: 'Um sapato, uma cadeira, uma bola de gude. Todo teto tem uma bola de gude.' }]),
  H('recorte', 'O homem do jornal', 'A pessoa de quem a notícia falava leu que há um filme. Está no portão, de chapéu, querendo saber quem faz o papel dela.', [
    { r: 'Apresentar {a}', dif: 0.3, arte: 8, pub: 3, t: 'Apertaram as mãos e ficaram comparando as mãos. {a} mudou o jeito de segurar a mala.', f: '"Muito alto", disse a pessoa, e foi embora com pena.' },
    { r: 'Perguntar o que o jornal não contou', arte: 7, pub: 4, t: 'Faltava a mulher que esperou a mala. Você escreveu a cena de noite.' }]),
  H('crime', 'O figurante que viu tudo', 'Na cena da praça, todos têm de olhar para o outro lado. Um figurante olha sempre para o lugar certo.', [
    { r: 'Dar uma fala a ele', dif: 0.35, arte: 6, pub: 8, t: '"Não vi nada", ele diz, olhando. A sala inteira passa a desconfiar dele, até o fim.', f: 'Ele disse a fala olhando para a câmera, para a mãe.' },
    { r: 'Virar a praça de costas', arte: 5, pub: 3, t: 'Quarenta nucas. Dá mais medo que o crime.' }]),
  H('comedia', 'O bolo', 'Três andares, e só um. A cena pede que caia. Ninguém ensaiou.', [
    { r: 'Rodar de primeira', dif: 0.4, arte: 4, pub: 11, t: 'Caiu para o lado errado, em cima da pessoa certa. O riso da noiva é de verdade.', f: 'Não caiu. Empurraram. Não caiu.' },
    { r: 'Ensaiar com uma pilha de panelas', arte: 2, pub: 5, t: 'Caiu como as panelas. Um pouco menos barulhento, e bem doce.' },
    { r: 'Não derrubar', dif: 0.45, arte: 8, pub: 5, t: 'A cena inteira se espera a queda. Ele fica. Nunca se riu tanto de um bolo em pé.', f: 'Esperaram a queda até depois do filme.' }]),
  H('futuro', 'O futuro é de papelão', 'A cidade daqui a cem anos custou o equivalente a uma geladeira, e parece uma geladeira.', [
    { r: 'Filmar no escuro, com uma lâmpada', arte: 8, pub: 3, t: 'O futuro virou um corredor com alguém respirando no fim. É a mesma geladeira.' },
    { r: 'Filmar a cidade de hoje, de madrugada', dif: 0.3, arte: 8, pub: 5, t: 'Um viaduto vazio às quatro. Você não mudou nada, e é daqui a cem anos.', f: 'Passou um caminhão de lixo, muito de hoje.' },
    { r: 'Assumir o papelão', dif: 0.45, arte: 5, pub: 7, t: 'As crianças da rua pintaram as janelas. Ficou um futuro que alguém fez à mão.', f: 'No fundo, lê-se "este lado para cima".' }])
];
export const DIAS_LUGAR71: readonly Dia71[] = [
  { id: 'l_mare', cabe: f => !!aqui(f).litoral, t: 'A maré não leu o roteiro', x: 'A mesa do jantar está posta na areia de {cidade}. A água já chegou nas cadeiras.', ops: [
    { r: 'Continuar jantando', dif: 0.35, arte: 9, pub: 4, t: 'Ninguém levantou os pés. Serviram a sopa com o mar pelos joelhos.', f: 'O pão foi primeiro. Depois, a mesa, com elegância.' }, { r: 'Recuar dez metros', arte: 1, pub: 2, t: 'Recuaram quatro vezes. Na última, já era outra praia.' }] },
  { id: 'l_curiosos', cabe: f => f.pequena, t: 'A cidade inteira veio ver', x: 'Trouxeram cadeira de casa. Quando você diz "corta", {cidade} aplaude.', ops: [
    { r: 'Pôr todos no filme', dif: 0.3, arte: 5, pub: 7, t: 'Era uma cena de rua vazia. Virou um enterro com trezentas pessoas e uma sanfona.', f: 'Trezentas pessoas acenaram para a câmera.' }, { r: 'Pedir silêncio e ensaiar com eles', arte: 5, pub: 3, t: 'No fim da tarde, era a cidade que mandava calar os caminhões.' }] },
  { id: 'l_metropole', cabe: f => ['metropole', 'capital'].some(x => JSON.stringify(aqui(f).perfil).includes(x)) || !!aqui(f).capitalNacional, t: 'Uma rua fechada por vinte minutos', x: 'É a avenida mais cheia de {cidade}, e a licença diz: das cinco às cinco e vinte.', ops: [
    { r: 'Uma tomada só', dif: 0.45, arte: 10, pub: 4, t: 'Às cinco e dezenove, {a} chegou à calçada. Atrás, a cidade voltou como se tivesse esperado.', f: 'Às cinco e oito passou um bêbado que não respeita licença.' }, { r: 'Três pedaços curtos', arte: 3, pub: 3, t: 'Tudo o que era preciso, e o sol de brinde no último.' }] },
  { id: 'l_mudo', ate: 1931, t: 'Um piano ao lado da câmera', x: 'O filme não tem som. Mesmo assim, {a} pediu música para chorar, e o pianista só sabe polca.', ops: [
    { r: 'Pedir a polca devagar', arte: 7, pub: 3, t: 'Uma polca muito lenta é a coisa mais triste do mundo.' }, { r: 'Contar uma história enquanto roda', dif: 0.35, arte: 8, pub: 2, t: 'Você contou, atrás da câmera, o dia em que saiu de casa. Ninguém vai ouvir. Dá para ver.', f: '{a} riu na parte triste. Era o seu jeito de contar.' }] },
  { id: 'l_fala', de: 1929, ate: 1936, t: 'O microfone está no vaso', x: 'Agora o cinema fala. Quem quiser ser ouvido tem de chegar perto do vaso de flores.', ops: [
    { r: 'Fazer a cena em volta do vaso', arte: 1, pub: 6, t: 'Três pessoas se declaram a um vaso. O público achou natural.' }, { r: 'Esconder outro no chapéu', dif: 0.45, arte: 7, pub: 5, t: 'Pela primeira vez, alguém fala andando. Quem cuidava do som jogou o chapéu para o alto.', f: 'Só se ouve o chapéu.' }] },
  { id: 'l_cor', de: 1950, ate: 1975, longo: true, t: 'Preto e branco ou cor', x: 'A cor custa caro e o público pergunta por ela. O rolo tem de ser pedido hoje.', ops: [
    { r: 'Preto e branco', arte: 5, pub: -2, t: 'O rosto de {a} ganhou dez anos e três segredos.' }, { r: 'Cor', arte: 1, pub: 6, g: 0.08, t: 'O vestido vermelho não estava no roteiro. Agora é quase uma personagem.' }] },
  { id: 'l_celular', de: 2012, t: 'Vazou', x: 'Alguém da rua gravou a cena no telefone. Já viram mais gente do que verão o filme.', ops: [
    { r: 'Rir e usar', arte: 1, pub: 7, t: 'Perguntam "é aquele do balde?". É. Agora todos sabem que existe um filme.' }, { r: 'Refazer a cena de outro jeito', dif: 0.3, arte: 6, pub: 2, g: 0.03, t: 'A que vazou parece o rascunho. Melhor assim: ninguém conhece esta.', f: 'Vazou também.' }] },
  { id: 'l_racionamento', de: 1939, ate: 1947, t: 'Falta película', x: 'Com a guerra, cada rolo é contado. O deste mês veio pela metade.', ops: [
    { r: 'Ensaiar vinte vezes e rodar uma', dif: 0.3, arte: 8, pub: 2, t: 'Quando a câmera ligou, ninguém respirava. Uma vez bastou.', f: 'Na única, passou um carteiro.' }, { r: 'Usar sobras de noticiário', arte: 5, pub: 1, t: 'No meio do beijo há meio segundo de um navio. Um crítico escreveu sobre o navio.' }] }
];
