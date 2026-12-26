/**
 * VIDA 53 · Fase 3 — O NEGÓCIO DE CADA RAMO. Modelo: Campo (o ramo) + Mesa (os assuntos do ano).
 *
 * "As empresas são genéricas": o salão, a oficina e o escritório de advocacia viviam o mesmo ano com outros números.
 * Agora cada ramo tem os seus assuntos (o cliente que quer pagar fiado na oficina, a noiva no sábado do salão, o
 * processo grande que chega ao escritório), sorteados com memória (o mesmo assunto não volta na mesma vida) e com o
 * efeito de cada resposta dito antes. E o concorrente grande que abre perto deixa de ser só uma perda: pede resposta.
 *
 *   neg53_concorrente   a rede, a plataforma ou a construtora de fora chegou: baixar o preço, apostar no que ela não
 *                       tem, chamar a freguesia de sempre, ou esperar
 *   neg53_ramo          um assunto do ramo por ano (oito por ramo, nos quinze ramos: três aqui, cinco em
 *                       `acontecimentos53Ramos`)
 */
import type { Conteudo, Ctx } from './base';
import { clamp, rngDe } from '../rng';
import { anoDe } from '../tempo';
import { custa, estresse, feliz, local } from './efeitos';
import { pagar as pagarGuardado } from '../sistemas/dinheiro';
import { dinheiro } from '../texto';
import { donoIntegral, pagarPeloCaixa, presencaDe } from '../sistemas/negocio';
import { marcarVisto53, sortear53 } from '../v53/vistos53';
import { capitalDaUnidade, conversao, empresasAtivas, gastar } from '../sistemas/empresas';
import type { Empresa, Negocio } from '../tipos';
import { RAMOS53_MAIS } from './acontecimentos53Ramos';
import { RAMOS57_MAIS } from './acontecimentos57Ramos';

const neg = (c: Ctx): Negocio | undefined => { const n = c.v.caminhos.negocio; return n && n.estado !== 'fechado' ? n : undefined; };
function movimento(c: Ctx, d: number): void {
  const n = neg(c);
  if (!n) return;
  n.clientela = Math.round(clamp(n.clientela + d));
  if (donoIntegral(c.v)) c.v.trabalho.atual!.clientela = n.clientela;
}
const fama = (c: Ctx, d: number) => { const n = neg(c); if (n) n.reputacao = Math.round(clamp((n.reputacao ?? 40) + d)); };
const fieis = (c: Ctx, d: number) => { const n = neg(c); if (n) n.fieis = Math.round(clamp((n.fieis ?? 0) + d, 0, 60)); };
/** Custa do caixa do negócio (e, se faltar, do bolso: \`pagarPeloCaixa\`). */
const doCaixa = (c: Ctx, x: number) => { const n = neg(c); if (n) pagarPeloCaixa(c.v, n, x); };
const noCaixa = (c: Ctx, x: number) => { const n = neg(c); if (n) n.caixa = (n.caixa ?? 0) + x; };

/* ------------------------------------------------------------------ o concorrente que pede resposta */

const CONCORRENTE: Conteudo = {
  id: 'neg53_concorrente', tipo: 'decisao', idade: [18, 85], tema: 'trabalho', prioritario: true, prioridade: 2, repetir: 4,
  quando: c => { const n = neg(c); const t = c.v.fatos['neg53_concorrente']; return !!n && t !== undefined && c.v.t - t <= 14; },
  titulo: c => `${neg(c)!.nome} e o concorrente grande`,
  texto: c => {
    const p = presencaDe(neg(c)!);
    return p === 'online'
      ? 'A plataforma grande vende o mesmo, mais barato e com entrega no dia seguinte. Os pedidos caíram já na primeira semana.'
      : p === 'obra'
        ? 'A construtora de fora está pegando as obras da região por um preço que não fecha a conta de ninguém.'
        : p === 'atendimento'
          ? 'A rede que chegou à cidade vende pacote, parcela em doze vezes e faz propaganda no rádio.'
          : 'A rede abriu perto, com fachada nova, preço de inauguração e fila na porta.';
  },
  opcoes: [
    { id: 'preco', texto: 'Baixar o preço e segurar a freguesia',
      consequencia: c => `A maior parte da clientela fica; o ano rende menos (sai cerca de ${dinheiro(local(c, 4000))} da margem).`,
      resolver: c => ({ texto: 'A placa de preço novo foi para a porta no dia seguinte. A freguesia ficou; o lucro do mês, não.', memoria: null, efeito: () => { movimento(c, 8); doCaixa(c, local(c, 4000)); } }) },
    { id: 'qualidade', texto: 'Apostar no que a rede não tem',
      consequencia: c => `Custa ${dinheiro(local(c, 5000))} (o atendimento, o acabamento, o detalhe). A fama sobe; o movimento volta devagar.`,
      disponivel: c => custa(c, local(c, 5000)),
      resolver: c => ({ texto: 'Você mudou o que dava para mudar: o atendimento com nome, o serviço que a rede não faz, a garantia por escrito.', memoria: null, tom: 'bom', efeito: () => { pagarGuardado(c.v, local(c, 5000)); fama(c, 7); movimento(c, 5); } }) },
    { id: 'freguesia', texto: 'Chamar a freguesia de sempre, um por um',
      consequencia: c => ((neg(c)?.fieis ?? 0) >= 20 ? 'Quem é fiel volta e traz gente. Não custa nada além do seu tempo.' : 'Ainda há pouca freguesia fiel: ajuda pouco.'),
      resolver: c => {
        const muitos = (neg(c)?.fieis ?? 0) >= 20;
        return { texto: muitos ? 'Mensagem por mensagem, ligação por ligação. Na semana seguinte, os de sempre estavam de volta — com amigos.' : 'Você ligou para quem lembrava. Alguns voltaram.', memoria: null, efeito: () => { movimento(c, muitos ? 10 : 3); fieis(c, 4); estresse(c, 3); } };
      } },
    { id: 'esperar', texto: 'Esperar: metade dos que abrem assim não dura',
      consequencia: () => 'Uma aposta: às vezes o concorrente fecha e o movimento volta sozinho; às vezes, não volta.',
      resolver: c => {
        const deu = rngDe(c.v.id, 'neg53_esperar', c.v.t).chance(0.45);
        return { texto: deu ? 'Oito meses depois, a rede baixou a porta. Os clientes voltaram, meio sem graça.' : 'A rede ficou. O movimento acostumou a ser menor.', memoria: null, tom: deu ? 'bom' : 'ruim', efeito: () => movimento(c, deu ? 9 : -3) };
      } }
  ]
};

/* ------------------------------------------------------------------ os assuntos de cada ramo */

export interface SaidaRamo53 { id: string; texto: string; consequencia: string; efeito: { clientela?: number; fama?: number; fieis?: number; caixa?: number; estresse?: number; feliz?: number }; custo?: number }
export interface SitRamo53 { id: string; titulo: string; texto: string; desde?: number; saidas: SaidaRamo53[] }

const RAMOS53: Record<string, SitRamo53[]> = {
  salao: [
    { id: 'noiva', titulo: 'A noiva de sábado', texto: 'Uma noiva quer o salão fechado só para ela e as madrinhas, no sábado de mais movimento do mês. Paga bem — e as clientes de sábado vão ficar sem horário.', saidas: [
      { id: 'aceitar', texto: 'Fechar o salão para a noiva', consequencia: 'Entra um dinheiro bom de uma vez; as clientes de sábado reclamam.', efeito: { caixa: 3500, clientela: -3 } },
      { id: 'encaixar', texto: 'Atender a noiva cedo e abrir às dez', consequencia: 'Um dia puxado: menos dinheiro, ninguém fica de fora.', efeito: { caixa: 1500, estresse: 6, fama: 2 } },
      { id: 'recusar', texto: 'Recusar: sábado é das clientes de sempre', consequencia: 'A freguesia fiel percebe; o dinheiro grande vai para outro salão.', efeito: { fieis: 4 } }] },
    { id: 'produto', titulo: 'O produto da moda', texto: 'Todas as clientes perguntam pelo tratamento que viralizou. O kit é caro, e ninguém sabe quanto tempo a moda dura.', desde: 2012, saidas: [
      { id: 'comprar', texto: 'Comprar o kit e anunciar', consequencia: 'Custa agora; se a moda durar, traz cliente nova.', custo: 3000, efeito: { clientela: 6, fama: 2 } },
      { id: 'esperar', texto: 'Esperar para ver se pega', consequencia: 'Não gasta nada; algumas clientes vão procurar em outro lugar.', efeito: { clientela: -2 } }] },
    { id: 'manicure', titulo: 'A manicure que quer sair', texto: 'A manicure mais procurada vai abrir o próprio espaço e quer levar as clientes dela.', saidas: [
      { id: 'sociedade', texto: 'Oferecer sociedade na cadeira', consequencia: 'Ela fica e o movimento também; o lucro da cadeira passa a ser dividido.', efeito: { clientela: 2, caixa: -1500 } },
      { id: 'liberar', texto: 'Desejar sorte e deixar ir', consequencia: 'Parte das clientes vai junto; a relação fica boa.', efeito: { clientela: -6, feliz: 2 } }] },
  ],
  oficina: [
    { id: 'fiado', titulo: 'O conserto fiado', texto: 'Um taxista antigo da rua precisa do carro para trabalhar e pede para pagar o conserto em três vezes, "na confiança".', saidas: [
      { id: 'aceitar', texto: 'Aceitar, na confiança', consequencia: 'Quase sempre paga, e traz os colegas da praça. Às vezes, não paga.', efeito: { fieis: 5, clientela: 3, caixa: -800 } },
      { id: 'recusar', texto: 'Só à vista ou no cartão', consequencia: 'O caixa fica seguro; o taxista vai para outra oficina.', efeito: { clientela: -2 } }] },
    { id: 'eletrico', titulo: 'O carro elétrico', texto: 'Apareceram os primeiros carros elétricos na cidade, e ninguém por perto sabe consertar. O curso e o equipamento custam caro.', desde: 2020, saidas: [
      { id: 'investir', texto: 'Fazer o curso e comprar o equipamento', consequencia: 'Custa bastante agora; a oficina vira referência nos elétricos.', custo: 9000, efeito: { clientela: 8, fama: 5 } },
      { id: 'nao', texto: 'Continuar no motor a combustão', consequencia: 'Nada muda por ora. Daqui a alguns anos, pode fazer falta.', efeito: {} }] },
    { id: 'seguradora', titulo: 'O contrato da seguradora', texto: 'Uma seguradora quer credenciar a oficina: movimento garantido, mas pagando tabela baixa e em sessenta dias.', saidas: [
      { id: 'credenciar', texto: 'Credenciar', consequencia: 'O movimento sobe e fica estável; cada serviço rende menos.', efeito: { clientela: 9, caixa: -2000 } },
      { id: 'recusar', texto: 'Ficar com o particular', consequencia: 'Menos carro no pátio, mais margem em cada um.', efeito: { fama: 1 } }] },
  ],
  lanchonete: [
    { id: 'app', titulo: 'O aplicativo de entrega', texto: 'O aplicativo quer a lanchonete na lista: mais pedidos, e uma taxa de quase um terço de cada um.', desde: 2015, saidas: [
      { id: 'entrar', texto: 'Entrar no aplicativo', consequencia: 'Muitos pedidos novos; cada um rende bem menos.', efeito: { clientela: 10, caixa: -2500 } },
      { id: 'proprio', texto: 'Fazer a própria entrega, por mensagem', consequencia: 'Menos pedidos que no aplicativo; a margem fica com você.', efeito: { clientela: 4, estresse: 4 } }] },
    { id: 'vigilancia', titulo: 'A vigilância sanitária', texto: 'A fiscal chegou sem avisar. A coifa está velha, e o freezer não marca a temperatura direito.', saidas: [
      { id: 'consertar', texto: 'Trocar tudo de uma vez', consequencia: 'Custa caro agora; a cozinha fica em dia por anos.', custo: 6000, efeito: { fama: 3 } },
      { id: 'prazo', texto: 'Pedir prazo e ir trocando', consequencia: 'Não pesa no caixa agora; se a fiscal voltar antes, vem a multa.', efeito: { caixa: -1500, estresse: 5 } }] },
    { id: 'jogo', titulo: 'A final na televisão', texto: 'Domingo tem final, e a rua inteira quer assistir em algum lugar. A lanchonete tem a televisão maior do bairro.', saidas: [
      { id: 'festa', texto: 'Fazer a noite da final', consequencia: 'Casa cheia e caixa bom numa noite; dá trabalho até de madrugada.', efeito: { caixa: 2500, clientela: 3, estresse: 4 } },
      { id: 'fechar', texto: 'Fechar mais cedo e assistir em casa', consequencia: 'Nada entra; você descansa.', efeito: { feliz: 3 } }] },
  ],
  comercio: [
    { id: 'atacado', titulo: 'O lote do atacado', texto: 'O distribuidor oferece um lote grande com desconto bom, para pagar em trinta dias. O estoque ia durar meio ano.', saidas: [
      { id: 'comprar', texto: 'Comprar o lote', consequencia: 'A margem do ano melhora; o caixa fica apertado até o estoque girar.', custo: 5000, efeito: { caixa: 7000 } },
      { id: 'pouco', texto: 'Comprar só o de sempre', consequencia: 'Sem risco, sem ganho extra.', efeito: {} }] },
    { id: 'pix', titulo: 'O pagamento novo', texto: 'Os clientes pedem para pagar pelo celular. A maquininha antiga cobra taxa em tudo.', desde: 2020, saidas: [
      { id: 'aderir', texto: 'Aceitar o pagamento pelo celular', consequencia: 'Taxa menor e venda mais rápida; dá um pouco de trabalho para conferir.', efeito: { caixa: 1500, clientela: 2 } },
      { id: 'manter', texto: 'Continuar como está', consequencia: 'Nada muda; alguns clientes estranham.', efeito: { clientela: -1 } }] },
    { id: 'furto', titulo: 'O estoque que some', texto: 'O inventário não fecha: some mercadoria toda semana, e ninguém viu nada.', saidas: [
      { id: 'camera', texto: 'Pôr câmera e conferir na entrada', consequencia: 'Custa um pouco; o sumiço para.', custo: 2500, efeito: { caixa: 2000 } },
      { id: 'conversa', texto: 'Conversar com a equipe', consequencia: 'Às vezes resolve; às vezes, o clima piora.', efeito: { estresse: 4, caixa: 800 } }] },
  ],
  loja_online: [
    { id: 'blackfriday', titulo: 'A semana das promoções', texto: 'Todo mundo vai dar desconto na mesma semana. Quem não entra some da busca; quem entra vende muito e ganha pouco.', desde: 2012, saidas: [
      { id: 'entrar', texto: 'Entrar com desconto forte', consequencia: 'Muitos pedidos e clientes novos; a margem da semana quase some.', efeito: { clientela: 8, caixa: -1500, estresse: 4 } },
      { id: 'fora', texto: 'Ficar de fora', consequencia: 'A margem fica; a loja aparece menos na busca.', efeito: { clientela: -3 } }] },
    { id: 'influencer', titulo: 'A influenciadora', texto: 'Uma influenciadora pequena quer produtos de graça em troca de vídeo.', desde: 2014, saidas: [
      { id: 'mandar', texto: 'Mandar os produtos', consequencia: 'Custa pouco; pode não dar em nada — ou trazer uma enxurrada de pedidos.', custo: 800, efeito: { clientela: 5 } },
      { id: 'nao', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'avaliacao', titulo: 'A avaliação de uma estrela', texto: 'Um cliente deixou uma estrela e um texto longo sobre um pedido que atrasou por culpa da transportadora.', saidas: [
      { id: 'responder', texto: 'Responder com calma e devolver o dinheiro', consequencia: 'Custa o pedido; quem lê a resposta confia mais na loja.', efeito: { caixa: -300, fama: 4 } },
      { id: 'ignorar', texto: 'Deixar para lá', consequencia: 'A estrela fica lá, no topo das avaliações.', efeito: { fama: -3 } }] },
  ],
  empreiteira: [
    { id: 'obra_grande', titulo: 'A obra grande', texto: 'Um condomínio quer a empreiteira para reformar três prédios. É o maior contrato que já apareceu — e pede mais gente do que você tem.', saidas: [
      { id: 'pegar', texto: 'Pegar e contratar gente', consequencia: 'O ano fica grande; se atrasar, a multa do contrato é pesada.', efeito: { caixa: 9000, clientela: 6, estresse: 8 } },
      { id: 'parte', texto: 'Pegar só um prédio', consequencia: 'Menos dinheiro, sem risco de atraso.', efeito: { caixa: 3000, fama: 2 } }] },
    { id: 'chuva', titulo: 'O mês de chuva', texto: 'Choveu o mês inteiro. Duas obras pararam, e a equipe precisa receber.', saidas: [
      { id: 'pagar', texto: 'Pagar a equipe parada', consequencia: 'Sai do caixa; a equipe não esquece.', efeito: { caixa: -3500, fieis: 3 } },
      { id: 'dispensar', texto: 'Dispensar até o tempo firmar', consequencia: 'O caixa fica; os melhores podem não voltar.', efeito: { fama: -3 } }] },
    { id: 'material', titulo: 'O material mais barato', texto: 'Um fornecedor oferece cimento e ferragem bem abaixo do preço. A nota fiscal vem "depois".', saidas: [
      { id: 'recusar', texto: 'Recusar', consequencia: 'Nada muda; você dorme tranquilo.', efeito: {} },
      { id: 'comprar', texto: 'Comprar sem nota', consequencia: 'A margem do ano melhora; se a fiscalização aparecer, o problema é seu.', efeito: { caixa: 3000, estresse: 5 } }] },
  ],
  marcenaria: [
    { id: 'planejados', titulo: 'Os móveis planejados', texto: 'A loja de planejados do shopping quer terceirizar a montagem para a marcenaria. Volume grande, preço apertado.', saidas: [
      { id: 'aceitar', texto: 'Aceitar o contrato', consequencia: 'Trabalho o ano todo; pouco espaço para as peças sob medida.', efeito: { clientela: 8, caixa: -1000 } },
      { id: 'recusar', texto: 'Seguir com o sob medida', consequencia: 'Menos serviço, mais margem e nome.', efeito: { fama: 3 } }] },
    { id: 'madeira', titulo: 'A madeira de demolição', texto: 'Uma casa antiga vai ser demolida, e o dono vende as tábuas de peroba. Madeira assim não se acha mais.', saidas: [
      { id: 'comprar', texto: 'Comprar tudo', consequencia: 'Custa agora; vira as peças mais caras do catálogo.', custo: 4000, efeito: { fama: 4, caixa: 5500 } },
      { id: 'nao', texto: 'Deixar passar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'aprendiz', titulo: 'O aprendiz', texto: 'O filho de um cliente quer aprender o ofício e trabalhar de graça no começo.', saidas: [
      { id: 'ensinar', texto: 'Ensinar', consequencia: 'Toma tempo no começo; em dois anos, é mais um par de mãos.', efeito: { estresse: 3, clientela: 3, feliz: 3 } },
      { id: 'nao', texto: 'Não ter tempo agora', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  produtora: [
    { id: 'comercial', titulo: 'O comercial', texto: 'Uma rede de lojas quer um filme de trinta segundos para a semana que vem.', desde: 1955, saidas: [
      { id: 'aceitar', texto: 'Parar o filme e fazer o comercial', consequencia: 'Paga bem e rápido; o projeto seu espera.', efeito: { caixa: 5000, estresse: 5 } },
      { id: 'nao', texto: 'Ficar no filme', consequencia: 'Não entra dinheiro; a equipe agradece.', efeito: { fama: 3 } }] },
    { id: 'coproducao', titulo: 'A coprodução', texto: 'Uma produtora maior entra com dinheiro no próximo filme, em troca de metade do que ele render.', saidas: [
      { id: 'dividir', texto: 'Dividir o filme', consequencia: 'O caixa respira; o corte final passa a ter dois donos.', efeito: { caixa: 6000, fama: 2 } },
      { id: 'sozinho', texto: 'Fazer com o que se tem', consequencia: 'Filme menor, e todo seu.', custo: 4000, efeito: { fama: 5 } }] },
    { id: 'equipamento', titulo: 'A câmera alugada', texto: 'O aluguel da câmera come metade do orçamento de cada filmagem.', saidas: [
      { id: 'comprar', texto: 'Comprar uma usada', consequencia: 'Custa agora; cada filmagem sai mais barata.', custo: 8000, efeito: { clientela: 5 } },
      { id: 'nao', texto: 'Continuar alugando', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  estudio: [
    { id: 'casamento', titulo: 'A temporada de casamentos', texto: 'Três casais querem o estúdio no mesmo fim de semana de outubro.', saidas: [
      { id: 'todos', texto: 'Pegar os três, com freelancers', consequencia: 'Dinheiro bom; se um freelancer falhar, o nome do estúdio paga.', efeito: { caixa: 5000, estresse: 6 } },
      { id: 'um', texto: 'Ficar com um e indicar colegas', consequencia: 'Menos dinheiro; os colegas devolvem a gentileza.', efeito: { caixa: 1800, fama: 2 } }] },
    { id: 'drone', titulo: 'O drone', texto: 'Os clientes pedem imagem aérea. O equipamento e a licença custam caro.', desde: 2015, saidas: [
      { id: 'comprar', texto: 'Comprar e tirar a licença', consequencia: 'Custa agora; vira diferencial em casamento e imóvel.', custo: 7000, efeito: { clientela: 6, fama: 3 } },
      { id: 'nao', texto: 'Seguir sem', consequencia: 'Nada muda; alguns clientes vão para quem tem.', efeito: { clientela: -2 } }] },
    { id: 'marca', titulo: 'A marca que quer o estúdio', texto: 'Uma marca local quer um contrato mensal de fotos para as redes. Paga pouco, mas paga todo mês.', desde: 2012, saidas: [
      { id: 'fechar', texto: 'Fechar o contrato', consequencia: 'Renda certa todo mês; menos agenda para trabalhos maiores.', efeito: { caixa: 4000, clientela: 3 } },
      { id: 'nao', texto: 'Ficar com os trabalhos avulsos', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  consultoria_ti: [
    { id: 'contrato_publico', titulo: 'A licitação', texto: 'A prefeitura abriu licitação para o sistema da saúde. O edital é longo, e o pagamento público atrasa.', saidas: [
      { id: 'entrar', texto: 'Entrar na licitação', consequencia: 'Se ganhar, é um contrato de anos; o pagamento demora.', efeito: { clientela: 7, caixa: -2500, estresse: 6 } },
      { id: 'nao', texto: 'Ficar no privado', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'dev_saiu', titulo: 'O desenvolvedor disputado', texto: 'O melhor desenvolvedor recebeu proposta de uma empresa de fora, pagando em dólar.', desde: 2016, saidas: [
      { id: 'cobrir', texto: 'Cobrir a proposta', consequencia: 'A folha sobe bastante; ele fica e o cliente grande também.', efeito: { caixa: -6000, clientela: 2 } },
      { id: 'deixar', texto: 'Deixar ir', consequencia: 'A entrega atrasa uns meses; o cliente reclama.', efeito: { clientela: -5, fama: -2 } }] },
    { id: 'ataque', titulo: 'O sistema invadido', texto: 'O sistema de um cliente foi invadido, e o cliente quer saber se a culpa é da consultoria.', desde: 2010, saidas: [
      { id: 'assumir', texto: 'Assumir e consertar de graça', consequencia: 'Custa horas e dinheiro; o cliente fica, e conta para os outros.', efeito: { caixa: -3000, fama: 5, fieis: 3 } },
      { id: 'contrato', texto: 'Mostrar o contrato: segurança não estava incluída', consequencia: 'Não custa nada; o cliente provavelmente vai embora.', efeito: { clientela: -5 } }] },
  ],
  escritorio_contabil: [
    { id: 'imposto', titulo: 'A declaração de abril', texto: 'Abril chegou com o dobro de declarações do ano passado, e a equipe é a mesma.', saidas: [
      { id: 'tudo', texto: 'Pegar todas, com hora extra', consequencia: 'Um mês de caixa forte; a equipe termina esgotada.', efeito: { caixa: 4000, estresse: 7 } },
      { id: 'limite', texto: 'Pegar só o que dá para fazer bem', consequencia: 'Menos dinheiro, nenhum erro.', efeito: { caixa: 1500, fama: 3 } }] },
    { id: 'cliente_sonega', titulo: 'O cliente que quer esconder', texto: 'Um cliente grande quer "arrumar" o balanço para pagar menos imposto.', saidas: [
      { id: 'recusar', texto: 'Recusar e manter a conta certa', consequencia: 'Pode perder o cliente; o registro fica limpo.', efeito: { clientela: -3, fama: 2 } },
      { id: 'aceitar', texto: 'Fazer o que ele pede', consequencia: 'Fica com o cliente e o dinheiro; o risco do registro é seu.', efeito: { caixa: 3000, estresse: 8 } }] },
    { id: 'sistema', titulo: 'O sistema automático', texto: 'Um aplicativo promete fazer a contabilidade de pequenas empresas sozinho, por uma mensalidade baixa.', desde: 2018, saidas: [
      { id: 'consultoria', texto: 'Virar consultoria: o que o aplicativo não faz', consequencia: 'Menos clientes pequenos, mais clientes que pagam bem.', efeito: { clientela: -3, caixa: 2500, fama: 3 } },
      { id: 'baixar', texto: 'Baixar a mensalidade', consequencia: 'Segura os pequenos; a margem encolhe.', efeito: { clientela: 2, caixa: -2000 } }] },
  ],
  consultorio_psicologia: [
    { id: 'convenio', titulo: 'O convênio', texto: 'Um plano de saúde quer credenciar o consultório. A agenda enche; a sessão paga um terço do particular.', saidas: [
      { id: 'credenciar', texto: 'Credenciar', consequencia: 'Agenda cheia, cada sessão rende menos.', efeito: { clientela: 9, caixa: -2500 } },
      { id: 'particular', texto: 'Seguir no particular', consequencia: 'Menos pacientes, mais tempo para cada um.', efeito: { fama: 2 } }] },
    { id: 'online', titulo: 'O atendimento on-line', texto: 'Pacientes de outras cidades pedem sessão por vídeo.', desde: 2018, saidas: [
      { id: 'abrir', texto: 'Abrir horários on-line', consequencia: 'A agenda cresce sem aluguel novo.', efeito: { clientela: 6 } },
      { id: 'nao', texto: 'Só presencial', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'supervisao', titulo: 'O caso difícil', texto: 'Um paciente em crise pede mais sessões do que você consegue dar.', saidas: [
      { id: 'supervisao', texto: 'Buscar supervisão e encaminhar parte', consequencia: 'Custa a supervisão; o paciente fica bem cuidado.', custo: 1200, efeito: { fama: 3 } },
      { id: 'sozinho', texto: 'Dar conta sozinho', consequencia: 'Você termina o mês cansado.', efeito: { estresse: 8 } }] },
  ],
  consultorio_odonto: [
    { id: 'aparelho', titulo: 'O equipamento novo', texto: 'O representante oferece o raio-x digital, em quarenta parcelas.', saidas: [
      { id: 'comprar', texto: 'Comprar', consequencia: 'A parcela pesa por anos; o consultório atende melhor e cobra mais.', custo: 8000, efeito: { fama: 4, clientela: 4 } },
      { id: 'nao', texto: 'Esperar mais um ano', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'clareamento', titulo: 'A promoção de clareamento', texto: 'Uma clínica popular anuncia clareamento pela metade do preço.', saidas: [
      { id: 'cobrir', texto: 'Cobrir o preço', consequencia: 'Segura os clientes; a margem do procedimento some.', efeito: { caixa: -1800, clientela: 2 } },
      { id: 'explicar', texto: 'Explicar aos pacientes a diferença', consequencia: 'Uns vão; os que ficam confiam mais.', efeito: { clientela: -2, fama: 3 } }] },
    { id: 'plano', titulo: 'O plano odontológico', texto: 'Uma empresa grande da cidade quer um convênio para os funcionários.', saidas: [
      { id: 'fechar', texto: 'Fechar o convênio', consequencia: 'Movimento garantido, tabela baixa.', efeito: { clientela: 8, caixa: -2000 } },
      { id: 'nao', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
  ],
  escritorio_advocacia: [
    { id: 'causa_grande', titulo: 'A causa grande', texto: 'Uma família quer processar uma empresa grande. Não tem dinheiro: propõe pagar só se ganhar, com um terço do que vier.', saidas: [
      { id: 'pegar', texto: 'Pegar a causa no risco', consequencia: 'Anos de trabalho sem receber; se ganhar, paga muitos anos de escritório.', efeito: { estresse: 6, fama: 4, caixa: -1500 } },
      { id: 'nao', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'cliente_famoso', titulo: 'O cliente famoso', texto: 'Um empresário conhecido da cidade, investigado, quer o escritório na defesa dele.', saidas: [
      { id: 'aceitar', texto: 'Aceitar', consequencia: 'Honorário alto e o nome do escritório no jornal — para o bem e para o mal.', efeito: { caixa: 8000, fama: -2, clientela: 4 } },
      { id: 'recusar', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'prazo', titulo: 'O prazo perdido', texto: 'Um estagiário perdeu um prazo de recurso. O cliente ainda não sabe.', saidas: [
      { id: 'contar', texto: 'Contar ao cliente e propor um acordo', consequencia: 'Custa caro e dói; o nome fica de pé.', efeito: { caixa: -4000, fama: 1 } },
      { id: 'esconder', texto: 'Tentar consertar sem contar', consequencia: 'Se der certo, ninguém sabe. Se não der, é processo na OAB.', efeito: { estresse: 10 } }] },
  ],
  clinica_fisio: [
    { id: 'pilates', titulo: 'O pilates', texto: 'Os pacientes que receberam alta querem continuar fazendo exercício na clínica.', saidas: [
      { id: 'abrir', texto: 'Abrir turmas de pilates', consequencia: 'Custa os aparelhos; vira mensalidade todo mês.', custo: 6000, efeito: { clientela: 7, caixa: 3000 } },
      { id: 'nao', texto: 'Seguir só com reabilitação', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'time', titulo: 'O time da cidade', texto: 'O clube da cidade quer a clínica cuidando dos atletas, pagando com visibilidade e uma ajuda de custo.', saidas: [
      { id: 'aceitar', texto: 'Aceitar', consequencia: 'Pouco dinheiro; a cidade inteira passa a conhecer a clínica.', efeito: { fama: 6, clientela: 4, estresse: 4 } },
      { id: 'nao', texto: 'Recusar', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'convenio', titulo: 'O convênio que atrasa', texto: 'O maior convênio da clínica está pagando com noventa dias de atraso.', saidas: [
      { id: 'sair', texto: 'Descredenciar', consequencia: 'O caixa para de sangrar; parte dos pacientes vai embora.', efeito: { clientela: -6, caixa: 2000 } },
      { id: 'esperar', texto: 'Esperar o pagamento', consequencia: 'O movimento fica; o caixa aperta.', efeito: { caixa: -3000 } }] },
  ],
  clinica_vet: [
    { id: 'plantao', titulo: 'O plantão de 24 horas', texto: 'Não há veterinário de plantão na cidade. Os tutores pedem atendimento de madrugada.', saidas: [
      { id: 'abrir', texto: 'Abrir plantão', consequencia: 'Custa equipe à noite; vira a referência da cidade.', custo: 7000, efeito: { clientela: 9, fama: 5, estresse: 5 } },
      { id: 'nao', texto: 'Seguir em horário comercial', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'pet_shop', titulo: 'O banho e tosa', texto: 'Os clientes perguntam se a clínica faz banho e tosa, "para resolver tudo num lugar só".', saidas: [
      { id: 'abrir', texto: 'Abrir o banho e tosa', consequencia: 'Custa a estrutura; traz movimento todo mês.', custo: 4500, efeito: { clientela: 8, caixa: 2000 } },
      { id: 'nao', texto: 'Ficar só na clínica', consequencia: 'Nada muda.', efeito: {} }] },
    { id: 'sem_dinheiro', titulo: 'O tutor sem dinheiro', texto: 'Um senhor chegou com o cachorro atropelado e sem dinheiro para a cirurgia.', saidas: [
      { id: 'operar', texto: 'Operar e parcelar a perder de vista', consequencia: 'Custa o material; o bairro fica sabendo.', efeito: { caixa: -1500, fama: 5, feliz: 4 } },
      { id: 'encaminhar', texto: 'Encaminhar para o serviço público', consequencia: 'Não custa nada; você pensa no cachorro à noite.', efeito: { estresse: 4 } }] },
  ],
};

// Os cinco a mais de cada ramo (`acontecimentos53Ramos`).
for (const [k, xs] of Object.entries(RAMOS53_MAIS)) RAMOS53[k] = [...(RAMOS53[k] ?? []), ...xs];
// VIDA 57 · fase 5: os oito de cada um dos doze ramos novos (`acontecimentos57Ramos`).
for (const [k, xs] of Object.entries(RAMOS57_MAIS)) RAMOS53[k] = [...(RAMOS53[k] ?? []), ...xs];

/** O assunto do ramo no ano (o mesmo enquanto o ano não vira: o sorteio é do ano, e só marca na resposta). */
export function assuntoDoRamo53(c: Ctx): SitRamo53 | undefined {
  const n = neg(c);
  if (!n) return undefined;
  const ano = anoDe(c.v.t);
  const xs = (RAMOS53[n.tipo] ?? []).filter(s => !s.desde || ano >= s.desde);
  return sortear53(c.v, `neg53_${n.tipo}`, xs, s => s.id, rngDe(c.v.id, 'neg53_ramo', ano), ano, { regra: { unica: true }, marcar: false });
}

function opcaoDoRamo(k: number) {
  return {
    id: `s${k}`,
    texto: (c: Ctx) => assuntoDoRamo53(c)?.saidas[k]?.texto ?? '—',
    disponivel: (c: Ctx) => {
      const s = assuntoDoRamo53(c)?.saidas[k];
      if (!s) return false;
      return s.custo ? custa(c, local(c, s.custo)) : true;
    },
    consequencia: (c: Ctx) => { const s = assuntoDoRamo53(c)?.saidas[k]; return s ? `${s.custo ? `Custa ${dinheiro(local(c, s.custo))}. ` : ''}${s.consequencia}` : undefined; },
    resolver: (c: Ctx) => {
      const sit = assuntoDoRamo53(c)!;
      const s = sit.saidas[k];
      const n = neg(c)!;
      return {
        texto: `${s.texto}. ${s.consequencia}`,
        memoria: null,
        efeito: () => {
          marcarVisto53(c.v, `neg53_${n.tipo}`, sit.id, anoDe(c.v.t));
          if (s.custo) pagarGuardado(c.v, local(c, s.custo));
          const e = s.efeito;
          if (e.clientela) movimento(c, e.clientela);
          if (e.fama) fama(c, e.fama);
          if (e.fieis) fieis(c, e.fieis);
          if (e.caixa) { if (e.caixa > 0) noCaixa(c, local(c, e.caixa)); else doCaixa(c, local(c, -e.caixa)); }
          if (e.estresse) estresse(c, e.estresse);
          if (e.feliz) feliz(c, e.feliz);
        }
      };
    }
  };
}

const RAMO: Conteudo = {
  id: 'neg53_ramo', tipo: 'decisao', idade: [18, 85], tema: 'trabalho', repetir: 0, peso: 3,
  // Um por ano, só para quem toca o negócio (o dono dedicado ou nas horas vagas), a partir do segundo ano.
  quando: c => { const n = neg(c); return !!n && c.v.t - n.tInicio >= 10 && c.v.fatos['neg53_ramo_ano'] !== anoDe(c.v.t) && !!assuntoDoRamo53(c); },
  titulo: c => `${neg(c)!.nome}: ${assuntoDoRamo53(c)!.titulo.toLowerCase()}`,
  texto: c => assuntoDoRamo53(c)!.texto,
  opcoes: [0, 1, 2].map(k => {
    const o = opcaoDoRamo(k);
    return { ...o, resolver: (c: Ctx) => { const x = o.resolver(c); const ef = x.efeito; return { ...x, efeito: () => { c.v.fatos['neg53_ramo_ano'] = anoDe(c.v.t); ef(); } }; } };
  })
};

/* ------------------------------------------------------------------ a empresa de patrimônio e o concorrente */

/** A empresa (dono ou sócio) que viu abrir um concorrente perto, há pouco. */
const empConc = (c: Ctx): Empresa | undefined =>
  empresasAtivas(c.v).find(e => e.papel !== 'investidor' && e.concorrente53 !== undefined && c.v.t - e.concorrente53 <= 14);
const capDe = (c: Ctx, e: Empresa) => capitalDaUnidade(e) * conversao(c.v, e) * e.unidades;
const r1000 = (x: number) => Math.max(1000, Math.round(x / 1000) * 1000);
const custoEmp = (c: Ctx, e: Empresa, x: number) => (e.caixa >= x ? true : custa(c, x - Math.max(0, e.caixa)));
const atracao = (e: Empresa) => e.tipo === 'museu' || e.tipo === 'zoologico' || e.tipo === 'parque';

const EMP_CONCORRENTE: Conteudo = {
  id: 'emp53_concorrente', tipo: 'decisao', idade: [18, 95], tema: 'trabalho', prioritario: true, prioridade: 2, repetir: 4,
  quando: c => !!empConc(c),
  titulo: c => `${empConc(c)!.nome} e a novidade ao lado`,
  texto: c => {
    const e = empConc(c)!;
    return atracao(e)
      ? 'Abriu uma atração nova na cidade, com fila no fim de semana e propaganda em todo canto. O seu público foi conhecer.'
      : 'Abriu um concorrente parecido a poucas quadras: preço de inauguração, fachada nova. O movimento já caiu no primeiro mês.';
  },
  opcoes: [
    { id: 'preco', texto: 'Segurar o público com preço',
      consequencia: c => `Sai cerca de ${dinheiro(r1000(capDe(c, empConc(c)!) * 0.03))} do caixa em desconto; boa parte do público fica.`,
      resolver: c => {
        const e = empConc(c)!;
        return { texto: 'A promoção foi para a porta no dia seguinte. O público ficou; a margem do ano, menos.', memoria: null, efeito: () => { gastar(c.v, e, r1000(capDe(c, e) * 0.03)); e.reputacao = clamp(e.reputacao + 6); e.concorrente53 = undefined; } };
      } },
    { id: 'reforma', texto: 'Responder com o que a casa tem de melhor',
      consequencia: c => `Uma reforma rápida e serviço caprichado: ${dinheiro(r1000(capDe(c, empConc(c)!) * 0.07))}. A qualidade sobe e a reputação volta mais do que perdeu.`,
      disponivel: c => { const e = empConc(c)!; return custoEmp(c, e, r1000(capDe(c, e) * 0.07)); },
      resolver: c => {
        const e = empConc(c)!;
        return { texto: 'Pintura, equipamento novo, a equipe orientada a lembrar o nome de quem volta. O concorrente é novo; você é conhecido.', memoria: null, tom: 'bom', efeito: () => { gastar(c.v, e, r1000(capDe(c, e) * 0.07)); e.qualidade = clamp(e.qualidade + 8); e.tReforma53 = c.v.t; e.reputacao = clamp(e.reputacao + 9); e.concorrente53 = undefined; } };
      } },
    { id: 'divulgar', texto: 'Divulgar: lembrar a cidade de que a casa existe',
      consequencia: c => `Campanha de ${dinheiro(r1000(capDe(c, empConc(c)!) * 0.02))}. Recupera parte do público; não muda o que a casa entrega.`,
      disponivel: c => { const e = empConc(c)!; return custoEmp(c, e, r1000(capDe(c, e) * 0.02)); },
      resolver: c => {
        const e = empConc(c)!;
        return { texto: 'Anúncio, parceria com quem tem público, um evento na porta. Uma parte de quem foi conhecer a novidade voltou.', memoria: null, efeito: () => { gastar(c.v, e, r1000(capDe(c, e) * 0.02)); e.reputacao = clamp(e.reputacao + 5); e.concorrente53 = undefined; } };
      } },
    { id: 'esperar', texto: 'Esperar: a novidade passa',
      consequencia: () => 'Não custa nada. Às vezes a novidade passa e o público volta; às vezes, o concorrente fica.',
      resolver: c => {
        const e = empConc(c)!;
        const deu = rngDe(c.v.id, 'emp53_esperar', e.id, c.v.t).chance(0.45);
        return { texto: deu ? 'Passada a inauguração, o movimento do vizinho minguou. Os de sempre voltaram.' : 'O concorrente ficou e firmou. O público se dividiu de vez.', memoria: null, tom: deu ? 'bom' : 'ruim', efeito: () => { e.reputacao = clamp(e.reputacao + (deu ? 6 : -3)); e.concorrente53 = undefined; } };
      } }
  ]
};

export const ACONTECIMENTOS_53_NEGOCIOS: Conteudo[] = [CONCORRENTE, RAMO, EMP_CONCORRENTE];
/** Para os testes: quantos assuntos cada ramo tem. */
export const ASSUNTOS_POR_RAMO53 = Object.fromEntries(Object.entries(RAMOS53).map(([k, xs]) => [k, xs.length]));
