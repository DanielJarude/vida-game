/**
 * VIDA 71 · A DELEGACIA EM VOLTA DO INQUÉRITO: o que a chefia, o plantão, quem trabalha ao lado e a casa pedem no meio do ano.
 * Papéis no texto: {p} quem trabalha com você, {c} a chefia, {m} do Ministério Público, {v} quem deu a queixa, {q} alguém da sua vida.
 */
import type { Pessoa } from '../../tipos';
import type { Caso71, Retrato71 } from '../retrato71';

export interface CtxDel71 {
  /** Assina o inquérito (delegado, ou comissário fora do Brasil). */ chefia: boolean; br: boolean; ano: number; r: Retrato71; un: string;
  caso?: string; anosDoCaso: number; /** Diligências já feitas no caso. */ feitas: number; parado?: string; contato?: string; anosJuntos: number;
  crianca?: Pessoa; jovem?: Pessoa; amor?: Pessoa; idoso?: Pessoa; bicho?: Pessoa; anosDeCasa: number;
}
/** O que muda: `vez` diligências deste ano, `par` a confiança de quem trabalha com você, `mp` a de quem recebe o relatório. */
export interface EfDel71 { vez?: number; par?: number; mp?: number; des?: number; est?: number; fel?: number; q?: number; pad?: number; elogio?: number; dica?: 1; suja?: 1; perde?: 1; troca?: 1 }
export interface EvDel71 extends Caso71<CtxDel71> { t: string; s: string; q?: (c: CtxDel71) => Pessoa | undefined; ops: [rotulo: string, ef: EfDel71, texto: string][] }

export const EVENTOS_DEL71: readonly EvDel71[] = [
  { id: 'porta', t: '{p} entrou sem a ordem do juiz', quando: c => !!c.caso && c.feitas >= 1, s: 'A porta estava "só encostada", segundo {p}. Lá dentro havia um papel que ajuda muito o caso. Ainda está no bolso do casaco de {p}.', ops: [
    ['Registrar tudo e deixar o papel de fora', { par: -10, mp: 8 }, '{p} ficou uma semana sem dizer bom-dia. O processo ficou limpo.'],
    ['Pôr o papel na pasta e não contar de onde veio', { par: 8, suja: 1, est: 5 }, 'O papel entrou entre duas folhas verdadeiras. Você sabe exatamente entre quais.']] },
  { id: 'duas_pastas', t: '{c} quer você em outro caso', quando: c => !!c.caso && !c.chefia, s: 'Assaltaram a casa de um juiz. {c} quer todo mundo nisso até sexta, e a sua pasta "não vai fugir".', ops: [
    ['Ir para o caso do juiz', { vez: -1, des: 5 }, 'Era o jardineiro. Resolveram em três dias, e o juiz mandou um peru.'],
    ['Dizer que a sua testemunha não espera', { des: -4, est: 3 }, '{c} olhou para o relógio, depois para você. "Então que ela fale logo."']] },
  { id: 'jornal', t: 'Um repórter sabe demais', quando: c => !!c.caso, s: 'O jornal vai publicar o nome de um dos três suspeitos amanhã. O repórter oferece esperar, se você contar alguma coisa.', ops: [
    ['Não contar nada', { mp: 4, est: 3 }, 'Saiu na capa, com foto. {m} ligou só para saber se o vazamento era daí. Não era.'],
    ['Pedir uma semana e prometer a história inteira no fim', { vez: 1 }, 'Ele esperou. Na segunda-feira, trouxe uma cópia de tudo o que tinha, o que não era pouco.'],
    ['Dar uma informação sem importância', { est: -2, par: -5 }, 'A manchete foi sobre a cor da pasta. {p} achou a conversa arriscada e disse isso.']] },
  { id: 'plantao_natal', t: 'O plantão de Natal', quando: c => !c.chefia && !!(c.crianca ?? c.amor), q: c => c.crianca ?? c.amor, s: 'A escala saiu, e o Natal é seu. {q} já tinha combinado a ceia. {p} se ofereceu para trocar, mas passou o último de plantão.', ops: [
    ['Fazer o plantão', { q: -5, par: 6, des: 2 }, 'Uma ocorrência só: dois irmãos brigando por uma travessa. Você jantou farofa num pote de sorvete.'],
    ['Aceitar a troca', { q: 6, par: -6 }, 'Você viu {q} abrir o presente. À meia-noite, {p} telefonou para desejar boas-festas e perguntar onde ficava o carimbo.']] },
  { id: 'escrivao', t: 'O escrivão se aposentou', quando: c => c.br && !!c.caso, s: 'Ninguém foi mandado para o lugar dele. Os depoimentos precisam de alguém que digite, e a fila dobra o corredor.', ops: [
    ['Digitar você, à noite', { est: 6, des: 3 }, 'Você descobriu que digita com quatro dedos e que "outrossim" cansa.'],
    ['Deixar acumular e cuidar da rua', { mp: -4 }, 'A rua andou. {m} recebeu três depoimentos com a data errada e devolveu com bilhete.']] },
  { id: 'vitima', t: '{v} veio de novo', quando: c => !!c.caso && c.anosDoCaso >= 1, s: 'É a quarta vez no mês. {v} não pede nada: senta no banco do corredor e fica olhando para a sua porta.', ops: [
    ['Sentar ao lado e contar o que pode', { fel: 4, est: 2 }, '{v} lembrou de um detalhe pequeno enquanto falava da chuva daquele dia. Agradeceu pela cadeira.'],
    ['Pedir que espere em casa', { est: -2, fel: -3 }, 'O banco ficou vazio. Você passou a reparar no banco.']] },
  { id: 'carta', t: 'A carta sobre "{parado}"', quando: c => !!c.parado, s: 'Chegou uma carta sem remetente, com três linhas, sobre o caso que parou. A letra é de quem pensou muito antes.', ops: [
    ['Reler a pasta velha num domingo', { est: 3, dica: 1 }, 'Você releu tudo com um café ao lado. Os erros de quem investigava ali eram os mesmos que você está para cometer agora.'],
    ['Anexar e seguir com o de hoje', { est: -1 }, 'A pasta engordou uma folha. A gaveta quase não fecha.']] },
  { id: 'cafe_mp', t: '{m} quer conversar antes', quando: c => !!c.caso && c.feitas >= 2, s: '"Me conte agora o que vai me contar no relatório." O café do Ministério Público é pior que o da delegacia.', ops: [
    ['Mostrar a pasta como está', { mp: 6, dica: 1 }, '{m} leu de trás para a frente e bateu o dedo num lugar: "Eu começaria por aqui".'],
    ['Esperar até ter tudo', { mp: -3, est: -1 }, 'O café esfriou nos dois copos. Foram dez minutos sobre futebol.']] },
  { id: 'par_filho', t: 'A filha de {p} vai casar', quando: c => c.anosJuntos >= 2, s: '{p} pediu a semana inteira. É a semana em que vocês iam atrás do que falta.', ops: [
    ['Dar a semana e ir ao casamento', { par: 12, vez: -1, fel: 3 }, 'Você dançou com a sogra da noiva. {p} chorou desde a entrada das alianças até o bolo.'],
    ['Pedir que volte na quarta', { par: -8 }, '{p} voltou na quarta, de terno amassado e um pedaço de bolo para você. Não comentou a festa.']] },
  { id: 'transferencia', t: 'Um telefonema de cima', quando: c => c.chefia && !!c.caso, s: '"{eu:O senhor|A senhora} não acha que essa delegacia ficou pequena para o seu talento?" Quem telefona é amigo de um dos três suspeitos. A nova cidade fica a nove horas.', ops: [
    ['Agradecer e pedir o convite por escrito', { mp: 8, est: 6 }, 'O convite nunca veio por escrito. {m} achou graça durante um mês.'],
    ['Dizer que vai pensar e apressar o caso', { vez: 1, est: 8, par: -4 }, 'A equipe fez em um mês o que faria em três. Ninguém perguntou por quê, e todo mundo sabia.']] },
  { id: 'coletiva', t: 'Querem uma entrevista coletiva', quando: c => c.chefia && !!c.caso && c.ano >= 1960, s: 'Há seis microfones na escada e um governador que gosta de resultado. Vocês ainda não têm um nome para dizer.', ops: [
    ['Falar três frases e nenhum nome', { mp: 6, des: -2 }, '"A investigação corre." Os microfones foram embora antes da terceira frase.'],
    ['Deixar que a chefia de cima fale', { des: 5, mp: -8, est: 3 }, 'Anunciaram que o caso estava "praticamente resolvido". O advogado de um dos três recortou a frase.']] },
  { id: 'divide', t: 'Um investigador para dois casos', quando: c => c.chefia && !!c.caso, s: 'Só há {p} livre. De um lado, a sua pasta. Do outro, uma loja arrombada, cujo dono espera desde as sete.', ops: [
    ['Mandar {p} à loja', { vez: -1, fel: 2 }, '{p} achou o ladrão no telhado, preso pela calça. Voltou tarde e de bom humor.'],
    ['Ir você à loja', { est: 4, par: 7 }, 'Fazia anos que você não media uma porta. {p} contou isso a todo mundo, com orgulho.']] },
  { id: 'primo', t: '{q} pediu um favor', quando: c => !!c.amor || !!c.jovem, q: c => c.jovem ?? c.amor, s: 'Um colega de {q} levou uma multa e quer saber se "dá para ver isso lá dentro".', ops: [
    ['Explicar como se recorre', { q: -2, fel: 2 }, '{q} revirou os olhos. O colega recorreu e ganhou, com o seu modelo de carta.'],
    ['Perguntar no setor, só para saber', { q: 3, pad: 1 }, 'A pergunta ficou registrada no sistema, no livro e na memória de quem ouviu.']] },
  { id: 'rapido', t: '{p} acha que já sabe', quando: c => !!c.caso && c.feitas >= 1, s: '{p} escreveu um nome num papel, dobrou e pôs na sua mesa. "Vinte anos de rua. Pode pedir a prisão."', ops: [
    ['Guardar o papel fechado até o fim', { par: 4 }, 'O papel está na gaveta, com fita. Vocês apostaram um almoço.'],
    ['Abrir e discutir o nome', { dica: 1, par: -3 }, 'O nome não importa. Na discussão, {p} lembrou de um lugar onde vocês não tinham ido.']] },
  { id: 'arma_curso', t: 'Vaga num curso de investigação', quando: c => c.anosDeCasa <= 12, s: 'Três semanas na capital, com gente que escreveu os livros. A sua pasta fica com {p}.', ops: [
    ['Ir', { des: 6, vez: -1, fel: 3 }, 'Você voltou com um caderno cheio e uma mania nova de desenhar setas.'],
    ['Indicar {p}', { par: 14, vez: -1 }, '{p} nunca tinha andado de avião. Trouxe doce para a delegacia inteira.']] },
  { id: 'idoso_perdido', t: 'Um senhor na recepção', quando: c => c.un === 'distrito' || !c.br, s: 'Ele não sabe o próprio endereço, mas canta o hino do time inteiro. São onze da noite e o seu turno acabou às dez.', ops: [
    ['Sair com ele procurando a rua', { fel: 6, est: 2 }, 'Ele reconheceu a padaria. A filha estava na calçada, de chinelo e lanterna.'],
    ['Deixar com o plantão e um cobertor', { est: -1 }, 'Pela manhã a família o encontrou ensinando o hino ao plantonista.']] },
  { id: 'casa_ameaca', t: 'Um carro parado na sua rua', quando: c => !!c.caso && c.r.mora.length > 0, q: c => c.amor ?? c.crianca ?? c.idoso, s: '{q} reparou primeiro: duas noites, o mesmo carro, ninguém dentro. Pode não ser nada.', ops: [
    ['Contar em casa e pedir ronda', { q: 3, est: 3 }, 'O carro era de um namorado da vizinha. A ronda continuou, e {q} dormiu melhor.'],
    ['Resolver sem contar', { q: -6, est: 6 }, 'O carro era de um namorado da vizinha. {q} soube pela vizinha que você tinha passado a noite na janela.']] },
  { id: 'casa_so', t: 'A luz de casa acesa', quando: c => c.r.so && !!c.caso, s: 'Você chegou às duas, e a luz da cozinha estava acesa. Você mora só e apagou antes de sair.', ops: [
    ['Chamar {p} e entrar em dois', { par: 5, est: 3 }, 'Era o encanador, com a cópia da chave do dono do prédio. Ele se assustou mais. {p} ficou para o café.'],
    ['Esperar o dia clarear no carro', { est: 6 }, 'Era a lâmpada com defeito. Você passou a noite vigiando uma lâmpada.']] },
  { id: 'arquivo', t: 'A sala do arquivo inundou', quando: c => c.ano < 2012, s: 'Um cano estourou em cima das pastas. Há papel secando no varal do pátio, e a sua pasta estava na prateleira de baixo.', ops: [
    ['Passar a noite salvando folha por folha', { est: 5, mp: 3 }, 'Salvaram-se todas. A sua ficou ondulada e com cheiro de rio.'],
    ['Salvar só a sua e ir dormir', { par: -4, est: 1 }, 'A sua está seca. {p} ficou lá até as cinco e viu você sair às nove.']] },
  { id: 'camera', t: 'Quarenta horas de câmera', quando: c => c.ano >= 2000 && !!c.caso, s: 'A loja da esquina entregou tudo o que gravou. Alguém precisa assistir, e nada se mexe nas primeiras seis horas.', ops: [
    ['Assistir com {p}, em turnos', { est: 5, dica: 1 }, 'Na hora trinta e um, uma sombra. Vocês gritaram ao mesmo tempo.'],
    ['Assistir só ao horário do crime', { est: 1 }, 'Vinte minutos, um gato e um ônibus.']] },
  { id: 'par_sai', t: '{p} recebeu um convite', quando: c => c.anosJuntos >= 5, s: 'Um lugar na capital, melhor pago. {p} contou olhando para a janela. "Se você disser que precisa de mim, eu fico."', ops: [
    ['Dizer que vá', { troca: 1, fel: -4, des: 2 }, '{p} levou a caneca e deixou o casaco. Manda notícias, sempre de madrugada.'],
    ['Dizer que precisa', { par: 10 }, '{p} pendurou o casaco no lugar de sempre. "Então vamos trabalhar."']] },
  { id: 'novato', t: 'O estagiário achou uma coisa', quando: c => !!c.caso && c.anosDeCasa >= 4, s: 'Ele está há três semanas na casa e diz que uma data não bate. {p} já riu dele duas vezes.', ops: [
    ['Ouvir até o fim', { dica: 1, par: -2 }, 'A data não batia. Ele ficou vermelho, depois insuportável, depois útil.'],
    ['Mandar organizar as pastas', { par: 3 }, 'As pastas nunca estiveram tão bem organizadas. Ele pôs a data errada em amarelo, numa delas.']] },
  { id: 'greve', t: 'A categoria vai parar', quando: c => c.br && c.ano >= 1986 && !c.chefia, s: 'O salário está atrasado, e a assembleia decidiu: só flagrante e urgência. {p} já está com a camiseta.', ops: [
    ['Parar com os outros', { vez: -1, par: 8, des: -3 }, 'Dezenove dias. Pagaram o atrasado, em duas vezes, e a sua pasta criou pó.'],
    ['Continuar o caso por conta própria', { par: -10, est: 4 }, 'Ninguém xingou você. Só tiraram a sua caneca da pia.']] },
  { id: 'crianca_escola', t: 'A profissão dos pais', quando: c => !!c.crianca && c.r.idade < 62, q: c => c.crianca, s: 'A escola quer que você vá falar do seu trabalho. {q} pediu que você não leve algemas. Um colega pediu que leve.', ops: [
    ['Ir e levar um caso inventado para a turma resolver', { q: 9, fel: 5, vez: -1 }, 'A turma prendeu a professora. {q} foi a pessoa mais importante do recreio por uma semana.'],
    ['Mandar uma carta para a professora ler', { q: -4 }, 'A professora leu com boa voz. {q} contou isso no jantar sem olhar para você.']] },
  { id: 'inocente', t: 'Alguém confessou', quando: c => !!c.caso && c.feitas >= 1, s: 'Um homem que ninguém conhece entrou e disse que foi ele. Sabe o que saiu no jornal e nada do que não saiu.', ops: [
    ['Checar onde ele estava naquele dia', { vez: -1, mp: 7, fel: 3 }, 'Estava internado. Só queria conversar, e conversou por duas horas. Vocês acharam a irmã dele.'],
    ['Agradecer e mandar para casa', { mp: -3 }, 'Ele voltou na semana seguinte e confessou outro.']] },
  { id: 'contato_natal', t: 'Um pacote de {contato}', quando: c => !!c.contato, s: 'Todo ano chega alguma coisa de quem você ajudou. Desta vez é um queijo inteiro, e a corregedoria tem regra para queijo.', ops: [
    ['Devolver com um cartão', { mp: 3, fel: -1 }, 'Chegou outro cartão de volta: "Então venha comer aqui".'],
    ['Repartir na delegacia, com recibo', { par: 5, fel: 3 }, 'O recibo diz "um queijo, consumido em serviço". Está emoldurado na copa.']] },
  { id: 'medo', t: 'A testemunha não quer assinar', quando: c => !!c.caso, s: 'Ela contou tudo em pé, na feira. Diante do papel, a mão parou. "{eu:O senhor|A senhora} vai embora. Eu fico na rua."', ops: [
    ['Não insistir e procurar outro caminho', { est: 1, fel: 2 }, 'Ela assentiu com a cabeça e pôs mais duas laranjas na sua sacola.'],
    ['Voltar três vezes, à paisana', { vez: -1, dica: 1 }, 'Na terceira, ela não assinou, mas mostrou onde procurar o que dispensa assinatura.']] },
  { id: 'arma_velha', t: 'Vinte anos de casa', quando: c => c.anosDeCasa >= 18, s: '{c} fez um discurso, e alguém trouxe a sua ficha de entrada, com a foto. {p} perguntou quem era.', ops: [
    ['Contar o primeiro caso', { par: 6, fel: 5 }, 'Ninguém respirou até o fim. Você tinha esquecido que errou quase tudo nele.'],
    ['Pedir para voltarem ao trabalho', { des: 2 }, 'Voltaram. A foto ficou no mural, com um bigode desenhado.']] }
];

/** Quem trabalha ao seu lado: o que faz sem gastar a sua vez. */
export const JEITOS71 = [
  { id: 'rua', txt: 'Conhece cada esquina. A primeira ida à rua do ano não gasta a sua vez.' },
  { id: 'fala', txt: 'Faz qualquer um falar. O primeiro depoimento do ano não gasta a sua vez.' },
  { id: 'papel', txt: 'Lê até rodapé. A primeira busca em papéis do ano não gasta a sua vez.' }
] as const;

/** Depois da frase que a pessoa repete (`diz`): a conversa com a pasta na mesa. */
export const CEDEU71 = ['Você pôs três folhas na mesa, uma de cada vez. Na terceira, veio o resto.', 'Então pediu água, bebeu devagar e pediu um advogado e uma caneta.', 'Depois olhou para {p}, que não disse nada, e começou pelo começo.', 'O silêncio durou onze minutos no relógio da parede. "Está bem."', 'E riu. E parou de rir quando viu a data no papel.', 'A frase saiu mais baixa da segunda vez, e da terceira não saiu.'];
export const NAO_CEDEU71 = ['Repetiu quatro vezes, igual. O advogado anotou a hora, e a conversa acabou ali.', 'Tinha recibo, testemunha e uma raiva muito limpa. Você pediu desculpas na porta.', 'E era verdade. {p} foi buscar o carro sem olhar para você.', 'Na saída, disse a quem quis ouvir que a polícia estava perdida. A notícia correu.', 'Você esperou que a voz tremesse. Tremeu a sua.', 'Mostrou as mãos, a agenda e a porta.'];
export const DEVOLVE71 = ['Uma folha só, com três perguntas. Você não sabia responder a nenhuma.', 'A pasta voltou com um clipe vermelho e a palavra "ainda".', '"Eu acredito em você. O juiz não vai acreditar em mim."', 'Voltou com post-it em onze páginas. A caligrafia é bonita, o recado não.', '"Se eu levar isso amanhã, perdemos depois de amanhã."'];
export const OUTRO71 = ['"Li duas vezes. Por que não a pessoa que está em todas as folhas?"', 'A pasta voltou com o nome riscado a lápis e um ponto de interrogação.', '"O seu relatório acusa uma pessoa. As suas provas acusam outra."'];
export const PAROU71 = ['A pasta subiu para a prateleira de cima.', 'Puseram uma fita na pasta. A fita ainda está boa.', 'O banco do corredor ficou vazio.', 'Ninguém disse a palavra "arquivar". Só mudaram a pasta de sala.'];
