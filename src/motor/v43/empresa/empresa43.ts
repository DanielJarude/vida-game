/**
 * VIDA 43 · O ANO DA EMPRESA (modelo Temporada + Grupo + Escada): o negócio de dono e cada empresa do patrimônio em
 * que você manda (dono ou sócio) ganham cinco marcos por ano, cada um com uma decisão —
 *
 *   fevereiro  o plano do ano (divulgar, melhorar o que se entrega, segurar o caixa)
 *   abril      a gente (o pedido de aumento, a proposta do concorrente, o erro com o cliente; sem ninguém, o primeiro)
 *   junho      a fiscalização (a vigilância sanitária, o fiscal do trabalho, a Receita)
 *   agosto     a oportunidade (o cliente grande, o aplicativo, o ponto ao lado, a feira do setor)
 *   novembro   a alta do ano (o Natal; a Black Friday desde 2010)
 *
 * O efeito é imediato no que o motor do negócio já lê (o movimento, a reputação, o caixa, a qualidade): a conta do ano
 * sente. O que ficou sem decisão se resolve antes de o ano contar, pelo caminho mais comum. A gente da empresa tem nome
 * (o contador, o fornecedor, o gerente do banco, o braço direito — no negócio, a pessoa de verdade da equipe). A escada:
 * do MEI à grande empresa, pelo faturamento; as regras da época (a inflação antes do Real, o Simples, o MEI, a reforma
 * trabalhista, o Pix).
 */
import { TIPOS_ECO74 } from '../../dados/eco74';
import type { Empresa, Negocio, Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever } from '../../nucleo';
import { dinheiro, dinheiroPorExtenso } from '../../texto';
import { habilidade } from '../../sistemas/frentes';
import { contaDeContratar55, contratarFuncionario, donoIntegral, negocioAberto, pagarPeloCaixa, tetoDoMovimento } from '../../sistemas/negocio';
import { paisDaVida } from '../../mundo/vida';
import { anoTemporada42, mudar, pessoa42 } from '../../v42/comum42';
import type { Pessoa42 } from '../../v42/tipos42';
import type { Emp43, Marco43 } from '../tipos43';
import { vagas53 } from '../../v53/vagas53';
import { c43De, marca43 } from '../comum43';

/* ------------------------------------------------------------------ as empresas em que se manda */

export type Alvo43 = { chave: string; nome: string; n?: Negocio; e?: Empresa };

export function empresasAtivas43(v: Vida): Alvo43[] {
  const out: Alvo43[] = [];
  const n = negocioAberto(v);
  if (n && !n.passivo && !n.ficouEm) out.push({ chave: `neg:${n.tInicio}`, nome: n.nome, n });
  for (const e of v.financas.empresas ?? []) if (e.papel !== 'investidor' && e.estado !== 'encerrada' && e.estado !== 'abrindo') out.push({ chave: `emp:${e.id}`, nome: e.nome, e });
  return out;
}

export const alvo43 = (v: Vida, chave: string) => empresasAtivas43(v).find(a => a.chave === chave);

/** A régua do dinheiro da empresa (o que ela fatura num ano; no começo, o que se pôs). */
export function baseDoDinheiro43(a: Alvo43): number {
  if (a.n) return Math.max(a.n.faturamentoAno ?? 0, a.n.capital, 20000);
  const e = a.e!;
  return Math.max(e.ultimo?.receita ?? 0, e.investido * 0.4, 50000);
}
export const faturamento43 = (a: Alvo43) => (a.n ? a.n.faturamentoAno ?? 0 : a.e!.ultimo?.receita ?? 0);

/* ------------------------------------------------------------------ o estado */

function genteInicial43(v: Vida, a: Alvo43): Pessoa42[] {
  const s = a.chave.replace(/[^a-z0-9]/gi, '_');
  const g = [
    pessoa42(v, `emp43_${s}_cont`, 'o contador', 52, undefined, 'cuidadoso'),
    pessoa42(v, `emp43_${s}_forn`, 'o fornecedor principal', 48),
    pessoa42(v, `emp43_${s}_banco`, 'o gerente do banco', 40)
  ];
  if (a.e && a.e.equipe >= 2) g.push(pessoa42(v, `emp43_${s}_braco`, 'o braço direito', 38, undefined, 'de confiança'));
  return g;
}

/** O braço direito: no negócio, a pessoa mais antiga da equipe (gente de verdade); na empresa, o gerente com nome. */
export function bracoDireito43(v: Vida, a: Alvo43, x: Emp43): { nome: string; id: string; real?: string } | undefined {
  if (a.n) {
    const f = [...(a.n.equipe ?? [])].sort((p, q) => p.tInicio - q.tInicio).find(y => v.pessoas[y.pessoaId]?.vivo);
    return f ? { nome: v.pessoas[f.pessoaId].nome, id: `pes:${f.pessoaId}`, real: f.pessoaId } : undefined;
  }
  const b = x.gente.find(p => p.papel === 'o braço direito' && p.saiu === undefined);
  return b ? { nome: b.nome, id: b.id } : undefined;
}

export function emp43De(v: Vida, chave: string, ano = anoTemporada42(v)): Emp43 | undefined {
  const a = alvo43(v, chave);
  if (!a) return undefined;
  const c = c43De(v);
  let x = c.emp[chave];
  if (!x) x = c.emp[chave] = { chave, nome: a.nome, ano: 0, marcos: [], gente: genteInicial43(v, a), feitas: {}, livro: [] };
  x.nome = a.nome;
  if (a.e && a.e.equipe >= 2 && !x.gente.some(p => p.papel === 'o braço direito')) x.gente.push(pessoa42(v, `emp43_${chave.replace(/[^a-z0-9]/gi, '_')}_braco`, 'o braço direito', 38, undefined, 'de confiança'));
  if (x.ano !== ano) { x.ano = ano; x.marcos = marcosDoAno43(v, a, x, ano); }
  return x;
}

/* ------------------------------------------------------------------ os marcos */

/**
 * VIDA 57 · fase 5: o verbo do ramo nos marcos do ano (o restaurante troca o cardápio; a loja faz a compra da estação).
 * Preenchido por `v57/empresa/marcos57` ao carregar; vazio, os marcos falam como antes.
 */
export const RAMO_NOS_MARCOS43: { titulo?: (a: Alvo43, tipo: string) => string | undefined; intro?: (a: Alvo43, tipo: string, ano: number, br: boolean) => string | undefined } = {};

const comida = (a: Alvo43) => /lanchonete|restaurante|padaria|bar|cozinha|doce|bolo|pizza|marmita|food|buffet|sorvete|açaí|cafe|café|hotel|pousada/i.test(`${a.n?.tipo ?? a.e?.tipo ?? ''} ${a.nome}`);

export function marcosDoAno43(v: Vida, a: Alvo43, x: Emp43, ano: number): Marco43[] {
  // VIDA 74: quem tem ecossistema próprio vive as situações do seu ramo, não os cinco marcos de qualquer empresa.
  if (TIPOS_ECO74.has(String(a.n?.tipo ?? a.e?.tipo))) return [];
  const braco = bracoDireito43(v, a, x);
  // VIDA 53 (0.3): o plano do ano e o fim de ano ficam; a gente, o fiscal e a oportunidade saem de bancos com memória
  // (o mesmo assunto espera uns anos para voltar).
  const id = (x: string) => x;
  const gente = braco ? vagas53(v, `emp53_gente_${a.chave}`, ['gente_aumento', 'gente_proposta', 'gente_erro'], id, ano, 1, 2)[0] : 'gente_primeiro';
  const equipe = a.n ? (a.n.equipe?.length ?? 0) : a.e!.equipe;
  const fiscais = [...(comida(a) ? ['fiscal_sanitaria'] : []), ...(equipe >= 2 ? ['fiscal_trabalho'] : []), 'fiscal_receita'];
  const fiscal = vagas53(v, `emp53_fiscal_${a.chave}`, fiscais, id, ano, 1, 2)[0];
  const ops = ['op_cliente', 'op_ponto', 'op_feira', ...(ano >= 2012 ? ['op_app'] : [])];
  const p = (id: string, mes: number, tipo: string, titulo: string, peso: 1 | 2 | 3): Marco43 => ({ id: `${a.chave}_${ano}_${id}`, mes, tipo, titulo, peso });
  return [
    p('plano', 2, 'plano', RAMO_NOS_MARCOS43.titulo?.(a, 'plano') ?? 'O plano do ano', 1),
    p('gente', 4, gente, gente === 'gente_primeiro' ? 'Dar conta sozinho?' : gente === 'gente_aumento' ? 'O pedido de aumento' : gente === 'gente_proposta' ? 'A proposta do concorrente' : 'O erro com o cliente', 2),
    p('fiscal', 6, fiscal, fiscal === 'fiscal_sanitaria' ? 'A vigilância sanitária' : fiscal === 'fiscal_trabalho' ? 'O fiscal do trabalho' : 'A Receita bate à porta', 1),
    p('op', 8, vagas53(v, `emp53_op_${a.chave}`, ops, id, ano, 1, 3)[0], 'A oportunidade', 2),
    p('alta', 11, 'alta', RAMO_NOS_MARCOS43.titulo?.(a, 'alta') ?? (ano >= 2010 && paisDaVida(v) === 'BR' ? 'A Black Friday e o Natal' : 'O fim de ano'), 3)
  ];
}

/** O efeito de uma decisão: o movimento, a reputação, a qualidade, o caixa (% do faturamento), a gente. */
interface Ef { mov?: number; rep?: number; qual?: number; caixa?: number; rel?: number; sai?: boolean; contrata?: boolean; estresse?: number }
export interface EscolhaMarco43 { id: string; rotulo: string; sobre: string; media: number; variancia: number; bom: Ef; medio: Ef; ruim: Ef; t: [string, string, string]; padrao?: boolean }

export function introDoMarco43(v: Vida, a: Alvo43, x: Emp43, m: Marco43): string {
  const b = bracoDireito43(v, a, x)?.nome ?? 'alguém da equipe';
  const ano = x.ano;
  const doRamo = RAMO_NOS_MARCOS43.intro?.(a, m.tipo, ano, paisDaVida(v) === 'BR');
  if (doRamo) return doRamo;
  switch (m.tipo) {
    case 'plano': return `Começo de ano em ${a.nome}: onde pôr o pouco que sobra?`;
    case 'gente_primeiro': return `${a.n && contaDeContratar55(v, a.n).sobra < 0 ? `${a.nome} já cansa uma pessoa só, mas ainda não paga um salário` : `${a.nome} cresceu além do que uma pessoa dá conta`}: você abre, atende, fecha e faz as contas de madrugada.${a.n ? ` Contratar tem preço: ${contaDeContratar55(v, a.n).texto.replace(/^Com/, 'com')}` : ''}`;
    case 'gente_aumento': return `${b} pediu uma conversa: quer aumento. Está com você desde o começo — e sabe disso.`;
    case 'gente_proposta': return `O concorrente da rua ofereceu mais para ${b}. Ainda não aceitou: veio perguntar se você cobre.`;
    case 'gente_erro': return `${b} errou feio com um cliente antigo: a reclamação foi parar nas redes${ano < 2008 ? ' — no caso, no jornal do bairro' : ''}.`;
    case 'fiscal_sanitaria': return 'A vigilância sanitária chegou sem avisar: a cozinha, a validade, o lixo, o alvará.';
    case 'fiscal_trabalho': return `O fiscal do trabalho quer ver as carteiras${ano >= 2014 ? ' e o eSocial' : ''}, o ponto e as horas extras.`;
    case 'fiscal_receita': return ano >= 2007 && paisDaVida(v) === 'BR' ? 'A Receita cruzou os números do Simples com as vendas no cartão: há uma diferença para explicar.' : 'A Receita pediu os livros dos últimos cinco anos.';
    case 'op_cliente': return 'Um cliente grande quer fechar contrato: muito volume, preço apertado, pagamento em noventa dias.';
    case 'op_app': return `Um aplicativo ${comida(a) ? 'de entrega' : 'de vendas'} quer ${a.nome} na plataforma: alcance enorme, comissão de até um quarto do que se vende.`;
    case 'op_ponto': return 'O ponto ao lado ficou vago. O dono do imóvel ligou primeiro para você.';
    case 'op_feira': return 'A feira do setor, na capital: estande caro, gente que compra no atacado.';
    case 'alta': return ano >= 2010 && paisDaVida(v) === 'BR' ? 'A Black Friday e o Natal vêm aí: o mês que paga o ano — ou que encalha o estoque.' : 'O fim de ano: o mês que paga o ano — ou que encalha o estoque.';
  }
  return '';
}

export function escolhasDoMarco43(m: Marco43): EscolhaMarco43[] {
  switch (m.tipo) {
    case 'plano': return [
      { id: 'divulgar', rotulo: 'Divulgar: anúncio, panfleto, redes', sobre: 'Mais gente conhece; nem toda vem.', media: 0.3, variancia: 1, bom: { mov: 6, caixa: -2 }, medio: { mov: 2, caixa: -2 }, ruim: { caixa: -2 }, t: ['A divulgação trouxe gente nova — e ela voltou.', 'A divulgação trouxe alguns rostos novos.', 'A divulgação passou em branco.'] },
      { id: 'qualidade', rotulo: 'Melhorar o que se entrega', sobre: 'Quem vem, volta e indica. Devagar.', media: 0.4, variancia: 0.6, bom: { rep: 5, qual: 5, caixa: -1.5 }, medio: { rep: 2, qual: 3, caixa: -1.5 }, ruim: { qual: 1, caixa: -1.5 }, t: ['A melhora apareceu: cliente elogiando sem ninguém pedir.', 'Melhorou; poucos repararam ainda.', 'Gastou-se, e quase ninguém notou.'] },
      { id: 'segurar', rotulo: 'Segurar o caixa', sobre: 'Nenhum risco. Nenhum passo.', media: 0.2, variancia: 0.3, bom: { caixa: 1 }, medio: {}, ruim: { mov: -2 }, t: ['O caixa respirou o ano inteiro.', 'Um ano sem novidade.', 'Parado, o movimento esfriou.'], padrao: true }
    ];
    case 'gente_primeiro': return [
      { id: 'contratar', rotulo: 'Contratar a primeira pessoa', sobre: 'Mais custo por mês; mais horas de vida.', media: 0.4, variancia: 0.6, bom: { mov: 3, contrata: true, estresse: -6 }, medio: { mov: 1, contrata: true, estresse: -4 }, ruim: { contrata: true, estresse: -2 }, t: ['A primeira contratação deu certo de cara.', 'A pessoa nova ainda está aprendendo.', 'A pessoa nova demorou a pegar o jeito.'] },
      { id: 'familia', rotulo: 'Pedir ajuda à família', sobre: 'Barato; mistura casa e trabalho.', media: 0.2, variancia: 0.8, bom: { mov: 2, estresse: -3 }, medio: { mov: 1 }, ruim: { estresse: 3 }, t: ['A família segurou as pontas nos dias de pico.', 'A ajuda veio — quando dava.', 'A ajuda virou briga de família no balcão.'] },
      { id: 'sozinho', rotulo: 'Seguir sozinho mais um ano', sobre: 'O corpo cobra.', media: 0, variancia: 0.4, bom: {}, medio: { estresse: 5 }, ruim: { mov: -2, estresse: 8 }, t: ['Você deu conta — por pouco.', 'Mais um ano de madrugadas.', 'Um dia você não abriu: o corpo não deixou.'], padrao: true }
    ];
    case 'gente_aumento': return [
      { id: 'dar', rotulo: 'Dar o aumento', sobre: 'Lealdade custa.', media: 0.5, variancia: 0.4, bom: { rel: 12, caixa: -1 }, medio: { rel: 10, caixa: -1 }, ruim: { rel: 6, caixa: -1 }, t: ['Aumento dado. Trabalhou como dona do lugar.', 'Aumento dado, conversa encerrada.', 'Deu o aumento; o resto da equipe ficou sabendo e pediu também.'] },
      { id: 'meio', rotulo: 'Metade agora, metade daqui a seis meses', sobre: 'O meio-termo de sempre.', media: 0.3, variancia: 0.5, bom: { rel: 5, caixa: -0.5 }, medio: { rel: 2, caixa: -0.5 }, ruim: { rel: -3, caixa: -0.5 }, t: ['O combinado foi aceito com um aperto de mão.', 'Aceitou, sem muito sorriso.', 'Aceitou, mas começou a olhar vaga em outro lugar.'], padrao: true },
      { id: 'negar', rotulo: 'Dizer que não dá', sobre: 'O caixa agradece; a pessoa, não.', media: -0.1, variancia: 0.8, bom: { rel: -4 }, medio: { rel: -10 }, ruim: { rel: -12, sai: true, mov: -3 }, t: ['Entendeu: o ano estava duro para todo mundo.', 'Ficou, com cara fechada.', 'Pediu as contas na semana seguinte.'] }
    ];
    case 'gente_proposta': return [
      { id: 'cobrir', rotulo: 'Cobrir a proposta', sobre: 'Fica, custa mais.', media: 0.4, variancia: 0.4, bom: { rel: 10, caixa: -1.5 }, medio: { rel: 8, caixa: -1.5 }, ruim: { rel: 4, caixa: -1.5 }, t: ['Ficou — e contou para todo mundo que você cobriu.', 'Ficou.', 'Ficou pelo dinheiro; a cabeça já estava lá.'] },
      { id: 'conversar', rotulo: 'Conversar: o que aqui tem e lá não tem', sobre: 'Funciona se a relação é boa.', media: 0.2, variancia: 1, bom: { rel: 8 }, medio: { rel: 2 }, ruim: { rel: -6, sai: true, mov: -3 }, t: ['A conversa valeu mais que o dinheiro: ficou.', 'Ficou, por enquanto.', 'Agradeceu a conversa e aceitou a outra proposta.'], padrao: true },
      { id: 'deixar', rotulo: 'Deixar ir, com as portas abertas', sobre: 'Sem leilão de gente.', media: 0, variancia: 0.3, bom: { sai: true, mov: -1, rep: 1 }, medio: { sai: true, mov: -3 }, ruim: { sai: true, mov: -5 }, t: ['Saiu agradecendo; mandou cliente para você depois.', 'Saiu. A vaga demorou a ser preenchida.', 'Saiu e levou clientes junto.'] }
    ];
    case 'gente_erro': return [
      { id: 'defender', rotulo: 'Defender a pessoa e resolver com o cliente', sobre: 'A equipe vê quem você é; o cliente, talvez não.', media: 0.3, variancia: 0.8, bom: { rel: 10, rep: 1 }, medio: { rel: 8, rep: -2 }, ruim: { rel: 6, rep: -4 }, t: ['Você assumiu o erro e resolveu: o cliente voltou, a equipe viu.', 'Você assumiu; o cliente não voltou.', 'O cliente espalhou a história; a equipe ficou ao seu lado.'], padrao: true },
      { id: 'advertir', rotulo: 'Advertência por escrito', sobre: 'Regra é regra.', media: 0.1, variancia: 0.4, bom: { rel: -2, rep: 1 }, medio: { rel: -4 }, ruim: { rel: -8 }, t: ['Advertência dada, cliente atendido de novo, assunto encerrado.', 'Advertência dada.', 'A advertência caiu mal: virou ressentimento.'] },
      { id: 'demitir', rotulo: 'Demitir', sobre: 'Ninguém mais erra assim — e ninguém mais arrisca.', media: 0, variancia: 0.6, bom: { sai: true, rep: 2 }, medio: { sai: true, mov: -2 }, ruim: { sai: true, mov: -3, rep: -2 }, t: ['Demissão feita; o cliente voltou.', 'Demissão feita. A equipe ficou mais quieta.', 'A demissão virou ação trabalhista.'] }
    ];
    case 'fiscal_sanitaria': case 'fiscal_trabalho': case 'fiscal_receita': return [
      { id: 'regularizar', rotulo: 'Regularizar tudo, na hora', sobre: 'Caro agora, sossego depois.', media: 0.4, variancia: 0.3, bom: { caixa: -1.5, rep: 2 }, medio: { caixa: -2 }, ruim: { caixa: -3 }, t: ['Tudo regularizado: o fiscal saiu elogiando.', 'Regularizado, com custo.', 'Regularizar saiu mais caro do que parecia.'], padrao: true },
      { id: 'prazo', rotulo: 'Pedir prazo para ajustar', sobre: 'Ganha tempo; se não ajustar, a multa vem dobrada.', media: 0.2, variancia: 0.9, bom: { caixa: -0.5 }, medio: { caixa: -1.5 }, ruim: { caixa: -4, rep: -2 }, t: ['O prazo deu para ajustar tudo sem pressa.', 'Ajustado no prazo, no limite.', 'O prazo venceu: multa e notícia.'] },
      { id: 'contestar', rotulo: 'Contestar com o contador', sobre: 'Se o contador é bom, nada se paga.', media: 0.1, variancia: 1.3, bom: {}, medio: { caixa: -1 }, ruim: { caixa: -5, rep: -3 }, t: ['O contador provou que estava tudo certo.', 'Parte da autuação caiu.', 'A contestação perdeu: multa cheia, com juros.'] }
    ];
    case 'op_cliente': case 'op_app': case 'op_ponto': case 'op_feira': return [
      { id: 'aceitar', rotulo: m.tipo === 'op_ponto' ? 'Alugar o ponto e crescer' : m.tipo === 'op_feira' ? 'Ir com tudo: o estande grande' : m.tipo === 'op_app' ? 'Entrar na plataforma' : 'Fechar o contrato', sobre: 'Pode mudar o ano — para os dois lados.', media: 0.4, variancia: 1.4, bom: { mov: 7, caixa: 2, rep: 2 }, medio: { mov: 3, caixa: -1 }, ruim: { mov: 1, caixa: -4 }, t: m.tipo === 'op_app' ? ['A plataforma trouxe gente que nunca tinha ouvido falar de você.', 'Vendeu mais; a comissão comeu a margem.', 'A comissão comeu o lucro e a nota baixa no aplicativo doeu.'] : m.tipo === 'op_cliente' ? ['O contrato grande pagou em dia e ainda indicou outros.', 'O contrato rodou; o pagamento atrasou um pouco.', 'O cliente grande atrasou três meses: o caixa secou.'] : ['A aposta pagou: gente nova, nome novo.', 'Pagou o que custou.', 'Custou mais do que voltou.'] },
      { id: 'negociar', rotulo: 'Negociar condições melhores', sobre: 'Menos ganho possível, menos risco.', media: 0.3, variancia: 0.7, bom: { mov: 4, caixa: 1 }, medio: { mov: 2 }, ruim: { caixa: -1 }, t: ['Negociou bem: ganho seguro.', 'Um ganho pequeno, sem susto.', 'A negociação esticou e a oportunidade esfriou.'], padrao: true },
      { id: 'recusar', rotulo: 'Recusar: não é o momento', sobre: 'Foco no que já existe.', media: 0.1, variancia: 0.2, bom: { rep: 1 }, medio: {}, ruim: { mov: -1 }, t: ['Recusou, e o foco rendeu.', 'Recusou. A vida seguiu.', 'Recusou — e o concorrente aceitou.'] }
    ];
    case 'alta': return [
      { id: 'estoque', rotulo: 'Encher o estoque e a equipe para o pico', sobre: 'Vende tudo ou encalha.', media: 0.4, variancia: 1.4, bom: { mov: 4, caixa: 4 }, medio: { mov: 2, caixa: 1 }, ruim: { caixa: -4 }, t: ['Vendeu tudo: o melhor fim de ano até aqui.', 'Vendeu bem; sobrou um pouco.', 'Encalhou: janeiro começa com o estoque cheio.'] },
      { id: 'promocao', rotulo: 'Promoção agressiva', sobre: 'Muito movimento, pouca margem.', media: 0.3, variancia: 0.8, bom: { mov: 6, caixa: 1 }, medio: { mov: 4, caixa: -1, rep: -1 }, ruim: { mov: 2, caixa: -2, rep: -2 }, t: ['A promoção lotou e ainda deu lucro.', 'Lotou; a margem foi embora.', 'A promoção atraiu caçador de desconto e irritou o cliente fiel.'] },
      { id: 'normal', rotulo: 'Fim de ano normal, sem invenção', sobre: 'O de sempre.', media: 0.2, variancia: 0.4, bom: { caixa: 2 }, medio: { caixa: 1 }, ruim: {}, t: ['O fim de ano de sempre — bom.', 'O fim de ano de sempre.', 'Mais fraco que o do ano passado.'], padrao: true }
    ];
  }
  return [];
}

/* ------------------------------------------------------------------ decidir um marco */

export const gestao43 = (v: Vida) => (habilidade(v, 'vendas') + habilidade(v, 'exatas') + habilidade(v, 'lideranca')) / 3;

function aplicar(v: Vida, a: Alvo43, x: Emp43, ef: Ef, r: Rng): string {
  const base = baseDoDinheiro43(a);
  const partes: string[] = [];
  const dinh = ef.caixa ? Math.round(base * ef.caixa / 100 / 100) * 100 : 0;
  if (a.n) {
    const n = a.n;
    if (ef.mov) {
      n.clientela = Math.round(clamp(n.clientela + ef.mov, 0, tetoDoMovimento(n, v)));
      const e = donoIntegral(v) === n ? v.trabalho.atual : undefined;
      if (e && e.clientela !== undefined) e.clientela = Math.round(clamp(e.clientela + ef.mov, 0, tetoDoMovimento(n, v)));
      partes.push(`movimento ${ef.mov > 0 ? '+' : ''}${ef.mov}`);
    }
    if (ef.rep) { n.reputacao = Math.round(clamp((n.reputacao ?? 40) + ef.rep)); partes.push(`reputação ${ef.rep > 0 ? '+' : ''}${ef.rep}`); }
    if (dinh > 0) n.caixa = (n.caixa ?? 0) + dinh;
    else if (dinh < 0) pagarPeloCaixa(v, n, -dinh);
  } else {
    const e = a.e!;
    if (ef.mov) { e.reputacao = Math.round(clamp(e.reputacao + ef.mov * 0.5)); e.qualidade = Math.round(clamp(e.qualidade + ef.mov * 0.3)); partes.push(`movimento ${ef.mov > 0 ? '+' : ''}${ef.mov}`); }
    if (ef.rep) { e.reputacao = Math.round(clamp(e.reputacao + ef.rep)); partes.push(`reputação ${ef.rep > 0 ? '+' : ''}${ef.rep}`); }
    if (ef.qual) e.qualidade = Math.round(clamp(e.qualidade + ef.qual));
    if (dinh) e.caixa += dinh;
  }
  if (dinh) partes.push(`caixa ${dinh > 0 ? '+' : '−'}${dinheiro(Math.abs(dinh))}`);
  const b = bracoDireito43(v, a, x);
  if (ef.rel && b) {
    if (b.real) { const vin = v.vinculos[b.real]; if (vin) vin.proximidade = Math.round(clamp(vin.proximidade + ef.rel / 2)); }
    else { const p = x.gente.find(y => y.id === b.id); if (p) p.relacao = mudar(p.relacao, ef.rel); }
  }
  if (ef.sai && b) {
    if (b.real && a.n) { a.n.equipe = (a.n.equipe ?? []).filter(f => f.pessoaId !== b.real); const vin = v.vinculos[b.real]; if (vin) vin.convivio = vin.convivio.filter(c => c !== 'trabalho'); }
    else if (!b.real) { const p = x.gente.find(y => y.id === b.id); if (p) p.saiu = v.t; if (a.e) a.e.equipe = Math.max(0, a.e.equipe - 1); }
    partes.push(`${b.nome} saiu`);
  }
  if (ef.contrata) {
    if (a.e) { a.e.equipe += 1; partes.push('uma pessoa a mais'); }
    else if (a.n) { (a.n.equipe ??= []); const ok = contratarNoNegocio(v, r); if (ok) partes.push(`${ok} começou`); }
  }
  if (ef.estresse) v.mente.estresse = clamp(v.mente.estresse + ef.estresse);
  return partes.join(' · ');
}

/** A primeira contratação do negócio: pela regra de sempre (`contratarFuncionario`: gente de verdade, com nome). */
const contratarNoNegocio = (v: Vida, r: Rng) => { const f = contratarFuncionario(v, r, 'indicacao'); return f ? v.pessoas[f.pessoaId]?.nome : undefined; };

export function decidirMarco43(v: Vida, chave: string, id: string, escolha: string, simulado = false, ano = anoTemporada42(v)): string {
  const a = alvo43(v, chave);
  const x = emp43De(v, chave, ano);
  const m = x?.marcos.find(y => y.id === id);
  if (!a || !x || !m || m.feito) return 'O momento passou.';
  const ops = escolhasDoMarco43(m);
  const op = ops.find(o => o.id === escolha) ?? ops.find(o => o.padrao) ?? ops[0];
  const r = rngDe(v.id, 'emp43_marco', m.id, op.id);
  const ajuda = /fiscal/.test(m.tipo) && op.id === 'contestar' ? (x.gente.find(p => p.papel === 'o contador')!.relacao - 50) / 40 : /gente_/.test(m.tipo) ? 0.1 : 0;
  const nota = op.media + (gestao43(v) - 45) / 50 + ajuda + r.normal() * op.variancia;
  const k = nota >= 0.8 ? 0 : nota <= -0.3 ? 2 : 1;
  const ef = [op.bom, op.medio, op.ruim][k];
  const efeito = aplicar(v, a, x, ef, r);
  const texto = op.t[k];
  m.feito = { escolha: op.id, texto, efeito, ...(simulado ? { simulado: true } : {}) };
  if (!simulado && m.peso >= 2) escrever(v, { texto: `${a.nome} · ${m.titulo.toLowerCase()}: ${texto}`, relevancia: m.peso === 3 ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: k === 0 ? 'bom' : k === 2 ? 'ruim' : undefined });
  return `${texto}${efeito ? ` (${efeito})` : ''}`;
}

/* ------------------------------------------------------------------ a gente: ações */

export type AcaoGente43 = 'aproximar' | 'renegociar' | 'trocar_contador';

export function fazerGente43(v: Vida, chave: string, acao: AcaoGente43, alvo?: string): string {
  const x = emp43De(v, chave)!;
  const a = alvo43(v, chave)!;
  x.feitas[acao === 'aproximar' ? `aproximar:${alvo}` : acao] = x.ano;
  if (acao === 'aproximar') {
    if (alvo?.startsWith('pes:')) { const id = alvo.slice(4); const vin = v.vinculos[id]; if (vin) vin.proximidade = Math.round(clamp(vin.proximidade + 6)); return `Um almoço fora do trabalho com ${v.pessoas[id]?.nome ?? 'a pessoa'}. Falaram de tudo, menos de ${a.nome}.`; }
    const p = x.gente.find(y => y.id === alvo)!;
    p.relacao = mudar(p.relacao, 10);
    return `Um café com ${p.nome} (${p.papel}). ${/banco/.test(p.papel) ? 'Saiu de lá com o limite revisto.' : /fornecedor/.test(p.papel) ? 'Saiu de lá com um prazo melhor.' : 'Vocês se entendem melhor agora.'}`;
  }
  if (acao === 'renegociar') {
    const f = x.gente.find(y => /fornecedor/.test(y.papel))!;
    const deu = f.relacao >= 50 || gestao43(v) >= 55;
    f.relacao = mudar(f.relacao, deu ? 2 : -6);
    if (deu) aplicar(v, a, x, { caixa: 1 }, rngDe(v.id, 'emp43_reneg', chave, x.ano));
    return deu ? `${f.nome} topou um desconto no volume do ano.` : `${f.nome} não cedeu — e ficou ressabiado.`;
  }
  const velho = x.gente.find(y => y.papel === 'o contador' && y.saiu === undefined);
  if (velho) velho.saiu = v.t;
  const novo = pessoa42(v, `emp43_${chave.replace(/[^a-z0-9]/gi, '_')}_cont_${x.ano}`, 'o contador', 40, undefined, 'moderno');
  novo.relacao = 55;
  x.gente.push(novo);
  aplicar(v, a, x, { caixa: -0.5 }, rngDe(v.id, 'emp43_cont', chave, x.ano));
  return `${velho ? `${velho.nome} entregou a pasta. ` : ''}${novo.nome} assumiu a contabilidade de ${a.nome}.`;
}

/* ------------------------------------------------------------------ o ano */

export function simularMarcos43(v: Vida, ano: number): void {
  for (const a of empresasAtivas43(v)) {
    const x = emp43De(v, a.chave, ano);
    if (!x) continue;
    for (const m of x.marcos) if (!m.feito) decidirMarco43(v, a.chave, m.id, '', true, ano);
  }
}

export function fecharLivroEmp43(v: Vida, ano: number): void {
  for (const a of empresasAtivas43(v)) {
    const x = v.c43?.emp[a.chave];
    if (!x || x.livro.some(l => l.ano === ano && l.linhas.length)) continue;
    const ms = x.marcos.filter(m => m.feito);
    if (!ms.length) continue;
    const fat = faturamento43(a);
    x.livro.push({ ano, linhas: ms.map(m => ({ titulo: m.titulo, resultado: `${m.feito!.texto}${m.feito!.simulado ? ' (sem você decidir)' : ''}` })), resumo: `${a.nome} fechou o ano${fat ? ` faturando ${dinheiro(fat)}` : ''}${a.n?.resultadoAno !== undefined ? `, ${a.n.resultadoAno >= 0 ? `com ${dinheiro(a.n.resultadoAno)} de sobra no caixa` : `com ${dinheiro(-a.n.resultadoAno)} de prejuízo`}` : a.e?.ultimo ? `, resultado de ${a.e.ultimo.resultado < 0 ? '−' : ''}${dinheiro(Math.abs(a.e.ultimo.resultado))}` : ''}.` });
    if (x.livro.length > 25) x.livro.splice(0, x.livro.length - 25);
    const d = degrauAtual43(v, a);
    const k = `degrau:${d}`;
    if (d >= 2 && x.feitas[k] === undefined) { x.feitas[k] = ano; marca43(v, `${a.nome} virou ${ESCADA43(ano, paisDaVida(v))[d].nome.toLowerCase()}.`); }
  }
}

/* ------------------------------------------------------------------ a escada e as regras */

const TETOS43 = [81_000, 360_000, 4_800_000, 300_000_000];

export const ESCADA43 = (ano: number, pais: string): { nome: string; sobre: string }[] => {
  const br = pais === 'BR', [mei, micro, pequena, media] = TETOS43.map(dinheiroPorExtenso);
  return [
    { nome: br && ano >= 2009 ? 'Microempreendedor individual (MEI)' : 'Por conta própria', sobre: br && ano >= 2009 ? `Até ${mei} por ano, um funcionário, imposto fixo por mês.` : 'Pequeno, informal ou de firma individual.' },
    { nome: br && ano >= 1984 ? 'Microempresa (ME)' : 'Pequena firma', sobre: `Até ${micro} por ano de faturamento.` },
    { nome: br && ano >= 1996 ? 'Empresa de pequeno porte (EPP)' : 'Firma estabelecida', sobre: `Até ${pequena} por ano.` },
    { nome: 'Média empresa', sobre: `Até ${media} por ano: diretoria, auditoria, banco de investimento ligando.` },
    { nome: 'Grande empresa (S.A.)', sobre: `Acima de ${media}: conselho, balanço publicado, o mercado olhando.` }
  ];
};

export function degrauAtual43(_v: Vida, a: Alvo43): number {
  const f = faturamento43(a);
  let k = 0;
  while (k < TETOS43.length && f > TETOS43[k]) k++;
  return k;
}

export function escadaDaEmpresa43(v: Vida, a: Alvo43, ano: number): { nome: string; feito: boolean; falta?: string }[] {
  const d = degrauAtual43(v, a);
  const f = faturamento43(a);
  return ESCADA43(ano, paisDaVida(v)).map((g, k) => ({ nome: g.nome, feito: k <= d, falta: k === d + 1 ? `${g.sobre} Hoje: ${f ? dinheiro(f) : 'o primeiro ano ainda não fechou'}.` : undefined }));
}

export function regrasDaEmpresa43(ano: number, pais: string): { titulo: string; texto: string }[] {
  if (pais !== 'BR') return [
    { titulo: 'O empregado', texto: 'Contrato, previdência e férias pela lei do país: contratar é compromisso de longo prazo.' },
    { titulo: 'O imposto', texto: 'O pequeno paga menos e presta menos contas; crescer muda a régua.' },
    { titulo: 'O dinheiro', texto: ano >= 2015 ? 'Pagamento no celular, venda pela internet, plataforma que cobra comissão.' : ano >= 1995 ? 'Cartão, maquininha e o começo da venda pela internet.' : 'Dinheiro, cheque e caderneta de fiado.' }
  ];
  const out = [
    { titulo: 'A moeda', texto: ano >= 1994 ? 'O Real (1994): preço que dura o ano inteiro; dá para planejar.' : 'Inflação alta: a etiqueta muda toda semana, o caixa vira aplicação no overnight antes do fim do dia.' },
    { titulo: 'Quem contrata', texto: `Carteira assinada pela CLT (1943), 13º salário (1962)${ano >= 1966 ? ', FGTS (1966)' : ''}${ano >= 1988 ? ', férias com um terço a mais (1988)' : ''}: um funcionário custa quase o dobro do salário.` },
    { titulo: 'O imposto do pequeno', texto: ano >= 2009 ? 'Simples Nacional (2007) e o MEI (2009): imposto numa guia só; o MEI paga um valor fixo por mês.' : ano >= 2007 ? 'Simples Nacional (2007): os impostos numa guia só.' : ano >= 1997 ? 'Simples Federal (1996): o pequeno paga menos e numa guia só.' : 'Imposto cheio, guia por guia: o contador é a pessoa mais importante da empresa.' }
  ];
  if (ano >= 1990) out.push({ titulo: 'O cliente', texto: 'O Código de Defesa do Consumidor (1990): troca, garantia, Procon.' });
  if (ano >= 2006) out.push({ titulo: 'A nota', texto: 'Nota fiscal eletrônica (desde 2006): a Receita vê cada venda.' });
  if (ano >= 2017) out.push({ titulo: 'A reforma trabalhista', texto: 'Desde 2017: o acordo vale mais que a lei em parte das regras; terceirização liberada; ação trabalhista com custo para quem perde.' });
  if (ano >= 2020) out.push({ titulo: 'O Pix', texto: 'Desde 2020: o dinheiro cai na hora, sem a taxa da maquininha.' });
  return out;
}
