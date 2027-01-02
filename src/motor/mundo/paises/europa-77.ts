/**
 * VIDA 77 · EUROPA, TERCEIRA LEVA — Dinamarca, Irlanda, Áustria, Tchéquia e Sérvia.
 * Convenções de `europa.ts`; fontes e o que NÃO foi conferido em `docs/notas/FONTES-PAISES-77.md`.
 */
import type { PerfilDePais } from '../tipos';
import { d, g, k, n } from './comum-69';

export const DINAMARCA: PerfilDePais = {
  id: 'DK',
  gentilico: ['dinamarquês', 'dinamarquesa'],
  idiomas: ['dinamarquês', 'inglês'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('84', 'Capital', 1.18, 1.1), d('85', 'Zelândia', 0.94, 0.95), d('83', 'Dinamarca do Sul', 0.92, 0.95), d('82', 'Jutlândia Central', 0.98, 0.98), d('81', 'Jutlândia do Norte', 0.9, 0.93)
  ] },
  cidades: [
    ['Copenhague', '84', 'metropole', 'capital|sede|litoral'], ['Brøndby', '84', 'metropolitana', 'metro:Copenhague'], ['Kongens Lyngby', '84', 'metropolitana', 'metro:Copenhague'], ['Farum', '84', 'metropolitana', 'metro:Copenhague'],
    ['Hvidovre', '84', 'metropolitana', 'metro:Copenhague'], ['Hillerød', '84', 'pequena'], ['Roskilde', '85', 'polo'], ['Køge', '85', 'pequena', 'litoral'], ['Odense', '83', 'capital', 'litoral'], ['Esbjerg', '83', 'polo', 'litoral'],
    ['Vejle', '83', 'polo', 'sede|litoral'], ['Kolding', '83', 'polo', 'litoral'], ['Fredericia', '83', 'pequena', 'litoral'], ['Haderslev', '83', 'pequena'], ['Aarhus', '82', 'capital', 'litoral'], ['Viborg', '82', 'polo', 'sede'],
    ['Horsens', '82', 'polo', 'litoral'], ['Silkeborg', '82', 'polo'], ['Herning', '82', 'polo'], ['Randers', '82', 'polo'], ['Aalborg', '81', 'capital', 'sede|litoral'], ['Hjørring', '81', 'pequena']
  ],
  // Não há salário mínimo na lei: o piso sai do acordo de cada categoria.
  economia: { classes: { vulneravel: 4, trabalhadora: 24, media_baixa: 29, media: 33, alta: 10 }, moradia: 1.15, tributoImportados: 1.9, informalidade: 0.03, inflacao: 0.02, volatilidade: 0.4 },
  trabalho: {
    mesesPagos: 12.12, // o adicional de férias, de 1% do ano
    contribuicao: { aliquota: [0.08, 0.08] }, // a contribuição ao mercado de trabalho, sobre o salário inteiro
    impostoRenda: { isencao: 7500, aliquota: 0.37 }, // municipal e primeira faixa; a faixa de cima não entra no jogo
    rescisao: { nome: 'indenização por tempo de casa', mesesPorAno: 0.1 },
    seguroDesemprego: { meses: 24, reposicao: 0.6 },
    previdencia: { idade: [67, 67], anos: [0, 0], reposicao: 0.55, nome: 'a folkepension' }, concurso: false, contratoFormal: 'contrato por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'folkeskole', medio: 'gymnasium', serieMedio: 'ano', publica: { creche: 'a creche do município', fundamental: 'a folkeskole do bairro', medio: 'o gymnasium público' } },
    ingresso: 'candidatura', exame: { nome: 'studentereksamen', artigo: 'o' }, publicaCobra: 0, bolsa: { nome: 'bolsa do Estado (SU)', teto: 20 }, cotas: false, privadaComum: false,
    notas: { max: 12, aprovacao: 2, casas: 0 }
  },
  politica: {
    sistema: 'monarquia parlamentarista; o primeiro-ministro precisa de não ter maioria contra no Folketing',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 18, casa: 'o Conselho Municipal' },
      deputado_estadual: { titulo: ['conselheiro regional', 'conselheira regional'], anos: 4, idade: 18, casa: 'o Conselho Regional' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 18, casa: 'o Folketing' }
    },
    eleicoes: { local: [2025, 4], geral: [2026, 4] }, mes: 10, obrigatorio: false, partidosReais: false
  },
  militar: {
    servico: 'seletivo', duracao: [{ meses: 4 }, { desde: [2026, 2], meses: 11 }], idade: 18, femininoDesde: 1998, femininoObrigatorioDesde: 2025,
    alistamento: {
      masculino: 'Todo mundo que faz 18 é chamado para o dia da defesa: exame, conversa e um número tirado na sorte. Quem quer servir passa na frente do sorteio.',
      feminino: 'Desde 2025, as mulheres que fazem 18 também são chamadas para o dia da defesa: exame, conversa e um número tirado na sorte. Quem quer servir passa na frente do sorteio.',
      dispensa: ['O número saiu alto: neste ano, você não serve.', 'Tirou um número alto no dia da defesa e não serviu.']
    },
    forcas: { exercito: 'o Exército Real Dinamarquês', marinha: 'a Marinha Real Dinamarquesa', aeronautica: 'a Força Aérea Real Dinamarquesa' }, policia: 'a Polícia dinamarquesa'
  },
  esporte: {
    popularidade: { futebol: 1.3, natacao: 1.0, atletismo: 0.9, volei: 0.7, basquete: 0.6, lutas: 0.7, tenis: 0.9 },
    divisoes: ['3ª Divisão', '2ª Divisão', '1ª Divisão', 'Superliga'], acesso: { troca: [2, 2, 2] },
    clubes: [
      ...k('grande', 'FC Copenhague@Copenhague, Brøndby@Brøndby, Midtjylland@Herning, AGF@Aarhus'),
      ...k('tradicional', 'OB@Odense, AaB@Aalborg, Nordsjælland@Farum, Silkeborg@Silkeborg, Viborg@Viborg, Randers@Randers, Lyngby@Kongens Lyngby, Esbjerg@Esbjerg, Vejle@Vejle'),
      ...k('regional', 'Horsens@Horsens, Sønderjyske@Haderslev, Fredericia@Fredericia, Kolding@Kolding, Hvidovre@Hvidovre, Hillerød@Hillerød, HB Køge@Køge, Aarhus Fremad@Aarhus, Vendsyssel@Hjørring')
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o médico de família da região', custoPlano: 0.5 },
  migracao: { blocos: ['ue'], abertura: 'restrita' },
  sucessao: {
    pais: 'DK', nome: 'Dinamarca', legitima: 1 / 4, necessarios: ['descendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1, 1],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.13, rotuloCusto: 'imposto sobre herança (15% acima da isenção) e taxa do tribunal', vacancia: 'o Estado'
  },
  regras: { trabalho: { minima: 15, aprendiz: { idade: 13, nome: 'trabalho leve depois da escola' } }, escolaObrigatoriaAte: 16, direcao: { provisoria: { idade: 17, nome: 'carteira acompanhada' }, plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1970, 2000], grupos: [
    { id: 'dk', peso: 0.94, sobrenome: 'um',
      masc: g('Jens, Peter, Hans, Niels, Jørgen, Ole, Erik, Poul, Svend, Knud, Kaj, Bent, Finn, Henning, Flemming, Preben, Leif, Kurt, Torben, Carsten',
        'Lars, Michael, Thomas, Henrik, Søren, Martin, Christian, Morten, Anders, Jesper, Rasmus, Mads, Kasper, Jacob, Nikolaj, Mikkel, Brian, Claus, Allan, Kenneth',
        'William, Noah, Oscar, Lucas, Carl, Victor, Malthe, Emil, Alfred, Oliver, August, Magnus, Valdemar, Elias, Aksel, Arthur, Frederik, Anton, Otto, Storm'),
      fem: g('Anna, Kirsten, Inger, Karen, Else, Ruth, Grethe, Birthe, Lis, Bodil, Ellen, Ingrid, Jytte, Tove, Gerda, Lone, Hanne, Annelise, Bente, Ulla',
        'Mette, Anne, Susanne, Camilla, Louise, Charlotte, Maria, Christina, Pia, Trine, Tina, Lene, Helle, Rikke, Line, Stine, Marianne, Dorthe, Katrine, Gitte',
        'Ida, Emma, Alma, Ella, Sofia, Freja, Josefine, Clara, Agnes, Karla, Laura, Olivia, Nora, Luna, Isabella, Lærke, Frida, Ellie, Asta, Mathilde'),
      sobrenomes: n('Nielsen, Jensen, Hansen, Andersen, Pedersen, Christensen, Larsen, Sørensen, Rasmussen, Jørgensen, Petersen, Madsen, Kristensen, Olsen, Thomsen, Christiansen, Poulsen, Johansen, Møller, Mortensen, Knudsen, Jakobsen, Lund, Holm, Schmidt, Eriksen, Kristiansen, Clausen, Simonsen, Svendsen, Andreasen, Iversen, Vestergaard, Østergaard, Dahl, Bach, Friis, Kjær, Nygaard, Winther') },
    { id: 'dk_turco', peso: 0.06, divisoes: ['84', '82'], sobrenome: 'um',
      masc: g('Mehmet, Mustafa, Ali, Ahmet, Hasan, Ibrahim, Hussein, Khaled', 'Murat, Emre, Omar, Yusuf, Bilal, Serkan, Hakan, Samir', 'Adam, Yusuf, Ibrahim, Malik, Ilyas, Zakaria, Emir, Hamza'),
      fem: g('Fatma, Ayşe, Emine, Hatice, Zeynep, Mariam, Khadija, Sevgi', 'Elif, Leyla, Fatima, Yasmin, Songül, Amina, Nadia, Derya', 'Aya, Maryam, Sara, Zeynep, Nour, Hanna, Amira, Lina'),
      sobrenomes: n('Yilmaz, Kaya, Demir, Ahmed, Ali, Hussain, Hassan, Khan, Öztürk, Arslan, Mohammad, Aydin') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Denmark, Individual (25/6/2026)', 'Forsvaret e Reuters (2026): serviço de 11 meses, homens e mulheres',
    'Wikipédia — 2026–27 Danish Superliga e 2026–27 Danish 1st Division (clubes e cidades)', 'Arveloven (lei das sucessões, não relida)'
  ]
};

export const IRLANDA: PerfilDePais = {
  id: 'IE',
  gentilico: ['irlandês', 'irlandesa'],
  idiomas: ['inglês', 'irlandês'],
  divisao: { tipo: ['condado', 'condados'], lista: [
    d('D', 'Dublin', 1.28, 1.15), d('CO', 'Cork', 1.02, 1.02), d('G', 'Galway', 1, 0.96), d('LK', 'Limerick', 0.96, 0.98), d('WD', 'Waterford', 0.9, 0.92), d('LH', 'Louth', 0.95, 0.93), d('SO', 'Sligo', 0.88, 0.9),
    d('WW', 'Wicklow', 1.12, 1), d('WX', 'Wexford', 0.9, 0.88), d('KY', 'Kerry', 0.9, 0.87), d('DL', 'Donegal', 0.8, 0.84), d('WH', 'Westmeath', 0.88, 0.9), d('LD', 'Longford', 0.8, 0.86)
  ] },
  cidades: [
    ['Dublin', 'D', 'metropole', 'capital|sede|litoral'], ['Tallaght', 'D', 'metropolitana', 'metro:Dublin'], ['Swords', 'D', 'metropolitana', 'metro:Dublin'], ['Cork', 'CO', 'capital', 'sede|litoral'], ['Cobh', 'CO', 'pequena', 'litoral'],
    ['Galway', 'G', 'capital', 'sede|litoral'], ['Limerick', 'LK', 'capital', 'sede'], ['Waterford', 'WD', 'polo', 'sede|litoral'], ['Drogheda', 'LH', 'polo', 'litoral'], ['Dundalk', 'LH', 'polo', 'sede|litoral'], ['Sligo', 'SO', 'pequena', 'sede|litoral'],
    ['Bray', 'WW', 'metropolitana', 'metro:Dublin|litoral'], ['Wexford', 'WX', 'pequena', 'sede|litoral'], ['Tralee', 'KY', 'pequena', 'sede|litoral'], ['Ballybofey', 'DL', 'pequena'], ['Athlone', 'WH', 'pequena'], ['Longford', 'LD', 'pequena', 'sede']
  ],
  economia: { classes: { vulneravel: 6, trabalhadora: 27, media_baixa: 28, media: 29, alta: 10 }, moradia: 1.55, tributoImportados: 1.3, salarioMinimo: 2146, informalidade: 0.05, inflacao: 0.02, volatilidade: 0.6 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.042, 0.042] },
    impostoRenda: { isencao: 1667, aliquota: 0.23 }, // 20% e a USC; os créditos fiscais dão a isenção. A faixa de 40% não entra no jogo
    rescisao: { nome: 'statutory redundancy (duas semanas por ano)', mesesPorAno: 0.46 },
    seguroDesemprego: { meses: 9, reposicao: 0.5 },
    previdencia: { idade: [66, 66], anos: [10, 10], reposicao: 0.4, nome: 'a State Pension' }, concurso: true, contratoFormal: 'contrato permanente'
  },
  educacao: {
    etapas: { fundamental: 'primary school', medio: 'secondary school', serieMedio: 'ano', publica: { creche: 'o preschool gratuito', fundamental: 'a national school do bairro', medio: 'a secondary school pública' } },
    ingresso: 'exame_nacional', exame: { nome: 'Leaving Cert', artigo: 'o' }, publicaCobra: 0.2, bolsa: { nome: 'bolsa SUSI', teto: 1.5 }, sistemaDeVagas: 'CAO', cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'república parlamentarista; quem governa é o Taoiseach, escolhido pelo Dáil',
    cargos: {
      vereador: { titulo: ['conselheiro do condado', 'conselheira do condado'], anos: 5, idade: 18, casa: 'o Conselho do Condado' },
      deputado_federal: { titulo: ['deputado (TD)', 'deputada (TD)'], anos: 5, idade: 21, casa: 'o Dáil' }
    },
    eleicoes: { local: [2029, 5], geral: [2029, 5] }, mes: 5, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército da Irlanda', marinha: 'o Serviço Naval', aeronautica: 'o Corpo Aéreo' }, policia: 'a Garda Síochána' },
  esporte: {
    popularidade: { futebol: 1.0, atletismo: 0.9, natacao: 0.8, basquete: 0.6, volei: 0.3, lutas: 1.1, tenis: 0.7 },
    divisoes: ['ligas de condado', 'National League', 'First Division', 'Premier Division'], acesso: { troca: [1, 1, 1] },
    clubes: [
      ...k('grande', 'Shamrock Rovers@Tallaght, Bohemians@Dublin, Shelbourne@Dublin, Cork City@Cork'),
      ...k('tradicional', "St Patrick's Athletic@Dublin, Dundalk@Dundalk, Sligo Rovers@Sligo, Waterford@Waterford, Drogheda United@Drogheda, Galway United@Galway, UCD@Dublin"),
      ...k('regional', 'Athlone Town@Athlone, Bray Wanderers@Bray, Cobh Ramblers@Cobh, Finn Harps@Ballybofey, Kerry FC@Tralee, Longford Town@Longford, Treaty United@Limerick, Wexford FC@Wexford')
    ]
  },
  saude: { sistema: 'misto', redePublica: 'o hospital do HSE', custoPlano: 0.9 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    // Succession Act 1965: a reserva é do cônjuge (um terço com filhos, metade sem); os filhos só podem pedir ao tribunal.
    pais: 'IE', nome: 'Irlanda', legitima: 1 / 3, necessarios: ['conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1, 1],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.06, rotuloCusto: 'imposto sobre herança (acima da isenção) e custas do probate', vacancia: 'o Estado'
  },
  regras: { trabalho: { minima: 16, aprendiz: { idade: 14, nome: 'trabalho leve nas férias' } }, escolaObrigatoriaAte: 16, direcao: { aprendiz: { idade: 17, nome: "learner permit" }, provisoria: { idade: 18, nome: 'carteira de novato (N)' }, plena: 20, autoescolaObrigatoria: true } },
  nomes: { cortes: [1970, 2000], grupos: [
    { id: 'ie', peso: 1, sobrenome: 'um',
      masc: g('Patrick, John, Michael, James, Thomas, William, Joseph, Daniel, Seamus, Denis, Martin, Brendan, Gerard, Noel, Liam, Desmond, Eamon, Kevin, Peter, Francis',
        'David, Brian, Paul, Declan, Conor, Mark, Stephen, Barry, Niall, Colm, Shane, Alan, Ciaran, Darren, Keith, Eoin, Padraig, Donal, Ronan, Fergal',
        'Jack, Noah, Rían, Cillian, Fionn, Oisín, Tadhg, Seán, Charlie, Finn, Harry, Luke, Darragh, Liam, Adam, Cian, Senan, Theo, Bobby, Callum'),
      fem: g('Mary, Margaret, Bridget, Catherine, Kathleen, Elizabeth, Anne, Patricia, Eileen, Nora, Teresa, Breda, Maureen, Josephine, Helen, Sheila, Una, Philomena, Rita, Carmel',
        'Aoife, Ciara, Sinéad, Siobhán, Michelle, Deirdre, Emma, Orla, Niamh, Caroline, Gráinne, Karen, Sharon, Lisa, Louise, Fiona, Róisín, Laura, Maeve, Claire',
        'Grace, Emily, Fiadh, Sophie, Lily, Éabha, Ella, Saoirse, Mia, Amelia, Caoimhe, Robyn, Sadie, Ellie, Freya, Clodagh, Erin, Cara, Hannah, Croía'),
      sobrenomes: n("Murphy, Kelly, O'Sullivan, Walsh, Smith, O'Brien, Byrne, Ryan, O'Connor, O'Neill, O'Reilly, Doyle, McCarthy, Gallagher, Doherty, Kennedy, Lynch, Murray, Quinn, Moore, McLoughlin, O'Carroll, Connolly, Daly, Wilson, Dunne, Brennan, Burke, Collins, Campbell, Clarke, Johnston, Hughes, O'Farrell, Fitzgerald, Brown, Martin, Maguire, Nolan, Flynn, Thompson, O'Callaghan, O'Donnell, Duffy, Mahony, Boyle, Healy, O'Shea, White, Sweeney") }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Ireland, Individual (5/8/2026): PRSI de 4,2%; 20% até 44.000 euros', 'Eurostat/Wikipédia: mínimo de 12,70 euros por hora em 2024 (2.146 por mês)',
    'Wikipédia — 2026 League of Ireland Premier Division e First Division (clubes e cidades)', 'Succession Act 1965 (não relida)'
  ]
};

export const AUSTRIA: PerfilDePais = {
  id: 'AT',
  gentilico: ['austríaco', 'austríaca'],
  idiomas: ['alemão', 'inglês'],
  divisao: { tipo: ['estado', 'estados'], lista: [
    d('9', 'Viena', 1.1, 1.05), d('3', 'Baixa Áustria', 0.95, 0.98), d('4', 'Alta Áustria', 0.95, 1.02), d('6', 'Estíria', 0.93, 0.97), d('7', 'Tirol', 1.1, 0.97), d('2', 'Caríntia', 0.9, 0.94), d('5', 'Salzburgo', 1.12, 1), d('8', 'Vorarlberg', 1.08, 1.03), d('1', 'Burgenland', 0.86, 0.9)
  ] },
  cidades: [
    ['Viena', '9', 'metropole', 'capital|sede'], ['Sankt Pölten', '3', 'polo', 'sede'], ['Wiener Neustadt', '3', 'polo'], ['Mödling', '3', 'metropolitana', 'metro:Viena'], ['Amstetten', '3', 'pequena'], ['Linz', '4', 'capital', 'sede'], ['Wels', '4', 'polo'],
    ['Ried im Innkreis', '4', 'pequena'], ['Graz', '6', 'capital', 'sede'], ['Hartberg', '6', 'pequena'], ['Kapfenberg', '6', 'pequena'], ['Innsbruck', '7', 'capital', 'sede'], ['Klagenfurt', '2', 'polo', 'sede'], ['Wolfsberg', '2', 'pequena'],
    ['Villach', '2', 'polo'], ['Salzburgo', '5', 'capital', 'sede'], ['Bregenz', '8', 'pequena', 'sede'], ['Lustenau', '8', 'pequena'], ['Altach', '8', 'pequena'], ['Eisenstadt', '1', 'pequena', 'sede']
  ],
  // Não há salário mínimo na lei: cada categoria tem o piso do seu acordo coletivo.
  economia: { classes: { vulneravel: 5, trabalhadora: 27, media_baixa: 29, media: 30, alta: 9 }, moradia: 1.15, tributoImportados: 1.2, informalidade: 0.05, inflacao: 0.025, volatilidade: 0.5 },
  trabalho: {
    mesesPagos: 14, // o 13º das férias e o 14º do Natal
    contribuicao: { aliquota: [0.15, 0.1807], teto: 6930 }, impostoRenda: { isencao: 1330, aliquota: 0.27 },
    rescisao: { nome: 'fundo de desligamento (Abfertigung neu)', mesesPorAno: 0.2 },
    seguroDesemprego: { meses: 7, reposicao: 0.55 },
    previdencia: { idade: [65, 65], anos: [15, 15], reposicao: 0.7, nome: 'a pensão pública (PV)' }, concurso: true, contratoFormal: 'contrato por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'Volksschule e Mittelschule', medio: 'Gymnasium', serieMedio: 'ano', publica: { creche: 'o Kindergarten público', fundamental: 'a Volksschule do bairro', medio: 'o Gymnasium público' } },
    ingresso: 'acesso_aberto', exame: { nome: 'Matura', artigo: 'a' }, publicaCobra: 0, bolsa: { nome: 'Studienbeihilfe', teto: 1.5 }, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'república parlamentarista federal; quem governa é o chanceler',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 5, idade: 18, casa: 'o Conselho Municipal' },
      prefeito: { titulo: ['prefeito', 'prefeita'], anos: 5, idade: 18, casa: 'a Prefeitura' },
      deputado_estadual: { titulo: ['deputado estadual', 'deputada estadual'], anos: 5, idade: 18, casa: 'o Landtag' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 5, idade: 18, casa: 'o Nationalrat' }
    },
    eleicoes: { local: [2025, 5], geral: [2029, 5] }, mes: 8, obrigatorio: false, partidosReais: false
  },
  militar: {
    servico: 'obrigatorio', duracao: [{ meses: 8 }, { desde: [2006, 1], meses: 6 }], idade: 18, femininoDesde: 1998, convocacao: [0.85, 0.45],
    alistamento: {
      masculino: 'A carta chama para dois dias de exame. Quem passa escolhe: seis meses de quartel ou nove de serviço civil, quase sempre numa ambulância ou num asilo.',
      feminino: 'O serviço é só dos homens; para as mulheres, a farda é uma escolha, desde 1998.',
      dispensa: ['Você ficou fora do quartel neste ano.', 'Fez o exame militar e não foi para o quartel.']
    },
    forcas: { exercito: 'o Exército austríaco (Bundesheer)', marinha: 'o grupo de barcos do Bundesheer', aeronautica: 'a Força Aérea do Bundesheer' }, policia: 'a Polícia Federal austríaca'
  },
  esporte: {
    popularidade: { futebol: 1.2, natacao: 0.9, atletismo: 0.8, volei: 0.8, basquete: 0.6, lutas: 0.8, tenis: 1.1 },
    divisoes: ['Landesliga', 'Regionalliga', '2. Liga', 'Bundesliga'], acesso: { troca: [3, 2, 1] },
    clubes: [
      ...k('grande', 'Red Bull Salzburg@Salzburgo, Rapid Wien@Viena, Austria Wien@Viena, Sturm Graz@Graz'),
      ...k('tradicional', 'LASK@Linz, Wolfsberger AC@Wolfsberg, Grazer AK@Graz, WSG Tirol@Innsbruck, Wacker Innsbruck@Innsbruck, Admira@Mödling, SV Ried@Ried im Innkreis, First Vienna@Viena'),
      ...k('regional', 'Hartberg@Hartberg, Altach@Altach, Austria Lustenau@Lustenau, Blau-Weiß Linz@Linz, St. Pölten@Sankt Pölten, Austria Salzburg@Salzburgo, Floridsdorfer AC@Viena, Kapfenberger SV@Kapfenberg, Amstetten@Amstetten, Hertha Wels@Wels, Schwarz-Weiß Bregenz@Bregenz')
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o médico do seguro público (ÖGK)', custoPlano: 0.7 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    pais: 'AT', nome: 'Áustria', legitima: 1 / 2, necessarios: ['descendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [2 / 3, 5 / 6],
    representacao: true, colaterais: true, meacao: false, custoTransmissao: 0.03, rotuloCusto: 'inventário no notário (não há imposto sobre herança)', vacancia: 'o Estado'
  },
  regras: { trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { provisoria: { idade: 17, nome: 'carteira antecipada (L17)' }, plena: 18, autoescolaObrigatoria: true }, vidaNoturna: 16 },
  nomes: { cortes: [1970, 2000], grupos: [
    { id: 'at', peso: 0.86, sobrenome: 'um',
      masc: g('Josef, Franz, Johann, Karl, Alois, Anton, Friedrich, Leopold, Herbert, Walter, Helmut, Rudolf, Gerhard, Ernst, Erich, Kurt, Manfred, Otto, Günther, Werner',
        'Thomas, Michael, Andreas, Christian, Markus, Wolfgang, Martin, Stefan, Peter, Robert, Alexander, Daniel, Bernhard, Florian, Christoph, Roland, Gernot, Jürgen, Mario, Harald',
        'Paul, Jakob, Maximilian, Elias, David, Felix, Tobias, Jonas, Noah, Leon, Lukas, Valentin, Leo, Moritz, Raphael, Simon, Fabian, Matteo, Emil, Theodor'),
      fem: g('Maria, Anna, Theresia, Hermine, Gertrude, Elfriede, Margarete, Johanna, Hildegard, Rosa, Frieda, Ingeborg, Christine, Helga, Erika, Edeltraud, Leopoldine, Waltraud, Brigitte, Ilse',
        'Sabine, Claudia, Andrea, Barbara, Petra, Birgit, Michaela, Martina, Karin, Nicole, Daniela, Silvia, Katharina, Doris, Eva, Sandra, Manuela, Verena, Ulrike, Bettina',
        'Emilia, Marie, Lena, Laura, Anna, Valentina, Mia, Hannah, Sophia, Emma, Johanna, Lea, Magdalena, Leonie, Theresa, Paula, Lina, Rosa, Ella, Nora'),
      sobrenomes: n('Gruber, Huber, Wagner, Bauer, Müller, Pichler, Steiner, Moser, Mayer, Hofer, Leitner, Berger, Fuchs, Eder, Fischer, Schmid, Winkler, Weber, Schwarz, Maier, Schneider, Reiter, Mayr, Schmidt, Wimmer, Egger, Brunner, Lang, Baumgartner, Auer, Binder, Lechner, Wolf, Wallner, Aigner, Ebner, Koller, Lehner, Haas, Schuster, Heilig, Haider, Kofler, Strasser, Holzer') },
    { id: 'at_balcas', peso: 0.14, divisoes: ['9', '4', '5'], sobrenome: 'um',
      masc: g('Dragan, Zoran, Mehmet, Mustafa, Milan, Goran, Slobodan, Ali', 'Aleksandar, Nenad, Emre, Dejan, Murat, Marko, Ivan, Hakan', 'Luka, Yusuf, Filip, Emir, Stefan, Nikola, Ömer, Adam'),
      fem: g('Milica, Fatma, Snežana, Ljiljana, Emine, Radmila, Vesna, Ayşe', 'Jelena, Elif, Ivana, Dragana, Zeynep, Marija, Tanja, Derya', 'Mila, Elif, Sara, Ana, Teodora, Azra, Lejla, Una'),
      sobrenomes: n('Jovanović, Petrović, Nikolić, Yilmaz, Marković, Öztürk, Hodžić, Kovačević, Şahin, Ilić, Đorđević, Çelik') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Austria, Individual (23/7/2026): isento até 13.539 euros por ano; 18,07% até 6.930 por mês; 14 salários', 'Euronews (2026): seis meses de quartel ou nove de serviço civil',
    'Wikipédia — 2026–27 Austrian Football Bundesliga; tips.at (2. Liga)', 'ABGB, §§ 744 e 756 (não relido)'
  ]
};

export const TCHEQUIA: PerfilDePais = {
  id: 'CZ',
  gentilico: ['tcheco', 'tcheca'],
  idiomas: ['tcheco', 'inglês'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('PR', 'Praga', 1.3, 1.25), d('ST', 'Boêmia Central', 1.02, 1.02), d('PL', 'Plzeň', 0.95, 0.98), d('US', 'Ústí', 0.8, 0.9), d('LB', 'Liberec', 0.9, 0.93), d('HK', 'Hradec Králové', 0.93, 0.93), d('PA', 'Pardubice', 0.92, 0.92),
    d('JM', 'Morávia do Sul', 1.06, 1.02), d('OL', 'Olomouc', 0.88, 0.92), d('ZL', 'Zlín', 0.88, 0.91), d('MO', 'Morávia-Silésia', 0.82, 0.93), d('JC', 'Boêmia do Sul', 0.92, 0.92)
  ] },
  cidades: [
    ['Praga', 'PR', 'metropole', 'capital|sede'], ['Kladno', 'ST', 'metropolitana', 'metro:Praga'], ['Mladá Boleslav', 'ST', 'pequena'], ['Příbram', 'ST', 'pequena'], ['Plzeň', 'PL', 'capital', 'sede'], ['Ústí nad Labem', 'US', 'polo', 'sede'], ['Teplice', 'US', 'pequena'],
    ['Liberec', 'LB', 'polo', 'sede'], ['Jablonec nad Nisou', 'LB', 'pequena'], ['Hradec Králové', 'HK', 'polo', 'sede'], ['Pardubice', 'PA', 'polo', 'sede'], ['Brno', 'JM', 'metropole', 'sede'], ['Olomouc', 'OL', 'capital', 'sede'],
    ['Zlín', 'ZL', 'polo', 'sede'], ['Uherské Hradiště', 'ZL', 'pequena'], ['Ostrava', 'MO', 'capital', 'sede'], ['Karviná', 'MO', 'pequena'], ['České Budějovice', 'JC', 'polo', 'sede']
  ],
  economia: { classes: { vulneravel: 5, trabalhadora: 32, media_baixa: 30, media: 26, alta: 7 }, moradia: 1.35, tributoImportados: 1.15, salarioMinimo: 18900, informalidade: 0.07, inflacao: 0.025, volatilidade: 0.9 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.116, 0.116] }, impostoRenda: { isencao: 17133, aliquota: 0.15 }, // o crédito de cada contribuinte dá a isenção; 23% só bem acima
    rescisao: { nome: 'indenização de um a três salários', mesesPorAno: 0.4 },
    seguroDesemprego: { meses: 5, reposicao: 0.6 },
    previdencia: { idade: [66, 66], anos: [35, 35], reposicao: 0.45, nome: 'a pensão da ČSSZ' }, concurso: true, contratoFormal: 'contrato por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'základní škola', medio: 'střední škola', serieMedio: 'ano', publica: { creche: 'a mateřská škola', fundamental: 'a základní škola do bairro', medio: 'o gymnázium público' } },
    ingresso: 'candidatura', exame: { nome: 'maturita', artigo: 'a' }, publicaCobra: 0, bolsa: { nome: 'bolsa social', teto: 1.5 }, cotas: false, privadaComum: false
  },
  politica: {
    sistema: 'república parlamentarista bicameral; quem governa é o primeiro-ministro',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 18, casa: 'o Conselho Municipal' },
      deputado_estadual: { titulo: ['conselheiro regional', 'conselheira regional'], anos: 4, idade: 18, casa: 'o Conselho Regional' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 21, casa: 'a Câmara dos Deputados' },
      senador: { titulo: ['senador', 'senadora'], anos: 6, idade: 40, casa: 'o Senado' }
    },
    eleicoes: { local: [2026, 4], geral: [2029, 4] }, mes: 9, obrigatorio: false, partidosReais: false
  },
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército da Tchéquia', marinha: 'a unidade fluvial do Exército', aeronautica: 'a Força Aérea da Tchéquia' }, policia: 'a Polícia da Tchéquia' },
  esporte: {
    popularidade: { futebol: 1.2, tenis: 1.3, volei: 1.0, atletismo: 1.0, natacao: 0.8, basquete: 0.8, lutas: 0.8 },
    divisoes: ['Divize', 'ČFL e MSFL', 'FNL', 'Primeira Liga'], acesso: { troca: [3, 2, 1] },
    clubes: [
      ...k('grande', 'Sparta Praga@Praga, Slavia Praga@Praga, Viktoria Plzeň@Plzeň, Baník Ostrava@Ostrava'),
      ...k('tradicional', 'Sigma Olomouc@Olomouc, Slovan Liberec@Liberec, Zbrojovka Brno@Brno, Bohemians 1905@Praga, Jablonec@Jablonec nad Nisou, Teplice@Teplice, Mladá Boleslav@Mladá Boleslav, Slovácko@Uherské Hradiště, Dukla Praga@Praga'),
      ...k('regional', 'Hradec Králové@Hradec Králové, Pardubice@Pardubice, Zlín@Zlín, Artis Brno@Brno, Karviná@Karviná, Dynamo@České Budějovice, Příbram@Příbram, Ústí@Ústí nad Labem')
    ]
  },
  saude: { sistema: 'universal', redePublica: 'o médico do seguro público (VZP)', custoPlano: 0.5 },
  migracao: { blocos: ['ue'], abertura: 'seletiva' },
  sucessao: {
    pais: 'CZ', nome: 'Tchéquia', legitima: 1 / 4, necessarios: ['descendentes'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.015, rotuloCusto: 'notário (não há imposto sobre herança)', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'O Código Civil tcheco reserva o casamento a um homem e uma mulher. Desde 2025 existe a parceria registrada, com quase os mesmos direitos.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { provisoria: { idade: 17, nome: 'carteira acompanhada' }, plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1970, 2000], grupos: [
    { id: 'cz', peso: 0.97, sobrenome: 'um', flexao: 'cz',
      masc: g('Josef, Jan, Jaroslav, František, Jiří, Václav, Karel, Zdeněk, Miroslav, Vladimír, Stanislav, Antonín, Ladislav, Oldřich, Bohumil, Rudolf, Miloslav, Vlastimil, Otakar, Bedřich',
        'Petr, Martin, Pavel, Tomáš, Michal, Milan, David, Lukáš, Roman, Radek, Marek, Aleš, Libor, Ondřej, Luboš, Robert, Ivo, Daniel, Zbyněk, Vít',
        'Jakub, Matyáš, Vojtěch, Adam, Filip, Dominik, Matěj, Tobiáš, Štěpán, Mikuláš, Antonín, Šimon, Eliáš, Oliver, Jáchym, Kryštof, Teodor, Sebastian, Samuel, Hugo'),
      fem: g('Marie, Anna, Jiřina, Věra, Ludmila, Božena, Květoslava, Zdeňka, Jarmila, Helena, Růžena, Libuše, Drahomíra, Vlasta, Miloslava, Alena, Jaroslava, Blanka, Eliška, Dagmar',
        'Jana, Hana, Lenka, Kateřina, Petra, Lucie, Martina, Veronika, Michaela, Monika, Ivana, Markéta, Zuzana, Pavla, Šárka, Renata, Simona, Radka, Andrea, Ilona',
        'Eliška, Tereza, Natálie, Adéla, Anna, Sofie, Viktorie, Karolína, Ema, Julie, Emma, Rozálie, Barbora, Amálie, Laura, Nela, Kristýna, Mia, Stella, Linda'),
      sobrenomes: n('Novák, Svoboda, Novotný, Dvořák, Černý, Procházka, Kučera, Veselý, Krejčí, Horák, Němec, Marek, Pospíšil, Pokorný, Hájek, Král, Jelínek, Růžička, Beneš, Fiala, Sedláček, Doležal, Zeman, Kolář, Navrátil, Čermák, Urban, Vaněk, Blažek, Kříž, Kratochvíl, Kovář, Kopecký, Bartoš, Vlček, Musil, Šimek, Polák, Konečný, Malý, Čech, Kadlec, Štěpánek, Staněk, Holub, Šťastný, Soukup, Mareš') },
    { id: 'cz_vietna', peso: 0.03, divisoes: ['PR', 'US', 'PL'], sobrenome: 'um',
      masc: g('Hung, Minh, Tuan, Dung, Long, Son', 'Tomáš, Minh, Duc, Nam, Jakub, Viet', 'David, Jakub, Adam, Filip, Daniel, Minh'),
      fem: g('Lan, Hoa, Mai, Huong, Thu, Nga', 'Linh, Lucie, Trang, Anna, Ha, Thao', 'Anna, Linh, Emma, Tereza, Ella, Mai'),
      sobrenomes: n('Nguyen, Tran, Le, Pham, Hoang, Vu, Dang, Bui') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Czech Republic, Individual (27/7/2026): 15% e 23%', 'Eurostat/Wikipédia: mínimo de 18.900 coroas em 2024',
    'Wikipédia — 2026–27 Czech First League (clubes e cidades); Conscription (fim do serviço obrigatório)', 'Código Civil 89/2012, § 1643 (não relido)'
  ]
};

export const SERVIA: PerfilDePais = {
  id: 'RS',
  gentilico: ['sérvio', 'sérvia'],
  idiomas: ['sérvio', 'húngaro', 'inglês'],
  divisao: { tipo: ['região', 'regiões'], lista: [
    d('BG', 'Belgrado', 1.25, 1.25), d('VO', 'Voivodina', 0.97, 0.98), d('SU', 'Šumadija e Oeste', 0.9, 0.88), d('JI', 'Sul e Leste', 0.85, 0.86)
  ] },
  cidades: [
    ['Belgrado', 'BG', 'metropole', 'capital|sede'], ['Zemun', 'BG', 'metropolitana', 'metro:Belgrado'], ['Novi Sad', 'VO', 'capital', 'sede'], ['Subotica', 'VO', 'polo'], ['Pančevo', 'VO', 'metropolitana', 'metro:Belgrado'], ['Zrenjanin', 'VO', 'polo'],
    ['Šabac', 'SU', 'pequena'], ['Kragujevac', 'SU', 'capital', 'sede'], ['Lučani', 'SU', 'pequena'], ['Kruševac', 'SU', 'polo'], ['Ivanjica', 'SU', 'pequena'], ['Čačak', 'SU', 'polo'], ['Novi Pazar', 'SU', 'polo'], ['Užice', 'SU', 'pequena'],
    ['Niš', 'JI', 'capital', 'sede'], ['Surdulica', 'JI', 'pequena'], ['Leskovac', 'JI', 'polo'], ['Zaječar', 'JI', 'pequena']
  ],
  economia: { classes: { vulneravel: 13, trabalhadora: 37, media_baixa: 27, media: 18, alta: 5 }, moradia: 1.3, tributoImportados: 1.2, salarioMinimo: 64554, informalidade: 0.13, inflacao: 0.035, volatilidade: 1 },
  trabalho: {
    mesesPagos: 12, contribuicao: { aliquota: [0.199, 0.199] }, impostoRenda: { isencao: 25000, aliquota: 0.1 },
    rescisao: { nome: 'indenização de um terço de salário por ano', mesesPorAno: 0.33 },
    seguroDesemprego: { meses: 6, reposicao: 0.5 },
    previdencia: { idade: [65, 64], anos: [15, 15], reposicao: 0.45, nome: 'a pensão do PIO' }, concurso: true, contratoFormal: 'contrato por tempo indeterminado'
  },
  educacao: {
    etapas: { fundamental: 'osnovna škola', medio: 'srednja škola', serieMedio: 'ano', publica: { creche: 'o jardim de infância público', fundamental: 'a osnovna škola do bairro', medio: 'a gimnazija pública' } },
    ingresso: 'candidatura', exame: { nome: 'exame de admissão', artigo: 'o' }, publicaCobra: 0.3, bolsa: { nome: 'bolsa do Ministério', teto: 2 }, cotas: false, privadaComum: false,
    notas: { max: 5, aprovacao: 2, casas: 0 }
  },
  politica: {
    sistema: 'república parlamentarista, com presidente eleito pelo voto direto',
    cargos: {
      vereador: { titulo: ['conselheiro municipal', 'conselheira municipal'], anos: 4, idade: 18, casa: 'a Assembleia Municipal' },
      deputado_federal: { titulo: ['deputado', 'deputada'], anos: 4, idade: 18, casa: 'a Assembleia Nacional' }
    },
    eleicoes: { local: [2028, 4], geral: [2027, 4] }, mes: 11, obrigatorio: false, partidosReais: false
  },
  // A volta do serviço (75 dias) foi anunciada, com início previsto para 2027; sem a lei lida, o jogo fica com a regra em vigor: voluntário.
  militar: { servico: 'voluntario', idade: 18, forcas: { exercito: 'o Exército da Sérvia', marinha: 'a Flotilha Fluvial', aeronautica: 'a Força Aérea da Sérvia' }, policia: 'a Polícia da Sérvia' },
  esporte: {
    popularidade: { futebol: 1.3, basquete: 1.5, volei: 1.3, tenis: 1.2, natacao: 0.9, lutas: 1.0, atletismo: 0.8 },
    divisoes: ['Ligas de zona', 'Srpska Liga', 'Prva Liga', 'SuperLiga'],
    clubes: [
      ...k('grande', 'a:Estrela Vermelha@Belgrado, Partizan@Belgrado, a:Vojvodina@Novi Sad'),
      ...k('tradicional', 'OFK Beograd@Belgrado, Čukarički@Belgrado, Radnički Niš@Niš, Radnički 1923@Kragujevac, Novi Pazar@Novi Pazar, Spartak@Subotica, Napredak@Kruševac, Borac@Čačak'),
      ...k('regional', 'IMT@Belgrado, Zemun FK@Zemun, Mačva@Šabac, Mladost@Lučani, Radnik@Surdulica, Železničar@Pančevo, Javor@Ivanjica, Sloboda@Užice, Timok@Zaječar')
    ]
  },
  saude: { sistema: 'universal', redePublica: 'a casa de saúde (dom zdravlja)', custoPlano: 0.5 },
  migracao: { blocos: [], abertura: 'seletiva' },
  sucessao: {
    pais: 'RS', nome: 'Sérvia', legitima: 1 / 2, necessarios: ['descendentes', 'conjuge'], conjugeComDescendentes: true, conjugeComAscendentes: [1 / 2, 1 / 2],
    representacao: true, colaterais: true, meacao: true, custoTransmissao: 0.01, rotuloCusto: 'notário (filhos e cônjuge não pagam imposto)', vacancia: 'o Estado'
  },
  regras: { semCasamentoIgualitario: 'A Constituição sérvia define o casamento como a união de um homem e uma mulher.', trabalho: { minima: 15 }, escolaObrigatoriaAte: 15, direcao: { provisoria: { idade: 17, nome: 'carteira acompanhada' }, plena: 18, autoescolaObrigatoria: true } },
  nomes: { cortes: [1970, 2000], grupos: [
    { id: 'rs', peso: 0.9, sobrenome: 'um',
      masc: g('Milan, Dragan, Milorad, Slobodan, Radomir, Živorad, Dušan, Branko, Petar, Miodrag, Dragoljub, Ljubomir, Radovan, Stevan, Velimir, Čedomir, Vojislav, Bogdan, Momčilo, Tomislav',
        'Zoran, Goran, Nenad, Dejan, Aleksandar, Vladimir, Saša, Marko, Ivan, Miloš, Nebojša, Predrag, Igor, Bojan, Darko, Srđan, Boban, Vladan, Nemanja, Dalibor',
        'Luka, Stefan, Vuk, Lazar, Pavle, Filip, Jovan, Đorđe, Mihajlo, Nikola, Uroš, Viktor, Ognjen, Vasilije, Andrej, Relja, Matija, Strahinja, Konstantin, Aleksa'),
      fem: g('Milica, Radmila, Ljubica, Vera, Olga, Stana, Nada, Desanka, Mirjana, Slavica, Ružica, Anka, Dobrila, Danica, Ljiljana, Zorica, Leposava, Jelica, Dragica, Gordana',
        'Jelena, Ivana, Snežana, Dragana, Marija, Ana, Biljana, Vesna, Jasmina, Tamara, Sanja, Nataša, Maja, Svetlana, Tatjana, Sandra, Aleksandra, Marina, Bojana, Danijela',
        'Sofija, Dunja, Teodora, Mila, Sara, Una, Lena, Anđela, Katarina, Nina, Iva, Nađa, Petra, Helena, Kalina, Tara, Hana, Jana, Ksenija, Maša'),
      sobrenomes: n('Jovanović, Petrović, Nikolić, Marković, Đorđević, Stojanović, Ilić, Stanković, Pavlović, Milošević, Popović, Todorović, Simić, Ristić, Živković, Kostić, Janković, Savić, Mitrović, Radovanović, Lazić, Stefanović, Tomić, Lukić, Obradović, Kovačević, Cvetković, Filipović, Vasić, Milić, Perić, Bogdanović, Mladenović, Đurić, Aleksić, Vuković, Matić, Radović, Antić, Krstić') },
    { id: 'rs_hungaro', peso: 0.05, divisoes: ['VO'], sobrenome: 'um',
      masc: g('István, József, László, Sándor, János, Ferenc', 'Zoltán, Attila, Tibor, Róbert, Csaba, Gábor', 'Dávid, Bence, Máté, Ádám, Levente, Márk'),
      fem: g('Mária, Erzsébet, Ilona, Margit, Katalin, Rozália', 'Ildikó, Tünde, Andrea, Mónika, Éva, Krisztina', 'Anna, Hanna, Emma, Lili, Réka, Zsófia'),
      sobrenomes: n('Nagy, Kovács, Szabó, Tóth, Varga, Molnár, Farkas, Balogh') },
    { id: 'rs_sandzak', peso: 0.05, divisoes: ['SU'], sobrenome: 'um',
      masc: g('Mustafa, Hasan, Ibrahim, Rasim, Sulejman, Ismet', 'Elvis, Emir, Adnan, Mirsad, Senad, Samir', 'Ajdin, Harun, Tarik, Ahmed, Imran, Eldin'),
      fem: g('Fatima, Hatidža, Zumra, Mejra, Sabaheta, Raza', 'Amela, Jasmina, Selma, Aida, Emina, Sabina', 'Amina, Ajša, Merjem, Lejla, Sara, Emina'),
      sobrenomes: n('Hadžić, Ugljanin, Zukorlić, Mujović, Hamidović, Bećirović, Ljajić, Kolašinac') }
  ] },
  fontes: [
    'PwC Worldwide Tax Summaries — Serbia, Individual (7/8/2026): 19,9% do empregado', 'Governo da Sérvia, por compilação: mínimo de 271 dinares líquidos por hora em 2024 (o bruto mensal é conta do jogo)',
    'Wikipédia — 2026–27 Serbian SuperLiga (clubes e cidades); Conscription in Serbia', 'Lei das Sucessões de 1995 (não relida)'
  ]
};

export const PAISES_EUROPA77: PerfilDePais[] = [DINAMARCA, IRLANDA, AUSTRIA, TCHEQUIA, SERVIA];
