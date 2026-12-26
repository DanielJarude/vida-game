/**
 * VIDA 41 · A MESA DO CLUBE SEM REPETIR O ANO. A mesa do presidente (VIDA 31) tinha oito assuntos — a torcida, o
 * técnico, o aumento, a indisciplina, a proposta de fora, o bicho — e o mesmo ano voltava sempre. Agora são mais de trinta,
 * de todas as frentes de um clube de verdade, e vários são HISTÓRIAS que atravessam temporadas (`c.arcos41`): o salário
 * atrasado vira processo trabalhista e penhora; a comissão por fora vira escândalo; o garoto da base assediado vira a
 * estreia ou a venda; o técnico que perde o vestiário vira motim. Cada assunto mora numa FASE da temporada (a
 * pré-temporada, a janela, o estadual, o campeonato, a copa, o balanço), que o painel desenha como um calendário.
 *
 * Fatos de época (docs/VIDA41-PESQUISA.md): a Sociedade Anônima do Futebol e o Regime Centralizado de Execuções (Lei
 * 14.193/2021, que também abriu a recuperação judicial ao clube); as apostas esportivas autorizadas pela Lei 13.756/2018
 * (o patrocínio das casas de apostas vem com ela); a venda do nome do estádio (no Brasil, desde os anos 2000); a
 * negociação individual dos direitos de TV depois do fim do Clube dos 13 (2011) e os blocos de clubes (desde 2022).
 */
import type { Vida } from '../../tipos';
import type { Clube20, Jogador20 } from '../../dados20/tipos20';
import { clamp } from '../../rng';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { doClubeParaVida } from '../../mundo/moeda';
import { paisDaVida } from '../../mundo/vida';
import { dinheiroDoClube as fmt } from '../../texto';
import { oClube } from '../../dados/clubes';
import { deuCerto, mexer, quemManda31, registrarModelos31, type Modelo31 } from '../../v20/clubes/mesa31';
import { gruposDoClube40 } from '../../sistemas/torcida40';

export type Fase41 = 'pre' | 'janela' | 'estadual' | 'campeonato' | 'copa' | 'balanco';
export const FASES41: { id: Fase41; nome: string; meses: string }[] = [
  { id: 'pre', nome: 'Pré-temporada', meses: 'jan' },
  { id: 'janela', nome: 'Janela de transferências', meses: 'jan · jul' },
  { id: 'estadual', nome: 'Estadual', meses: 'jan–abr' },
  { id: 'campeonato', nome: 'Campeonato', meses: 'abr–dez' },
  { id: 'copa', nome: 'Copa e clássicos', meses: 'o ano todo' },
  { id: 'balanco', nome: 'Balanço e conselho', meses: 'dez' }
];
/** Em que fase da temporada cada assunto acontece (os da VIDA 31 também). */
export const FASE_DO_ASSUNTO41: Record<string, Fase41> = {
  boas_vindas: 'pre', torcida_protesto: 'balanco', torcida_festa: 'balanco', tecnico_sugere: 'janela', tecnico_atrito: 'campeonato', jogador_aumento: 'janela', jogador_indisciplina: 'campeonato', proposta_exterior: 'janela', bicho: 'copa',
  divida_bancos: 'balanco', salarios_atrasados: 'campeonato', processo_trabalhista: 'balanco', penhora: 'balanco', recuperacao_judicial: 'balanco', stjd_torcida: 'campeonato', estadio_interditado: 'pre',
  naming_rights: 'pre', patrocinador_crise: 'campeonato', patrocinio_apostas: 'pre', joia_assediada: 'janela', joia_estreia: 'estadual', vestiario_rachado: 'campeonato', motim: 'campeonato',
  comissao_por_fora: 'janela', escandalo_comissao: 'balanco', investigacao_apostas: 'campeonato', proposta_milionaria: 'janela', saude_mental: 'campeonato', futebol_feminino: 'pre', alojamento_base: 'pre',
  torcida_unica: 'copa', organizada_exige: 'copa', vazamento: 'campeonato', cota_tv: 'pre', socio_torcedor: 'pre', racismo: 'campeonato', despedida_idolo: 'balanco', tecnico_estrangeiro: 'pre',
  conselho_orcamento: 'balanco', obra_superfaturada: 'balanco', estadio_municipal: 'pre', oposicao_comissao: 'balanco'
};

const ult = (c: Clube20) => c.historico[c.historico.length - 1];
const receita = (c: Clube20) => ult(c)?.receita ?? 20e6;
const folha = (c: Clube20) => c.elenco.reduce((s, j) => s + j.salario, 0);
const arred = (x: number) => Math.round(x / 1e4) * 1e4;
const CAP = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const DO = (c: Clube20) => oClube(c.nome).replace(/^o /, 'do ').replace(/^a /, 'da ').replace(/^os /, 'dos ').replace(/^as /, 'das ');
const anoV = (v: Vida) => anoDe(v.t);
const idadeJ = (v: Vida, j: Jogador20) => anoV(v) - anoDe(j.tNasc);
const arco = (c: Clube20, k: string) => c.arcos41?.[k];
const abrirArco = (v: Vida, c: Clube20, k: string, fase = 1, dados?: Record<string, string | number>) => { (c.arcos41 ??= {})[k] = { fase, ano: anoV(v), dados }; };
const fecharArco = (c: Clube20, k: string) => { if (c.arcos41) delete c.arcos41[k]; };
/** A renda (ou o custo) que fica por anos: o painel e o fim do ano leem (`financas41`). */
const renda = (v: Vida, c: Clube20, k: string, valor: number, anos: number, rotulo: string) => abrirArco(v, c, `renda:${k}`, 1, { valor: arred(valor), ate: anoV(v) + anos - 1, rotulo });
const organizada = (v: Vida, c: Clube20) => gruposDoClube40(c.nome, c.pais, anoV(v))[0]?.nome;
const tirarDoElenco = (c: Clube20, j: Jogador20) => { const i = c.elenco.indexOf(j); if (i >= 0) c.elenco.splice(i, 1); if (c.capitao31 === j.id) c.capitao31 = undefined; };
const venda = (v: Vida, c: Clube20, j: Jogador20, valor: number, para: string) => { tirarDoElenco(c, j); c.caixa += valor; c.vendas.unshift({ nome: j.nome, para, valor, ano: anoV(v) }); if (c.vendas.length > 20) c.vendas.length = 20; };
const caixaOuDivida = (c: Clube20) => { if (c.caixa < 0) { c.divida += -c.caixa; c.caixa = 0; } };
const presidente = (c: Clube20) => c.modo41 === 'presidente';

const MODELOS41: Modelo31[] = [
  /* ---------------------------------------------------------- dinheiro e Justiça */
  {
    tipo: 'divida_bancos', cabe: (_v, c) => c.divida > receita(c) * 0.8, peso: (_v, c) => (c.divida > receita(c) * 1.5 ? 4 : 2),
    montar: (_v, c) => ({ titulo: 'Os bancos querem conversar', texto: `A dívida ${DO(c)} chegou a ${fmt(c.divida)} — ${Math.round(c.divida / receita(c) * 100)}% da receita do ano. O gerente do principal credor quer garantias antes de rolar o próximo empréstimo.`,
      opcoes: [{ id: 'garantia', texto: 'Dar a receita da TV como garantia', dica: 'Os juros caem um pouco; a TV do ano que vem já tem dono.' }, { id: 'vender', texto: 'Vender o jogador mais valorizado', dica: 'Abate a dívida; o time perde peça.' }, { id: 'rolar', texto: 'Rolar a dívida como está', dica: 'Nada muda agora; os juros correm.' }] }),
    resolver: (v, c, _s, o) => {
      if (o === 'garantia') { const x = arred(c.divida * 0.08); c.divida -= x; renda(v, c, 'tv_garantia', -receita(c) * 0.04, 2, 'TV dada em garantia'); return `A TV virou garantia: ${fmt(x)} a menos de dívida agora, e 4% da receita retida pelos bancos por dois anos.`; }
      if (o === 'vender') { const j = [...c.elenco].sort((a, b) => b.forca - a.forca)[0]; if (!j) return 'Não havia quem vender.'; const valor = arred(Math.pow(1.13, j.forca - 50) * 420000); venda(v, c, j, 0, 'um clube do exterior'); c.divida = Math.max(0, c.divida - valor); mexer(c, { torcida: -3 }); return `${j.nome} foi vendido por ${fmt(valor)}, que foram direto para os bancos. A torcida não gostou.`; }
      c.divida = arred(c.divida * 1.03); return 'A dívida foi rolada — com juros um pouco maiores.';
    },
    ignorar: c => { c.divida = arred(c.divida * 1.04); return 'Sem resposta aos bancos: a dívida foi rolada com juros mais altos.'; }
  },
  {
    tipo: 'salarios_atrasados', cabe: (_v, c) => c.caixa < folha(c) / 6 && c.divida > receita(c) * 0.6, peso: () => 4,
    montar: (_v, c) => ({ titulo: 'Os salários vão atrasar', texto: `O financeiro avisa: o caixa ${DO(c)} (${fmt(c.caixa)}) não cobre dois meses de folha. O capitão já sabe — e o sindicato dos atletas também.`,
      opcoes: [{ id: 'emprestimo', texto: 'Pegar um empréstimo para pagar em dia', dica: 'A dívida cresce; o vestiário segue tranquilo.' }, { id: 'acordo', texto: 'Fazer um acordo com o elenco (pagar parcelado)', dica: 'Pode dar certo — ou rachar o vestiário.' }, { id: 'atrasar', texto: 'Atrasar e torcer pela bilheteria', dica: 'Três meses de atraso dão ao jogador o direito de rescindir na Justiça.' }] }),
    resolver: (v, c, _s, o, r) => {
      const dois = arred(folha(c) / 6);
      if (o === 'emprestimo') { c.divida += arred(dois * 1.1); mexer(c, { moral: 0.2 }); return `Empréstimo de ${fmt(dois)} para pagar em dia. A dívida cresceu; o vestiário nem soube.`; }
      if (o === 'acordo') { if (deuCerto(r, 0.55)) { mexer(c, { moral: 0.1, reputacao: 1 }); return 'O elenco aceitou o parcelamento numa reunião franca: "a gente confia na diretoria".'; } mexer(c, { moral: -0.8 }); abrirArco(v, c, 'atraso'); return 'O acordo rachou o elenco: metade aceitou, metade procurou advogado.'; }
      mexer(c, { moral: -1 }); abrirArco(v, c, 'atraso'); return 'Os salários atrasaram. Treino com cara fechada, entrevista com recado.';
    },
    ignorar: (c) => { mexer(c, { moral: -1 }); (c.arcos41 ??= {}).atraso = { fase: 1, ano: (ult(c)?.ano ?? 0) + 1 }; return 'Ninguém decidiu nada: os salários atrasaram.'; }
  },
  {
    tipo: 'processo_trabalhista', cabe: (_v, c) => !!arco(c, 'atraso'), peso: () => 6,
    montar: (_v, c) => { const j = [...c.elenco].sort((a, b) => b.salario - a.salario)[0]; return { titulo: 'Processo na Justiça do Trabalho', texto: `${j?.nome ?? 'Um jogador'} entrou na Justiça do Trabalho pedindo a rescisão por salário atrasado e a multa do contrato. Outros devem seguir.`, jogadorId: j?.id,
      opcoes: [{ id: 'acordo', texto: 'Fazer acordo e pagar', dica: 'Caro, mas fecha a ferida.' }, { id: 'brigar', texto: 'Brigar no processo', dica: 'Pode ganhar tempo; perdendo, o valor sobe e a penhora vem.' }, { id: 'liberar', texto: 'Liberar o jogador de graça', dica: 'Sai sem custo; o elenco perde a peça.' }] }; },
    resolver: (v, c, s, o, r) => {
      const j = c.elenco.find(x => x.id === s.jogadorId);
      const valor = arred((j?.salario ?? folha(c) / 20) * 1.5);
      if (o === 'acordo') { c.caixa -= valor; caixaOuDivida(c); fecharArco(c, 'atraso'); mexer(c, { moral: 0.3 }); return `Acordo de ${fmt(valor)}. O processo acabou, e os outros desistiram.`; }
      if (o === 'liberar') { if (j) tirarDoElenco(c, j); fecharArco(c, 'atraso'); mexer(c, { moral: -0.2 }); return `${j?.nome ?? 'O jogador'} saiu de graça, com a carta de liberação na mão.`; }
      if (deuCerto(r, 0.35)) { fecharArco(c, 'atraso'); return 'O clube ganhou tempo e, no fim, um acordo bem menor.'; }
      abrirArco(v, c, 'atraso', 2, { valor: valor * 2 }); return `O clube perdeu na primeira instância: a condenação passou de ${fmt(valor * 2)}. Os credores olham para a bilheteria.`;
    },
    ignorar: c => { (c.arcos41 ??= {}).atraso = { fase: 2, ano: (ult(c)?.ano ?? 0) + 1 }; return 'O processo correu sem defesa: veio a condenação.'; }
  },
  {
    tipo: 'penhora', cabe: (_v, c) => arco(c, 'atraso')?.fase === 2 || c.divida > receita(c) * 2, peso: () => 6,
    montar: (v, c) => ({ titulo: 'A Justiça penhora a bilheteria', texto: `Um juiz mandou reter a renda dos jogos ${DO(c)} para pagar credores. Sem bilheteria, o mês fecha no vermelho.${anoV(v) >= 2021 && c.pais === 'BR' ? ' Desde 2021, a lei da SAF permite juntar as execuções num regime centralizado: um pedaço da receita por ano para todos os credores.' : ''}`,
      opcoes: [{ id: 'pagar', texto: 'Pagar a dívida executada', dica: 'Libera a renda; o caixa sangra.' }, ...(anoV(v) >= 2021 && c.pais === 'BR' ? [{ id: 'rce', texto: 'Pedir o Regime Centralizado de Execuções', dica: '20% da receita por anos para os credores; acabam as penhoras.' }] : []), { id: 'recorrer', texto: 'Recorrer', dica: 'Pode suspender; perdendo, piora.' }] }),
    resolver: (v, c, _s, o, r) => {
      const valor = arred(Number(arco(c, 'atraso')?.dados?.valor ?? receita(c) * 0.1));
      if (o === 'pagar') { c.caixa -= valor; caixaOuDivida(c); fecharArco(c, 'atraso'); return `Pagou ${fmt(valor)}: a renda dos jogos voltou para o clube.`; }
      if (o === 'rce') { fecharArco(c, 'atraso'); renda(v, c, 'rce', -receita(c) * 0.2, 6, 'Regime Centralizado de Execuções'); c.divida = arred(c.divida * 0.85); mexer(c, { reputacao: -2 }); return 'O regime centralizado foi aceito: 20% da receita por seis anos vão para os credores, sem penhoras no caminho.'; }
      if (deuCerto(r, 0.4)) return 'O recurso suspendeu a penhora. Por enquanto.';
      c.caixa -= arred(valor * 1.2); caixaOuDivida(c); mexer(c, { reputacao: -2 }); return `O recurso perdeu: a penhora levou ${fmt(arred(valor * 1.2))}.`;
    },
    ignorar: c => { c.caixa -= arred(receita(c) * 0.08); caixaOuDivida(c); return 'A penhora levou a renda de vários jogos.'; }
  },
  {
    tipo: 'recuperacao_judicial', cabe: (v, c) => c.divida > receita(c) * 2.5 && (c.pais !== 'BR' || anoV(v) >= 2021) && !arco(c, 'rj'), peso: () => 5,
    montar: (_v, c) => ({ titulo: 'Recuperação judicial?', texto: `Com ${fmt(c.divida)} de dívida, os advogados ${DO(c)} sugerem pedir recuperação judicial: os credores votam um plano, as cobranças param, a dívida encolhe — e o nome do clube vira manchete.`,
      opcoes: [{ id: 'pedir', texto: 'Pedir a recuperação judicial', dica: 'A dívida cai; a reputação e a folha congelam por anos.' }, { id: 'nao', texto: 'Seguir negociando um a um', dica: 'Sem estigma; sem alívio grande.' }] }),
    resolver: (v, c, _s, o) => {
      if (o === 'pedir') { c.divida = arred(c.divida * 0.6); abrirArco(v, c, 'rj', 1); renda(v, c, 'rj', -receita(c) * 0.08, 8, 'Plano de recuperação judicial'); mexer(c, { reputacao: -6, torcida: -2 }); return 'O plano foi aprovado pelos credores: 40% da dívida perdoada, o resto em oito anos. A manchete doeu.'; }
      return 'Os advogados seguiram negociando credor por credor.';
    },
    ignorar: () => 'O pedido de recuperação ficou na gaveta.'
  },
  /* ---------------------------------------------------------- estádio, Justiça Desportiva, segurança */
  {
    tipo: 'stjd_torcida', cabe: (v, c) => c.torcida > 40 || brigaDaOrganizada41(v, c), peso: (v, c) => (brigaDaOrganizada41(v, c) ? 8 : 1.5),
    montar: (v, c) => { const org = organizada(v, c); return { titulo: 'Punição no tribunal desportivo', texto: `Bombas e invasão no último jogo em casa: o tribunal desportivo tirou do ${c.nome} um mando de campo${org ? ` e cita membros da ${org}` : ''}.`,
      opcoes: [{ id: 'recorrer', texto: 'Recorrer da punição', dica: 'Pode reduzir; o tribunal não gosta de reincidência.' }, { id: 'aceitar', texto: 'Cumprir e jogar com portões fechados', dica: 'Perde uma bilheteria.' }, { id: 'identificar', texto: org ? `Identificar os culpados com a ${org}` : 'Identificar os culpados', dica: 'O tribunal vê com bons olhos; a organizada, não.' }] }; },
    resolver: (_v, c, _s, o, r) => {
      const bilheteria = arred(receita(c) * 0.015);
      if (o === 'recorrer') { if (deuCerto(r, 0.45)) return 'O recurso trocou a perda do mando por multa pequena.'; c.caixa -= bilheteria * 2; caixaOuDivida(c); return `Recurso negado e a pena dobrou: dois jogos sem torcida (${fmt(bilheteria * 2)} a menos).`; }
      if (o === 'aceitar') { c.caixa -= bilheteria; caixaOuDivida(c); mexer(c, { moral: -0.2 }); return `Um jogo em casa sem torcida: ${fmt(bilheteria)} a menos e um time sem empurrão.`; }
      mexer(c, { reputacao: 3, torcida: -3 }); return 'Os culpados foram identificados e proibidos de entrar no estádio. A organizada chamou a diretoria de traidora.';
    },
    ignorar: c => { c.caixa -= arred(receita(c) * 0.015); caixaOuDivida(c); return 'O clube nem recorreu: perdeu o mando.'; }
  },
  {
    tipo: 'estadio_interditado', cabe: (_v, c) => c.estadio <= 2, peso: () => 2,
    montar: (_v, c) => ({ titulo: 'O laudo dos bombeiros', texto: `A vistoria reprovou o estádio ${DO(c)}: saídas de emergência estreitas e a arquibancada de trás com rachaduras. Sem laudo, não há jogo com público.`,
      opcoes: [{ id: 'reformar', texto: 'Reformar já', dica: `Custa; o estádio volta melhor.` }, { id: 'alugar', texto: 'Jogar em outro estádio da região', dica: 'Aluguel e torcida longe de casa.' }, { id: 'recorrer', texto: 'Pedir prazo à prefeitura', dica: 'Pode dar; se não der, interdição.' }] }),
    resolver: (_v, c, _s, o, r) => {
      const custo = arred(receita(c) * 0.12);
      if (o === 'reformar') { c.caixa -= custo; caixaOuDivida(c); mexer(c, { torcida: 2 }); return `Reforma de ${fmt(custo)}: o estádio ganhou o laudo e a arquibancada nova.`; }
      if (o === 'alugar') { c.caixa -= arred(custo * 0.3); caixaOuDivida(c); mexer(c, { torcida: -3, moral: -0.3 }); return 'O time mandou os jogos em outra cidade: aluguel pago, arquibancada vazia.'; }
      if (deuCerto(r, 0.5)) return 'A prefeitura deu seis meses de prazo.';
      c.caixa -= arred(receita(c) * 0.04); caixaOuDivida(c); mexer(c, { torcida: -2 }); return 'O prazo foi negado: o estádio ficou interditado por meses.';
    },
    ignorar: c => { mexer(c, { torcida: -3 }); c.caixa -= arred(receita(c) * 0.04); caixaOuDivida(c); return 'Sem resposta ao laudo, o estádio foi interditado.'; }
  },
  {
    tipo: 'torcida_unica', cabe: (v, c) => c.pais === 'BR' && anoV(v) >= 2016 && c.torcida > 50, peso: () => 1.2,
    montar: (_v, c) => ({ titulo: 'Clássico com torcida única', texto: `Depois de mortes em brigas, o Ministério Público e a polícia querem o clássico ${DO(c)} só com a torcida da casa (em São Paulo, regra desde 2016).`,
      opcoes: [{ id: 'aceitar', texto: 'Aceitar a torcida única', dica: 'Mais segurança; menos festa e bilheteria visitante.' }, { id: 'contestar', texto: 'Contestar em público', dica: 'A torcida gosta; as autoridades, não.' }] }),
    resolver: (_v, c, _s, o) => {
      if (o === 'aceitar') { mexer(c, { reputacao: 2, torcida: -1 }); return 'Clássico com torcida única: arquibancada de um lado só, nenhuma ocorrência.'; }
      mexer(c, { torcida: 3, reputacao: -2 }); return 'A diretoria criticou a torcida única. A arquibancada aplaudiu; a promotoria anotou.';
    },
    ignorar: () => 'O clássico foi com torcida única. A diretoria não opinou.'
  },
  {
    tipo: 'organizada_exige', cabe: (v, c) => !!organizada(v, c), peso: () => 2.5,
    montar: (v, c) => { const org = organizada(v, c)!; return { titulo: `A ${org} quer mais`, texto: `Os líderes da ${org} pedem carga de ingressos para os jogos fora, ônibus pagos para a caravana e uma sala no estádio. Em troca, "a arquibancada fecha com a diretoria".`,
      opcoes: [{ id: 'ceder', texto: 'Ceder ingressos e ônibus', dica: 'Arquibancada aliada; risco de punição se houver briga.' }, { id: 'cadastro', texto: 'Ceder só com cadastro de cada integrante', dica: 'A lei pede; a organizada resiste.' }, { id: 'negar', texto: 'Negar', dica: 'Sem custo; espere protesto.' }] }; },
    resolver: (v, c, _s, o, r) => {
      const org = organizada(v, c) ?? 'organizada';
      if (o === 'ceder') { c.caixa -= arred(receita(c) * 0.004); mexer(c, { torcida: 4, moral: 0.2 }); if (r.chance(0.3)) { abrirArco(v, c, 'organizada_briga'); return `A ${org} lotou a caravana — e houve briga na volta. O caso vai ao tribunal.`; } return `A ${org} encheu o setor visitante: o time sentiu o apoio.`; }
      if (o === 'cadastro') { if (deuCerto(r, 0.5)) { mexer(c, { reputacao: 2, torcida: 1 }); return `A ${org} aceitou o cadastro, a contragosto. Ingressos com nome e documento.`; } mexer(c, { torcida: -2 }); return `A ${org} recusou o cadastro e saiu falando em "perseguição".`; }
      mexer(c, { torcida: -3 }); return `A ${org} ouviu o não e prometeu protesto no próximo jogo.`;
    },
    ignorar: c => { mexer(c, { torcida: -2 }); return 'Sem resposta: a organizada se sentiu ignorada.'; }
  },
  {
    tipo: 'racismo', cabe: (_v, c) => c.elenco.length > 0, peso: () => 1,
    montar: (_v, c) => { const j = [...c.elenco].sort((a, b) => a.id.localeCompare(b.id))[3] ?? c.elenco[0]; return { titulo: 'Racismo contra um jogador', texto: `${j.nome} foi alvo de ofensas racistas da arquibancada adversária. Ele quer que o clube faça alguma coisa — e o elenco também.`, jogadorId: j.id,
      opcoes: [{ id: 'justica', texto: 'Denunciar à polícia e ao tribunal desportivo', dica: 'Processo longo; o elenco e a sociedade veem quem o clube é.' }, { id: 'nota', texto: 'Nota de repúdio', dica: 'Correto e pouco.' }, { id: 'campanha', texto: 'Campanha antirracista com o jogador à frente', dica: 'Custa; marca o clube.' }] }; },
    resolver: (_v, c, _s, o) => {
      if (o === 'justica') { mexer(c, { moral: 0.6, reputacao: 3 }); return 'O clube levou o caso à polícia e ao tribunal: o adversário foi multado, e o elenco fechou com a diretoria.'; }
      if (o === 'campanha') { c.caixa -= arred(receita(c) * 0.003); caixaOuDivida(c); mexer(c, { moral: 0.5, reputacao: 4, torcida: 2 }); return 'A campanha rodou o país, com o jogador como rosto. O clube virou referência.'; }
      mexer(c, { moral: -0.2 }); return 'A nota saiu. O jogador esperava mais.';
    },
    ignorar: c => { mexer(c, { moral: -0.6, reputacao: -3 }); return 'O clube se calou. O jogador, não: deu entrevista dizendo que se sentiu sozinho.'; }
  },
  /* ---------------------------------------------------------- dinheiro novo */
  {
    tipo: 'naming_rights', cabe: (v, c) => c.estadio >= 3 && anoV(v) >= 2000 && !arco(c, 'renda:naming'), peso: () => 1.5,
    montar: (_v, c) => { const valor = arred(receita(c) * 0.06); return { titulo: 'O nome do estádio à venda', texto: `Uma empresa quer pôr a marca no estádio ${DO(c)}: ${fmt(valor)} por ano, por dez anos. A torcida chama o estádio pelo nome antigo há décadas.`, valor,
      opcoes: [{ id: 'vender', texto: 'Vender o nome por dez anos', dica: 'Receita certa; a velha guarda reclama.' }, { id: 'pedir', texto: 'Pedir mais', dica: 'Pode subir — ou a empresa ir para outro estádio.' }, { id: 'recusar', texto: 'Recusar: o nome é história', dica: 'A torcida agradece.' }] }; },
    resolver: (v, c, s, o, r) => {
      if (o === 'vender') { renda(v, c, 'naming', s.valor!, 10, 'Nome do estádio'); mexer(c, { torcida: -1 }); return `Contrato assinado: ${fmt(s.valor!)} por ano até ${anoV(v) + 9}.`; }
      if (o === 'pedir') { if (deuCerto(r, 0.45)) { renda(v, c, 'naming', s.valor! * 1.3, 10, 'Nome do estádio'); mexer(c, { torcida: -1 }); return `A empresa subiu para ${fmt(arred(s.valor! * 1.3))} por ano.`; } return 'A empresa foi para o estádio do rival.'; }
      mexer(c, { torcida: 2 }); return 'O nome fica. A velha guarda mandou faixa de agradecimento.';
    },
    ignorar: () => 'A proposta pelo nome do estádio caducou.'
  },
  {
    tipo: 'patrocinio_apostas', cabe: (v, c) => (c.pais === 'BR' ? anoV(v) >= 2019 : anoV(v) >= 2005) && !arco(c, 'renda:apostas'), peso: () => 2,
    montar: (v, c) => { const valor = arred(receita(c) * 0.08); return { titulo: 'Uma casa de apostas quer a camisa', texto: `Uma casa de apostas oferece ${fmt(valor)} por ano para estampar a marca na camisa ${DO(c)}${c.pais === 'BR' ? ` (as apostas esportivas foram autorizadas pela Lei 13.756/2018${anoV(v) < 2024 ? ', e a regulamentação ainda engatinha' : ''})` : ''}.`, valor,
      opcoes: [{ id: 'aceitar', texto: 'Aceitar por três anos', dica: 'Dinheiro grande; nem todo mundo acha bonito.' }, { id: 'recusar', texto: 'Recusar', dica: 'O nome agradece; o caixa, não.' }] }; },
    resolver: (v, c, s, o) => {
      if (o === 'aceitar') { renda(v, c, 'apostas', s.valor!, 3, 'Patrocínio de casa de apostas'); mexer(c, { reputacao: -1 }); return `A casa de apostas estampou a camisa: ${fmt(s.valor!)} por ano por três anos.`; }
      mexer(c, { reputacao: 2 }); return 'Recusado. Um colunista elogiou; o financeiro suspirou.';
    },
    ignorar: () => 'A casa de apostas fechou com o rival.'
  },
  {
    tipo: 'patrocinador_crise', cabe: (_v, c) => (c.comercial33?.contratos.length ?? 0) > 0 || !!arco(c, 'renda:apostas'), peso: () => 1.5,
    montar: (_v, c) => ({ titulo: 'O patrocinador no noticiário policial', texto: `A empresa que patrocina ${oClube(c.nome)} está sendo investigada por fraude. Os torcedores cobram a diretoria nas redes.`,
      opcoes: [{ id: 'romper', texto: 'Romper o contrato', dica: 'Perde a receita; a imagem fica limpa.' }, { id: 'manter', texto: 'Manter até a Justiça decidir', dica: 'Mantém o dinheiro; a imagem sofre.' }] }),
    resolver: (_v, c, _s, o) => {
      if (o === 'romper') { fecharArco(c, 'renda:apostas'); c.caixa -= arred(receita(c) * 0.02); caixaOuDivida(c); mexer(c, { reputacao: 3 }); return 'O clube rompeu e tirou a marca da camisa. O mercado elogiou a rapidez.'; }
      mexer(c, { reputacao: -3, torcida: -1 }); return 'O contrato segue. A cada nova notícia, o escudo aparece ao lado.';
    },
    ignorar: c => { mexer(c, { reputacao: -2 }); return 'A diretoria não se pronunciou sobre o patrocinador.'; }
  },
  {
    tipo: 'cota_tv', cabe: (v, c) => (c.pais !== 'BR' || anoV(v) >= 2011) && !arco(c, 'renda:tv') && (ult(c)?.divisao ?? 0) >= 3, peso: () => 1.5,
    montar: (v, c) => ({ titulo: 'Os direitos de TV', texto: c.pais === 'BR' ? (anoV(v) >= 2022 ? 'Os clubes se dividiram em blocos para vender os direitos de TV juntos. Entrar num bloco dá força na mesa; negociar sozinho dá liberdade.' : 'Desde o fim do Clube dos 13 (2011), cada clube negocia a própria TV. A emissora oferece um contrato de cinco anos.') : 'A liga renegocia os direitos de TV, e o clube pode puxar a divisão mais para os grandes ou para os pequenos.',
      opcoes: [{ id: 'bloco', texto: c.pais === 'BR' && anoV(v) >= 2022 ? 'Entrar no bloco' : 'Votar pela divisão mais igual', dica: 'Receita estável, sem grande salto.' }, { id: 'sozinho', texto: c.pais === 'BR' ? 'Negociar sozinho' : 'Votar pela divisão por audiência', dica: c.torcida >= 70 ? 'Clube de torcida grande ganha mais assim.' : 'Clube de torcida pequena perde assim.' }] }),
    resolver: (v, c, _s, o) => {
      if (o === 'bloco') { renda(v, c, 'tv', receita(c) * 0.03, 5, 'Direitos de TV (bloco)'); return 'O clube fechou com o bloco: um pouco mais de TV por ano, durante cinco anos.'; }
      const f = (c.torcida - 60) / 400; renda(v, c, 'tv', receita(c) * f, 5, 'Direitos de TV (negociação própria)');
      return f >= 0 ? 'Sozinho, o clube arrancou mais da emissora: a torcida grande vale audiência.' : 'Sozinho, o clube recebeu menos do que o bloco pagaria. A torcida não é tão grande assim.';
    },
    ignorar: () => 'O clube ficou com o que a liga decidiu.'
  },
  {
    tipo: 'socio_torcedor', cabe: (v, c) => anoV(v) >= 2004 && !arco(c, 'renda:socio') && c.torcida > 30, peso: () => 1.5,
    montar: (_v, c) => ({ titulo: 'Um programa de sócio-torcedor', texto: `O marketing quer lançar um sócio-torcedor ${DO(c)}: mensalidade com prioridade de ingresso e desconto. Exige site, sistema e catraca nova.`,
      opcoes: [{ id: 'lancar', texto: 'Lançar o programa', dica: 'Investimento agora; receita por anos, maior com torcida grande.' }, { id: 'depois', texto: 'Deixar para depois', dica: 'Sem custo.' }] }),
    resolver: (v, c, _s, o) => {
      if (o === 'depois') return 'O sócio-torcedor ficou para depois.';
      c.caixa -= arred(receita(c) * 0.02); caixaOuDivida(c);
      renda(v, c, 'socio', receita(c) * (0.01 + c.torcida / 2000), 8, 'Sócio-torcedor'); mexer(c, { torcida: 3 });
      return 'O sócio-torcedor foi lançado: fila no site no primeiro dia, receita todo mês.';
    },
    ignorar: () => 'O projeto de sócio-torcedor ficou parado.'
  },
  {
    tipo: 'estadio_municipal', cabe: (_v, c) => c.estadio <= 2, peso: () => 1,
    montar: (_v, c) => ({ titulo: 'A prefeitura oferece o estádio municipal', texto: `A prefeitura propõe ceder ao ${c.nome} o estádio municipal por trinta anos, em troca da manutenção e de jogos gratuitos para escolas.`,
      opcoes: [{ id: 'aceitar', texto: 'Aceitar a concessão', dica: 'Estádio melhor; manutenção por conta do clube.' }, { id: 'recusar', texto: 'Recusar', dica: 'Fica tudo como está.' }] }),
    resolver: (_v, c, _s, o) => {
      if (o === 'aceitar') { c.estadio = Math.min(5, c.estadio + 1); mexer(c, { torcida: 2 }); return 'Concessão assinada: o clube ganhou um estádio maior — e a conta da manutenção.'; }
      return 'A concessão foi recusada.';
    },
    ignorar: () => 'A prefeitura ofereceu o estádio a outro clube.'
  },
  /* ---------------------------------------------------------- elenco e base */
  {
    tipo: 'joia_assediada', cabe: (v, c) => c.juniores.some(j => j.potencial >= 82 && idadeJ(v, j) >= 15) && !arco(c, 'joia'), peso: () => 4,
    montar: (v, c) => { const j = [...c.juniores].filter(x => x.potencial >= 82).sort((a, b) => b.potencial - a.potencial)[0]; return { titulo: `${j.nome.split(' ')[0]}, a joia da base, está sendo assediado`, texto: `${j.nome}, ${idadeJ(v, j)} anos, potencial ${j.potencial}: um empresário promete à família uma vida na Europa. Transferência internacional de menor de 18 anos é proibida pela FIFA, mas um contrato fraco agora deixa a porta aberta depois.`, jogadorId: j.id,
      opcoes: [{ id: 'contrato', texto: 'Assinar o primeiro contrato profissional com multa alta', dica: 'Salário maior agora; ninguém leva de graça.' }, { id: 'subir', texto: 'Subir ao profissional já', dica: 'Pode explodir ou queimar cedo.' }, { id: 'deixar', texto: 'Deixar o empresário cuidar', dica: 'Sem custo; o risco de perder o garoto é grande.' }] }; },
    resolver: (v, c, s, o, r) => {
      const j = c.juniores.find(x => x.id === s.jogadorId); if (!j) return 'O garoto já não estava na base.';
      if (o === 'contrato') { j.salario = Math.round(j.salario * 3 / 1000) * 1000; abrirArco(v, c, 'joia', 1, { id: j.id }); mexer(c, { reputacao: 1 }); return `${j.nome} assinou até os 21, com multa alta. A família ficou; o empresário foi embora.`; }
      if (o === 'subir') { const i = c.juniores.indexOf(j); c.juniores.splice(i, 1); j.contratoAte = anoV(v) + 3; c.elenco.push(j); abrirArco(v, c, 'joia', 2, { id: j.id }); return `${j.nome} subiu ao profissional aos ${idadeJ(v, j)} anos. O estádio já canta o nome dele no aquecimento.`; }
      if (deuCerto(r, 0.35)) { abrirArco(v, c, 'joia', 1, { id: j.id }); return `${j.nome} decidiu ficar: "aqui é a minha casa".`; }
      c.juniores.splice(c.juniores.indexOf(j), 1); const formacao = arred(Math.pow(1.13, j.potencial - 50) * 40000); c.caixa += formacao; mexer(c, { torcida: -2 });
      return `${j.nome} foi embora com o empresário, para um clube europeu, assim que pôde. O clube recebeu só ${fmt(formacao)} pela formação.`;
    },
    ignorar: c => { const j = [...c.juniores].sort((a, b) => b.potencial - a.potencial)[0]; if (j) c.juniores.splice(c.juniores.indexOf(j), 1); return `Sem resposta, ${j?.nome ?? 'o garoto'} foi levado pelo empresário.`; }
  },
  {
    tipo: 'joia_estreia', cabe: (v, c) => !!arco(c, 'joia') && anoV(v) > (arco(c, 'joia')?.ano ?? 9999), peso: () => 6,
    montar: (_v, c) => { const id = String(arco(c, 'joia')!.dados?.id ?? ''); const j = c.elenco.find(x => x.id === id) ?? c.juniores.find(x => x.id === id); if (!j) { fecharArco(c, 'joia'); return undefined; } return { titulo: `A hora de ${j.nome.split(' ')[0]}`, texto: `${j.nome} (força ${j.forca}, potencial ${j.potencial}) é o assunto da cidade. O técnico quer dar minutos; um clube inglês já mandou olheiro.`, jogadorId: j.id,
      opcoes: [{ id: 'titular', texto: 'Bancar como titular', dica: 'Cresce mais rápido; a pressão é toda dele.' }, { id: 'aos_poucos', texto: 'Ir aos poucos', dica: 'Seguro; o olheiro inglês espera.' }, { id: 'vender', texto: 'Vender agora, no pico da expectativa', dica: 'Muito dinheiro; a torcida não perdoa.' }] }; },
    resolver: (v, c, s, o, r) => {
      const j = c.elenco.find(x => x.id === s.jogadorId) ?? c.juniores.find(x => x.id === s.jogadorId); fecharArco(c, 'joia'); if (!j) return 'O garoto já não estava no clube.';
      if (c.juniores.includes(j)) { c.juniores.splice(c.juniores.indexOf(j), 1); j.contratoAte = Math.max(j.contratoAte, anoV(v) + 3); c.elenco.push(j); }
      if (o === 'titular') { if (deuCerto(r, 0.6)) { j.forca = clamp(j.forca + 4, 30, j.potencial); mexer(c, { torcida: 4, moral: 0.3 }); return `${j.nome} agarrou a vaga: gol na estreia como titular. Um ídolo nasce.`; } j.forca = Math.max(30, j.forca - 2); return `${j.nome} sentiu a pressão: duas partidas ruins, vaias, banco.`; }
      if (o === 'aos_poucos') { j.forca = clamp(j.forca + 2, 30, j.potencial); return `${j.nome} entrou nos segundos tempos e cresceu sem holofote.`; }
      const valor = arred(Math.pow(1.13, j.potencial - 50) * 500000); venda(v, c, j, valor, 'um clube da Inglaterra'); mexer(c, { torcida: -5 });
      return `${j.nome} foi vendido à Inglaterra por ${fmt(valor)} antes de completar vinte jogos. A torcida chamou a diretoria de balcão de negócios.`;
    },
    ignorar: () => 'O garoto seguiu no banco, sem decisão.'
  },
  {
    tipo: 'vestiario_rachado', cabe: (_v, c) => (c.moral31 ?? 0) < 0 && !arco(c, 'racha'), peso: () => 3,
    montar: (_v, c) => ({ titulo: 'O vestiário rachou', texto: `Os mais velhos ${DO(c)} acham que o técnico protege os mais novos; os mais novos acham que os velhos não correm. Já teve discussão no treino.`,
      opcoes: [{ id: 'reuniao', texto: 'Reunião com os líderes do elenco', dica: 'Pode costurar a paz.' }, { id: 'tecnico', texto: 'Dar força ao técnico para resolver', dica: 'O técnico decide; alguém vai sair magoado.' }, { id: 'afastar', texto: 'Afastar o líder dos insatisfeitos', dica: 'Recado firme; um veterano a menos.' }] }),
    resolver: (v, c, _s, o, r) => {
      if (o === 'reuniao') { if (deuCerto(r, 0.55)) { mexer(c, { moral: 1 }); return 'A reunião foi longa e franca. O elenco saiu de mãos dadas para o treino.'; } abrirArco(v, c, 'racha'); return 'A reunião acabou em gritaria. O racha só cresceu.'; }
      if (o === 'tecnico') { mexer(c, { humor: 8, moral: 0.4 }); return 'O técnico ganhou carta branca e acertou as contas no vestiário.'; }
      const vet = [...c.elenco].filter(j => idadeJ(v, j) >= 30).sort((a, b) => b.forca - a.forca)[0]; if (vet) tirarDoElenco(c, vet); mexer(c, { moral: 0.8 }); return `${vet?.nome ?? 'O veterano'} foi afastado e saiu do clube. O grupo entendeu o recado.`;
    },
    ignorar: () => 'O racha ficou sem resposta.'
  },
  {
    tipo: 'motim', cabe: (_v, c) => !!arco(c, 'racha'), peso: () => 6,
    montar: (_v, c) => ({ titulo: 'Motim no elenco', texto: `Os jogadores ${DO(c)} se recusaram a treinar e mandaram um recado: ou sai o técnico, ou ninguém joga direito.`,
      opcoes: [{ id: 'demitir', texto: 'Demitir o técnico', dica: 'O elenco vence; a autoridade da diretoria perde.' }, { id: 'bancar', texto: 'Bancar o técnico e multar os líderes', dica: 'Autoridade; risco de o time "entregar".' }] }),
    resolver: (_v, c, _s, o, r) => {
      fecharArco(c, 'racha');
      if (o === 'demitir') { if (c.tecnico31) { c.caixa -= Math.round(c.tecnico31.salario * 0.5); c.tecnico31 = undefined; c.humorTecnico31 = undefined; caixaOuDivida(c); } mexer(c, { moral: 0.8, reputacao: -2 }); return 'O técnico caiu. O elenco voltou a treinar — e sabe agora quem manda.'; }
      if (deuCerto(r, 0.5)) { mexer(c, { moral: 0.5, reputacao: 2 }); return 'A diretoria bancou o técnico e multou os líderes. Depois de uma semana pesada, o time voltou a jogar.'; }
      mexer(c, { moral: -1.5 }); return 'A diretoria bancou o técnico, e o time passou a "entregar" jogos. Ninguém prova nada.';
    },
    ignorar: c => { mexer(c, { moral: -1.2 }); fecharArco(c, 'racha'); return 'O motim ficou sem resposta: o time jogou o resto do ano de má vontade.'; }
  },
  {
    tipo: 'saude_mental', cabe: (_v, c) => c.elenco.length > 0, peso: () => 1,
    montar: (_v, c) => { const j = [...c.elenco].sort((a, b) => b.forca - a.forca)[2] ?? c.elenco[0]; return { titulo: `${j.nome.split(' ')[0]} pede para parar um pouco`, texto: `${j.nome} procurou a diretoria: ansiedade, insônia, crise de pânico antes dos jogos. Quer se afastar algumas semanas e ter acompanhamento.`, jogadorId: j.id,
      opcoes: [{ id: 'apoiar', texto: 'Afastar com psicólogo e salário integral', dica: 'Ele volta inteiro; o time perde a peça por um tempo.' }, { id: 'jogar', texto: 'Pedir que siga jogando com apoio', dica: 'O time não perde a peça; o risco é dele piorar.' }] }; },
    resolver: (_v, c, s, o, r) => {
      const j = c.elenco.find(x => x.id === s.jogadorId); if (!j) return 'Ele já não estava no elenco.';
      if (o === 'apoiar') { mexer(c, { moral: 0.5, reputacao: 2 }); return `${j.nome} se afastou por um mês e voltou dizendo que o clube salvou a carreira dele.`; }
      if (deuCerto(r, 0.5)) return `${j.nome} seguiu jogando, com acompanhamento, e aguentou.`;
      j.forca = Math.max(30, j.forca - 4); mexer(c, { moral: -0.4 }); return `${j.nome} piorou e teve de parar de qualquer jeito — por mais tempo.`;
    },
    ignorar: c => { mexer(c, { moral: -0.3 }); return 'O pedido ficou sem resposta.'; }
  },
  {
    tipo: 'despedida_idolo', cabe: (v, c) => c.elenco.some(j => idadeJ(v, j) >= 35 && (c.chegada31?.[j.id] ?? anoDe(c.desde)) <= anoV(v) - 4), peso: () => 3,
    montar: (v, c) => { const j = c.elenco.find(x => idadeJ(v, x) >= 35 && (c.chegada31?.[x.id] ?? anoDe(c.desde)) <= anoV(v) - 4)!; return { titulo: `${j.nome.split(' ')[0]} pensa em parar`, texto: `${j.nome}, ${idadeJ(v, j)} anos, ídolo da casa, sente o corpo. Quer saber o que o clube pensa.`, jogadorId: j.id,
      opcoes: [{ id: 'despedida', texto: 'Jogo de despedida no estádio lotado', dica: 'Custa a festa; a torcida nunca esquece.' }, { id: 'renovar', texto: 'Renovar por mais um ano', dica: 'Ele fica feliz; o corpo não acompanha.' }, { id: 'cargo', texto: 'Oferecer um cargo no clube quando parar', dica: 'Ele vira dirigente, embaixador ou técnico da base.' }] }; },
    resolver: (v, c, s, o) => {
      const j = c.elenco.find(x => x.id === s.jogadorId); if (!j) return 'Ele já tinha saído.';
      if (o === 'despedida') { tirarDoElenco(c, j); c.caixa -= arred(receita(c) * 0.004); caixaOuDivida(c); mexer(c, { torcida: 5, moral: 0.3 }); return `Estádio lotado, filhos no gramado, volta olímpica sozinho: ${j.nome} se despediu como ídolo.`; }
      if (o === 'renovar') { j.contratoAte = anoV(v) + 1; j.forca = Math.max(30, j.forca - 3); mexer(c, { torcida: 2 }); return `${j.nome} renovou por mais um ano. Entra no fim dos jogos para a festa.`; }
      tirarDoElenco(c, j); mexer(c, { torcida: 3, reputacao: 2 }); return `${j.nome} pendurou as chuteiras e virou embaixador do clube.`;
    },
    ignorar: () => 'O ídolo decidiu sozinho: jogou mais um ano, sem homenagem.'
  },
  {
    tipo: 'proposta_milionaria', cabe: (v, c) => (anoV(v) >= 2016 && anoV(v) <= 2018) || anoV(v) >= 2023 ? c.elenco.some(j => idadeJ(v, j) >= 28 && j.forca >= 68) : false, peso: () => 2,
    montar: (v, c) => { const j = [...c.elenco].filter(x => idadeJ(v, x) >= 28 && x.forca >= 68).sort((a, b) => b.forca - a.forca)[0]; const de = anoV(v) <= 2018 ? 'um clube da China' : 'um clube da Arábia Saudita'; const valor = arred(Math.pow(1.13, j.forca - 50) * 400000 * 1.6); return { titulo: `${de.replace('um clube', 'Dinheiro')} por ${j.nome.split(' ')[0]}`, texto: `${CAP(de)} oferece ${fmt(valor)} por ${j.nome}, ${idadeJ(v, j)} anos, e um salário que nenhum clube daqui paga. Ele quer ir.`, jogadorId: j.id, valor,
      opcoes: [{ id: 'vender', texto: `Vender por ${fmt(valor)}`, dica: 'Caixa cheio; o time perde o melhor.' }, { id: 'segurar', texto: 'Segurar o jogador', dica: 'Ele fica contrariado.' }] }; },
    resolver: (v, c, s, o) => {
      const j = c.elenco.find(x => x.id === s.jogadorId); if (!j) return 'Ele já tinha saído.';
      if (o === 'vender') { venda(v, c, j, s.valor!, anoV(v) <= 2018 ? 'um clube da China' : 'um clube da Arábia Saudita'); mexer(c, { torcida: -2 }); return `${j.nome} foi embora por ${fmt(s.valor!)}.`; }
      j.forca = Math.max(30, j.forca - 3); mexer(c, { moral: -0.5 }); return `${j.nome} ficou, contrariado. O rendimento caiu.`;
    },
    ignorar: () => 'A proposta caducou; o jogador ficou chateado.'
  },
  {
    tipo: 'tecnico_estrangeiro', cabe: (v, c) => anoV(v) >= 2019 && (ult(c)?.divisao ?? 0) >= 4 && (!c.tecnico31 || c.tecnico31.nivel < 5), peso: () => 1.2,
    montar: (_v, c) => { const salario = arred((c.pais === 'BR' ? 12e6 : 20e6)); return { titulo: 'Um técnico europeu disponível', texto: `Um técnico português de nome, campeão na Europa, aceita conversar com ${oClube(c.nome)}. Pede ${fmt(salario)} por ano e a comissão inteira dele.`, valor: salario,
      opcoes: [{ id: 'contratar', texto: 'Contratar', dica: 'Técnico de ponta, salário de ponta.' }, { id: 'recusar', texto: 'Seguir com o de agora', dica: 'Sem custo.' }] }; },
    resolver: (v, c, s, o) => {
      if (o === 'recusar') return 'O técnico europeu foi para o rival.';
      const multa = c.tecnico31 ? Math.round(c.tecnico31.salario * 0.5) : 0; c.caixa -= multa + Math.round(s.valor! * 0.25); caixaOuDivida(c);
      c.tecnico31 = { nome: 'Rui Fonseca', estilo: 'ofensivo', nivel: 5, salario: s.valor!, desde: anoV(v) }; c.humorTecnico31 = 70; mexer(c, { torcida: 3 });
      return `Rui Fonseca chegou com seis auxiliares e uma apresentação de PowerPoint. A torcida lotou o aeroporto.`;
    },
    ignorar: () => 'O técnico europeu cansou de esperar.'
  },
  {
    tipo: 'futebol_feminino', cabe: (v, c) => anoV(v) >= 2019 && !arco(c, 'feminino'), peso: () => 1.5,
    montar: (_v, c) => ({ titulo: 'O time feminino', texto: `Desde 2019, a Conmebol e a CBF exigem time feminino de quem joga as competições principais. ${CAP(oClube(c.nome))} pode cumprir o mínimo ou investir de verdade.`,
      opcoes: [{ id: 'investir', texto: 'Investir: elenco, CT e salários', dica: 'Custa por anos; o clube vira referência.' }, { id: 'minimo', texto: 'Cumprir o mínimo', dica: 'Barato; ninguém se orgulha.' }] }),
    resolver: (v, c, _s, o) => {
      abrirArco(v, c, 'feminino');
      if (o === 'investir') { renda(v, c, 'feminino', -receita(c) * 0.015, 6, 'Futebol feminino'); mexer(c, { reputacao: 4, torcida: 2 }); return 'O time feminino ganhou estrutura de verdade: estádio cheio na final, recorde de público.'; }
      return 'O time feminino existe no papel e num campo emprestado.';
    },
    ignorar: () => 'O time feminino ficou no mínimo.'
  },
  {
    tipo: 'alojamento_base', cabe: (v, c) => anoV(v) >= 2019 && c.base <= 3 && !arco(c, 'alojamento'), peso: () => 1.5,
    montar: (_v, c) => ({ titulo: 'A fiscalização do alojamento da base', texto: `O Ministério Público vistoriou o alojamento dos garotos ${DO(c)}: fiação velha, extintores vencidos, quartos lotados. Quer um termo de ajuste com prazo.`,
      opcoes: [{ id: 'reformar', texto: 'Reformar e assinar o termo', dica: 'Custa; os garotos dormem seguros.' }, { id: 'prazo', texto: 'Pedir prazo maior', dica: 'Economiza agora; o risco fica.' }] }),
    resolver: (v, c, _s, o, r) => {
      abrirArco(v, c, 'alojamento');
      if (o === 'reformar') { c.caixa -= arred(receita(c) * 0.02); caixaOuDivida(c); mexer(c, { reputacao: 2 }); return 'O alojamento foi reformado e aprovado na segunda vistoria.'; }
      if (deuCerto(r, 0.7)) return 'O prazo foi concedido. A reforma fica para o ano que vem.';
      c.base = Math.max(1, c.base - 1); mexer(c, { reputacao: -5 }); return 'O alojamento foi interditado: os garotos voltaram para casa, e a base perdeu um ano.';
    },
    ignorar: c => { mexer(c, { reputacao: -2 }); return 'O termo ficou sem resposta; o Ministério Público multou.'; }
  },
  /* ---------------------------------------------------------- ética e escândalo */
  {
    tipo: 'comissao_por_fora', cabe: (_v, c) => c.elenco.length > 0 && !arco(c, 'comissao'), peso: () => 1.5,
    montar: (_v, c) => ({ titulo: 'O empresário propõe um "agrado"', texto: `Num jantar, um empresário propõe que a próxima venda ${DO(c)} saia por um valor menor no papel — e que a diferença seja dividida "entre amigos".`,
      opcoes: [{ id: 'recusar', texto: 'Recusar e encerrar o jantar', dica: 'Limpo; o empresário leva os jogadores dele para outro clube.' }, { id: 'aceitar', texto: 'Aceitar', dica: 'Dinheiro no bolso; um dia isso aparece.' }, { id: 'denunciar', texto: 'Denunciar à polícia', dica: 'Correto; o mercado vai olhar torto.' }] }),
    resolver: (v, c, _s, o) => {
      if (o === 'aceitar') { const x = arred(receita(c) * 0.01); v.financas.conta += Math.round(doClubeParaVida(x, paisDaVida(v))); abrirArco(v, c, 'comissao', 1, { valor: x }); return `Você ficou com ${fmt(x)} por fora. Ninguém viu — por enquanto.`; }
      if (o === 'denunciar') { mexer(c, { reputacao: 4 }); return 'A denúncia virou operação policial. O clube saiu de herói; alguns empresários pararam de ligar.'; }
      mexer(c, { reputacao: 1 }); return 'Você levantou da mesa. O empresário sorriu e pagou a conta.';
    },
    ignorar: () => 'Você não respondeu ao empresário.'
  },
  {
    tipo: 'escandalo_comissao', cabe: (v, c) => !!arco(c, 'comissao') && anoV(v) > (arco(c, 'comissao')?.ano ?? 9999), peso: (_v) => 5,
    montar: (_v, c) => ({ titulo: 'A comissão por fora veio à tona', texto: `Uma reportagem mostrou mensagens do empresário falando do "acerto" com a diretoria ${DO(c)}. A polícia abriu inquérito.`,
      opcoes: [{ id: 'negar', texto: 'Negar tudo', dica: 'Pode colar; se cair, cai feio.' }, { id: 'devolver', texto: 'Devolver o dinheiro e pedir desculpas', dica: 'O estrago diminui; a culpa fica registrada.' }] }),
    resolver: (v, c, _s, o, r) => {
      const x = Number(arco(c, 'comissao')?.dados?.valor ?? 0); fecharArco(c, 'comissao');
      if (o === 'devolver') { v.financas.conta -= Math.round(doClubeParaVida(x, paisDaVida(v))); mexer(c, { reputacao: -5, torcida: -3 }); escrever(v, { texto: `Devolveu ${fmt(x)} da comissão por fora e pediu desculpas em público. O inquérito segue.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); return 'Você devolveu o dinheiro e pediu desculpas. O nome do clube sangrou, mas parou de sangrar.'; }
      if (deuCerto(r, 0.4)) { mexer(c, { reputacao: -2 }); return 'Você negou, e as provas não fecharam. O caso esfriou.'; }
      mexer(c, { reputacao: -10, torcida: -6 }); escrever(v, { texto: 'Indiciado no inquérito da comissão por fora na venda de um jogador.', relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
      return 'Você negou, e apareceu o comprovante. Indiciado. O conselho e a torcida pedem a sua saída.';
    },
    ignorar: c => { mexer(c, { reputacao: -6 }); fecharArco(c, 'comissao'); return 'O silêncio sobre a comissão foi lido como confissão.'; }
  },
  {
    tipo: 'investigacao_apostas', cabe: (v, c) => anoV(v) >= 2005 && c.elenco.length > 0, peso: () => 0.8,
    montar: (_v, c) => { const j = [...c.elenco].sort((a, b) => a.forca - b.forca)[4] ?? c.elenco[0]; return { titulo: 'Um jogador investigado por apostas', texto: `A polícia investiga um esquema de manipulação de resultados para apostas, e ${j.nome} aparece em mensagens combinando um cartão amarelo.`, jogadorId: j.id,
      opcoes: [{ id: 'afastar', texto: 'Afastar até a investigação acabar', dica: 'Prudente; ele perde ritmo, o clube fica protegido.' }, { id: 'rescindir', texto: 'Rescindir por justa causa', dica: 'Duro; se ele for inocente, processa.' }, { id: 'defender', texto: 'Defender o jogador', dica: 'Leal; se for culpado, o clube afunda junto.' }] }; },
    resolver: (_v, c, s, o, r) => {
      const j = c.elenco.find(x => x.id === s.jogadorId); if (!j) return 'Ele já não estava no elenco.';
      const culpado = r.chance(0.6);
      if (o === 'afastar') { j.forca = Math.max(30, j.forca - 2); mexer(c, { reputacao: 1 }); return culpado ? `${j.nome} foi denunciado; o clube já tinha se protegido.` : `${j.nome} foi inocentado e voltou a treinar.`; }
      if (o === 'rescindir') { tirarDoElenco(c, j); if (culpado) { mexer(c, { reputacao: 3 }); return `${j.nome} foi denunciado e banido pelo tribunal desportivo. A rescisão foi certeira.`; } c.caixa -= arred(j.salario * 2); caixaOuDivida(c); return `${j.nome} foi inocentado e ganhou a ação contra o clube: ${fmt(arred(j.salario * 2))}.`; }
      if (culpado) { tirarDoElenco(c, j); mexer(c, { reputacao: -6 }); return `${j.nome} era culpado. A defesa pública do clube virou meme.`; }
      mexer(c, { moral: 0.5 }); return `${j.nome} foi inocentado. O elenco lembrou quem ficou do lado dele.`;
    },
    ignorar: c => { mexer(c, { reputacao: -2 }); return 'O clube não se manifestou sobre a investigação.'; }
  },
  {
    tipo: 'vazamento', cabe: (_v, c) => c.historico.length > 1, peso: () => 1,
    montar: (_v, c) => ({ titulo: 'Documento interno vazou', texto: `A planilha de salários ${DO(c)} foi parar num site esportivo. Os que ganham menos descobriram quanto ganham os que ganham mais.`,
      opcoes: [{ id: 'investigar', texto: 'Caçar quem vazou', dica: 'Pode achar; pode virar caça às bruxas.' }, { id: 'transparencia', texto: 'Assumir e publicar o orçamento', dica: 'Transparência; os rivais leem também.' }, { id: 'silencio', texto: 'Não comentar', dica: 'Passa — ou não.' }] }),
    resolver: (_v, c, _s, o, r) => {
      if (o === 'investigar') { if (deuCerto(r, 0.4)) { mexer(c, { moral: 0.2 }); return 'Acharam o funcionário que vazou. Demitido; o assunto morreu.'; } mexer(c, { moral: -0.4 }); return 'A caça ao vazador desconfiou de todo mundo. O clima piorou.'; }
      if (o === 'transparencia') { mexer(c, { reputacao: 3, moral: -0.1 }); return 'O clube publicou o orçamento inteiro. Elogio da imprensa, constrangimento no vestiário.'; }
      mexer(c, { moral: -0.3 }); return 'O silêncio deixou a conversa rolar no vestiário.';
    },
    ignorar: c => { mexer(c, { moral: -0.3 }); return 'O vazamento ficou sem resposta.'; }
  },
  {
    tipo: 'obra_superfaturada', cabe: (_v, c) => !!c.obra, peso: () => 2,
    montar: (_v, c) => ({ titulo: 'Denúncia de superfaturamento', texto: `Um conselheiro ${DO(c)} diz que a obra ${c.obra?.qual === 'estadio' ? 'do estádio' : c.obra?.qual === 'ct' ? 'do CT' : 'da base'} está superfaturada: a construtora é de um amigo de diretor.`,
      opcoes: [{ id: 'auditoria', texto: 'Contratar auditoria independente', dica: 'Custa; a verdade aparece.' }, { id: 'rebater', texto: 'Rebater a denúncia', dica: 'Se for verdade, piora.' }] }),
    resolver: (_v, c, _s, o, r) => {
      if (o === 'auditoria') { c.caixa -= arred(receita(c) * 0.004); caixaOuDivida(c); if (r.chance(0.4)) { c.caixa += arred(receita(c) * 0.03); mexer(c, { reputacao: 3 }); return 'A auditoria achou sobrepreço: o contrato foi revisto e o clube recuperou dinheiro.'; } mexer(c, { reputacao: 2 }); return 'A auditoria não achou nada. A denúncia morreu.'; }
      if (r.chance(0.4)) { mexer(c, { reputacao: -5 }); return 'A denúncia era verdadeira, e a defesa da diretoria envelheceu mal.'; }
      return 'A denúncia não se sustentou.';
    },
    ignorar: c => { mexer(c, { reputacao: -2 }); return 'A denúncia ficou sem resposta.'; }
  },
  /* ---------------------------------------------------------- o conselho (só o presidente eleito) */
  {
    tipo: 'conselho_orcamento', cabe: (_v, c) => presidente(c) && c.historico.length > 0, peso: (_v, c) => ((ult(c)?.receita ?? 0) < (ult(c)?.despesa ?? 0) ? 4 : 1.5),
    montar: (_v, c) => ({ titulo: 'O conselho quer cortar o orçamento', texto: `O conselho deliberativo ${DO(c)} só aprova o orçamento do ano com corte de 10% nas despesas. A oposição já fala em "gestão temerária".`,
      opcoes: [{ id: 'folha', texto: 'Cortar na folha', dica: 'Vende ou dispensa; o time enfraquece.' }, { id: 'base', texto: 'Cortar na base e no social', dica: 'O futuro paga.' }, { id: 'negociar', texto: 'Negociar no voto, conselheiro por conselheiro', dica: 'Pode passar sem corte; custa favores.' }] }),
    resolver: (_v, c, _s, o, r) => {
      if (o === 'folha') { const caro = [...c.elenco].sort((a, b) => b.salario - a.salario)[0]; if (caro && c.elenco.length > 20) tirarDoElenco(c, caro); mexer(c, { moral: -0.3, reputacao: 2 }); return `O orçamento passou com o corte: ${caro?.nome ?? 'o salário mais alto'} saiu da folha.`; }
      if (o === 'base') { c.investimentoBase = 0; mexer(c, { reputacao: 1 }); return 'O orçamento passou: a base ficou com o mínimo.'; }
      if (deuCerto(r, 0.5)) return 'O orçamento passou sem corte, por quatro votos.';
      c.investimentoBase = 0; mexer(c, { reputacao: -2 }); return 'Faltaram votos: o conselho impôs o corte na base e registrou a derrota da diretoria.';
    },
    ignorar: c => { c.investimentoBase = 0; return 'Sem negociação, o conselho cortou a base por conta própria.'; }
  },
  {
    tipo: 'oposicao_comissao', cabe: (_v, c) => presidente(c) && c.historico.length > 0, peso: () => 1.5,
    montar: (_v, c) => ({ titulo: 'A oposição pede uma comissão de investigação', texto: `A oposição ${DO(c)} quer uma comissão do conselho para examinar os contratos da sua gestão. Os jornais esportivos acompanham.`,
      opcoes: [{ id: 'abrir', texto: 'Abrir os livros', dica: 'Transparência; tudo o que houver aparece.' }, { id: 'barrar', texto: 'Barrar no voto', dica: 'Fecha a porta; a suspeita fica no ar.' }] }),
    resolver: (_v, c, _s, o, r) => {
      if (o === 'abrir') { if (arco(c, 'comissao') || r.chance(0.15)) { mexer(c, { reputacao: -6 }); return 'A comissão achou pagamentos sem contrato. A oposição pede impeachment.'; } mexer(c, { reputacao: 4 }); return 'A comissão não achou nada. A oposição perdeu o discurso.'; }
      mexer(c, { reputacao: -2 }); return 'A maioria barrou a comissão. "Quem não deve não teme", repetiu a oposição.';
    },
    ignorar: c => { mexer(c, { reputacao: -2 }); return 'O pedido da oposição ficou sem resposta.'; }
  }
];

registrarModelos31(MODELOS41);

/** As rendas e custos que duram anos (o painel mostra; o fim do ano aplica em `financas41`). */
/** VIDA 41: a organizada desta vida, do mesmo clube, brigou neste ano ou no anterior (o STJD chama o clube). */
function brigaDaOrganizada41(v: Vida, c: Clube20): boolean {
  const t = v.torcida40;
  if (!t || t.saiu !== undefined || t.clube !== c.nome) return false;
  const a = anoV(v);
  return (t.t41?.marcas ?? []).some(m => (m.tipo === 'grupo_banido' || m.tipo === 'indenizacao' || m.tipo === 'detido' || m.tipo === 'afastado') && m.ano >= a - 1);
}
export function rendasDoClube41(c: Clube20, ano: number): { chave: string; rotulo: string; valor: number; ate: number }[] {
  return Object.entries(c.arcos41 ?? {}).filter(([k, a]) => k.startsWith('renda:') && Number(a.dados?.ate ?? 0) >= ano).map(([k, a]) => ({ chave: k, rotulo: String(a.dados?.rotulo ?? k), valor: Number(a.dados?.valor ?? 0), ate: Number(a.dados?.ate ?? 0) }));
}
export const quemManda41 = quemManda31;
