/** VIDA 71 · o instituto público de pesquisa: a pergunta que dura anos, o dado que não vem, quem usa o que você descobriu. */
import { A71 as A, P71 as P, tira71, type Pacote71 } from './tipos';

const ARCOS = [
  A('pe_semente', 'A semente que dorme', 'a semente que dorme', 'No depósito do instituto há um saco de sementes de 40 anos atrás. {a}, que cuida dele, diz que uma parte ainda nasce.', [
    P('Quarenta anos no escuro', 'Se for verdade, há ali algo que nenhuma semente de agora tem. Ninguém nunca contou quantas nascem.', [
      ['Plantar mil e contar todo dia', 3, 0.85, 'Nasceram trezentas e onze. {a} já sabia: "Umas trezentas".', 'As formigas contaram antes.', { e: 2 }, 'mil'],
      ['Plantar vinte para ver', 1, 1, 'Nasceram seis. Pode ser sorte.'],
      ['Anotar tudo o que {a} lembra', 2, 0.8, '{a} lembrava do ano, da chuva e de quem carregou o saco.', '{a} lembrava de três sacos diferentes.', undefined, 'memoria']]),
    P('O calor que falhou', 'No meio do teste, a estufa desligou por duas noites. Metade das mudas morreu. A outra metade cresceu mais.', [
      ['Seguir a metade que cresceu', 3, 0.7, 'O frio acordou alguma coisa. Agora a pergunta é outra, e melhor.', 'Era a metade perto da janela.', undefined, 'frio'],
      ['Refazer tudo do começo', 2, 1, 'Mais um ano, com dois termômetros.', undefined, { e: 3 }],
      ['Descartar e escrever o que deu', 0, 1, 'O artigo tem um parágrafo muito envergonhado.']]),
    P('Quem precisa disso', 'Uma cooperativa quer as sementes já. Uma revista quer que você espere e publique antes.', [
      ['Publicar primeiro, com {a} entre os autores', 3, 0.75, 'O nome de {a} saiu em segundo. {a} comprou nove exemplares.', 'A revista pediu para tirar {a}. Você tirou a revista.', undefined, 'autor'],
      ['Entregar a dez agricultores para testar', 3, 0.65, 'Nove colheram em terra ruim. O décimo comeu as sementes.', 'O ano foi bom para todas as sementes. Não provou nada.'],
      ['Esperar mais um ano de dados', 1, 1, 'Os dados ficaram melhores. A cooperativa, impaciente.']])
  ], [
    [7, 'A semente que dorme está em onze cidades secas. No depósito, o saco ganhou uma placa.', { b: 12, f: 7 }],
    [4, 'Saiu um bom artigo, e trezentas mudas viraram uma horta atrás do prédio.', { b: 8, f: 3 }],
    [0, 'O resto do saco voltou ao escuro, com uma etiqueta nova.', { b: 1 }]], { peso: 2 }),
  A('pe_erro', 'O resultado bonito demais', 'o resultado bonito', 'O seu resultado saiu perfeito. A diretoria já marcou a entrevista. Você tem um incômodo sem nome.', [
    P('Bonito demais', 'Todos os pontos caem na linha. Em dez anos, nunca um ponto seu caiu na linha.', [
      ['Repetir com outro aparelho', 3, 0.85, 'O aparelho antigo arredondava tudo. A linha é bonita porque é falsa.', 'O outro aparelho está emprestado até março.', { e: 2 }, 'aparelho'],
      ['Mostrar a quem mais discorda de você', 3, 0.7, '{r} achou o erro em vinte minutos, com um prazer enorme.', '{r} achou bonito também.', undefined, 'rival'],
      ['Dar a entrevista', 0, 1, 'A foto ficou ótima.', undefined, undefined, 'entrevista']]),
    P('[entrevista?O jornal na parede|A sala de {c}]', '[entrevista?A notícia já saiu, com a sua foto.|{c} espera, com o fotógrafo no corredor.] Você precisa dizer que está errado.', [
      ['Dizer em público, com o erro explicado', 3, 0.85, 'Três outros institutos descobriram que tinham o mesmo aparelho.', 'O jornal publicou a correção na página dos horóscopos.', { e: 3 }, 'publico'],
      ['Avisar só os colegas da área', 2, 1, 'Responderam onze, dois deles com alívio.'],
      ['Refazer em silêncio e corrigir depois', 1, 0.5, 'Deu tempo.', 'Alguém repetiu antes de você.', { e: 5 }]])
  ], [
    [5, 'O artigo mais lido da sua vida é sobre um erro. Hoje todo mundo testa o aparelho antes.', { b: 11, c: 4, f: 5 }],
    [3, 'O resultado novo é feio e verdadeiro. Os pontos voltaram a errar a linha.', { b: 7 }],
    [0, 'Outra equipe achou o erro. A foto do jornal continua na parede de alguém.', { b: -5, f: -5 }]]),
  A('pe_verba', 'A verba que acaba em junho', 'a verba de junho', 'Um estudo de oito anos perde o dinheiro em junho. Faltam só os dois últimos anos, que são os que respondem.', [
    P('Oito anos', 'Setecentas famílias respondem às suas perguntas todo ano. {a} faz as visitas desde a primeira.', [
      ['Escrever o que se perde se parar', 2, 0.8, '{c} leu e levou a folha ao ministério, dobrada no bolso.', '{c} leu e suspirou.', undefined, 'carta'],
      ['Visitar as famílias com {a}', 3, 0.85, 'Um menino do primeiro ano já é mais alto que você e perguntou o que descobriram.', 'Metade estava na praia.', { e: 2 }, 'menino'],
      ['Fazer menos perguntas para gastar menos', 2, 1, 'De quarenta perguntas, sobraram nove. As nove que importavam.']]),
    P('Uma empresa oferece', 'Uma fabricante de leite paga os dois anos, se puder ler tudo antes de sair.', [
      ['Aceitar o dinheiro e recusar a leitura', 3, 0.55, 'Assinaram, depois de três versões do contrato.', 'Eles queriam justamente a leitura.', { e: 2 }],
      ['Dividir o custo com outros dois institutos', 3, 0.7, 'Cada um pôs um terço, e um carimbo.', 'O segundo instituto também acaba em junho.'],
      ['Aceitar tudo', 2, 1, 'O dinheiro chegou na mesma tarde.', undefined, undefined, 'leite']]),
    P('Os dois últimos anos', '[menino?O menino agora ajuda nas visitas.|{a} quer se aposentar no fim do estudo.] A resposta aparece, e contraria metade do que se dizia.', [
      ['Contar primeiro às famílias', 3, 1, 'Foi numa quadra de escola. Vieram seiscentas e doze.', undefined, { f: 5 }],
      ['[leite?Publicar, mesmo sem o "sim" da empresa|Publicar inteiro, com os dados abertos]', 3, 0.75, 'Leram em outros países, e pediram o questionário das nove perguntas.', 'Um crítico achou nove perguntas pouco.'],
      ['Publicar só a parte que agrada', 0, 1, 'Agradou.', undefined, { f: -5 }, 'agradou']])
  ], [
    ['agradou', 'O estudo saiu pela metade. Anos depois, {a} perguntou pela outra.', { b: -2, f: -5 }],
    [7, 'Dez anos, setecentas famílias, uma resposta. Mudaram a merenda das escolas por causa dela.', { b: 12, f: 8 }],
    [4, 'O estudo terminou. As nove perguntas ficaram famosas.', { b: 8, f: 3 }],
    [0, 'Parou em junho, no oitavo ano. As caixas estão guardadas, em ordem.', { b: 0, f: -5 }]], { quando: q => q.ano >= 1950 }),
  A('pe_bolsista', '{n} quer outra coisa', 'a pergunta da bolsa', '{n} chegou com uma bolsa para ajudar na sua pesquisa. Na segunda semana, veio com uma pergunta própria.', [
    P('A pergunta de {n}', 'É uma pergunta boa. Melhor que a sua, você pensa às três da manhã.', [
      ['Dar um dia por semana para a pergunta', 2, 1, 'Às sextas, {n} chega antes de abrirem o prédio.', undefined, undefined, 'sexta'],
      ['Trocar o rumo da pesquisa', 3, 0.5, 'Você apagou o quadro. Os dois ficaram olhando o quadro vazio, felizes.', 'O quadro novo durou um semestre.', { e: 3 }, 'trocou'],
      ['Pedir foco no que foi combinado', 1, 1, '{n} fez tudo certo e guardou a pergunta num caderno.']]),
    P('De quem é', 'Deu certo. Vai sair um artigo, e {r} sugere que o seu nome venha na frente: "é a tradição".', [
      ['Pôr {n} na frente', 3, 1, '{n} leu a capa e saiu da sala para respirar.', undefined, { f: 4 }, 'frente'],
      ['Pôr os dois, em ordem alfabética', 2, 1, 'O alfabeto foi justo com alguém.'],
      ['Seguir a tradição', 0, 1, '{n} agradeceu. A próxima ideia foi contada a outra pessoa.', undefined, { f: -3 }]])
  ], [
    [4, '{n} hoje dirige um laboratório e começa toda palestra contando das sextas-feiras.', { b: 9, f: 7 }],
    [2, 'O artigo saiu. {n} foi estudar fora e escreve em dezembro.', { b: 6, f: 3 }],
    [0, '{n} terminou a bolsa e devolveu a chave num envelope.', { b: 2, f: -2 }]], { quando: q => q.ano >= 1950 }),
  A('pe_politica', 'O relatório que ninguém quer agora', 'o relatório', 'O seu relatório diz o contrário do discurso do ministro. A inauguração é em dez dias.', [
    P('Dez dias', '{c} pede que você "melhore a linguagem". A linguagem está ótima. O que incomoda é o número.', [
      ['Melhorar a linguagem e manter o número', 3, 0.8, 'Ficou tão claro que até o motorista do ministro entendeu.', '{c} devolveu com o número circulado.', { e: 2 }, 'numero'],
      ['Oferecer explicar pessoalmente', 3, 0.55, 'O ministro ouviu, franziu a testa e pediu o gráfico.', 'Mandaram um assessor com pressa.'],
      ['Guardar até passar a inauguração', 1, 1, 'A inauguração foi linda.', undefined, undefined, 'guardou']]),
    P('Um telefonema do jornal', 'Alguém contou que o relatório existe. {a}, do jornal, pergunta só se é verdade.', [
      ['Dizer que existe e que é público', 3, 0.8, '{a} pediu uma cópia pelo caminho certo, e ele funcionou.', '{a} publicou antes de ler.', { e: 3 }],
      ['Mandar falar com {c}', 2, 1, '{c} disse "sim" e desligou depressa.'],
      ['Negar', -1, 1, '{a} já tinha a página quatro.', undefined, { f: -4 }, 'negou']])
  ], [
    ['negou', 'O jornal pôs a página quatro ao lado da sua resposta.', { b: -6, e: 5 }],
    [5, 'O número foi aceito, e a obra mudou de lugar. O ministro fala disso como se fosse ideia dele.', { b: 11, f: 5 }],
    [3, 'O relatório saiu em janeiro, com pouca festa e muita consulta.', { b: 7 }],
    [0, 'O relatório está na biblioteca, entre dois atlas. [guardou?Só você retirou até hoje.|Três pessoas já pediram.]', { b: 1, f: -3 }]], { quando: q => q.ano >= 1946 }),
  A('pe_volta', '{a} usou a sua ideia', 'a visita de quem usou', '{a}, de {antes}, apareceu no instituto com uma foto: alguém está usando o que você descobriu, de um jeito que você não previu.', [
    P('A foto', 'Na foto há um balde, um cano e gente sorrindo. Funciona. Pela sua teoria, não deveria.', [
      ['Ir lá ver', 3, 0.85, 'Ficava a nove horas de estrada. O segredo era o balde.', 'Quando você chegou, tinham trocado o balde.', { e: 2 }, 'balde'],
      ['Pedir que mandem medidas', 2, 0.75, 'Mandaram as medidas em palmos. Batem.', 'Mandaram outra foto.'],
      ['Explicar por que não funciona', 0, 1, '{a} ouviu até o fim e mostrou a foto de novo.']]),
    P('Mudar a teoria', '[balde?O balde estraga onze páginas suas.|A foto estraga onze páginas suas.] {a} pergunta se isso é ruim.', [
      ['Reescrever as onze páginas', 3, 0.9, 'Ficaram seis, e melhores.', 'Ficaram vinte, e confusas.', { e: 2 }],
      ['Chamar quem fez o balde para falar no instituto', 3, 0.8, 'O auditório nunca riu tanto nem anotou tanto.', 'O projetor queimou no terceiro minuto.'],
      ['Pôr uma nota no fim', 1, 1, 'A nota é a parte mais lida.']])
  ], [
    [5, 'O instituto adotou o balde. {a} é convidad{a:o|a} de honra todo ano e leva o cano.', { b: 11, f: 6 }],
    [2, 'A teoria ganhou uma exceção com endereço e telefone.', { b: 7, f: 3 }],
    [0, 'A foto está no seu mural. Você ainda acha que não deveria funcionar.', { b: 2 }]], { volta: 'bem' }),
  A('pe_planta', 'A praga que veio com a chuva', 'a praga', 'Uma praga nova come as lavouras de três cidades. Pedem ao instituto uma resposta para ontem.', [
    P('Para ontem', '{a} perdeu metade do que plantou e trouxe uma folha roída, dentro de um livro de orações.', [
      ['Ir para a lavoura com {a}', 3, 0.85, 'O bicho só come de noite. De dia, dorme embaixo da folha.', 'O bicho mudou de lavoura naquela semana.', { e: 2 }, 'noite'],
      ['Procurar nos arquivos do instituto', 2, 0.75, 'Houve uma igual há sessenta anos. Foi embora com um passarinho.', 'Os arquivos falam de outro bicho, parecido.', undefined, 'passaro'],
      ['Recomendar o veneno mais forte', 1, 0.5, 'Matou o bicho.', 'Matou tudo, menos o bicho.', undefined, 'veneno']]),
    P('Um teste em três cercados', 'O dinheiro dá para três cercados. As cidades querem uma resposta única.', [
      ['Testar três jeitos diferentes', 3, 0.85, 'Ganhou o mais barato: [passaro?poleiros para o passarinho.|lampiões e uma bacia de água.]', 'Uma vaca entrou no segundo cercado.'],
      ['Testar o mesmo jeito nos três', 2, 0.7, 'Deu certo nos três.', 'Deu igual nos três: nada.'],
      ['Pular o teste e ensinar o que parece certo', 1, 0.45, 'Era o certo.', 'Parecia.', { e: 3 }]])
  ], [
    ['veneno', 'A praga foi embora por um ano e voltou mais forte. Agora pedem o outro jeito.', { b: -1, f: -2 }],
    [5, 'As três cidades colheram. {a} devolveu a folha roída, agora numa moldura.', { b: 11, f: 6 }],
    [3, 'A praga diminuiu. A lavoura também, um pouco.', { b: 7 }],
    [0, 'A praga foi embora sozinha, sem deixar explicação.', { b: 1 }]], { rumo: 'campo' }),
  A('pe_agua', 'A nascente que secou', 'a nascente', 'Uma nascente que nunca secou, secou. {a} mora ao lado e tem 81 anos de observação.', [
    P('81 anos', '{a} sabe em que ano a água subiu e em que dia baixou. Nada disso está em papel nenhum.', [
      ['Transformar a memória de {a} em tabela', 3, 0.85, 'A tabela tem casamentos, enchentes e uma vaca que caiu no poço.', '{a} se cansou no terceiro casamento.', undefined, 'tabela'],
      ['Medir os poços da redondeza', 3, 0.75, 'Todos desceram no mesmo mês em que abriram um poço grande, morro acima.', 'Cada poço conta uma história.', { e: 2 }, 'poco'],
      ['Esperar a estação das chuvas', 1, 1, 'Choveu. A nascente continuou seca.']]),
    P('Morro acima', 'O poço grande é de uma fábrica de bebidas, com licença e tudo.', [
      ['Levar os dados à prefeitura', 2, 0.7, 'Limitaram o poço aos meses de chuva.', 'A prefeitura bebe da fábrica.'],
      ['Propor à fábrica medir junto', 3, 0.6, 'O próprio engenheiro deles ficou preocupado.', 'Eles mediram num domingo.'],
      ['Replantar as árvores do alto', 3, 0.7, 'Levou quatro anos e duzentas mudas, regadas de balde.', 'As cabras gostaram muito.', { e: 2 }]])
  ], [
    [5, 'A nascente voltou, fina, numa manhã de maio. {a} bebeu o primeiro copo.', { b: 11, f: 8 }],
    [3, 'A água voltou na metade do ano. Na outra, vem de caminhão.', { b: 7, f: 1 }],
    [0, 'A nascente está no seu artigo. Só no artigo.', { b: 2, f: -4 }]], { rumo: 'campo', idades: [89, 40], quando: q => q.ano >= 1950 }),
  A('pe_febre', 'A febre de quinta-feira', 'a febre do bairro', 'Num bairro, as crianças têm febre às quintas. Só às quintas.', [
    P('Só às quintas', '{a}, do posto de saúde, notou antes de todo mundo e anotou num calendário de açougue.', [
      ['Pôr as casas num mapa', 3, 0.85, 'Todas ficam na mesma rua que a feira de quarta.', 'O mapa ficou lindo e redondo.', undefined, 'mapa'],
      ['Conversar com as mães', 2, 0.8, 'Na quarta, tomam caldo de cana na feira. O gelo vem de outro lugar.', 'Cada mãe tem uma teoria, e todas são boas.', undefined, 'gelo'],
      ['Examinar as crianças na sexta', 1, 1, 'Na sexta estão ótimas e correndo.']]),
    P('O gelo', '[gelo?O gelo vem de um depósito sem higiene.|Falta achar o que há na feira.] O dono do depósito é padrinho de meio bairro.', [
      ['Examinar o gelo e mostrar a ele primeiro', 3, 0.8, 'Ele viu pelo microscópio e fechou o depósito com as próprias mãos.', 'Ele disse que o microscópio estava sujo.'],
      ['Avisar o bairro num cartaz simples', 2, 0.85, 'Uma criança desenhou o cartaz. Ninguém mais tomou gelo na quarta.', 'Acharam que era propaganda de sorvete.'],
      ['Mandar o relatório à secretaria', 1, 0.6, 'Fecharam em três semanas.', 'O relatório chegou com febre: ninguém tocou nele.']])
  ], [
    [5, 'Acabou a febre das quintas. O calendário do açougue está no museu do instituto.', { b: 11, f: 7 }],
    [3, 'A febre ficou rara. O depósito ganhou azulejo.', { b: 7, f: 3 }],
    [0, 'A feira mudou para sexta. A febre, para sábado.', { b: 1, f: -3 }]], { rumo: 'saude', quando: q => q.ano >= 1920 }),
  A('pe_remedio', 'O chá da avó de {a}', 'o chá', '{a} diz que o chá da avó tira a dor. O instituto riu. Você pediu uma xícara.', [
    P('Uma xícara', 'O chá tem sete folhas. A avó, que já morreu, nunca disse quanto de cada.', [
      ['Testar folha por folha', 3, 0.8, 'Seis não fazem nada. A sétima faz.', 'Sozinha, nenhuma faz nada.', { e: 2 }, 'setima'],
      ['Testar o chá inteiro contra água quente', 3, 0.7, 'O chá ganhou da água, por pouco e com certeza.', 'A água quente também tira a dor.', undefined, 'agua'],
      ['Publicar a história de {a}', 1, 1, 'Muita gente escreveu contando da própria avó.']]),
    P('De quem é o chá', 'Uma empresa quer comprar a descoberta. {a} pergunta se vão pôr o nome da avó.', [
      ['Exigir que a família de {a} participe', 3, 0.7, 'Está no contrato, com o nome da avó por extenso.', 'A empresa disse que avó todo mundo tem.', undefined, 'avo'],
      ['Deixar livre para qualquer um usar', 3, 0.8, 'Os postos de saúde plantaram a sétima folha no quintal.', 'Três empresas usaram, e nenhuma disse de onde veio.'],
      ['Vender pelo instituto', 1, 1, 'O dinheiro comprou um microscópio com placa.']])
  ], [
    [5, 'A sétima folha está nos postos. [avo?Na embalagem há um desenho da avó de {a}, de avental.|{a} dá palestras e leva a chaleira.]', { b: 12, f: 7 }],
    [3, 'O chá funciona um pouco. Está escrito, com números.', { b: 7, f: 2 }],
    [0, 'Não se provou nada. Você continua tomando.', { b: 1, f: 2 }]], { rumo: 'saude', quando: q => q.ano >= 1950 }),
  A('pe_velhos', 'A máquina que lê letra ruim', 'a máquina de ler', 'O instituto guarda dois milhões de fichas escritas à mão. Você quer que uma máquina aprenda a ler.', [
    P('Letra de médico', 'A máquina acerta metade. {a}, que escreveu parte das fichas, acerta todas e está de saída para a aposentadoria.', [
      ['Pôr {a} para ensinar a máquina', 3, 0.85, '{a} corrige a máquina em voz alta, como quem educa um neto.', '{a} e a máquina se desentenderam no sete.', undefined, 'ensina'],
      ['Dar mais fichas à máquina', 2, 0.75, 'Ela melhorou até na letra {1990?do diretor|do antigo diretor}.', 'Ela aprendeu os erros também.'],
      ['Contratar gente para digitar', 1, 1, 'Digitam bem. Terminam em 40 anos.']]),
    P('O que ela achou', 'Lendo tudo, a máquina mostrou algo que ninguém procurava: uma cidade onde quase ninguém adoecia.', [
      ['Conferir ficha por ficha, à mão', 3, 0.8, 'Era verdade. E ninguém sabe por quê, o que é ótimo.', 'O carimbo daquela cidade é que estava sem tinta.', { e: 2 }],
      ['Ir até a cidade', 3, 0.65, 'Comem tarde, andam muito e não souberam explicar.', 'A cidade virou uma represa.'],
      ['Publicar o que a máquina disse', 0, 0.5, 'Era verdade.', 'Era tinta.', undefined, 'pressa']])
  ], [
    [5, 'As fichas estão abertas a quem quiser. A máquina tem o apelido de {a}.', { b: 11, f: 5 }],
    [3, 'Um milhão de fichas lidas. A outra metade espera a letra melhorar.', { b: 7 }],
    [0, 'A máquina foi desligada. As fichas continuam ilegíveis e em ordem.', { b: 1 }]], { rumo: 'dados', quando: q => q.ano >= 1985, idades: [66, 40] }),
  A('pe_mapa', 'O mapa com uma rua a mais', 'o mapa errado', 'No mapa oficial há uma rua que não existe. Ela aparece em todos os mapas desde a primeira edição.', [
    P('A rua', '{a} mora no lugar da rua e recebe cartas para números que não existem.', [
      ['Procurar o primeiro mapa', 3, 0.75, 'Quem desenhou pôs a rua de propósito, para saber quem copiava.', 'O primeiro mapa já copiava outro.', undefined, 'armadilha'],
      ['Medir o bairro de novo', 2, 1, 'Faltam três ruas de verdade e sobra uma inventada.', undefined, { e: 2 }, 'medida'],
      ['Apagar a rua e seguir', 1, 1, 'As cartas passaram a voltar.']]),
    P('O que mais está errado', '[medida?Se num bairro faltam três ruas, imagine na cidade.|Onde há um erro, costuma haver outros.] Quem não está no mapa não tem escola, nem ambulância.', [
      ['Refazer com os moradores, a pé', 3, 0.8, 'Duzentas crianças com pranchetas acharam quarenta ruas sem nome.', 'Cada morador deu um nome diferente à própria rua.', { e: 2 }, 'nomes'],
      ['Comparar com as contas de luz', 2, 0.8, 'Onde há conta, há casa. São seis mil casas novas.', 'Onde falta mapa falta luz também.'],
      ['Corrigir só o bairro de {a}', 1, 1, '{a} recebeu a primeira carta com o próprio endereço.']])
  ], [
    [5, 'O mapa novo tem quarenta ruas a mais. [nomes?Uma tem o nome da criança que a encontrou.|A ambulância já sabe chegar.]', { b: 11, f: 6 }],
    [3, 'O bairro existe, oficialmente. O resto da cidade está na lista.', { b: 7, f: 2 }],
    [0, 'A rua inventada continua no mapa. {a} pôs uma placa.', { b: 1, f: 1 }]], { rumo: 'dados', quando: q => q.ano >= 1935 })
];
type C = [t: string, x: string, tres: [number, string], uma: [number, string], nao: [number, string]];
const TESTES: C[] = [
  ['Um resultado que mudaria tudo', 'Apareceu uma vez, numa sexta à noite.', [1, 'apareceu nas três. Alguém gritou no corredor.'], [0.4, 'apareceu de novo. Falta certeza.'], [0, 'virou lenda do laboratório.']],
  ['O que todo mundo já sabe', 'Cinco grupos já mediram. Deu sempre igual.', [0.2, 'deu igual, três vezes.'], [0.5, 'deu igual.'], [1, 'continua igual sem você.']],
  ['A pergunta de uma escola', 'Uma turma de 10 anos quer saber se formiga dorme.', [0.6, 'dorme, dorme e dorme.'], [1, 'dorme, em cochilos. A turma mandou desenhos.'], [0.1, 'a turma perguntou de novo.']],
  ['O aparelho novo', 'Ainda não se sabe se ele mede direito.', [1, 'mede um pouco para mais. Bom saber.'], [0.4, 'parece bom.'], [0, 'mediu errado o ano inteiro.']],
  ['Um pedido do diretor', 'Ele leu uma coisa numa revista de avião.', [0.1, 'três vezes nada.'], [0.8, 'nada, e o diretor ficou satisfeito.'], [0.6, 'ele leu outra revista.']],
  ['A amostra que está acabando', 'Sobrou para três testes. Não há outra no mundo.', [1, 'acabou, e a resposta é firme.'], [0.5, 'sobraram dois testes e uma dúvida.'], [0.3, 'continua guardada, um pouco mais velha.']],
  ['O dado que contraria você', 'Um só ponto fora do lugar. Incomoda.', [1, 'o ponto estava certo. Você, não.'], [0.4, 'saiu do lugar outra vez.'], [0, 'alguém achou o ponto antes.']],
  ['A curiosidade de {p}', '{p} aposta um café que açúcar muda o resultado.', [0.3, 'café pago três vezes.'], [1, 'mudou! Você pagou o café.'], [0.4, '{p} toma café olhando para você.']],
  ['A confirmação de um rival', '{r} publicou algo parecido e pede que alguém repita.', [0.9, 'confirmou nas três. {r} citou você.'], [0.6, 'confirmou uma vez.'], [0.2, '{r} notou o silêncio.']],
  ['Uma ideia boa e cara', 'Gasta meio ano de material por tentativa.', [0.3, 'deu certo e esvaziou o armário.'], [1, 'deu uma pista, por um preço justo.'], [0.4, 'ficou para quando houver dinheiro.']],
  ['A receita antiga', 'Está no caderno de quem se aposentou, com uma mancha no lugar da medida.', [0.8, 'na terceira, acertaram a mancha.'], [0.3, 'faltou alguma coisa.'], [0.5, 'o caderno voltou para a gaveta.']],
  ['O que a cidade está perguntando', 'A água está com gosto. Querem saber hoje.', [1, 'era ferrugem, sem perigo, com certeza.'], [0.5, 'parecia ferrugem.'], [0, 'a cidade comprou água em garrafa e parou de perguntar.']]
];
export const PESQUISA71: Pacote71 = {
  id: 'pesquisa', ocupacoes: ['pesquisador_instituto'], rotulo: 'A pesquisa', titulo: 'A sua pesquisa', oque: 'Uma pergunta que dura anos',
  anda: { nome: 'A resposta', mais: 'a resposta chega mais perto', muito: 'a resposta chega bem mais perto', menos: 'a resposta se afasta', igual: 'a resposta fica como está', niveis: ['longe', 'uma pista', 'perto', 'quase certa'] },
  nome: ['o seu nome no instituto sobe', 'o seu nome no instituto cai'], pega: 'Seguir esta pergunta',
  rumos: [
    { id: 'campo', nome: 'Terra e água', sobre: 'Lavoura, praga, nascente e gente que observa há oitenta anos.' },
    { id: 'saude', nome: 'Saúde', sobre: 'Febres com dia marcado e o chá da avó.' },
    { id: 'dados', nome: 'Mapas e registros', sobre: 'Fichas antigas, ruas que não existem e quem ficou de fora da conta.' }],
  arcos: ARCOS,
  ronda: (_r, _g, _q, n, fixo) => ({ t: 'O que repetir neste ano', x: 'O material dá para cinco testes. Repetir três vezes dá certeza; uma vez dá uma ideia.', lim: 5, un: ['teste', 'testes'], botao: 'Fechar o plano do ano',
    cartas: tira71(fixo, TESTES, n, 4).map(c => ({ t: c[0], x: c[1], ops: ([['Três vezes', 3, c[2]], ['Uma vez', 1, c[3]], ['Deixar de fora', 0, c[4]]] as const).map(([r, custo, [vale, deu]]) => ({ r, custo, vale, deu })) })) })
};
