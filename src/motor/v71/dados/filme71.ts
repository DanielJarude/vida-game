/**
 * VIDA 71 · O FILME: de onde vem a história, quem paga, os dias de filmagem e a mesa de montagem.
 *   {q} gente da vida · {a} quem faz o papel principal · {p} quem produz · {n} a personagem · {o} o título
 */
import type { Pessoa } from '../../tipos';
import { idadeDe71, type Fatos71 } from './contexto71';

/* ------------------------------------------------------------------ o roteiro */
export interface Historia71 { id: string; q?: (f: Fatos71) => Pessoa | undefined; quando?: (f: Fatos71) => boolean; r: string; s: (f: Fatos71, p?: Pessoa) => string; /** Títulos possíveis. */ o: readonly string[]; arte: number; pub: number; laco?: number; peso?: number; t: string }
const morto = (f: Fatos71, ...ps: string[]) => Object.values(f.v.vinculos).filter(x => ps.includes(x.parentesco ?? '')).map(x => f.v.pessoas[x.pessoaId]).find(p => p && !p.vivo && !p.especie);
const fez = (fam: string[]) => (f: Fatos71) => [f.agora, ...f.antes].some(o => o && fam.includes(o.familia));
export const HISTORIAS71: readonly Historia71[] = [
  { id: 'pai_morto', q: f => morto(f, 'pai', 'mae'), r: 'O último ano de {q}', s: () => 'Você tem as fotos, a voz numa fita e uma pergunta que não fez.', o: ['A cadeira da varanda', 'O ano em que ela não disse', 'Meio-dia na oficina', 'O casaco no armário', 'A pergunta'], arte: 16, pub: 4, peso: 6, t: 'Você escreveu a pergunta na primeira página e a resposta em nenhuma.' },
  { id: 'avos', q: f => f.avos[0] ?? morto(f, 'avo'), r: 'A história que {q} sempre conta', s: () => 'Todo ano muda um pedaço. O filme é o que mudou.', o: ['A travessia do rio Doce', 'O baile de quarenta e sete', 'Contado por minha avó', 'A terceira versão', 'O cavalo e o trem'], arte: 13, pub: 8, laco: 5, t: 'Você filmou as três versões da história, uma atrás da outra. Nenhuma bate. Todas são verdade.' },
  { id: 'pais_vivos', q: f => f.mae ?? f.pai, r: 'Como os seus pais se conheceram', s: () => '{q} conta de um jeito. Há outro, que a família conta baixinho.', o: ['Baixinho', 'O bilhete da estação', 'Domingo sem missa', 'A sala de visitas'], arte: 12, pub: 10, laco: -5, t: 'Você usou o jeito que se conta baixinho. {q} leu o roteiro em pé, na cozinha, e devolveu sem comentário.' },
  { id: 'separacao', q: f => f.ex[0], r: 'O fim com {q}', s: () => 'Uma casa, duas pessoas e a divisão dos discos.', o: ['A divisão dos discos', 'Metade da estante', 'O último mercado', 'Chave reserva'], arte: 14, pub: 8, laco: -8, peso: 3, t: 'No roteiro, você deu a razão para o outro lado. Foi aí que ficou bom.' },
  { id: 'irmao', q: f => f.irmaos[0], r: 'Dois irmãos e uma casa', s: () => 'Você muda os nomes. {q} vai saber no primeiro minuto.', o: ['A casa de baixo', 'Quem fica com o piano', 'Irmão mais velho', 'Dois quartos'], arte: 12, pub: 9, laco: -3, t: 'Você mudou os nomes e a cidade. Deixou a cicatriz no queixo, por distração.' },
  { id: 'filho', q: f => f.filhos.find(p => idadeDe71(f, p) < 14), r: 'O mundo na altura de {q}', s: () => 'A câmera a um metro do chão, o filme inteiro. Adulto é joelho.', o: ['Um metro de altura', 'Joelhos', 'O verão da formiga', 'Embaixo da mesa'], arte: 13, pub: 12, laco: 5, t: '{q} corrigiu o roteiro com giz de cera. A cena do formigueiro é toda de {q}.' },
  { id: 'terra', quando: f => f.mudou, r: 'A volta para {natal}', s: f => `Alguém desce do ônibus em ${f.natal} e não acha a própria rua.`, o: ['A rua de cima', 'Rodoviária', 'O nome da praça', 'Quem é você mesmo?'], arte: 12, pub: 8, t: 'Você escreveu de memória e foi conferir. A memória era melhor, e ficou.' },
  { id: 'estrangeiro', quando: f => f.estrangeiro, r: 'Quem chega sem a língua', s: () => 'Quase sem diálogo. Quem chega entende tudo errado, e às vezes certo.', o: ['Bom dia, obrigado, quanto custa', 'Sem legenda', 'O sobrenome', 'Mala de papelão'], arte: 15, pub: 5, t: 'São quarenta palavras no filme inteiro, contadas. Você aprendeu cada uma do jeito difícil.' },
  { id: 'demissao', quando: f => f.antes.some(o => o.demitido), r: 'O último dia numa firma', s: () => 'Você já trabalhou lá. Só muda a cor do crachá.', o: ['Aviso prévio', 'O crachá', 'Sexta-feira, cinco e meia', 'A festa do Onofre'], arte: 12, pub: 9, t: 'Dois ex-colegas leram e brigaram para saber quem era o Onofre.' },
  { id: 'hospital', quando: fez(['saude', 'cuidado']), r: 'Um plantão, hora por hora', s: () => 'Você sabe o que se conversa às quatro da manhã.', o: ['Quatro da manhã', 'Leito sete', 'Troca de turno', 'O corredor'], arte: 14, pub: 9, t: 'O filme dura um plantão, e ninguém morre. Disseram que era pouco verossímil. Você mostrou a escala.' },
  { id: 'escola', quando: fez(['docencia', 'academia']), r: 'Uma turma que ninguém quer pegar', s: () => 'Você pegou. Sobreviveu. Tem os bilhetes guardados.', o: ['Turma F', 'Bilhete para os pais', 'Recreio', 'Presente, professora'], arte: 11, pub: 13, t: 'Os bilhetes são verdadeiros. A direção da escola pediu para trocar o nome da escola, e da direção.' },
  { id: 'maos', quando: fez(['oficio', 'industria', 'rural', 'predial', 'cozinha', 'transporte', 'trilhos']), r: 'O trabalho com as mãos', s: () => 'O filme é o tempo que as coisas demoram.', o: ['Massa', 'Oito horas', 'O nível da água', 'Ferramenta emprestada'], arte: 15, pub: 4, t: 'São onze minutos de alguém consertando uma porta. Você sabe exatamente por que não cortar.' },
  { id: 'palco', quando: f => (f.v.caminhos.curriculo ?? []).length >= 5 || !!f.v.humor71 || !!f.v.circo71, r: 'Os bastidores que você conhece', s: () => 'Tudo o que acontece antes da cortina, e o que nunca devia ser contado.', o: ['Terceiro sinal', 'A coxia', 'Camarim quatro', 'Merda para todos'], arte: 11, pub: 12, t: 'Você juntou quinze anos de camarim numa noite só. Três pessoas ligaram perguntando se eram elas.' },
  { id: 'doenca', quando: f => f.r.fragil, r: 'O ano em que o corpo parou', s: () => 'Sem música triste. Isso você já decidiu.', o: ['Sala de espera', 'Revista velha', 'Jejum de doze horas', 'O resultado sai na quinta'], arte: 16, pub: 5, peso: 5, t: 'Há duas piadas sobre a sala de espera. Quem já esteve lá riu; quem não esteve ficou sem graça.' },
  { id: 'bicho', quando: f => f.bichos.length > 0, r: 'Um bicho atravessa a cidade', s: f => `${f.bichos[0]?.nome} já fugiu uma vez. Ninguém sabe onde passou aquela tarde.`, o: ['A tarde de um cachorro', 'Fugiu pelo portão', 'Procura-se', 'Atende pelo nome'], arte: 10, pub: 15, t: 'Você escreveu a tarde inteira do ponto de vista de quem não sabe o que é uma avenida.' },
  { id: 'vizinhos', r: 'As pessoas do seu prédio, ou da sua rua', s: f => `Você ouve ${f.r.andar ? 'o apartamento de cima' : 'a casa ao lado'} há anos sem nunca ter entrado.`, o: ['Parede-meia', 'O apartamento de cima', 'Interfone', 'Quem bateu a porta'], arte: 10, pub: 10, t: 'Você inventou a vida de quem mora ao lado. Encontrou com a pessoa no portão e não soube onde pôr os olhos.' },
  { id: 'recorte', r: 'Uma notícia de quatro linhas', s: () => 'Um homem devolveu uma mala de dinheiro e foi demitido no mesmo dia. O jornal não disse mais nada.', o: ['Quatro linhas', 'A mala devolvida', 'Página dez', 'O homem honesto'], arte: 9, pub: 13, t: 'Você ligou para o jornal. Quem escreveu a notícia também queria saber o resto.' },
  { id: 'crime', r: 'Um crime que todos viram', s: () => 'Uma praça cheia, um banco, e nenhuma testemunha.', o: ['Ninguém viu', 'A praça às seis', 'Depoimento', 'O pipoqueiro sabe'], arte: 7, pub: 16, t: 'A sala vai querer descobrir quem foi. Você só quer saber por que ninguém fala.' },
  { id: 'comedia', r: 'Um casamento que dá errado', s: () => 'Dois buquês, três noivos e um padre com pressa.', o: ['Sim, talvez', 'O segundo buquê', 'Quem trouxe o bolo?', 'Os padrinhos'], arte: 5, pub: 18, t: 'Você riu sozinho escrevendo. É um mau sinal ou um ótimo sinal.' },
  { id: 'futuro', quando: f => f.ano >= 1960, r: 'Uma cidade daqui a cem anos', s: () => 'Sem dinheiro para efeito, o futuro tem de caber numa garagem.', o: ['Garagem 2', 'O último ônibus do século', 'Água racionada', 'Depois do depois'], arte: 11, pub: 10, t: 'O futuro virou um corredor, uma lâmpada e um barulho. Dá mais medo assim.' }
];

/* ------------------------------------------------------------------ o dinheiro */
export interface Bolsa71 { id: string; de?: number; ate?: number; pais?: 'BR' | 'fora'; curto?: boolean; longo?: boolean; quando?: (f: Fatos71, degrau: number, nome: number) => boolean; r: string; s: string; /** Chance básica; a força do roteiro e o nome somam. */ chance: number; /** Quanto paga do filme (1 = tudo). */ paga: number; /** Quem manda no corte, de 0 a 1. */ manda: number; divida?: true; bolso?: true; t: string; f: string }
export const BOLSAS71: readonly Bolsa71[] = [
  { id: 'bolso', r: 'Do seu bolso', s: 'Ninguém manda em você. Nem paga por você.', chance: 1, paga: 0.7, manda: 0, bolso: true, t: 'Você separou o dinheiro numa lata, com o nome do filme. A lata não encheu, mas dá para começar.', f: '' },
  { id: 'vaquinha', curto: true, r: 'Uma rifa entre conhecidos', s: 'Cada um dá o que pode e aparece nos créditos. Todos aparecem.', chance: 0.85, paga: 0.75, manda: 0, t: 'Venderam trezentos números de uma torradeira. Os créditos vão durar mais que uma das cenas.', f: 'Quem ganhou a torradeira foi você. A rifa não pagou nem ela.' },
  { id: 'site', de: 2011, curto: true, longo: true, r: 'Financiamento coletivo na internet', s: 'Quem apoia recebe um pôster e cobra o filme por três anos.', chance: 0.5, paga: 0.6, manda: 0, t: 'Bateu a meta faltando duas horas. Quarenta desconhecidos e a sua tia, sete vezes.', f: 'Parou em um terço. O dinheiro voltou para cada um, com um recado seu.' },
  { id: 'clube', ate: 1975, curto: true, r: 'O cineclube da cidade', s: 'Emprestam a câmera nos fins de semana e discutem o filme nos outros dias.', chance: 0.7, paga: 0.55, manda: 0.1, t: 'A câmera é de corda e tem gênio. Vem com três sócios que têm mais.', f: 'A câmera estava com outro sócio, no sítio de outro sócio.' },
  { id: 'lei_br', de: 1993, pais: 'BR', longo: true, r: 'Lei de incentivo', s: 'A empresa abate do imposto e quer a marca no começo. Dois anos de papelada.', chance: 0.4, paga: 1, manda: 0.3, t: 'Uma fabricante de colchões entrou. Pedem só que ninguém durma no chão.', f: 'O projeto foi aprovado para captar. Captar é outra coisa: nenhuma empresa quis.' },
  { id: 'embrafilme', de: 1970, ate: 1989, pais: 'BR', longo: true, r: 'A empresa estatal de cinema', s: 'Produz e distribui. Há fila, e a fila tem amigos.', chance: 0.4, paga: 1, manda: 0.35, t: 'O carimbo saiu numa sexta-feira às cinco. Você correu antes que alguém mudasse de ideia.', f: 'O processo está "em análise". Estava também no ano passado, com outra capa.' },
  { id: 'edital_curto', de: 1975, curto: true, r: 'Edital para curtas', s: 'Vinte vagas, seiscentos inscritos. Júri de cinco.', chance: 0.28, paga: 1, manda: 0.05, t: 'Décimo nono lugar de vinte. É o melhor décimo nono da sua vida.', f: 'Suplente. Você é o terceiro suplente. Ninguém desistiu.' },
  { id: 'edital', de: 1995, longo: true, r: 'Edital público', s: 'Dinheiro limpo, com prestação de contas até do café.', chance: 0.27, paga: 0.95, manda: 0.1, t: 'Passou. Agora existe uma pasta para cada nota fiscal, e uma pasta para as pastas.', f: 'Nota máxima em tudo, menos em "viabilidade". Escreveram "ambicioso", entre aspas.' },
  { id: 'fundo', de: 1955, pais: 'fora', longo: true, r: 'O fundo nacional de cinema', s: 'Uma comissão lê tudo. Demora um inverno.', chance: 0.33, paga: 0.95, manda: 0.15, t: 'A comissão aprovou por um voto. Nunca disseram de quem, e cada um disse que era o seu.', f: 'Recusado por um voto. Cada um disse que o voto era de outro.' },
  { id: 'produtora', de: 1915, longo: true, r: 'Uma produtora', s: 'Paga tudo e opina em tudo, até no final.', chance: 0.5, paga: 1.15, manda: 0.7, t: '{p} leu metade e disse sim. Quer saber se dá para o final ser mais alegre. Não leu o final.', f: '{p} gostou muito. Gostou tanto que não ligou mais.' },
  { id: 'estudio', de: 1920, longo: true, quando: (_f, d, n) => d >= 3 || n >= 45, r: 'Um estúdio grande', s: 'O maior dinheiro que há. O filme é deles; o nome, seu.', chance: 0.45, paga: 2.2, manda: 0.9, t: 'Vinte e duas pessoas na reunião. Uma delas só cuida do lanche dos outros, e deu a melhor ideia.', f: 'Compraram a sua história e deram para outra pessoa dirigir. Pagaram, ao menos, o táxi.' },
  { id: 'fora', de: 1960, longo: true, quando: (_f, d) => d >= 2, r: 'Coprodução com outro país', s: 'Metade do dinheiro, um ator deles e duas línguas no contrato.', chance: 0.35, paga: 1.3, manda: 0.35, t: 'Eles entram com metade e com um ator que não fala a língua. A personagem dele agora é muda, e melhorou.', f: 'O outro país trocou de governo, e o governo trocou de ideia.' },
  { id: 'tv', de: 1985, longo: true, r: 'Um canal de televisão', s: 'Compra antes de existir. Quer cem minutos e intervalos.', chance: 0.38, paga: 0.8, manda: 0.5, t: 'O canal comprou. Mandaram uma tabela com o minuto exato em que alguma coisa tem de explodir.', f: 'Pediram para virar série. Depois, para virar outra série.' },
  { id: 'plataforma', de: 2015, longo: true, quando: (_f, d, n) => d >= 1 || n >= 30, r: 'Uma plataforma de vídeo', s: 'Paga bem e à vista. Nunca vão dizer quantas pessoas viram.', chance: 0.36, paga: 1.4, manda: 0.6, t: 'Assinaram em nove dias. O cinema de verdade, só uma semana, para constar.', f: 'O algoritmo adorou. A pessoa acima do algoritmo, não.' },
  { id: 'banco', longo: true, curto: true, r: 'Um empréstimo no seu nome', s: 'Sai rápido. Se o filme não pagar, você paga.', chance: 0.8, paga: 0.85, manda: 0, divida: true, t: 'O gerente perguntou o que era o bem financiado. Você disse "um filme". Ele escreveu "veículo".', f: 'O gerente perguntou qual era a garantia. Você contou o final. Ele não achou garantia.' }
];

/* ------------------------------------------------------------------ os dias de filmagem */
export interface OpF71 { r: string; dif?: number; arte: number; pub: number; /** Fração do orçamento que consome (negativa: economiza). */ g?: number; la?: number; cansa?: number; t: string; f?: string }
export interface Dia71 { id: string; de?: number; ate?: number; longo?: true; curto?: true; quem?: 'voce' | 'familia' | 'amigo' | 'famoso' | 'naoator' | 'antes'; dentro?: true; /** O roteiro de que o dia é, e a vida ou o lugar em que cabe. */ hist?: string; cabe?: (f: Fatos71) => boolean; peso?: number; t: string; x: string; ops: readonly OpF71[] }
export const DIAS71: readonly Dia71[] = [
  { id: 'chuva', t: 'Choveu no verão', x: 'A cena é de seca. A equipe está embaixo de uma lona, olhando para você.', ops: [
    { r: 'Filmar na chuva e mudar a história', dif: 0.45, arte: 7, pub: 3, t: 'Agora chove na seca, e as personagens saem para ver. É a cena de que todos falam.', f: 'Agora chove só nessa cena. Perguntaram em todos os debates.' },
    { r: 'Esperar parar', arte: 1, pub: 0, g: 0.08, t: 'Parou no terceiro dia. A lona virou a casa de todo mundo, e alguém fez sopa.' },
    { r: 'Filmar os rostos esperando', dif: 0.35, arte: 5, pub: 0, t: 'Quarenta minutos de gente olhando para o céu. Você usou nove segundos, e são os certos.', f: 'Todos olharam para a câmera.' }] },
  { id: 'atrasou', t: 'Meio dia perdido', x: 'São onze da manhã e nada foi filmado. Restam cinco cenas e a luz de três.', ops: [
    { r: 'Juntar as cinco num plano só', dif: 0.6, arte: 9, pub: 2, t: 'Sete minutos sem corte. Na quarta tentativa, ninguém errou. A equipe se abraçou no meio da rua.', f: 'Na nona tentativa, o cachorro da vizinha entrou, sentou e latiu. Na décima também.' },
    { r: 'Cortar duas cenas do roteiro', arte: 2, pub: 1, g: -0.03, t: 'Você riscou duas páginas com dor. Na montagem, ninguém lembrou delas, nem você.' },
    { r: 'Virar a noite', arte: 3, pub: 2, g: 0.06, cansa: 6, la: -3, t: 'Saiu tudo. Às cinco da manhã, ninguém falava com ninguém, com muito respeito.' }] },
  { id: 'vizinho', t: 'O vizinho e a serra', x: 'Toda vez que você diz "ação", a serra liga na casa ao lado. Ele sabe. Está sorrindo.', ops: [
    { r: 'Oferecer um papel ao vizinho', dif: 0.3, arte: 3, pub: 4, t: 'Ele atravessa a rua com uma tábua e olha feio. É a melhor cara do filme.', f: 'Ele aceitou. Agora tem opiniões.' },
    { r: 'Pagar para ele parar', arte: 1, pub: 0, g: 0.04, t: 'Ele parou. No dia seguinte, ligaram três serras na rua.' },
    { r: 'Pôr a serra no filme', dif: 0.4, arte: 6, pub: -1, t: 'A serra virou o som da casa. Disseram que era sobre a cidade que cresce.', f: 'Não se ouve uma palavra. O laboratório perguntou se era de propósito.' }] },
  { id: 'principal_some', t: '{a} não apareceu', x: 'Telefone fora do gancho. É o dia da cena mais cara.', ops: [
    { r: 'Ir buscar em casa, você mesmo', arte: 3, pub: 1, la: 8, g: 0.03, t: '{a} estava na escada, já de figurino. "E se eu não conseguir?" Você sentou também. Filmaram às três.' },
    { r: 'Filmar de costas, com outra pessoa', dif: 0.4, arte: 5, pub: 0, la: -4, t: 'De costas, a cena diz mais. {a} viu depois e perguntou quem era.', f: 'As costas eram de outra altura.' },
    { r: 'Trocar o dia e dar bronca', arte: 0, pub: 0, g: 0.07, la: -7, t: 'Você disse o que tinha a dizer, na frente de todos. A partir daí, {a} chegou sempre na hora e nunca mais antes.' }] },
  { id: 'fala_ruim', t: 'A fala não sai', x: '{a} já disse a frase trinta vezes. O problema, você acaba de perceber, é a frase.', ops: [
    { r: 'Riscar a frase', arte: 6, pub: 1, la: 5, t: '{a} respirou e olhou. Dizia tudo. Você ficou feliz e um pouco ofendido como roteirista.' },
    { r: 'Pedir que diga com as próprias palavras', dif: 0.3, arte: 5, pub: 3, la: 6, t: 'Saiu torto, com um "né" no meio. É o "né" que faz chorar.', f: 'As próprias palavras de {a} duraram onze minutos.' },
    { r: 'Insistir: está escrito assim', arte: 1, pub: 0, la: -5, g: 0.03, t: 'Na quinquagésima, saiu como está escrito. Continuava sendo a frase.' }] },
  { id: 'acabou_filme', ate: 2008, t: 'Restam quatro latas', x: 'De película, para seis cenas. Quem opera a câmera falou baixo, para o elenco não ouvir.', ops: [
    { r: 'Uma tomada de cada, e seja o que for', dif: 0.45, arte: 7, pub: 1, la: 3, t: 'Todo mundo sabia que era uma só. Nunca prestaram tanta atenção.', f: 'Uma tomada de cada. Em duas, dá para ver a sombra do microfone.' },
    { r: 'Comprar sobras vencidas', arte: 4, pub: 0, g: 0.03, t: 'A cor saiu esverdeada, como de lembrança. Elogiaram a escolha.' },
    { r: 'Parar e pedir mais dinheiro', arte: 2, pub: 1, g: 0.1, t: 'Vieram seis latas e um bilhete de {p}: "são as últimas". Eram as antepenúltimas.' }] },
  { id: 'cartao', de: 2008, t: 'O cartão sumiu', x: 'O dia de ontem inteiro cabia num quadradinho do tamanho de uma unha. Alguém lavou a calça.', ops: [
    { r: 'Refazer o dia', arte: 2, pub: 1, g: 0.08, la: -2, t: 'Refizeram tudo. Ficou melhor, e ninguém teve coragem de dizer.' },
    { r: 'Mandar para um laboratório', dif: 0.55, arte: 4, pub: 2, g: 0.04, t: 'Recuperaram quase tudo, com um risco no canto. Você manteve o risco.', f: 'Recuperaram o som. E o cheiro de amaciante.' },
    { r: 'Viver sem o dia', dif: 0.4, arte: 6, pub: -1, t: 'Sem aquele dia, a história dá um salto. A plateia salta junto.', f: 'Sem aquele dia, ninguém entende de onde veio a criança.' }] },
  { id: 'crianca_dir', t: 'Oito anos e uma opinião', x: 'Quem faz a criança do filme parou no meio e disse: "Mas ninguém faria isso".', ops: [
    { r: 'Perguntar o que faria', arte: 7, pub: 4, t: '"Eu escondia o sapato." Escondeu. A cena é essa.' },
    { r: 'Explicar a cena', dif: 0.3, arte: 2, pub: 1, t: 'Ouviu tudo, pensou e respondeu: "tá". Fez certinho, sem acreditar.', f: 'Ouviu tudo e quis ir para casa.' },
    { r: 'Dar um sorvete', arte: 1, pub: 2, t: 'Fez. Fez de novo. Na quinta, já não queria sorvete, e a sua autoridade derreteu.' }] },
  { id: 'multidao', longo: true, t: 'Cena de multidão, dezoito pessoas', x: 'No roteiro está escrito: "a praça lotada". Vieram dezoito, contando o rapaz do som.', ops: [
    { r: 'Fazer a multidão só com barulho', dif: 0.35, arte: 7, pub: 1, g: -0.03, t: 'A câmera fica em {a}. A praça está lotada nos olhos e nos ouvidos.', f: 'Parece que {a} ouve um rádio.' },
    { r: 'Convidar a cidade pelo alto-falante', dif: 0.3, arte: 2, pub: 7, t: 'Vieram quatrocentas pessoas, com cadeira e bolo. Aplaudiam toda vez que você dizia "corta".', f: 'Vieram quatrocentas pessoas. Todas acenavam.' },
    { r: 'Rodar as dezoito trocando de chapéu', arte: 1, pub: 2, t: 'Há um senhor que aparece nove vezes. Existe um clube de pessoas que contam.' }] },
  { id: 'fotografia', t: '"Está bonito demais"', x: 'Quem cuida da luz fez a imagem mais linda que você já viu. A cena é de fome.', ops: [
    { r: 'Pedir para estragar', arte: 6, pub: -1, t: 'Apagaram metade. Ficou feio do jeito certo. Quem cuidava da luz não falou com você até o almoço, depois agradeceu.' },
    { r: 'Deixar bonito', arte: 1, pub: 4, t: 'Virou o cartaz. Um crítico escreveu "fome de calendário".' },
    { r: 'Filmar com a luz da cozinha, a de verdade', dif: 0.4, arte: 7, pub: 0, g: -0.02, t: 'Uma lâmpada, balançando. O filme inteiro ficou daquela cor.', f: 'Não se vê nada. Ouve-se a fome, ao menos.' }] },
  { id: 'produtor_visita', longo: true, dentro: true, t: '{p} veio ver', x: 'Chegou de carro grande, trouxe sanduíches e uma dúvida: "Quando é que acontece alguma coisa?".', ops: [
    { r: 'Mostrar uma cena pronta', dif: 0.35, arte: 2, pub: 2, t: '{p} viu em silêncio e foi embora sem o casaco. Mandou buscar no dia seguinte, com mais uma semana de dinheiro.', f: '{p} viu e pediu um tiroteio.' },
    { r: 'Filmar um tiroteio, para ter', arte: -2, pub: 6, g: 0.05, t: 'Um tiroteio lindo, sem motivo. Está no trailer.' },
    { r: 'Dizer que o filme é assim', arte: 5, pub: -1, t: '"Assim como?" Você explicou por uma hora. {p} pegou outro sanduíche e disse: "então faz direito".' }] },
  { id: 'briga_equipe', t: 'Som contra imagem', x: 'Quem grava o som e quem opera a câmera não se falam desde quarta. Mandam recado por você.', ops: [
    { r: 'Prender os dois na van até resolverem', dif: 0.35, arte: 3, pub: 1, t: 'Saíram meia hora depois, rindo de você. Funcionou.', f: 'Saíram meia hora depois. Agora também não falam com você.' },
    { r: 'Continuar mandando recado', arte: 0, pub: 0, cansa: 5, t: 'No fim do mês, você falava "ele disse que" até em casa.' },
    { r: 'Fazer uma cena sem som nenhum', arte: 5, pub: 0, t: 'Quem grava o som passou o dia lendo jornal. A cena muda é a mais barulhenta do filme.' }] },
  { id: 'locacao', t: 'Alugaram a casa', x: 'A casa onde metade do filme já foi feita tem agora outra família, outra cor e um portão.', ops: [
    { r: 'Fazer a família entrar no filme', dif: 0.4, arte: 5, pub: 3, t: 'Eles moram ali na história também, depois. Filmaram a mudança de verdade.', f: 'A família entrou no filme. E na geladeira do filme.' },
    { r: 'Pagar para pintar de volta', arte: 2, pub: 0, g: 0.07, t: 'Pintaram, filmaram, pintaram de novo. A dona da casa gostou mais da cor do filme.' },
    { r: 'Filmar o resto por fora, pela janela', dif: 0.45, arte: 8, pub: -1, g: -0.02, t: 'De fora, à noite, com a luz acesa, parece que ninguém devia estar olhando. Era o que faltava.', f: 'De fora só se vê a cortina.' }] },
  { id: 'acidente_leve', t: 'Um tombo no set', x: '{a} torceu o pé. Nada grave, seis semanas. Faltam nove dias.', ops: [
    { r: 'Pôr a bota de gesso na história', dif: 0.35, arte: 5, pub: 2, la: 5, t: 'A personagem agora manca. Muda tudo: ela não pode mais fugir no final.', f: 'A personagem manca a partir da metade. Em duas cenas, manca antes.' },
    { r: 'Esperar as seis semanas', arte: 2, pub: 0, g: 0.12, la: 7, t: 'Metade da equipe foi e voltou de outros trabalhos. O cabelo de todo mundo mudou.' },
    { r: 'Filmar só da cintura para cima', arte: 0, pub: 1, la: -2, t: 'Da cintura para cima, o filme corre. Da cintura para baixo, está sentado.' }] },
  { id: 'ideia_noite', t: 'Três da manhã', x: 'Você acordou sabendo qual é o final. Não é o que está escrito. As cenas para ele não existem.', ops: [
    { r: 'Contar a todos no café e filmar', dif: 0.45, arte: 9, pub: 2, g: 0.05, cansa: 3, t: 'Houve um silêncio na mesa do café. Depois alguém disse: "claro".', f: 'Houve um silêncio na mesa do café. Continuou.' },
    { r: 'Filmar os dois finais', arte: 5, pub: 3, g: 0.09, t: 'Dois finais. Agora o problema é da montagem, isto é, seu.' },
    { r: 'Voltar a dormir', arte: 0, pub: 1, t: 'De manhã, você lembrava que era genial, e mais nada.' }] },
  { id: 'fam_na_equipe', quem: 'familia', peso: 3, t: '{a} chama você pelo apelido de casa', x: 'Na frente de trinta pessoas. A equipe adotou o apelido em nove minutos.', ops: [
    { r: 'Assumir o apelido', arte: 1, pub: 2, la: 6, t: 'Está na claquete. Está nos créditos. Vai estar na sua lápide profissional.' },
    { r: 'Pedir distância no set', arte: 3, pub: 0, la: -5, t: '{a} passou a tratar você de "direção". Atuou melhor, com raiva, e jantou sem falar.' },
    { r: 'Usar a intimidade na cena', dif: 0.35, arte: 8, pub: 2, la: 2, t: 'Você disse uma coisa no ouvido de {a}, coisa de família. A tomada seguinte é a do filme.', f: 'Você disse uma coisa no ouvido de {a}. Lembraram de um Natal e a filmagem parou.' }] },
  { id: 'famoso_exige', quem: 'famoso', peso: 3, t: '{a} tem uma lista', x: 'Água sem gelo, cadeira virada para o leste e a última palavra em todas as cenas.', ops: [
    { r: 'Dar a água e a cadeira', arte: 2, pub: 3, la: 3, t: '{a} ficou de frente para o sol e esqueceu da última palavra.' },
    { r: 'Dar a última palavra', arte: -3, pub: 4, la: 6, t: 'Todas as cenas acabam em {a}. O público não achou ruim. O resto do elenco, sim.' },
    { r: 'Dizer não às três', dif: 0.45, arte: 6, pub: 2, la: -2, t: '{a} sorriu pela primeira vez. "Faz anos que ninguém me diz não." Foi gigante.', f: '{a} passou dois dias no trailer. O trailer não tem janela para o leste.' }] },
  { id: 'naoator_some', quem: 'naoator', peso: 3, t: '{a} precisa trabalhar', x: 'Trabalhar de verdade, na feira. Filme, para {a}, é coisa de depois das duas.', ops: [
    { r: 'Filmar depois das duas', arte: 5, pub: 1, g: 0.04, la: 6, t: 'Toda tarde {a} chegava com cheiro de coentro. A personagem também tem.' },
    { r: 'Levar o filme para a feira', dif: 0.4, arte: 9, pub: 3, la: 4, t: 'Metade dos fregueses não sabia da câmera. Há uma discussão sobre o preço da batata que nenhum roteirista escreveria.', f: 'Os fregueses sabiam da câmera. Compraram batata olhando para ela.' },
    { r: 'Pagar os dias de feira', arte: 3, pub: 1, g: 0.05, la: 3, t: '{a} aceitou e, sem a feira, ficou sem saber o que fazer com as mãos. Você comprou batatas.' }] },
  { id: 'amigo_nao_presta', quem: 'amigo', peso: 3, t: '{a} não está bem no papel', x: 'Todo mundo já viu. {a} também. São amigos há tempo demais para fingir.', ops: [
    { r: 'Dizer a verdade, no carro', dif: 0.4, arte: 6, pub: 1, la: 2, t: '"Eu sei", disse {a}. "Achei que você não ia ter coragem." No dia seguinte era outra pessoa.', f: '"Você que me chamou", disse {a}. Também é verdade.' },
    { r: 'Mudar a personagem até caber', arte: 4, pub: 1, la: 6, t: 'A personagem ficou tímida, desajeitada e boa. Era {a} o tempo todo.' },
    { r: 'Resolver na montagem', arte: -2, pub: 0, la: 1, t: '"Na montagem a gente resolve", você disse. O você da montagem vai lembrar.' }] },
  { id: 'voce_dentro', quem: 'voce', peso: 4, t: 'Quem diz "corta"?', x: 'Você está em cena, no meio do choro, e ninguém sabe se o choro acabou.', ops: [
    { r: 'Deixar a câmera rodar até alguém ter coragem', dif: 0.45, arte: 8, pub: 1, t: 'O silêncio depois do choro dura quarenta segundos. A assistente disse "corta" chorando.', f: 'Rodou até acabar o rolo. A coragem não veio.' },
    { r: 'Dar o comando à assistente', arte: 4, pub: 1, t: 'Ela pediu mais uma. E outra. Você nunca tinha ouvido a palavra "não" daquela cadeira.' },
    { r: 'Dizer "corta" você, de dentro da cena', arte: -1, pub: 3, t: 'Ficou no filme. A plateia ri. Você decidiu que era de propósito.' }] },
  { id: 'reencontro', quem: 'antes', peso: 3, t: '{a} lembra do filme anterior', x: '"Você disse que não ia mais filmar à noite", disse {a}, às duas da manhã.', ops: [
    { r: 'Confiar e não dar indicação nenhuma', dif: 0.3, arte: 7, pub: 2, la: 5, t: 'Vocês já não precisam de frase inteira. Um gesto seu, um gesto de {a}, pronto.', f: '{a} fez igual ao outro filme. Igual, igual.' },
    { r: 'Pedir o contrário do que {a} sabe fazer', dif: 0.5, arte: 9, pub: 1, la: -1, t: '{a} reclamou por dois dias e agradeceu por vinte anos.', f: '{a} fez o contrário. O contrário de {a} é um móvel.' }] },
  { id: 'garagem', curto: true, t: 'O estúdio é a sua garagem', x: 'Oito pessoas, uma lâmpada e a mãe de alguém perguntando se vocês almoçaram.', ops: [
    { r: 'Aceitar o almoço', arte: 2, pub: 3, la: 5, t: 'Perderam duas horas e ganharam uma cena: a do almoço.' },
    { r: 'Fazer tudo antes do almoço', dif: 0.4, arte: 5, pub: 1, t: 'Às duas da tarde estava pronto, com fome na cara de todos. Era um filme sobre fome.', f: 'Às cinco, alguém desmaiou de leve. Comeram.' }] },
  { id: 'emprestada', curto: true, t: 'A câmera volta domingo', x: 'É emprestada. O dono já ligou duas vezes, "só para saber se está tudo bem com ela".', ops: [
    { r: 'Filmar sábado e domingo sem dormir', arte: 5, pub: 1, cansa: 5, t: 'Vocês devolveram a câmera às sete da noite de domingo, limpa, com um pedaço de bolo.' },
    { r: 'Chamar o dono para operar', dif: 0.25, arte: 5, pub: 2, t: 'Era o que ele queria desde o começo. Ele treme um pouco. O filme respira.', f: 'Ele só filma o que acha bonito. Há muitas nuvens.' },
    { r: 'Devolver na terça', arte: 4, pub: 1, la: -2, t: 'Ele não ligou mais. Também não emprestou mais.' }] },
  { id: 'susto_policia', t: 'Pararam a filmagem', x: 'Dois guardas querem ver a autorização para filmar um assalto de mentira na porta de um banco de verdade.', ops: [
    { r: 'Mostrar o roteiro', dif: 0.35, arte: 1, pub: 2, t: 'Um dos guardas leu até o fim, encostado na viatura. "Ele não ia correr para esse lado", disse. Tinha razão.', f: 'Levaram o roteiro. E o assaltante.' },
    { r: 'Continuar filmando os guardas', dif: 0.55, arte: 8, pub: 3, t: 'É a única cena sem ator nenhum, e a mais elogiada pela naturalidade.', f: 'Levaram a câmera por quatro dias. Voltou com a bateria carregada.' },
    { r: 'Pedir desculpas e ir para outra rua', arte: 0, pub: 0, g: 0.02, t: 'Na outra rua não havia banco. Assaltaram uma papelaria.' }] },
  { id: 'musica_set', t: 'Uma banda na rua de trás', x: 'Ensaia todo dia no horário da sua cena triste. É marcha.', ops: [
    { r: 'Deixar a marcha na cena triste', dif: 0.35, arte: 8, pub: 3, t: 'Lá fora a festa, aqui dentro a notícia. Ninguém consegue mais ouvir essa marcha sem lembrar.', f: 'Riram, na única cena em que não podiam.' },
    { r: 'Contratar a banda para ficar quieta', arte: 1, pub: 0, g: 0.02, t: 'Nove músicos calados, comendo pastel, atrás da câmera. O da tuba chorou na cena.' }] },
  { id: 'proibido', de: 1964, ate: 1985, longo: true, t: 'Alguém ligou perguntando do filme', x: 'Não disse o nome. Quer saber "qual é a mensagem". Tinha o número do seu telefone de casa.', ops: [
    { r: 'Guardar os negativos na casa de um amigo', arte: 4, pub: 0, g: 0.02, cansa: 4, t: 'As latas foram num carrinho de feira, embaixo da couve. Você não dormiu até devolverem a couve.' },
    { r: 'Filmar uma cena inocente para mostrar', dif: 0.35, arte: 5, pub: 1, t: 'Um piquenique. Quem veio olhar achou lindo. O piquenique ficou no filme e é a cena mais triste.', f: 'Quem veio olhar perguntou por que o piquenique era tão triste.' },
    { r: 'Tirar o que pode dar problema', arte: -5, pub: 2, t: 'Você cortou antes que cortassem. Foi mais fundo do que eles iriam.' }] }
];

/* ------------------------------------------------------------------ a montagem */
export const MONTAGEM71: readonly Dia71[] = [
  { id: 'tres_horas', longo: true, t: 'Tem três horas e dez', x: 'Você ama todas. {p} dormiu na segunda, de óculos.', ops: [
    { r: 'Chegar a noventa e oito minutos', arte: 4, pub: 6, t: 'Você cortou a cena que levou nove dias para filmar. O filme ficou de pé.' },
    { r: 'Parar em duas horas e quarenta', dif: 0.45, arte: 9, pub: -4, t: 'Quem ficou até o fim não esqueceu. Quem saiu também conta que viu.', f: 'O projecionista perguntou se tinha intervalo.' },
    { r: 'Entregar a tesoura a quem monta', arte: 6, pub: 3, la: 1, t: 'Quem monta não estava lá, não passou frio, não sabe quanto custou. Por isso cortou certo.' }] },
  { id: 'corte_produtor', longo: true, dentro: true, peso: 4, t: 'O corte de {p}', x: 'Mandaram fazer outra versão sem avisar. Tem narração, final feliz e uma música que você não escolheu.', ops: [
    { r: 'Brigar pelo seu', dif: 0.6, arte: 9, pub: -2, t: 'Duas semanas de gritos e uma carta do sindicato. O filme é o seu. Com {p}, provavelmente foi o último.', f: 'O contrato tinha uma linha sobre isso, na página onze. O filme é o de {p}, com o seu nome.' },
    { r: 'Trocar: o final é seu, a música é deles', dif: 0.25, arte: 4, pub: 4, t: 'A música é horrível e tocou em todos os rádios. O final continua doendo.', f: 'Trocaram. Descobriram que o final deles já estava impresso no cartaz.' },
    { r: 'Aceitar o corte deles', arte: -7, pub: 9, t: 'Encheu. Na saída, elogiaram a narração. Você agradeceu.' },
    { r: 'Aceitar e tirar o seu nome', arte: -4, pub: 5, t: 'O filme é de um tal "J. Silva". Fez mais sucesso que você, e tem convites.' }] },
  { id: 'sessao_teste', de: 1935, longo: true, t: 'Trinta desconhecidos e uma ficha', x: 'Vinte e um escreveram que não entenderam o final. Um desenhou um peixe.', ops: [
    { r: 'Explicar o final', arte: -4, pub: 7, t: 'Agora uma personagem explica tudo, olhando pela janela. Vinte e nove entenderam. O do peixe, não.' },
    { r: 'Não mexer', arte: 6, pub: -2, t: 'Na estreia, a discussão continuou na calçada, no ponto de ônibus e no jornal.' },
    { r: 'Cortar um minuto antes', dif: 0.4, arte: 8, pub: 3, t: 'Era só isso. O final estava um minuto depois do final.', f: 'Agora são vinte e cinco que não entenderam.' }] },
  { id: 'sem_som', t: 'A cena boa não tem som', x: 'A melhor tomada do filme foi feita com o gravador desligado. Só você percebeu, até agora.', ops: [
    { r: 'Deixar muda', dif: 0.35, arte: 8, pub: 0, t: 'O silêncio parece escrito. Num debate, falaram dele por vinte minutos. Você balançou a cabeça.', f: 'Na sala, alguém gritou: "som!".' },
    { r: 'Dublar em estúdio', arte: 2, pub: 2, g: 0.03, t: 'Encaixou quase tudo. Há um "oi" que sai com a boca fechada.' },
    { r: 'Usar a tomada pior, com som', arte: 0, pub: 1, t: 'Você é a única pessoa no mundo que sente falta da outra.' }] },
  { id: 'amigo_ve', t: 'Mostrar a alguém de casa', x: 'Uma sessão na sala, com a parede como tela. {q} não disse nada quando acabou. Foi lavar um copo.', ops: [
    { r: 'Perguntar', arte: 6, pub: 2, t: '"A moça não pediria desculpa", disse {q}, de costas. Você cortou a desculpa. O filme inteiro melhorou.' },
    { r: 'Não perguntar', arte: 1, pub: 0, t: 'Você passou a noite interpretando um copo.' }] },
  { id: 'musica', t: 'Falta a música', x: 'Quem faz a trilha mandou três: uma triste, uma muito triste e uma que é só uma cadeira arrastando.', ops: [
    { r: 'A cadeira', dif: 0.45, arte: 8, pub: -1, t: 'Ganhou prêmio de som em dois lugares. A cadeira é da cozinha dele.', f: 'Reclamaram da cadeira. Procuraram a cadeira na sala.' },
    { r: 'A muito triste', arte: 0, pub: 6, t: 'Choraram no lugar certo, na hora certa. Funciona, e você sabe por quê.' },
    { r: 'Nenhuma', arte: 5, pub: -2, t: 'Sem música, dá para ouvir a sala respirando.' }] },
  { id: 'curto_final', curto: true, t: 'Onze minutos', x: 'O regulamento do festival diz dez.', ops: [
    { r: 'Cortar um minuto', arte: 4, pub: 3, t: 'O minuto era o seu preferido. Está numa lata, em casa, com etiqueta.' },
    { r: 'Mandar com onze', dif: 0.4, arte: 6, pub: 1, t: 'Ninguém contou. Ou contaram e viram até o fim.', f: 'Alguém contou.' },
    { r: 'Tirar os créditos', arte: 3, pub: 1, la: -5, t: 'Coube. A equipe inteira perguntou, um por um, onde estava o próprio nome.' }] },
  { id: 'cor', de: 1990, t: 'De que cor é a lembrança', x: 'Dá para mudar tudo agora. Quem cuida da cor já deixou o filme azul, amarelo e "europeu".', ops: [
    { r: 'Tirar a cor do passado', arte: 3, pub: 4, t: 'Todos entenderam na hora o que era passado. Entenderam até demais.' },
    { r: 'Dar cor só ao passado', dif: 0.35, arte: 8, pub: 1, t: 'O presente ficou cinza, e a lembrança, quente. Ninguém tinha feito naquele ano.', f: 'Acharam que era defeito do projetor.' },
    { r: 'Deixar como foi filmado', arte: 4, pub: 0, t: 'Era a cor daquele dia. Você estava lá.' }] },
  { id: 'cena_familia', t: 'A cena que é a sua casa', x: 'É a mais bonita. É também a que {q} não vai perdoar.', ops: [
    { r: 'Cortar', arte: -4, pub: 0, la: 6, t: 'Você cortou e nunca contou. {q} viu o filme e disse que faltava alguma coisa.' },
    { r: 'Deixar e avisar antes', arte: 5, pub: 2, la: -1, t: 'Você avisou, sentou ao lado e segurou a mão de {q} durante a cena. {q} apertou.' },
    { r: 'Deixar e não avisar', arte: 5, pub: 2, la: -9, t: 'Você ouviu a cadeira de {q} bater quando se levantou.' }] },
  { id: 'comecar_fim', t: 'O começo não começa', x: 'Doze minutos até alguma coisa mudar. Quem monta sugeriu, sem olhar para você, jogar os doze fora.', ops: [
    { r: 'Jogar fora', arte: 5, pub: 5, t: 'O filme agora começa com uma porta batendo. Você passou um ano nesses doze minutos.' },
    { r: 'Defender os doze', dif: 0.5, arte: 7, pub: -3, t: 'Quem aguenta os doze ganha o resto. Escreveram isso, com essas palavras.', f: 'Aos dez, metade da sala procurava o casaco.' },
    { r: 'Pôr o fim no começo', dif: 0.3, arte: 4, pub: 4, t: 'Agora já se sabe como acaba. Todo mundo fica para ver como foi possível.', f: 'Agora já se sabe como acaba. Alguns foram embora sabendo.' }] }
];
