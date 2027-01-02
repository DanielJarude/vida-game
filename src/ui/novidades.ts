/**
 * REWORK 10.6 · UX-24 — AS NOTAS DE ATUALIZAÇÃO ("VIDA — Novidades da atualização").
 *
 * Cada versão entregue cadastra aqui o que mudou, em três partes (Novidades, Melhorias, Correções), SÓ com o que está
 * de fato no jogo e sem spoilers (nada de "agora dá para virar presidente"). A versão mais nova vem primeiro.
 *
 * Por que a versão é a do pacote carregado: as notas moram DENTRO do código que o navegador está rodando. Uma versão nova
 * baixada pelo service worker (PWA) fica esperando o jogador aceitar; enquanto isso, quem roda é a antiga — e as notas
 * dela. Só depois do recarregamento o código novo (com as notas novas) existe, e só então elas aparecem. Funciona offline
 * (está no pacote) e não toca no save (a lembrança de "já vi" é uma chave própria do navegador).
 *
 * Como cadastrar uma versão nova (faz parte da entrega — docs/notas/NOVIDADES.md):
 *   1. acrescente um item NO ALTO de `NOTAS`, com `versao` nova (a que o relatório da entrega usa) e a data;
 *   2. escreva só o que foi implementado e testado, em frases curtas, para quem joga;
 *   3. rode o teste `novidades` (a versão não pode repetir; as três partes não podem estar todas vazias).
 */

export interface NotaDeVersao {
  versao: string;
  data: string;
  titulo: string;
  novidades: string[];
  melhorias: string[];
  correcoes: string[];
}

export const NOTAS: NotaDeVersao[] = [
  {
    versao: '77',
    data: '2027-01-02',
    titulo: 'O jogo lembra, e as contas fecham',
    novidades: [
      'Doze países para nascer e viver: Dinamarca, Irlanda, Áustria, Tchéquia, Sérvia, Moçambique, Cabo Verde, Argélia, Etiópia, Vietnã, Malásia e Panamá.',
      'O jogo lembra o que você já fez por cada pessoa: quem ganhou uma casa não pede mais a entrada de uma.',
      'Os produtos da empresa são seus para tocar: lance, melhore, mude o preço, veja vendas e sobra de cada um e decida continuar ou parar.',
      'A empresa vista por fora: o prédio muda com o ramo, o tamanho, o movimento e a crise.',
      'O ano em Dinheiro: de onde veio, para onde foi e quanto saiu em impostos e taxas.',
      'O testamento tem um lugar só dele, em Pessoas.',
      'Novos prêmios nas conquistas: cortes de cabelo, bichos e opções na hora de criar a vida.'
    ],
    melhorias: [
      'A chance aparece em número nas seleções, pedidos e inscrições: "provável, 7 em 10".',
      'A tela da empresa, a de decidir e a da herança em vida ficaram bem menores.',
      'O modo rápido para quando há uma dependência sem tratamento ou matéria para refazer.',
      'A prova da carteira tem 27 perguntas, a entrevista de emprego muda de lugar, e muitas notícias ganharam outras formas.',
      'Carros pequenos e SUVs têm silhuetas diferentes entre si.',
      'Quando o aparelho fica sem espaço, o jogo encolhe a vida guardada em vez de perder a gravação.'
    ],
    correcoes: [
      'Quem morreu não liga, não visita e não volta ao círculo; e não aparecem mais duas pessoas com o mesmo nome.',
      'Uma nota acima do corte podia ser recusada pela universidade.',
      'Fora do Brasil, a história e as mensagens ainda falavam em ENEM, pastel e "a federal".',
      'Quem nunca se casou terminava a vida com anos de casamento.',
      'As animações não começavam em aparelhos que pedem menos movimento. Agora há um botão para ligar.',
      'A mala do intercâmbio voltava ao começo, e as setas do estresse apontavam ao contrário.'
    ]
  },
  {
    versao: '76',
    data: '2026-12-29',
    titulo: 'Conquistas, e menos repetição',
    novidades: [
      'Conquistas no menu inicial: são 50, valem para todas as vidas do aparelho, e quatro ficam escondidas até acontecerem.',
      'Cada conquista põe à venda uma peça nova: roupas, joias, móveis, tatuagens, carros e uma moto. O que já era livre continua livre.',
      'O que as suas vidas passadas já provam vem marcado.',
      'O jogo lembra o que você já leu, também nas vidas anteriores: primeiro vem o que é inédito, e só depois o que já apareceu.',
      'Centenas de mensagens e falas novas no celular: saudade, convite, aniversário, reencontro, notícias da família.',
      'Situações comuns a quase toda vida, como uma despedida ou o fim da escola, agora chegam de jeitos diferentes.'
    ],
    melhorias: [
      'Mais jeitos de contar o Natal, a Páscoa, as crises, as dívidas e os presentes na Linha da Vida.',
      'Copa e Jogos já não enchem a Linha da Vida: ela guarda uma edição de tempos em tempos.',
      'Quem já tem currículo e passa a dirigir filmes ganha mais entre um filme e outro.'
    ],
    correcoes: [
      'Atores com anos de carreira voltavam a ganhar como iniciantes ao aceitar o convite para dirigir.',
      'Um carro desmontado, em restauro, podia ser roubado da porta de casa, e a obra ficava travada.'
    ]
  },
  {
    versao: '75',
    data: '2026-12-29',
    titulo: 'Mais para vestir, dirigir, morar e fabricar',
    novidades: [
      'Barba e cabelo têm tela nova: o rosto grande fica à vista, com corte, cor, barba e maquiagem em partes separadas.',
      '24 cortes novos: tranças, coques, rabos, puffs, black com risca, topetes e mais.',
      '36 roupas e calçados: poncho, kilt, jaqueta universitária, terno de linho, vestido de festa junina, chinelo de borracha.',
      '58 veículos: carros, motos, bicicletas, barcos e aviões, da Kombi de 1969 aos elétricos de hoje.',
      '24 moradias: casarão colonial, studio, casa contêiner, casa de canal, machiya, riad e outras, cada uma no seu lugar.',
      '28 produtos nas lojas, cada um com o que fazer: basquete, crochê, trompete, cerveja artesanal, realidade virtual.',
      '87 produtos e serviços para a sua empresa lançar, do sorvete ao telescópio espacial.'
    ],
    melhorias: [
      'Cortes separados por comprimento, para achar o que você quer sem percorrer a lista inteira.',
      'Agroindústria e laticínio ganharam produtos próprios: queijo curado, polpas, café especial.'
    ],
    correcoes: [
      'A casa de praia e a palafita aparecem nos anúncios das cidades brasileiras com mar ou rio. Antes, nunca apareciam.'
    ]
  },
  {
    versao: '74',
    data: '2026-12-29',
    titulo: 'Cada empresa é um mundo',
    novidades: [
      'Os 49 tipos de empresa têm lugares, obras, equipe e histórias próprias: um hotel não se cuida como uma padaria.',
      'A equipe tem nome, jeito e vontades: converse, ensine, peça, dê folga e realize o que cada um quer.',
      'Tudo o que aparece no desenho da empresa tem o que fazer, e as obras mudam a cena.',
      'O intercâmbio tem uma página só dele, com a cidade em que você está.'
    ],
    melhorias: [
      'Vinte anos na mesma empresa sem repetir uma história.',
      'Vidas Desafio: cada uma começa com o passado, as pessoas e os problemas que a história conta.',
      'Infância com muito mais acontecimentos, e sem repetir os que você já viveu.'
    ],
    correcoes: [
      'Trocar de base para um time de outra cidade leva você a morar lá: os textos e as pessoas são do lugar novo.',
      'No intercâmbio, não aparecem mais situações de quem está em casa.'
    ]
  },
  {
    versao: '73',
    data: '2026-12-28',
    titulo: 'Do seu jeito: os nomes, o estilo e a compra rápida',
    novidades: [
      'Escreva o nome que você quer para o filho ou a filha, também nos gêmeos e na adoção.',
      'Ao criar a vida, troque o nome da mãe, do pai, dos avós e dos irmãos.',
      '40 tatuagens novas (família, música, esporte, ofício, Brasil, bichos) e 26 projetos prontos.',
      '16 cortes, 8 barbas e bigodes, 6 cores de tinta e mais sombras, batons e blushes.'
    ],
    melhorias: [
      'Loja: a busca fica no alto, as seções mostram as peças logo de cara e dá para comprar direto da lista.',
      'Viagens: uma lista só, com busca, região e preço. Antes eram duas.',
      'As conversas foram revisadas: cerca de 500 falas reescritas.',
      'Os botões das relações e as ações, como assinar o contrato profissional, agora respondem de jeitos diferentes a cada vez.'
    ],
    correcoes: [
      'Ganhar os Jogos Olímpicos, o Mundial, o Pan, o campeonato nacional ou o cinturão agora dá medalha ou título de verdade: na ficha, na galeria e, no Brasil, com o prêmio do comitê olímpico.',
      'As medalhas da olimpíada da escola, do tiro esportivo e da farda também aparecem na galeria.',
      'Quem já tinha ganhado numa vida salva recupera a medalha.',
      'Tocar em "Continuar" enquanto o jogo ainda carrega agora abre a vida. Antes, o toque se perdia.',
      'Num celular lento, a vida salva podia aparecer como "Espaço vazio" ao abrir o jogo. Agora o jogo espera por ela.'
    ]
  },
  {
    versao: '72',
    data: '2026-12-27',
    titulo: 'As pessoas da sua vida, refeitas',
    novidades: [
      'Conversas de verdade: você escolhe o assunto e o jeito de falar, e a pessoa responde do jeito dela. A mesma conversa não volta com a mesma pessoa, nem num casamento de cinquenta anos.',
      'O jogo lembra o que você já conversou em outras vidas: na vida nova, o que você ainda não viu aparece primeiro.',
      'As pessoas lembram. O que você disse ou fez volta anos depois.',
      'A ficha abre com o que a pessoa está vivendo e com o que só dá para fazer agora: ajudar, avisar, ficar perto ou não se meter. No ano seguinte, você sabe no que deu.',
      'Eles procuram você: convites, cobranças, pedidos, surpresas. Dá para escolher pouco, na medida ou bastante.',
      'Entre eles: amigos que brigam, a mãe que implica com quem você ama, dois conhecidos que se gostam. Você toma partido, junta os dois ou deixa.',
      'O laço agora existe com avós, tios, primos, sogros, colegas, rivais, quem já foi seu amor e amigos de infância, desde criança. E vocês podem ter um costume só de vocês.'
    ],
    melhorias: [
      'A vida dos seus irmãos combina com a casa de onde vocês vieram e com a sua. Quem segue no aperto com você bem de vida tem um motivo, e a ficha conta qual é.',
      'Os botões de sempre continuam na ficha, em "Mais coisas".'
    ],
    correcoes: []
  },
  {
    versao: '71.1',
    data: '2026-12-26',
    titulo: 'Presentes de verdade: casa, carro, joia e dinheiro',
    novidades: [
      'Na ficha de cada pessoa, em presentes: dar carro, moto, bicicleta, casa, joia, relógio ou dinheiro.',
      'Dar o que já é seu: o carro da garagem, o imóvel alugado, a peça de família.',
      'O presente muda de dono: o filho sai de casa para morar no que ganhou, quem não dirige tira a carteira, quem já tem casa aluga.',
      'Também oferecem a você: um carro, uma casa ou uma peça de família com história, de quem gosta de você. Dá para aceitar, dividir a conta ou recusar.',
      'Pôr a casa também no nome de quem vive com você.'
    ],
    melhorias: [
      'Antes de dar, a tela mostra a conta inteira, o que a pessoa vai fazer com o presente e quem não vai gostar.',
      'Entre as lembranças, agora há coisas de casa e coisas caras para quem é adulto e não mora com você.'
    ],
    correcoes: [
      'A peça de coleção dada a alguém passa a ser da pessoa e fica para os herdeiros. Antes, sumia.'
    ]
  },
  {
    versao: '71',
    data: '2026-12-26',
    titulo: 'A turma, o ano fora, a água na rua, seis ofícios para jogar e as profissões refeitas',
    novidades: [
      'A adolescência ganhou jogo: a turma, a hora de voltar para casa, o festival, e as coisas do seu tempo.',
      'Intercâmbio: um ano em outro país, com família anfitriã, língua, saudade e volta.',
      'Duas casas: a semana dos filhos depois da separação, o acordo, o juiz e os filhos de quem você ama.',
      'Desastres: enchente, vendaval, fogo, terremoto e outros, só onde acontecem de verdade. O que decidir depende da sua casa e de quem mora nela.',
      'Chef: a cozinha, o cardápio, a equipe e a noite de casa cheia.',
      'Humorista: as piadas saem da sua vida, dos seus parentes e dos seus empregos.',
      'Circo: a trupe, o número, a estrada e a rede embaixo.',
      'Arqueologia: escavar um sítio, decidir onde cavar e contar o que se achou.',
      'Agência de detetives: contratar, dividir os casos e responder pelo nome da casa.',
      'Inventor: um incômodo de casa que vira projeto, protótipo e patente.',
      'Restaurar carros e motos antigos: achar, desmontar, escolher a peça e levar ao encontro.',
      'Parque de diversões: comprar um e tocar semana a semana ou o ano de uma vez.',
      'Reality: três programas novos, a ilha, a cozinha e a música.',
      'Oito Vidas Desafio novas, com oito peças exclusivas.',
      'Cópia de tudo: as vidas, as peças exclusivas e a estante num arquivo só, para trocar de aparelho sem perder nada.',
      'Ator e diretor de cinema refeitos: o papel e o filme se jogam do teste à estreia, dirigir não depende de convite, e a criança pode atuar com a autorização de quem cuida.',
      'Polícia, delegacia e perícia: o inquérito, o plantão e o laudo se jogam, com o caso até o fim.',
      'Oficina, caminhão, ônibus, marcenaria e obra: descobrir o defeito, cuidar do prazo e conhecer quem está do outro lado.',
      'Tatuagem, fotografia, ilustração, artesanato, costura e beleza: encomendas de clientes que voltam anos depois.',
      'Academia, dança, música, escolinha, cozinha, padaria e confeitaria: alunos e fregueses com história.',
      'Escritório, banco, imóveis, fiscalização e pesquisa: trabalhos que duram anos, com colegas de verdade.',
      'Cuidar de idosos e crianças, portaria, vigilância, limpeza, pesca e campo também ganharam o seu dia a dia.'
    ],
    melhorias: [
      'Amizades: um cartão só reúne quem anda sem notícia, um botão manda mensagem a todos, e dá para manter contato todo ano.',
      'Escritor, comissão técnica, comentarista, narrador e criador de conteúdo têm um caminho para tentar entrar, com a chance na tela.',
      'Vidas antigas mais fiéis: a escola, os cursos, a carteira de motorista, as Forças Armadas, os empregadores e os ofícios de cada época.',
      'A página do trabalho abre em partes curtas, e as abas ficaram maiores para o dedo.',
      'Quem mora fora do Brasil vê os valores na moeda de lá.',
      'O app avisa quando sai uma versão nova.'
    ],
    correcoes: [
      'Livro, disco e exposição paravam de pagar quando você mudava de trabalho.',
      'Alguns aumentos sumiam na virada do ano.',
      'Quem trabalhava por conta própria perdia quase toda a freguesia numa crise.',
      'Tatuador, fotógrafo e outros recebiam ações de músico.',
      'Prêmio grande de cinema agora depende de como você atua ou dirige, e a estreia explica o porquê.',
      'O aviso de um cliente ou caso do trabalho, no Hoje, leva direto ao lugar certo.',
      'A mesma vida podia sair diferente conforme a internet. Agora sai igual para todos.'
    ]
  },
  {
    versao: '70',
    data: '2026-12-25',
    titulo: 'Vidas Desafio, o Livro da vida, detetive, reality show e muita coisa nova em casa e na família',
    novidades: [
      'Vidas Desafio, no lugar do desafio da semana: comece no meio de uma vida difícil e cumpra o objetivo. Quem cumpre libera uma peça exclusiva para comprar nas outras vidas.',
      'O Livro da vida, no lugar do cartão: capa, capítulos, conquistas, imagem e link. As vidas encerradas ficam numa estante.',
      'Detetive particular: uma profissão com casos para resolver por pistas, suspeitos e provas, do ajudante à agência própria.',
      'Reality show: a inscrição, a casa, as provas, as alianças, a votação e o que a fama faz depois.',
      'Gêmeos: dois filhos, dois jeitos, e a comparação que pesa. Você também pode nascer com um irmão gêmeo.',
      'A busca pela origem: para quem chegou à família por adoção, da pergunta em casa ao encontro.',
      'O álbum da família: a árvore, os objetos que passaram de mão e as fotos.',
      'A infância ganhou jogo: a turma da rua, o clubinho, as figurinhas e o amigo imaginário.',
      'A memória que falha: o que decidir cedo, o que ajuda a lembrar e quem cuida. Dá para desligar no Menu.',
      'A lista antes de morrer e a autobiografia, a partir dos 60.',
      'Dividir a casa com amigos: o quarto, as contas, a louça e as conversas.',
      'Festas organizadas por você: o motivo, os convidados, as mesas e o que acontece no dia.',
      'Gente que trabalha na sua casa, com nome e história, e o quanto a sua vida custa por mês.',
      'A grande viagem: vários países num ano só, com rota, companhia e o que aparece no caminho.'
    ],
    melhorias: [
      'O serviço militar segue a lei de cada país: obrigatório, voluntário, por sorteio, para homens ou para todos.',
      'As telas que ainda eram muito compridas vêm em partes.',
      'O "Onde fica cada coisa" do Menu mostra o caminho das novidades.'
    ],
    correcoes: [
      'Quem não tinha empresa recebia processo e cobrança como se tivesse.',
      'Dados de países revistos na fonte.',
      'No celular, o retrato no alto de "Eu" aparecia espremido.'
    ]
  },
  {
    versao: '69',
    data: '2026-12-24',
    titulo: 'As lojas refeitas, 13 países novos, o trisal de verdade e o que passa de geração em geração',
    novidades: [
      'Lojas em três passos: as seções com imagem, a lista e a página do produto. Vale para roupas, casa, joalheria, veículos, caminhões e ônibus, animais e abrigo, armas, luxo e coleção.',
      'Treze países novos: Paraguai, Equador, Bolívia, Jamaica, Senegal, Gana, Costa do Marfim, Camarões, Singapura, Indonésia, Tailândia, Filipinas e Paquistão.',
      'Diário e cartas: escreva com as suas palavras para você mesmo daqui a anos. A carta chega na idade que você escolher.',
      'Tradições de família: a receita, o almoço de domingo, a foto de fim de ano. Elas vivem enquanto alguém aparece, e os filhos levam ou deixam acabar.',
      'Objetos de família: o relógio, o anel, a câmera guardam quem usou e o que viveram, e passam de mão em mão.',
      'O provador fica à vista enquanto você escolhe, e "Comprar o look" leva tudo de uma vez.',
      'Negociar o carro: pedir desconto, dar o seu na troca e fazer test drive, que pode revelar um defeito.',
      'Lista de desejos: o coração guarda, e uma dica à família pode virar presente de aniversário.',
      'E se? No fim da vida, escolha um dia que marcou, decida diferente e veja as duas vidas lado a lado.',
      'Cada um lembra do seu jeito: a outra pessoa conta a versão dela, e o que você responde muda a relação.',
      'Segredos: conte, guarde ou espalhe. Alguns vazam, e dá para saber por quem.',
      'Viver um ano como outra pessoa: três escolhas pelos olhos dela, e elas valem.'
    ],
    melhorias: [
      'No trisal, as duas pessoas são parceria. Cada par tem a sua força, e casa e dinheiro são combinados a três.',
      'Na relação aberta, vocês escolhem as regras. Traição é quebrar o combinado.',
      'Um botão só para filtrar, com os filtros ativos à vista. "Cabe no meu bolso" mostra o que dá para pagar.',
      'Ao voltar, você continua de onde estava, no jogo todo. Dá para desligar no Menu.',
      'O Trabalho do atleta e do técnico vem em partes, em vez de uma página muito comprida. No dia a dia do técnico, um assunto por vez.'
    ],
    correcoes: [
      'Na tela de abertura, o texto ficava ilegível no modo escuro.'
    ]
  },
  {
    versao: '68',
    data: '2026-12-26',
    titulo: 'As páginas redesenhadas e 18 países novos para nascer, trabalhar e jogar',
    novidades: [
      'Dezoito países novos: Arábia Saudita, Emirados Árabes, Catar, Israel, Turquia, Irã, Iraque, Egito, Holanda, Bélgica, Polônia, Ucrânia, Rússia, Grécia, Croácia, Suíça, Suécia e Noruega.',
      'Cada um tem as suas cidades, nomes, clubes, leis de casamento e bebida, serviço militar, impostos, política e fé.',
      'Os conflitos que esses países viveram acontecem na data certa, e quem mora lá sente. Depois de 2026, cada vida tem o seu futuro.',
      'As decisões da carreira viraram um cartão só: a situação, as opções lado a lado com o efeito escrito no botão e o resultado ali mesmo, sem janela por cima.',
      'No computador, uma coluna ao lado com "Viver mais um ano" e um resumo da área. No celular, o botão continua embaixo.',
      'Dinheiro e lugares abre com o mês: quanto entra, quanto sai e o que sobra ou falta.'
    ],
    melhorias: [
      'As abas são texto sublinhado numa linha, com "Início" em todas as áreas. A lista que repetia as seções no fim da página saiu.',
      'O nome da seção e a volta ficam na mesma linha.',
      'Hoje mostra você, o que pede a sua decisão e o ano que passou, nessa ordem. Os marcos da vida ficam na Biografia.',
      'Em Trabalho, as decisões vêm antes da ficha. O que ainda não dá para fazer fica recolhido, com o motivo.',
      'Letras maiores no jogo todo.'
    ],
    correcoes: [
      'Textos e linhas quase invisíveis no modo escuro em algumas páginas.',
      'Abrir uma vida guardada começa no alto da página, e viver um ano leva ao ano que passou.',
      'Os nomes dos degraus da agência apareciam cortados ("a", "o").'
    ]
  },
  {
    versao: '67',
    data: '2026-12-26',
    titulo: 'A navegação inteira numa linha só: as mesmas abas, a mesma volta e uma casa para cada coisa',
    novidades: [
      'Nascer agora é por partes (você, onde e quando, família, aparência, corpo, atributos), com a ficha de quem vai nascer sempre à vista. Dá para nascer de qualquer uma.',
      'No fim de cada parte, a anterior e a próxima pelo nome: não precisa subir a página para trocar.',
      'Semana ganhou uma página inicial, como as outras áreas: os dias, o que está acontecendo agora e para onde ir.',
      'Torcida organizada, escola de samba e clube de tiro têm seção própria: Semana · Torcida e clubes.',
      'No fim das seções, um atalho para o que tem a ver com a sua vida naquele momento em outra área.',
      'Telas longas mostram "Nesta tela", com os títulos: um toque leva à parte.'
    ],
    melhorias: [
      'As seções têm a cor da área e um ícone; as partes viraram blocos, todos à vista; as escolhas de dentro são menores. Cada nível tem a sua cara.',
      'Vida pública e Esporte, arte e fé são divididas em partes, como Estudos e Trabalho já eram. A Agenda, a Casa e o Campo também.',
      'Cada seção de Dinheiro e lugares diz o próprio nome e como ela está agora.',
      'O botão de voltar é um só, no mesmo lugar, e devolve você à altura da página em que estava. O voltar do navegador também.',
      'Redes sociais: o celular é o lugar de ver e publicar; cuidar da conta fica em Semana, a um toque do perfil.',
      'A busca do Menu leva direto à parte certa e diz o caminho inteiro.'
    ],
    correcoes: [
      '"Minha trajetória" aparecia duas vezes em Carreira.',
      'Dinheiro e lugares repetia o mesmo valor até três vezes na página inicial.',
      'O retrato saía cortado no alto das partes de Eu.',
      'A aba de Apostas aparecia para menores de idade.'
    ]
  },
  {
    versao: '66',
    data: '2026-12-26',
    titulo: 'Novas carreiras, mais veículos e coisas para comprar, e a transferência que muda de camisa de verdade',
    novidades: [
      'Carreiras novas, cada uma com escada, casos próprios e cenário: cabine e comando de avião, trilhos, turismo, eventos, bar, bombeiro civil, dublagem, serviço social e biologia, com os cursos e as licenças que elas pedem.',
      'Mais carros, motos, barcos e aviões, e tipos novos: motorhome, quadriciclo, patinete elétrico, barco de pesca e catamarã.',
      'Quinze coisas novas para comprar e usar: telescópio, drone, impressora 3D, máquina de costura, batedeira, aquário, rede, horta, patins, skate, caiaque, prancha de remada, vara de pesca, ukulele e máquina de escrever.',
      'Churrasqueira, forno de pizza, cafeteira, pebolim, pingue-pongue, fliperama, bilhar, sauna, banheira e outras coisas da casa agora têm o que fazer com elas.',
      'Caminhões e ônibus têm loja com fachada própria e podem ser comprados só para a garagem, sem abrir empresa.',
      'O tratamento do câncer virou uma travessia: o trabalho, quem vai junto às sessões, o meio do caminho, a reavaliação, o retorno e os cinco anos. Cada escolha muda a chance de remissão, dita antes. Pressão e diabetes ganharam a conversa do dia a dia.',
      'A casa cheia: o almoço de domingo que vira costume, o dinheiro guardado que o neto abre aos dezoito, o neto que pede para morar com você e o primo que ficou sem.',
      'Filhos, netos e parentes também seguem as carreiras novas.',
      '"De novo?": quando a mesma pessoa volta com o mesmo assunto, o jogo lembra o ano e a sua resposta, e uma segunda recusa pesa mais.',
      'Atleta sem clube: treinar por conta, fazer teste em clube de verdade ou descer de divisão com cláusula de saída. Recusar uma proposta não encerra mais a carreira.',
      'Empréstimo com meta de jogos, capitania com as brigas do elenco e o salário atrasado, contraproposta nos e-sports e promoção com um plano combinado com a chefia.',
      'Seletivas com situações novas a cada tentativa, e a emboscada da torcida com alvo e consequências próprias.',
      'Dinheiro: seguro por veículo, escolha do inquilino com contrato, acordo da dívida (à vista, em 12 ou em 48 vezes) e barco ou motorhome alugado por temporada.',
      'Negócios: caminhões e ônibus na frota da transportadora, rede de franquias para administrar e um concorrente com nome e memória.',
      'Celular: E-mail com o que espera resposta e o que já foi respondido; Instagram em grade, TikTok um vídeo por vez, YouTube em lista e X em fio.',
      'Tatuagem de pescoço aparece no retrato.'
    ],
    melhorias: [
      'Abrir agência e viver da estrada não aparecem mais no meio de outra carreira.',
      'O texto dos 18 anos, o celular e a internet nas conversas agora respeitam a época e o país da vida.',
      'Dá para responder uma mensagem direto no Agora, sem abrir o celular.',
      'Os últimos avisos têm o botão que leva a onde a coisa aconteceu.',
      'No computador, Eu, Pessoas e Dinheiro usam a largura toda.'
    ],
    correcoes: [
      'Depois de uma transferência, os jogos são pelo clube novo.',
      'O salário do anúncio da vaga é o do contrato. Na comissão técnica do futebol, o anúncio diz o mínimo: o resto depende do clube.',
      'Ser preso ou mudar para a vila militar não apaga mais o aluguel atrasado.',
      'Alguns preços nas decisões apareciam sem a moeda (e sem a moeda da época).',
      'No ano do casamento não se oferece mais presente de aniversário de casamento, e a despedida conta os anos certos.',
      'Quem morria num serviço do crime continuava morando com você ou casado com você.',
      'Textos com "1 anos", espaços sobrando e concordância errada.'
    ]
  },
  {
    versao: '65',
    data: '2026-12-23',
    titulo: 'Presidência com painel, diretoria com o que fazer, bichos, renovação que se negocia e o laço sem repetir',
    novidades: [
      'Presidente do clube: painel com caixa, dívida, receita, despesa e resultado do último ano, a torcida (com a tendência desde que você assumiu), o conselho e o prestígio; e dez rotinas por ano — organizada, ingresso popular, balanço aberto, sócio-torcedor, patrocínio, obra, coletiva, corte de custos, oposição e homenagem a um ídolo. Título, queda e déficit agora pesam na torcida e no conselho.',
      'Diretor e vice: oito rotinas cada um (projeto, orçamento, equipe, crise, parceria; representar o clube, reunião, camarote, federação...).',
      'Renovação de contrato no esporte: dá para pedir mais, pedir prazo, exigir cláusula ou usar uma proposta de fora para negociar; o resultado depende da sua última temporada e do mercado.',
      'Animais de estimação: passear, brincar, ensinar truque, banho, vacina, castrar, microchip, foto, parque e hotelzinho.',
      'O laço: filhos pequenos e adolescentes têm situações próprias, mais de 40 vontades novas (namoro, casamento, pais, irmãos, amigos) e dez ações de cuidado; a memória entre vidas agora vale por tipo de situação, então vidas parecidas não repetem a mesma.',
      'Vida de jogador: 21 situações novas na mesa e 7 ações novas com a torcida.',
      'Caminhões e ônibus passam a aparecer em Compras › Ir e vir.'
    ],
    melhorias: [
      'Boletim: a média do ano agora é a média das matérias que estão na tabela.',
      'Passaporte explica por que não há carimbo em viagem pelo país; a criação explica o que mudou ao trocar de país (nome e cidade); a aba Roupas vazia diz de onde vêm as peças.',
      'Quem já é jovem aprendiz não recebe a vaga de aprendiz de novo; diarista deixou de contar "5.000 turnos de cuidado".'
    ],
    correcoes: [
      'O Hoje deixou de oferecer astronauta e ENEM para quem não faz sentido (jogador de futebol de 30 anos).',
      'O selo do Instagram some depois que você abre a rede.',
      'Gol e assistência "mais bonitos" não aparecem mais em jogo 0 a 0 ou sem gol do seu time.'
    ]
  },
  {
    versao: '64',
    data: '2026-12-22',
    titulo: 'O que pede você agora, o ENEM com data, o clube por dentro e a vaga continental certa',
    novidades: [
      'Hoje: uma fila "Agora" com no máximo três coisas (o que pede resposta, o que vence, o que está no vermelho), em ordem, e o resto atrás de "Mais". "O ano que passou" e "Horizonte" ficam separados; no Horizonte só aparecem as metas que você escolheu seguir.',
      'ENEM: a prova tem data (novembro) e entra na fila para quem se prepara; o ano em que ela passa sem você prestar fica registrado.',
      'Conselheiro: o clube por dentro, com as contas (receita, despesa, resultado, dívida), o campeonato e as copas. O voto nas contas agora pesa contra os números: aprovar contas boas ou reprovar contas no vermelho rende prestígio; o contrário custa.',
      'Torcedor: aba "O campeonato" na torcida, com a tabela, os campeões de cada ano e a situação do time na copa continental.',
      'Recusar uma proposta duas vezes a aposenta; e quando um assunto volta, o texto lembra que já foi tratado.'
    ],
    melhorias: [
      'Carreira abre na mesa de decisões e Dinheiro abre no saldo e no que entra e sai por mês; as outras opções ficam em "Outros caminhos" e "Mais nesta área".',
      'O Menu usa as seis áreas das abas, sem contagem de ações; a busca entende zap, pix, grana, material, ENEM, tatuagem e aposentadoria e leva ao lugar certo.',
      'O celular tem um selo só, que soma o que as abas mostram, e não repete as abas do jogo.',
      'O modo rápido para diante de sociedade, política, dívida e pedido de família, e a tela final lista o que ele resolveu sozinho.',
      'A situação do berço (a lista de material, a luz cortada) agora aparece na fila "Agora", com as saídas.'
    ],
    correcoes: [
      'Copa continental: o campeão da copa nacional e o campeão continental do ano anterior agora jogam a continental (antes, só valia a colocação na tabela), e a vaga ganha na tabela não se perde mais quando outra carreira fecha a temporada do país.',
      'Celular: o bebê não tem mais todos os aplicativos sociais (a partir dos 13 anos, e 18 para o conteúdo adulto); o Namoro avisa antes de abrir quando há algo em jogo, em vez de punir só por abrir.',
      'Apostas e Aparência não aparecem para quem ainda não pode; o texto da aposentadoria diz o que falta ("faltam 20 anos para a idade mínima"), o MEI não aparece duas vezes, o título de Acessibilidade não sai cortado, e o texto de bastidor "Muda no desenho…" foi reescrito.',
      'A primeira palavra registrada agora bate com a que foi dita (vó e vô incluídos); o telhado só é orçamento de quem é dono da casa.'
    ]
  },
  {
    versao: '63',
    data: '2026-12-21',
    titulo: 'Menos números repetidos, a torcida com política e briga entre alas, e royalties da franquia',
    novidades: [
      'Torcida organizada: as alas podem se pegar por dentro (a prestação de contas da caravana vira briga na sede: reunir as duas, ficar com os radicais ou com a velha guarda); em ano de eleição, um vereador pede a torcida no comício (aceitar, aceitar por escrito ou recusar), e no ano seguinte ele cobra o favor.',
      'Negócios: quem aceitou a franquia passa a receber royalties da unidade de fora, uma vez por ano (a metade, num ano fraco), enquanto tiver o negócio.'
    ],
    melhorias: [
      'Patrimônio: o resumo mostra cada número uma vez (antes, o dinheiro disponível, o bruto, as dívidas e o líquido apareciam em até quatro blocos).',
      'História: a Biografia e a Retrospectiva dizem o que cada uma é (ano a ano, ou em álbum) e levam uma à outra.',
      'Pessoas: quando os filtros somam mais que o círculo, a tela explica que uma pessoa pode estar em mais de um.',
      'Cartas e presentes: quando falta dinheiro para todos os presentes, o motivo aparece uma vez, e não oito.',
      'Dinheiro: a conta do mês não mostra mais uma origem de renda zerada.'
    ],
    correcoes: [
      '"Aprovado" nas mensagens de recusa de concurso, de matrícula e de avaliação de clube agora concorda com o gênero de quem joga, inclusive em tratamento neutro.'
    ]
  },
  {
    versao: '62',
    data: '2026-12-21',
    titulo: 'A época pesa de verdade na vida, a seletiva tem posição, a torcida vira alvo e a casa rica tem netos',
    novidades: [
      'Seletivas: dentro de cada esporte, a cena depende da posição ou da prova com que você foi chamado (levantador ou líbero no vôlei, 50 livre ou 800 no nado, categoria de peso na luta, corrida ou salto no atletismo, armador ou pivô no basquete).',
      'Torcida organizada: quando a emboscada é contra a sua caravana, a diretoria escolhe como responder (boletim e policiamento, escolta nova, ou devolver de surpresa); quem é da vice-presidência pode aproveitar um descuido da rival, indo junto ou mandando o grupo. Se houver processo, vem o inquérito, com advogado, acordo ou decisão do juiz.',
      'Negócios: o negócio firme e bem falado recebe pedido de franquia em outra cidade (vender a marca, abrir uma unidade-teste ou recusar) e, com anos de casa, uma proposta de compra (vender, negociar ou ficar). Nenhuma das duas coloca o negócio em risco.',
      'Casa rica: o neto entra na rotina, com a escola particular (paga inteira, pela metade ou deixada com os pais) e as férias de julho (viagem só dos dois, em casa ou recusar).',
      'Saúde: a cirurgia indicada pelo médico (agora, na fila da rede pública ou adiada) e o reajuste do plano de saúde aos cinquenta (pagar, negociar ou cancelar).'
    ],
    melhorias: [
      'Nas vidas de época, o protagonista deixou de ficar protegido: quem nasce em 1920 corre o risco da sua época, adulto e criança (um quarto do risco extra até os 4 anos), e a vida de quem nasce em 2000 segue como antes.'
    ],
    correcoes: [
      'A medição da versão 61 sobre a idade em que as vidas terminam estava sem a época ligada e dizia que todas as coortes viviam o mesmo; com a época ligada, a diferença aparece e agora é a regra do jogo.'
    ]
  },
  {
    versao: '61',
    data: '2026-12-20',
    titulo: 'A aposentadoria tem travessia, o círculo de Pessoas não se sobrepõe e as telas repetem menos',
    novidades: [
      'Depois de se aposentar, a primeira rotina vazia vira conversa: ajudar numa associação, cuidar dos netos, fazer a viagem que ficou para depois, aceitar um trabalho por hora ou ficar em casa. Cada saída diz o que muda no ânimo, no estresse, no corpo e no dinheiro.',
      'Um ou dois anos depois, se o benefício ficou bem abaixo do último salário e a conta aperta, vem a conversa do mês que não fecha: cortar gastos, voltar a trabalhar meio período, pedir ajuda aos filhos ou aguentar.'
    ],
    melhorias: [
      'No círculo de Pessoas, quem ficava por cima de outra pessoa (ou de você, no centro) é afastado, e todos ficam dentro do quadro.',
      'Em Dinheiro e lugares e nos outros inícios de área, o que já está em "Agora" não se repete em "Explorar", e a tela diz onde foi parar.',
      'Na Retrospectiva, saiu a fileira de botões das fases, que repetia a faixa da vida e os títulos logo abaixo.',
      'O Círculo, em Pessoas, mostra um selo com quantas pessoas pedem atenção.'
    ],
    correcoes: []
  },
  {
    versao: '60',
    data: '2026-12-19',
    titulo: 'Cada seletiva é do seu esporte, a briga da torcida tem história, e a diretoria pode armar o troco',
    novidades: [
      'A seletiva de vôlei, natação, luta, atletismo, basquete, tênis e futsal fala do seu esporte: o lugar (ginásio, piscina, tatame, pista), as provas, a conversa do treinador e o resultado. Antes o texto era o do futebol com o nome trocado.',
      'A briga da torcida virou cena: como começou (saída do jogo, arquibancada, posto de estrada, emboscada deles, emboscada nossa, confronto marcado), quantos eram de cada lado, quem levou a melhor, quantos saíram feridos, se a polícia chegou e se alguém filmou. Fica guardada em "A lei e as marcas › As brigas".',
      'A diretoria (cargo de diretor para cima) ganha ações contra uma rival: reforçar a escolta da caravana, mandar um recado e, de vice-presidente em diante, marcar o confronto ou armar a emboscada, indo junto ou mandando sem ir. Cada ação diz o preço, o risco e o que pode dar errado.',
      'Cinco situações novas na torcida: o aviso de um amigo na rival, a revanche de quem perdeu, o delatado depois de um ataque planejado, o infiltrado e os feridos que precisam de ajuda.'
    ],
    melhorias: [
      'A rival mostra quantas brigas vocês venceram e perderam, e lembra da última.',
      'A confusão avulsa da torcida passou a usar a mesma cena da briga, com o nome da rival.'
    ],
    correcoes: [
      'O painel da crise do negócio, a conversa da família da casa rica e o ano do motorista de ônibus não abriam na tela: a operação estava registrada e sem rota. Agora abrem, e um teste confere que toda operação registrada tem rota.',
      'Os testes mais lentos da casa ganharam tempo próprio, e o pacote publicado passa por uma verificação que abre o jogo de verdade (a mesma que teria pegado a tela em branco da 59).'
    ]
  },
  {
    versao: '59',
    data: '2026-12-19',
    titulo: 'A firma em crise tem saídas, a família da casa rica decide junto e as telas ficam mais curtas',
    novidades: [
      'O negócio que ia fechar de uma vez entra em crise antes: pedir crédito, vender parte do equipamento, pôr um sócio (alguém da família, se você quiser) ou fechar. Cada saída diz o que muda. Sem resposta em um ano, fecha.',
      'O ano do motorista de ônibus: você escolhe a linha (bairro, centro, corredor) e a escala (dia, noite, dobra). O painel mostra a lotação e a pontualidade, e o adicional noturno e as dobras entram no extrato.',
      'A escola do filho (pública, particular ou bilíngue), a babá, o intercâmbio, o curso que você sugere (ele aceita, negocia ou recusa) e o primeiro consultório ou escritório do filho formado, dado ou emprestado.',
      'A faculdade de quem vive com você, paga pela casa: quatro anos no orçamento, formatura e profissão nova.',
      'Os parentes e o genro em aperto numa casa rica: mesada, ajuda de uma vez ou nada. As contas da família aparecem em Dinheiro, com nome, até quando, e o botão de encerrar.',
      'Alguém da família na gerência do seu negócio, e a escolha de quem você chama de sócio ao abrir um.',
      'Capital próprio na agência de atletas: o nome no mercado sobe e atletas já firmados assinam com você.'
    ],
    melhorias: [
      'Recarregar a página dentro do jogo reabre a vida e o lugar em que você estava.',
      'O Menu tem nome à vista. O celular ficou com o que é dele (mensagens, redes, jornal, correio); Agenda, Mapas, Banco e Fama viraram atalhos com o nome que o lugar tem no jogo.',
      '"Viver mais um ano" e "Modo rápido" ocupam uma linha só.',
      'Em Eu, o perfil inteiro aparece só no Resumo; nas outras partes, uma faixa curta. Quem tem fama deixou de ver os mesmos números em "No mundo".',
      'Aparência abre em Corpo, Redes abre no Perfil, Tatuagens abre em "As suas" e voltar ao Hoje abre o Agora.',
      'Os cartões de "O que falta" levam ao lugar que citam. As fileiras que rolam de lado mostram que rolam. A fita da vida só escreve o nome da fase quando ele cabe.',
      'A viagem começa pelo motivo. A busca de carreiras põe primeiro o que tem a palavra no nome e avisa quando o filtro "ao alcance" esconde resultados.',
      'A carta da aposentadoria chega também a quem está sem emprego ou vive por conta.',
      'O anel caro e a reforma da casa de alto padrão custam na escala da casa. A inicial respeita o tema escuro e usa melhor a largura na mesa.'
    ],
    correcoes: [
      '"Há N anos" conta anos completos em todas as telas (namoro, casamento, bodas, negócio).',
      'O clube da base ficava registrado errado (Corinthians como Palmeiras). O resultado do torneio saía com a data do ano seguinte.',
      'Parentes deixaram de sair pescadores em cidade sem rio nem mar. Casa não tem mais "andar alto".',
      'O patamar da fortuna usa o mesmo número que a tela mostra, na moeda do país.',
      'A ficha criminal aparece no histórico do submundo. A carreira do crime que parou de fato acaba, na tela final, no ano em que parou.',
      'A Saúde não diz mais "nada pedindo atenção" com uma doença sem tratamento, e o Resumo deixou de dizer o contrário da Saúde.',
      'O caso "a máquina quebrou" fala do que o ramo tem (o veículo, o forno, o trator).',
      'A primeira viagem de avião não se repete para quem já voou, e a tela final conta todas as viagens.'
    ]
  },
  {
    versao: '58',
    data: '2026-12-18',
    titulo: 'A família enxerga a casa, o voltar anda dentro do jogo e o modo rápido espera a sua resposta',
    novidades: [
      'O filho que não quer faculdade vira conversa: você oferece pagar o curso, dá o capital de um começo, respeita ou exige. Ele aceita ou recusa pelo jeito dele, e lembra do que foi oferecido.',
      'Quem vive com você tem vontade própria quando a casa tem muito: pode parar de trabalhar ou abrir o próprio negócio com o dinheiro da casa. A chance de dar certo aparece antes da escolha.',
      'O padrão de vida: a casa que enriqueceu e ainda vive no modesto recebe o aviso com a conta do mês nos dois padrões. Dá para subir ou recusar.',
      'O voltar do navegador (e o gesto de voltar do celular) anda dentro do jogo: cada lugar tem endereço, e o menu aberto fecha no primeiro voltar.'
    ],
    melhorias: [
      'A casa é lida pela renda e pelo patrimônio. Quem tem milhões e renda baixa deixou de ser tratado como casa apertada: isso vale para a escola e a faculdade dos filhos e para o hospital.',
      'O modo rápido para no que espera a sua resposta (o pedido de um filho, a crise do casal, o caso da estrada) e diz onde responder. O pedido que vence sem resposta fica lembrado como sem resposta, e não como um não.',
      'O Hoje mostra o que espera resposta, com os botões ali mesmo.',
      'As abas mudaram de nome: Caminhos virou Carreira, Minha Semana virou Semana e Vida virou Dinheiro e lugares. "Outros caminhos" virou "Esporte, arte e fé". O botão de voltar de cada área usa o nome da aba.',
      'Todo dinheiro da estrada e das viagens tem linha com nome no extrato do ano: o frete com a carga e a rota, a revisão, os pneus, a venda do caminhão, a viagem com o destino.',
      'Dos 15 aos 34 anos, o risco de morrer no trânsito ou pela violência passou a pesar o que a pessoa faz (a moto, a bebida, o crime, os meses seguidos na estrada). Sem comportamento de risco, ele cai um pouco; com ele, sobe bastante. O jogo avisa antes.',
      'A criação de uma vida diz qual vida será substituída, no próprio botão de nascer, e tem um voltar ao lado.',
      'A tela final tem saída antes de encerrar a história.',
      'A viagem mostra os dias no destino e os dias de caminho, e a viagem a trabalho diz que o transporte é pago pela firma.',
      'O modo rápido pergunta antes de ligar: o botão mora ao lado de "Viver mais um ano", e um toque sem querer não anda mais a vida.',
      'A vaga de motorista de ônibus pede a categoria D da habilitação, e diz onde ela se tira.',
      'Quem viveu de frete por conta própria conhece a estrada: abrir uma transportadora deixou de contar como entrar num ramo desconhecido.'
    ],
    correcoes: [
      'O trajeto falava em "ônibus e metrô" em Goiânia, Curitiba e outras capitais brasileiras sem metrô.',
      'A ficha de quem esperava o primeiro filho dizia "Não tem filhos".',
      '"Você namora" aparecia para quem era casado há décadas: o texto agora lê o estado da relação.',
      'A cidade dizia "subiu para a terceira divisão" quando o clube caía da primeira para a segunda.',
      'O apelido da torcida combina com a posição: atacante não vira mais "Muralha".',
      'A prova teórica da habilitação mostrava dois totais diferentes de perguntas.',
      'O ônibus de uma viagem curta saía a R$ 0.',
      'A tela final contava netos e bisnetos de três jeitos diferentes.',
      '"Nenhum filho veio cuidar" aparecia com a filha morando na mesma casa.',
      'A tela inicial mostrava "Espaço vazio" e já respondia ao toque antes de o jogo carregar.',
      'A ficha da criança dizia "na escola" aos 4 anos e a história dizia "começou na escola" aos 6: dos 4 aos 5 é a pré-escola.',
      'Quem assumia o crime no processo podia sair absolvido. Agora a confissão leva à pena, menor.',
      'O filho da casa rica sem plano de saúde ia para o corredor do hospital público.'
    ]
  },
  {
    versao: '57',
    data: '2026-12-18',
    titulo: 'A estrada, a Copa, o nome, a família que envelhece e a vida em quinze minutos',
    novidades: [
      'Modo rápido: no fim de qualquer página, junto de "Viver mais um ano". O jogo anda sozinho até a próxima decisão que pesa, resolve o que é pequeno pelo caminho mais comum e, a cada parada, conta o trecho em três linhas. Dá para parar e sair quando quiser; a vida é a mesma.',
      'O link da vida: na tela final, um endereço leva o resumo da vida e a fita dentro dele. Quem abre vê a vida, só para ler. Não há servidor nem conta.',
      'O desafio da semana, na tela inicial: todo mundo nasce igual (a mesma pessoa, a mesma cidade, o mesmo ano, a mesma família), com um objetivo. O resultado vai no link.',
      'Caminhão e ônibus: oito veículos de trabalho na garagem, com a habilitação certa. O autônomo escolhe o frete vendo a conta antes (diesel, pedágio, pneu, parcela, o que sobra); a revisão atrasada quebra na estrada.',
      'Empresas: doze ramos novos (transportadora, empresa de ônibus, padaria, mercado, farmácia, posto, bar, pet shop, autoescola, agência de viagens, revenda de veículos, confecção), e a mesa do dono agora muda com o porte e com o ramo. O pequeno não recebe mais o caso da S.A.',
      'Viagens: quase 150 destinos novos, no Brasil e nos seis continentes, com motivo (férias, trabalho, evento, família, romaria), o meio de transporte da época e os destinos fechados com o motivo e a data em que reabrem.',
      'A Copa e as Olimpíadas jogo a jogo: o ciclo de quatro anos, a pré-lista com os concorrentes da sua posição, cada partida com decisão antes, os pênaltis, a prova olímpica em etapas e a volta para casa.',
      'Escolher o clube: "Quero jogar em..." mostra o interesse provável de cada clube antes de pedir, e a resposta vem com proposta ou com o motivo em número.',
      'O nome e os patrocínios: quatro camadas (bairro, cidade, país, mundo) e contratos com marca, valor, prazo, o que pedem e as cláusulas. Renova quem entregou.',
      'Saúde com histórico: o prontuário guarda o que você teve, e o que ficou do corpo pesa em emprego, esporte e plano de saúde.',
      'A relação longa: o casal combina o dinheiro, atravessa crises e, se acabar, divide os bens e a guarda.',
      'O filho adulto pede (dinheiro, voltar para casa, emprego, cuidar do neto), lembra do que você respondeu e pode cuidar de você na velhice. O testamento no cartório decide a parte de que a lei deixa dispor.',
      'A velhice tem rotina: oito ocupações para os dias, os netos crescendo, os sinais do fim.',
      'A cidade muda: o bairro valoriza ou desvaloriza com o que acontece nele, e a cidade lembra do que você fez lá.',
      'Fé: o seu lugar na comunidade, a gente de lá que aparece no aperto, a promessa com prazo.',
      'Crime com consequência longa: a condicional com regras, a tornozeleira na época em que existe, a ficha que fecha portas até a reabilitação e quem dá uma chance depois.'
    ],
    melhorias: [
      'O dinheiro tem uma conta só: Dinheiro e lugares › Dinheiro, Patrimônio, a tela final, a partilha e o cartão mostram o mesmo número, e o que é da empresa ou da família aparece ao lado, com etiqueta.',
      'Todo portão fechado diz o que falta, com número: quanto você tem, quanto precisa e onde se resolve; ou a data em que abre; ou por que não existe aqui.',
      'A busca do Menu acha por sinônimo e por nome popular, e diz se o lugar está aberto, fechado ou cedo demais.',
      'A renda de imagem passou a ser a soma dos contratos assinados.',
      'A tela final marca a vida jogada no modo rápido e a vida montada.'
    ],
    correcoes: [
      'As empresas de portes diferentes não recebem mais as mesmas situações em "A mesa".',
      'O negócio aberto em Carreira aparece em Patrimônio › Minhas empresas.',
      'A aba de viagens do celular não fica mais vazia: sem dinheiro ou sem idade, diz o que falta.',
      'A ficha criminal deixa de fechar para sempre as portas que pedem idoneidade: a reabilitação as reabre.'
    ]
  },
  {
    versao: '56',
    data: '2026-12-17',
    titulo: 'O berço, três vidas guardadas e as profissões mais fundas',
    novidades: [
      'Três espaços de save na tela inicial: cada um guarda uma vida inteira, diferente das outras. Trocar de espaço não apaga nada; a vida que você já tinha está na Vida 1.',
      'A família em que você nasce agora pesa de verdade, e dá para escolher: de pobre a milionária e bilionária. A tela de nascer diz o que cada uma muda antes de você escolher.',
      'Cada berço tem os seus anos. Na casa pobre: a luz cortada, o bico depois da aula, o cursinho que não cabe, o primeiro salário que vai para casa. Na casa rica: a babá, o colégio, o segurança, o presente dos dezoito, o fundo, a vaga na empresa da família, a sucessão.',
      'Em Dinheiro e lugares › Dinheiro, o berço mostra a casa de onde você veio desenhada, o que ela cobre agora (mesada, estudo, ajuda para morar fora) e a situação à espera da sua resposta, com o efeito de cada saída.',
      'Três carreiras novas em cima das que já existiam: a administração da universidade, o sindicato e a direção do hospital, cada uma com a sua escada, as suas eleições, as suas obras e os seus casos.',
      'O agente de atletas ganhou sede, equipe, um plano para cada atleta e o futebol feminino. Os seus agenciados aparecem no elenco do clube que você treina ou possui.',
      'A Justiça fora do Brasil: os cargos seguem o direito de cada país, com casos e escadas próprios. E dá para assumir o gabinete no meio do ano, com a pilha que o antecessor deixou.'
    ],
    melhorias: [
      'As profissões que tinham poucos casos ganharam mais de cem casos novos; o que você ainda não viu passa na frente do repetido, e algumas decisões voltam anos depois, marcadas no desenho do lugar de trabalho.',
      'O desenho muda com o que você faz em mais seis áreas: o técnico, os e-sports, o ofício, os estudos, o submundo e as empresas.',
      'A herança da família com fortuna é a própria fortuna, repartida entre os filhos.',
      'A tela final conta a universidade, o sindicato e o hospital que você dirigiu.'
    ],
    correcoes: [
      'Um cargo que não existe no país onde você mora avisa isso primeiro, em vez de pedir idade ou diploma.',
      'Nascer de novo com uma vida salva avisa que ela será substituída, e aponta o espaço vazio.'
    ]
  },
  {
    versao: '55',
    data: '2026-12-15',
    titulo: 'A vida contada até o fim, os caminhos à vista e a guerra que se joga',
    novidades: [
      'A tela final conta a vida que foi vivida: o crime, a escola de samba, a torcida, o cinema, os livros, a música, as empresas e a guerra entram no legado, com as medidas do último ano e as conquistas.',
      'Outros Caminhos e o Menu acham todas as carreiras (samba, bicho, cinema, astronauta, cada carreira do crime), e cada uma diz o que já se tem e o que falta para entrar ou subir.',
      'A busca entende palavra errada, parecida ou equivalente nas lojas, nos carros, na faculdade, nas carreiras e no Menu: "geladera", "xuteira" e "refrigerador" acham o que você queria.',
      'A Segunda Guerra no Brasil: o racionamento em casa, o chamado da Força Expedicionária, a frente na Itália e a volta são decisões.',
      'Técnico: o desenho do time (4-3-3, 4-4-2 e outros, cada um na sua época) e quem entra entre os onze, na aba do elenco. O que muda vale para o próximo jogo.',
      'Música: lançar uma música avulsa, gravar a versão de um sucesso ou propor uma participação, uma de cada por ano. A carreira mostra o que falta para viver só disso, e a banda nova herda parte do público da antiga.',
      'O negócio próprio aparece em Minhas empresas e, firme há dois anos, pode virar empresa com o mesmo nome e a mesma história.',
      'No crime, montar um trabalho grande, ver a sua parte antes de aceitar e desconfiar de quem está falando com a polícia. O bicho voltou a ter a tela dele.',
      'Dois cursos novos: Engenharia Aeronáutica e Aeroespacial, e Cinema e Audiovisual.'
    ],
    melhorias: [
      'O extrato do ano dá nome ao que entrou e ao que saiu, e o salário do anúncio é o que se contrata.',
      'A aposentadoria diz quantos anos faltam, pela idade e pela contribuição.',
      'Política: a pesquisa explica o que pesou nela, o partido clandestino tem desfecho e o legado do governo é contado em fatos.',
      'Samba: o ciclo do carnaval se joga todo ano, com as nove notas, o acesso e a queda. Torcida: um ano parado não derruba mais ninguém, e a tela diz o que falta.',
      'O dia a dia repete menos: a mesma notícia sai com outras palavras, e lojas, marcas e profissões respeitam mais o ano e o país.',
      'No futuro, o carro a combustão não some: a cada ano há menos modelos na loja, e mais caros.',
      'A criação dos filhos mostra para onde cada escolha puxou a criança.',
      'No celular, o botão de passar o ano não cobre mais o texto, e a tela de nascer ficou mais curta.'
    ],
    correcoes: [
      'Um erro na tela da criação deixava o jogo preto. Agora o resto da tela continua funcionando.',
      'Idades, anos de casamento e anos de convivência contam até a data do acontecimento.',
      'Trocar de ofício não apaga mais as obras, e parar com o crime não apaga até onde se chegou.',
      'A lesão não se repete igual ano após ano, e a causa da morte tem ligação com a vida que se levou.',
      'Buscar "camisa" com o nome de um clube encontra a camisa de time.'
    ]
  },
  {
    versao: '54',
    data: '2026-12-15',
    titulo: 'A Justiça, o empresário, o rosto escolhido e o que se faz aparecendo no desenho',
    novidades: [
      'Juiz, promotor e defensor público: o concurso, o curso de formação e a carreira (entrância inicial, intermediária e final, o tribunal ou a procuradoria; as classes da Defensoria). A partir de 2005, o concurso de juiz e de promotor pede três anos de atividade jurídica, e a Defensoria só existe no estado depois de criada.',
      'A mesa da Justiça: a pilha de processos desenhada (pastas de papel, depois a tela do processo eletrônico), dois ou três casos por ano de cada carreira e de cada época, o júri com os sete jurados e os votos, o mutirão e a promoção por merecimento.',
      'Empresário de atletas: abrir a agência, a licença de cada época, a carteira de atletas em cartões (força, potencial, clube, contrato, confiança), as negociações desenhadas como uma mesa com os dois lados e os casos do ano. Desde outubro de 2023, a comissão tem teto.',
      'Escolher o rosto ao nascer: pele, olhos, cabelo, formato do rosto, nariz, boca, queixo, orelhas, sardas e mais, cada opção em miniatura com o próprio rosto. Ou puxar os pais, como antes.',
      'A sede da torcida tem salas de verdade: a quadra, o depósito, a loja e a diretoria, cada uma com o que fazer. O que se faz aparece no desenho da arquibancada e da sede (o mosaico, a faixa, o bandeirão, a camisa nova, a quadra cheia).',
      'A torcida e o samba: a ala numa escola do bairro ou, em São Paulo, a escola da própria torcida, que sobe e desce de grupo. E a torcida na política do clube: apoiar uma chapa, levar a bancada à assembleia do conselho.',
      'A crise como travessia: a depressão sem cuidado vira uma travessia de vários anos, com a insônia, as faltas, o afastamento e a volta, o primeiro psiquiatra, as semanas do remédio, o pânico e quem está do lado. O tratamento conta, e o céu desenhado mostra como está por dentro.'
    ],
    melhorias: [
      'A criação dos filhos ficou bem mais variada: cada traço tem cinco graus, e a criança tem gosto, medo e talento. São 55 situações novas que dependem do jeito dela e da casa, e o quarto da criança aparece desenhado. Dois irmãos quase nunca vivem as mesmas coisas.',
      'O ponto do negócio aparece desenhado: o tamanho, a fila na porta, a equipe, as estrelas, o jeito de vender, as outras unidades e o concorrente ao lado. Contratar, ampliar e melhorar mudam o desenho.',
      'A clínica veterinária conta como saúde (não encolhe mais todo ano na cidade grande).'
    ],
    correcoes: [
      'A janela de novidades aparecia vazia em alguns computadores com Windows.',
      'Uma frase sobre outra pessoa ("Sua mãe perdeu o emprego") não vira mais notícia sua.',
      'O sócio sem dinheiro para levar desiste, em vez de "sair levando R$ 0".'
    ]
  },
  {
    versao: '53',
    data: '2026-12-13',
    titulo: 'Menos repetição, mais ofício e carreiras novas',
    novidades: [
      'Três carreiras novas, cada uma com o seu caminho por dentro: astronauta (só nos países e nas épocas que tiveram programa espacial), a escola de samba no Rio e em São Paulo, e o bicho visto pelo lado da banca.',
      'Astronauta: a seleção, dois anos de treinamento e as missões em cinco etapas (preparação, lançamento, órbita, caminhada espacial e retorno). O risco de cada escolha aparece antes de você decidir.',
      'Escola de samba: o ano do carnaval, do enredo à apuração, com notas nos nove quesitos, a colocação, a subida e a queda de grupo. Dá para tentar a bateria, o casal de mestre-sala e porta-bandeira, a ala dos compositores e a presidência.',
      'O bicho por dentro: as bancas com ponto e apontador com nome, o resultado do ano, a proteção, o patrocínio da escola e a cúpula. Os marcos da história do jogo do bicho aparecem quando chegam. O jogador não aposta.',
      'Diretor de cinema: o convite para quem já tem estrada (ator, fotógrafo, produtor ou escritor) e o filme em seis etapas. O dinheiro para filmar depende da época: Embrafilme, lei de incentivo, edital ou streaming.',
      'A obra de cada arte: o livro do manuscrito ao lançamento, a temporada da dança e da orquestra, o disco do produtor, a encomenda e a exposição das artes visuais, cada uma com a sua escada.',
      'Técnico de seleção: o ciclo de quatro anos, a convocação com nomes, os jogos que decidem e a vaga na Copa.',
      'O partido por dentro (as alas, a convenção, as ações de cada degrau) e as pastas do governo, com casos, equipe e audiência.',
      'Os laços têm ações que mudam com a fase da relação e assuntos que voltam quando ficam para depois.',
      'A torcida de todo dia: dezenas de situações novas, marcos de uma vez na vida e histórias que duram anos.',
      'Profissões que não tinham nada próprio ganharam casos no ofício: nutrição, fisioterapia, farmácia, radiologia, agente de saúde, veterinária, odontologia, arquitetura, servidor público, professor livre, árbitro e técnico dos outros esportes.'
    ],
    melhorias: [
      'O jogo lembra o que já mostrou: os acontecimentos não voltam iguais em poucos anos e os textos de datas e crises variam.',
      'Depois de cada escolha importante, a ficha mostra o que mudou.',
      'A fama tem alcance (local, nacional, continental, mundial) e os seguidores acompanham o feito do ano.',
      'O futebol ficou mais difícil: a convocação para a seleção e os títulos continentais não vêm mais quase sozinhos.',
      'Empresas: o dono que cuida bem do negócio tem mais chance de durar; cada ramo tem os seus assuntos e o seu indicador no painel.',
      'Os calendários do atleta, do artista, do técnico e da empresa mudam de ano para ano.',
      'Mais assuntos no e-sports, na escrita, nas lutas, para o técnico, na campanha, para o dono de empresa, na fazenda, na velhice e na presidência.',
      'Garagem: consertar e revisar todos de uma vez, plano de manutenção, mecânico, garantia de carro novo e seguro que paga o conserto.',
      'Salários revistos para técnicos, comissão técnica, governador e árbitros.'
    ],
    correcoes: [
      'Painéis repetidos foram tirados (crachá, automobilismo, e-sports, plenário).',
      'O músico de orquestra e o produtor musical não caem mais no ciclo de palco do cantor.',
      'A fama de rua não aparece mais todo ano para quem não tem proposta.'
    ]
  },
  {
    versao: '52',
    data: '2026-12-08',
    titulo: 'A temporada que decide, a torcida viva e vidas diferentes',
    novidades: [
      'Atleta de qualquer modalidade: a temporada tem cinco jogos da liga que decidem, e o último pesa mais. A copa é jogada fase a fase, contra o adversário de verdade, até onde o time chegar.',
      'O que você escolhe nesses jogos muda a tabela, a nota do ano e as propostas. Quem troca de clube no meio do ano joga o resto da temporada pelo clube novo.',
      'Para o técnico, "Os cinco jogos que decidem": o plano de cada jogo e o intervalo pesam no resultado da liga e da copa.',
      'A torcida organizada ganhou a aba "O ano da torcida", a primeira: o momento do clube (posição, últimos jogos, pontos) e as situações do ano.',
      'Os jogos da torcida são os do calendário de verdade, com o placar que entra na tabela: os clássicos em casa e fora, o clássico do estadual e a última rodada.',
      'A caravana tem o que acontece na estrada: o ônibus que quebra, a blitz, a torcida rival no posto, o atalho. Cada etapa pode trazer uma situação diferente, com escolha.',
      'Dezenas de situações da torcida, conforme o cargo: a diretoria do clube, a polícia, o político que procura o grupo, o dinheiro, o menino que quer entrar. Algumas voltam depois, com consequências, e ignorar também tem preço.',
      'Na tela do fim, "Compartilhar esta vida": um cartão com o retrato, os anos, a causa, a profissão, o dinheiro deixado, a família e o que marcou. A imagem é feita no aparelho e pode ser compartilhada ou baixada.'
    ],
    melhorias: [
      'Mais de cem acontecimentos novos ligados ao lugar, à época, à casa e ao jeito de cada um, da primeira infância à vida adulta.',
      'As cenas que mais se repetiam ganharam versões: a excursão da escola, o primeiro celular, aprender a ler, os primeiros passos, o professor que marcou.',
      'O jogo lembra o que apareceu nas últimas vidas jogadas neste aparelho e prefere o que você ainda não viu.',
      'O menu "Onde fica cada coisa" ganhou entradas para o que veio nas últimas versões: os jogos que decidem, o técnico, ser dono de clube ou de organização, ser sócio do clube, a torcida, a arte, o ofício, a empresa, a farda, a inteligência, a campanha, o casamento, a criação dos filhos, a faculdade, a velhice, os vícios, as tatuagens, o clube de tiro, ajudar a cidade — e também a carteira de motorista, um bicho de estimação, a adoção, a fé, as coleções, investir, o plano de saúde, um processo na Justiça, pedir aumento, trancar a faculdade, um bico, passear, cartas e presentes, o trajeto de todo dia, mobiliar a casa, os cavalos, os gostos e os objetivos.',
      'Os Caminhos de carreira ganharam o grupo "Clubes, comando e outros rumos": técnico, dono de clube, dono de organização de e-sports, sócio até a presidência, a torcida organizada, o empresário, o dono de terra, o criador de conteúdo, a vida religiosa, o serviço de inteligência e o submundo.'
    ],
    correcoes: [
      'Os cinco jogos do atleta não mudavam nada, porque a temporada já estava simulada. Agora mudam.',
      'O primeiro celular podia aparecer numa época em que não existia celular.',
      'Numa relação fria, o carinho às vezes voltava "em dobro". Agora fica morno, como a relação.',
      'Duas versões do mesmo momento, como dois "primeiro celular" ou duas excursões no mesmo ano, não aparecem mais juntas na mesma vida.'
    ]
  },
  {
    versao: '49',
    data: '2026-12-07',
    titulo: 'Dono de verdade',
    novidades: [
      'O clube do dono joga as copas: a copa nacional todo ano, a continental quando a liga do ano anterior classificou, e o Mundial de Clubes quando ganha o continente. A premiação entra na receita e o título entra na sala de troféus.',
      'Na aba Campeonato do clube: as copas da última temporada (até onde foi, a final, quanto rendeu) e a sala de troféus com os anos de cada conquista. A tabela de campeões do país mostra o seu clube quando ele ganha, e quem o venceu na final quando perde.',
      'A diretoria do clube aparece nos números: o financeiro e o marketing trazem receita e cortam custo, o médico evita lesões e segura a força do time, a base acha mais talento. O diretor de futebol reforça o setor mais fraco mesmo sem pedido seu.',
      'Na Diretoria, um quadro do ano mostra o que ela entregou (dinheiro, força, lesões, base, torcida, reforços) contra o que custou, e se ela se paga.',
      'Na empresa, cada executivo mostra quanto rendeu no último ano contra o salário (se paga, se paga em parte, se custa mais do que traz) e em que cargo o perfil dele rende. Os perfis pesam mais: o diretor certo no cargo certo faz diferença.'
    ],
    melhorias: [
      'A empresa ganhou abas: Resumo, O ano, Por dentro, Decidir, Gestão e diretoria, Números e história. "Vender ou fechar" fica sempre no pé.',
      'Em Decidir, as escolhas da empresa ficam agrupadas (Crescer e cuidar, Preço e lucro, Quando aperta), e uma nota diz se contratar mais gente vai ajudar.',
      'Em "Quem toca", só aparece a troca que faz sentido: assumir pessoalmente ou contratar alguém para tocar.'
    ],
    correcoes: [
      'O clube do dono só disputava a liga: agora disputa as copas também.',
      'Contratar diretores no clube e na empresa não mudava nada que se visse. Agora o efeito é maior e aparece com números.'
    ]
  },
  {
    versao: '48',
    data: '2026-12-07',
    titulo: 'O trabalho de todo dia',
    novidades: [
      'Em Carreira → Trabalho, as profissões comuns ganham um dia a dia: o balcão, a cozinha, a estrada, a obra, a casa dos outros, a fábrica, o escritório, o salão, a portaria, o campo e a rua.',
      'Dois casos por ano, com escolha: o cliente que grita, o caixa que não fecha, o sábado lotado, a vigilância sanitária, o prazo da entrega, a carga suspeita, o andaime sem trava, a patroa que pede além do combinado, a planilha que ninguém entende, a ronda da madrugada, a colheita que não espera, o fiscal na calçada.',
      'E os de todo emprego: a hora extra, a promessa do chefe, o erro que foi seu, a greve, o colega que vai ser demitido, o chefe novo, o novato que precisa de ajuda.',
      'As respostas mexem no que já pesa na carreira: o desempenho, a relação com a chefia, o estresse, a saúde, o dinheiro, o nome no ofício e o pedido de promoção. Se você não responder, o ano fecha do jeito de sempre.',
      'A escada: os degraus do seu cargo até o topo, o que falta para o próximo (o tempo no posto, o desempenho, a chefia do seu lado) e quem disputa a mesma vaga, com nome. Se o ano for fraco, ele pode passar na sua frente.',
      'Os colegas com nome: a chefia, o parceiro de todo dia, o rival, o novato. Quem trabalha por conta própria tem o cliente fiel, o concorrente, o fornecedor e o ajudante. Cada ano vira uma página do livro do ofício, com a avaliação.'
    ],
    melhorias: ['Os ofícios que já tinham uma pasta própria continuam como eram.'],
    correcoes: []
  },
  {
    versao: '47',
    data: '2026-12-07',
    titulo: 'A velhice',
    novidades: [
      'Em Eu, no Resumo, a velhice como uma travessia: começa no primeiro dia sem trabalhar (a aposentadoria) ou aos 65 anos, atravessa os anos e termina na aceitação.',
      'A entrada: o despertador que toca por costume — dormir, começar o projeto que esperou anos, ligar para o antigo trabalho, um café longo com quem divide a vida. Ou os 65: a festa, o dia quieto, os exames adiados.',
      'Um momento por ano, com efeito de verdade: o corpo que pede (a saúde e a forma), a tarde com o neto (as histórias, ensinar o que sabe), os anos a dois, o testamento, as memórias e as fotos, morar mais perto dos filhos, o grupo da família no celular (a partir de 2010), a viagem adiada, começar algo novo, a aposentadoria que não fecha a conta.',
      'A roda: o parceiro do dominó, a vizinha de porta, o amigo de longa data, a do grupo de convivência. Com os anos, a roda fica menor — e vem a despedida, com a escolha de ir ou não.',
      'A aceitação: fazer as pazes com o que passou, juntar a família uma última vez ou ficar em silêncio, olhando a janela. E o que se leva: quem você foi nessa fase, quem ficou, as memórias.'
    ],
    melhorias: ['Os momentos da velhice que esperam a sua escolha aparecem em "Pedem atenção", no início de Eu.'],
    correcoes: []
  },
  {
    versao: '46',
    data: '2026-12-07',
    titulo: 'A faculdade, por dentro',
    novidades: [
      'Em Estudos, abaixo do curso, a faculdade como uma travessia: a entrada, o meio (o ano tantos de tantos) e a saída, com a de agora marcada.',
      'A entrada: o trote (com o trote solidário a partir de 1999) — entrar na brincadeira, fugir, enfrentar o veterano que passou do ponto.',
      'Um momento marcante por ano, com escolha: a primeira prova que deu errado, a festa da atlética na véspera da prova, a greve (nas públicas, dos anos 1980 aos 2010), a chapa do centro acadêmico (com o peso da ditadura entre 1964 e 1984), o convite para a pesquisa, a dúvida no meio do curso, o trabalho em grupo em que alguém não fez nada, um semestre fora, o estágio e o TCC.',
      'A turma com nome: o amigo do primeiro dia, a que estuda tudo, o da festa, o veterano. O que você escolhe aproxima ou afasta cada um.',
      'A saída: a formatura (a colação e o baile, só a colação, ou nem ir) — ou ter saído antes do fim. E o que se leva, no lugar de uma nota: quem você virou ali, as amizades que ficaram e as memórias.',
      'O jeito de viver o curso pesa de verdade: quem vira alguém que estuda rende mais no desempenho (que conta no diploma e na seleção da pós); o TCC comprado, se a banca descobrir, custa mais um semestre.'
    ],
    melhorias: ['Os momentos da faculdade que esperam a sua escolha aparecem em "Pedem atenção", no início de Eu.'],
    correcoes: []
  },
  {
    versao: '45',
    data: '2026-12-07',
    titulo: 'O laço',
    novidades: [
      'Na ficha do seu par, da sua mãe, do seu pai, dos irmãos, do melhor amigo e dos filhos adultos, a aba "O laço".',
      'As fases da relação, que vão e voltam: conhecer, namoro, noivado, morar junto, casamento, a rotina dos anos de casa, a crise e a reconciliação; com a família e os amigos, na mesma casa, cada um na sua, de longe, o cuidado com os pais que envelhecem, o atrito e a reaproximação. O trilho guarda as fases que vocês já viveram.',
      'O que a outra pessoa quer: um filho, casar, mais tempo juntos, voltar a estudar, a casa própria; mais visitas, uma ajuda com as contas, a cobrança dos netos, quem cuida quando a saúde pesa; o empréstimo do irmão, o convite para batizar, o amigo que precisa conversar de madrugada; a entrada do apartamento, cuidar do neto, voltar para casa. Atender, negar ou deixar para depois — e deixar duas vezes é responder com o silêncio.',
      'As datas que pesam: o aniversário, os anos de namoro, as bodas (as redondas valem mais), o Dia das Mães e o Dia dos Pais. Um presente, um jantar, uma visita, uma ligação — ou deixar passar.',
      'O álbum: o que vocês viveram de bom (os marcos, as datas lembradas, os pedidos atendidos) e, à parte, o que ficou aberto (a briga sem fim, o pedido negado, a data esquecida).',
      'Sem nota: "como vocês estão" é dito em palavras. Os pedidos e as datas do ano aparecem também em "Pedem atenção", no início de Pessoas.'
    ],
    melhorias: [
      'Os custos da criação dos filhos (babá, reforço, troca de escola, cursinho) e do laço passam a acompanhar o salário mínimo do país e da época.'
    ],
    correcoes: []
  },
  {
    versao: '44',
    data: '2026-12-07',
    titulo: 'Criar os filhos',
    novidades: [
      'Na ficha de cada filho (e enteado) até os 17 anos, a aba "A criação": as quatro idades (bebê, pequena infância, os anos de escola, a adolescência), com a de agora marcada.',
      'O jeito da criança vai aparecendo com a idade — agitado ou quieto, carinhoso ou genioso, caprichoso ou desligado, curioso ou de rotina, sensível ou tranquilo. A mesma resposta cai diferente em cada jeito: a firmeza que organiza quem é desligado machuca quem é sensível.',
      'Os momentos de cada ano, com escolha: as noites sem dormir, quem cuida durante o dia, a birra no mercado, o medo do escuro, o ciúme do irmão, a tela (a TV, o videogame ou o tablet, conforme a época), a nota vermelha, a briga na escola, a mentira, a mesada, o apelido, o primeiro celular, a porta batida, a festa, o primeiro namoro, a bebida, o vestibular ou o ENEM.',
      'Soltar: a partir dos 15, parte das decisões é do filho — o que quer ser, o primeiro trabalho. A sua escolha é como reagir, e proibir aos 16 costuma sair pela culatra.',
      'Sem nota no caminho: a tela diz em palavras para onde a criação está levando (se conta as coisas para você, se se vira sozinho, se cumpre o combinado, se acredita que dá conta) e qual tem sido o jeito da casa.',
      'Aos 18, quem o filho virou: os traços de adulto, que mudam de verdade o temperamento, a confiança com você e a vontade de estudar. O livro guarda os anos.'
    ],
    melhorias: [
      'O que você não decidir num ano se resolve pelo jeito da casa — a presença de antes diz se foi conversa, firmeza ou ausência — e fica anotado.'
    ],
    correcoes: []
  },
  {
    versao: '43',
    data: '2026-12-06',
    titulo: 'O técnico, a campanha e o dono a fundo',
    novidades: [
      'Técnico: cinco jogos marcantes por temporada (a estreia do estadual, o clássico, o mata-mata da copa, o jogo da pressão e o jogo do ano). Antes do jogo, você escolhe o plano: ir para cima, equilibrado, retranca, marcar lá em cima, lançar o garoto da base ou poupar os titulares. O plano que combina com o jogo rende mais.',
      'Técnico: o intervalo com o placar na frente. Manter, pôr um atacante, fechar, trocar os cansados, a bronca ou a conversa calma — com as substituições da época: nenhuma antes de 1970, duas, três desde 1995 e cinco desde 2020. Só pesa no ano o que o time fizer acima ou abaixo do esperado pela força dos dois lados.',
      'Técnico: o elenco com nome (o capitão, o craque, o garoto da base, o veterano, o encrenqueiro), a comissão e o presidente. Dá para conversar, dar a braçadeira, barrar o craque, subir o garoto e reunir o grupo. O elenco envelhece, o craque é vendido e a base sobe um garoto por ano.',
      'Técnico: a relação com a torcida, do "fica, professor!" ao grito de "burro"; a escada da carreira até a seleção; e as regras da época (os cartões, o recuo, os três pontos, os pontos corridos, a Lei Pelé, o VAR).',
      'Campanha: cinco datas — a convenção, o primeiro debate (o comício, antes da TV), o horário eleitoral, o ataque do adversário e o último debate. Depois de cada uma, a pesquisa anda. O que as datas somam entra na campanha, com teto: a trajetória ainda pesa mais.',
      'Campanha: a equipe com nome (coordenador, marqueteiro, tesoureira, cabo eleitoral, assessoria) e as regras da época: a Lei Falcão, o debate na TV, a urna eletrônica, a reeleição, a Ficha Limpa, o fim da doação de empresas, o fundo eleitoral, o fim das coligações, as redes.',
      'Empresa: no seu negócio e nas empresas em que você manda, cinco marcos por ano — o plano, a gente (o aumento, a proposta do concorrente, o erro com o cliente, a primeira contratação), a fiscalização (a vigilância sanitária, o fiscal do trabalho, a Receita), a oportunidade (o cliente grande, o aplicativo, o ponto ao lado, a feira) e o fim de ano. Cada decisão mexe na hora no movimento, na reputação e no caixa.',
      'Empresa: a gente com nome (o braço direito da equipe, o contador, o fornecedor, o gerente do banco), o tamanho da empresa, do MEI à grande empresa, e as regras da época (a inflação antes do Real, o Simples, o MEI, a nota eletrônica, a reforma trabalhista, o Pix).',
      'A mesa do técnico, da campanha e do dono: a diretoria e a imprensa, o ultimato do presidente, o garoto assediado, o marqueteiro ousado, o doador que volta, a notícia falsa, o banco, a ação trabalhista, a crise, o filho que quer entrar. Para o dono de clube, a torcida que pede a cabeça do técnico que você contratou.'
    ],
    melhorias: [
      'O que não se decidiu no ano se resolve antes de o ano contar: o jogo do técnico antes de a diretoria julgar, a data da campanha antes da apuração e o marco da empresa antes da conta do ano. O técnico demitido no meio do ano também tem o ano anotado.'
    ],
    correcoes: []
  },
  {
    versao: '42',
    data: '2026-12-06',
    titulo: 'A temporada vivida do atleta e a arte a fundo',
    novidades: [
      'Esporte: cinco jogos marcantes por temporada, no calendário (a estreia, o clássico, a copa, a volta ao ex-clube, a final), e você escolhe como jogar cada um. Os outros jogos o jogo simula. Vale em todas as modalidades: futebol, futsal, basquete, vôlei, tênis, natação, atletismo, lutas e e-sports — no circuito, as provas da época (Grand Slams, Pan, Mundial, Olimpíada) e o pico da preparação; na luta, o corte de peso, o cartel e o cinturão.',
      'Esporte: só pesa na nota do ano o que você fizer acima ou abaixo do esperado. Um ano que passa sem decidir é simulado e fica anotado no livro da temporada.',
      'Esporte: a relação com a torcida — ídolo, querido, respeitado, cobrado ou vaiado. O ídolo ganha apelido e música; cada torcida por onde você passou lembra de você (o ex-clube aplaude ou vaia); quem beija o escudo e sai em menos de dois anos vira traidor; provocar nos clássicos cria ódio na torcida rival. No individual, a relação é com o público do país; no e-sports, com a comunidade.',
      'Esporte: o vestiário com nomes (o técnico, o capitão, o veterano, o jovem da base, o concorrente), as ações de grupo, a escada da carreira, o rival de geração e as regras da época (Lei do Passe, Lei Pelé, Bosman, o amadorismo olímpico, Bolsa Atleta).',
      'Arte: cinco datas marcantes por ano em música, atuação, dança e escrita — o festival da época, a casa grande, a Bienal, a Flip, Joinville, os testes de elenco. Um teste bom vira proposta de verdade.',
      'Arte: projetos em etapas (o álbum, a peça, o espetáculo, o livro, o papel), duas por ano, com escolhas que existem só na época certa e custo. No fim, a obra sai com o que as etapas somaram; o papel pesa na crítica e no público da produção.',
      'Arte: a banda, a companhia, a editora ou o elenco com nomes; os fãs e o fã-clube; contratos com selo, gravadora, editora ou emissora (mais alcance, menos liberdade); a escada da carreira e as regras da época (censura, Lei Rouanet, ECAD, o suporte do disco).',
      'Atleta e artista: a mesa da carreira, com dois a quatro assuntos por temporada — a torcida que pede a renovação, o protesto no CT, a proposta de fora, a convocação, o jabá, a censura, a música na novela, o reality show. Alguns voltam no ano seguinte.'
    ],
    melhorias: [
      'O que a mesa decide entra na próxima temporada: a preparação muda a nota dos jogos, e a metáfora contra o censor ou o dueto mudam a obra.'
    ],
    correcoes: []
  },
  {
    versao: '41',
    data: '2026-12-06',
    titulo: 'O clube por dentro, a torcida com peso e a política além do voto',
    novidades: [
      'Clube: o controle financeiro da época, no lugar do teto fixo que quase sempre impedia contratar. No Brasil, nada antes de 2026, a fase educativa da CBF em 2026–27 e o limite depois; na Europa, as regras da UEFA para quem joga as copas. Passar do limite pune no fim do ano (advertência, multa, proibição de registrar jogadores, perda de pontos), mas não bloqueia a compra.',
      'Clube: comprar parcelado (40% agora, o resto em duas temporadas), assinar com jogador sem clube (só as luvas) e trazer emprestado. Nova aba Finanças e controle, com a barra do custo do elenco, o demonstrativo linha a linha e a dívida renegociada (Timemania, Profut ou acordo com os credores).',
      'Clube: a temporada em fases no painel, com dezenas de assuntos novos na mesa — alguns duram várias temporadas (a dívida que vira processo, a joia da base, o contrato de naming rights).',
      'Clube: o caminho do sócio nos clubes associativos — conselheiro, diretor, vice e presidente, por eleição, com o conselho desenhado. O presidente eleito não põe nem tira dinheiro do clube e presta contas ao conselho; no Brasil, depois de 2021, pode propor a SAF.',
      'Torcida: a temporada tem jogos de verdade, com os clássicos contra os rivais da cidade; em cada jogo, escolha cantar, fazer festa, protestar ou provocar. A caravana é uma sequência de escolhas: a saída, a parada, a chegada e a volta.',
      'Torcida: as alas (bateria, velha guarda, a ala do bairro, a pista, os radicais), cada uma com líder e apoio a você, e os rivais com memória. A eleição é nos anos pares, com campanha.',
      'Torcida: o que acontece fica — lesão, delegacia, processo, afastamento dos estádios, indenização e a torcida inteira banida, conforme a lei de cada época. A arquibancada e a sede aparecem desenhadas.',
      'Política: fundar um partido, com as regras de cada época — na clandestinidade quando a lei proíbe, com o risco dito em números, ou com as assinaturas, os estados e o registro. Depois: filiados, diretórios, bancada, fundo partidário, cláusula de barreira, federação, fusão e racha.',
      'Política: a direção do partido, de militante a presidente nacional; o governo (ministério e secretarias, com as crises da pasta); a presidência da casa legislativa; e o Supremo, da indicação à sabatina.',
      'Política: o mandato por dentro — projetos com tramitação, CPI, emendas, gabinete, base ou oposição — e o gráfico das pesquisas.'
    ],
    melhorias: [
      'A organizada banida esvazia o clube que você comanda; a briga chama o STJD na mesa do clube.',
      'Quem dirige a organizada ou preside o clube ganha base e nome na política.'
    ],
    correcoes: [
      'O dono de clube não fica mais quase sempre impedido de contratar: a folha alta deixou de bloquear a compra, o aporte do dono conta, e o corte automático da folha só acontece numa crise de verdade.'
    ]
  },
  {
    versao: '40.4',
    data: '2026-12-05',
    titulo: 'O crime refeito, a torcida por cargo e os concursos de verdade',
    novidades: [
      'Central do Crime: uma navegação só, em quatro grupos (você no crime, gente e poder, o negócio, perigo e lei), com o dossiê no topo — calor, cabeça, exposição e nome no meio — e o que pede atenção.',
      'Cada trabalho diz onde é, quem encomenda, quanto paga e o risco. Nada de "serviço pequeno": 240 trabalhos com nome, quatro por degrau em cada carreira, e só os que existiam na época (o golpe por aplicativo não aparece em 1980).',
      'Nova carreira: Ladrão (furtos), sem violência, do ladrão de oportunidade ao ladrão de casa grande.',
      'Trabalho grande se planeja em etapas: informação, equipe, plano, o dia (madrugada, feriado ou horário comercial) e a partilha.',
      'A equipe tem gente com nome, ofício, competência e lealdade: recrute, agrade, visite quem foi preso, afaste quem não serve. Quem não é fiel pode falar — ou sumir com a sua parte.',
      'Torcida organizada com ações próprias de cada cargo: rifa e teste da bateria para o integrante; ensaio e música para o ritmista; caravana própria e ingressos para o organizador; mosaico, reunião com a PM e apaziguar brigas para o diretor; diretoria do clube, ministério público e chapa para o vice; aniversário, cadastro dos sócios, loja e alianças para o presidente.',
      'Central de Concursos com quatro partes: Editais, Preparação, Inscrições e Resultados. Cada edital mostra o órgão, as vagas, os inscritos por vaga, o salário, as matérias da prova e o seu preparo.'
    ],
    melhorias: [
      'Loja de armas com busca por nome ou calibre, filtros por tipo e uso, "só o que posso comprar", ordem por preço, nome ou época — e a loja lembra onde você parou.',
      'Concursos filtrados por área e esfera; os editais que ainda não cabem no seu perfil aparecem à parte, com o que falta.',
      'As frentes antigas do submundo viram carreiras com nome, num botão só.'
    ],
    correcoes: []
  },
  {
    versao: '40.3',
    data: '2026-12-05',
    titulo: 'As organizadas de cada clube, a farda viva e armas de verdade',
    novidades: [
      'Várias torcidas organizadas por clube, com o ano de fundação de cada uma: no Palmeiras, a TUP e a Mancha Verde (e a Savóia e a Pork\'s); no Flamengo, a Charanga, a Torcida Jovem e a Raça; no Corinthians, a Gaviões, a Pavilhão Nove e a Camisa 12 — e outras no Brasil e fora dele.',
      'Escolha o grupo ao entrar e troque de organizada do mesmo clube (com o custo de recomeçar). Grupos irmãos disputam e também fazem mosaicos juntos.',
      'Polícia fora do Brasil: da academia ao comando, com o nome do posto de cada país (constable, gardien de la paix, agente da PSP, carabineiro, junsa...). Os bombeiros de fora são civis, com o nome local.',
      'Unidades de verdade, cada uma com as suas ocorrências: Radiopatrulha, ROTA, GATE, BOPE, Delegacia da Mulher, COT, SWAT, GIGN, GEO, Royal Marines, SAS, Brigada Paraquedista, Esquadrilha da Fumaça, PROANTAR e outras — algumas só com curso de seleção, onde poucos passam.',
      'Missões com escolha: socorrer, negociar, pegar o dinheiro do flagrante ou apertar demais — com elogios, medalhas, ferimentos, corregedoria e expulsão.',
      'Marinha, Exército e Aeronáutica com o nome de cada país, e a escolha da Força antes de se alistar.',
      'Envios da época: a FEB, Suez, o Haiti, o Líbano, a Operação Acolhida, as Malvinas, a Guerra Colonial, o Golfo, o Afeganistão e o Iraque, missões da ONU — com medalha de campanha e as marcas da volta.',
      'Vinte armas com calibre e época — do revólver .38 à garrucha, da pistola 9 mm à espingarda dupla, da carabina com luneta ao Winchester "papo-amarelo" e ao Mauser de coleção, e armas de pressão — desenhadas, com acabamentos (oxidado, inox, niquelado, bicolor, cerakote, coronha de nogueira...).',
      'A lei por modelo e por país: no Brasil, os calibres restritos e o CR de cada época; no Reino Unido, na Austrália e no Japão, o que foi proibido e quando.',
      'Defesa em casa: decida antes o que fazer se alguém invadir — reagir ou não — e veja as consequências.'
    ],
    melhorias: [
      'No clube de tiro, escolha a modalidade (precisão, prático, tiro ao prato, pressão...): com uma arma sua e adequada, a prova rende mais.',
      'Equipamentos de tiro e caça com uso real: luneta, red dot, coldre, maleta, kit de limpeza, protetor auricular e óculos, roupa de caça e cevador — cada um diz o que faz no jogo.',
      'A caça grande pede arma de calibre certo; a luneta e a roupa de caça ajudam.',
      'Armas de coleção se valorizam com o tempo.'
    ],
    correcoes: []
  },
  {
    versao: '40.2',
    data: '2026-12-05',
    titulo: 'Armas na vida legal: a loja, o clube de tiro e a caça',
    novidades: [
      'Loja de armas e equipamentos em Dinheiro e lugares → Compras: revólver, pistola, espingarda, carabina de caça e arma de pressão, com a lei do lugar e da época — no Brasil, a regra de antes de 1941, a Lei das Contravenções, o SINARM de 1997, o Estatuto do Desarmamento de 2003, os decretos de 2019 e o de 2023; nos Estados Unidos, o Gun Control Act de 1968; nos outros países, a licença.',
      'Clube de tiro na Semana: treinos no estande, a mira que sobe (e cai sem treino), provas do clube ao campeonato internacional, medalhas e prêmios — e, no Brasil, o CR de atirador, caçador e colecionador.',
      'Caça legal: a licença do ano, a arma longa registrada, e a lei de cada época (no Brasil, proibida desde 1967, com a temporada gaúcha até os anos 2000 e o controle do javali desde 2013). Caçar sem licença é crime ambiental.',
      'Equipamentos do dia a dia: canivete, multiferramenta, binóculo, lanterna, kit de camping, GPS, drone, rádio portátil e spray de pimenta onde é legal — cada um só a partir de quando existe.',
      'Porte: o que vem com a profissão (polícia, forças armadas, inteligência) e o civil, onde a lei deixa.',
      'Consequências: arma em casa com criança e sem cofre pode dar um susto; uma condenação cassa o registro; dá para vender pela loja ou entregar na campanha do desarmamento.'
    ],
    melhorias: [
      'A caça da vida no campo segue as mesmas regras (licença, arma longa e a lei do lugar).',
      'O mercado ilegal continua só no Submundo.'
    ],
    correcoes: []
  },
  {
    versao: '40',
    data: '2026-12-04',
    titulo: 'Crime de verdade, diretoria, torcida, campo e empresas que ficam na família',
    novidades: [
      'Carreiras do crime com peso: assaltante, matador de aluguel, traficante, estelionatário, ladrão de veículos, contrabandista, agiota, hacker, lavador de dinheiro, sequestrador, miliciano e bicheiro — cada uma com quatro degraus, trabalhos com alvo e plano, calor, medo, inimigos, dívidas, código pessoal e ficha.',
      'O crime de cada época: o cangaço no sertão, o contrabando da Lei Seca nos Estados Unidos e a luta armada contra a ditadura, com acontecimentos que aconteceram de verdade — e o desfecho da sua vida pode ser outro.',
      'Profissão de espião: o serviço de inteligência do país (com o nome da época), missões, fontes, cobertura, o segredo em casa e a proposta de outro país.',
      'Equipamentos especiais: arma registrada pela lei do país, colete, blindagem do carro, câmeras e alarme, cofre — e, no crime, o mercado ilegal.',
      'Diretoria no seu clube e na sua organização de e-sports: diretores com nome, competência e salário; você faz o pedido e eles vão ao mercado.',
      'Torcida organizada de verdade: o seu time, o grupo real da época, caravanas, a sede, os amigos da arquibancada e a subida até a presidência, com a gestão da torcida.',
      'Cartões amarelos e vermelhos no futebol e no futsal, com suspensões.',
      'A vida na roça: tirar o leite, montar a cavalo, pescar no açude, a horta, a cerca, o mutirão com os compadres, a feira, as provas de rodeio, laço, tambor e vaquejada, e as situações do ano (geada, seca, onça, divisa, granizo, enchente).',
      'Empresas com sucessor: escolha quem fica com a empresa; na herança, ela passa inteira (ou em parte) e segue com quem continua a história.',
      'A história de cada empresa na tela: abertura ou compra, aportes, sócios, marcos de valor, recordes, crises e venda.',
      'Dezenove cortes de cabelo e dez barbas e bigodes novos, e a barba pode ter cor diferente da do cabelo.',
      'Casas de cada lugar, com desenho próprio: sobrado, casa geminada, casa de vila, enxaimel, chalé na serra, palafita, casa de praia, conjunto habitacional, prédio antigo, loft, casa de taipa — e, fora do Brasil, casas em fileira, subúrbio, brownstone, prédio haussmanniano, piso, apartamento T2, apartamento compacto, casa chorizo e Altbau. Cada uma só aparece onde (e quando) existe.',
      'Torcidas organizadas reais também na Itália, na Espanha, na Alemanha e no Uruguai, além do Brasil, de Portugal e da Argentina.'
    ],
    melhorias: [
      'As organizações do crime têm nomes que soam reais (nunca o de um grupo real) e cargos com a gíria de quem está dentro.',
      'As empresas crescem com os limites do mundo: a cidade satura, os produtos envelhecem, comprar a concorrente custa o que ela vale.',
      'Bebida e cigarro respeitam a idade: criança não; adolescente só escondido, com o risco de os pais descobrirem.'
    ],
    correcoes: [
      'As facções brasileiras agora saem como facções (antes, o tipo saía ao acaso).',
      'Um apelido ofensivo saiu da lista de nomes do crime.'
    ]
  },
  {
    versao: '39',
    data: '2026-11-28',
    titulo: 'Preconceito do dia a dia e respostas que mostram o efeito',
    novidades: [
      'Preconceito do dia a dia, por país: cada país tem o seu. No Brasil, o nordestino, o negro, a mulher, quem vem de origem pobre e o estrangeiro; na Itália, o sul italiano e o estrangeiro; na França, nos Estados Unidos, na Alemanha e no Reino Unido, os seus próprios. Pode acontecer uma vez por ano, e pesa no estresse e na felicidade.',
      'Quem está perto pode ouvir e apoiar. O apoio não é garantido: depende de quão próxima a pessoa é.',
      'No celular, cada resposta tem a sua fala e um tom (carinho, humor, firmeza, cautela ou aberto).',
      'Depois de responder, o celular mostra o efeito na relação: mais perto ou mais distante, mais ou menos confiança, tensão que sobe ou desce.',
      'A caixa de entrada mostra o que você respondeu a cada convite ou proposta.'
    ],
    melhorias: [
      'As respostas do celular deixaram de ser um "Respondido." genérico: cada uma diz o que foi dito.'
    ],
    correcoes: [
      'Respostas novas sem fala própria aparecem com uma fala neutra, em vez de um texto de sistema.'
    ]
  },
  {
    versao: '38',
    data: '2026-11-27',
    titulo: 'Fé e valores com peso, rodadas de outros esportes e a Ajuda à cidade',
    novidades: [
      'Ajudar a cidade: doar para uma vaquinha ou uma campanha, ou ser voluntário no mutirão. A doação custa de verdade e fica no total da sua vida.',
      'Passeios: praia, parque, pesca e caminhada. Cada um dá alívio e um efeito no corpo, e vale uma vez por ano.',
      'Cartas e presentes para quem está longe: uma carta por ano, e o presente aproxima mais (e custa).',
      'Torcida organizada: entrar, sair e ir ao jogo. Há risco de confusão na saída do estádio.',
      'Serviço para vizinhos a partir dos 14 anos: uma renda pequena, sem vínculo fixo.',
      'Cozinhar em casa dá saúde; comer fora custa e dá prazer.',
      'Terapia com etapas: a 12, 26 e 52 sessões a pessoa percebe algo que muda a casa e a cabeça.',
      'Dependências: álcool e cigarro. Usar sobe o nível; nível alto pesa na saúde; parar diminui, com abstinência quando o hábito é forte.',
      'Religião com peso: deixar a fé da família afasta pais e avós (mais forte para quem tinha fé forte); a comunidade segura o estresse e aproxima quem tem a mesma fé.',
      'Memória de escolhas na biografia, e um resumo do que a pessoa fez pela cidade na tela de fim.',
      'Tutorial da primeira entrada, com a opção de pular em qualquer passo (só nos primeiros dois anos).',
      'Glossário no menu e preferências de acessibilidade: texto maior, alto contraste e sem animações.'
    ],
    melhorias: [
      'O jardim muda de aparência conforme o cuidado: florido, cuidado, comum ou descuidado. A loja de flores vende as mudas.'
    ],
    correcoes: [
      'Os sistemas do dia a dia carregam junto com o motor, num pacote próprio, para o pacote principal ficar dentro do limite.'
    ]
  },
  {
    versao: '37',
    data: '2026-11-25',
    titulo: 'E-sports de verdade e uma bicicleta só',
    novidades: [
      'Organizações reais de e-sports (a Liquid, a FURIA e as outras) não estão mais à venda: elas seguem na liga como rivais. O que se compra são organizações fictícias.',
      'O major não se compra: a vaga vem da colocação na liga. O torneio de convidados só chama quem já tem nome (reputação 50 ou mais).',
      'Troféu só para o campeonato principal de cada jogo (o mundial, o Major, o Six Invitational). Liga e torneio ficam no histórico da organização e da carreira.',
      'Cada título mundial de e-sports tem a sua taça: a de LoL, a de CS, a torre de Valorant, a coroa de Fortnite, a de R6 e a taça alada de Rocket League.'
    ],
    melhorias: ['Uma organização muito acima da liga ainda perde de vez em quando: investir e montar a estrutura continua somando, mas com rendimento decrescente.'],
    correcoes: [
      'A história da bicicleta sem rodinhas acontecia duas vezes na infância (dois acontecimentos diferentes podiam cair na mesma vida). Agora é uma vez só.'
    ]
  },
  {
    versao: '36',
    data: '2026-11-24',
    titulo: 'Conversas que mudam de pessoa para pessoa, troféus com identidade e veículos navegáveis',
    novidades: [
      'Os NPCs reagem pelo jeito de cada um: conversar, passar um tempo, elogiar, agradecer, pedir desculpas, discutir, provocar e encerrar uma amizade têm falas do tom da pessoa (tímida, desconfiada, afetuosa, expansiva, brincalhona, séria).',
      'Conhecer a família: cada familiar reage pelo seu temperamento, com o papel de cada um (a mãe, o pai).',
      'Troféus com identidade: cada jogo de e-sports tem a sua forma; cada modalidade tradicional tem a sua; os prêmios de cinema, série, teatro e curta têm silhueta própria; as honras de saúde, educação, jurídico, finanças e outras áreas também. A cor e a sigla de cada competição aparecem no troféu.',
      'Tatuagens: "Ver no corpo" leva a lupa à região da tatuagem e numera as que estão ali, para distinguir as próximas.',
      'Carros e motos: a vitrine tem filtro por marca e faixa de preço, ordenação por ano, conforto e nome, e comparação de até três modelos lado a lado.',
      'Dezoito modelos reais novos de carros e motos, cada um com o seu desenho.'
    ],
    melhorias: ['Os filtros e a comparação de veículos continuam como estavam quando você volta da ficha de um veículo.'],
    correcoes: [
      'Parar a modalidade esportiva encerra a carreira: o personagem não continua vinculado à base.',
      'A não renovação de um jogador de e-sports diz o motivo (o desempenho abaixo do elenco).',
      'Quem fechou o próprio negócio não recebe mais a mensagem de "fui demitido".',
      'O móvel que não cabe na casa nova continua sendo avisado na tela, também em telas estreitas.'
    ]
  },
  {
    versao: '35.2',
    data: '2026-11-22',
    titulo: 'Gaming house por dentro e por fora, PCs de marcas reais',
    novidades: [
      'Nova aba Por fora na gaming house: a fachada desenhada conforme o estilo da casa (loft de andares, casarão com piscina ou torre de vidro com o saguão de entrada), com material, cobertura, porta, jardim, varandas, plantas, letreiro em neon e a cor da luz de noite.',
      'Cada tipo de cômodo tem a sua decoração: a sala de treino pede tapete, quadros e troféus; a cozinha, cafeteira e micro-ondas; o lounge, fliperama e pebolim.',
      'Os PCs são modelos de marcas reais (Dell, HP, Acer, Lenovo, Corsair, ASUS ROG, MSI, Alienware, Razer), escolhidos dentro do degrau de cada line; a carcaça de fábrica (preta ou branca) aparece na estação.',
      'As cores do RGB têm nome (branco frio, vermelho, azul, verde, roxo, âmbar) ou seguem a cor da organização.'
    ],
    melhorias: ['A sala de treino tem uma mesa para cada estação: o PC fica em cima dela e a cadeira ergonômica na frente, todas desenhadas.'],
    correcoes: ['A cadeira da sala de treino não aparecia (o desenho dela não existia) e o PC flutuava sem mesa.']
  },
  {
    versao: '35.1',
    data: '2026-11-22',
    titulo: 'Gaming house de verdade e o dia a dia da organização',
    novidades: [
      'A gaming house agora é mostrada como os cômodos da sua casa: cada cômodo na cena em perspectiva, com móveis de verdade — uma sala de treino por line (computador e cadeira para cada titular), estúdio, sala de análise, academia, fisioterapia, psicólogo, cozinha, quartos, lounge e, no casarão, a piscina. Escolha o cômodo nas miniaturas.',
      'Personalize cada cômodo com os mesmos acabamentos da reforma da casa (parede — inclusive nas cores da organização —, piso e luz) e decore com móveis do catálogo (plantas, tapete, estante de troféus, TV, videogame, café, sofá…).',
      'Aba Treino em cada line: foco do treino (mecânica pesada, estratégia e VOD, rotina leve), scrims da temporada (nacionais ou internacionais), comissão técnica (assistente e analista ou comissão completa), retiro do time e corte de salários.',
      'Aba Torneios: inscreva a line na Copa aberta ou no Torneio de convidados — o resultado sai na hora, com prêmio, fãs e taça na galeria.',
      'Peneira aberta (dois jovens na hora), criadores de conteúdo contratados (audiência e receita contra salário), bônus por título prometido e collab de itens com a desenvolvedora do jogo.'
    ],
    melhorias: ['A opção em vigor (foco, comissão) aparece marcada, não como botão bloqueado.'],
    correcoes: ['A gaming house não tem mais cômodos sobrepostos nem decoração solta: o desenho antigo saiu.']
  },
  {
    versao: '35',
    data: '2026-11-22',
    titulo: 'A organização de e-sports que você monta',
    novidades: [
      'Equipamento de cada line: monte o PC, o monitor (com a taxa de atualização da época), os periféricos e a cadeira de cada jogador — peça por peça ou num pacote (Básico, Competitivo, Padrão de LAN, Topo de linha) — e escolha o gabinete e a cor do RGB. Soma na força e envelhece: com 3 anos rende metade; com 5, nada.',
      'Line academy: um segundo time que disputa uma divisão abaixo da principal, sobe e cai; os jovens evoluem jogando e quem está mal na principal desce para recuperar a forma.',
      'Comprar a line de outra organização: a vaga e os jogadores passam a jogar com o seu nome — num jogo novo ou no lugar da sua line.',
      'Reformular a line: escolha quem fica e o tamanho da ambição (barata com jovens, no mesmo nível, ambiciosa); a prévia mostra quem chega e quanto custa.',
      'Emprestar e vender jogadores; eventos da organização (encontro com os fãs, watch party, torneio próprio).',
      'Gaming house com cômodos que mudam o time: sala de análise, academia, chef e nutricionista, psicólogo, fisioterapia, quartos individuais e estúdio profissional — e mais personalização: arranjo das mesas (fileiras, ilhas, arena com telão), paredes, piso, letreiro em neon, plantas e lounge.'
    ],
    melhorias: ['A antiga "academia" de jovens virou a Peneira de talentos: os revelados sobem para a line ou vão para a line academy.'],
    correcoes: []
  },
  {
    versao: '34',
    data: '2026-11-21',
    titulo: 'Seus times organizados, instalações à vista e as cores certas',
    novidades: [
      'Instalações desenhadas: veja o estádio (as arquibancadas crescem com o nível, com refletores, telão e cobertura), o centro de treinamento e as categorias de base do clube; o ginásio do time de quadra, com as linhas do basquete, do vôlei ou do futsal; e a gaming house da organização, com um PC por jogador, estúdio, casa de criadores e a estante de troféus.',
      'Personalize cada lugar: o nome do estádio, do CT e da base, a cor das cadeiras (cores do time, mosaico, neutro), a cobertura, o corte do gramado, a sigla nas cadeiras, o telão; o piso e a arquibancada do ginásio; o estilo, a luz e o mural da gaming house.'
    ],
    melhorias: [
      'Patrimônio · Empresas · Esporte virou uma central: seus times em cartões (escudo, divisão, caixa e o que pede atenção) que abrem o painel de cada um, e as portas para comprar um clube, fundar um time ou montar uma organização. Dentro de um time, “Todos os times” volta e os outros ficam a um toque.',
      'Dentro do clube, do time de quadra e da organização, as seções ficam em grupos com nome (Visão geral, Time, Competição, Gestão; as lines; o negócio), numa barra de abas própria; os números completos ficam no Painel, e os avisos levam direto à seção certa.'
    ],
    correcoes: [
      'Cores reais nos escudos de 343 clubes de fora do Brasil que apareciam com cores sorteadas (Europa, Américas, África, Ásia e Oceania) e correções em clubes brasileiros e estrangeiros (Fluminense, Botafogo, Santos, São Paulo, Bahia, Fortaleza, Coritiba, Ponte Preta, Bayern, PSG, Ajax, Roma, entre outros).',
      'As organizações de e-sports reais agora usam as cores da marca (FURIA, LOUD, paiN, MIBR, T1, Natus Vincere, Fnatic, G2…) em vez de cores sorteadas.'
    ]
  },
  {
    versao: '33',
    data: '2026-11-21',
    titulo: 'Dono de verdade: escudo, camisa, patrocínios e circuitos reais',
    novidades: [
      'Ao fundar um time (futebol, quadra ou e-sports): escolha o escudo (forma, padrão, três cores, símbolo ou sigla, estrela), o apelido da torcida e o nome da casa.',
      'Investimento inicial: funde com o mínimo ou injete dinheiro para o time nascer forte — no elenco, na estrutura ou nos dois. O futebol ainda começa no estadual (dinheiro não pula divisão), mas sobe rápido; a folha estimada aparece antes.',
      'Patrocínios de verdade: várias cotas (master, cotas da camisa, material esportivo, naming rights; no e-sports, periféricos, bebida e plataforma). Você busca patrocinadores, compara propostas, negocia, assina, cumpre metas e pode romper. Departamento comercial opcional.',
      'Camisa e loja: desenhe o uniforme (modelo, gola, padrão, cores, mangas — o escudo e o master aparecem nele) e cuide da loja: produtos, preço e onde vender. As vendas andam com a torcida e o resultado.',
      'E-sports com circuitos reais: cada jogo tem as suas regiões e ligas da época (CBLOL, LCS, LEC, LCK, VCT Americas, Challengers Brazil, South America League, FNCS, RLCS…). Quem termina nas vagas vai aos internacionais (Mundial, MSI, Masters, Champions, Majors, Six Invitational…).',
      'Uma organização, vários jogos: entre em outros jogos com a mesma org, cada line na liga da sua região — do zero, comprando a vaga na segunda divisão ou a vaga (franquia) na liga principal.'
    ],
    melhorias: [
      'As lines de e-sports têm os titulares do jogo e no máximo um reserva (5 + 1 no CS, VALORANT, R6 e LoL; 3 + 1 no Rocket); o técnico fica fora da line.',
      'Ligas fechadas sem queda nem acesso direto (CBLOL e LCK desde 2021, LCS, LEC, LPL, VCT); a Ascension do VALORANT promove de 2023 a 2025.'
    ],
    correcoes: [
      'Organizações reais aparecem na região em que jogam (T1 na Coreia, Sentinels na América do Norte, FaZe no Rainbow Six brasileiro).'
    ]
  },
  {
    versao: '32',
    data: '2026-11-21',
    titulo: 'Fundar times, e-sports e estaduais',
    novidades: [
      'Fundar um time do zero: futebol (começa no estadual e sobe divisão por divisão), basquete, vôlei ou futsal — com nome e cidade escolhidos.',
      'Times de quadra do dono: reforços, técnico, ginásio, patrocínio e as temporadas da liga regional até a liga nacional (NBB, Superliga, Liga Nacional de Futsal).',
      'Organização de e-sports: comprar uma org (as reais, nos anos em que existiram, e outras) ou fundar a sua — elenco, técnico, patrocínio, bootcamp, academia, a liga, o mundial e a mesa do dono.',
      'Técnico com muito mais ações: foco do treino, estudo dos adversários, garotos da base, capitão, conversa com o elenco, coletivas, pedido de reforço e de comissão técnica à diretoria, licença e entregar o cargo.',
      'Campeonatos estaduais com nome (Paulista, Carioca, Mineiro… os 27) e troféu próprio — para o jogador, o técnico e o dono.'
    ],
    melhorias: [
      'Patrimônio · Empresas em três abas: Minhas empresas, Esporte e Abrir ou comprar.',
      'Clubes à venda em vitrine: cartões com escudo, divisão, porte e preço; filtros por país, divisão, porte e bolso; ordem por divisão, preço ou receita.'
    ],
    correcoes: [
      'O terceiro nível do Brasil é a Série C (não mais "divisões de acesso").',
      'Os ajustes das decisões do técnico (reforço, poupar titulares) agora chegam aos jogos da temporada.'
    ]
  },
  {
    versao: '31.2',
    data: '2026-11-21',
    titulo: 'Troféus e datas no lugar',
    novidades: [],
    melhorias: [
      'Troféus do técnico com a forma de cada competição (liga, copa, Libertadores, Champions, Mundial, seleções), o nome certo, o acesso e as finais perdidas em prata.'
    ],
    correcoes: [
      'O clube do dono fecha a mesma temporada que o atleta e o técnico fecham no ano: as datas não vêm mais um ano atrasadas.',
      'Técnico e dono do mesmo clube: a tabela, a posição e o campeão são os mesmos nas duas carreiras.'
    ]
  },
  {
    versao: '31.1',
    data: '2026-11-21',
    titulo: 'O clube com vida própria',
    novidades: [
      'Dono de clube: a mesa do presidente — a cada temporada, assuntos da torcida (protesto, festa), do técnico (pedido de reforço, atrito) e dos jogadores (aumento, indisciplina, proposta da Europa, bicho do clássico), com escolhas que mexem no caixa, na torcida, no vestiário e no elenco.',
      'O técnico indica reforços: um jogador do mercado melhor do que o titular do setor mais fraco.',
      'Aba Campeonato no clube: as forças da divisão na temporada (e onde o seu time está), a tabela da última temporada e os campeões.',
      'O clima do vestiário e o humor do técnico agora pesam na força do time.'
    ],
    melhorias: [
      'Mercado do clube em faixas: reforços acima do nível do elenco, jogadores do nível, apostas jovens e, às vezes, uma estrela de fora.',
      'No Hoje, um aviso quando há assuntos do clube esperando na mesa.'
    ],
    correcoes: []
  },
  {
    versao: '31',
    data: '2026-11-21',
    titulo: 'Um VIDA de cara nova',
    novidades: [
      'Visual novo: fundo claro, cartões, cores vivas por área e letra sem serifa — nas quatro paletas.',
      'Hoje: a tela central do jogo, com o seu retrato, as barras da vida (saúde, felicidade, estresse, forma, dinheiro), o que pede você e o ano que passou. A Biografia e a Retrospectiva continuam nela.',
      'Você virou Eu: uma página inicial com o seu retrato, os cartões do momento, os próximos passos e um Explorar com busca.',
      'Caminhos abre na Minha Trajetória: onde você está, quanto falta para o próximo degrau, os próximos passos, as portas abertas e os outros caminhos para explorar.',
      'Vida e Pessoas também abrem numa página inicial (a rua com a sua casa; a constelação das pessoas), com o Explorar levando a cada seção.',
      'Aplicativo de namoro: cada perfil tem quatro fotos — o rosto, o corpo inteiro, um lugar que a pessoa curte e sorrindo.',
      'Futebol: quem ganha a Libertadores (ou a copa continental) disputa o Mundial de Clubes — a Copa Intercontinental até 2004 —, como jogador e como técnico.',
      'Técnico: agora também disputa a Copa do Brasil e a copa continental quando o time se classifica.',
      'Dono de clube: os jogadores do elenco e do mercado têm posição, atributos e os mesmos tipos de jogador do atleta (Matador, Garçom, Muralha, Capitão…); a química do elenco pesa na força do time; a aba Comando e negócios traz técnico, capitão, empréstimo de jovens, preço dos ingressos e patrocínio master.',
      'Tela de abertura nova.'
    ],
    melhorias: [
      'Nenhuma ação aparece mais como texto solto: o que se toca tem cara de botão.',
      'Abas iguais em todo o jogo; no celular, todas à vista.',
      'Os processos na Justiça moram em Dinheiro e lugares · Dinheiro (antes, em Trabalho).',
      'No celular, as lojas aparecem em duas colunas e o calendário também.'
    ],
    correcoes: []
  },
  {
    versao: '30',
    data: '2026-11-20',
    titulo: 'A vida com gente, a fama em pessoa e um campo mais justo',
    novidades: [
      'A fama acontece em pessoa: reconhecem você na padaria, no shopping, no aeroporto — do jeito do tamanho do seu nome. Às vezes alguém lembra do que acabou de acontecer, às vezes chega uma proposta de trabalho; o fotógrafo na porta é só para quem é muito famoso.',
      'O meio tem gente de verdade: cantoras, atores, atletas, jogadores de e-sports, apresentadores e empresários com nome, ofício, jeito e uma vida que anda sozinha — lançam, estreiam, se transferem, namoram, brigam e viram notícia. Numa festa, numa premiação ou num jogo beneficente, você pode conhecer um deles, conversar, trocar contato e flertar; a pessoa entra na sua vida como qualquer outra. A Fama mostra o meio e a sua privacidade.',
      'Conhecer a família de quem você namora: um almoço de domingo com gente de jeito próprio — simpatia, desconfiança, curiosidade, constrangimento —, o que fica depois e a chance de virar o jogo. E apresentar o par à sua família, com as perguntas dos pais, a provocação do irmão e a opinião que vem depois.',
      'Mais vida em cada fase: a cabana com o irmão, a festa de aniversário, a bicicleta sem rodinhas, as férias com os avós, a primeira festa, a pressão da turma, sair de casa, a viagem de estrada, o churrasco, o Natal de quem, a reunião da escola, a conversa difícil no casamento, o encontro da turma décadas depois, o orgulho de um filho, a despedida da aposentadoria, os netos, o álbum de fotos que traz uma lembrança da sua infância e o amigo de cinquenta anos.',
      'As pessoas reagem: o amigo que comemora e o que sente inveja, o amigo que percebe que você mudou, o que cobra o seu sumiço, a família que comenta uma decisão sua, o par que se preocupa quando você não está bem.',
      'O ofício depois de competir: a mídia tem emissora, programa, audiência e o seu jeito no ar; a escolinha tem alunos com nome — e o que você indica pode assinar com um clube anos depois; a comissão técnica tem o técnico com nome e, quando ele cai, o convite para assumir; a gestão tem janela, orçamento e torcida.',
      'As redes mostram o que você publicou como post de verdade: a legenda que você escreveu, as curtidas, os comentários de quem reagiu — e, no YouTube, no TikTok e na Twitch, a miniatura do vídeo ou da live (título, categoria, duração ou "ao vivo" com espectadores).',
      'O feed ficou cheio de vida: além das grandes notícias, as pessoas postam o dia a dia (o prato, o treino, o bicho, o show, o pôr do sol), cada uma no seu jeito — e dá para curtir e comentar.',
      'O aplicativo de namoro tem filtros: idade, distância, o que a pessoa busca, um interesse em comum e "só famosos" (perfis verificados de gente do meio, que escolhe mais).',
      'O casamento, o namoro assumido e a separação entre famosos viram notícia no jornal e assunto em alta.',
      'Os clubes têm escudo próprio, desenhado com as cores e o traço de cada um (sem copiar os escudos oficiais).',
      'Categorias de base com mercado: outro clube pode convidar ou chamar para uma avaliação — com a cidade, a categoria e o que oferece —, e a ficha da formação mostra o registro, as trocas de clube e o apoio que você recebe (bolsa, ajuda de custo, benefícios, contrato de formação aos 16).'
    ],
    melhorias: [
      'O celular fala do seu trabalho de verdade: o atleta, o soldado, o pintor, a manicure e o médico recebem mensagens do próprio ambiente, e as propostas que chegam por um contato são do seu ramo. A mesma frase não volta toda hora.',
      'A fazenda ficou mais justa: o caseiro e o gerente custam o tamanho da propriedade, o solo cansado pesa menos, o que o clima levou não se colhe (nem se paga a colheita), o excesso de gado é vendido por quem cuida, a horta não conta como monocultura e quem toca a terra aprende com os anos. O ano ruim vira crédito de custeio (Pronaf no pequeno), não dívida de cartão.',
      'A Visão geral do campo mostra primeiro o que pede atenção — com a urgência, o que acontece se não fizer nada e as saídas com custo e consequência; a explicação longa ficou no modo detalhado.',
      'A tela do clube de que você é dono virou painel: escudo, números, o time provável no campo, torcida, nome e folha em barras, estrutura, temporadas com receita e despesa, e cartões de jogadores com força, potencial e comparação com o titular.'
    ],
    correcoes: [
      'A proposta de emprego diz quem contrata (a empresa ou o clube), o cargo e o salário; convite para entrevista e proposta formal são coisas diferentes; aceitar não trava mais sem motivo, e o vínculo é com quem propôs. O técnico não recebe mais o recado genérico de headhunter sem clube.'
    ]
  },
  {
    versao: '29.2',
    data: '2026-11-20',
    titulo: 'O tipo de jogador, as equipes de verdade e a rua inteira',
    novidades: [
      'O tipo de jogador ganhou um cartão na ficha de todo esporte, do e-sports e do automobilismo: o tipo e o quanto ele está firmado (em afirmação, firme, marcante), o que faz você ser assim, o que ele muda na temporada — o que ajuda e o que atrapalha —, os traços que aparecem às vezes e as trocas ao longo da carreira. Sem tipo ainda, mostra o que está mais perto de virar um.',
      'Natação, atletismo e lutas têm tipos próprios: velocista de piscina, fundista, nadador técnico; explosivo, fundista de resistência, técnico da prova, potência pura; trocador, especialista de chão, contragolpeador. E o veterano, em todo esporte.',
      'O e-sports tem as organizações de verdade de cada jogo e de cada época: a elite mundial (Natus Vincere, T1, Sentinels, G2...), as ligas brasileiras (FURIA, LOUD, paiN, MIBR, Imperial, RED Canids...), a segunda divisão e as academias — sem nome repetido, e só as que existiam no ano.',
      'A vizinhança virou rua: as casas dos dois lados vão até a borda do desenho, cada uma de um modelo, de uma cor, de uma largura e com o seu recuo (coladas na periferia, com quintal e árvore no bairro, afastadas no bairro nobre), e por cima da casa aparecem os telhados da rua de trás.'
    ],
    melhorias: [],
    correcoes: ['Os dois lados da casa não repetem mais a mesma construção, e o prédio alto não aparece colado numa rua de casas.']
  },
  {
    versao: '29.1',
    data: '2026-11-20',
    titulo: 'Mais quatro loterias da Caixa',
    novidades: [
      'Timemania: dez dezenas de 01 a 80 e o seu time do coração entre 80 clubes — sete dezenas e um time sorteados; 7, 6 e 5 acertos dividem o prêmio (o de 7 acumula), 4 e 3 acertos e o time do coração pagam valor fixo.',
      'Dia de Sorte: de 7 a 15 dezenas de 01 a 31 e o mês da sorte; 7, 6 e 5 acertos dividem o prêmio, 4 acertos e o mês pagam valor fixo.',
      'Super Sete: sete colunas com os algarismos de 0 a 9 — um a três números em cada coluna; ganha quem acerta de 3 a 7 colunas.',
      '+Milionária: de 6 a 12 dezenas de 01 a 50 e de 2 a 6 trevos; dez faixas pela combinação de dezenas e trevos, do 6+2 (que acumula) ao 2+1.'
    ],
    melhorias: [
      'As quatro têm surpresinha (com o time, o mês ou os trevos), bolão da lotérica e com conhecidos, sorteio por concurso, conferência por faixa com as chances oficiais e o prêmio na conta de sempre.',
      'Cada loteria só aparece a partir do ano em que começou (a Timemania em 2008, o Dia de Sorte em 2018, o Super Sete em 2020, a +Milionária em 2022) — e as de antes também: a Mega-Sena em 1996, a Quina em 1994, a Lotofácil em 2003.'
    ],
    correcoes: []
  },
  {
    versao: '29',
    data: '2026-11-20',
    titulo: 'O campo para quem nunca teve fazenda, notícias que correm e a casa de cada época',
    novidades: [
      'A propriedade rural abre numa Visão geral em linguagem de gente: como ela está, o que vai mal e o que fazer. Cada quadro (a terra, a água, o pasto, os animais, a gente para o trabalho, as máquinas, quem administra, o clima e o seguro, o dinheiro, as dívidas) explica o que significa, como pesa na produção, o que acontece se piorar e o que dá para fazer — com o custo e o tempo. O pasto diz quantos animais cabem, não "UA".',
      'As abas do campo com o nome do dia a dia — Plantação, Animais, Construções e equipamentos, Administração, Finanças — e um modo simples e um detalhado (os mesmos dados, com os números técnicos). Na primeira visita a cada parte, uma dica curta (some com "Entendi").',
      'Administrar de verdade: você mesmo nas horas vagas, um caseiro, um gerente ou uma administradora rural; equipe fixa registrada ou diaristas na safra; máquina por empreitada (a tecnologia sem comprar trator); assistência técnica (a Emater no pequeno). Cada escolha muda o custo e o resultado do ano.',
      'Vender a safra do seu jeito: na colheita, em contrato antecipado (preço travado), guardada para a entressafra ou direto na feira. Gado, cavalo, ovelha e cabra também vão a leilão (o lance do dia, menos a comissão).',
      'As notícias da sua vida circulam: o casamento, a demissão, a prisão, o prêmio, a separação chegam às pessoas pelos círculos (a família conversa entre si; os colegas, entre si), mais rápido quanto mais relevantes, mais devagar nos tempos da carta e mais depressa nos das redes — às vezes aumentadas. Quem não devia saber e soube por outros reage como enganado. A ficha de cada pessoa mostra o que ela sabe de você, e a conversa puxa o assunto (e desfaz o exagero).',
      'O cenário dos e-sports tem equipes fixas em cada divisão e elenco com nome (nick, nome, função, idade, nível). Na janela, o mercado anda sozinho: o companheiro que joga muito é vendido, o veterano se aposenta, chega gente de outras equipes — e, às vezes, alguém para a sua função.',
      'O mercado de pilotos: o companheiro que bateu você sobe de categoria (e chega outro), o rival que brigou pelo título sobe e sai do seu grid (e volta quando você chega lá), as trocas do grid da F1.',
      'Tênis em três superfícies: quadra dura, saibro e grama. O sacador rende mais na grama; o consistente e resistente, no saibro. A temporada mostra onde você foi melhor.',
      'A casa da época: o fogão a lenha e a pia antiga antes dos anos 1960, a banheira de pés antes do box, o lampião a querosene, o assoalho, o vermelhão e o ladrilho hidráulico. Nas reformas, só o que existe no ano.'
    ],
    melhorias: [
      'Apostas com consequências na medida: jogar pouco não vira assunto; perder um pedaço que se nota faz alguém de casa reparar; apostar o dinheiro das contas vira problema da casa; três anos pesados viram ultimato — cada degrau com escolhas (contar, combinar limite, autoexclusão, ajuda) que mudam coisas diferentes.',
      'Você → Aparência tem de novo a categoria Acessórios e joias, com todas as partes do corpo (mesmo as vazias): ver, usar, trocar e tirar, e combinar várias peças ao mesmo tempo.',
      'A joalheria por categorias — Brincos, Colares e correntes, Pulseiras, Anéis, Relógios, Piercings — e tipos (argolas, pontos de luz e pérolas, pendentes, ear cuffs; correntes, com pingente, gargantilhas). A busca vale dentro da categoria, e a loja lembra onde você estava.'
    ],
    correcoes: [
      'Os brincos aparecem com a forma de cada modelo também na lupa da orelha (antes, quase todos saíam como a mesma argola) e por cima do cabelo.',
      'O aviso de ciúme não aparece mais logo no começo do namoro sem motivo: só com um motivo registrado (o caso escondido, o perfil no aplicativo, o jeito ciumento depois de meses, a tensão alta depois de um ano).',
      'Uma proposta de equipe (e-sports e automobilismo) nunca vem da própria equipe, e a equipe da proposta é a mesma do contrato, do emprego e da História.'
    ]
  },
  {
    versao: '28',
    data: '2026-11-19',
    titulo: 'Carreiras que andam sozinhas, gente que lembra, uma História que faz sentido',
    novidades: [
      'O clube tem elenco com nome: quem disputa a sua vaga, o capitão, a estrela, o garoto da base. Na janela de cada ano, o mercado anda sozinho — o clube vende quem se valorizou, empresta o jovem que não joga, libera quem não renova e contrata para a vaga que abriu (no basquete e no vôlei, contrato por temporada, sem taxa). Quem chega melhor que você aperta a titularidade.',
      'Perfis que surgem do jogo e da pessoa: o Matador, o Garçom, o Muralha, o Cerebral, o Capitão, o Marrento; no basquete, o Pontuador e o Reboteiro; no vôlei, o Central bloqueador e o Líbero defensivo; no tênis, o Sacador e o Estrategista; no e-sports, o Entry, o IGL, o AWPer, o Clutch; nas pistas, o Classificador e o Gestor de pneus. O perfil muda a temporada: a oscilação, a confiança do treinador, a imprensa, o vestiário, os jogos grandes.',
      'Atributos novos onde faltavam: a defesa de pênaltis do goleiro, a bola parada, a criação de chances, o um contra um, o arremesso de três, a cobertura no vôlei, a consistência; e, no automobilismo, classificação, ultrapassagem, gestão de pneus e de combustível e leitura de corrida — a classificação define a largada.',
      'Bônus por título no contrato do atleta de clube, e a bolsa da base (a partir dos 14, sem salário de profissional).',
      'As pessoas sentem mais coisas: respeito, admiração, lealdade, rivalidade e dependência. A rivalidade de vestiário pode virar respeito; quem admira você de longe procura; quem dependia de você cobra o sumiço; a fama chega antes de você a quem acabou de conhecer. Os títulos, as dispensas e as transferências ficam na memória de quem é próximo.',
      'A rua e a casa da época: a terra batida e o paralelepípedo antes do asfalto, o lampião antes do poste, a parede caiada, a antena de TV nos telhados dos anos 1950 aos 2000.',
      'Vinte e cinco projetos de tatuagem novos que misturam estilos com os desenhos que já existiam (neotradicional com aquarela, oriental em blackwork, realismo com geometria, surrealismo com pontilhismo...).'
    ],
    melhorias: [
      'O e-sports tem momentos próprios (a final, o companheiro, a transmissão, a sequência de derrotas, a organização rival) — e o foco de treino rende de verdade, com o quanto cada atributo subiu dito no fim do ano.',
      'Cada esporte mostra os seus números no crachá e em campo (o vôlei não mostra mais gols; o tênis mostra o ranking).',
      'Na tela do atleta: o elenco, a disputa pela vaga e a janela de transferências.'
    ],
    correcoes: [
      'A História não dizia mais "dispensado e o sonho ficou para trás" e, em seguida, "promovido ao sub-20 do mesmo clube": a dispensa agora ouve a avaliação da comissão, a promoção do ano só é contada se o ano não terminar em dispensa, o abandono só aparece quando a pessoa escolhe largar, e o teste seguinte é em outro clube (ou a volta é contada como volta).',
      'O clube da peneira é o clube do convite e da base: antes, o convite podia sair com outro clube da mesma cidade.',
      'O médio integrado é uma formatura só (antes, duas entradas: o diploma técnico e o "concluiu o médio").',
      'O curso não "fica mais comprido" e é concluído no mesmo ano.',
      'O jogador de e-sports e o piloto não recebem mais cenas de cliente e orçamento de quem trabalha por conta.',
      'O foco de treino do e-sports era ignorado para quem faz aniversário no segundo semestre.',
      'O orelhão não aparece mais nas ruas antes dos anos 1970.',
      'Os brincos colocados aparecem com a forma de cada um também com cabelo comprido (antes, o cabelo os cobria e todos pareciam iguais).'
    ]
  },
  {
    versao: 'Eras 4',
    data: '2026-11-19',
    titulo: 'A sociedade da época — e o mundo que você pode mudar',
    novidades: [
      'A época pesa na vida, e não só no texto: a lei, a prática das instituições e o costume de cada país e tempo abrem e fecham portas no emprego, no salário de entrada, na faculdade, no crédito e na candidatura — a mulher casada que precisava da assinatura do marido, a segregação no Sul dos Estados Unidos, a "taxa feminina" dos salários, a universidade imperial japonesa fechada às mulheres, a ficha na polícia política.',
      'De onde você vem importa: numa época em que poucos estudavam, o sobrenome e os contatos da família abriam os postos altos e a faculdade; quem vinha de casa pobre subia mais devagar — mas subia.',
      'Os movimentos da época estão na rua (o sufragista, os direitos civis, o movimento negro, a anistia, o movimento operário...): dá para participar, organizar ou dar dinheiro, com o risco que cada regime trazia.',
      'Com um mandato, você pode propor reformas da época — só as da competência do cargo (a cidade, o estado, o país) — contra a oposição daquele tempo. O que passa muda o mundo desta família, pode ser derrubado se vier cedo demais e continua valendo para os filhos e os netos.',
      'Os partidos de verdade de cada país e período (Democratas e Republicanos, os trabalhistas britânicos, o PLD japonês, a CDU e o SPD, o peronismo e a UCR; no Brasil, do PRP da Primeira República à UDN e ao PTB), com os proibidos e as listas únicas.',
      'Um painel novo em Você → No mundo: a sua posição na sociedade, o que pesa sobre você agora (com a fonte), os movimentos e o mundo que a família mudou.'
    ],
    melhorias: [
      'Antes do profissionalismo no país (o futebol brasileiro até 1933, o japonês até 1993), não há contrato: o esporte é amador.',
      'Depois que uma lei cai, o costume ainda pesa por um tempo — cada vez menos.',
      'A água tratada e a escola que uma cidade conquista antes da hora diminuem a mortalidade infantil e abrem a faculdade para a geração seguinte.'
    ],
    correcoes: []
  },
  {
    versao: 'Eras 3',
    data: '2026-11-19',
    titulo: 'Outros países e o século XX inteiro',
    novidades: [
      'Nascer em outra época agora também fora do Brasil: Estados Unidos, Reino Unido, Alemanha e Japão (desde 1900) e Argentina (desde 1945) — cada um com a sua moeda da época, a sua economia, os seus acontecimentos, as suas leis e a sua cultura.',
      'O Brasil desde 1900: o mil-réis (com o cifrão no meio), o cruzeiro de 1942, a gripe de 1918, a Revolução de 1930, o voto feminino, a CLT, a Copa de 1950, Brasília, 1964 e o AI-5.',
      'Escolha o país, a década, o ano, o mês e o dia de nascimento; a prévia mostra o contexto, a sociedade, a tecnologia, a cultura e o dinheiro da época.',
      'A Alemanha dividida: quem nasce em Leipzig ou Dresden vive a Alemanha Oriental, com outra moeda, outros carros, outras leis e outros acontecimentos — até o Muro cair.',
      'As guerras chamam quem tinha a idade (na proporção de cada guerra) e chegam em casa: o racionamento, os bombardeios, os que não voltaram.',
      'As leis e a sociedade de cada tempo pesam na vida: o voto que a mulher ainda não tinha, a segregação no Sul dos Estados Unidos, a mulher casada que precisava de licença, a relação proibida, os anos sem eleições.',
      'Antes do telefone em casa, a vida se comunica por cartas.'
    ],
    melhorias: [
      'O dinheiro de cada época e país: a libra de xelins e pence até 1971, a hiperinflação alemã de 1923, as trocas de moeda da Argentina, o congelamento de depósitos no Japão de 1946 e no corralito de 2001.',
      'Quanto se vivia: a expectativa de vida e a mortalidade infantil de cada país e época pesam nas pessoas da sua vida (e um pouco na sua).',
      'A universidade era para poucos: quantos chegavam a ela muda com o país e a época.',
      'Carros, roupas, casas e aparelhos da época: o Modelo T, o Austin Seven, o Fusca, o Trabant, o Fiat 600; o terno e o vestido comprido; o rádio de válvula e o gramofone.',
      'O painel "A época" de cada país: governo, moeda, salário mínimo (quando existia), preços, desemprego, expectativa de vida, as leis em vigor e a guerra em curso. No Japão, o ano da era do imperador.'
    ],
    correcoes: [
      'Numa vida histórica, os carros brasileiros não aparecem mais à venda fora do Brasil.',
      'Profissões e cursos de hoje não aparecem antes de existirem (o curso de análise de sistemas em 1930, o operador de drones em 1950).'
    ]
  },
  {
    versao: '27',
    data: '2026-11-18',
    titulo: 'Uma vida mais coerente',
    novidades: [
      'Saúde mental como parte da vida: fases difíceis e crises vêm do que realmente pesa (a depressão sem tratamento, o luto, o isolamento, anos de estresse) e do que protege (acompanhamento, gente por perto). Quem está perto percebe e pergunta; na crise, há caminhos de ajuda — uma linha de apoio, alguém de confiança, psicólogo e psiquiatra — e a recuperação fica na sua história.',
      'No máximo duas carreiras profissionais ao mesmo tempo (o trabalho principal, a trajetória paralela, o negócio nas horas vagas). Hobby, formação e carreira pausada não contam; a tela de Trabalho mostra as vagas. Dá para ser atleta profissional e jogador de e-sports.',
      'Separação e divórcio com partilha de verdade: os dois lados entram, só o que foi construído na união (sem o que era de antes nem as heranças), regime de bens escolhido no casamento, e um resumo do que fica com cada um antes de assinar.',
      'Vender vários bens do crime de uma vez: selecionar, escolher para quem, revisar preço por item e total, e confirmar.',
      'Os pedidos por fora dizem o quê, onde, por que agora e o que pesa se recusar — e mudam com a idade, a prática, o posto e o histórico.'
    ],
    melhorias: [
      'A vizinhança depende do lugar: o país, o bairro, o padrão e o litoral escolhem as construções (a laje com caixa-d’água, o subúrbio com garagem, as casas geminadas, o campo com galpão e silo).',
      'Joalheria: filtro por material e por pedra, ordem por nome e por marca, "só o que já é meu", o material no cartão; cada joia com o seu desenho (as pérolas mostram o metal; pulseiras de elos, fina e rígida).',
      'O encontro por acaso (no shopping, na praia, no restaurante) acontece ali, como cena — não chega mais como notificação; e a conversa pode continuar depois, por mensagem.',
      'O passaporte registra cada viagem (as de Viagens, as das Experiências e a lua de mel), com quantas vezes em cada país.',
      'O que se rouba depende do lugar (a casa simples, a joalheria, a carga), o usado vale menos, e o dinheiro em espécie é o que o lugar tinha.'
    ],
    correcoes: [
      'A pressão alta deixou de ser quase inevitável: o risco vem dos fatores (peso, sedentarismo, bebida, família, estresse); o check-up não inventa mais doença.',
      'Ninguém é expulso de uma facção sem motivo: a expulsão vem de algo que aconteceu (e a mensagem diz o quê), depois de um recado; ser traído por alguém da facção não expulsa você.',
      'A venda da safra paga de verdade (o valor da lavoura), e o fechamento do ano não conta a safra duas vezes.',
      'Quem tem posto numa organização tem nome no mercado paralelo: o segundo no comando vende o carro ao desmanche.',
      'Um adulto não desabafa a demissão com um adolescente esperando dinheiro dele: as mensagens e as respostas cabem na idade e na relação.'
    ]
  },
  {
    versao: '26.2',
    data: '2026-11-18',
    titulo: 'Estilos de luta',
    novidades: [
      'Escolha o estilo de luta — Muay Thai, boxe, jiu-jitsu, judô, karatê, taekwondo ou MMA (a partir dos 18) — na prática de luta (Semana · Corpo e mente) ou em Esporte, arte e fé, para quem compete.',
      'Cada estilo pesa atributos diferentes na luta (o boxeador vive de golpes, defesa e distância; o jiu-jiteiro, do chão, do equilíbrio e da força) e tem as suas competições.',
      'Faixas no jiu-jitsu, no judô, no karatê e no taekwondo, pela técnica, pelos anos de prática e pela idade — com o que falta para a próxima.'
    ],
    melhorias: [
      'Trocar de estilo aproveita parte da técnica (mais dentro da mesma família) e guarda a do estilo deixado: voltar devolve o que se tinha.',
      'O histórico da carreira mostra o estilo de cada temporada; os Caminhos de carreira têm um caminho por estilo, com o custo de trocar para ele.'
    ],
    correcoes: []
  },
  {
    versao: '26.1',
    data: '2026-11-18',
    titulo: 'A central "Onde fica cada coisa" e os caminhos de carreira',
    novidades: [
      'Caminhos de carreira (no Menu e em Carreira): cada esporte, jogo de e-sports, as pistas e 23 famílias de profissões — como começa, as formas de começar, as etapas, o que faz evoluir, o depois e onde você está (em andamento, ao seu alcance, mais adiante, já percorrido ou fora de alcance), com o botão que leva ao lugar certo.'
    ],
    melhorias: [
      '"Onde fica cada coisa" organizada por áreas da vida (pessoas, estudos, trabalho, esportes, hobbies, rotina, corpo, dinheiro, casa, vida pública, história): escolha a área e veja as ações, cada uma com o que se faz lá.',
      'A busca entende sinônimos, variações de escrita e um erro de digitação ("namorar", "Counter-Strike", "muay thai", "faculdadde") e encontra também os caminhos de carreira.',
      'Novas entradas: peneira e base, formação de atleta, e-sports, kart, depois de competir, videogame, o corpo e as capacidades.',
      'O Menu ficou mais largo, com a central no alto e as opções do jogo abaixo.'
    ],
    correcoes: []
  },
  {
    versao: '26',
    data: '2026-11-17',
    titulo: 'Corpo e capacidades, atletas em formação e caminhos profissionais',
    novidades: [
      'Guia de carreiras (Caminhos): cada esporte, cada jogo de e-sports e o automobilismo, do hobby ao profissional — como começa, as etapas, o que faz evoluir, onde se compete e o que vem depois. A etapa em que você está aparece marcada.',
      'Depois de competir: toda carreira esportiva e de e-sports tem para onde ir — treinador, auxiliar técnico, analista de desempenho, comentarista, gerente esportivo, professor, caster, técnico de equipe de e-sports e outras, conforme a modalidade e a trajetória.',
      'Capacidades físicas (força, velocidade, aceleração, resistência, agilidade, impulsão, equilíbrio, alcance): saem do corpo herdado, do que a vida fez dele e da idade, e pesam nos atributos físicos do esporte.'
    ],
    melhorias: [
      'Atributos esportivos completos por posição e função — técnicos, táticos, físicos e mentais — com o peso de cada um, de onde vem o valor e as limitações sérias para a posição, que a nota da temporada cobra.',
      'Na formação, a comissão separa capacidade atual, potencial (estimativa) e prontidão para o profissional; subir de categoria antes da idade e treinar com o elenco profissional são etapas próprias, antes do contrato.',
      'E-sports: cada jogo ganhou atributos próprios (controle de spray, construção, controle aéreo, conhecimento de mapas, repertório de campeões...).',
      'Criação de personagem: o corpo de nascença dividido entre herdado, tendência e facilidade, escolhido por degraus com nome, com o efeito de cada escolha e o que o corpo favorece aos 25 anos, sem treino e treinando.',
      'Hobbies dizem para onde podem levar (sem obrigar): o próximo passo real e o que pesa. O dinheiro por fora aparece como trabalho por conta, não como hobby. Quem joga videogame há anos pode ser chamado por um time amador.'
    ],
    correcoes: [
      'Um jovem que se destaca na base não ouve mais que "já tem o nível do contrato profissional" só pela técnica: idade, físico, experiência e maturidade contam, e o contrato só vem a partir dos 16 (aos 16, só para o excepcional).'
    ]
  },
  {
    versao: '25',
    data: '2026-11-17',
    titulo: 'Esportes, e-sports e formação de atletas',
    novidades: [
      'Carreira de e-sports em seis jogos (Counter-Strike, VALORANT, League of Legends, Rainbow Six Siege, Fortnite e Rocket League): do ranqueado ao mundial, com peneiras, equipes, contratos, temporadas e títulos — em Carreira · Esporte, arte e fé.',
      'Cada jogo tem os seus atributos e funções na equipe, e os circuitos têm os nomes reais da época; as equipes são do universo do jogo.',
      'A formação do atleta, ano a ano: as categorias, os jogos, a titularidade, a nota, a colocação, os títulos de base e a chegada ao profissional.'
    ],
    melhorias: [
      'Ficha do atleta nova em todas as modalidades: atributos por grupo, o valor do ano anterior marcado na régua, a evolução, os pontos fortes e as limitações.',
      'Vôlei, futsal, tênis, natação, atletismo e luta ganharam atributos próprios, que pesam na temporada e mudam com o treino e a idade.',
      'Futebol mais disputado: subir para a elite pede regularidade, os grandes clubes e as grandes ligas europeias pedem nome firmado, e os prêmios mundiais comparam a temporada com o mundo. Mercados alternativos abrem outras carreiras lá fora.',
      'A carteira de motorista é lembrada na hora certa (a idade, o veículo sem carteira), uma vez por motivo.',
      'O corpo em quatro partes: condição atual, evolução, objetivo e constituição — cada medida explicada.'
    ],
    correcoes: [
      'Mulheres não recebem mais o alistamento militar antes de 2025 (o alistamento feminino voluntário começou em 2025).',
      'Depois de uma transferência, as cenas do clube anterior não aparecem mais como se fossem do clube novo.',
      'O aviso de veículo parado na oficina diz qual é o veículo e só vale para o que é seu e está com você.',
      'Nas épocas históricas, as eleições existem nos anos certos (1988, 1990, 1992...) e a candidatura volta a ser possível.'
    ]
  },
  {
    versao: 'Eras modernas',
    data: '2026-11-16',
    titulo: 'Revisão das épocas modernas (anos 1990 a 2020)',
    novidades: [],
    melhorias: [
      'Vidas dos anos 2010 e 2020: o mercado de carros e motos passa a ter os modelos que já se vendiam no Brasil (Polo, Virtus, Compass, Creta, Tracker, Corolla Cross, PCX, NMax e outros), cada um a partir do ano em que chegou — em vez de surgirem todos de uma vez em 2026.',
      'Depois de 2025, uma vida que começou numa década passada vive o mundo de hoje por inteiro: a tecnologia que ainda existe fica ao alcance de todos, como numa vida que começa agora.',
      'Na escolha da época, "o que a sua infância atravessa" nunca lista um fato de antes do nascimento; quem nasce no fim da década vê os acontecimentos dos anos seguintes.'
    ],
    correcoes: [
      'Antes de julho de 2023, numa vida histórica, a rede de frases curtas se chama Twitter (no celular, no feed e no aplicativo).',
      'Antes do smartphone, os recados de amigos no celular de teclas não falam mais de vídeo, meme e foto de perfil.',
      'O painel "A época" depois de 2025 deixa de dizer que os valores aparecem na moeda do mês: daí em diante, são reais de hoje.'
    ]
  },
  {
    versao: '24',
    data: '2026-11-15',
    titulo: 'Um corpo que nasce, cresce e muda com a vida',
    novidades: [
      'Nascer: escolha o corpo de nascença antes de nascer — puxar dos pais (com variação), escolher as tendências (estrutura, onde o corpo acumula, facilidade para ganhar músculo, altura, pelos) ou ao acaso —, com a prévia aos 6, aos 16 e aos 30 com e sem treino. Não é o atributo Físico.',
      'O corpo muda aos poucos, ano a ano: academia, esporte, sedentarismo, alimentação, bebida, idade e saúde mexem na gordura e no músculo; parar de treinar também. As proporções de nascença não se editam mais na Aparência.',
      'Objetivos físicos (ganhar massa, definição, força, condicionamento, resistência, reduzir gordura, ganhar peso, desenvolver uma região) e a alimentação (equilibrada, comer mais, comer menos): direcionam a rotina, com a projeção de cinco anos — nada muda de uma vez.',
      'Aparência organizada por categorias: Corpo, Pele e marcas, Pelos, Cabelo e rosto, Piercings e joias, Roupas e estilo, Tatuagens. A categoria escolhida fica lembrada.',
      'Pelos do corpo em fios de verdade, que aparecem na puberdade; e os cuidados: aparar, raspar, cera e laser, por região.'
    ],
    melhorias: [
      'A gordura no desenho tem volume arredondado (cintura, barriga, quadril, coxas, braços), sem a ponta triangular; quem acumula na barriga, no quadril ou nos braços tem silhueta diferente. Crianças têm corpo de criança.',
      'Relógios, correntes, pulseiras, anéis e piercings que eram o mesmo desenho em cores diferentes ganharam construção própria (caixa, pulseira, luneta, elos, gargantilha, guias, pérolas, cabochão, solitário em garras, calibre); os pingentes aparecem também no corpo.'
    ],
    correcoes: [
      'Corpos mais volumosos não têm mais a forma triangular nas laterais da cintura.',
      'Pelos do corpo deixam de ser pontinhos: são fios na direção em que crescem, visíveis no nível "muitos".'
    ]
  },
  {
    versao: '23',
    data: '2026-11-15',
    titulo: 'Corpos diferentes, marcas da pele e joias com forma própria',
    novidades: [
      'Corpo e pele (Você · Aparência): doze proporções — ombros, estrutura, peito, cintura, barriga, quadril, braços, coxas, panturrilhas, comprimento das pernas, músculo — e treze formas de partida para ajustar depois.',
      'A figura usa a sua altura de verdade (a mesma que o esporte mede), e quem aparece no mundo tem corpo, altura e proporções próprias; filhos puxam os pais.',
      'Marcas da pele: pintas, pintas espalhadas, sardas, marca de nascença, manchas, cicatrizes (reta, curva, de cirurgia, de queimadura, de acne), estrias e covinhas — com lugar, lado, tamanho, posição, ângulo e intensidade. Muita gente não tem nenhuma.',
      'Pelos do corpo (de quase nenhum a muitos), nos antebraços, nas pernas e no peito à mostra.',
      'Brincos novos: argola grande fina, argola grossa, argolinha cravejada, geométrico, corrente passante, pendente longo, candelabro, bolinha, flor, argola com pérola, par assimétrico, barra, meia-lua e ear climber.',
      'Colar cubano, de pérolas, em camadas, longo com barra e cordão de couro; bracelete largo, pulseira de pérolas e de corrente dupla; anel largo, duplo e de pérola; e piercings novos na sobrancelha, no lábio e na medusa.'
    ],
    melhorias: [
      'Cada metal tem o seu acabamento no desenho: ouro polido, folheado acetinado, ouro branco e prata espelhados, aço escovado, titânio fosco.',
      'Na vitrine, brincos e piercings aparecem de perto (a orelha, o nariz, a boca); no provador, a lupa da joia ao lado.'
    ],
    correcoes: [
      'O provador mostrava "com a peça" e "como você está" em tamanhos diferentes (e a Aparência num terceiro): agora todas as figuras usam a mesma escala.'
    ]
  },
  {
    versao: 'Eras 2',
    data: '2026-11-15',
    titulo: 'Eras históricas: a época no salário, na loja, no partido, na roupa e na cidade',
    novidades: [
      'Nascer nos anos 1970: cruzeiro novo e cruzeiro, o tri no México, a TV em cores, a Ponte Rio–Niterói, o metrô de São Paulo, a Lei do Divórcio, a anistia e o fim da Arena e do MDB.',
      'Salários da época: cada profissão ganha o que se ganhava no ano (rendimento real da PNAD); perto do mínimo, bem menos que hoje nos anos 1990; com diploma, perto de hoje.',
      'Preços da época: roupa, móvel e eletrodoméstico custavam proporcionalmente mais; a comida do mercado, o aluguel, o plano de saúde e a escola seguem o preço relativo do ano (IPCA).',
      'A época (Você · No mundo) mostra quanto rende o salário: a cesta básica no salário mínimo, a renda média e o que custava mais ou menos que hoje.',
      'Partidos da época: só se filia a partido que existe no mês; quem está filiado acompanha a mudança de nome ou a fusão (PFL → DEM → União Brasil, PMDB → MDB).',
      'Moda de cada década: a calça boca de sino, a camisa de golão, o blazer de ombreira, o jeans cenoura, o fuseau, o moletom geométrico, a camiseta fluorescente, o jeans baggy, a baby look e o jeans de cintura baixa — à venda só no tempo deles. As pessoas desenhadas vestem a roupa de todo dia da década.',
      'Veículos de cada época também entre os importados, as picapes e SUVs grandes, as motos grandes e as bicicletas; os modelos de hoje só depois de lançados.',
      'O metrô e o trem urbano de cada capital chegam na data em que abriram; antes, o transporte é o de ônibus.',
      'A casa da época: a TV de tubo, o microcomputador, o computador bege, o três-em-um, o console de cartucho e o celular de antena desenhados como eram. Na rua, o orelhão e a luz amarela dos postes.',
      'A época (Você · No mundo) mostra quanto custam agora a calça jeans, a geladeira, o carro mais barato e o aluguel, na moeda do mês.',
      'Procurar emprego como se procurava: nos classificados do jornal, no site de empregos ou na rede profissional.',
      'A saúde e o dinheiro de cada época: o SUS, os genéricos, o SAMU; o talão de cheques, o caixa 24 horas, o cartão de débito, a maquininha.'
    ],
    melhorias: [
      'As cenas de decisão também falam do jeito da época (antes, só a Linha da Vida e as mensagens).',
      'A casa da época: a geladeira de uma porta, e os móveis e aparelhos de hoje só depois de chegarem às lojas.',
      'Antes do FIES, o Crédito Educativo. O casamento, o divórcio, a maioridade e a reeleição seguem a lei de cada ano.',
      'As pessoas da época usam, muitas vezes, o corte de cabelo que marcou a década.'
    ],
    correcoes: [
      'Os pais e as pessoas do mundo não têm mais profissão que ainda não existia (loja on-line em 1989).',
      'Sem UPA antes de 2008, sem grupo da turma no aplicativo antes do aplicativo, sem meme, podcast ou entrega por aplicativo antes do tempo.'
    ]
  },
  {
    versao: '22',
    data: '2026-11-14',
    titulo: 'A casa no lugar dela, a fazenda organizada, a vida pública e roupas que não são iguais',
    novidades: [
      'Propriedades rurais: a sede fica num quintal próprio, gramado e cercado, com jardim e árvores de sombra — fora da lavoura. O terreiro reúne o que a propriedade tem (galpão com as máquinas, silos, curral, estábulo, cocheiras, granja, aviário, terreiro de café, viveiro, estufas, placas solares), o carreador sai da porteira e entra nas glebas, e cada uso aparece como é: o pivô em círculo, o café em curvas de nível, a horta em canteiros, a floresta plantada em fileiras, os tanques em quadras, a pista oval do haras, a reserva de mata no fundo.',
      'A casa no lugar dela: vizinhos dos lados, postes, fiação, árvores da calçada e carros parados, conforme o bairro e a cidade (a periferia, o bairro de casas, o centro com prédios, o bairro nobre, o condomínio, a cidade pequena, a zona rural). O que a casa tem do lado de fora aparece no desenho: a garagem, a piscina com deck, a área de lazer com churrasqueira e pergolado, a quadra, a varanda — e no quintal o gazebo, a fonte, o playground, a cama elástica, as espreguiçadeiras.',
      'Sobre o imóvel (Dinheiro e lugares · Casa): tipo, onde fica, situação, área e terreno livre, quartos, banheiros e suítes, vagas, o que há do lado de fora, as melhorias feitas, quantos moram, conforto, conservação e custos fixos — e o valor estimado separado do dinheiro na conta e do patrimônio.',
      'Fama: a agenda pública. Os convites chegam pela sua trajetória — o programa de auditório, o talk show (depois de um auditório que deu certo), o podcast, a entrevista, o encontro com fãs, a sessão de autógrafos, a premiação (com uma conquista recente), a homenagem, a festa de gala, a campanha e o contrato de embaixador; e, pela origem do nome, a mesa-redonda e a coletiva do atleta, a apresentação especial e a rádio de quem canta, o festival de quem atua, o fórum e a inauguração do empresário, o debate e a cerimônia do político, a publi e o encontro com seguidores de quem vive das redes. Cada um diz quem convida, o que pede e o que pode trazer; o resultado é incerto e mexe no nome, na imagem, no cachê e na carreira. Em "Na imprensa e nas ruas", o que se disse do seu nome no ano.',
      'Guarda-roupa: as peças lisas deixaram de ser a mesma peça em outra cor — tecido leve, médio, encorpado, técnico ou canelado; comprimento cropped ou longline; gola de ribana larga ou estreita; manga raglan; recortes laterais; carcela de botões; bolso no peito; barra de costura dupla; alças finas ou nadador. Sete básicas novas (oversized, algodão pima, henley, com bolso, manga longa, raglan de beisebol, regata de alcinha). A marca aparece no desenho: o premium e o luxo têm pesponto de contraste e etiqueta, e caem mais justos.',
      'Provador: experimente várias peças — uma de cada parte monta a combinação; duas da mesma parte aparecem lado a lado, com a construção de cada uma em palavras. Os looks salvos ganham ocasião (casual, trabalho, formal, esporte, festa, noite, casa) e avisam quando uma peça não é mais sua.',
      'Loja de móveis e decoração por ambiente: sala de estar, quarto, cozinha e jantar, banheiro, iluminação, decoração, closet e organização, escritório, área externa e jardim, piscina e lazer, lavanderia e serviço, garagem e oficina — com o tipo de móvel dentro de cada um e a ordem por qualidade. "Ver no cômodo" mostra a peça (com a marca e a cor escolhidas) no cômodo de verdade, e diz quando ela não cabe.'
    ],
    melhorias: [
      'As peças que eram idênticas no desenho ficaram diferentes: o terno de vicunha é trespassado, com lapela de bico e lenço; a polo premium tem bordado e friso; a bomber tem ribana e bolso na manga; a jaqueta de corrida, as faixas; o jeans de denim japonês, a barra dobrada.'
    ],
    correcoes: [
      'Na propriedade rural, a casa-sede não aparece mais desenhada em cima da plantação.',
      'A casa de dois quartos mostra a garagem que já tinha na planta.'
    ]
  },
  {
    versao: '21',
    data: '2026-11-14',
    titulo: 'O que veio do roubo, a garagem completa e o reconhecimento de perto',
    novidades: [
      'Submundo: o serviço que dá certo diz o que rendeu — dinheiro em espécie (no saldo) e bens de verdade: celulares, notebooks, joias, relógios, bolsas e roupas de grife, obras de arte, colecionáveis, cargas e veículos. Em "O que veio dos serviços", cada bem tem o que faz sentido para ele: guardar, usar (joia, relógio, bolsa e roupa vão para a Aparência), vender ou se livrar.',
      'Mercado paralelo: o receptador do bairro, a loja de usados, o comprador de ouro, o desmanche e o colecionador que não pergunta — cada um compra coisas diferentes, paga diferente e arrisca diferente. O nome no meio abre os melhores. A venda pode dar errado; o celular ligado e o carro sem documento podem ser achados; o processo traz a busca — e a investigação segue o caminho de sempre.',
      'Garagem: utilitários e vans, jipes e off-road, picapes grandes e esportivas (RAM, Silverado, Raptor), hipercarros (Bugatti, Koenigsegg, Pagani, Rimac, Aston Martin Valkyrie) e carros de competição (rali, Stock Car, Porsche 911 GT3 R e um monoposto de Fórmula 1). Carro de corrida não vai para a rua: usa-se no dia de pista, com equipe, autódromo e o risco de uma rodada.',
      'Guarda-roupa: 45 peças novas com desenho próprio — camisas, blusas, calças, saias, shorts, vestidos, smoking, macacão de piloto, pijama cirúrgico, quimono, jaleco, jaquetas e casacos, tênis, botas, relógios e bolsas, do básico à alta-costura.',
      'Os números do seu ofício (Trabalho · Minha carreira): cada profissão conta o que é dela — pacientes e plantões, audiências, obras, pratos servidos, quilômetros, ocorrências, safras —, e os números redondos viram lembrança.',
      'Reconhecido de perto: a médica de vinte anos na cidade, o padeiro do bairro, a professora que deu aula para metade da cidade passam a ser conhecidos onde vivem — sem virar celebridade. A rádio comunitária, a escola, a câmara e o jornal da cidade reagem sozinhos. Em Você, as formas de reconhecimento lado a lado: fama, prestígio no ofício, reconhecimento local, influência e imagem.'
    ],
    melhorias: [
      'Mensagens: a sua resposta é a da conversa e da pessoa (a mãe é "mãe", a avó é "a senhora", a criança responde como criança); as notícias dizem o que aconteceu (mudar para um lugar menor não é "casa nova"); quem perdeu o emprego desabafa como quem perdeu o emprego; só comenta um feito seu quem tinha como saber dele; o aniversário da irmã de dez anos não tem fala de mãe.',
      'Pede atenção mostra situações, não mensagens: o convite fica no celular; a queixa de distância some quando vocês já voltaram a se falar; quem aparece para apoiar diz o motivo; o aperto do ano passado vira "continua sem emprego".'
    ],
    correcoes: [
      'Bolsas, mochilas, pochetes e clutches compradas aparecem na Aparência (dá para levar, trocar e guardar).',
      'Fachadas: o muro é desenhado na frente de tudo o que está atrás dele — palmeiras, luzes do caminho e arbustos não aparecem mais pintados por cima; a mansão tropical tem uma palmeira só, fora da piscina; no sítio, as palmeiras não atravessam a torre da caixa-d\'água.',
      'A resposta romântica ("gosto de você como amiga") não aparece mais em convite de irmão ou de amigo.'
    ]
  },
  {
    versao: '20',
    data: '2026-11-14',
    titulo: 'Das pistas aos clubes: automobilismo, clubes à venda e joias',
    novidades: [
      'Automobilismo: comece no kart (a partir dos 7) e suba pelas categorias — monopostos de entrada, Fórmula 4, Fórmula Regional, Fórmula 3, Fórmula 2 e Fórmula 1. Cada temporada é corrida a corrida contra um grid inteiro: pilotagem, consistência, adaptação aos circuitos, preparo físico, experiência, cabeça sob pressão e o carro da equipe. Pontos de Superlicença (40 em três anos) e 18 anos para a F1, como manda a FIA.',
      'O dinheiro das pistas: cada categoria custa uma temporada — a família, um patrocinador ou a academia de pilotos de uma equipe pagam; sem orçamento, não há temporada. Na F1, o contrato e o salário; resultado ruim perde a vaga. Acidentes, rivais, companheiros de equipe, fama e a temporada longe de casa.',
      'Clubes à venda: todo clube em que se pode jogar pode ser comprado (Patrimônio · Empresas). Preço pela divisão, pelo porte, pela forma e pelas dívidas; à vista ou financiado. Elenco, mercado de transferências, renovações, categorias de base, estádio, centro de treinamento, objetivo da temporada, aportes e dividendos — na mesma liga, com a mesma tabela de sempre.',
      'Celular: cada rede é um aplicativo próprio — Instagram, TikTok, YouTube, X e Facebook (e Twitch e OnlyFans para quem tem conta) —, com o feed de quem você conhece naquela rede, o botão de criar sempre no alto e a publicação em um toque. Perfil, notificações, Em alta (no X), o canal (no YouTube) e as configurações da conta ficam dentro de cada app.',
      'Joias de usar: 94 peças (correntes, gargantilhas, pingentes, colares de pedra, brincos e argolas, pulseiras e braceletes, anéis, alianças e tornozeleiras) em ouro amarelo, branco e rosé, prata, aço, platina, titânio, com diamante, rubi, esmeralda, safira, ametista, pérola e mais. A peça comprada aparece no corpo, no lugar certo.'
    ],
    melhorias: [
      'Cômodos: o vaso sanitário nas medidas reais, as mesas de cabeceira do tamanho certo ao lado da cama, e a geladeira, o guarda-roupa, a estante, o box, a pia, o fogão, o fliperama, a luminária de pé e outros com a altura de catálogo.',
      'Vícios: os efeitos chegam também aos estudos e às amizades.'
    ],
    correcoes: [
      'Nenhum vício começa nem se desenvolve antes dos 14 anos — e quem continua a vida de alguém que morreu não herda os vícios dele.'
    ]
  },
  {
    versao: '19',
    data: '2026-11-13',
    titulo: 'Pessoas com vida própria e a VIDA Conectada',
    novidades: [
      'As pessoas da sua vida vivem mesmo quando você não olha: amigos, irmãos, primos, ex e colegas trabalham, guardam ou se endividam, compram o carro e o apartamento, abrem (e fecham) negócios, namoram, casam, se separam, voltam, têm filhos, mudam de cidade — cada um pelo seu jeito e pelo momento da vida.',
      'Quem importa também se conhece entre si: amizades do mesmo grupo, brigas, pazes — e a ficha de cada um mostra.',
      'Celular · Rede: o feed com as publicações de quem está na sua vida (texto, foto, álbum, vídeo curto, story), na rede de cada um, com curtidas, comentários e quem comentou. Curtir, comentar no tom que você escolher, compartilhar, puxar conversa pela publicação (vai para Mensagens) e abrir o perfil da pessoa, com as conexões que ela mostra.',
      'Mega da Virada: o concurso especial do fim do ano, com o prêmio que não acumula (sem sena, vai para a quina).',
      'Haras: cobrir as éguas com garanhões da casa ou de fora; os potros nascem com a linhagem dos pais e o acaso deles.',
      'Campo: CAR, georreferenciamento, outorga de água e o crédito de custeio do Plano Safra (Pronaf, Pronamp, demais), com a fiscalização ambiental e as ações de divisa pela Justiça. Empresas do campo: agroindústria e laticínio, que compram da sua própria terra.'
    ],
    melhorias: [
      'O placar de cada jogo da rodada das apostas e da Loteca é o mesmo jogo da tabela do campeonato.',
      'Salão, cozinha, obra, elétrica, estrada e balcão ganharam áreas, desafios e a saída por conta própria.'
    ],
    correcoes: [
      'O amigo que se casava não tinha com quem: agora a parceria tem nome, e a história continua.'
    ]
  },
  {
    versao: 'Eras (protótipo)',
    data: '2026-11-13',
    titulo: 'Eras históricas: nascer no Brasil de outra década',
    novidades: [
      'Nascer · "Quando você nasce": hoje (o VIDA de sempre) ou um ano entre 1980 e 2025, no Brasil. A vida segue o calendário: quem nasce em 1984 é criança nos anos 80, adolescente nos 90, adulto nos 2000 — e continua até hoje e além.',
      'A moeda de cada mês: cruzeiro, cruzado, cruzado novo, cruzeiro, cruzeiro real e real, com os preços pela inflação oficial (IPCA). Trocar de moeda corta os zeros, não o seu dinheiro. O Plano Collor retém o que passa de NCz$ 50 mil.',
      'O aparelho da época: o telefone de casa (recados e cartas), o celular de teclas (torpedos) e, só quando chega, o smartphone. Rede social, aplicativo de namoro, Pix e e-mail só existem a partir do ano em que chegaram ao Brasil.',
      'Os acontecimentos reais do Brasil, com data e fonte — das Diretas Já à COP30 —, lembrados conforme a sua idade e o seu estado. As lojas, os carros, as profissões e os estudos de cada ano.',
      'Você · No mundo · "A época": a presidência, a moeda, o salário mínimo, a inflação e a tecnologia do ano. Na Biografia, a marca de cada década e o fio "A época".'
    ],
    melhorias: [
      'Os carros e as motos de cada época têm desenho próprio na garagem, pelas medidas de cada modelo.',
      'O texto da vida fala do jeito da época: telefone, carta, depósito, vestibular — antes de existirem o celular, o e-mail, o Pix e o Enem.'
    ],
    correcoes: [
      'A vida contemporânea não muda: as épocas só valem para quem escolhe nascer nelas.'
    ]
  },
  {
    versao: '18',
    data: '2026-11-13',
    titulo: 'Vida rural, apostas e loterias',
    novidades: [
      'Dinheiro e lugares · Campo: sítio, chácara, fazenda agrícola, de gado ou de café, haras, floresta plantada e piscicultura — cada uma com área, reserva legal, solo, água e vocação. Comprar à vista ou com crédito rural, arrendar de alguém, arrendar a sua, expandir, reduzir, morar nela ou guardar como investimento.',
      'Lavoura em talhões com o calendário de plantio e colheita: soja (com a safrinha de milho), milho, arroz, feijão, algodão, cana, café, trigo, mandioca, pomar, hortaliças, cacau, açaí, uva, eucalipto e pínus. O clima da região, as pragas, a rotação, o orgânico certificado, a irrigação e a tecnologia mudam a safra.',
      'Rebanhos: gado de corte e de leite, cavalos, ovelhas, cabras, porcos, galinhas, frangos, tilápia e tambaqui — genética, sanidade, alimentação, crias, perdas, vendas. Galpão, silo, estufa, pivô, curral, ordenha, cocheiras, aviário, tanques, poço, represa, energia solar e máquinas.',
      'A terra da família: quem vem do campo tem um sítio (ou uma fazenda) na família, que passa adiante na herança; quem herda decide continuar, pôr um gerente, arrendar, vender ou guardar.',
      'Festas do campo: festa junina, exposição agropecuária, rodeio, cavalgada, vaquejada, provas crioulas, feira do produtor — e temporadas na propriedade.',
      'Loterias da Caixa com as regras de cada uma: Mega-Sena, Lotofácil, Quina, Lotomania, Dupla Sena e Loteca. Volante, surpresinha, apostas com mais dezenas, bolão da lotérica e bolão com os amigos; concursos numerados, rateio por faixa, acúmulo.',
      'Apostas esportivas na rodada do futebol simulado (vencedor, placar, gols) e na temporada (campeão, G4, rebaixamento, copa); turfe nos hipódromos, com os cavalos do seu haras correndo; bingo; histórico de tudo. Um prêmio grande muda a vida — e traz pedidos, convites e escolhas.'
    ],
    melhorias: [
      'O limite do ano, a autoexclusão e o acompanhamento do jogo que vira problema valem para todas as apostas.'
    ],
    correcoes: [
      'No Brasil, cassino e caça-níquel deixaram de aparecer como legais (são proibidos por lei); fora do país, onde a lei permite, a mesa abre.'
    ]
  },
  {
    versao: '17',
    data: '2026-11-12',
    titulo: 'Imersão, personalização, lojas e mundo vivo',
    novidades: [
      'Mapas mostra a sua cidade num mapa ilustrado: o porte, o mar ou o rio, a economia da cidade (o porto, o centro histórico, o distrito industrial, o campus), os tipos de bairro e onde você mora, o trabalho, o estudo e o comércio.',
      'Mensagens com vida: desabafos, brincadeiras, paqueras, favores, cobranças, mágoas, comemorações do que aconteceu com você, o seu aniversário, a fama vista pelos amigos, o trabalho em comum, a família e os filhos — cada pessoa no seu jeito de falar. As respostas têm tons diferentes e consequências diferentes, e algumas conversas voltam depois.',
      'Tatuagens no rosto (testa, têmporas, canto do olho, bochechas, nariz, queixo, sobrancelha) e um catálogo novo da rua, da periferia e da tradição de cadeia, com os significados ditos com cuidado.',
      'Cirurgias do corpo e mais: bariátrica (o corpo muda aos poucos, com suplementos para a vida toda), lipoaspiração, abdominoplastia, mamoplastia e prótese, bichectomia, mentoplastia, harmonização, botox, septoplastia e cirurgia refrativa — com recuperação, repouso, riscos e resultados que nem sempre agradam.',
      'Bonés e chapéus novos (trucker, dad hat, grife, viseira, bucket, fedora, boina, gorro com pompom, touca de cetim, aba larga), óculos, relógios, joias e bolsas (transversal, sacola, mochila, pochete, de mão).'
    ],
    melhorias: [
      'No máximo quatro mensagens por ano no celular, somando tudo: menos mensagens, mais significado.',
      'Móveis com função: o sofá da sala, a cama de cada quarto, a geladeira da cozinha. Comprar outro modelo oferece trocar (o antigo vai para o depósito); a segunda cama vai para o segundo quarto.',
      'O guarda-roupa virou uma grade de peças; Pessoas ganhou a constelação do seu círculo; Semana, a semana em tiras; História, a fita da vida.',
      'As lojas falam a mesma língua: o estado de cada produto (é seu, em uso) no mesmo canto, a cor de cada loja na vitrine, e os tecidos com textura (o jeans, o tricô, o linho, o couro, a seda).',
      'A clínica separa rosto, corpo e procedimentos funcionais, com a prévia do corpo inteiro.'
    ],
    correcoes: [
      'O app Rede não mostra mais um segundo celular dentro do celular.',
      'Preso, o celular fica retido: nenhum aplicativo, só o telefone da unidade para a família e a parceria.',
      'Pai e mãe casados não arranjam mais namorado; quem se separou ou ficou viúvo espera um tempo antes de um romance novo.',
      'O boné não fica mais atravessado pelo coque.'
    ]
  },
  {
    versao: '16.1',
    data: '2026-11-11',
    titulo: 'Profissões por dentro e telas novas',
    novidades: [
      'Engenharia, enfermagem, contabilidade, jornalismo e psicologia por dentro: a obra do ano e o padrão de execução (com o risco que fica guardado), a escala de plantão e o cansaço que acumula, a carteira de clientes e os prazos fiscais, as pautas e a credibilidade, os pacientes que seguem de um ano para o outro até a alta.'
    ],
    melhorias: [
      'Você virou um perfil: o retrato, a ficha (dinheiro, o que é seu, a cidade) e os números da vida social numa peça só.',
      'A fama ganhou a sua capa de revista, com a manchete do momento.',
      'Compras mostra a fachada de cada segmento; a garagem virou showroom; a casa aparece sobre a planta.',
      'Viagens com passaporte e carimbos dos países visitados; Estudos com a carteirinha de estudante; o atleta com o placar da carreira também em Esporte, arte e fé.',
      'Em Vida, as abas ganharam ícones e ficam à mão enquanto você rola (no computador).'
    ],
    correcoes: ['Em Vida, a cabeça da área (onde mora, o dinheiro, o que é seu) não se repete mais inteira em cada seção: dentro de Compras, Patrimônio, Viagens e as outras, vira uma faixa curta.']
  },
  {
    versao: '16',
    data: '2026-11-11',
    titulo: 'Aprofundamento e imersão',
    novidades: [
      'Advocacia, docência e tecnologia por dentro: os processos que chegam ao escritório (pegar o caso, buscar acordo ou ir a julgamento, preparar a fundo, recorrer), as turmas do ano e a sua forma de dar aula, o aluno que precisa de você, o projeto da escola, o projeto de software com o ritmo que você escolhe, a dívida técnica e os incidentes em produção.',
      'Vida religiosa: caminhos próprios de cada tradição — o sacerdócio católico (do seminário ao conclave), o diaconato permanente, a vida consagrada, o ministério evangélico e o protestante, o candomblé (com as obrigações, ogãs e equedes), a umbanda, o trabalho espírita, o rabinato, a liderança da mesquita e o ensino islâmico, a vida monástica budista.',
      'Na vida religiosa, a comunidade é sua responsabilidade: formação, reconhecimento, união, influência, o caixa da comunidade, projetos comunitários e as questões difíceis de cada ano.',
      'Mensagens: escreva para quem quiser (perguntar como está, dizer que sente falta, chamar para um café, pedir desculpas, oferecer apoio) — e o histórico das conversas fica guardado, com dia e hora.'
    ],
    melhorias: [
      'O aplicativo de namoro funciona mesmo para quem está num relacionamento. O que você faz nele pode — ou não — ser descoberto, e a reação depende de quem é a sua parceria e de como vocês estão.',
      'Pede atenção, em Pessoas, diz o que está acontecendo em cada relação e por quê, sem repetir as mensagens.',
      'Mais móveis com volume de verdade: camas, sofás, poltronas, a mesa de bilhar, as poltronas de cinema, a área gourmet.',
      'Os carros ganharam soleira, para-lamas com brilho, borracha nos vidros e tampa do combustível.'
    ],
    correcoes: [
      'As palmeiras das fachadas não atravessam mais o telhado nem a parede, e crescem na proporção certa.',
      'As luzes de fora da casa (arandelas, balizadores, espetos) acendem como luz, no lugar certo — não mais como triângulos amarelos na parede.'
    ]
  },
  {
    versao: '15',
    data: '2026-11-10',
    titulo: 'Imersão, mundo vivo e interfaces',
    novidades: [
      'O celular: um aparelho de verdade no topo da tela, com notificações e aplicativos — Mensagens, Namoro, Rede, Notícias, Agenda, Mapas, Banco, E-mail e, para quem é conhecido, Fama.',
      'O aplicativo de namoro: perfis com foto, idade, profissão, distância e interesses; curtir ou passar; o match só vem quando é recíproco; depois, conversa e encontro.',
      'As pessoas tomam a iniciativa: amigos convidam para programas, a família conta novidades, a parceria sugere um tempo a dois, colegas antigos e ex reaparecem, contatos oferecem trabalho.',
      'A vida acontece durante o ano: conforme você faz as coisas, chegam mensagens novas — e sair, viajar, comprar ou ir a um programa pode pôr alguém conhecido no seu caminho.',
      'A fama com consequências: fãs pedem foto, eventos e festas fechadas convidam, pessoas famosas puxam conversa (e podem virar amizade ou romance), a imprensa pergunta sobre o seu relacionamento.',
      'O jornal do ano: economia, política, esportes, mundo, gente conhecida — e você, quando o seu nome é notícia.',
      'Interromper uma gravidez segue a lei de onde se vive: legal a pedido em alguns países, só em casos previstos em outros, proibido em outros — e, nos Estados Unidos, depende do estado.',
      'Cenas novas na infância, na adolescência e na velhice, e cenas que voltam à sua história: a carta escrita aos onze anos, uma foto antiga, o colega de escola que ficou famoso, a volta à cidade onde você cresceu.'
    ],
    melhorias: [
      'Você ganhou um perfil: amigos, família, seguidores, estado civil, fama e objetivos, cada um levando à sua tela.',
      'Pessoas mostram quando foi a última conversa com cada um, e quem é famoso.',
      'Carreira · Trabalho abre com o crachá da sua carreira: o clube, a posição e os números do atleta; a especialidade do médico; as empresas; o partido e o mandato; os trabalhos do artista.',
      'O Submundo organizado em grupos (você no meio, o que se faz, gente e poder, a lei), cada parte dizendo o que tem.',
      'Conhecidos podem ficar famosos — e isso aparece na vida deles, na rede e no jornal.',
      'Rodas com profundidade (flanco, aro, disco de freio) e faróis com lente nos desenhos dos veículos.'
    ],
    correcoes: [
      'Natação, atletismo, lutas e outras modalidades não falam mais de bola, chuteira ou gramado.',
      'A aba de redes na Semana passou a se chamar Redes sociais (o celular agora é o aparelho).'
    ]
  },
  {
    versao: '14',
    data: '2026-11-09',
    titulo: 'Expansão e aprofundamento',
    novidades: [
      'Objetivos pessoais em Você: escolha metas de vida, acompanhe o progresso medido do que acontece de verdade, mude ou deixe de lado.',
      'Mandatos com medidas concretas: leis, reformas, investimentos, impostos e programas que pesam nas contas e mudam a vida da cidade por anos — e deixam legado.',
      'Viagens de negócios, culturais, a eventos internacionais, a lugares conhecidos e de luxo, com os países que você já conheceu.',
      'Reconhecimento profissional: prêmios, congressos, feiras, palestras e entrevistas conforme a sua área.',
      'Restaurantes especiais, cozinhas de outros países, degustações, festivais, galas, leilões, desfiles e premiações — do simples ao exclusivo.',
      'O mundo muda com as décadas: crises, avanços, desastres, pandemias e profissões que surgem e somem, com efeito no trabalho, nas empresas e nas viagens.',
      'Processos na Justiça fora do crime: trabalhistas, de contrato, de consumidor, indenizações e multas, com advogado, acordo e recurso.',
      'Crença e espiritualidade: ter ou não uma religião, praticar, celebrar as datas e mudar ao longo da vida.',
      'Dependências tratadas com cuidado: o uso que vira problema, os limites, o pedido de ajuda, o tratamento, a recuperação e as recaídas.',
      'Futsal como modalidade própria, com posições e goleiro-linha; e handebol, pedal, skate, surfe e tênis de mesa como prática.',
      'Riscos na sobrancelha, desenhos de sobrancelha, pintas e cílios em Você → Aparência.',
      'Imóveis vazios, semimobiliados, mobiliados e de luxo para alugar ou comprar; conjuntos de móveis por cômodo e estilo.',
      'Mais 67 municípios brasileiros, Igarassu (PE) entre eles, cada um com o que a cidade faz.'
    ],
    melhorias: [
      'A casa por fora agora é um conjunto em 2.5D: volume, sombra, garagem junto da casa, calçada, muro, jardim e estilos distintos.',
      'A loja de móveis agrupa por tipo de móvel, mostra o espaço que cada peça ocupa e se cabe no cômodo, com prévia — o que não cabe vai para o depósito.',
      'Piercings inteiramente no painel de Aparência: o furo, as joias que cabem, o preço, comprar, usar e tirar.',
      'Os números das empresas organizados por grupo, com a participação e a valorização em destaque.',
      'Trocar de partido tem permanência mínima e justa causa (expulsão, fusão, perseguição).'
    ],
    correcoes: [
      'A candidatura à Presidência de Portugal agora existe: eleição em data própria, candidatura de cidadãos, e o Presidente que não governa.',
      'Empresas compradas e revendidas não dão mais lucro artificial: o preço sai do lucro de verdade, com desconto por risco, juventude e participação minoritária.',
      'Morar numa cidade pequena não fecha portas de carreira: a vaga é mais rara, não proibida.'
    ]
  },
  {
    versao: '13',
    data: '2026-11-07',
    titulo: 'Fama que muda a vida, empresas que escolhem o que fazem, decisões com resultado na hora e um visual novo para casa, veículos e aparência',
    novidades: [
      'Fama: quem ficou conhecido ganha uma parte própria em Você, com o tamanho do nome, até onde ele chega, por que conhecem você (esporte, arte, música, negócios, política, internet, um feito ou uma polêmica), a imagem pública (admiração e rejeição) e o que a fama traz e cobra. O mundo reage na medida do nome: campanhas e patrocínios, convites, palestras, gente querendo conhecer você — e paparazzi, boatos e vaias. Para quem não é conhecido, nada disso aparece.',
      'O passado volta: um título que completa anos redondos, uma polêmica antiga, um negócio que fechou, um emprego que você deixou, um amigo ou rival de antes — só o que de fato aconteceu na sua vida, com as pessoas que você conheceu.',
      'Empresas escolhem o que produzir: cada ramo tem os seus produtos (salgadinhos, cereais e chocolates; SUVs, sedãs, esportivos e elétricos; smartphones e software; satélites e foguetes; pratos e cardápios...), cada um com investimento, prazo, público, concorrência, margem e risco. Dá para lançar, abrir uma linha nova para ele, melhorar, investir em qualidade, reposicionar, mudar o preço e descontinuar — e o resultado aparece no faturamento, no lucro, na reputação, na fatia de mercado e no valor da empresa.',
      'Piercings em Você → Aparência: veja cada furo de perto (orelha, nariz, sobrancelha, boca, umbigo), experimente as joias que você já tem antes de usar, troque ou tire. Furos novos (segundo lóbulo, concha, daith, industrial, ponte, medusa...) e muitas joias novas em ouro, prata, aço, titânio e pedras.',
      'Mais 11 cortes de cabelo, 8 barbas, mechas e ombré, novas cores e maquiagem (delineado, sombra, batom e blush), com prévia do rosto e do corpo inteiro, de frente e de costas, ao lado de como você está hoje.',
      'Mais 255 desenhos de tatuagem: cultura pop de videogames, livros, séries, filmes, animações, quadrinhos e lendas (106 obras) — agora com 81 personagens desenhados de verdade (Sherlock Holmes, Drácula, Nosferatu, Alice, Dorothy e o Homem de Lata, Peter Pan, Pinóquio, Emília e o Visconde, Saci, Curupira, Iara, Popeye de 1929, Dom Quixote, Medusa e muitos outros) —, e novos geométricos, minimalistas, fine line, blackwork, old school, oriental, tribal, criaturas, céu e espaço e bichos do Brasil. A busca entende várias palavras e o filtro de obra separa por tipo.'
    ],
    melhorias: [
      'Uma decisão de cada vez: depois de escolher, o resultado aparece na hora (o que você escolheu, a conta antes e depois, o que mudou e o que esperar), e só então vem a próxima — já levando em conta o que acabou de acontecer. Dá para deixar as que podem esperar para depois.',
      'As ações de Carreira viraram botões de verdade, agrupadas pelo que fazem (na política: mandato, campanha, partido, relações, exposição, estratégia), com o motivo à vista quando algo não está ao alcance.',
      'A gestão da empresa ficou mais clara: as decisões estão em abas, a opção escolhida aparece marcada, o que não dá para fazer diz por quê, e cada decisão deixa registrado o que custou, o que mudou e, no fim do ano, o que aconteceu.',
      'Móveis com volume: tampo, laterais e profundidade — a penteadeira, cômodas, aparadores, escrivaninhas, armários e bancadas deixaram de parecer recortes de papel quando ficam de lado.',
      'Carros e motos redesenhados pelas medidas reais de cada modelo: um 911, um Huracán, um Fusca, um sedã, um SUV e uma picape têm formas próprias, com faróis, lanternas, rodas e para-choques de cada um. Suspensão, motor preparado, escape e baú aparecem no desenho; na garagem, os veículos ficam em escala e dá para ver cada um de perto.',
      'Nomes de empresas, marcas e concorrentes muito mais variados, sem repetir nem confundir no mesmo contexto.'
    ],
    correcoes: [
      'Ao decidir várias coisas no mesmo ano, só o último resultado aparecia — agora cada um aparece antes da próxima decisão.',
      'Uma empresa podia comprar uma concorrente com o mesmo nome dela; agora fica claro quem comprou quem.',
      'O veículo comprado às vezes aparecia diferente na garagem (e o presente pedido por um filho chegava como outro modelo).',
      'Móveis encostados na parede lateral apareciam espelhados; na cozinha estreita, a bancada ficava baixa e o micro-ondas flutuava; a escrivaninha mostrava duas cadeiras.',
      'As ações de governo de quem ocupa a Presidência apareciam em Trabalho.',
      'Os diamantes em ouro branco eram desenhados em ouro amarelo.'
    ]
  },
  {
    versao: '12.9.1',
    data: '2026-11-07',
    titulo: 'Colégio Eleitoral nos EUA, as cidades das universidades no mapa e motos clássicas',
    novidades: [
      'Motos clássicas: Triumph Bonneville, Norton Commando, Vincent Black Shadow, Ducati 750 SS, BMW R 90 S, Honda CB750, Kawasaki Z1, Harley-Davidson Knucklehead, Indian Chief e mais — na garagem do colecionador, sem depreciar pela idade, com raridade pela produção de verdade e uma coleção própria. Filete no tanque, banco de couro e rodas raiadas aparecem no desenho.',
      'As cidades dos campi que faltavam entraram no mapa (São Carlos, Limeira, Botucatu, Araraquara, Franca, Macaé, Toledo, Camaçari, Betim, Poços de Caldas e outras): dá para morar, trabalhar e estudar nelas, e todos os campi das universidades reais podem ser escolhidos.'
    ],
    melhorias: [
      'O painel político dos EUA explica as regras do Colégio Eleitoral, e o histórico de candidaturas mostra os delegados, os estados ganhos e o voto popular.',
      'As cidades novas aparecem na escolha de onde nascer e na mudança de cidade.'
    ],
    correcoes: [
      'O número de fabricados na raridade de um veículo de coleção aparece com o milhar certo (10.594, não 10,594).',
      'A eleição para presidente dos EUA agora se decide no Colégio Eleitoral: cada estado dá os seus delegados a quem vence nele (Maine e Nebraska dividem por distrito), e é preciso 270 de 538. Dá para ter mais votos no país e perder — e, sem maioria, a Câmara decide.'
    ]
  },
  {
    versao: '12.9',
    data: '2026-11-06',
    titulo: 'Uma vida maior: empresas que você comanda, fortunas que mudam de verdade, faculdades reais, política mais longe, identidade e vida social',
    novidades: [
      'Empresas de todos os portes: além dos negócios de sempre, dá para fundar ou comprar empresa de tecnologia, construtora, indústria, montadora, banco, companhia aérea, aeroespacial, semicondutores, energia e infraestrutura — cada uma com capital próprio, projetos que levam anos para dar retorno, riscos e alavancas diferentes. Só aparece o que você consegue bancar.',
      'Gestão de verdade: cada empresa tem um painel com faturamento, custos, lucro, caixa, reputação, valor e os motivos do ano (o que foi escolha sua e o que foi acaso). Você define preço, marketing, qualidade, produção, expansão e pesquisa; contrata ou troca a diretoria (conservadora, agressiva, inovadora...) e decide se toca a empresa ou delega.',
      'O dinheiro pesa conforme o tamanho da fortuna: o patrimônio separa o que está na conta, o que está em bens e empresas e o que se deve. Uma grande perda pode obrigar a vender bens às pressas ou virar dívida — e dá para quebrar e se reerguer. Quem é rico aposta alto e perde de verdade; cada faixa de vida tem seus próprios acontecimentos.',
      'Faculdades e universidades reais do Brasil (USP, Unicamp, Unesp, UFRJ, UFMG, UnB, UFRGS, PUCs, FGV, Mackenzie, Insper, ESPM e outras), com os cursos de cada campus e o processo seletivo de cada uma — Fuvest, Comvest, Vunesp, PAS, SISU, vestibular próprio — com as fases e a nota de cada uma.',
      'A vida acadêmica por semestre: notas, exame final, dependência nas férias, cancelamento por reprovações (com aviso antes), trancamento, troca de curso (transferência interna ou novo processo), o turno na sua agenda. Novos cursos técnicos ligados a vagas de verdade.',
      'A política vai mais longe: a disputa nacional tem convenção, vice, adversários, debate, pesquisa e segundo turno onde existe — e o mandato tem economia, Congresso, reformas, crises, relações internacionais e legado, com as regras de cada país. O governo do estado ganhou problemas próprios.',
      'Piercings: nariz, septo, sobrancelha, lábio, helix, tragus e umbigo, com joias de aço, titânio, prata, ouro e pedras — no provador antes de comprar, trocando a joia de cada furo.',
      'Mais 168 desenhos de tatuagem: cultura pop (inspirados em dezenas de animes, séries e filmes), bichos, natureza e estilos novos (aquarela, pontilhismo, sketch, neotradicional, surrealista...), com filtros por tema, obra e busca no estúdio.',
      'Looks com nome: guarde o que está usando (casual, trabalho, festa...) e vista de novo com um toque.',
      'Receber gente e sair junto: jantar, festa, churrasco, festa na piscina, cinema em casa, noite de jogos, bar, cinema — você escolhe quem vai e o jeito (do dia a dia, caprichado, com buffet). A casa decide o que dá e quantos cabem; quem estava de mal pode fazer as pazes (ou não).',
      'Presentes por ocasião (aniversário, Natal, bodas, Dia das Mães e dos Pais, Dia dos Namorados) e um calendário do ano com os aniversários de quem importa, os feriados, a eleição e o que já aconteceu.',
      'Instrumentos de verdade: escolha qual aprender, veja o progresso em cada um (sem perder o que aprendeu ao trocar). Foto, desenho, pintura, cozinha e plantas ganham marcos — e alguns rendem.',
      'Mais veículos (motos, clássicos, esportivos, luxo e edições limitadas) e uma garagem para ver a coleção. Pintura metálica, perolizada, acetinada ou fosca, rodas, teto e faixas aparecem no desenho.'
    ],
    melhorias: [
      'Os cômodos se arrumam melhor: penteadeira, closet, armários planejados e vitrines vão de lado, junto da parede — a cama, a ilha da cozinha e o sofá ficam à vista, e quase nada fica de fora da cena.',
      'A Retrospectiva ganhou a faixa da vida (cada memória na idade dela) e o álbum inteiro; a foto do primeiro carro e da primeira casa mostra o carro e a casa de verdade.',
      'A raridade dos carros de coleção vem dos dados do modelo (tiragem, produção), não do preço; o nome é o do modelo.'
    ],
    correcoes: [
      'A peça do provador era de uma cor e a do cartão de outra (a camisa de time amarela no provador, preta no cartão): agora você escolhe a cor, e o que se vê é o que se compra e o que fica no guarda-roupa.',
      'Uma cena de "jogar a final com dor" podia dar título mesmo com a equipe já eliminada. Nenhuma escolha dá mais título, final ou medalha que a simulação não deu, em nenhum esporte.',
      'Perdas de acontecimentos não somem mais só porque o dinheiro estava aplicado; o FIES não deixa de virar dívida ao abandonar o curso; reprovações demais cancelam a matrícula.'
    ]
  },
  {
    versao: '12.8',
    data: '2026-11-02',
    titulo: 'Casas de verdade: cômodos montados, banheiros na conta certa, o lado de fora, marcas com identidade, coleções e mais exóticos',
    novidades: [
      'Os cômodos agora são cenas montadas: cada coisa no tamanho dela e no lugar dela — a cama encostada na parede com as mesas de cabeceira dos dois lados, a mesa de centro na frente do sofá sobre o tapete, a TV na parede, o ar-condicionado no alto, os quadros acima do sofá, o celular e o notebook num tampo, as espreguiçadeiras no deck, as boias na água. O lavabo é estreito e a sala da mansão é larga: a cena tem o tamanho do cômodo.',
      'Banheiros proporcionais à casa: suítes com banheiro próprio, lavabo na área social e banheiro social — a kitnet tem um, a mansão tem as seis suítes, o social e o lavabo. Na casa própria dá para construir um banheiro a mais.',
      'O lado de fora: fachada (pintura, tijolinho, madeira, pedra, porcelanato, travertino, projeto de arquiteto), jardim (do gramado ao paisagismo assinado, conforme o terreno), caminho, iluminação externa e portão — com prévia no desenho da casa antes de pagar. Novas obras: quadra, varanda e adega.',
      'Os cômodos servem: sessão de cinema para a família, treino na academia de casa (sem mensalidade e sem trânsito), nado, festa e tarde na piscina, leitura e estudo na biblioteca, noite de jogos, dia de trabalho em casa no escritório (para quem trabalha com isso), ensaio e gravação no estúdio, a garrafa aberta na adega, o jogo na quadra.',
      'Marcas com identidade: cada uma tem posicionamento (econômico, intermediário, premium, luxo, ultraluxo) e aquilo pelo que é conhecida. A durabilidade muda o desgaste, o valor de revenda muda o usado, o conforto da cama e do sofá conta na casa — e o desenho muda com a marca. Chegaram Hermès, Patek Philippe, Minotti, Fendi Casa, Gaggenau e Fazioli.',
      'Coleções: suas coleções organizadas (relógios, arte, joias, antiguidades, vinhos, memorabilia, carros de coleção, peças numeradas, discos e troféus), com o valor estimado, o que está à vista e a raridade em seis graus — comum, incomum, rara, muito rara, edição limitada e peça única — tirada dos dados da peça, não do preço. Vinhos de guarda na importadora (sem adega, envelhecem mal) e móveis de expor: vitrine, expositor de relógios, estante de troféus, adega de parede.',
      'Mais exóticos, cada um com jeito, comida, tempo de vida e o que pede de casa: cacatua, tucano-toco, jiboia, raposa-do-deserto e, onde a lei permite com licença, o macaco-prego e o sagui. Onde não permite (no Brasil, os primatas), a loja diz por quê.'
    ],
    melhorias: [
      'A loja de móveis e eletrodomésticos se filtra pelo cômodo (sala, cozinha, quarto, banheiro, escritório, lazer, academia, piscina e área externa, garagem) e pelo segmento da marca; o cartão diz o que a marca muda de fato.',
      'A peça de coleção exposta aparece no cômodo: a tela na parede, a camisa no quadro, a peça na redoma; na vitrine, gasta menos.'
    ],
    correcoes: [
      'Comprar na feira o "filhote de macaco-prego" (ou o sagui) registrava um papagaio: o texto, o resumo do ano, a casa e o desenho agora falam do mesmo bicho.',
      'Os objetos não ficam mais enfileirados no chão nem flutuando: o que é de parede vai para a parede, e o que não cabe à vista não é espremido.'
    ]
  },
  {
    versao: '12.7',
    data: '2026-11-01',
    titulo: 'Imersão e personalização: a roupa escolhida é a vestida, a casa com prévia e catálogo inteiro, moda de luxo de verdade',
    novidades: [
      'A casa por dentro: reforme com prévia — escolha piso, paredes, luz, rodapé e cortina, veja o cômodo mudar na hora, compare com como está, volte ao que estava ou ao acabamento original do imóvel, e só pague ao confirmar (o custo de cada item e o total aparecem antes). A luz regulável tem temperatura (quente, neutra, fria) e intensidade.',
      'Muito mais acabamentos, do básico ao exclusivo: 20 pisos (taco em espinha de peixe, carvalho de tábua larga, ladrilho hidráulico, travertino, granito, carpete de lã, mármore Nero Marquina e Calacatta, parquet Versailles…), 35 paredes (tintas, papéis listrado, geométrico e damasco, azulejo metrô, ripado, lambri, pedra, cimento queimado, boiserie, tecido, folha de ouro), 14 luzes (pendentes, trilho, fita de LED, arandelas, lustre, lustre de cristal, projeto luminotécnico), rodapés e molduras, cortinas e persianas.',
      'Uma loja para cada cômodo: mais de 90 objetos novos — sala, cozinha (geladeiras, fogões, adega, cafeteira, ilha, armários), quartos e quarto de hóspedes, banheiro (banheiras, ducha, bancada de mármore, sauna), piscina (espreguiçadeiras, ombrelone, luz subaquática, aquecimento, cascata), jardim (churrasqueira, espaço gourmet, forno de pizza, pergolado, gazebo, fonte), lazer (bilhar, pebolim, fliperama, cinema), garagem (ferramentas, carregador de carro elétrico) e escritório — cada um com o seu desenho, do básico ao exclusivo.',
      'Lojas de roupa em catálogo: cada peça com o desenho dela em você, a marca, o preço, o segmento (básico, intermediário, premium, luxo, alto luxo, exclusivo), a coleção e a edição; experimente no provador antes de comprar. A roupa se procura pelo tipo de peça: casacos, blusas, vestidos, calças, saias, shorts, sociais, esportivas, calçados e acessórios.',
      'Moda de luxo de verdade: alta-costura sob medida, terno de vicunha, jaqueta e casaco de grife, sapato bespoke, tênis de série numerada, óculos de titânio e ouro, Panamá superfino, relógio de alta relojoaria e alta joalheria — de dezenas a centenas de milhares.',
      'Tatuagens: a história de cada uma (feita, cada retoque com a data, o laser, a cobertura) e o significado que muda com a vida — a tinta fica. No estúdio, um botão para voltar a posição, o tamanho e a rotação ao que o tatuador propôs.'
    ],
    melhorias: [
      '"O que você está usando" virou um guarda-roupa em cartões: a peça desenhada, a parte do corpo, a marca, trocar por outra sua e tirar.',
      'O "Agora" se renova: o destaque do ano é só do que aconteceu neste ano, e os últimos anos são anos de calendário — o título de dois anos atrás vai para a Biografia e a Retrospectiva.',
      'Os acontecimentos de dinheiro leem a sua situação de verdade: o milionário não recebe mais "o dinheiro do mês acabou"; quem tem patrimônio preso em bens tem um aperto próprio.',
      'O trabalho fala a língua de cada lugar: a conversa do aumento acontece no salão, no plantão, na escola, no canteiro, na garagem; o sim, o não e o "como vai o trabalho" mudam com a profissão.',
      'O caso escondido: terminar depende do que ele foi (rápido, de anos, combinado, com quem não aceita), a conversa sobre o futuro não repete a mesma frase e dá para mandar um carinho (que pode deixar rastro).'
    ],
    correcoes: [
      'Escolher uma peça (óculos, camisa, vestido, casaco…) às vezes vestia outra do mesmo tipo — e cortar o cabelo podia trocar a roupa. Agora a peça escolhida é a vestida, uma por lugar do corpo; saves antigos são corrigidos ao abrir.',
      'Brincos aparecem no retrato, cada modelo com a sua forma.'
    ]
  },
  {
    versao: '12.6',
    data: '2026-11-01',
    titulo: 'Profundidade, personalização e imersão: o estúdio de tatuagem inteiro, pessoas com jeito e memória, trabalho e casa com história',
    novidades: [
      'Estúdio de tatuagem novo (Você · Aparência): escolha o lugar tocando no próprio corpo — ombro, bíceps, tríceps, antebraço por dentro e por fora, pulso, mão, dedos, peitoral, centro do peito, costela, abdômen, as costas em três partes, coxa, joelho, canela, panturrilha, tornozelo, pé, pescoço, nuca —, de frente e de costas, lado esquerdo ou direito. Várias tatuagens no mesmo braço, cada uma no seu lugar.',
      'Mais de 80 desenhos em 13 estilos (realista, old school, blackwork, tribal, geométrico, oriental, minimalista, fine line, lettering com o seu texto, ornamental, floral, simbólico, abstrato) e peças inteiras. Ajuste o tamanho, a posição, a rotação, o espelhamento, a cor (só preto, preto e cinza ou colorida, com tons e paletas) e a intensidade, com a prévia na lupa antes de confirmar.',
      'Projetos: manga fechada, meia manga, peito, costas e perna fechados, com vários desenhos unidos por um fundo — o que você já tem na parte entra no conjunto. A tinta desbota devagar com os anos; dá para retocar, cobrir uma tatuagem antiga com outra e tirar no laser. Cada tatuagem guarda a data, o lugar e o significado (por quem, por quê).',
      'As pessoas têm jeito e memória: tímidas, carinhosas, ciumentas, de pavio curto, pacientes, rancorosas... — e isso muda o que dá certo com elas. Elas lembram da ajuda, do presente, da briga, da promessa e da traição; quem foi traído não aceita convite antes de uma conversa. Os gostos em comum aproximam.',
      'Conhecer a família de quem você namora depende de quem é a família (os pais vivos ou não, o jeito deles, a distância, o tempo de namoro). O caso escondido ganhou encontros, presentes, viagens com desculpa, a conversa sobre o futuro e o tempo — e tudo deixa rastro.',
      'Trabalho: profissões que só viviam cenas de escritório ganharam as suas (limpeza, cuidado, motorista, posto, costura, confeitaria, reciclagem, serviço público, fiscalização, veterinária, educação física, pesquisa, salão). O chefe tem um jeito (exigente, compreensivo, injusto, incentivador, autoritário, desorganizado), há disputa de vaga com um colega e uma reputação profissional que acompanha você de emprego em emprego.',
      'Hobbies novos com caminho: cuidar de plantas, pintar, artesanato (que pode virar uma banca na feira), colecionar e clube do livro. Em casa: faxina, organizar, descansar, maratonar uma série, cuidar das plantas, consertar o que quebrou, receber visita, cozinhar a comida da semana — e o hábito de arrumar a casa.',
      'A vida devolve: a reunião da família inteira, os 80 anos de um dos pais, ensinar um neto, o favor devolvido por quem você ajudou, o reencontro depois de anos, a tatuagem com o nome de um ex, a promessa cobrada — e acontecimentos raros que só chegam a quem tem o perfil. Viagens com história própria e o marco da primeira viagem sozinho.'
    ],
    melhorias: [
      'O álbum da Retrospectiva mostra quem estava em cada momento, com a idade que tinha naquele dia.',
      'No celular, o cabeçalho das áreas ocupa bem menos espaço antes do conteúdo.',
      'Atalhos: a estrela guarda as ações que você faz sempre (com as pessoas e em casa) no painel de agora. No Menu, os últimos avisos.',
      'O pequeno negócio que dá lucro não é mais empurrado para fechar só por ter pouca clientela; a freguesia fiel segura os anos ruins; concorrentes aparecem.',
      'O tênis profissional de quem está começando tem mais acontecimentos.'
    ],
    correcoes: [
      'A chefia nova passa a valer na equipe (antes, a antiga podia continuar aparecendo como chefe).',
      'Cenas de escritório (relatório, diretoria) não aparecem mais para quem não trabalha em escritório; o cliente furioso no balcão não aparece mais para quem trabalha nos bastidores.',
      'As tatuagens de antes continuam no corpo, cada uma numa região precisa, sem ficarem umas por cima das outras.'
    ]
  },
  {
    versao: '12.5',
    data: '2026-11-01',
    titulo: 'Polimento e imersão: a Retrospectiva da Vida, lojas com cara própria e carreiras mais vivas',
    novidades: [
      'Retrospectiva da Vida (História · Retrospectiva): a linha do tempo da vida inteira e um álbum de memórias — o nascimento, a escola, as formaturas, o primeiro emprego, os amores, o casamento, os filhos, as viagens, a casa própria, os títulos, as eleições e o que mais marcou —, cada uma com a idade e o ano. Os momentos marcantes ganham destaque; dá para filtrar por categoria. Tudo vem do que a vida registrou: nada é inventado. Também no fim da vida.',
      'O estúdio de tatuagem ganhou uma lupa: abre na parte do corpo escolhida (o peito com os ombros, o braço inteiro, as costas, a perna, o pescoço), aproxima e afasta, volta ao corpo inteiro e troca de frente para costas — com as outras tatuagens no lugar.',
      'As lojas têm prédio próprio: a moda com manequins e arara, a sapataria, a ótica com a parede de armações, a de acessórios, a de móveis com a sala montada, a rua das grifes — e cada grande loja com a sua arquitetura (El Corte Inglés, Galeries Lafayette, Rinascente, Coin, C&A, Renner, Macy\'s, Isetan e as outras).',
      'Carreiras com mais acontecimentos: cenas novas para tênis, vôlei, atletismo, basquete, medicina, vida acadêmica, música, negócio próprio, polícia, escritório e obra/elétrica.'
    ],
    melhorias: [
      'Indicações de trabalho fazem sentido para quem recebe: nada de vaga muito abaixo da sua carreira; colegas de profissão passam a indicar; quem está empregado também pode ser lembrado para a vaga de cima, ou para uma sociedade com alguém da área; as frases variam e a mesma pessoa não repete a oferta todo ano.',
      'A temporada do atleta não perde mais a sua cena por causa da renovação de contrato.',
      'A festa de quinze anos e a solidão na velhice voltaram a acontecer; quem desiste da carteira de motorista espera um ano antes de tentar de novo.'
    ],
    correcoes: [
      'Avós não têm mais 12 anos no nascimento dos tios; o irmão mais velho respeita a idade do pai.',
      'Não dá mais para vender ou dar a alguém o que está emprestado a outra pessoa.',
      'O carro vendido, roubado ou retomado deixa de ser o veículo do dia a dia; a venda "como está" não deixa a conta negativa.',
      'A convocação ao serviço militar entra na Linha da Vida, e o emprego guardado termina na data certa.',
      'Quem trabalha por conta própria, no clube ou no palco não recebe mais notícias de "reorganização com demissões em outros andares".',
      'Discos lançados no mesmo ano não saem mais com o mesmo título; a contagem de cidades no fim da vida inclui as mudanças para o exterior.'
    ]
  },
  {
    versao: '12.4.2',
    data: '2026-11-01',
    titulo: 'Futebol mais completo, tatuagens, cômodos com profundidade e uma aba Compras organizada',
    novidades: [
      'Futebol: a tabela de classificação de verdade — pontos, jogos, vitórias, empates, derrotas, gols marcados e sofridos, saldo — com os critérios de desempate, as vagas continentais e a zona de queda. A sua temporada mostra a linha do seu clube.',
      'Os campeões de cada ano: a liga, a copa nacional e a continental, temporada por temporada.',
      'Prêmios individuais do futebol: Bola de Ouro, The Best FIFA, Chuteira de Ouro e Golden Boy (Golden Girl no futebol feminino), disputados com jogadores do mundo do jogo que envelhecem, trocam de clube e se aposentam. O pódio e a sua colocação ficam registrados, ano a ano, e cada prêmio tem o seu troféu na galeria.',
      'Tatuagens: escolha o desenho (tradicional, fine line, geométrica, tribal, floral, escrita, desenho artístico ou composições grandes), a parte do corpo e o lado; veja como fica de frente e de costas; faça várias; tire no laser. Elas aparecem no corpo, sob a roupa, e envelhecem com você.',
      'Compras: uma busca por produto, marca ou loja em todas as lojas de uma vez, com filtros de categoria, marca e preço e a ordem por relevância, menor ou maior preço — comparando as ofertas antes de comprar. A aba agora começa pelos segmentos: moda, tecnologia, casa, cultura e lazer, veículos, luxo e coleção, onde morar, serviços.'
    ],
    melhorias: [
      'O corpo inteiro ficou mais legível: contorno na pele e nos membros, e um fundo que sempre contrasta com a pele (a pele clara não some mais no fundo claro).',
      'Cada modelo se reconhece: os óculos Juliet (lente espelhada que abraça o rosto), o aviador, o de grife, o escuro clássico e os de grau; o boné de aba reta, o chapéu de palha, o chapéu de couro e o turbante; a camisa de time com gola, escudo, patrocínio e as listras ou as mangas de contraste.',
      'Os cômodos ganharam profundidade: paredes laterais, teto e piso em perspectiva, rodapé, a luz da janela no chão, sombras — e os móveis grandes encostados na parede do fundo.',
      'Dentro de cada loja: busca, filtro de marca e de preço, e a ordem. A aba Compras e cada loja lembram onde você estava (o segmento, a busca, os filtros) ao comprar, fechar e voltar.',
      'A relojoaria e a joalheria de coleção agora se chamam "Relojoaria de coleção" e "Alta joalheria", para não se confundirem com as lojas do dia a dia.'
    ],
    correcoes: [
      'Os títulos pela seleção (Copa do Mundo, Copa América, Eurocopa…) agora aparecem na galeria de conquistas.'
    ]
  },
  {
    versao: '12.4.1',
    data: '2026-10-31',
    titulo: 'Expansão da vida personalizada: o corpo inteiro, as lojas, os cômodos e as fases da vida',
    novidades: [
      'Aparência de corpo inteiro: cabeça, tronco, braços, pernas e pés, com o tipo de corpo que vem do seu condicionamento, dos hábitos e do que você pratica (magro, mediano, atlético, musculoso, acima do peso) — e muda com a vida.',
      'Troque peça por peça: na cabeça, no rosto, a parte de cima, a de baixo, por cima, nos pés, o relógio, a pulseira, o anel, o pescoço e as orelhas. A peça que sai fica guardada. Corrente e brincos vão juntos.',
      'Roupas que se distinguem pela forma: camisa com colarinho e botões, polo, moletom com capuz, listrado, xadrez, camisa de time, vestidos, saias, short, legging, jaquetas, blazer, sobretudo, e calçados de cada tipo. Novas peças, pulseiras e anéis.',
      'As lojas foram refeitas: lojas especializadas (roupas, sapataria, ótica, acessórios, relojoaria, joalheria, grifes, eletrônicos, eletrodomésticos, móveis, instrumentos, esportes, livraria), as grandes lojas de departamento de cada país e o comércio online internacional. Marcas reais e fictícias, conforme o país: quem mora na Itália encontra o mercado italiano.',
      'Cada cômodo da casa tem a sua cena: a cor ou o tijolo da parede, o piso, a luz e os objetos que estão nele.',
      'Novos acontecimentos por fase: a feira de ciências na infância; o intercâmbio, a banda de garagem e a primeira viagem sem os adultos na adolescência; e um fluxo próprio da vida adulta (a casa que esvazia, os dez anos de casados, o filho que pede ajuda com o apartamento, a goteira, os anos no mesmo emprego, a vizinhança nova).',
      'Casamento ao ar livre: escolha o lugar (sítio, jardim ou praia) — o resumo diz só o que foi escolhido.'
    ],
    melhorias: [
      'Você: os gostos e a vida cultural saíram de Aparência e ganharam a parte "Gostos e cultura".',
      'Dinheiro: "Para gastar agora" aparece separado do patrimônio. Ao comprar um imóvel, o resultado diz quanto foi pago e quanto sobrou.',
      'Na casa, "Deixar a casa com a sua cara" saiu (a personalização é cômodo a cômodo); a reforma ficou, para consertar e renovar o imóvel.'
    ],
    correcoes: [
      'Comprar numa loja não faz mais a lista subir: a posição, a seção e os filtros continuam onde estavam.',
      'Natação e futebol: o adulto que pratica não desaprende (a idade cobrava a cada treino); a aula de natação conta o tempo que tem; a equipe não custa menos que a aula; a criança do projeto social não paga; a oferta de cada cidade muda de verdade de três em três anos.'
    ]
  },
  {
    versao: '12.4',
    data: '2026-10-31',
    titulo: 'Vida personalizada: a casa por dentro, os veículos, os objetos, a roupa e os gostos',
    novidades: [
      'A casa por dentro: cada tipo de moradia tem a sua planta (a kitnet é um cômodo só; a mansão tem piscina, jardim, escritório). Os cômodos mostram o que você de fato tem dentro deles.',
      'Personalize a casa: piso, cor das paredes e iluminação por cômodo; transforme um quarto que sobra em escritório, estúdio, academia, ateliê, biblioteca ou sala de cinema; construa no terreno (piscina, edícula, área de lazer). De aluguel, só o que não é obra.',
      'O conforto da casa sai do que ela é e do que tem dentro — nunca do saldo da conta — e diz de onde vem. O estúdio com instrumento, a academia com aparelho e a biblioteca com livros ajudam a prática.',
      'Cada objeto tem um lugar: em casa, noutra propriedade sua, num depósito ou no cofre do banco. Guardar, levar (com frete), emprestar, pedir de volta, dar de presente, dar um nome, repaginar o móvel, expor uma obra na parede.',
      'Os objetos guardam história: de onde vieram, quem deu, o que aconteceu com eles. O valor afetivo é outro, separado do de mercado; o que tem história vira lembrança quando para de funcionar.',
      'Veículos personalizáveis por categoria — aparência (pintura, rodas, interior) separada da mecânica (pneus, freios, suspensão, motor), com efeito no desgaste, no custo e na revenda. Barcos, aviões e motos têm peças próprias. Novos: iate e helicóptero.',
      'Guarda-roupa por peças e por estilo — do casual ao streetwear, do baile ao rock, do regional ao afro-brasileiro, sem amarrar estilo a bairro ou renda — e a roupa de cada ocasião, só se quiser.',
      'Música e arte: o gosto nasce da casa e muda com as pessoas, a idade e a prática. Monte a playlist do ano, vá a shows, rodas de samba, bailes, forrós, concertos e exposições (sozinho ou com alguém), e produza obras suas.',
      'Novos objetos: cavaquinho, pandeiro, sanfona, saxofone, controladora de DJ, home studio, toca-discos e discos de vinil, cavalete, torno de cerâmica, mesa de jantar, poltrona, projetor, mesa de sinuca e mais.'
    ],
    melhorias: [
      'Na herança, as peças de coleção marcadas como de família passam em espécie (com a história), em vez de irem a leilão; os objetos pessoais com história e os relógios e joias ficam com quem continua.',
      'Patrimônio · Objetos tem dois modos: Usar (como antes) e Organizar (busca, filtros por tipo e lugar, ordem por valor de mercado ou afetivo).',
      'A loja de roupas filtra por estilo; a revisão do veículo entra no histórico de manutenção.',
      'Na entrevista de empregos formais, a roupa adequada ajuda um pouco e a que destoa atrapalha um pouco; quem não liga para roupa não perde nada.'
    ],
    correcoes: [
      'O que está guardado fora de casa (ou emprestado) não ajuda mais a prática nem conta como conforto.',
      'Carros além das vagas da casa pagam vaga alugada.'
    ]
  },
  {
    versao: '12.35',
    data: '2026-10-31',
    titulo: 'Submundo vivo: conflitos, operações, poder e a vida em casa',
    novidades: [
      'A guerra entre organizações vira situação: a disputa por um pedaço, a retaliação, a emboscada, o recado, o aliado que pede ajuda. Quem está embaixo vai, fica de fora, protege os seus ou questiona a ordem; quem manda retalia, intimida, negocia ou recua — e o resultado muda território, gente do quadro, lealdade, o corpo e a família.',
      'A operação policial contra a sua organização chega a você: o contato que é levado (e pode falar), a investigação, a busca na sua casa — com dinheiro levado e bens bloqueados — e a decisão do que fazer.',
      'Perseguições depois de um trabalho que deu errado: fugir, pedir ajuda, entregar-se ou enfrentar, cada uma com chance e consequência. Ferimentos sérios são internação, pela rede de saúde do país; a morte é rara, e real.',
      'Quem manda pode deixar de mandar: o apoio ao comando é medido, alguém ambicioso pode contestar — e sem apoio nenhum o comando cai. Quem responde a você tem lealdade e ambição, e lembra do que você faz (promover, cobrar, pagar a defesa, afastar).',
      'Traições com motivo (o preso que fala, quem vai para a rival) e boatos que podem ser falsos: a fonte tem credibilidade, e agir sobre um boato errado também custa.',
      'Cada organização tem um jeito (territorial, de negócios, agressiva, discreta, hierárquica, fragmentada) que muda como briga, paga, negocia e atrai a polícia. E o mundo do crime segue sem você.',
      'Oportunidades que aparecem e somem (a rival fraca, a procura em alta, um espaço vazio, um cliente fixo), com o que pagam, a chance e o risco ditos antes; a procura de cada cidade muda com o mundo; o seu nome é de um lugar.',
      'Em casa: o par que não aceita mais pode ir embora; a promessa de sair é cobrada; os filhos lembram de quem não estava. Quem sai tem um recomeço com passos (o trabalho, a família, os contatos de antes).'
    ],
    melhorias: [
      'A Justiça bloqueia e confisca também veículos e imóveis comprados com o que entrou por fora — nunca o que é do casal, herdado ou a casa da família; a absolvição devolve.',
      'Mais tipos de trabalho em cada ramo, diferentes no que pagam, na chance e no rastro; os de posto só chegam a quem tem o posto. O resumo do ano por fora conta o que de fato marcou o ano.',
      'Os pedidos por fora mostram o preço, a chance de dar em nada e o risco antes de pedir; dá para cobrar quem sumiu com o dinheiro.',
      'O painel de comando mostra só o que o seu posto permite agora, e diz o que o próximo posto abre.'
    ],
    correcoes: [
      'O "intermediário" dos pedidos por fora não é mais um parente: é alguém de fora da família, e a tela diz quem é e por que conhece quem faz.',
      'As provas usam uma escala só: um pedido isolado não pesa mais que uma carreira exposta.',
      'Contatos tratados pelo gênero deles nos textos.',
      'Depois de mudar de cidade ou de país, os contatos antigos continuam — mas não trazem trabalho de onde não alcançam.',
      'Um posto só na organização (antes, o ramo e a organização tinham dois "pedir para subir").',
      'O "favor que fura a fila" virou infração leve; o golpe descoberto é narrado como tentativa; o texto não promete processo que não vem.'
    ]
  },
  {
    versao: '12.3',
    data: '2026-10-30',
    titulo: 'Submundo profundo, Justiça com rostos e carreiras com gente',
    novidades: [
      'As mensagens do Submundo contam o que aconteceu de verdade: quem propôs, o que já houve entre vocês, o seu lugar no trabalho (do mais novo a quem só manda os seus), como cada pessoa reage pelo jeito dela — e, embaixo, o que mudou em números (dinheiro, confiança, posto, exposição).',
      'Trabalhos que dão certo pela metade, ou melhor que o combinado; e, todo ano, uma linha com o que o caminho por fora rendeu, quantos trabalhos, com quem.',
      'Juízes, promotores, advogados e defensores com nome e história: na mesma cidade, o mesmo juiz pode voltar — e lembrar.',
      'É possível tentar influenciar um processo por fora (ilegal, e dito assim): quem julga pode recusar, denunciar, aceitar e entregar pouco, ou aceitar — sem garantia de absolvição — e tudo pode vir à tona anos depois.',
      'A Justiça não conhece todo o seu dinheiro: bloqueia e confisca pelo que as provas mostram. "Pôr o dinheiro em ordem" é possível — e não protege por inteiro.',
      'Ser de mais de uma organização (até em segredo), as relações entre elas que mudam sozinhas (aliança, concorrência, rivalidade, trégua, conflito, ruptura), tréguas e negócios negociados por quem comanda, rachas que fundam organizações novas, e vínculos que continuam à distância quando você muda de cidade ou de país.',
      'Pedidos por fora para quem leva vida legal (sem virar do meio), sempre com a saída legal ao lado; e o mercado por fora agora mora no Submundo.',
      'Cada emprego tem a sua gente: a chefia, os colegas, quem responde a você, às vezes um mentor e um rival — que mudam com os anos. Conflito no trabalho se resolve conversando, negociando, no RH, com transferência, sindicato ou pedindo demissão.',
      'Concursos com edital de verdade: vagas, inscritos, classificação, cadastro reserva e convocação pela fila — e os editais que não cabem no seu perfil aparecem com o requisito que falta.',
      'Novos acontecimentos na infância, na família, na escola, em casa, no dinheiro, na saúde e na cidade — alguns lembram o que aconteceu anos antes.'
    ],
    melhorias: [
      'As decisões do processo dizem quem defende, quem paga e quem julga.',
      'O que cada posto de uma organização permite fica dito na ficha dela.'
    ],
    correcoes: [
      '"A primeira palavra" (e os outros marcos de uma vez só) não se repete mais para a mesma criança — nem quando ela passa a ser jogada.',
      'O noivado não vira casamento sozinho: dá para adiar o casamento ou desfazer o noivado.',
      'Contratar advogado particular aparece sempre que a defesa é pública (com o preço e o motivo quando falta dinheiro); o jogo não paga advogado por você, e a defesa narrada é a escolhida.',
      'As provas de um processo do Submundo passaram a sair do quanto se sabia de você antes do processo (antes, começavam sempre fracas).'
    ]
  },
  {
    versao: '12.25',
    data: '2026-10-25',
    titulo: 'Submundo vivo, carreira criminal e Justiça',
    novidades: [
      'O Submundo virou uma carreira: patamares (do começo à grande escala), marcos, especializações que rendem cada uma do seu jeito — e a vida reconhece quando o crime vira a ocupação principal.',
      'Encomendas: contatos, organizações e o próprio meio trazem propostas, com o pagamento, a chance e o risco ditos antes — aceitar, negociar ou recusar. E dá para encomendar trabalho a alguém de confiança: paga-se adiantado, o resultado chega um ano depois.',
      'Cada contato agora é gente: conversar, pedir e fazer favores, cobrar e acertar dívidas, propor trabalho, pedir apresentações, chamar para a sua organização, encerrar a parceria — e eles respondem, recusam, voltam com outra proposta, cobram, mudam de lado e fazem as pazes.',
      'As organizações existem sem você: facções, famílias, redes, círculos e coletivos fictícios, com hierarquia própria, força, união, pressão da Justiça, lideranças que envelhecem, são presas ou perdem apoio — e disputas de comando em que dá para apoiar alguém, ficar de fora ou disputar.',
      'Território: a presença de cada organização nas regiões da cidade, e a voz de quem mora lá (moradores e comércio) pesando contra quem quer mandar.',
      'A Justiça em etapas (suspeita, investigação, processo, julgamento, sentença, recurso, cumprimento), com estratégia de defesa, audiência, recurso de qualquer condenação — e o mandado de quem falta: a vida de procurado, com mudança de endereço, abrigo e a opção de se apresentar.',
      'A família reage do seu jeito: quem desconfia, quem descobre, quem apoia, quem não aceita, quem pede que você saia — e quem volta depois que você sai.',
      'Sair aos poucos, sem porta batida; o passado que volta a ligar; e, para quem herda o nome da família, um convite — nunca um cargo.'
    ],
    melhorias: [
      'O Submundo também ocupa a semana (os encontros, a organização, os negócios), e o que se faz no ano tem limite de tempo.',
      'Na prisão, dá para escrever para a família e cuidar da saúde.',
      'Dar errado nem sempre é só prejuízo: às vezes ensina, rende um contato, uma dívida, um conflito ou uma nova chance.',
      'Responder a um processo não encerra mais o caminho sozinho: quem responde fica na moita e decide o resto.',
      'Quem comanda delega: a exposição pessoal de quem está no alto de uma organização é menor — e a organização protege e banca a defesa de quem é leal a ela.'
    ],
    correcoes: [
      'A tela do Submundo não mostra mais a introdução para iniciantes a quem já tem anos de história: é uma tela só, organizada em partes.',
      'O dinheiro do crime aparece no extrato do ano numa linha própria ("Por fora"), separado por origem — antes, ia para "Acontecimentos do ano" ou para "Compras".',
      'A pergunta "O que está virando isso" não aparece mais todo ano: só quando algo importante acontece, e o rumo também pode ser escolhido na tela.',
      'O patrimônio no Dinheiro compara com dois anos atrás, dizendo o período (a seta não contradiz mais o valor ao lado).',
      'Aceitar um trabalho grande não leva mais a exposição ao máximo de uma vez só.'
    ]
  },
  {
    versao: '12.2',
    data: '2026-10-25',
    titulo: 'Negócios vivos, luxo e mercados paralelos',
    novidades: [
      'Cada empresa é um negócio diferente por dentro: o restaurante tem conceito, cozinha, insumo, fornecedor, chef, pratos da casa e a nota que o público dá; o hotel tem estrelas, público, serviços, atendimento e estratégia de temporada; a clínica, especialidades e inspeção sanitária; a academia, modalidades e retenção; o estúdio, serviços, técnico de som e créditos; a loja, segmento, estoque e fornecedor.',
      'O museu tem obras com nome, laudo e conservação, exposições temáticas, curadoria, segurança, patrocínio e empréstimos; o zoológico tem cada animal com nome e idade, recintos por habitat com vagas, alimentação, veterinários, programa educativo — e só recebe a espécie que tem onde viver bem.',
      'Quem contrata um gestor pode deixar o dia a dia com ele (o bom acerta, o fraco descuida); quem tem várias empresas vê todas numa tabela, com o que pede atenção.',
      'Luxo de verdade para quem tem fortuna: relógios de grande complicação, alta joalheria, mestres modernistas, manuscritos — em venda privada, sob consulta — e o leilão especial das peças históricas e únicas (uma de cada no mundo, com a lista de donos).',
      'Colecionar ficou mais fundo: avaliar, autenticar, restaurar (com o risco de exagerar), emprestar a museus, receber propostas de colecionadores; filtros por preço, categoria e raridade.',
      'Animais exóticos numa loja especializada, conforme a lei de cada país (e estado): cada espécie pede a sua instalação, veterinário que a conheça e cuidado — ou alguém pago para cuidar.',
      'Mercados de procedência duvidosa: a feira, o antiquário dos papéis vagos, a negociação privada e, para quem tem gente no caminho, o mercado por fora — investigar, comprar, recusar ou denunciar.',
      'No Submundo: negócios por fora próprios (com sócios, rival, apreensão), empresa de fachada (e o que isso custa para ela e para a família), a própria organização (tenentes, alianças, traições que não se esquecem).'
    ],
    melhorias: [
      'As lojas de luxo e coleção ganharam fachadas próprias (a relojoaria não é mais a ótica; a galeria não é a livraria; o antiquário não é a loja de casa).',
      'A gestão própria de um negócio complexo (hotel, zoológico, clínica, museu) pede mais do que as horas vagas; restaurante bem tocado pode dar muito certo — ou não.'
    ],
    correcoes: [
      'Patrimônio · Objetos mostra o que você comprou para usar (roupas, óculos, relógios, joias) — antes ficava vazio; depois de uma compra, "Ver no patrimônio" leva até lá.'
    ]
  },
  {
    versao: '12',
    data: '2026-10-24',
    titulo: 'Patrimônio, consumo e negócios',
    novidades: [
      'Patrimônio em partes: o resumo separa o que está na conta, o investido, os imóveis, os veículos, a coleção e as empresas — e diz o que dá para usar agora (ter não é poder pagar), o que o patrimônio rende e custa por mês, e como ele andou ano a ano.',
      'Empresas sem largar a profissão: restaurante, clínica, academia, estúdio, hotel, loja, museu e zoológico — cada um com o seu jeito de ganhar e de quebrar. Dá para abrir sozinho ou com sócio, contratar quem toque (ou tocar nas noites e sábados), reformar, expandir, mudar o preço, distribuir o lucro, vender ou fechar; e comprar uma parte como investidor.',
      'O museu vive de acervo, conservação, exposições e patrocínio (e pode expor peças da sua coleção); o zoológico responde pelo bem-estar dos animais, tem fiscalização e programas de conservação.',
      'Coleção: relógios, joias, arte, antiguidades e memorabilia esportiva, com raridade e procedência. A loja fica com a margem; vender rápido rende menos que o leilão; o valor anda com o mercado — sem garantia. Quem foi peça central de um título guarda a camisa daquela final.',
      'A garagem de colecionador nas cidades grandes: superesportivos, carros de altíssimo luxo e clássicos (que podem valer mais com o tempo — ou não; restaurar é caro).',
      'Imóveis para investir: alugar com imobiliária (taxa, menos dor de cabeça) ou por conta própria (sem taxa, mais vacância e calote). O inquilino que para de pagar vira decisão.'
    ],
    melhorias: [
      'O preço de um imóvel agora conversa com o aluguel da cidade e do bairro: o rendimento muda com o mercado (capitais do Nordeste rendem mais; Londres e Zurique, menos), e a mansão afastada não vale mais que o apartamento de luxo no bairro nobre. Chegaram a cobertura e a mansão.',
      'Cada país tem o seu mercado de carros (a F-150 nos EUA, o Sandero na Europa, o Mobi no Brasil) e os preços de lá — um Corolla nos Estados Unidos custa o que custa lá.',
      'Antes de uma compra grande, a tela diz o custo por mês, o que muda já, os riscos e quanto o bem deve valer depois — sem prometer retorno.',
      'Imóvel vazio paga imposto e condomínio; aluguel recebido paga imposto; a coleção valiosa paga seguro.'
    ],
    correcoes: [
      'Mudar de país não vende mais os veículos: eles ficam guardados na cidade de antes — dá para vender de longe ou trazer (com frete e o imposto de lá, se o país deixar).',
      'O banco conta só parte do aluguel recebido como renda e não financia mais que dois imóveis ao mesmo tempo.',
      'Na herança, a coleção e as participações em empresas entram no inventário.'
    ]
  },
  {
    versao: '11.5',
    data: '2026-10-24',
    titulo: 'Carreiras, Submundo e vida em movimento',
    novidades: [
      'Um ano pode ter mais de uma decisão: as outras esperam a vez e aparecem uma depois da outra, sempre conferidas de novo — uma vida movimentada pede mais escolhas; uma vida mansa continua mansa.',
      'O Submundo tem frentes próprias (furtos e roubos, contrabando, crime organizado, crimes digitais, fraudes e corrupção), cada uma com prática, nome, ações, riscos e cenas — e gente com memória: contatos que confiam, cobram, se afastam e traem, e organizações que lembram.',
      'Cada carreira especial abre com o seu lugar: o campo (ou a quadra) do atleta, a prancheta do técnico, o set do ator, o palco do músico, o plenário do político e o dossiê do Submundo.',
      'A galeria de conquistas mostra cada título com o troféu da sua competição, os prêmios individuais, os títulos como técnico e os prêmios artísticos.',
      'Na política, alianças com gente de verdade (confiança e favores) e promessas com prazo, cobradas no fim — e lembradas na eleição.',
      'O técnico escolhe a estratégia do time (e ela muda os jogos); ex-goleiros podem virar treinadores de goleiros, da base à seleção.',
      'Basquete e vôlei têm as suas copas, no formato delas.',
      'Relações: o pedido de casamento é uma cena (onde, com que anel), um trio pode morar junto e dividir a casa, e dá para bloquear um ex.'
    ],
    melhorias: [
      'Os clubes têm fase: a boa temporada pesa na seguinte, e nenhum clube domina pelo nome.',
      'Os rivais do técnico são os clubes que estão na divisão, e o campeão do ano é o mesmo da tabela do país.',
      'Ator conhecido ficou mais raro; quem vive de música também ganha com aulas e gravações, e os anos bons e ruins continuam existindo.',
      'Uma gravidez de um caso: a parceria pode achar que é dela — e a dúvida só chega com causa.',
      'No celular, os botões, abas e links pequenos ganharam a área de toque de 44 px.'
    ],
    correcoes: [
      'Títulos, copas e prêmios ficam com o ano da temporada também na biografia.',
      'Quem tem dinheiro para acertar uma conta atrasada não aparece mais "no vermelho": o painel diz a pendência e que acertar resolve.'
    ]
  },
  {
    versao: '11',
    data: '2026-10-24',
    titulo: 'Carreiras vivas',
    novidades: [
      'No futebol, as copas nacionais e continentais e os torneios de seleções são jogados fase a fase, com o nome de cada competição conforme o país.',
      'Cada posição tem atributos próprios (o goleiro tem reflexos e saídas; o atacante, finalização e movimentação) que pesam na nota e na temporada.',
      'A comissão técnica tem clube de verdade e um ofício próprio: licenças de treinador, análise tática, elenco e diretoria.',
      'No mandato, cada cargo tem as suas ações (projeto de lei, fiscalização, orçamento, veto) com efeitos na aprovação e no desgaste.',
      'Dá para fazer amizades em qualquer estado civil, combinar uma relação aberta ou poliamor e falar com ex-parceiros (que podem não responder).',
      'O casamento tem noivado e planejamento: lugar, cerimônia, convidados, estilo, orçamento, a opinião da outra pessoa e a lua de mel.',
      'Publicar nas redes é feito em passos, e a moderação sempre diz o motivo: advertência, suspensão, banimento e recurso.'
    ],
    melhorias: [
      'O atleta, o técnico e o artista sem contrato continuam na própria carreira, em Trabalho — nunca mais com o antigo clube como se fosse o atual.',
      'Indicações de conhecidos levam em conta a sua carreira; uma vaga de outra área é dita como mudança de carreira, e a vida pergunta antes.',
      'A colocação do seu clube sai da mesma tabela do campeonato, e o que você joga conta; o goleiro fica sem sofrer gol quando o time não sofre.',
      'Ator e músico crescem aos poucos: testes mais disputados, crítica e público separados, direitos das obras lançadas e sucessos grandes raros.',
      'Os momentos da carreira aparecem agrupados por carreira e lembram o que já aconteceu (o ex-clube, o título, o atrito antigo).',
      'A agenda segue cada ofício (treino e jogo, ensaio e show, plantão), e o cuidado com bichos e filhos procura um horário livre.',
      'A felicidade conta as conquistas recentes, e mudanças de país seguidas não pesam como se fossem todas novas.'
    ],
    correcoes: [
      'Uma lembrança antiga não contradiz mais o que veio depois (o sonho que se realizou não é tratado como abandonado).',
      'Euro para euro não perde mais na conversão, e as luvas entram depois da mudança de país.',
      'O noivado não fica mais pendurado depois do casamento ou do término; quem tem dinheiro não recebe a festa parcelada.',
      'Cancelar o plano de saúde ou largar a terapia agora diz o que acontece com o tratamento; a criança pede a bicicleta a quem cuida dela.'
    ]
  },
  {
    versao: '10.6',
    data: '2026-10-22',
    titulo: 'Uma vida ao seu alcance',
    novidades: [
      'Carreira · Estudos abre com "Minha formação" e as ações principais: entrar na faculdade, fazer cursos, bolsas e auxílios, histórico acadêmico.',
      'Entrar na faculdade tem passos próprios: escolher o curso (com o que pede, quanto custa e quanto dura), candidatar-se, ver o resultado e confirmar a matrícula.',
      'Os convites do painel "Portas abertas" abrem o próprio convite: quem chamou, o prazo, o que pede, o que muda — aceitar, deixar passar ou decidir depois.',
      'Crianças pedem aos responsáveis: para ir ao estádio ou ao cinema, e para comprar algo da loja (inteiro, ou completando o que há no cofrinho).',
      'Parar um tratamento médico agora tem risco dito antes e consequências conforme a condição; dá para retomar procurando atendimento.',
      'Esta janela de novidades — que também fica no Menu, com o histórico.'
    ],
    melhorias: [
      'Carreira · Trabalho mostra logo no alto: procurar (ou mudar de) trabalho, candidaturas, minha carreira e outras possibilidades.',
      'Esporte, arte e fé destaca a carreira já começada em "Em andamento"; Vida pública mostra as causas do desgaste e as respostas.',
      'O fim do ensino médio reconhece quem já tem carreira (atleta, trabalho de verdade) e oferece escolhas que cabem nela.',
      'Os treinos extras do atleta seguem a posição (o goleiro treina reflexos e saídas) e aparecem na temporada.',
      'A confiança de quem se acabou de conhecer aparece como "ainda se formando" — "abalada" só quando algo a abalou.'
    ],
    correcoes: [
      'A escola e o trabalho não ficam mais no mesmo horário: o conflito é impedido antes de aceitar e reconciliado nos saves antigos.',
      'A mesma carreira artística não aparece mais duas vezes (principal e paralela) nem rende em dobro.',
      'Convites que passaram do prazo saem das portas abertas e ficam registrados.'
    ]
  }
];

// VIDA 30: a versão e a lembrança de "já vi" moram em `novidadesVersao` (leve, carregada com o App); as notas inteiras,
// só com a janela (sob demanda) — o texto de todas as versões pesava no pacote do Jogo.
export { VERSAO_ATUAL, deveMostrarNovidades, marcarNovidadesVistas } from './novidadesVersao';
