/** VIDA 74 · Pet shop: o ecossistema próprio (o formato está em `formato74`). */
import { lerEco74 } from '../formato74';
import { registrarEco74 } from '../registro74';

registrarEco74(lerEco74('pet_shop', {
lugares: `
banho|Banho e tosa|lavatorio bancada espelho +secador +secador +luz +arquivo
loja|Loja|prateleira sacos balcao +prateleira +caixa +cao +sino
aquarios|Aquários|aquario aquario luz +aquario +planta +cadeiras +relogio
hotelzinho|Hotelzinho|gaiolas casinha cao +camas +gaiolas +lousa +gato
rua|Calçada|fachada poste cao +moto +banco +canteiro +barraca
`,
papeis: ["banho e tosa", "loja", "entregas"],
treino: "Tosa|Banho sem briga|Gatos difíceis|Vendas|Rações|Aquários|Pássaros|Limpeza|Secar sem susto|Adestrar|Primeiros socorros|Laços",
obras: `
banho|A banheira|alta||Subir a banheira|4|As costas da equipe pararam de latir.|t5 qual1
banho|A banheira|morna|alta|Pôr água morna de verdade|5|Um pequinês fechou os olhos e não quis mais sair.|qual4
banho|A banheira|escada|morna|Fazer uma escadinha|1|Os grandes sobem sozinhos. Descem voando.|qual2 fama2
banho|A tosa|tesoura||Comprar tesouras curvas|3|Os poodles ficaram redondos onde são redondos.|qual3
banho|A tosa|vidro|tesoura|Abrir uma janela para os donos verem|5|Os cachorros se comportam melhor. Os donos, pior.|fama4 mov3
banho|O secador|silencio||Comprar um secador silencioso|7|Descobriram que não era a água que eles odiavam.|qual4 mov2
loja|As prateleiras|baixo||Pôr brinquedos na altura do focinho|2|Quem escolhe é o cliente. Quem paga é o dono.|mov5
loja|As prateleiras|granel|baixo|Vender ração a granel|3|Um beagle aprendeu a abrir a torneira.|mov3 renda3
loja|As prateleiras|caminhas|baixo|Montar um canto de caminhas para testar|4|Quase todas estão ocupadas por clientes que só vieram olhar.|mov4 fama2
loja|O balcão|petisco||Assar petiscos na casa|6|Parecem biscoitos. Precisaram pôr uma placa.|renda5 fama3
loja|O balcão|plaquinha|petisco|Gravar plaquinhas com nome|3|"Se estou só, é por opção."|cx3 fama3
aquarios|Os aquários|filtro||Trocar os filtros|5|A água ficou tão limpa que um peixe bateu no vidro. Está bem.|qual4
aquarios|Os aquários|parede|filtro|Fazer uma parede de aquários|14|As crianças param. Os pais param. O tempo, também.|mov5 fama4
aquarios|Os aquários|mar|parede|Montar um de água salgada|12|O cavalo-marinho não faz nada, com muita classe.|fama4 renda4
aquarios|O canto dos bichos pequenos|roda||Pôr casas maiores para os pequenos|5|Os hamsters fizeram uma mudança às duas da manhã.|qual3 fama2
aquarios|O canto dos bichos pequenos|adota|roda|Trocar a venda de filhotes por adoção|3|Vendem menos bichos e muito mais ração.|fama9 mov2
hotelzinho|Os quartos|cinco||Fazer cinco quartos|9|Cada um tem uma manta de casa e um cheiro de alguém.|renda6
hotelzinho|Os quartos|gatil|cinco|Fazer um andar para gatos|8|Eles têm prateleiras, sol e desdém.|renda4 mov2
hotelzinho|Os quartos|piscina|cinco|Pôr uma piscina rasa|7|Os labradores não entendem a palavra "revezamento".|fama4 mov3
hotelzinho|O recreio|obstaculo||Montar uma pista de obstáculos|4|O buldogue passa por baixo de tudo, inclusive do que é para pular.|fama4 mov2
hotelzinho|O recreio|creche|obstaculo|Abrir uma creche de cachorro|6|Voltam cansados, com amigos e um boletim.|renda7 mov2
rua|A calçada|gancho||Pôr ganchos e água na calçada|1|O ponto de encontro da rua tem quatro patas.|fama4 mov1
rua|A calçada|vitrine|gancho|Fazer uma vitrine para o gato da casa|2|Dorme de frente para a rua. É o funcionário do mês, sempre.|mov4 fama3
rua|A calçada|foto|vitrine|Montar um cantinho de fotografia|3|Laço, fundo azul e uma dignidade ferida.|cx4 fama3
rua|A busca|moto||Fazer entregas de ração|8|O cachorro do 12 reconhece {c} pela buzina.|renda5 mov2
rua|A busca|van|moto|Buscar em casa para o banho|14|O carro tem dez lugares e cheira a dez vidas.|renda7 mov3
`,
ano: {
banho: ["No banho", `
Dar banho em um cão que nunca tomou|A água mudou de cor quatro vezes. O cão também.|fama4 cx1
Fazer tosa em forma de leão|O gato aceitou o papel e agora ruge baixinho.|cx3 fama3
Fazer um dia de banho para os abandonados|Saíram com laço, três com família.|fama8
Tingir de verde uma ovelha para uma peça|A ovelha recebeu mais flores que a atriz.|fama4 cx2
Testar um xampu de camomila|Dormiram dois cachorros e {a}.|qual2 t2
Secar com toalha, sem máquina|Demorou. Um chow-chow virou uma nuvem.|fama3 qual1
Tosar quarenta poodles para um desfile|O chão parecia inverno.|cx7 t-1
Ensinar banho em casa|Perderam alguns clientes e ganharam fotos de banheiros alagados.|fama5
Cantar durante o banho|O husky faz a segunda voz.|t4 fama2
Tirar carrapichos de um cão de caça|Eram duzentos e seis. Guardaram o último.|fama3 cx1
Dar um banho seco num gato de noventa anos de gato|Agradeceu não mordendo.|fama4
Fazer unhas pintadas para uma festa|O rottweiler pediu, pelo jeito, para não ser fotografado.|cx3 fama1
Inventar um perfume que não faça espirrar|Os cachorros aprovaram. Tinha um fundo de bacon.|cx4 qual1
Escovar um cão por uma hora, sem pressa|Do pelo solto, dava para fazer outro.|qual3
Dar o primeiro banho a uma ninhada|Sete patinhos de borracha e sete filhotes. Contaram duas vezes.|fama5
Fazer uma lavagem de coleiras|Uma delas tinha um telefone antigo. Atendeu alguém que procurava há um ano.|fama8
`],
loja: ["Na loja", `
Deixar os cães escolherem o brinquedo do mês|Escolheram a caixa.|mov4
Fazer uma feira de roupas para o frio|Um galgo saiu vestido como avô.|cx5 fama2
Provar as rações às cegas|O júri tinha nove focinhos. O preço não influenciou.|qual4 fama3
Pôr um bicho de pelúcia na vitrine e ver|Quatro cachorros latiram para ele. Um pediu em namoro.|mov2 fama2
Vender kits para filhote|Vai um pano velho, "para o medo".|cx5 fama3
Dar petisco a quem senta|Os clientes de duas pernas também sentaram.|mov3
Fazer brinquedos com meias velhas|Vendem um pé só, claro.|cx3 perda-2
Montar uma biblioteca de raças|Uma senhora descobriu que o seu poodle é um bode.|fama4
Trocar brinquedo usado por desconto|Um osso voltou com quarenta marcas e muita saudade.|mov3 fama2
Fazer um dia de atendimento em silêncio para gatos|Fecharam a conta por gestos.|fama5
Vender coleiras com luz para a noite|A praça parece um céu que late.|cx4 fama3
Tirar da loja o que faz mal|Encheram duas caixas. {b} explicou cada uma a quem perguntou.|qual4 fama4 cx-1
Fazer um clube de aniversário|O bolo é de cenoura. O dono pergunta se pode.|mov4 fama2
Emprestar caixas de transporte|Uma voltou da praia com areia, conchas e um siri.|fama4
Escrever um conselho em cada nota|"Ele não esqueceu de você. Volte logo."|fama5
Fazer uma liquidação de ossos|Um cachorro enterrou o cartaz.|cx4 mov1
`],
aquarios: ["Entre os aquários", `
Montar um aquário num consultório|A sala de espera parou de reclamar.|cx5 fama2
Salvar um peixe da feira|Veio num saquinho. Hoje é o dono da parede esquerda.|fama4
Criar peixinhos na casa|Eram dois. Na segunda, trezentos. Ninguém explicou nada às crianças.|cx4
Fazer noites de aquário, com a luz apagada|Os casais falam baixo e compram plantas.|mov4 fama2
Ensinar as crianças a trocar a água|Uma perguntou se o peixe sente a mudança. Sente.|fama4
Dar nomes de rua aos peixes|O da rua Direita só nada para a esquerda.|fama3
Fazer um castelo de verdade para o aquário|O betta se mudou, pôs regras e expulsou a decoração.|cx3 fama2
Trazer plantas de um rio daqui|Vieram com um caracol muito trabalhador.|qual3
Vigiar a temperatura durante o frio|{a} dormiu ao lado, de casaco. Os peixes nem perceberam.|qual4
Fazer uma corrida de caramujos|O vencedor chegou na quarta.|fama4
Conversar com o papagaio encalhado|Ninguém o compra. É o gerente, segundo ele.|fama4 t2
Ajudar o museu com um tanque|O peixe-elétrico acende uma lâmpada e a plateia.|cx4 fama3
Ensinar a não encher demais|Tiraram quarenta peixes de um aquário de dez. Todos suspiraram.|fama5 qual1
Construir um lago num quintal|As rãs se mudaram na primeira noite, sem contrato.|cx6
Soltar os grilos que fugiram|Cantaram na loja por três semanas. Vendas subiram.|fama3 mov1
Achar um lar para uma tartaruga de cinquenta anos|A família assinou por três gerações.|fama6
`],
hotelzinho: ["No hotelzinho", `
Hospedar no feriado|Vinte e dois hóspedes, um banheiro, nenhuma reclamação por escrito.|cx8 t-1
Mandar cartas aos donos em nome dos cães|"Comi o sofá. Está tudo bem."|fama7
Fazer uma noite do pijama|O dálmata foi de bolinhas.|fama5 cx1
Ensinar um truque por semana|Um border collie ensinou dois.|fama4 mov1
Cuidar de um cão que uiva de saudade|{b} uivou junto. Passou.|fama6
Fazer um boletim de comportamento|"Divide brinquedos. Não divide {c}."|fama4 mov1
Hospedar uma calopsita que canta o hino|Todos levantam às seis.|fama3 cx1
Fazer uma formatura da creche|Os chapéus foram comidos depois do discurso.|fama6 mov2
Apresentar um gato e um cão que vão morar juntos|Quatro dias de desprezo e uma soneca.|fama5 cx2
Levar todos para ver a chuva|Metade descobriu a lama; {a} descobriu a outra metade.|t3 fama2
Hospedar um porco de estimação|Educadíssimo. Os cães tomaram notas.|cx3 fama4
Fazer massagem nos mais velhos|Um são-bernardo derreteu.|fama4 cx1
Fazer uma cama com a camisa do dono|Dormiu na primeira noite, com o nariz na manga.|fama6
Pôr um relógio com o som de casa|O tique-taque da cozinha de Dona Rosa funciona para nove cães.|qual2 fama4
Fazer uma foto de grupo|Trinta e um cães olhando para trinta e um lugares.|fama5
Ajudar um cão a andar com três pernas|No terceiro dia, ganhou a corrida do recreio.|fama7
`],
rua: ["Pela calçada", `
Fazer uma feira de adoção|Entraram vinte e um. Sobrou um, que mora aqui.|fama8 mov1
Desfilar no carnaval dos bichos|A fantasia de salsicha num salsicha dividiu os críticos.|fama6 mov2
Andar com dez cães ao mesmo tempo|Viram {c} em três bairros em doze minutos.|fama4 cx2
Limpar a praça com os donos|Encheram nove sacos e uma consciência.|fama5
Pôr uma casinha para o cão da rua|Levou os amigos. São duas casinhas agora.|fama6
Visitar uma escola com um coelho|O coelho teve cinquenta e quatro abraços e tirou folga.|fama5
Fazer um piquenique canino|As formigas chegaram tarde. Já não havia nada.|mov3 fama3
Recolher cobertores para o abrigo|Um deles tinha iniciais e cheiro de lavanda. O cão do canto escolheu esse.|fama7
Fazer uma busca por um coelho fugido|Achado num canteiro da prefeitura, legislando.|fama4
Tirar retratos de cães com seus carteiros|A paz foi assinada com petisco.|fama6
Fazer um concurso de latidos|O menor venceu. O maior chorou.|fama4 mov2
Ensinar crianças a chegar perto de um cão|Primeiro a mão, depois a pergunta.|fama6
Visitar o quartel dos bombeiros|O dálmata deles é, na verdade, pintado de cinza. Deram um banho.|fama4 cx1
Distribuir plaquinhas de graça|Em um mês, onze perdidos voltaram para casa.|fama8 cx-1
Montar uma pista na praça|O prefeito passou pelo túnel. Coube por pouco.|fama5 cx-1
Fazer um teatro com os clientes|O gato fez o vilão sem ensaiar.|fama5
`]
},
tarefas: `
Pedir que {n} dê conta do gato persa|Conversaram sobre limites. Os do gato.|qual3 fama1
Pedir que {n} arrume a vitrine|Pôs um osso num pedestal. Há peregrinação.|mov4
Pedir que {n} ache um dono para o papagaio-gerente|O papagaio entrevistou três e recusou.|fama4
Pedir que {n} ensine um cachorro a dar a pata|Deu as quatro. Caiu.|fama3 cx1
Pedir que {n} escolha as rações novas|Leu os rótulos com lupa e indignação.|qual4
Pedir que {n} limpe todos os aquários|Os peixes acompanharam a mão, como plateia de tênis.|qual3
Pedir que {n} faça as entregas de sábado|Voltou com pelo de nove casas.|cx3 mov1
Pedir que {n} anime um cão triste|Correram até um dos dois rir.|fama5
Pedir que {n} conte os hamsters|Pela ordem: 6, 9, 14. Pararam de contar.|perda-2
Pedir que {n} invente um laço novo|Parece uma borboleta indecisa. Vendeu sessenta.|cx4
Pedir que {n} atenda a cliente de onze gatos|Sabe o nome de todos. Ela, de dez.|fama4 mov1
Pedir que {n} aprenda uma tosa difícil|O primeiro ficou assimétrico. Virou moda.|hab2 qual2
Pedir que {n} convença alguém a não comprar por impulso|A família voltou em seis meses, pronta. Levou um velhinho.|fama7
Pedir que {n} negocie com a fábrica de brinquedos|Ganhou duzentas bolinhas. Todas apitam. Todas.|cx3 t-1
Pedir que {n} vigie o recreio|Separou duas brigas e um casamento.|qual2 fama2
Pedir que {n} faça os biscoitos do mês|Em forma de carteiro. Pediram desculpas ao carteiro.|cx3 fama3
Pedir que {n} fique de noite com os hóspedes|Dormiu por baixo. É o único lugar que sobra.|fama4 eu-1
Pedir que {n} dê banho no próprio cachorro|É o mais mal-educado de todos. Silêncio geral.|t3 fama1
Pedir que {n} escreva os boletins da semana|"Hoje dividiu a sombra."|fama4
Pedir que {n} cuide do canto dos pássaros|Os canários entraram em acordo sobre a melodia.|qual2 mov1
`,
personas: `
Dança com cachorro molhado|Já tomou mais banhos do que qualquer cliente.|Diz que cada cão tem um lugar secreto para coçar e acha em segundos.|Chega de galocha até em dia de sol.|Quer competir num concurso de tosa.|Pagar a inscrição e a viagem|4|qual4 fama6 eu20|Terceiro lugar. O poodle ficou com a medalha e não devolveu.
Chama ração pelo nome científico|Responde a toda pergunta com "depende", e depois explica.|Pesa a comida do próprio gato em gramas. O gato acha frio.|Lê sobre estômagos na hora do almoço.|Quer estudar nutrição de bichos.|Pagar o curso|6|qual4 hab10 eu16|Emagreceu um beagle. A família achou que era outro cachorro e o tratou com cerimônia.
Traz para casa o que ninguém quer|Mora com um cão de três pernas, um gato sem rabo e um peixe que nada de lado.|Diz que só mais um. Está dizendo há anos.|Reconhece abandono pela coleira nova.|Quer um dia fixo de adoção.|Abrir a loja para adoção todo mês|2|fama10 eu22|No primeiro, {n} não levou nenhum para casa. Olhou para trás onze vezes.
Conversa com os peixes às segundas|Garante que o azul responde.|Passa horas arrumando pedrinhas que só ele vai ver. Ele é o peixe.|Consegue ficar vinte minutos em silêncio, o que assusta a equipe.|Quer montar um aquário enorme, com um rio de verdade.|Dar o vidro e o espaço|8|mov5 fama6 eu22|Tem uma corredeira, uma praia e um cardume que muda de ideia. As pessoas sentam no chão.
Late melhor que os cães|Chamam de madrugada para resolver latidos. Responde da janela.|Ensinou um surdo a sentar só com os olhos. Um cão surdo.|Anda no meio, como um deles. Eles acham também.|Quer se formar em adestramento.|Pagar a formação|5|renda4 hab10 eu18|O primeiro aluno foi o próprio dono de um pastor. Melhorou muito.
Faz laços como quem amarra presentes|Tem uma gaveta só de fitas, por humor.|Nunca puxou uma orelha sem querer. Lembra-se da única vez.|Põe um laço discreto nos bravos, atrás, onde não veem.|Quer fazer roupinhas para os operados da clínica.|Dar pano e máquina de costura|3|fama7 eu22|São macias, sem botão, com um bolso. O bolso não serve para nada. "Para guardar coragem."
`,
papo: `
Disse que dá para saber de quem é o cachorro pelo jeito de esperar.
Contou de um dono que veio tomar banho também. Foi difícil explicar.
Acha que os peixes são os únicos clientes que pensam antes.
Tem saudade de um hóspede de quatro dias, chamado Pudim.
Perguntou se você já foi escolhido por um bicho. É diferente de escolher.
Disse que às seis, quando todos vão embora, a loja fica cheia de pelos e de silêncio.
`,
sit: `
fuga|A grande fuga|O portão do recreio ficou aberto. Doze cães estão conhecendo a cidade.|Sair com um saco de bacon|fama4 cx-1|Voltaram treze. Ninguém devolveu o décimo terceiro.|Avisar todos os donos já|fama6 t-1|Os donos chegaram correndo. Os cães acharam que era festa. Virou.
tosa_errada|A poodle carequinha|{a} entendeu "bem curtinho" de um jeito, e a cliente, de outro.|Dar um casaco e desculpas|cx-1 fama4|O casaco era lindo. Ela pediu a tosa de novo, para poder usar.|Raspar outro para fazer par|fama5 t2|O irmão ofereceu-se, ou foi oferecido. Saíram de braço dado.
papagaio|O que o papagaio disse|O papagaio aprendeu a senha do cofre e repete para todo mundo.|Trocar a senha|cx-1 qual1|Aprendeu a nova em três dias. Trocaram o papagaio de lugar.|Ensinar uma senha falsa|fama4|Um ladrão tentou. A polícia agradeceu ao depoente, que pediu um biscoito.
crianca_p|O filhote de Natal|Um pai quer um filhote para daqui a uma hora, de surpresa, com laço.|Vender um pano, uma tigela e uma conversa|fama8 cx1|Vieram todos em janeiro, com nome escolhido e lista de tarefas.|Achar um adulto calmo que precise de casa|fama7|A menina abriu a porta e o cachorro já estava sentado, como se morasse ali.
ladrao_p|O ladrão de salsichas|Somem petiscos toda noite. As trancas estão inteiras.|Ficar acordado para ver|t4|Era o gato da vitrine, que abria a gaveta para o buldogue. Há um acordo entre eles.|Pôr um cadeado|perda-3|De manhã, o cadeado estava no aquário.
rica_p|A festa da Duquesa|Uma cliente quer um casamento para a sua cadela, com orquestra e cem convidados.|Organizar|cx10 fama3|A noiva comeu o buquê. O noivo dormiu nos votos.|Sugerir que a festa ajude o abrigo|cx4 fama8|Os convidados levaram ração. A noiva levou o buquê, no estômago.
sumiu>sumiu2:3|O cartaz de Tobias|Um menino pede para colar um cartaz: "Tobias, marrom, medroso, meu".|Fazer duzentas cópias|fama6|Passaram semanas. O cartaz ficou amarelo e ninguém tirou.|Procurar com ele depois do expediente|fama5 t3|Olharam embaixo de todos os carros. O menino voltou para casa segurando a coleira.
<sumiu2|Marrom, medroso|Um caminhoneiro deixou aqui um cachorro que achou longe. É marrom. Encolhe com barulho.|Dizer baixinho: "Tobias?"|fama10 t5|Levantou uma orelha. Depois, o corpo inteiro. O menino cresceu um palmo; o cachorro reconheceu mesmo assim.|Ligar para a família antes de tudo|fama8|A mãe não contou no telefone. Trouxe o menino dizendo que era ração.
aranha|A caixa que faz tic-tic|Chegou, por engano, uma caixa com quarenta aranhas de um colecionador.|Devolver com muito cuidado|fama3 cx1|Trinta e nove. O colecionador disse que ela volta quando tiver fome.|Montar um terrário na vitrine|mov4 fama3|As pessoas param, gritam e chamam os amigos.
vizinha_p|A vizinha do secador|A moradora de cima diz que o secador faz tremer os santos dela.|Mudar o horário|fama5|Só depois das dez. Os santos dormem até tarde.|Subir para ver|fama6 cx-1|Tremiam mesmo. Puseram feltro embaixo de cada um e tomaram café com todos.
furao|O bicho proibido|Um homem oferece uma arara por baixo do pano. Ela não tem penas no peito.|Chamar a polícia ambiental|fama9|Acharam outras trinta. Um ano depois, foram ver soltarem. O céu ficou vermelho e azul.|Pôr para fora|fama3 t-2|{b} não dormiu. No dia seguinte, contou tudo a quem devia.
racao|O saco estragado|Três cães passaram mal com a mesma ração.|Recolher tudo e avisar um por um|cx-5 fama9|Foram cento e doze telefonemas. A fábrica ligou depois, para aprender como.|Tirar da prateleira e cobrar a fábrica|cx-1 fama2 qual2|A fábrica pagou. Os três estão gordos e desconfiados.
velho_p|O dono que vai para o hospital|Seu Anísio vai se internar e não tem com quem deixar o gato. Nem com que pagar.|Hospedar sem data|fama8 cx-1|Oito semanas. O gato dormiu na porta em todas. Saíram juntos, magros e afinados.|Levar o gato para visitar|fama9|Entrou numa sacola de frutas. A enfermeira pesou a sacola e piscou.
concurso_p|O júri comprado|No concurso da cidade, sugerem que um presente aos jurados ajudaria o seu candidato.|Mandar o cachorro como ele é|fama6|Quinto lugar. O público gritou o nome dele por dez minutos.|Mandar biscoitos aos jurados, mas dos de cachorro|fama5 t3|Comeram. Elogiaram. Descobriram depois.
filhotes_p|A caixa na chuva|Oito filhotes numa caixa, na chuva, no dia de maior movimento.|Fechar a loja por uma hora|fama7 cx-2|Os clientes ficaram dentro, cada um com um filhote no casaco. Cinco não devolveram.|Dar um para cada funcionário cuidar|t6 fama4|Trabalharam com um bicho no bolso. Foi o melhor atendimento do ano.
peixe_p|O enterro do peixe|Uma menina quer um enterro decente para o Seu Bolinha. Trouxe uma caixa de fósforos.|Fazer no canteiro|fama7|Foram seis pessoas. {c} disse umas palavras: "nadava bem".|Dar um peixe igual|fama-1 cx1|Ela olhou e disse: "esse é outro". Fizeram o enterro depois.
rede_p@1|A loja gigante|Uma loja enorme de bichos abriu no shopping, com escorregador para cães.|Conhecer cada cliente pelo nome|fama6 mov2|Lá, o cachorro é "o próximo". Aqui, é o Farofa.|Abrir aos domingos|mov5 t-3|Domingo é dia de banho e de fofoca. A equipe reveza e reclama em rodízio.
bravo|O cachorro do delegado|O cão do delegado mordeu o balcão, uma cadeira e o moral da equipe.|Aceitar o desafio|cx3 fama5|Era dor de ouvido. Hoje traz a própria toalha.|Indicar um treinador|fama3|O treinador indicou vocês.
alergia_p|O espirro de {b}|{b} descobriu que tem alergia a gato. Trabalha aqui há anos, com amor.|Mudar para os cães e os peixes|t5 qual1|Acena para os gatos pelo vidro. Eles fingem não ver, o que é carinho.|Pagar o tratamento|cx-3 t8|Um ano de injeções. No fim, enfiou o rosto num angorá e respirou.
heroi_p@2|O pequinês valente|Um pequinês hospedado latiu a noite toda. De manhã, viram a porta forçada.|Dar uma medalha e um bife|fama6|Ficou insuportável. Fiscaliza os clientes.|Pôr alarme|cx-3 qual2|O alarme toca com o pequinês. Os dois brigam.
tartaruga@3|A tartaruga da dona Mercês|Dona Mercês tem noventa anos e quer saber quem fica com a tartaruga, que terá mais cem.|Prometer que fica com vocês|fama8|Assinaram um papel. A tartaruga pisou nele: vale como carimbo.|Achar uma família com crianças pequenas|fama7|A mais nova tem dois anos. Vão envelhecer em ritmos diferentes.
livro_p@2|O livro dos boletins|Uma editora quer publicar os boletins da creche.|Publicar|cx6 fama6|O mais citado: "Hoje não fez nada, com muito esforço".|Só com a pata de cada autor na capa|fama8 cx3|Trinta e uma patas carimbadas. A do canto é de {a}, em solidariedade.
separados|Meio cachorro|Um casal se separou e quer dividir o cão: segunda a quarta, quinta a domingo.|Hospedar nos dias de troca|renda3 fama4|Esperam aqui, cada um numa ponta. O cachorro senta no meio exato.|Deixar o cachorro escolher|fama5|Escolheu {c}. Tiveram que recomeçar.
bodas_p@5|O gato da vitrine envelheceu|O gato da vitrine já não sobe sozinho. Olha para o lugar e olha para vocês.|Fazer uma rampa|fama6 t4|Sobe devagar, como rei. A rua cumprimenta.|Descer a vitrine até ele|fama7 cx-1|A vitrine fica agora na altura de quem senta no chão. As crianças acharam ótimo.
furo_p@4|O melhor cliente|Um cachorro vem sozinho toda sexta, senta na balança e espera o biscoito. Ninguém sabe de quem é.|Segui-lo|fama7|Tem cinco casas, cinco nomes e um calendário. Vocês são a sexta.|Dar um crachá|fama6 t3|"Consultor." Passou a vir também às terças.
oferta_p@6|O nome na fachada|Uma marca de ração paga para pôr o nome dela no lugar do seu.|Recusar|fama6 t4|Continuam sendo a loja do gato da vitrine. O gato tem mais fama que a ração.|Aceitar por um ano|cx14 fama-3|Os cães fizeram xixi no letreiro. Todos. Sem combinar.
`
}));
