/**
 * VIDA 53 · Fase 8 — OS CARGOS VAZIOS GANHAM OFÍCIO. Modelo: Mesa (os casos do ano) + Grupo (os colegas com nome).
 *
 * A auditoria achou profissões jogáveis sem nada próprio: só as cenas genéricas do emprego. Aqui elas entram na mesa do
 * ofício (`v44/oficio/oficio48`: dois casos por ano, colegas de nome, o rival da vaga, a escada) com famílias novas:
 *
 *   O CONSULTÓRIO   nutrição, fisioterapia, farmácia, radiologia, agente de saúde, veterinária e odontologia;
 *   A PRANCHETA     a arquitetura;
 *   A REPARTIÇÃO    o servidor público de carreira;
 *   A AULA          o professor livre (idiomas, música, dança, curso técnico);
 *   O APITO         o árbitro (o estadual, o nacional, o escudo FIFA: a partida polêmica, o vídeo, a pressão);
 *   A COMISSÃO      o técnico principal dos outros esportes (o de futebol tem mesa própria; o auxiliar e a escolinha,
 *                   o ofício da VIDA 30).
 *
 * O registro de quem tem o quê fica em `v53/registroOficios53` (e o teste falha se alguma ocupação ficar sem nada).
 */
import { CASOS48, FAMILIA_DA_OCUPACAO48, FAMILIA_DA_TRILHA, NOME_FAMILIA48, VERBOS_OFICIO48, type ModeloCaso48 } from '../../v44/oficio/oficio48';
import { OCUPACOES, ocupacaoOuNula } from '../../dados/ocupacoes';
import type { Vida } from '../../tipos';

const { ano, nomeCol } = VERBOS_OFICIO48;
const oc = (v: Vida) => (v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId) : undefined);
const trilha = (v: Vida) => oc(v)?.trilha;
const ocId = (v: Vida) => v.trabalho.atual?.ocupacaoId ?? '';

Object.assign(FAMILIA_DA_TRILHA, {
  nutricao: 'consultorio', fisioterapia: 'consultorio', farmacia: 'consultorio', radiologia: 'consultorio', saude_publica: 'consultorio', veterinaria: 'consultorio', odontologia: 'consultorio',
  arquitetura: 'prancheta', publico: 'reparticao',
  idiomas: 'aula', ensino_musica: 'aula', ensino_danca: 'aula', ensino_tecnico: 'aula',
  arbitragem: 'apito'
});
// O técnico principal dos outros esportes (o de futebol tem a mesa própria; o auxiliar e a escolinha, o ofício da VIDA 30).
for (const o of OCUPACOES) if (o.trilha === 'treino' && o.nivel === 5 && o.id !== 'tecnico_futebol') FAMILIA_DA_OCUPACAO48[o.id] = 'comissao';
Object.assign(NOME_FAMILIA48, { consultorio: 'O consultório', prancheta: 'A prancheta', reparticao: 'A repartição', aula: 'A aula', apito: 'O apito', comissao: 'A comissão técnica' });

/** O "paciente" de cada ofício da saúde (o bicho, na veterinária; a comunidade, para o agente). */
const quem = (v: Vida) => (trilha(v) === 'veterinaria' ? 'o dono do cachorro' : trilha(v) === 'saude_publica' ? 'a família da rua de cima' : trilha(v) === 'farmacia' ? 'o cliente do balcão' : 'o paciente');

export const CASOS53B: ModeloCaso48[] = [
  /* --- o consultório (a saúde sem módulo) --- */
  { tipo: 'f8_saude_receita', fam: ['consultorio'], titulo: () => 'O que não está na receita',
    intro: v => (trilha(v) === 'farmacia' ? 'Um senhor quer o antibiótico "que o vizinho tomou", sem receita. Está com dor e com pressa.' : trilha(v) === 'veterinaria' ? 'O dono quer que você receite o remédio de gente que achou na internet. "É mais barato."' : `${quem(v).charAt(0).toUpperCase()}${quem(v).slice(1)} pede para você indicar um remédio que não é da sua área.`),
    respostas: () => [
      { id: 'nao', rotulo: 'Recusar e explicar por quê', sobre: 'O certo. Ele sai bravo — e talvez volte.', rep: 2, padrao: true },
      { id: 'encaminhar', rotulo: 'Encaminhar a quem pode prescrever', sobre: 'Mais tempo de conversa; ninguém sai sem rumo.', estresse: 2, rep: 3, feito: true },
      { id: 'dar', rotulo: 'Ceder "só desta vez"', sobre: 'Resolve agora. O conselho profissional não acha graça.', din: 0.1, risco: { chance: 0.15, texto: 'Deu reação. A denúncia chegou ao conselho; foi advertência, por enquanto.', desemp: -8, estresse: 12 } }
    ] },
  { tipo: 'f8_saude_volume', fam: ['consultorio'], chefia: true, titulo: () => 'A meta de atendimentos',
    intro: (_v, o) => `${nomeCol(o, 'chefe', 'A coordenação')} mandou dobrar a agenda: quinze minutos por pessoa, no máximo.`,
    respostas: () => [
      { id: 'cumprir', rotulo: 'Cumprir a meta', sobre: 'A agenda anda. A conversa fica curta.', desemp: 5, estresse: 6, clima: 4 },
      { id: 'negociar', rotulo: 'Negociar um meio-termo', sobre: 'Vinte minutos e um horário de encaixe.', clima: -1, padrao: true },
      { id: 'recusar', rotulo: 'Recusar por escrito: não dá para atender bem assim', sobre: 'Fica no registro — o seu e o da chefia.', clima: -7, rep: 2 }
    ] },
  { tipo: 'f8_saude_volta', fam: ['consultorio'], titulo: () => 'Quem voltou para agradecer',
    intro: v => (trilha(v) === 'fisioterapia' ? 'O rapaz que chegou de cadeira de rodas depois do acidente entrou andando, com uma caixa de bombom.' : trilha(v) === 'nutricao' ? 'A senhora diabética voltou com os exames: a glicose no lugar, pela primeira vez em dez anos.' : trilha(v) === 'veterinaria' ? 'O cachorro que ninguém achava que ia sobreviver veio fazer a revisão, abanando o rabo.' : 'Alguém que você atendeu anos atrás reconheceu você na rua e fez questão de parar.'),
    respostas: () => [
      { id: 'guardar', rotulo: 'Guardar o momento', sobre: 'É para isso que se faz o que se faz.', estresse: -8, feito: true, padrao: true },
      { id: 'foto', rotulo: 'Pedir para postar a história (com autorização)', sobre: 'Vira propaganda do consultório.', rep: 3, din: 0.2 }
    ] },
  { tipo: 'f8_saude_equip', fam: ['consultorio'], titulo: () => 'O aparelho quebrado',
    intro: v => (trilha(v) === 'radiologia' ? 'O aparelho de raio-X deu erro de calibragem. A fila do pronto-socorro não para.' : trilha(v) === 'odontologia' ? 'O compressor do consultório parou no meio do dia, com agenda cheia.' : 'O equipamento principal parou. O conserto leva semanas e a agenda está cheia.'),
    respostas: () => [
      { id: 'parar', rotulo: 'Parar e esperar o conserto', sobre: 'Seguro. A fila cresce e a reclamação chega.', clima: -3, padrao: true },
      { id: 'improvisar', rotulo: 'Improvisar com o que tem', sobre: 'Ninguém fica sem atendimento. O laudo fica menos confiável.', desemp: 3, risco: { chance: 0.2, texto: 'Um resultado veio errado e precisou ser refeito. A explicação foi longa.', desemp: -5, estresse: 8 } },
      { id: 'comprar', rotulo: 'Pagar um conserto urgente do próprio bolso', sobre: 'Quem é dono faz assim.', din: -1.5, rep: 2 }
    ] },
  { tipo: 'f8_saude_visita', fam: ['consultorio'], quando: v => trilha(v) === 'saude_publica', titulo: () => 'A casa que não abre a porta',
    intro: () => 'Na sua área tem uma casa onde mora uma senhora sozinha, que não atende ninguém há semanas. Os vizinhos dizem que ela piorou.',
    respostas: () => [
      { id: 'insistir', rotulo: 'Voltar todo dia até ela abrir', sobre: 'Paciência de agente de saúde.', estresse: 4, rep: 4, feito: true, padrao: true },
      { id: 'acionar', rotulo: 'Acionar a assistência social', sobre: 'Mais gente cuida; ela pode se sentir invadida.', clima: 2 },
      { id: 'anotar', rotulo: 'Anotar "recusou visita" e seguir', sobre: 'A meta do mês fecha.', desemp: 2, risco: { chance: 0.3, texto: 'Ela foi encontrada caída dias depois. Ninguém te culpou em voz alta.', estresse: 14 } }
    ] },
  { tipo: 'f8_vet_eutanasia', fam: ['consultorio'], quando: v => trilha(v) === 'veterinaria', titulo: () => 'A decisão do dono',
    intro: () => 'O cachorro velho não tem mais tratamento. A família pergunta, chorando, o que você faria no lugar deles.',
    respostas: () => [
      { id: 'honesto', rotulo: 'Dizer a verdade, com cuidado', sobre: 'O dia mais pesado do ofício.', estresse: 10, rep: 3, padrao: true },
      { id: 'tentar', rotulo: 'Propor mais um tratamento caro', sobre: 'Compra tempo e esperança. A conta é alta.', din: 0.8, rep: -2 }
    ] },

  /* --- a prancheta (arquitetura) --- */
  { tipo: 'f8_arq_cliente', fam: ['prancheta'], titulo: () => 'O cliente que copiou da internet',
    intro: () => 'O cliente trouxe a foto de uma casa de revista: "quero igual, no meu terreno de dez metros".',
    respostas: () => [
      { id: 'adaptar', rotulo: 'Adaptar a ideia ao terreno', sobre: 'O trabalho de verdade do arquiteto.', desemp: 4, estresse: 3, feito: true, padrao: true },
      { id: 'copiar', rotulo: 'Fazer o que ele quer', sobre: 'O cliente fica feliz. A casa fica escura.', din: 0.4, rep: -2 },
      { id: 'recusar', rotulo: 'Dizer que assim não assina', sobre: 'Perde o cliente, mantém o nome.', din: -0.3, rep: 2 }
    ] },
  { tipo: 'f8_arq_prefeitura', fam: ['prancheta'], titulo: () => 'O alvará parado',
    intro: () => 'O projeto está há oito meses na prefeitura. Um despachante oferece "acelerar" por um valor por fora.',
    respostas: () => [
      { id: 'esperar', rotulo: 'Esperar o trâmite', sobre: 'O cliente reclama todo mês.', clima: -3, estresse: 4, padrao: true },
      { id: 'pagar', rotulo: 'Pagar o despachante', sobre: 'Sai em duas semanas. É propina com outro nome.', din: -0.5, desemp: 4, risco: { chance: 0.15, texto: 'O despachante foi preso numa operação. O seu nome estava na agenda dele.', desemp: -10, estresse: 15 } },
      { id: 'cobrar', rotulo: 'Ir pessoalmente cobrar o setor', sobre: 'Lento, mas anda.', estresse: 3, desemp: 2 }
    ] },
  { tipo: 'f8_arq_concurso', fam: ['prancheta'], titulo: () => 'O concurso de projeto',
    intro: () => 'Abriu um concurso público para o projeto de uma praça. Ganha um projeto entre centenas.',
    respostas: () => [
      { id: 'entrar', rotulo: 'Entrar (noites e fins de semana)', sobre: 'Um mês sem dormir. Se ganhar, o nome fica na cidade.', estresse: 10, risco: { chance: 0.12, texto: 'O seu projeto ganhou. A praça vai ter o seu traço.', desemp: 12, din: 3 } },
      { id: 'nao', rotulo: 'Deixar para o próximo', sobre: 'A agenda já está cheia.', padrao: true }
    ] },
  { tipo: 'f8_arq_obra', fam: ['prancheta'], titulo: () => 'O mestre de obras mudou o projeto',
    intro: () => 'Na visita à obra, o pé-direito está mais baixo e a janela mudou de lugar. "Ficou mais fácil assim."',
    respostas: () => [
      { id: 'refazer', rotulo: 'Mandar refazer', sobre: 'Atrasa e custa. O projeto é o projeto.', clima: -4, rep: 2, padrao: true },
      { id: 'aceitar', rotulo: 'Aceitar e ajustar o resto', sobre: 'A obra anda; você vai explicar ao cliente.', estresse: 4 }
    ] },

  /* --- a repartição (o servidor público) --- */
  { tipo: 'f8_pub_processo', fam: ['reparticao'], titulo: () => 'O processo do amigo do chefe',
    intro: (_v, o) => `${nomeCol(o, 'chefe', 'A chefia')} pediu para o processo de um conhecido "passar na frente" da fila.`,
    respostas: () => [
      { id: 'fila', rotulo: 'Manter a fila', sobre: 'A lei é a mesma para todos. A chefia não esquece.', clima: -6, rep: 3, padrao: true },
      { id: 'furar', rotulo: 'Passar na frente', sobre: 'Ninguém vê. Quase ninguém.', clima: 5, risco: { chance: 0.15, texto: 'A ouvidoria recebeu denúncia. Abriram uma sindicância.', clima: -10, estresse: 15 } }
    ] },
  { tipo: 'f8_pub_sistema', fam: ['reparticao'], quando: v => ano(v) >= 2005, titulo: () => 'O sistema novo',
    intro: () => 'O órgão trocou o sistema. Ninguém foi treinado, os processos antigos sumiram da tela e o público está na fila.',
    respostas: () => [
      { id: 'aprender', rotulo: 'Aprender sozinho e ensinar os colegas', sobre: 'Vira a referência da seção.', desemp: 5, estresse: 5, colega: { papel: 'parceiro', d: 8 }, feito: true },
      { id: 'papel', rotulo: 'Voltar para o papel enquanto isso', sobre: 'Funciona. Ninguém sabe onde está nada.', padrao: true },
      { id: 'chamado', rotulo: 'Abrir chamado e esperar', sobre: 'O protocolo diz isso.', estresse: 2 }
    ] },
  { tipo: 'f8_pub_cidadao', fam: ['reparticao'], titulo: () => 'O cidadão no balcão',
    intro: () => 'Um senhor está há três horas na fila para um documento que falta um carimbo de outro órgão. Ele grita.',
    respostas: () => [
      { id: 'resolver', rotulo: 'Ligar para o outro órgão e resolver', sobre: 'Não é sua obrigação. Muda o dia dele.', estresse: 3, rep: 3, feito: true },
      { id: 'regra', rotulo: 'Explicar a regra com calma', sobre: 'Ele volta amanhã.', padrao: true },
      { id: 'seguranca', rotulo: 'Chamar a segurança', sobre: 'Resolve o grito. Não resolve o problema.', estresse: -2, rep: -2 }
    ] },
  { tipo: 'f8_pub_greve', fam: ['reparticao'], quando: v => ano(v) >= 1985, titulo: () => 'A greve da categoria',
    intro: () => 'O sindicato aprovou greve por reajuste. Uma parte da seção para, a outra não.',
    respostas: () => [
      { id: 'aderir', rotulo: 'Aderir', sobre: 'O ponto pode ser cortado. A categoria lembra de quem esteve junto.', din: -0.5, clima: -4, colega: { papel: 'parceiro', d: 8 } },
      { id: 'trabalhar', rotulo: 'Continuar trabalhando', sobre: 'O salário segue. O corredor fica frio.', colega: { papel: 'parceiro', d: -6 }, padrao: true }
    ] },

  /* --- a aula (o professor livre) --- */
  { tipo: 'f8_aula_aluno', fam: ['aula'], titulo: () => 'O aluno que quer desistir',
    intro: v => (trilha(v) === 'ensino_musica' ? 'O seu melhor aluno de violão diz que vai parar: "não tenho talento".' : trilha(v) === 'ensino_danca' ? 'A aluna mais dedicada da turma vai parar: os pais acham que dança "não dá futuro".' : trilha(v) === 'idiomas' ? 'Um aluno adulto travou no mesmo nível há um ano e quer desistir.' : 'Um aluno do curso técnico vai largar no meio: arrumou emprego e não dá tempo.'),
    respostas: () => [
      { id: 'conversar', rotulo: 'Conversar com calma (e com a família, se for o caso)', sobre: 'Uma hora a mais, sem cobrar.', estresse: 2, rep: 3, feito: true, padrao: true },
      { id: 'deixar', rotulo: 'Respeitar a decisão', sobre: 'É a vida dele.', din: -0.1 }
    ] },
  { tipo: 'f8_aula_apresentacao', fam: ['aula'], titulo: v => (trilha(v) === 'ensino_musica' ? 'O recital de fim de ano' : trilha(v) === 'ensino_danca' ? 'O espetáculo de fim de ano' : 'A formatura da turma'),
    intro: () => 'O fim do ano chega com a apresentação dos alunos: o teatro alugado, o figurino, os pais na plateia.',
    respostas: () => [
      { id: 'caprichar', rotulo: 'Caprichar (ensaios extras, figurino, programa)', sobre: 'Trabalho dobrado. A turma do ano que vem nasce na plateia.', estresse: 8, din: -0.4, rep: 5, feito: true },
      { id: 'simples', rotulo: 'Fazer simples', sobre: 'Os pais gostam do mesmo jeito.', padrao: true }
    ] },
  { tipo: 'f8_aula_app', fam: ['aula'], quando: v => ano(v) >= 2014, titulo: () => 'O aplicativo que ensina de graça',
    intro: () => 'Metade da turma saiu dizendo que vai aprender pelo aplicativo e por vídeo. A outra metade pergunta se você também dá aula on-line.',
    respostas: () => [
      { id: 'online', rotulo: 'Abrir turmas on-line', sobre: 'Mais alunos, aula mais cansativa.', din: 0.4, estresse: 5 },
      { id: 'presencial', rotulo: 'Apostar no presencial', sobre: 'O que o vídeo não faz: corrigir a postura, o sotaque, o dedo.', rep: 2, padrao: true }
    ] },
  { tipo: 'f8_aula_preco', fam: ['aula'], titulo: () => 'A mensalidade atrasada',
    intro: () => 'Uma família deve três meses. A criança adora a aula e não sabe de nada.',
    respostas: () => [
      { id: 'bolsa', rotulo: 'Dar bolsa até a família se acertar', sobre: 'O bolso sente; a criança não.', din: -0.3, rep: 3, padrao: true },
      { id: 'cobrar', rotulo: 'Cobrar com jeito', sobre: 'Pode ser que paguem, pode ser que sumam.', din: 0.2 }
    ] },

  /* --- o apito (o árbitro) --- */
  { tipo: 'f8_apito_lance', fam: ['apito'], titulo: () => 'O lance do último minuto',
    intro: v => `Último minuto, ${ocId(v) === 'arbitro' ? 'jogo da várzea que vale acesso' : 'clássico com estádio cheio'}. Um atacante cai na área. Você viu de longe.`,
    respostas: v => [
      { id: 'marcar', rotulo: 'Marcar o pênalti', sobre: 'O que pareceu. Um lado vai querer a sua cabeça.', estresse: 8, risco: { chance: 0.4, texto: 'O replay mostrou que não foi. A comissão de arbitragem te afastou por duas rodadas.', desemp: -6, din: -0.3 } },
      { id: 'seguir', rotulo: 'Mandar seguir', sobre: 'Quem não marca também erra.', estresse: 6, risco: { chance: 0.35, texto: 'Foi pênalti claro. Os comentaristas passaram a semana falando de você.', desemp: -5 } },
      ...(ano(v) >= 2018 && ocId(v) !== 'arbitro' ? [{ id: 'video', rotulo: 'Ir ao monitor do vídeo', sobre: 'A decisão fica mais certa; a pressão vem igual.', estresse: 4, rep: 2, padrao: true }] : [{ id: 'assistente', rotulo: 'Consultar o assistente', sobre: 'Ele estava mais perto.', estresse: 3, padrao: true }])
    ] },
  { tipo: 'f8_apito_pressao', fam: ['apito'], titulo: () => 'O recado do dirigente',
    intro: () => 'Na véspera, alguém ligado a um dos clubes te encontra no hotel: "só queremos um jogo justo — bem justo".',
    respostas: () => [
      { id: 'denunciar', rotulo: 'Relatar à comissão de arbitragem', sobre: 'O certo. Você vira assunto.', rep: 4, estresse: 6, padrao: true },
      { id: 'ignorar', rotulo: 'Ignorar e apitar normal', sobre: 'Ninguém fica sabendo.', estresse: 3 },
      { id: 'aceitar', rotulo: 'Entender o recado', sobre: 'É crime. Dinheiro e um medo que não passa.', din: 3, risco: { chance: 0.35, texto: 'A investigação chegou. O seu nome saiu da escala para sempre.', desemp: -30, estresse: 25 } }
    ] },
  { tipo: 'f8_apito_teste', fam: ['apito'], titulo: () => 'O teste físico',
    intro: () => 'O teste físico da federação é daqui a um mês. Quem não passa sai do quadro.',
    respostas: () => [
      { id: 'treinar', rotulo: 'Treinar todo dia', sobre: 'O corpo de árbitro também é ofício.', saude: 3, estresse: 3, desemp: 4, padrao: true },
      { id: 'contar', rotulo: 'Confiar na forma de sempre', sobre: 'A idade não perdoa.', risco: { chance: 0.25, texto: 'Você não fechou o tempo na corrida. Saiu da escala por seis meses.', desemp: -5, din: -0.5 } }
    ] },
  { tipo: 'f8_apito_ameaca', fam: ['apito'], titulo: () => 'A ameaça nas redes',
    quando: v => ano(v) >= 2010, intro: () => 'Depois do jogo, o seu nome está nos assuntos do dia. Tem gente postando o endereço da sua casa.',
    respostas: () => [
      { id: 'policia', rotulo: 'Registrar ocorrência', sobre: 'Proteger a família vem antes.', estresse: 6, padrao: true },
      { id: 'sumir', rotulo: 'Fechar as redes e sumir uns dias', sobre: 'Passa. Sempre passa.', estresse: 3 }
    ] },

  /* --- a comissão técnica (os outros esportes) --- */
  { tipo: 'f8_com_dirigente', fam: ['comissao'], titulo: () => 'O dirigente que escala',
    intro: () => 'O diretor quer que o filho de um patrocinador jogue a final. O menino é esforçado; não é o melhor.',
    respostas: () => [
      { id: 'nao', rotulo: 'Escalar quem merece', sobre: 'O vestiário respeita. O diretor anota.', clima: -6, rep: 3, padrao: true },
      { id: 'ceder', rotulo: 'Dar uns minutos ao menino', sobre: 'Meio-termo. Ninguém fica satisfeito.', clima: 2, estresse: 3 }
    ] },
  { tipo: 'f8_com_estrela', fam: ['comissao'], titulo: () => 'A estrela que não treina',
    intro: v => `${ocId(v).includes('natacao') || ocId(v).includes('atletismo') ? 'O atleta com índice olímpico' : 'O melhor jogador da equipe'} falta aos treinos e chega atrasado nos que vai.`,
    respostas: () => [
      { id: 'barrar', rotulo: 'Barrar até ele se acertar', sobre: 'A regra vale para todos. A equipe perde força agora.', rep: 2, estresse: 5, padrao: true },
      { id: 'conversar', rotulo: 'Conversar a sós', sobre: 'Às vezes tem uma razão que ninguém sabe.', colega: { papel: 'novato', d: 6 } },
      { id: 'fingir', rotulo: 'Fingir que não viu', sobre: 'Os outros viram.', desemp: 2, clima: -2 }
    ] },
  { tipo: 'f8_com_estrutura', fam: ['comissao'], titulo: () => 'A viagem sem estrutura',
    intro: () => 'O campeonato é em outro estado e o clube mandou um ônibus velho, sem fisioterapeuta e com hotel de beira de estrada.',
    respostas: () => [
      { id: 'brigar', rotulo: 'Brigar por estrutura', sobre: 'O clube não gosta de ser cobrado.', clima: -5, rep: 2 },
      { id: 'bolso', rotulo: 'Pagar parte do próprio bolso', sobre: 'O time agradece.', din: -0.6, colega: { papel: 'parceiro', d: 6 } },
      { id: 'ir', rotulo: 'Ir assim mesmo', sobre: 'É o esporte fora do futebol.', estresse: 4, padrao: true }
    ] },
  { tipo: 'f8_com_doping', fam: ['comissao'], titulo: () => 'O suplemento estranho',
    intro: () => 'Um atleta apareceu com um suplemento "importado" que outro preparador indicou. O rótulo não diz tudo.',
    respostas: () => [
      { id: 'proibir', rotulo: 'Proibir até checar', sobre: 'O exame antidoping não perdoa ninguém.', rep: 3, padrao: true },
      { id: 'liberar', rotulo: 'Deixar: é escolha dele', sobre: 'Se der positivo, a comissão também responde.', risco: { chance: 0.25, texto: 'Deu positivo. O atleta foi suspenso e a comissão foi investigada.', desemp: -10, estresse: 15 } }
    ] },
  { tipo: 'f8_com_base', fam: ['comissao'], titulo: () => 'O garoto da base',
    intro: () => 'Um garoto de quinze anos da base treina melhor que metade dos titulares.',
    respostas: () => [
      { id: 'subir', rotulo: 'Subir o garoto', sobre: 'Ele pode explodir — ou queimar cedo.', rep: 3, risco: { chance: 0.5, texto: 'O garoto virou a sensação da temporada. A imprensa lembrou de quem apostou nele.', desemp: 6 } },
      { id: 'esperar', rotulo: 'Esperar mais um ano', sobre: 'Proteger também é treinar.', padrao: true }
    ] }
];

CASOS48.push(...CASOS53B);

export const FAMILIAS53B = ['consultorio', 'prancheta', 'reparticao', 'aula', 'apito', 'comissao'];
