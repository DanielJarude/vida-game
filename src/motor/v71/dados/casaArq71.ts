/**
 * VIDA 71 · o que a expedição mexe em casa: a conversa antes de partir e a ligação no meio do caminho. Cada situação só
 * existe para quem tem aquela gente, aquele bicho ou aquela casa; as escolhas também.
 *   {q} de quem se fala · {a} quem divide a casa com você · {m} o amigo mais perto · {t} o lugar da expedição
 */
import type { Pessoa } from '../../tipos';
import type { Retrato71 } from '../retrato71';

export interface CtxArq71 {
  r: Retrato71; ano: number; /** O sítio fica em outro país. */ longe: boolean; primeira: boolean;
  amor?: Pessoa; bebe?: Pessoa; crianca?: Pessoa; jovem?: Pessoa; adulto?: Pessoa; idoso?: Pessoa; cachorro?: Pessoa; gato?: Pessoa; amigo?: Pessoa;
  /** Pai ou mãe com 60 ou mais, que não mora junto. */ velho?: Pessoa; /** Filho pequeno que mora em outra casa. */ filhoFora?: Pessoa;
  gravida?: 'eu' | Pessoa; /** Quem foi junto. */ levou?: Pessoa; levouBicho?: Pessoa;
}
export interface OpCasa71 { r: string; mais?: string; dias?: number; custo?: number; laco?: number; amor?: number; conf?: number; est?: number; leva?: true; se?: (c: CtxArq71) => boolean; res: string }
export interface CasoCasa71 { id: string; quem?: (c: CtxArq71) => Pessoa | undefined; quando?: (c: CtxArq71) => boolean; peso?: number; t: string; sobre: string; corpo: string; ops: OpCasa71[] }

/** Antes de partir. */
export const CASA71: CasoCasa71[] = [
  { id: 'bebe_amor', quem: c => (c.amor && c.bebe ? c.bebe : undefined), peso: 5, t: 'Quem fica com {q} enquanto você cava?', sobre: '{a} fez as contas das noites no verso do convite', corpo: '{q} acorda duas vezes por noite. {a} disse que dá conta, com a cara de quem está fazendo as contas de novo.', ops: [
    { r: 'Voltar para casa no meio da temporada', dias: -2, laco: 4, amor: 5, custo: 900, res: 'Você chegou com terra no cabelo. {q} estranhou, cheirou e aprovou.' },
    { r: 'Pagar alguém para ajudar {a} à noite', custo: 2600, amor: 3, res: 'A ajudante dorme de meia e não ouve nada. Mesmo assim, {a} dormiu melhor.' },
    { r: 'Levar {a} e {q} para a primeira semana', dias: -1, custo: 1900, laco: 5, amor: 4, conf: 5, res: 'O lugar inteiro quis segurar {q}. A reunião da licença parou por causa de um soluço.' }] },
  { id: 'bebe_so', quem: c => (!c.amor && c.bebe ? c.bebe : undefined), peso: 6, t: '{q} vai junto ou ninguém vai', sobre: 'Em casa, à noite, só tem você', corpo: 'Você leu o convite com {q} no colo. O convite ficou com uma marca de papinha.', ops: [
    { r: 'Levar {q} e pagar alguém do lugar para ajudar', custo: 2800, laco: 5, conf: 6, leva: true, res: 'Uma senhora do lugar criou nove. Com {q}, disse ela, são férias.' },
    { r: 'Ir só três dias por semana', dias: -4, laco: 4, res: 'Você passou a temporada indo e vindo. {q} já reconhece a mala.' },
    { r: 'Deixar {q} com {m}', se: c => !!c.amigo, est: 5, dias: -1, res: '{m} mandou um bilhete por dia. O terceiro dizia só "dorme quando?".' }] },
  { id: 'gravida_eu', quando: c => c.gravida === 'eu', peso: 8, t: 'A barriga também foi convidada', sobre: 'O médico liberou caderno e desenho; pá e picareta, não', corpo: 'A equipe já discutiu onde pôr uma cadeira, um guarda-sol e um banheiro. Nessa ordem de barulho.', ops: [
    { r: 'Ir só na primeira metade', dias: -4, est: -3, res: 'Você comandou tudo de uma cadeira de praia. Nunca um sítio foi tão bem desenhado.' },
    { r: 'Ir com cadeira, sombra e folga todo dia', dias: -2, res: 'Às duas da tarde, a escavação inteira faz silêncio. É a sua soneca.' },
    { r: 'Dirigir de casa e deixar o campo com a equipe', dias: -3, est: 3, conf: -5, res: 'As fotos chegam toda sexta. Você responde com setas.' }] },
  { id: 'gravida_par', quem: c => (c.gravida && c.gravida !== 'eu' ? c.gravida : undefined), peso: 8, t: 'O parto e a escavação caíram no mesmo ano', sobre: '{q} pôs os dois no calendário, em cores diferentes', corpo: '{q} disse que você pode ir. Depois perguntou, sem levantar os olhos, quanto tempo leva a viagem de volta.', ops: [
    { r: 'Fazer uma temporada curta e voltar', dias: -4, laco: 6, res: 'Você voltou antes do combinado. O berço ainda estava na caixa, esperando por você e pela chave certa.' },
    { r: 'Fazer a temporada inteira, com passagem de volta aberta', custo: 1500, laco: 1, est: 4, res: 'Você dorme com a passagem no bolso. A equipe também sabe o horário do último ônibus.' },
    { r: 'Levar {q}, com o médico de acordo', custo: 2400, laco: 4, dias: -1, conf: 4, res: '{q} fez amizade com a cozinheira e passou a mandar na escavação inteira.' }] },
  { id: 'crianca_festa', quem: c => c.crianca, peso: 3, t: 'A apresentação de {q} cai no meio da temporada', sobre: 'Vai ser uma árvore. Com fala', corpo: '{q} tem uma frase na peça e ensaia no banho. Perguntou se dá para você escutar de lá.', ops: [
    { r: 'Voltar para ver a árvore', dias: -2, custo: 800, laco: 8, res: '{q} esqueceu a frase, olhou para você e lembrou. Valeu por dois dias de barranco.' },
    { r: 'Ouvir a frase toda noite, por telefone', se: c => c.ano >= 1970, laco: 3, dias: -1, res: 'A equipe inteira já sabe a fala da árvore. No dia, disseram juntos.' },
    { r: 'Pedir uma foto e prometer a próxima', laco: -4, res: 'Na foto, a árvore está olhando para a porta.' }] },
  { id: 'crianca_caco', quem: c => c.crianca, peso: 2, t: '{q} pediu um caco de presente', sobre: 'Já prometeu mostrar na escola', corpo: 'Não pode: o que sai da terra não vai para casa de ninguém, nem um caco. {q} acha que um, só um, ninguém vai notar.', ops: [
    { r: 'Explicar e prometer um desenho de cada achado', laco: 5, dias: -1, res: 'O caderno de {q} ficou mais organizado que o seu. A professora pediu emprestado.' },
    { r: 'Trazer uma pedra qualquer da estrada', laco: 2, res: 'Você contou que era só uma pedra. {q} levou assim mesmo e disse que era "do tempo de hoje".' },
    { r: 'Levar {q} no último fim de semana', custo: 1300, laco: 8, conf: 4, res: '{q} peneirou uma tarde inteira e encontrou uma tampinha. Foi a peça mais aplaudida.' }] },
  { id: 'jovem_vem', quem: c => c.jovem, peso: 4, t: '{q} quer ir com você', sobre: 'Prometeu acordar cedo. Pôs por escrito', corpo: '{q} leu o convite antes de você e já separou um chapéu. São as férias da escola, e a outra opção é um mês inteiro no sofá.', ops: [
    { r: 'Levar {q} como ajudante', custo: 1100, dias: 1, laco: 7, leva: true, res: '{q} acordou cedo. Uma vez. Nas outras, você puxou a rede.' },
    { r: 'Levar só na última semana', custo: 600, laco: 3, res: 'Uma semana bastou para {q} aprender a peneirar e a reclamar do almoço.' },
    { r: 'Dizer que fica para a próxima', laco: -5, res: 'O chapéu ficou pendurado na maçaneta do seu quarto, do lado de fora.' }] },
  { id: 'amor_data', quem: c => (c.amor && !c.bebe && !c.crianca ? c.amor : undefined), peso: 3, t: 'O aniversário de {q} cai no meio da temporada', sobre: '{q} disse que tudo bem. Duas vezes', corpo: 'Da segunda vez, "tudo bem" veio com a louça sendo guardada um pouco forte.', ops: [
    { r: 'Chamar {q} para passar a data no sítio', custo: 1500, laco: 7, dias: -1, conf: 4, res: 'O bolo foi assado no forno de alguém do lugar. Veio torto e com quarenta convidados.' },
    { r: 'Voltar para o jantar', custo: 900, dias: -2, laco: 6, res: 'Você chegou na sobremesa, de bota. {q} mandou tirar a bota e sentar.' },
    { r: 'Comemorar antes, com presente e tudo', custo: 500, laco: 1, res: '{q} soprou as velas onze dias antes e disse que, por onze dias, ia ter as duas idades.' }] },
  { id: 'idoso', quem: c => c.idoso, peso: 5, t: 'Os remédios de {q}', sobre: 'São quatro por dia, e só você entende a caixinha', corpo: '{q} garante que se vira. Ontem, tomou o da noite no almoço e passou a tarde cochilando com um sorriso.', ops: [
    { r: 'Contratar alguém para vir duas vezes por dia', custo: 3000, laco: 2, res: '{q} reclamou da moça na primeira semana. Na segunda, ensinou crochê a ela.' },
    { r: 'Deixar {a} no comando da caixinha', se: c => !!c.amor && c.amor !== c.idoso, amor: -2, laco: 1, res: '{a} pregou uma tabela na geladeira. {q} obedece à tabela e discute com ela.' },
    { r: 'Voltar uma vez por semana para arrumar tudo', dias: -4, laco: 5, res: 'Toda segunda, você enche a caixinha e {q} enche você de comida.' }] },
  { id: 'cachorro_so', quem: c => (c.r.so ? c.cachorro : undefined), peso: 5, t: 'Com quem fica {q}?', sobre: 'Já viu a mala e deitou em cima', corpo: 'Um cachorro num sítio arqueológico é um profissional sem diploma: também gosta de cavar e de osso.', ops: [
    { r: 'Levar {q} e uma coleira comprida', dias: -1, conf: 7, leva: true, custo: 300, res: '{q} fez amizade com o lugar inteiro no primeiro dia. Com a peneira, ainda não.' },
    { r: 'Pedir a {m}', se: c => !!c.amigo, res: '{m} aceitou por "uns dias". {q} já escolheu o sofá.' },
    { r: 'Pagar uma hospedagem', custo: 1400, est: 2, res: 'Mandaram um boletim: "comeu tudo, latiu para o espelho".' }] },
  { id: 'gato_so', quem: c => (c.r.so ? c.gato : undefined), peso: 4, t: '{q} não viaja', sobre: 'Da última vez, foram três dias debaixo da cama', corpo: '{q} olha a mala como quem olha uma falta de educação.', ops: [
    { r: 'Pagar alguém para vir todo dia', custo: 900, res: 'A pessoa manda notícias. {q} manda desprezo.' },
    { r: 'Deixar com {m}', se: c => !!c.amigo, laco: -1, res: '{q} passou a semana em cima do armário de {m}. Desceu para comer e para julgar.' },
    { r: 'Voltar a cada dez dias', dias: -2, laco: 4, res: '{q} recebe você de costas. Depois de uma hora, senta no seu pé.' }] },
  { id: 'republica', quando: c => c.r.posse === 'republica', peso: 4, t: 'Já tem gente de olho no seu quarto', sobre: 'Alguém mediu a janela para uma cortina', corpo: 'Na república, quarto vazio dura menos que comida na geladeira.', ops: [
    { r: 'Emprestar o quarto a um primo de alguém', custo: -600, est: 2, res: 'O primo pagou, deixou tudo limpo e levou o travesseiro.' },
    { r: 'Trancar e levar a chave', est: 1, res: 'A chave viajou no seu pescoço. Voltou, e o quarto também estava lá.' },
    { r: 'Transformar em depósito da expedição', dias: 1, res: 'Quarenta caixas vazias e um cartaz: "não sente". Adiantou um dia de trabalho.' }] },
  { id: 'filho_fora', quem: c => c.filhoFora, peso: 5, t: 'Os seus dias com {q} caem na temporada', sobre: 'Estava combinado com a outra casa', corpo: '{q} perguntou se na escavação tem lugar para dormir. A pergunta veio com uma mochila pronta.', ops: [
    { r: 'Levar {q} nesses dias', custo: 1200, dias: -1, laco: 9, conf: 3, res: '{q} dormiu em rede, comeu na panela e contou a viagem inteira duas vezes, uma em cada casa.' },
    { r: 'Voltar para passar esses dias em casa', dias: -3, laco: 6, res: 'Vocês fizeram uma escavação no quintal. Acharam um prendedor de roupa.' },
    { r: 'Trocar os dias para depois', laco: -5, res: 'A outra casa entendeu. {q} desfez a mochila devagar.' }] },
  { id: 'velho_longe', quem: c => (c.longe ? c.velho : undefined), peso: 2, t: '{q} quer saber se lá tem hospital', sobre: 'Perguntou também sobre água, cobra e casaco', corpo: 'Você já escavou de sol a sol e sabe se cuidar. {q} sabe disso e fez uma lista de onze itens.', ops: [
    { r: 'Levar tudo o que está na lista', laco: 5, custo: 200, res: 'O casaco foi inútil até a noite do vento. Depois, três pessoas pediram emprestado.' },
    { r: 'Combinar uma ligação todo domingo', dias: -1, laco: 7, res: 'Todo domingo, às seis, a escavação para e alguém grita: "é para você, de novo".' },
    { r: 'Dizer que está tudo certo e mudar de assunto', laco: -3, res: '{q} mudou de assunto também. O assunto novo era o casaco.' }] },
  { id: 'lingua', quando: c => c.longe && c.primeira, peso: 3, t: 'Você não fala a língua do lugar', sobre: 'Sabe dizer "obrigado" e "onde fica"', corpo: 'É a sua primeira missão fora do país. Escavar se faz com a mão, mas licença, almoço e desculpa se fazem falando.', ops: [
    { r: 'Fazer dois meses de aula antes', custo: 1600, conf: 10, res: 'O seu sotaque é péssimo e fez a reunião inteira rir. Depois disso, tudo ficou mais fácil.' },
    { r: 'Contratar um intérprete', custo: 2600, conf: 3, res: 'O intérprete traduz tudo, menos as piadas. Avisa: "agora foi uma piada".' },
    { r: 'Ir assim, com as mãos e um caderno de desenhos', conf: -3, est: 3, res: 'Você pediu uma pá e trouxeram um peixe. Estava ótimo.' }] },
  { id: 'corpo', quando: c => c.r.idade >= 58 || c.r.fragil, peso: 3, t: 'O joelho leu o convite antes de você', sobre: 'São muitas horas de cócoras', corpo: 'A última escavação cobrou caro. Você ainda sabe exatamente em qual degrau de casa o joelho estala.', ops: [
    { r: 'Montar uma bancada e cavar em turnos curtos', dias: -1, est: -3, res: 'Metade da equipe pediu bancada também. Disseram que era por solidariedade.' },
    { r: 'Ficar com o desenho e o caderno', est: -2, conf: 2, res: 'De pé no alto do barranco, você viu uma linha que ninguém lá embaixo via.' },
    { r: 'Descer com todo mundo, como sempre', dias: 1, est: 6, res: 'Você desceu como sempre. Para subir, foram duas pessoas.' }] },
  { id: 'so', quando: c => c.r.so && !c.cachorro && !c.gato && c.r.posse !== 'republica', peso: 2, t: 'Uma casa vazia por uma temporada', sobre: 'Ninguém vai notar a sua falta antes da conta de luz', corpo: 'Você trancou as janelas, desligou o gás e parou no meio da sala, procurando de quem se despedir.', ops: [
    { r: 'Deixar a chave com {m}', se: c => !!c.amigo, laco: 3, res: '{m} regou uma planta de plástico durante três semanas. Você decidiu nunca contar.' },
    { r: 'Alugar a casa enquanto está fora', se: c => c.r.posse === 'propria', custo: -1800, est: 2, res: 'O inquilino deixou um bilhete elogiando a cama e reclamando do silêncio.' },
    { r: 'Ficar mais uns dias, já que ninguém espera', dias: 2, est: 3, res: 'Você só saiu do sítio quando apagaram a luz. Voltou para uma casa com cheiro de armário.' }] },
  { id: 'amor_vem', quem: c => (c.amor && !c.bebe && !c.crianca && !c.idoso ? c.amor : undefined), peso: 2, t: '{q} tem férias vencidas', sobre: 'E um livro sobre povos antigos, na página 12', corpo: '{q} perguntou, como quem não quer nada, se a equipe precisa de alguém que saiba fazer café para vinte pessoas.', ops: [
    { r: 'Levar {q} para a temporada', custo: 1600, laco: 7, dias: -1, conf: 3, leva: true, res: '{q} foi pelo café e ficou pela peneira. O livro continua na página 12.' },
    { r: 'Chamar só para o último fim de semana', custo: 700, laco: 3, res: '{q} chegou, viu um buraco muito bem feito e disse isso. Era um elogio.' },
    { r: 'Explicar que férias é outra coisa', laco: -2, est: -1, res: '{q} foi para a praia e mandou uma foto por dia. Em todas, havia sombra.' }] },
  { id: 'amor_casa', quem: c => (c.amor && c.r.posse === 'propria' ? c.amor : undefined), peso: 2, t: '{q} quer pintar a casa enquanto você cava', sobre: 'Já tem amostra na parede da sala', corpo: 'São quatro quadrados de tinta. {q} chama todos de branco. Você enxerga um deles amarelo.', ops: [
    { r: 'Dar carta branca', custo: 1200, laco: 5, res: 'Você voltou para uma casa da cor do quadrado amarelo. É branco, segundo {q}.' },
    { r: 'Deixar para quando você voltar', laco: -2, res: 'Os quatro quadrados esperaram. Já têm até nome.' },
    { r: 'Pintar juntos antes de partir', custo: 600, dias: -2, laco: 6, est: 2, res: 'Você foi para o sítio com tinta no cotovelo. O pessoal anotou como vestígio.' }] },
  { id: 'amor_mala', quem: c => (c.amor && !c.primeira && !c.bebe ? c.amor : undefined), peso: 2, t: '{q} já sabe fazer a sua mala', sobre: 'E preferia não saber', corpo: '{q} dobrou três camisas, parou e perguntou quantas temporadas ainda faltam. Não era sobre camisas.', ops: [
    { r: 'Combinar uma viagem só dos dois na volta', custo: 2200, laco: 8, res: 'Foram cinco dias num lugar sem nenhum buraco. Você olhou para o chão só duas vezes.' },
    { r: 'Encurtar esta temporada', dias: -3, laco: 5, est: -2, res: 'Você voltou na data de {q}, e não na da equipe. A mala ficou uma semana no corredor, feliz.' },
    { r: 'Dizer que é a profissão que você tem', laco: -5, res: '{q} terminou a mala em silêncio. Faltaram as meias.' }] },
  { id: 'jovem_festa', quem: c => (c.amor || c.idoso ? undefined : c.jovem), peso: 2, t: '{q} vai ter a casa só para si', sobre: 'A turma inteira já sabe', corpo: 'Um colega de {q} ligou perguntando se pode levar uma caixa de som. Atendeu você.', ops: [
    { r: 'Liberar uma festa, com hora e lista', custo: 400, laco: 6, est: 2, res: 'Vieram os da lista e os irmãos dos da lista. Às onze, {q} mandou todo mundo embora, com a sua voz.' },
    { r: 'Pedir a {m} para aparecer de surpresa', se: c => !!c.amigo, laco: -2, res: '{m} apareceu de surpresa e ganhou no baralho de todo mundo.' },
    { r: 'Pedir que {q} durma na casa de um colega', laco: 1, res: 'A mãe do colega disse que {q} lavou a louça. Você pediu para repetir.' }] },
  { id: 'idoso_relato', quem: c => c.idoso, peso: 2, t: '{q} quer que você traga notícia do passado', sobre: 'De preferência, do seu tempo de escola', corpo: '{q} acha que mil anos e sessenta são mais ou menos a mesma gaveta, e tem uma fotografia para ajudar na pesquisa.', ops: [
    { r: 'Gravar as histórias de {q} antes de ir', dias: -1, laco: 8, res: 'Foram seis horas de conversa. {q} corrigiu você duas vezes sobre a sua própria infância.' },
    { r: 'Ler uma página do caderno por noite, ao telefone', laco: 5, est: 1, res: '{q} dorme no meio de toda leitura e, no dia seguinte, reclama do final.' },
    { r: 'Prometer um relato na volta', laco: 1, res: '{q} ouviu o relato inteiro e perguntou se lá se comia bem.' }] },
  { id: 'so_correio', quando: c => c.r.so && c.r.posse !== 'republica' && !c.primeira, peso: 2, t: 'O contato de emergência', sobre: 'O formulário da expedição tem uma linha em branco', corpo: 'Pedem o nome de quem deve ser avisado se você torcer o pé. Na última vez, você pôs o seu próprio nome.', ops: [
    { r: 'Pôr o nome de {m} e avisar', se: c => !!c.amigo, laco: 5, res: '{m} atendeu na hora, desconfiou do elogio e aceitou. Agora pergunta do seu pé toda semana.' },
    { r: 'Passar uns dias a mais na equipe, antes de cavar', dias: 1, conf: 4, res: 'A cozinheira do sítio leu o formulário por cima do seu ombro e escreveu o nome dela.' },
    { r: 'Deixar em branco', est: 3, res: 'Ninguém notou a linha em branco. Você notou o verão inteiro.' }] },
  { id: 'adulto', quem: c => c.adulto, peso: 2, t: '{q} vai ficar com a casa só para si', sobre: 'Prometeu cuidar de tudo com um entusiasmo suspeito', corpo: '{q} já é de maior, mora com você e perguntou a data exata da sua volta. A data exata, com hora.', ops: [
    { r: 'Combinar regras e colar na geladeira', laco: -1, res: 'As regras continuaram na geladeira. A geladeira foi arrastada para a sala.' },
    { r: 'Confiar e pronto', laco: 5, est: 2, res: 'Você voltou e a casa estava limpa demais. Um quadro está do outro lado. Ninguém tocou no assunto.' },
    { r: 'Chamar {q} para trabalhar na escavação', custo: 700, dias: 1, laco: 4, leva: true, res: '{q} carregou balde por três semanas e descobriu que tem opinião sobre balde.' }] }
];

/** No meio da temporada. */
export const LIGA71: CasoCasa71[] = [
  { id: 'l_passo', quem: c => c.bebe, peso: 5, t: '{q} deu três passos hoje', sobre: 'Contaram com voz de quem está segurando o choro', corpo: 'Do sofá até a cadeira. Depois veio o tombo, uma olhada em volta e palmas.', ops: [
    { r: 'Largar tudo e ir ver', dias: -2, custo: 800, laco: 8, res: '{q} andou quatro passos até você. O quarto foi inédito.' },
    { r: 'Ouvir a história inteira de novo', laco: 2, est: 1, res: 'Contaram outra vez, com os sons. A equipe parou de peneirar para escutar.' }], quando: c => !c.levou },
  { id: 'l_bebe_sitio', quando: c => !!c.levou && c.levou === c.bebe, peso: 9, quem: c => c.bebe, t: '{q} comeu terra do sítio', sobre: 'Camada dois, pelo visto', corpo: 'Foi um punhado. A senhora que ajuda já lavou a boca e diz que os nove dela comeram coisa pior.', ops: [
    { r: 'Fazer um cercado com sombra', dias: -1, laco: 2, res: 'O cercado virou o lugar mais visitado da escavação.' },
    { r: 'Dividir o cuidado com a equipe, em turnos', conf: 4, laco: 3, res: 'Na escala da parede, entre "peneira" e "desenho", agora existe "{q}".' }] },
  { id: 'l_dino', quem: c => c.crianca, peso: 3, t: '{q} contou na escola que você caça dinossauro', sobre: 'A turma quer uma palestra', corpo: 'A professora ligou, encantada. {q} estava ao fundo, dizendo: "fala que sim".', ops: [
    { r: 'Prometer a palestra e explicar a diferença', laco: 6, dias: -1, res: 'Você preparou a palestra no lugar do relatório. Trinta crianças agora sabem o que é um barranco. Duas continuam no time do dinossauro.' },
    { r: 'Escrever uma carta para a turma', laco: 3, res: 'A carta foi lida em voz alta. Voltaram trinta desenhos, vinte e oito com dinossauro.' },
    { r: 'Deixar assim: dinossauro é mais bonito', laco: 1, est: -1, res: '{q} subiu muito na vida. Até a escavação seguinte.' }] },
  { id: 'l_jovem_sitio', quando: c => !!c.levou && c.levou === c.jovem, quem: c => c.jovem, peso: 9, t: '{q} quer largar a peneira e pegar no pincel', sobre: 'Diz que já entendeu tudo', corpo: 'São onze dias de peneira e nenhuma reclamação antes das dez da manhã. Para {q}, é um recorde.', ops: [
    { r: 'Dar o pincel e um canto pequeno', dias: -1, laco: 8, res: '{q} levou um dia inteiro num palmo de chão. Ficou perfeito, e não tinha nada.' },
    { r: 'Pedir mais uma semana de peneira', dias: 1, laco: -3, res: 'A peneira rendeu. A conversa no jantar, menos.' }] },
  { id: 'l_jovem_casa', quem: c => (c.levou ? undefined : c.jovem), peso: 3, t: '{q} ligou para falar de nada', sobre: 'Foram doze minutos de nada', corpo: 'Falou do tempo, do almoço e de um filme. Só no fim, já se despedindo, disse que foi mal numa prova.', ops: [
    { r: 'Segurar a ligação e ouvir direito', dias: -1, laco: 7, res: 'Durou uma hora e dez. A nota continua a mesma. {q}, não.' },
    { r: 'Dizer que se resolve na volta', laco: -2, res: '{q} disse "tá". Você ficou olhando para o telefone.' }] },
  { id: 'l_cano', quem: c => (c.amor && !c.levou && c.r.casa ? c.amor : undefined), peso: 2, t: 'O cano da cozinha estourou', sobre: '{q} está com o pé dentro da água', corpo: '{q} quer saber onde fechar o registro. Você sabe que é atrás de alguma coisa.', ops: [
    { r: 'Pagar o encanador da urgência', custo: 700, laco: 3, res: 'O encanador achou o registro atrás da geladeira. Você ia dizer isso.' },
    { r: 'Guiar por telefone, passo a passo', dias: -1, laco: 4, res: '"Atrás da geladeira!", gritou a equipe inteira, que já estava torcendo.' }] },
  { id: 'l_predio', quem: c => (c.amor && !c.levou && !c.r.casa ? c.amor : undefined), peso: 2, t: 'A reunião do prédio escolheu você', sobre: 'Quem falta vira síndico', corpo: '{q} foi à reunião no seu lugar, chegou cinco minutos depois e voltou com um cargo no seu nome.', ops: [
    { r: 'Pedir a {q} que desfaça isso', laco: -4, res: '{q} desfez. Agora o síndico é o senhor do 12, e a culpa é sua.' },
    { r: 'Aceitar e deixar {q} na função até a volta', laco: 3, est: 4, res: 'Na sua volta, {q} já tinha trocado a lâmpada da garagem e feito dois inimigos.' }] },
  { id: 'l_idoso', quem: c => c.idoso, peso: 5, t: '{q} acorda às três para esperar a sua ligação', sobre: 'A sua ligação é às seis da tarde', corpo: 'Contaram que {q} se arruma, senta perto do telefone e não deixa ninguém usar.', ops: [
    { r: 'Ligar todo dia na mesma hora, sem falhar', dias: -1, laco: 8, res: '{q} atende no primeiro toque e finge surpresa.' },
    { r: 'Mandar um cartão por dia, com desenho', laco: 5, custo: 150, res: 'Os cartões chegam fora de ordem. {q} montou a escavação inteira na parede do quarto.' }] },
  { id: 'l_cao_sitio', quem: c => (c.levouBicho ? c.levouBicho : undefined), peso: 9, t: '{q} desenterrou uma coisa', sobre: 'Chegou com terra até a orelha e muito orgulho', corpo: 'Era o almoço de sábado, que a cozinheira tinha enterrado para assar no calor da terra.', ops: [
    { r: 'Pedir desculpa cozinhando para todos', conf: 8, dias: -1, res: 'Você cozinhou para vinte. O perdão a {q} veio antes da sobremesa.' },
    { r: 'Pagar outro almoço', custo: 500, conf: 3, res: 'A cozinheira aceitou. Mudou o lugar do forno e não disse a ninguém onde é.' }] },
  { id: 'l_bicho_casa', quem: c => (c.r.so || c.levouBicho ? undefined : c.cachorro ?? c.gato), peso: 3, t: '{q} dorme na sua cama desde que você saiu', sobre: 'No seu lado', corpo: 'De casa mandaram dizer que {q} arrastou um casaco seu para lá e rosna para quem tenta lavar.', ops: [
    { r: 'Mandar outra roupa sua pelo correio', custo: 100, laco: 5, res: 'Uma camisa suja viajou centenas de quilômetros com selo e carimbo. {q} trocou de travesseiro.' },
    { r: 'Pedir que deixem o casaco lá', laco: 3, res: 'Na volta, o casaco já não era seu.' }] },
  { id: 'l_so_amigo', quando: c => c.r.so && !!c.amigo && !c.levou, quem: c => c.amigo, peso: 3, t: '{q} quer visitar a escavação', sobre: 'Já comprou bota', corpo: '{q} nunca acampou e perguntou se tem tomada. Vem no fim de semana, de um jeito ou de outro.', ops: [
    { r: 'Receber {q} e pôr na peneira', dias: 1, laco: 7, res: '{q} peneirou por dois dias sem falar nada. Foi embora com bolha, bota suja e assunto para um ano.' },
    { r: 'Mostrar tudo e perder um dia nisso', dias: -1, laco: 9, res: 'Vocês comeram sentados na beira do barranco, de pés pendurados. Foi o melhor dia da temporada.' },
    { r: 'Dizer que não é boa hora', laco: -5, res: '{q} disse que tudo bem. A bota foi trocada por um liquidificador.' }] },
  { id: 'l_so', quando: c => c.r.so && !c.levou && !c.levouBicho, peso: 1, t: 'O telefone da vila tocou, e era engano', sobre: 'Faz duas semanas que ninguém liga', corpo: 'Todo mundo na equipe recebe carta. Hoje perguntaram, sem maldade, se você tinha dado o endereço errado.', ops: [
    { r: 'Jantar na casa de alguém do lugar', conf: 9, est: -2, res: 'Puseram um prato a mais sem perguntar. No dia seguinte, também.' },
    { r: 'Trabalhar até escurecer', dias: 1, est: 4, res: 'Rendeu um dia inteiro. À noite, você contou estrelas e achados, e deu empate.' }] },
  { id: 'l_bolo', quem: c => (c.levou ? undefined : c.velho), peso: 2, t: 'Chegou um bolo de {q} pelo correio', sobre: 'Seis dias de viagem', corpo: 'Veio com um bilhete: "é para dividir". O bolo está duro como a camada três, e cheira muito bem.', ops: [
    { r: 'Dividir com todo mundo, molhado no café', conf: 5, laco: 4, res: 'Acabou em dez minutos. Já perguntaram quando chega o próximo.' },
    { r: 'Ligar na hora para agradecer', dias: -1, laco: 7, res: '{q} quis saber se chegou inteiro. Chegou, inteiríssimo.' }] },
  { id: 'l_barriga', quem: c => (c.gravida && c.gravida !== 'eu' ? c.gravida : undefined), peso: 8, t: 'Hoje deu para ouvir o coração', sobre: '{q} ligou da calçada do consultório', corpo: '{q} imitou o som para você. Parecia um trote de cavalo pequeno.', ops: [
    { r: 'Ir à próxima consulta', dias: -2, custo: 800, laco: 8, res: 'Era mesmo um cavalinho. Vocês ficaram calados, os três.' },
    { r: 'Pedir que imite de novo', laco: 3, res: '{q} imitou quatro vezes, numa calçada cheia de gente.' }] },
  { id: 'l_adulto', quem: c => (c.levou ? undefined : c.adulto), peso: 2, t: '{q} perguntou onde fica o extintor', sobre: '"Por curiosidade"', corpo: 'A ligação tinha música ao fundo e alguém dizendo "abre a janela".', ops: [
    { r: 'Dizer onde fica e não perguntar mais nada', laco: 4, est: 3, res: 'Uma hora depois, chegou outro recado: "era só curiosidade mesmo".' },
    { r: 'Pedir a um vizinho que passe lá', laco: -3, res: 'O vizinho passou. Ficou até as duas e disse que a festa estava boa.' }] },
  { id: 'l_teto', quando: c => c.r.posse === 'aluguel' && c.r.so, peso: 2, t: 'O dono do imóvel quer mostrar a casa', sobre: 'Há um interessado, e a sua cama está desfeita', corpo: 'É só uma visita, garantiu. Quer saber se pode entrar com a chave dele.', ops: [
    { r: 'Deixar, com hora marcada', est: 2, res: 'A visita não ficou com a casa. Fez a sua cama.' },
    { r: 'Pedir que espere a sua volta', est: -1, res: 'O dono esperou, suspirando por escrito.' }] }
];
export const casa71 = (id: string): CasoCasa71 | undefined => CASA71.find(x => x.id === id) ?? LIGA71.find(x => x.id === id);
