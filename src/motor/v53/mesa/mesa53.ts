/**
 * VIDA 53 · Fase 5.3 — OS POOLS PEQUENOS DA MESA. Modelo: Mesa.
 *
 * A mesa do e-sports tinha 7 assuntos possíveis (dois só dela); com dois a quatro por ano, tudo se repetia em três
 * temporadas. Agora são cerca de 25: o patch que muda o meta, o rival que provoca no chat, a troca de função, o
 * campeonato no exterior, o visto negado, a casa da org, o salário atrasado, a acusação de trapaça, o colega que joga
 * para o adversário, o fim do jogo. E os perfis com pouca coisa (a escrita, a luta) ganham os seus.
 *
 * Entram na mesma lista da VIDA 42 (o mesmo sorteio e a mesma memória: nada volta antes de seis anos).
 */
import { idade } from '../../nucleo';
import { somarAoNome } from '../../sistemas/notoriedade';
import { nome42 } from '../../v42/comum42';
import { MODELOS42, VERBOS_MESA42, type Ctx, type Modelo42 } from '../../v42/mesa42';

const { escala, din, R, tor, conf, fas, grupo, estresse, bonus, arco, op } = VERBOS_MESA42;
const esports = (c: Ctx) => c.fam === 'esports';
const luta = (c: Ctx) => c.fam === 'luta';
const escrita = (c: Ctx) => c.ling === 'escrita';
const org = (c: Ctx) => c.esp?.clube ?? 'a organização';

const ESPORTS53: Modelo42[] = [
  { id: 'e53_patch', area: 'esporte', quando: esports, peso: 2,
    montar: () => ({ titulo: 'O patch que mudou o jogo', texto: 'A atualização nova virou o meta de cabeça para baixo. O personagem que você domina ficou fraco; o time precisa se adaptar em três semanas.',
      opcoes: [
        op('aprender', 'Virar a noite aprendendo o novo meta', 'Você chega pronto; o corpo cobra.', c => { bonus(c, 'nota', 0.15); estresse(c, 6); return 'Três semanas de madrugada. Na estreia, você era o único que já sabia o caminho.'; }),
        op('insistir', 'Insistir no seu personagem', 'Pode surpreender. Pode afundar.', (c, _d, r) => { if (r.chance(0.4)) { bonus(c, 'nota', 0.2); somarAoNome(c.v, 'esporte', 0.8); return 'Ninguém esperava. O "personagem morto" ganhou duas séries seguidas na sua mão.'; } bonus(c, 'nota', -0.15); return 'O personagem estava fraco mesmo. O chat não perdoou.'; }),
        op('time', 'Pedir ao coach uma estratégia de time', 'Mais lento, mais sólido.', c => { grupo(c, 4, /coach/); bonus(c, 'nota', 0.05); return 'O coach montou um plano. Funcionou aos poucos.'; })
      ] }) },
  { id: 'e53_chat_rival', area: 'esporte', quando: c => esports(c) && c.ano >= 2012,
    dados: c => ({ nome: nome42(c.v, `rival_chat_${c.ano}`, 22, 'masculino') }),
    montar: (_c, d) => ({ titulo: 'O rival no chat', texto: `${d.nome}, estrela do time adversário, passou a semana te provocando em live: diz que você "some em final".`,
      opcoes: [
        op('responder', 'Responder em live, com deboche', 'A comunidade adora; a pressão dobra.', c => { tor(c, 6); estresse(c, 4); arco(c, 'e53_chat_rival_jogo', 1, 1); return 'A resposta virou clipe. Agora o confronto é a final que todo mundo quer ver.'; }),
        op('calar', 'Não responder', 'Quem fala é o jogo.', c => { conf(c, 3); return 'Você não disse nada. Ele seguiu falando sozinho.'; }),
        op('elogiar', 'Elogiar o adversário', 'Classe. Alguns acham fraco.', c => { tor(c, 2); somarAoNome(c.v, 'esporte', 0.4); return '"Ele é muito bom. Vai ser um jogão." O chat ficou sem saber o que dizer.'; })
      ] }) },
  { id: 'e53_chat_rival_jogo', area: 'esporte', quando: () => false,
    montar: () => ({ titulo: 'O confronto da provocação', texto: 'Chegou o jogo contra o time que te provocou. O torneio inteiro está assistindo.',
      opcoes: [
        op('focar', 'Jogar frio, sem olhar o chat', 'Concentração total.', c => { bonus(c, 'nota', 0.15); return 'Você não olhou o chat nenhuma vez. Ganhou, e saiu sem comemorar na câmera dele.'; }),
        op('provocar', 'Comemorar na cara dele', 'Se ganhar, lenda. Se perder, meme.', (c, _d, r) => { if (r.chance(0.5)) { tor(c, 10); somarAoNome(c.v, 'esporte', 1.2); return 'Você ganhou e fez o gesto dele de volta. O clipe passou de um milhão de visualizações.'; } tor(c, -8); return 'Você perdeu — e o gesto já estava preparado. Virou meme por um mês.'; })
      ] }) },
  { id: 'e53_funcao', area: 'esporte', quando: esports,
    montar: c => ({ titulo: 'A troca de função', texto: `O coach de ${org(c)} quer te mudar de função: o time precisa mais de você na outra posição do que na sua.`,
      opcoes: [
        op('aceitar', 'Aceitar e reaprender', 'Uma temporada de adaptação; um jogador mais completo.', c => { bonus(c, 'nota', -0.1); grupo(c, 6, /coach/); conf(c, 3); return 'Os primeiros jogos foram feios. No fim da temporada, você jogava as duas.'; }),
        op('recusar', 'Recusar: você é da sua função', 'O coach anota.', c => { grupo(c, -6, /coach/); return 'Você recusou. Trouxeram um reserva para a vaga.'; })
      ] }) },
  { id: 'e53_visto', area: 'esporte', quando: c => esports(c) && c.br && c.nivel >= 2,
    montar: () => ({ titulo: 'O visto negado', texto: 'O time se classificou para o torneio no exterior, mas o seu visto foi negado. Faltam três semanas.',
      opcoes: [
        op('recorrer', 'Pagar um despachante e recorrer', 'Caro, e pode não dar tempo.', (c, _d, r) => { din(c.v, -escala(c.v, 2500)); if (r.chance(0.55)) { return 'O visto saiu na véspera. Você embarcou de madrugada, direto para a arena.'; } bonus(c, 'nota', -0.1); return 'O recurso não saiu a tempo. O time jogou com um reserva.'; }),
        op('reserva', 'Abrir mão para o reserva jogar', 'O time não fica desfalcado — de outro jeito.', c => { grupo(c, 5); return 'Você assistiu da sua casa, gritando com a tela. O reserva jogou bem demais.'; })
      ] }) },
  { id: 'e53_casa_org', area: 'esporte', quando: c => esports(c) && idade(c.v) <= 26,
    montar: c => ({ titulo: 'A gaming house', texto: `${org(c)} quer todo o time morando junto numa casa, com rotina de treino. Sair de casa, dividir quarto, viver para o jogo.`,
      opcoes: [
        op('ir', 'Mudar para a casa', 'O time vira família — ou vira briga.', (c, _d, r) => { bonus(c, 'nota', 0.1); if (r.chance(0.3)) { grupo(c, -6); estresse(c, 6); return 'Três meses depois, duas brigas por causa da louça e uma por causa de uma derrota.'; } grupo(c, 6); return 'Treino, comida e jogo, tudo junto. O entrosamento apareceu na tela.'; }),
        op('ficar', 'Continuar em casa', 'A sua vida segue sua.', c => { grupo(c, -3); return 'Você continuou em casa. Chega mais cedo que todo mundo nos treinos.'; })
      ] }) },
  { id: 'e53_salario', area: 'esporte', quando: c => esports(c) && c.nivel <= 3,
    montar: c => ({ titulo: 'O salário atrasado', texto: `${org(c)} está há três meses sem pagar. O dono diz que o patrocínio "está para entrar".`,
      opcoes: [
        op('esperar', 'Esperar', 'Pode entrar. Pode não entrar.', (c, _d, r) => { if (r.chance(0.5)) { din(c.v, escala(c.v, 3000)); return 'O patrocínio entrou. O atrasado veio de uma vez.'; } estresse(c, 6); return 'O patrocínio não entrou. O dono parou de atender.'; }),
        op('sair', 'Pedir para sair', 'Outra org, outro começo.', c => { grupo(c, -4); conf(c, 2); return 'Você saiu. Duas semanas depois, estava num time menor — que paga.'; }),
        op('expor', 'Expor nas redes', 'A comunidade apoia; as orgs anotam.', c => { tor(c, 5); return 'O post rodou. O dono pagou em uma semana — e nunca mais falou com você.'; })
      ] }) },
  { id: 'e53_trapaca', area: 'esporte', quando: c => esports(c) && c.nivel >= 2, espera: 10,
    montar: () => ({ titulo: 'A acusação de trapaça', texto: 'Depois de uma jogada impossível, o time adversário acusou você de usar programa ilegal. A organização do torneio vai investigar.',
      opcoes: [
        op('auditoria', 'Entregar o computador para auditoria', 'Limpa o nome — se estiver limpo.', c => { tor(c, 4); conf(c, 3); return 'A auditoria não achou nada. A jogada impossível virou lenda — limpa.'; }),
        op('live', 'Jogar ao vivo com câmera na mão', 'Prova pública.', c => { tor(c, 7); somarAoNome(c.v, 'esporte', 0.6); return 'Duas horas ao vivo com câmera no teclado. Repetiu a jogada três vezes.'; })
      ] }) },
  { id: 'e53_colega_vendido', area: 'esporte', quando: c => esports(c) && c.nivel >= 2, espera: 10,
    montar: () => ({ titulo: 'O colega estranho', texto: 'Um companheiro de time anda errando de um jeito esquisito — sempre nos mesmos jogos. Corre o boato de aposta combinada.',
      opcoes: [
        op('coach', 'Levar ao coach, em particular', 'O certo. Pode custar a amizade.', c => { grupo(c, 3, /coach/); return 'O coach investigou. O colega foi afastado; o caso foi para a federação.'; }),
        op('confrontar', 'Falar direto com ele', 'Pode ser engano.', (c, _d, r) => { if (r.chance(0.5)) return 'Era engano: ele estava com um problema na família. Você ajudou como pôde.'; grupo(c, -4); return 'Ele negou, irritado. Duas semanas depois, foi pego.'; }),
        op('calar', 'Não se meter', 'Se estourar, sobra para todos.', c => { estresse(c, 4); return 'Você não disse nada. O assunto não sumiu.'; })
      ] }) },
  { id: 'e53_lan', area: 'esporte', quando: c => esports(c) && c.ano < 2012,
    montar: () => ({ titulo: 'O campeonato da lan house', texto: 'A lan house do bairro organizou um campeonato com prêmio em dinheiro. Os melhores da cidade vão.',
      opcoes: [
        op('jogar', 'Jogar', 'Prêmio pequeno, nome no bairro.', (c, _d, r) => { if (r.chance(0.5)) { din(c.v, escala(c.v, 500)); tor(c, 4); return 'Campeão. O dono pôs a sua foto na parede.'; } return 'Semifinal. Perdeu para um garoto de doze anos.'; }),
        op('treinar', 'Ficar treinando para o que importa', 'Foco.', c => { bonus(c, 'nota', 0.05); return 'Você treinou. O bairro achou que você estava se achando.'; })
      ] }) },
  { id: 'e53_exterior_bootcamp', area: 'esporte', quando: c => esports(c) && c.nivel >= 3,
    montar: () => ({ titulo: 'O bootcamp na Coreia', texto: 'A org quer levar o time para um mês de treino na Coreia, jogando contra os melhores do mundo.',
      opcoes: [
        op('ir', 'Ir', 'Um mês longe; um nível acima.', c => { bonus(c, 'nota', 0.2); estresse(c, 5); return 'Você apanhou por duas semanas. Na terceira, começou a ganhar.'; }),
        op('ficar', 'Ficar', 'A família agradece.', () => 'Você ficou. O time foi com um reserva.')
      ] }) },
  { id: 'e53_mao', area: 'esporte', quando: c => esports(c) && idade(c.v) >= 20,
    montar: () => ({ titulo: 'A dor no punho', texto: 'O punho dói depois de duas horas de jogo. O fisioterapeuta fala em tendinite.',
      opcoes: [
        op('tratar', 'Parar um mês para tratar', 'O punho volta; a vaga balança.', c => { estresse(c, -4); bonus(c, 'nota', -0.05); return 'Um mês de fisioterapia e exercícios chatos. O punho parou de doer.'; }),
        op('jogar', 'Jogar com o punho enfaixado', 'Por enquanto dá.', c => { c.v.corpo.saude = Math.max(0, c.v.corpo.saude - 3); return 'Dá. Por enquanto.'; })
      ] }) },
  { id: 'e53_fim_do_jogo', area: 'esporte', quando: c => esports(c) && c.ano >= 2008, unica: true, peso: 0.5,
    montar: () => ({ titulo: 'O jogo que está morrendo', texto: 'A empresa do jogo anunciou que vai parar de investir no competitivo. Os torneios vão minguar em dois anos.',
      opcoes: [
        op('migrar', 'Começar a treinar outro jogo', 'Recomeçar do zero, com a cabeça de veterano.', c => { bonus(c, 'nota', -0.15); conf(c, 4); return 'Você começou de baixo num jogo novo. A cabeça de campeão veio junto.'; }),
        op('ficar', 'Ficar até o fim', 'Lealdade ao jogo que te fez.', c => { tor(c, 8); return 'Você ficou. No último torneio, a comunidade te aplaudiu de pé.'; }),
        op('criador', 'Virar criador de conteúdo', 'Outra carreira, a mesma comunidade.', c => { din(c.v, escala(c.v, 2000)); tor(c, 4); return 'As lives viraram trabalho. O jogo morreu; você, não.'; })
      ] }) },
  { id: 'e53_fa_clube', area: 'esporte', quando: c => esports(c) && (c.esp?.torcida ?? 0) >= 65,
    montar: () => ({ titulo: 'O encontro de fãs', texto: 'Seu fã-clube organizou um encontro presencial. Esperam duzentas pessoas num shopping.',
      opcoes: [
        op('ir', 'Ir e ficar até o último', 'Cinco horas de fotos.', c => { tor(c, 7); estresse(c, 3); return 'Foram quatrocentas pessoas. Você ficou até a última foto.'; }),
        op('rapido', 'Uma hora e ir embora', 'Mais do que nada.', c => { tor(c, 2); return 'Uma hora e meia. Alguns ficaram sem foto.'; })
      ] }) },
  { id: 'e53_familia', area: 'esporte', quando: c => esports(c) && idade(c.v) <= 22,
    montar: () => ({ titulo: '"Isso não é profissão"', texto: 'No almoço de domingo, um tio repetiu: "quando você vai arrumar um emprego de verdade?". Seus pais ficaram calados.',
      opcoes: [
        op('mostrar', 'Mostrar os números: salário, prêmios, contrato', 'Os números falam.', c => { conf(c, 3); return 'Você mostrou o contrato. O tio pediu para te seguir nas redes.'; }),
        op('ignorar', 'Deixar para lá', 'Ninguém muda ninguém no almoço.', c => { estresse(c, 3); return 'Você riu sem graça e repetiu a sobremesa.'; })
      ] }) },
  { id: 'e53_feminino', area: 'esporte', quando: c => esports(c) && c.v.eu.genero === 'feminino' && c.ano >= 2010,
    montar: () => ({ titulo: 'O chat da partida', texto: 'Em toda partida ranqueada, alguém descobre que você é mulher — e o chat vira esgoto.',
      opcoes: [
        op('denunciar', 'Denunciar um por um e expor', 'Cansa. Mostra.', c => { tor(c, 5); estresse(c, 4); return 'Você expôs as mensagens. Outras jogadoras começaram a fazer o mesmo.'; }),
        op('mutar', 'Mutar o chat e jogar', 'Foco no jogo.', c => { bonus(c, 'nota', 0.05); return 'Chat mudo, cabeça no jogo. Ganhou as cinco seguintes.'; }),
        op('time', 'Montar um time só de mulheres', 'Um projeto novo.', c => { somarAoNome(c.v, 'esporte', 0.8); tor(c, 4); return 'O time saiu do papel em três meses. A primeira live teve dez mil pessoas.'; })
      ] }) },
  { id: 'e53_seletiva', area: 'esporte', quando: c => esports(c) && c.nivel >= 3 && c.ano >= 2018,
    montar: () => ({ titulo: 'A seleção nacional', texto: 'Vai haver uma seleção do país para um torneio entre nações. A seletiva é aberta.',
      opcoes: [
        op('tentar', 'Tentar a vaga', 'Mais um mês de treino.', (c, _d, r) => { if (r.chance(0.5)) { somarAoNome(c.v, 'esporte', 1); tor(c, 6); return 'Você está na seleção. A bandeira no uniforme pesou mais que você esperava.'; } return 'Ficou como reserva. Ainda assim, convocado.'; }),
        op('passar', 'Passar: o calendário da org não deixa', 'A org agradece.', c => { grupo(c, 3); return 'Você ficou com a org. Torceu pela seleção pela tela.'; })
      ] }) }
];

const ESCRITA53: Modelo42[] = [
  { id: 'esc53_bloqueio', area: 'arte', quando: escrita, peso: 2,
    montar: () => ({ titulo: 'A página em branco', texto: 'Três meses sem escrever uma linha que preste. A editora pergunta pelo prazo.',
      opcoes: [
        op('rotina', 'Escrever mil palavras por dia, boas ou ruins', 'Disciplina antes da inspiração.', c => { bonus(c, 'critica', 0.05); estresse(c, 3); return 'Mil palavras por dia. Noventa por cento foi para o lixo. Os outros dez salvaram o livro.'; }),
        op('viajar', 'Viajar para destravar', 'Custa; pode ser exatamente o que falta.', c => { din(c.v, -escala(c.v, 1500)); bonus(c, 'critica', 0.1); return 'Uma semana numa cidade pequena. Voltou com um capítulo inteiro na cabeça.'; }),
        op('prazo', 'Pedir mais prazo', 'A editora concede — de cara feia.', c => { estresse(c, -3); return 'Mais seis meses. A editora mandou um e-mail educado demais.'; })
      ] }) },
  { id: 'esc53_feira', area: 'arte', quando: c => escrita(c) && c.nivel >= 2,
    montar: c => ({ titulo: 'O convite da feira literária', texto: `Uma feira literária${c.br ? ' no interior' : ''} convida você para uma mesa. Pagam a passagem, não o cachê.`,
      opcoes: [
        op('ir', 'Ir', 'Leitores de perto; livros vendidos na hora.', c => { fas(c, 5); return 'A mesa lotou. Você autografou até a caneta acabar.'; }),
        op('nao', 'Recusar', 'Tempo para escrever.', c => { bonus(c, 'critica', 0.03); return 'Você ficou escrevendo.'; })
      ] }) },
  { id: 'esc53_plagio', area: 'arte', quando: c => escrita(c) && c.nivel >= 2, espera: 12,
    montar: () => ({ titulo: 'A acusação de plágio', texto: 'Um escritor desconhecido diz nas redes que o seu último livro copiou o dele. Cita três trechos parecidos.',
      opcoes: [
        op('provar', 'Mostrar os rascunhos com data', 'A verdade, em público.', c => { fas(c, 3); return 'Os rascunhos eram de dois anos antes. A acusação foi apagada em silêncio.'; }),
        op('advogado', 'Responder por advogado', 'Sério, frio, caro.', c => { din(c.v, -escala(c.v, 2000)); return 'A notificação chegou. Ele retirou a acusação.'; }),
        op('ignorar', 'Ignorar', 'Às vezes some. Às vezes cresce.', (c, _d, r) => { if (r.chance(0.5)) return 'Sumiu em uma semana.'; fas(c, -5); return 'Cresceu. Um jornal publicou os trechos lado a lado.'; })
      ] }) },
  { id: 'esc53_adaptacao', area: 'arte', quando: c => escrita(c) && c.nivel >= 3,
    dados: c => ({ valor: escala(c.v, 25000) }),
    montar: (_c, d) => ({ titulo: 'Os direitos para o cinema', texto: `Uma produtora quer os direitos do seu livro para um filme. Oferece ${R(+d.valor)}.`,
      opcoes: [
        op('vender', 'Vender', 'Dinheiro e público novo. O filme pode trair o livro.', (c, d) => { din(c.v, +d.valor); fas(c, 6); return 'Contrato assinado. Agora é torcer para o roteirista ter lido o livro.'; }),
        op('roteiro', 'Vender só se você escrever o roteiro', 'Mais controle, menos chance de fechar.', (c, d, r) => { if (r.chance(0.4)) { din(c.v, Math.round(+d.valor * 1.3)); bonus(c, 'critica', 0.1); return 'Aceitaram. Você vai aprender a escrever roteiro na marra.'; } return 'A produtora desistiu.'; }),
        op('nao', 'Recusar', 'O livro fica seu.', () => 'Você recusou. O livro ficou do jeito que é.')
      ] }) },
  { id: 'esc53_traducao', area: 'arte', quando: c => escrita(c) && c.nivel >= 3,
    montar: () => ({ titulo: 'A tradução', texto: 'Uma editora estrangeira quer traduzir o seu livro. O tradutor quer conversar com você sobre as gírias.',
      opcoes: [
        op('ajudar', 'Passar semanas trocando e-mails com o tradutor', 'O livro chega inteiro do outro lado.', c => { bonus(c, 'critica', 0.08); fas(c, 3); return 'Três meses de e-mails. O tradutor virou amigo.'; }),
        op('confiar', 'Confiar no tradutor', 'Ele sabe o que faz. Talvez.', c => { fas(c, 2); return 'O livro saiu lá fora. Algumas piadas não sobreviveram.'; })
      ] }) }
];

const LUTA53: Modelo42[] = [
  { id: 'luta53_peso', area: 'esporte', quando: luta, peso: 2,
    montar: () => ({ titulo: 'O corte de peso', texto: 'Faltam dez dias para a pesagem e você está quatro quilos acima.',
      opcoes: [
        op('cortar', 'Cortar do jeito duro: sauna e jejum', 'Bate o peso; o corpo chega fraco.', c => { c.v.corpo.saude = Math.max(0, c.v.corpo.saude - 3); bonus(c, 'nota', -0.05); return 'Bateu o peso por cem gramas. Subiu no octógono com a boca seca.'; }),
        op('subir', 'Pedir para lutar uma categoria acima', 'Mais saúde; adversário maior.', c => { bonus(c, 'nota', -0.08); return 'Luta na categoria de cima. O adversário parecia um armário.'; }),
        op('nutri', 'Pagar um nutricionista de verdade', 'O certo, e caro.', c => { din(c.v, -escala(c.v, 1500)); bonus(c, 'nota', 0.05); return 'Dez dias de cardápio milimétrico. Bateu o peso inteiro.'; })
      ] }) },
  { id: 'luta53_provocacao', area: 'esporte', quando: luta,
    dados: c => ({ nome: nome42(c.v, `rival_luta_${c.ano}`, 29, 'masculino') }),
    montar: (_c, d) => ({ titulo: 'A encarada', texto: `Na coletiva, ${d.nome} empurrou você na encarada e falou da sua família.`,
      opcoes: [
        op('revidar', 'Revidar ali mesmo', 'Vende ingresso. Pode dar multa.', (c, _d, r) => { somarAoNome(c.v, 'esporte', 0.8); if (r.chance(0.4)) { din(c.v, -escala(c.v, 2000)); return 'A comissão multou os dois. O evento esgotou.'; } return 'Seguranças separaram. O vídeo vendeu a luta.'; }),
        op('sorrir', 'Sorrir e não responder', 'Quem fala é a luta.', c => { conf(c, 4); return 'Você sorriu. Ele ficou mais irritado.'; })
      ] }) },
  { id: 'luta53_corner', area: 'esporte', quando: luta,
    montar: () => ({ titulo: 'O técnico que quer outra academia', texto: 'O seu treinador de sempre vai abrir uma academia própria. Quer que você vá junto — e deixe a equipe grande.',
      opcoes: [
        op('ir', 'Ir com ele', 'Lealdade; menos parceiros de treino.', c => { grupo(c, 8, /técnico|córner/); bonus(c, 'nota', -0.05); return 'Você foi. Treina com menos gente — e com quem confia.'; }),
        op('ficar', 'Ficar na equipe grande', 'Mais estrutura; o técnico se magoa.', c => { grupo(c, -8, /técnico|córner/); bonus(c, 'nota', 0.05); return 'Você ficou. Ele foi sozinho.'; })
      ] }) },
  { id: 'luta53_doping', area: 'esporte', quando: c => luta(c) && c.nivel >= 2, espera: 12,
    montar: () => ({ titulo: 'O suplemento da academia', texto: 'Um colega de academia oferece um suplemento "que ninguém detecta". Metade da equipe usa.',
      opcoes: [
        op('recusar', 'Recusar', 'Mais devagar; sem risco.', c => { conf(c, 2); return 'Você recusou. Treina igual.'; }),
        op('usar', 'Usar', 'Ganho rápido. O exame pode pegar.', (c, _d, r) => { bonus(c, 'nota', 0.15); if (r.chance(0.3)) { somarAoNome(c.v, 'esporte', -2); tor(c, -15); return 'O exame pegou. Suspensão de um ano, e a manchete.'; } return 'Funcionou. Ninguém detectou — desta vez.'; })
      ] }) }
];

for (const m of [...ESPORTS53, ...ESCRITA53, ...LUTA53]) if (!MODELOS42.some(x => x.id === m.id)) MODELOS42.push(m);

export const MESA53 = { esports: ESPORTS53.length, escrita: ESCRITA53.length, luta: LUTA53.length };
export const contarMesa53 = (pred: (m: Modelo42) => boolean) => MODELOS42.filter(pred).length;
