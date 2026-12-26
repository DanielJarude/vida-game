/**
 * VIDA 65 · A PRESIDÊNCIA COM PROFUNDIDADE. Quem presidia o clube tinha "dar cargos à oposição" e "renunciar" (e a mesa
 * do ano). Faltava o essencial: saber como estão as contas, se a torcida gosta da gestão, se o conselho está com você, e
 * ter o que fazer para mudar isso. Aqui:
 *
 *   O PAINEL     caixa, dívida, receita, despesa e resultado do último ano (os números do clube, `clube20`), a aprovação
 *                da torcida (a do clube) e a tendência desde que você assumiu, o conselho (a base da situação) e o prestígio.
 *   AS AÇÕES     dez rotinas de presidente, uma vez por ano cada uma: a reunião com a organizada, o ingresso popular, o
 *                balanço aberto, o sócio-torcedor, o patrocínio, a obra pequena, a coletiva, o corte de custos, o diálogo
 *                com a oposição e a homenagem ao ídolo. Cada uma mexe no caixa, na torcida, no conselho ou na reputação.
 *   O ANO        no fim de cada ano a gestão fotografa torcida, caixa e dívida (para dizer se melhoraram), e o placar do
 *                ano — título, acesso, queda, déficit — é lido em palavras.
 */
import type { Rng } from '../rng';
import type { Vida } from '../tipos';
import type { Clube20 } from '../dados20/tipos20';
import { clamp } from '../rng';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiroDoClube as fmt } from '../texto';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { rodizio53 } from '../v53/vistos53';

export type AcaoPresidencia65 =
  | 'p_organizada' | 'p_ingresso_popular' | 'p_balanco_aberto' | 'p_socio_torcedor' | 'p_patrocinio'
  | 'p_obra_pequena' | 'p_coletiva' | 'p_cortar_custos' | 'p_oposicao' | 'p_idolo';

export const ACOES_PRESIDENCIA65: AcaoPresidencia65[] = ['p_organizada', 'p_ingresso_popular', 'p_balanco_aberto', 'p_socio_torcedor', 'p_patrocinio', 'p_obra_pequena', 'p_coletiva', 'p_cortar_custos', 'p_oposicao', 'p_idolo'];
export const ehAcaoPresidencia65 = (a: string): a is AcaoPresidencia65 => (ACOES_PRESIDENCIA65 as string[]).includes(a);

export const ROTULO_PRESIDENCIA65: Record<AcaoPresidencia65, string> = {
  p_organizada: 'Receber a organizada e ouvir a pauta',
  p_ingresso_popular: 'Fazer uma rodada de ingresso popular',
  p_balanco_aberto: 'Publicar o balanço aberto aos sócios',
  p_socio_torcedor: 'Lançar uma campanha de sócio-torcedor',
  p_patrocinio: 'Negociar um patrocínio novo',
  p_obra_pequena: 'Fazer uma obra pequena no estádio',
  p_coletiva: 'Dar uma coletiva sobre a gestão',
  p_cortar_custos: 'Cortar custos da administração',
  p_oposicao: 'Abrir o diálogo com a oposição',
  p_idolo: 'Homenagear um ídolo do clube'
};

export const SOBRE_PRESIDENCIA65: Record<AcaoPresidencia65, string> = {
  p_organizada: 'Custa tempo, não dinheiro. A torcida organizada gosta de ser ouvida — e cobra o que prometeu.',
  p_ingresso_popular: 'O estádio enche e a torcida agradece; o caixa do dia perde receita.',
  p_balanco_aberto: 'Transparência agrada ao conselho e aos sócios. Com contas ruins, vira munição para a oposição.',
  p_socio_torcedor: 'Receita que se repete todo mês, mas a campanha custa e demora.',
  p_patrocinio: 'Dinheiro novo no caixa; o patrocinador quer o nome na camisa — e tem preço.',
  p_obra_pequena: 'Banheiros, cobertura, catraca: a torcida sente a diferença. Sai do caixa.',
  p_coletiva: 'Fale dos resultados e das contas. A imprensa e a torcida julgam a palavra.',
  p_cortar_custos: 'Alivia o caixa; desagrada quem perde cargo e verba.',
  p_oposicao: 'Baixa a temperatura no conselho. Alguns aliados reclamam.',
  p_idolo: 'Estátua, jogo de despedida ou camisa aposentada: custa e emociona.'
};

export interface Leitura65 {
  nome: string;
  caixa: number; divida: number;
  receita?: number; despesa?: number; resultado?: number;
  /** As maiores linhas do demonstrativo do último ano (quando o clube as tem). */
  linhas: { rotulo: string; valor: number; entrada: boolean }[];
  torcida: number; palavraTorcida: string;
  /** Para onde a torcida foi desde que o mandato começou (diferença em pontos). */
  tendencia?: number;
  reputacao: number;
  verdadeiro: 'saudavel' | 'apertado' | 'no_vermelho';
  frasesDoAno: string[];
}

export function palavraDaTorcida65(t: number): string {
  return t >= 78 ? 'apaixonada pela gestão' : t >= 62 ? 'satisfeita' : t >= 45 ? 'dividida' : t >= 30 ? 'irritada' : 'em guerra com a diretoria';
}

const snap = (ano: number) => `pres65_torcida_${ano}`;

export function leituraDaPresidencia65(v: Vida, c: Clube20, inicio?: number): Leitura65 {
  const ult = c.historico[c.historico.length - 1];
  const resultado = ult ? ult.receita - ult.despesa : undefined;
  const base = inicio !== undefined ? v.fatos[snap(inicio)] : undefined;
  const razao = ult && ult.receita > 0 ? c.divida / ult.receita : 0;
  const verdadeiro: Leitura65['verdadeiro'] = (resultado ?? 0) < 0 && (c.caixa < 0 || razao > 1.5) ? 'no_vermelho' : (resultado ?? 0) < 0 || razao > 1 || c.caixa < (ult?.despesa ?? 1) * 0.05 ? 'apertado' : 'saudavel';
  const linhas = [...(ult?.contas41?.receitas ?? []).map(x => ({ ...x, entrada: true })), ...(ult?.contas41?.despesas ?? []).map(x => ({ ...x, entrada: false }))].sort((a, b) => b.valor - a.valor).slice(0, 6);
  const frases: string[] = [];
  if (ult?.titulo) frases.push(`Título em ${ult.ano}: a torcida lembra da sua gestão por isso.`);
  if (ult?.acesso) frases.push(`Acesso em ${ult.ano}: a divisão de cima paga mais e cobra mais.`);
  if (ult?.queda) frases.push(`Queda em ${ult.ano}: a conta da gestão chegou à sede.`);
  if (resultado !== undefined) frases.push(resultado >= 0 ? `Superávit de ${fmt(resultado)} no último ano.` : `Déficit de ${fmt(-resultado)} no último ano.`);
  if (razao > 1) frases.push(`A dívida (${fmt(c.divida)}) já passa de uma receita inteira.`);
  return {
    nome: c.nome, caixa: c.caixa, divida: c.divida, receita: ult?.receita, despesa: ult?.despesa, resultado, linhas,
    torcida: c.torcida, palavraTorcida: palavraDaTorcida65(c.torcida), ...(base !== undefined ? { tendencia: Math.round(c.torcida - base) } : {}),
    reputacao: c.reputacao, verdadeiro, frasesDoAno: frases
  };
}

/** No fim de cada ano de presidência: guarda a torcida (para a tendência) e lê o placar do ano em palavras. */
registrarGanchoDoAno39(v => {
  const s = v.socio41;
  const c = v.clube20;
  if (!s || s.saiu !== undefined || s.cargo !== 4 || !c) return;
  const ano = anoDe(v.t);
  if (v.fatos[snap(ano)] === undefined) v.fatos[snap(ano)] = c.torcida;
  const ult = c.historico[c.historico.length - 1];
  if (!ult) return;
  const chave = `pres65_lido_${ult.ano}`;
  if (v.fatos[chave]) return;
  v.fatos[chave] = v.t;
  const res = ult.receita - ult.despesa;
  if (ult.titulo) { c.torcida = clamp(c.torcida + 6); s.situacao = clamp(s.situacao + 4); escrever(v, { texto: `Título ${ult.ano}: a presidência ganhou a torcida e o conselho.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); }
  else if (ult.queda) { c.torcida = clamp(c.torcida - 8); s.situacao = clamp(s.situacao - 5); escrever(v, { texto: `Queda ${ult.ano}: o clube foi rebaixado com o seu nome na presidência. A torcida cobrou.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); }
  else if (res < -ult.receita * 0.15) { s.situacao = clamp(s.situacao - 3); escrever(v, { texto: `As contas de ${ult.ano} fecharam no vermelho e a oposição usou o déficit contra você.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' }); }
});

export interface Efeito65P { texto: string; prestigio: number; situacao?: number; torcida?: number; reputacao?: number; caixa?: number; marco?: boolean }

/** `receita`: a base de custo das ações (o último ano do clube, ou um piso). */
export function fazerPresidencia65(v: Vida, c: Clube20, acao: AcaoPresidencia65, r: Rng): Efeito65P {
  const ult = c.historico[c.historico.length - 1];
  const receita = Math.max(ult?.receita ?? 0, 2_000_000);
  const pct = (p: number) => Math.round(receita * p / 10_000) * 10_000;
  const T = (k: string, xs: string[]) => rodizio53(v, `pres65_${k}`, xs);
  const bom = (base: number) => r.chance(clamp(base + (c.reputacao - 50) / 400, 0.2, 0.9) * 100 / 100);
  switch (acao) {
    case 'p_organizada': {
      const ok = bom(0.6);
      return ok
        ? { prestigio: 3, torcida: 6, situacao: 1, texto: T('org_ok', ['Você recebeu as lideranças da organizada na sede e ouviu a pauta inteira: ingressos, segurança, horário de jogo. Prometeu duas coisas e anotou as outras.', 'A conversa com a organizada durou três horas. No fim, uma faixa nova no estádio: "diretoria que ouve".']) }
        : { prestigio: -2, torcida: -3, texto: T('org_ruim', ['A reunião com a organizada azedou: exigências que você não podia aceitar. Saíram dizendo que "a gestão não escuta".', 'Você prometeu o que não podia cumprir e a organizada anotou. Vai cobrar no primeiro jogo ruim.']) };
    }
    case 'p_ingresso_popular': {
      const custo = pct(0.015);
      return { prestigio: 2, torcida: 7, caixa: -custo, texto: T('ing', [`Rodada de ingresso popular: o estádio lotou e a torcida cantou o jogo todo. A bilheteria rendeu ${fmt(custo)} a menos que o normal.`, `Você baixou o ingresso para uma rodada inteira. A arquibancada lotada fez bem ao time e à imagem da gestão; o caixa sentiu ${fmt(custo)}.`]) };
    }
    case 'p_balanco_aberto': {
      const ruim = ult ? ult.receita - ult.despesa < 0 : false;
      return ruim
        ? { prestigio: -2, situacao: -2, torcida: -2, texto: T('bal_ruim', ['Você abriu o balanço e as contas mostraram déficit. A transparência foi elogiada; o número, não. A oposição pediu explicações.', 'O balanço aberto expôs o rombo. Alguns sócios agradeceram a franqueza; o conselho exigiu um plano.']) }
        : { prestigio: 4, situacao: 4, torcida: 2, texto: T('bal_ok', ['Você publicou o balanço completo, com os números por rubrica. Os sócios leram e o conselho elogiou a clareza.', 'O balanço aberto mostrou contas em ordem. A oposição ficou sem o que questionar.']) };
    }
    case 'p_socio_torcedor': {
      const custo = pct(0.01), ganho = pct(0.02);
      const ok = bom(0.55);
      return ok
        ? { prestigio: 3, torcida: 4, reputacao: 1, caixa: ganho - custo, texto: T('soc_ok', [`A campanha de sócio-torcedor trouxe milhares de novas adesões e ${fmt(ganho)} no ano, contra ${fmt(custo)} de custo.`, 'Uma campanha com preço por faixa e benefícios simples teve boa adesão. A receita recorrente subiu.']) }
        : { prestigio: -1, caixa: -custo, texto: T('soc_ruim', [`A campanha de sócio-torcedor teve adesão fraca e custou ${fmt(custo)}. O diagnóstico: o time não está dando motivo.`, 'A campanha chegou tarde e mal. O departamento de marketing já revê o plano.']) };
    }
    case 'p_patrocinio': {
      const valor = pct(0.04);
      const ok = bom(0.5);
      return ok
        ? { prestigio: 4, reputacao: 1, caixa: valor, situacao: 1, texto: T('pat_ok', [`Você fechou um patrocínio de ${fmt(valor)} no ano: nome na manga e o compromisso de ações com a torcida.`, `A conversa com uma empresa regional rendeu um contrato de ${fmt(valor)}. O conselho aprovou na primeira reunião.`]) }
        : { prestigio: -1, texto: T('pat_ruim', ['A empresa quis o nome na frente da camisa e o clube não aceitou. A conversa acabou sem acordo.', 'O patrocínio caiu quando a empresa viu o balanço. Ficou a lição de organizar as contas antes de negociar.']) };
    }
    case 'p_obra_pequena': {
      const custo = pct(0.02);
      return { prestigio: 3, torcida: 4, caixa: -custo, texto: T('obra', [`Você reformou banheiros e cobertura de uma parte da arquibancada (${fmt(custo)}). Na primeira chuva, a torcida notou.`, `Uma obra pequena — catraca nova, bebedouros e iluminação — custou ${fmt(custo)} e rendeu elogio nas redes dos torcedores.`]) };
    }
    case 'p_coletiva': {
      const ok = bom(0.55) && (c.torcida >= 40);
      return ok
        ? { prestigio: 3, torcida: 3, texto: T('col_ok', ['Na coletiva, você falou de metas e contas com franqueza. A imprensa registrou "presidente seguro".', 'A coletiva foi tranquila: números na mão, respostas curtas, sem fugir de pergunta. A torcida viu e aprovou.']) }
        : { prestigio: -3, torcida: -3, texto: T('col_ruim', ['A coletiva rendeu uma frase infeliz sobre a torcida. O trecho circulou o dia todo.', 'Você prometeu "um time forte em breve". A imprensa tem a gravação.']) };
    }
    case 'p_cortar_custos': {
      const eco = pct(0.025);
      return { prestigio: 1, situacao: -3, caixa: eco, texto: T('corte', [`Você cortou cargos de confiança e viagens da diretoria. A economia: ${fmt(eco)} por ano. Gente que perdeu espaço reclamou nos bastidores.`, `A diretoria enxugou a folha administrativa e renegociou contratos. O caixa melhorou em ${fmt(eco)}; o clima no conselho, nem tanto.`]) };
    }
    case 'p_oposicao': {
      const ok = bom(0.6);
      return ok
        ? { prestigio: 2, situacao: 5, texto: T('opo_ok', ['Você chamou os líderes da oposição para um café e ouviu as críticas. Alguns ficaram na oposição; outros voltaram a conversar.', 'O diálogo com a oposição baixou a temperatura do conselho. O próximo orçamento deve passar com menos briga.']) }
        : { prestigio: -2, situacao: -1, texto: T('opo_ruim', ['A oposição recusou o convite e disse que "diálogo só no voto". A tentativa ficou como gesto frustrado.', 'Dois opositores foram, falaram e vazaram a conversa em seguida. Você ficou como o presidente que "pede trégua".']) };
    }
    case 'p_idolo': {
      const custo = pct(0.008);
      return { prestigio: 3, torcida: 6, reputacao: 1, caixa: -custo, texto: T('ido', [`Você homenageou um ídolo dos anos de ouro com uma camisa aposentada e um jogo de despedida. A arquibancada cantou a noite inteira (${fmt(custo)}).`, `O clube inaugurou uma estátua de um ex-capitão, com a família presente. A torcida chorou — e lembrou da sua gestão por isso (${fmt(custo)}).`]) };
    }
  }
}
