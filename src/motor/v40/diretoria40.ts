/**
 * VIDA 40 · item 6 — A DIRETORIA DE VERDADE (clube de futebol e organização de e-sports). Antes, o dono fazia tudo à mão:
 * contratava jogador a jogador, e uma "diretoria" sem rosto só renovava contratos e comprava quando sobrava caixa. Agora
 * o dono contrata diretores — gente com nome, competência (que só se revela com o tempo), salário e estilo — e decide
 * o rumo; eles executam:
 *
 *   CLUBE        futebol (cumpre o pedido do dono no mercado: o setor, o perfil e a verba), médico (menos lesões: o time
 *                mais inteiro), base (mais revelações), financeiro (receita e custo), marketing (torcida e sócios)
 *   E-SPORTS     desempenho (o pedido do dono no mercado da line principal), saúde (psicólogo, fisio: o time mais
 *                inteiro), academy (os da academy crescem mais), comercial (receita), conteúdo (fãs)
 *
 * O efeito de cada diretor vai de −1 (incompetente: atrapalha) a +1 (de ponta); sem diretor, 0 (como antes). O dono
 * continua podendo agir pessoalmente nas decisões grandes. Puro: as contas de cada domínio chamam daqui.
 */
import { clamp, rngDe } from '../rng';
import type { Vida } from '../tipos';
import { sortearNome, sortearSobrenome } from '../dados/nomes';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever } from '../nucleo';
import { dinheiroDoClube as fmt } from '../texto';

export type CargoClube40 = 'futebol' | 'medico' | 'base' | 'financeiro' | 'marketing';
export type CargoOrg40 = 'desempenho' | 'saude' | 'academy' | 'comercial' | 'conteudo';
export type Cargo40 = CargoClube40 | CargoOrg40;
export type Estilo40 = 'conservador' | 'equilibrado' | 'arrojado';
export type Perfil40 = 'titular' | 'promessa' | 'reserva';

export interface Diretor40 { cargo: Cargo40; nome: string; competencia: number; salario: number; estilo: Estilo40; desde: number }
export interface Mandato40 {
  /** O setor (futebol: GOL/DEF/MEI/ATA) ou a função (e-sports); 'qualquer' deixa o diretor escolher. */
  alvo: string;
  perfil: Perfil40;
  /** A verba do ano para contratar (no caixa do clube/organização). */
  verba: number;
}
export interface Diretoria40 {
  diretores: Partial<Record<Cargo40, Diretor40>>;
  mandato?: Mandato40;
  /** O que os diretores relataram no fim do último ano. */
  relatorio?: { ano: number; linhas: string[] };
  /** VIDA 49: o que a diretoria entregou no último ano, em números (o dono compara com a folha dela). */
  entregue49?: { ano: number; receita: number; economia: number; forca: number; lesoesEvitadas: number; potencial: number; torcida: number; contratados: number; folha: number };
}

export const CARGOS_CLUBE40: { id: CargoClube40; nome: string; faz: string }[] = [
  { id: 'futebol', nome: 'Diretor de futebol', faz: 'Contrata e vende pelo pedido do dono: o setor, o perfil e a verba.' },
  { id: 'medico', nome: 'Diretor médico', faz: 'Prevenção e recuperação: menos jogadores no departamento médico.' },
  { id: 'base', nome: 'Diretor das categorias de base', faz: 'Olheiros e formação: mais garotos bons, mais cedo.' },
  { id: 'financeiro', nome: 'Diretor financeiro', faz: 'Contratos, custos e renegociação: mais receita, menos despesa.' },
  { id: 'marketing', nome: 'Diretor de marketing', faz: 'Sócio-torcedor, campanhas e marca: mais torcida, mais receita.' }
];
export const CARGOS_ORG40: { id: CargoOrg40; nome: string; faz: string }[] = [
  { id: 'desempenho', nome: 'Diretor de desempenho', faz: 'Scouting e contratações pelo pedido do dono na line principal.' },
  { id: 'saude', nome: 'Diretor de saúde e performance', faz: 'Psicólogo, fisio e rotina: menos desgaste, time mais inteiro.' },
  { id: 'academy', nome: 'Diretor da academy', faz: 'Os jovens da academy crescem mais rápido.' },
  { id: 'comercial', nome: 'Diretor comercial', faz: 'Patrocínios e parcerias: mais receita.' },
  { id: 'conteudo', nome: 'Diretor de conteúdo', faz: 'Redes, lives e criadores: mais fãs.' }
];
export const NOME_ESTILO40: Record<Estilo40, string> = { conservador: 'conservador', equilibrado: 'equilibrado', arrojado: 'arrojado' };

/** O efeito de um diretor (−1..1); sem diretor, 0. */
export const efeito40 = (d?: Diretor40) => (d ? clamp((d.competencia - 55) / 40, -1, 1) : 0);

/** A competência em palavras: só depois de um ano de trabalho (antes, a fama de mercado). */
export function leituraDoDiretor40(v: Vida, d: Diretor40): string {
  if (v.t - d.desde < 12) return 'ainda se conhecendo o trabalho';
  return d.competencia >= 82 ? 'de ponta' : d.competencia >= 68 ? 'muito bom' : d.competencia >= 52 ? 'correto' : d.competencia >= 40 ? 'fraco' : 'um erro de contratação';
}

/** Os candidatos do ano a um cargo (sempre os mesmos no mesmo ano): a fama no mercado diz pouco, o salário diz mais. */
export function candidatos40(v: Vida, dominio: string, cargo: Cargo40, escala: number, pais: string): Diretor40[] {
  const ano = Math.floor(v.t / 12);
  const r = rngDe(v.id, 'diretoria40', dominio, cargo, ano);
  return [0, 1, 2].map(k => {
    const competencia = Math.round(clamp(38 + r.next() * 50 + (k === 0 ? 6 : 0), 30, 95));
    // O salário acompanha a competência — com ruído (há caro ruim e barato bom).
    const salario = Math.round(escala * (0.5 + competencia / 70 + r.normal() * 0.18) / 1000) * 1000;
    const estilo = r.pick<Estilo40>(['conservador', 'equilibrado', 'arrojado']);
    const gen = r.chance(0.7) ? 'masculino' as const : 'feminino' as const;
    const nome = `${sortearNome(r, gen, ano - 30 - r.int(0, 25), pais)} ${sortearSobrenome(r, pais, undefined, gen)}`;
    return { cargo, nome, competencia, salario: Math.max(1000, salario), estilo, desde: v.t };
  });
}

export const folhaDaDiretoria40 = (d?: Diretoria40) => Object.values(d?.diretores ?? {}).reduce((s, x) => s + (x?.salario ?? 0), 0);

/**
 * O diretor que executa o pedido do dono escolhe no mercado. O competente acha o melhor negócio do perfil; o fraco paga
 * caro e erra o perfil de vez em quando. O arrojado gasta a verba toda; o conservador guarda parte. Devolve os ids na
 * ordem de compra (quem chama paga e registra).
 */
export function escolherNoMercado40<T extends { id: string; preco: number; forca: number; potencial: number; idade: number; alvo: string }>(
  v: Vida, d: Diretor40, m: Mandato40, mercado: T[], caixa: number, media: number, chave: string
): T[] {
  const ef = efeito40(d);
  const r = rngDe(v.id, 'diretoria40:mercado', chave, Math.floor(v.t / 12));
  const verba = Math.min(caixa, m.verba * (d.estilo === 'conservador' ? 0.75 : 1));
  const servem = mercado.filter(j => (m.alvo === 'qualquer' || j.alvo === m.alvo) && (
    m.perfil === 'titular' ? j.forca >= media + 1 : m.perfil === 'promessa' ? j.idade <= 21 && j.potencial >= media + 6 : j.forca >= media - 7 && j.forca <= media + 2));
  const nota = (j: T) => (m.perfil === 'promessa' ? j.potencial : j.forca) / Math.max(1, j.preco) ** 0.35 + r.normal() * (1.6 - ef) * 2.5;
  const ordem = [...servem].sort((a, b) => nota(b) - nota(a));
  const out: T[] = [];
  let gasto = 0;
  for (const j of ordem) {
    if (out.length >= (d.estilo === 'arrojado' ? 3 : 2)) break;
    if (gasto + j.preco > verba) continue;
    out.push(j); gasto += j.preco;
  }
  return out;
}

/* ------------------------------------------------------------------ as decisões do dono (as mesmas nos dois domínios) */

export type OpDiretoria40 =
  | { acao: 'contratar'; cargo: Cargo40; i: number }
  | { acao: 'demitir'; cargo: Cargo40 }
  | { acao: 'mandato'; alvo: string; perfil: Perfil40; verba: number }
  | { acao: 'sem_mandato' };


/** A multa para demitir: meio ano de salário. */
export const multaDoDiretor40 = (d: Diretor40) => Math.round(d.salario * 0.5 / 1000) * 1000;

export function disponibilidadeDiretoria40(dir: Diretoria40 | undefined, op: OpDiretoria40, caixa: number, cargos: readonly Cargo40[], cands: (c: Cargo40) => Diretor40[], cargoDoMandato: Cargo40): Veredito {
  const atual = (c: Cargo40) => dir?.diretores[c];
  switch (op.acao) {
    case 'contratar': {
      if (!cargos.includes(op.cargo)) return bloqueio('impossivel', 'Esse cargo não existe aqui.');
      const c = cands(op.cargo)[op.i];
      if (!c) return bloqueio('impossivel', 'Esse candidato já não está disponível.');
      if (atual(op.cargo)?.nome === c.nome) return bloqueio('incompativel', 'Já está no cargo.');
      const multa = atual(op.cargo) ? multaDoDiretor40(atual(op.cargo)!) : 0;
      return caixa >= multa + c.salario * 0.25 ? PERMITIDO : bloqueio('requisito', `O caixa não cobre ${multa ? 'a multa de quem sai e ' : ''}as luvas (${fmt(multa + Math.round(c.salario * 0.25))}).`);
    }
    case 'demitir': {
      const d = atual(op.cargo);
      if (!d) return bloqueio('impossivel', 'Ninguém nesse cargo.');
      return caixa >= multaDoDiretor40(d) ? PERMITIDO : bloqueio('requisito', `A multa é de ${fmt(multaDoDiretor40(d))}; o caixa não tem.`);
    }
    case 'mandato':
      if (!atual(cargoDoMandato)) return bloqueio('requisito', 'Contrate antes quem vai cumprir o pedido.');
      if (!(op.verba >= 0) || !['titular', 'promessa', 'reserva'].includes(op.perfil)) return bloqueio('impossivel', 'Pedido inválido.');
      return PERMITIDO;
    case 'sem_mandato': return dir?.mandato ? PERMITIDO : bloqueio('incompativel', 'Não há pedido em aberto.');
  }
}

/** Executa a decisão; o dinheiro (luvas e multa) sai do caixa que `pagar` mexe. */
export function executarDiretoria40(v: Vida, dono: { diretoria40?: Diretoria40 }, op: OpDiretoria40, pagar: (valor: number) => void, cands: (c: Cargo40) => Diretor40[], nomeDoCargo: (c: Cargo40) => string, quem: string): string {
  const dir = (dono.diretoria40 ??= { diretores: {} });
  switch (op.acao) {
    case 'contratar': {
      const c = { ...cands(op.cargo)[op.i], desde: v.t };
      const antes = dir.diretores[op.cargo];
      pagar((antes ? multaDoDiretor40(antes) : 0) + Math.round(c.salario * 0.25));
      dir.diretores[op.cargo] = c;
      escrever(v, { texto: `${quem} contratou ${c.nome} como ${nomeDoCargo(op.cargo).toLowerCase()}${antes ? `, no lugar de ${antes.nome}` : ''}.`, relevancia: 'cotidiano', tema: 'trabalho' });
      return `${c.nome} assume: ${fmt(c.salario)} por ano, estilo ${NOME_ESTILO40[c.estilo]}. A competência de verdade aparece com o trabalho.`;
    }
    case 'demitir': {
      const d = dir.diretores[op.cargo]!;
      pagar(multaDoDiretor40(d));
      delete dir.diretores[op.cargo];
      return `${d.nome} saiu (multa de ${fmt(multaDoDiretor40(d))}). O cargo fica vago até você contratar alguém.`;
    }
    case 'mandato':
      dir.mandato = { alvo: op.alvo, perfil: op.perfil, verba: Math.round(op.verba) };
      return `Pedido feito: ${op.perfil === 'titular' ? 'um titular' : op.perfil === 'promessa' ? 'uma promessa' : 'um reserva de confiança'}${op.alvo === 'qualquer' ? '' : ` (${op.alvo})`}, verba de ${fmt(op.verba)}. A diretoria vai ao mercado no fim da temporada.`;
    case 'sem_mandato':
      delete dir.mandato;
      return 'Pedido cancelado: a diretoria só contrata se você mandar.';
  }
}
