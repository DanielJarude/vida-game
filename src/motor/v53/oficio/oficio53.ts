/**
 * VIDA 53 · Fase 5.3 — OS CASOS DO OFÍCIO, ampliados. Modelo: Mesa (os casos do ano) + Grupo (os colegas com nome).
 *
 * Eram cerca de 25 casos, uma ou duas por família de ofício: quem passa vinte anos no balcão via os mesmos em quatro.
 * Aqui entram dois ou três por família (o balcão, a cozinha, a estrada, a obra, a casa dos outros, a fábrica, o
 * escritório, o salão, a portaria, o campo, a rua) e alguns de todo emprego (o aplicativo de ponto, o assédio, o
 * curso pago pela empresa, a demissão em massa). Entram na mesma lista e na mesma memória (seis anos sem voltar).
 */
import { CASOS48, VERBOS_OFICIO48, type ModeloCaso48 } from '../../v44/oficio/oficio48';

const { ano, nomeCol } = VERBOS_OFICIO48;

const CASOS53: ModeloCaso48[] = [
  /* --- de todo emprego --- */
  { tipo: 'o53_ponto', chefia: true, quando: v => ano(v) >= 2012, titulo: () => 'O ponto no celular', intro: () => 'A empresa trocou o relógio de ponto por um aplicativo que pega a localização. Os minutos de atraso agora viram desconto automático.',
    respostas: () => [
      { id: 'aceitar', rotulo: 'Se adaptar', sobre: 'Chegar dez minutos antes, todo dia.', desemp: 2, estresse: 3, padrao: true },
      { id: 'reclamar', rotulo: 'Reclamar com o sindicato', sobre: 'A categoria toda reclama junto. A chefia anota quem começou.', clima: -4, colega: { papel: 'parceiro', d: 6 } },
      { id: 'burlar', rotulo: 'Usar o truque do colega para bater de casa', sobre: 'Funciona até não funcionar.', risco: { chance: 0.3, texto: 'O RH pegou. Advertência por escrito.', clima: -12, desemp: -5 } }
    ] },
  { tipo: 'o53_assedio', chefia: true, titulo: (_v, o) => `O jeito de ${nomeCol(o, 'chefe', 'o chefe')}`, intro: (_v, o) => `${nomeCol(o, 'chefe', 'O chefe')} grita, humilha na frente dos outros, manda mensagem de madrugada. Hoje foi com você.`,
    respostas: () => [
      { id: 'rh', rotulo: 'Levar ao RH (ou ao sindicato)', sobre: 'O certo. Às vezes muda; às vezes muda você de lugar.', clima: -8, estresse: -4, risco: { chance: 0.5, texto: 'Outros também falaram. O chefe foi trocado.', clima: 15, estresse: -6 } },
      { id: 'enfrentar', rotulo: 'Responder na hora, sem gritar', sobre: 'Ele recua — ou te persegue.', clima: -5, rep: 1 },
      { id: 'aguentar', rotulo: 'Aguentar', sobre: 'O salário cai no dia certo.', estresse: 8, padrao: true }
    ] },
  { tipo: 'o53_curso', chefia: true, titulo: () => 'O curso pago pela empresa', intro: () => 'A empresa oferece um curso técnico à noite, pago — com a condição de ficar dois anos depois.',
    respostas: () => [
      { id: 'fazer', rotulo: 'Fazer o curso', sobre: 'Um ano de noites ocupadas. Um degrau mais perto.', desemp: 5, estresse: 6, promo: true },
      { id: 'nao', rotulo: 'Recusar: preso dois anos, não', sobre: 'A liberdade custa a oportunidade.', clima: -2, padrao: true }
    ] },
  { tipo: 'o53_corte', chefia: true, quando: v => ano(v) >= 1981, titulo: () => 'A demissão em massa', intro: () => 'A empresa anunciou que vai cortar um terço do quadro. Ninguém sabe a lista. O corredor está em silêncio.',
    respostas: () => [
      { id: 'mostrar', rotulo: 'Trabalhar como nunca', sobre: 'Ninguém quer ser o próximo.', desemp: 6, estresse: 10 },
      { id: 'procurar', rotulo: 'Começar a procurar outro emprego', sobre: 'Prevenir.', estresse: 2, padrao: true },
      { id: 'pdv', rotulo: 'Perguntar sobre demissão voluntária', sobre: 'Sair com um dinheiro a mais.', din: 2, clima: -10 }
    ] },
  { tipo: 'o53_aniversario', titulo: () => 'Os dez anos de casa', quando: v => { const e = v.trabalho.atual; return !!e && v.t - e.tInicio >= 120 && v.t - e.tInicio < 132; }, intro: () => 'Dez anos no mesmo lugar. Alguém lembrou e trouxe um bolo.',
    respostas: () => [
      { id: 'agradecer', rotulo: 'Agradecer e fazer um discurso curto', sobre: 'Um dia bom.', clima: 3, estresse: -3, padrao: true },
      { id: 'aumento', rotulo: 'Aproveitar para pedir aumento', sobre: 'Momento certo. Ou não.', risco: { chance: 0.5, texto: 'Veio o aumento. Pequeno, mas veio.', din: 1 } }
    ] },

  /* --- o balcão --- */
  { tipo: 'o53_golpe_pix', fam: ['balcao'], quando: v => ano(v) >= 2020, titulo: () => 'O comprovante falso', intro: () => 'O cliente mostrou o comprovante no celular e saiu com a mercadoria. O dinheiro nunca caiu.',
    respostas: () => [
      { id: 'pagar', rotulo: 'Cobrir do próprio bolso', sobre: 'Ninguém fica sabendo.', din: -0.4, padrao: true },
      { id: 'contar', rotulo: 'Contar à chefia', sobre: 'Pode virar desconto no salário.', clima: 2, risco: { chance: 0.4, texto: 'Descontaram metade de você.', din: -0.2 } }
    ] },
  { tipo: 'o53_inventario', fam: ['balcao'], chefia: true, titulo: () => 'O inventário', intro: () => 'Fim de ano, inventário: a loja fecha domingo e todo mundo conta o estoque. Faltam caixas.',
    respostas: () => [
      { id: 'contar', rotulo: 'Contar com cuidado e achar o erro', sobre: 'O domingo inteiro.', desemp: 5, estresse: 4 },
      { id: 'rapido', rotulo: 'Contar rápido e ir embora', sobre: 'O que falta, falta.', padrao: true }
    ] },
  /* --- a cozinha --- */
  { tipo: 'o53_vigilancia', fam: ['cozinha'], titulo: () => 'A vigilância sanitária', intro: () => 'A vigilância sanitária apareceu sem avisar na hora do almoço.',
    respostas: () => [
      { id: 'mostrar', rotulo: 'Mostrar a cozinha como ela é', sobre: 'Se estiver em ordem, ganha confiança.', clima: 4, rep: 1, risco: { chance: 0.3, texto: 'O fiscal achou a câmara fria com temperatura errada. Multa.', clima: -6 } },
      { id: 'enrolar', rotulo: 'Segurar o fiscal na porta enquanto arrumam', sobre: 'Dez minutos fazem milagre.', risco: { chance: 0.4, texto: 'Ele percebeu a correria. Inspeção completa.', clima: -8 }, padrao: true }
    ] },
  { tipo: 'o53_prato', fam: ['cozinha'], titulo: () => 'O prato novo', intro: () => 'Você inventou um prato no jantar dos funcionários. Todo mundo pediu de novo.',
    respostas: () => [
      { id: 'propor', rotulo: 'Propor para o cardápio', sobre: 'Seu nome no menu — talvez.', desemp: 4, clima: 3, rep: 1 },
      { id: 'guardar', rotulo: 'Guardar a receita para você', sobre: 'Um dia, no seu próprio lugar.', padrao: true }
    ] },
  /* --- a estrada --- */
  { tipo: 'o53_rebite', fam: ['estrada'], titulo: () => 'O prazo impossível', intro: () => 'A carga precisa chegar em vinte horas. São mil e quatrocentos quilômetros. Um colega oferece um "rebite" para aguentar acordado.',
    respostas: () => [
      { id: 'parar', rotulo: 'Parar para dormir e chegar atrasado', sobre: 'A empresa reclama. Você chega vivo.', clima: -5, padrao: true },
      { id: 'rebite', rotulo: 'Tomar e seguir', sobre: 'Chega no prazo. O corpo cobra.', desemp: 4, saude: -6, risco: { chance: 0.15, texto: 'Você cochilou ao volante por um segundo. O acostamento te salvou.', saude: -10, estresse: 15 } },
      { id: 'cafe', rotulo: 'Café e janela aberta', sobre: 'No limite.', estresse: 6, desemp: 2 }
    ] },
  { tipo: 'o53_carona', fam: ['estrada'], titulo: () => 'O pedido de carona', intro: () => 'No posto, uma mulher com uma criança pede carona até a próxima cidade. A empresa proíbe.',
    respostas: () => [
      { id: 'levar', rotulo: 'Levar', sobre: 'Contra a regra. A favor de alguém.', rep: 1, risco: { chance: 0.15, texto: 'O rastreador mostrou a parada. Advertência.', clima: -6 } },
      { id: 'nao', rotulo: 'Dizer que não pode, e pagar um lanche', sobre: 'O que dá para fazer.', din: -0.05, padrao: true }
    ] },
  /* --- a obra --- */
  { tipo: 'o53_chuva', fam: ['obra'], titulo: () => 'A semana de chuva', intro: () => 'Choveu a semana toda. A obra parou, e o pagamento por dia parou junto.',
    respostas: () => [
      { id: 'bico', rotulo: 'Pegar um bico coberto', sobre: 'Um dinheiro para segurar a semana.', din: 0.2, estresse: 3 },
      { id: 'esperar', rotulo: 'Esperar o sol', sobre: 'A conta espera junto.', din: -0.2, padrao: true }
    ] },
  { tipo: 'o53_material', fam: ['obra'], titulo: () => 'O material que sobra', intro: () => 'Sobraram sacos de cimento e tijolo na obra. O mestre diz que "ninguém vai dar falta".',
    respostas: () => [
      { id: 'levar', rotulo: 'Levar para a sua reforma', sobre: 'O muro de casa sai de graça.', din: 0.3, risco: { chance: 0.25, texto: 'O engenheiro deu falta. O mestre jogou em você.', clima: -10, desemp: -5 } },
      { id: 'nao', rotulo: 'Deixar onde está', sobre: 'Não é seu.', padrao: true }
    ] },
  /* --- a casa dos outros --- */
  { tipo: 'o53_viagem', fam: ['casa'], titulo: () => 'A família viajou', intro: () => 'A família para quem você trabalha vai viajar um mês e pede que você cuide da casa — e do cachorro — pelo mesmo salário.',
    respostas: () => [
      { id: 'aceitar', rotulo: 'Aceitar', sobre: 'Mais trabalho, mais confiança.', clima: 6, estresse: 4 },
      { id: 'cobrar', rotulo: 'Pedir um extra pelo mês', sobre: 'O justo.', din: 0.3, clima: -2, padrao: true }
    ] },
  { tipo: 'o53_carteira', fam: ['casa'], quando: v => ano(v) >= 2013, titulo: () => 'A carteira assinada', intro: () => 'A lei das domésticas mudou. A patroa diz que assinar a carteira "vai ficar caro para todo mundo".',
    respostas: () => [
      { id: 'exigir', rotulo: 'Exigir os direitos', sobre: 'É lei. A relação pode esfriar.', clima: -8, din: 0.5 },
      { id: 'meio', rotulo: 'Aceitar um acordo pela metade', sobre: 'Sem briga; sem direito inteiro.', padrao: true }
    ] },
  /* --- a fábrica --- */
  { tipo: 'o53_meta', fam: ['fabrica'], chefia: true, titulo: () => 'A meta nova', intro: () => 'A linha ganhou uma meta vinte por cento maior. A máquina é a mesma.',
    respostas: () => [
      { id: 'correr', rotulo: 'Correr para bater', sobre: 'Bate a meta; o punho reclama.', desemp: 6, saude: -4 },
      { id: 'cipa', rotulo: 'Levar à comissão de segurança', sobre: 'Ritmo tem limite.', clima: -4, colega: { papel: 'parceiro', d: 6 } },
      { id: 'ritmo', rotulo: 'Manter o ritmo de sempre', sobre: 'A meta fica no papel.', desemp: -3, padrao: true }
    ] },
  { tipo: 'o53_turno', fam: ['fabrica'], chefia: true, titulo: () => 'O turno da noite', intro: () => 'Abriu vaga no turno da noite: trinta por cento a mais no salário.',
    respostas: () => [
      { id: 'ir', rotulo: 'Ir para a noite', sobre: 'Mais dinheiro; o sono vira de cabeça para baixo.', din: 0.6, saude: -3, estresse: 4 },
      { id: 'ficar', rotulo: 'Ficar no dia', sobre: 'A vida segue no horário de todo mundo.', padrao: true }
    ] },
  /* --- o escritório --- */
  { tipo: 'o53_planilha', fam: ['escritorio'], titulo: () => 'A planilha de outra pessoa', intro: (_v, o) => `${nomeCol(o, 'rival', 'Um colega')} apresentou à diretoria o relatório que você fez. Com o nome dele.`,
    respostas: () => [
      { id: 'expor', rotulo: 'Corrigir na reunião, educadamente', sobre: 'A verdade, em público.', clima: 2, colega: { papel: 'rival', d: -15 }, rep: 1 },
      { id: 'chefe', rotulo: 'Contar ao chefe em particular', sobre: 'Discreto.', clima: 3, padrao: true },
      { id: 'deixar', rotulo: 'Deixar passar', sobre: 'Da próxima vez, manda com cópia.', estresse: 4 }
    ] },
  { tipo: 'o53_sistema', fam: ['escritorio'], quando: v => ano(v) >= 1995, titulo: () => 'O sistema novo', intro: () => 'A empresa trocou o sistema. Ninguém sabe usar; o fechamento do mês é sexta.',
    respostas: () => [
      { id: 'aprender', rotulo: 'Virar a pessoa que sabe o sistema', sobre: 'Todo mundo vai te procurar.', desemp: 6, estresse: 5, clima: 4 },
      { id: 'jeito', rotulo: 'Fazer no papel e passar depois', sobre: 'O jeito antigo, que funciona.', padrao: true }
    ] },
  /* --- o salão --- */
  { tipo: 'o53_cliente_some', fam: ['salao'], titulo: () => 'A cliente fiel sumiu', intro: () => 'A cliente de toda sexta sumiu há dois meses. Você descobre que ela foi para o salão novo da esquina.',
    respostas: () => [
      { id: 'mensagem', rotulo: 'Mandar uma mensagem com saudade', sobre: 'Sem cobrar nada.', risco: { chance: 0.5, texto: 'Ela voltou. O salão novo cortou torto.', din: 0.2 }, padrao: true },
      { id: 'promo', rotulo: 'Fazer promoção para as antigas', sobre: 'Menos por corte; mais cadeira cheia.', din: -0.1, rep: 1 }
    ] },
  { tipo: 'o53_curso_salao', fam: ['salao'], titulo: () => 'A técnica nova', intro: () => 'Todo mundo está pedindo a técnica nova de cabelo. O curso é em outra cidade, num fim de semana.',
    respostas: () => [
      { id: 'fazer', rotulo: 'Fazer o curso', sobre: 'Gasta agora; cobra mais depois.', din: -0.4, desemp: 6, rep: 1 },
      { id: 'nao', rotulo: 'Aprender pelo vídeo', sobre: 'De graça. O resultado aparece.', padrao: true }
    ] },
  /* --- a portaria --- */
  { tipo: 'o53_morador', fam: ['portaria'], titulo: () => 'O morador que manda', intro: () => 'Um morador quer que você deixe entrar uma visita sem identificação. "Eu me responsabilizo."',
    respostas: () => [
      { id: 'regra', rotulo: 'Seguir a regra', sobre: 'O morador fica bravo; o síndico, não.', clima: 2, padrao: true },
      { id: 'deixar', rotulo: 'Deixar entrar', sobre: 'Agrada hoje.', risco: { chance: 0.2, texto: 'A visita era cobrador de dívida. Houve briga no corredor; o síndico quer saber quem deixou.', clima: -10 } }
    ] },
  { tipo: 'o53_encomenda', fam: ['portaria'], quando: v => ano(v) >= 2012, titulo: () => 'A pilha de encomendas', intro: () => 'Chegam quarenta pacotes por dia. Um sumiu, e o morador diz que foi entregue a você.',
    respostas: () => [
      { id: 'livro', rotulo: 'Mostrar o livro de registro', sobre: 'Você anotou tudo. Ou não.', clima: 3, padrao: true },
      { id: 'pagar', rotulo: 'Pagar para encerrar o assunto', sobre: 'Paz cara.', din: -0.3 }
    ] },
  /* --- o campo --- */
  { tipo: 'o53_veneno', fam: ['campo'], titulo: () => 'O veneno sem máscara', intro: () => 'O encarregado manda aplicar o veneno hoje. O equipamento de proteção não chegou.',
    respostas: () => [
      { id: 'recusar', rotulo: 'Recusar até chegar o equipamento', sobre: 'Um dia perdido. O pulmão inteiro.', clima: -5, padrao: true },
      { id: 'aplicar', rotulo: 'Aplicar com um pano no rosto', sobre: 'O serviço sai.', desemp: 3, saude: -6 }
    ] },
  { tipo: 'o53_safra', fam: ['campo'], titulo: () => 'A safra em outro estado', intro: () => 'Um gato oferece três meses de colheita em outro estado, com alojamento e comida.',
    respostas: () => [
      { id: 'ir', rotulo: 'Ir', sobre: 'Dinheiro junto; longe de casa.', din: 1, estresse: 6, risco: { chance: 0.2, texto: 'O alojamento era um galpão, e a comida vinha descontada do salário. Você voltou antes.', din: -0.6 } },
      { id: 'ficar', rotulo: 'Ficar', sobre: 'O pouco de perto.', padrao: true }
    ] },
  /* --- a rua --- */
  { tipo: 'o53_ponto_rua', fam: ['rua'], titulo: () => 'O ponto bom', intro: () => 'Abriu um ponto na esquina do metrô. Outro vendedor diz que é dele há anos.',
    respostas: () => [
      { id: 'dividir', rotulo: 'Propor dividir os dias', sobre: 'Metade do melhor ponto.', din: 0.2, padrao: true },
      { id: 'brigar', rotulo: 'Ficar e encarar', sobre: 'O ponto é de quem chega.', risco: { chance: 0.4, texto: 'A conversa virou empurra-empurra. Você perdeu a mercadoria do dia.', din: -0.3, estresse: 8 }, din: 0.3 }
    ] },
  { tipo: 'o53_maquininha', fam: ['rua'], quando: v => ano(v) >= 2013, titulo: () => 'A maquininha', intro: () => 'Metade dos clientes já não anda com dinheiro. Uma maquininha de cartão custa um dia de venda.',
    respostas: () => [
      { id: 'comprar', rotulo: 'Comprar', sobre: 'Vende mais; paga taxa.', din: -0.1, desemp: 5 },
      { id: 'nao', rotulo: 'Ficar no dinheiro', sobre: 'Perde quem não tem.', desemp: -2, padrao: true }
    ] }
];

for (const m of CASOS53) if (!CASOS48.some(x => x.tipo === m.tipo)) CASOS48.push(m);

export const OFICIO53 = CASOS53.length;
