/**
 * VIDA 70 · O PADRÃO DE VIDA. Quem enriquece pode contratar gente com nome e história para a casa. O salário entra na
 * conta do mês; o laço é próprio (quem trabalha aqui não é família, amigo nem morador: a pessoa mora dentro deste estado,
 * fora de `v.pessoas`, e só entra nos seus contatos se sair em bons termos). Os parentes também passam a pedir. Quando a
 * renda cai, a casa inteira reage, e dá para cortar. O preço das lojas não muda.
 *
 * A babá da VIDA 59 e a cuidadora da conta do mês continuam pagas por lá: aqui elas ganham nome (`conta`), sem cobrança nova.
 * Estado: `v.padrao70` (opcional).
 */
import type { EstiloDeVida, Genero, Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, moraCom, vinculosVivos } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { modeloMoradia } from '../dados/bens';
import { economiaLocal } from '../dados/lugares';
import { dinheiro as fmt, flex, listaNatural, rotuloParentesco } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { GASTOS_DO_MES, orcamento } from '../sistemas/dinheiro';
import { contasDaFamilia59, fecharConta59 } from '../sistemas/familiaDaCasa59';
import { naEstrada70 } from '../sistemas/estrada70';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { portaPadrao70 } from '../sistemas/portas70';
import { faixaDaCasa58 } from '../sistemas/posse58';
import { CASOS70, FUNCOES70, HISTORIAS70, nomeDaFuncao70, type CasoPadrao70, type CtxPadrao70, type Funcao70, type OpcaoPadrao70 } from './dadosPadrao70';
import { dizer70, gastar70, humor70, laco70, podePagar70, preco70, presoOuMenor70, redondo70, semRepetir70 } from './efeitos70';

export interface Trabalha70 {
  p: Pessoa; funcao: Funcao70; desde: number;
  /** Salário por mês, em valor de base. */
  mes: number;
  /** 0 a 100: como a pessoa se sente trabalhando aqui. */
  laco: number;
  historia: string;
  /** De quem cuida (a criança, a pessoa mais velha). */
  quem?: string;
  /** Pago por uma conta que já existia: a babá da VIDA 59 ou a cuidadora do mês. */
  conta?: 'baba59' | 'cuidadora';
  /** Só três dias por semana, por corte. */
  meio?: true;
  /** Estuda com a sua ajuda, até quando. */
  curso?: number;
}
export interface CasoVivo70 { id: string; quem: string; b?: string; t: number }
export interface Padrao70 {
  desde: number; cidade: string;
  equipe: Trabalha70[];
  procura?: { t: number; funcao: Funcao70; quem?: string; gente: Trabalha70[] };
  antigos: { quem: Trabalha70; ate: number; porque: string }[];
  casos: CasoVivo70[];
  vistas: string[];
  /** O que a casa sente com o jeito de viver, 0 a 100. */
  clima: number;
  /** A renda do mês no ano passado, para notar a queda. */
  renda?: number;
  queda?: { t: number; de: number; para: number };
  reacoes?: { t: number; oque: string; falas: { id: string; nome: string; texto: string }[] };
  emprestimos: { id: string; quem: string; valor: number; volta: number }[];
  socios: { quem: string; ano: number; ate: number }[];
  cortou?: number;
  diario: { t: number; texto: string }[];
}
export type OpPadrao70 =
  | { o: 'padrao70'; acao: 'procurar'; funcao: Funcao70; quem?: string }
  | { o: 'padrao70'; acao: 'contratar' | 'dispensar' | 'voltar' | 'meio'; pessoa: string }
  | { o: 'padrao70'; acao: 'conhecer' }
  | { o: 'padrao70'; acao: 'cortar'; oque: 'gastos' | 'salarios' }
  | { o: 'padrao70'; acao: 'caso'; id: string; opcao: string };

/* ------------------------------------------------------------------ a leitura */

const daCasa = (v: Vida) => moraCom(v).filter(p => !p.especie && !!p.nome);
const custoLocal = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
export const salario70 = (v: Vida, e: Trabalha70): number => redondo70(e.mes * (e.meio ? 0.6 : 1) * custoLocal(v));
export const equipe70 = (v: Vida): Trabalha70[] => v.padrao70?.equipe ?? [];
export const lacoEmPalavras70 = (n: number): string => (n >= 75 ? 'De confiança' : n >= 50 ? 'Contente aqui' : n >= 28 ? 'Só trabalha' : 'Procura outra casa');
export const climaDaCasa70 = (v: Vida): number => { const x = v.padrao70, g = x?.equipe ?? []; return Math.round(((x?.clima ?? 60) * 2 + (g.length ? g.reduce((s, e) => s + e.laco, 0) / g.length : 60)) / 3); };
/** De quem dá para cuidar: a criança em casa, a pessoa mais velha da família por perto. */
export function quemPrecisa70(v: Vida, f: Funcao70): Pessoa[] {
  if (f === 'baba') return daCasa(v).filter(p => idadePessoa(v, p) < 10 && ['filho', 'enteado', 'neto', 'irmao'].includes(v.vinculos[p.id]?.parentesco ?? ''));
  if (f === 'cuidador') return vinculosVivos(v).filter(({ p, vin }) => ['mae', 'pai', 'avo', 'sogro'].includes(vin.parentesco ?? '') && p.municipioId === v.moradia.municipioId && idadePessoa(v, p) >= 70 && !vin.ruptura).map(x => x.p);
  return [];
}
/** As contas antigas que ainda não têm nome aqui. */
function contasSemNome(v: Vida): { funcao: 'baba' | 'cuidador'; quem: string; conta: 'baba59' | 'cuidadora' }[] {
  const tem = (f: Funcao70, q: string) => equipe70(v).some(e => e.funcao === f && e.quem === q);
  return [
    ...contasDaFamilia59(v).filter(c => c.tipo === 'baba' && !tem('baba', c.pessoa)).map(c => ({ funcao: 'baba' as const, quem: c.pessoa, conta: 'baba59' as const })),
    ...Object.keys(v.fatos).filter(k => k.startsWith('paga_cuidadora_')).map(k => k.slice('paga_cuidadora_'.length)).filter(id => v.pessoas[id]?.vivo && !tem('cuidador', id)).map(id => ({ funcao: 'cuidador' as const, quem: id, conta: 'cuidadora' as const }))
  ];
}
export const semNome70 = (v: Vida): string[] => contasSemNome(v).map(c => `${c.funcao === 'baba' ? 'a babá' : 'a cuidadora'} de ${v.pessoas[c.quem].nome}`);

const porqueNao = (v: Vida, f: Funcao70): string | undefined => {
  if (equipe70(v).some(e => e.funcao === f && f !== 'baba' && f !== 'cuidador')) return 'Já tem alguém nisso.';
  if (f === 'motorista' && !v.financas.bens.some(b => b.tipo === 'veiculo')) return 'Precisa de um carro na garagem.';
  if (f === 'jardineiro' && !(v.moradia.modeloId && modeloMoradia(v.moradia.modeloId).casa)) return 'Precisa de uma casa com quintal.';
  if ((f === 'baba' || f === 'cuidador') && !quemPrecisa70(v, f).some(p => livre(v, f, p.id))) return f === 'baba' ? 'Não há criança com menos de 10 anos sem babá em casa.' : 'Ninguém da família por perto, com 70 anos ou mais, precisa disso agora.';
  return undefined;
};
const livre = (v: Vida, f: Funcao70, id: string) => !equipe70(v).some(e => e.funcao === f && e.quem === id) && !contasSemNome(v).some(c => c.funcao === f && c.quem === id);

/** Para onde vai o mês, em quatro linhas. */
export function mes70(v: Vida): { entra: number; sai: number; sobra: number; equipe: number; casa: number; parentes: number; resto: number } {
  const o = orcamento(v), soma = (f: (r: string, g: string) => boolean) => o.saidas.filter(l => f(l.rotulo, l.grupo)).reduce((s, l) => s - l.valor, 0);
  const daEquipe = (r: string) => /^(Salário de |Babá de |Cuidadora de )/.test(r), daFamilia = (r: string) => /^(Ajuda para |Mesada de |Casa de repouso de )/.test(r);
  const equipe = soma(r => daEquipe(r)), parentes = soma(r => daFamilia(r)), casa = soma((r, g) => !daEquipe(r) && !daFamilia(r) && (g === 'moradia' || g === 'casa'));
  return { entra: o.renda, sai: o.despesa, sobra: o.sobra, equipe, casa, parentes, resto: o.despesa - equipe - casa - parentes };
}
GASTOS_DO_MES.push(v => equipe70(v).filter(e => !e.conta).flatMap(e => [
  { rotulo: `Salário de ${e.p.nome} (${nomeDaFuncao70(e.funcao, e.p.genero)})`, valor: salario70(v, e), grupo: 'casa' as const },
  ...(e.curso && v.t < e.curso ? [{ rotulo: `Curso de ${e.p.nome}`, valor: preco70(v, 600), grupo: 'outros' as const }] : [])
]));

/* ------------------------------------------------------------------ o estado */

function abrir(v: Vida): Padrao70 {
  return (v.padrao70 ??= { desde: v.t, cidade: v.moradia.municipioId, equipe: [], antigos: [], casos: [], vistas: [], clima: 60, emprestimos: [], socios: [], diario: [] });
}
const anotar = (x: Padrao70, t: number, texto: string) => { x.diario = [{ t, texto }, ...x.diario].slice(0, 14); };
/** Uma pessoa inteira (nome, rosto, jeito), que não entra em `v.pessoas`. */
function alguem(v: Vida, r: Rng, funcao: Funcao70, quem?: string, sempre?: Genero): Trabalha70 {
  const d = FUNCOES70[funcao];
  const genero = sempre ?? (funcao === 'baba' || funcao === 'governanta' ? (r.chance(0.85) ? 'feminino' as const : 'masculino' as const) : funcao === 'cuidador' || funcao === 'cozinheira' ? (r.chance(0.7) ? 'feminino' as const : 'masculino' as const) : r.chance(0.2) ? 'feminino' as const : 'masculino' as const);
  const p = criarPessoa(v, r, { idade: r.int(d.idade[0], d.idade[1]), genero, municipioId: v.moradia.municipioId });
  delete v.pessoas[p.id];
  p.ocupacao = nomeDaFuncao70(funcao, p.genero);
  const mes = Math.round(d.mes * (0.88 + r.next() * 0.3) / 50) * 50;
  p.renda = Math.round(mes * custoLocal(v));
  const usadas = new Set([...equipe70(v), ...(v.padrao70?.antigos ?? []).map(a => a.quem)].map(e => e.historia)), livres = HISTORIAS70.filter(h => !usadas.has(h));
  return { p, funcao, desde: v.t, mes, laco: 48 + r.int(0, 10), historia: r.pick(livres.length ? livres : HISTORIAS70), quem };
}
/** A babá e a cuidadora que já eram pagas ganham nome, com a mesma conta de sempre. */
function darNome(v: Vida): string[] {
  const x = abrir(v), out: string[] = [];
  for (const c of contasSemNome(v)) {
    const r = rngDe(v.id, 'padrao70', 'nome', c.quem, v.t), e = alguem(v, r, c.funcao, c.quem, 'feminino'); // a conta antiga já dizia "ela"
    const preco = contasDaFamilia59(v).find(k => k.tipo === 'baba' && k.pessoa === c.quem)?.mes;
    e.conta = c.conta; e.mes = preco ?? 2800; e.laco = 58;
    x.equipe.push(e); out.push(`${e.p.nome} cuida de ${v.pessoas[c.quem].nome}`);
  }
  return out;
}
function tirar(v: Vida, e: Trabalha70, porque: string): void {
  const x = abrir(v);
  x.equipe = x.equipe.filter(k => k !== e);
  x.casos = x.casos.filter(c => c.quem !== e.p.id && c.b !== e.p.id);
  if (e.conta === 'baba59' && e.quem) fecharConta59(v, e.quem, 'baba');
  if (e.conta === 'cuidadora' && e.quem) delete v.fatos[`paga_cuidadora_${e.quem}`];
  x.antigos = [...x.antigos, { quem: { ...e, conta: undefined, curso: undefined }, ate: v.t, porque }].slice(-10);
  anotar(x, v.t, porque);
  // Quem saiu bem depois de anos continua na sua vida, como gente conhecida.
  if (e.laco >= 75 && v.t - e.desde >= 36 && !v.pessoas[e.p.id]) {
    v.pessoas[e.p.id] = { ...e.p };
    vincular(v, v.pessoas[e.p.id], { origem: 'apresentado', proximidade: 45, estagio: 'conhecido' });
    lembrarCom(v, e.p.id, `Trabalhou na sua casa por ${Math.floor((v.t - e.desde) / 12)} anos.`, 'casa', 2);
  }
}

/* ------------------------------------------------------------------ os casos */

const modelo = (id: string): CasoPadrao70 | undefined => CASOS70.find(c => c.id === id);
function contexto(v: Vida, c: { id: string; quem: string; b?: string }): CtxPadrao70 | undefined {
  const e = equipe70(v).find(k => k.p.id === c.quem), p = e?.p ?? v.pessoas[c.quem];
  if (!p?.vivo) return undefined;
  const par = v.vinculos[p.id]?.parentesco;
  return { v, a: p, A: p.nome, f: e ? nomeDaFuncao70(e.funcao, p.genero) : par ? rotuloParentesco(p, par) : 'da família', funcao: e?.funcao, B: equipe70(v).find(k => k.p.id === c.b)?.p.nome ?? '', quem: (e?.quem && v.pessoas[e.quem]?.nome) || '', anos: e ? Math.floor((v.t - e.desde) / 12) : 0 };
}
const custoDoCaso = (v: Vida, m: CasoPadrao70, o: OpcaoPadrao70): number => preco70(v, (o.x === 'emprestimo' || o.x === 'socio') ? m.valor ?? 0 : o.e.custo ?? 0);
const FALA_X = (v: Vida, c: CtxPadrao70, x: NonNullable<OpcaoPadrao70['x']>): string => ({
  emprestimo: 'Pode voltar em dois anos, ou não.', socio: 'Pode render por cinco anos, ou fechar.', curso: `São ${fmt(preco70(v, 600))} por mês, por dois anos; depois ${c.A} pode seguir outro caminho.`, aumento: 'O salário sobe 12%.', sai: `${c.A} deixa a casa.`
})[x];
export interface CasoNaTela70 { id: string; quem: Pessoa; titulo: string; sobre: string; texto: string; daEquipe: boolean; opcoes: { id: string; rotulo: string; efeito: string }[] }
export function casosDoPadrao70(v: Vida): CasoNaTela70[] {
  return (v.padrao70?.casos ?? []).flatMap(k => {
    const m = modelo(k.id), c = contexto(v, k);
    if (!m || !c) return [];
    return [{
      id: k.id, quem: c.a, titulo: m.titulo(c), sobre: `${c.A}, ${c.f}${m.valor ? `. O pedido é de ${fmt(preco70(v, m.valor))}` : ''}`, texto: m.texto(c), daEquipe: m.de === 'equipe',
      opcoes: m.opcoes(c).map(o => { const custo = custoDoCaso(v, m, o); return { id: o.id, rotulo: o.rotulo, efeito: `${dizer70({ ...o.e, custo: custo || undefined }, { a: c.A, b: c.B, laco: 'o laço com' }, custo)}${o.x ? ` ${FALA_X(v, c, o.x)}` : ''}` }; })
    }];
  });
}
function mexer(v: Vida, id: string | undefined, n?: number): void {
  if (!id || !n) return;
  const e = equipe70(v).find(k => k.p.id === id);
  if (e) e.laco = clamp(e.laco + n); else laco70(v, id, n);
}

/* ------------------------------------------------------------------ as ações */

export function dispPadrao70(v: Vida, op: OpPadrao70): Veredito {
  const nao = presoOuMenor70(v, idade(v), 21);
  if (nao) return nao;
  if (v.moradia.tipo === 'pais' || v.moradia.tipo === 'parente') return bloqueio('requisito', 'A casa é de outra pessoa.');
  const x = v.padrao70;
  switch (op.acao) {
    case 'conhecer': return semNome70(v).length ? PERMITIDO : bloqueio('impossivel', 'Você já conhece quem trabalha aqui.');
    case 'procurar': {
      if (!FUNCOES70[op.funcao]) return bloqueio('impossivel', 'Essa função não existe.');
      if (faixaDaCasa58(v) < 3) return bloqueio('requisito', 'A casa ainda não comporta um salário a mais.');
      if (v.moradia.tipo === 'republica') return bloqueio('requisito', 'Numa república, não.');
      if (equipe70(v).length >= 6) return bloqueio('incompativel', 'Já são seis pessoas trabalhando aqui.');
      const p = porqueNao(v, op.funcao);
      if (p) return bloqueio('requisito', p);
      if ((op.funcao === 'baba' || op.funcao === 'cuidador') && !(op.quem && quemPrecisa70(v, op.funcao).some(k => k.id === op.quem) && livre(v, op.funcao, op.quem))) return bloqueio('requisito', 'Escolha de quem vai cuidar.');
      return x?.procura?.t === v.t && x.procura.funcao === op.funcao && x.procura.quem === op.quem ? bloqueio('incompativel', 'Você já conversou com quem apareceu este ano.') : PERMITIDO;
    }
    case 'contratar': {
      const e = x?.procura?.gente.find(k => k.p.id === op.pessoa);
      if (!e) return bloqueio('impossivel', 'Essa pessoa já arrumou outro lugar.');
      const p = porqueNao(v, e.funcao) ?? (e.quem && !livre(v, e.funcao, e.quem) ? 'Já tem alguém nisso.' : undefined);
      if (p) return bloqueio('incompativel', p);
      return mes70(v).sobra + v.financas.conta / 24 < salario70(v, e) ? bloqueio('requisito', `O salário de ${fmt(salario70(v, e))} não cabe no mês.`) : PERMITIDO;
    }
    case 'dispensar': case 'meio': {
      const e = x?.equipe.find(k => k.p.id === op.pessoa);
      if (!e) return bloqueio('impossivel', 'Essa pessoa não trabalha mais aqui.');
      if (op.acao === 'dispensar') return PERMITIDO;
      return e.conta ? bloqueio('incompativel', 'O combinado dessa conta é mês inteiro.') : PERMITIDO;
    }
    case 'voltar': {
      const a = x?.antigos.find(k => k.quem.p.id === op.pessoa);
      if (!a || v.t - a.ate > 60) return bloqueio('impossivel', 'Já faz tempo demais.');
      if (a.quem.laco < 28) return bloqueio('incompativel', `${a.quem.p.nome} não quer voltar.`);
      const p = porqueNao(v, a.quem.funcao) ?? (a.quem.quem && (!quemPrecisa70(v, a.quem.funcao).some(k => k.id === a.quem.quem) || !livre(v, a.quem.funcao, a.quem.quem)) ? 'Quem precisava de cuidado já não precisa.' : undefined);
      if (p) return bloqueio('incompativel', p);
      return mes70(v).sobra + v.financas.conta / 24 < salario70(v, a.quem) ? bloqueio('requisito', 'O salário não cabe no mês.') : PERMITIDO;
    }
    case 'cortar':
      if (x?.cortou === v.t) return bloqueio('incompativel', 'Um corte por ano. A casa ainda está se ajustando.');
      if (op.oque === 'gastos') return v.financas.estilo === 'apertado' ? bloqueio('incompativel', 'Já está no mínimo.') : PERMITIDO;
      return equipe70(v).some(e => !e.conta) ? PERMITIDO : bloqueio('requisito', 'Ninguém recebe salário aqui.');
    case 'caso': {
      const k = x?.casos.find(c => c.id === op.id), m = k && modelo(k.id), c = k && contexto(v, k), o = c && m?.opcoes(c).find(y => y.id === op.opcao);
      return !o ? bloqueio('impossivel', 'Isso já se resolveu.') : podePagar70(v, custoDoCaso(v, m!, o));
    }
  }
}

const DESCE: Record<EstiloDeVida, EstiloDeVida> = { folgado: 'confortavel', confortavel: 'modesto', modesto: 'apertado', apertado: 'apertado' };
/** O que cada pessoa da casa diz de um corte, pelo jeito e pela idade; e o quanto isso pesa. */
function reagir(v: Vida, oque: string, r: Rng): void {
  const x = abrir(v), falas: { id: string; nome: string; texto: string }[] = [];
  for (const p of daCasa(v)) {
    const i = idadePessoa(v, p), t = p.temperamento;
    if (i < 4) continue;
    const mal = i >= 11 && i < 19 ? r.chance(0.7) : t.estabilidade + t.responsabilidade < r.next() * 1.4 - 0.4;
    const texto = i < 11 ? r.pick(['Perguntou se ainda vai ter bolo no aniversário.', 'Ofereceu o cofrinho.', 'Quis saber se vocês ficaram pobres.'])
      : i < 19 ? (mal ? r.pick(['Bateu a porta do quarto e disse que a vida acabou.', 'Quis saber o que vai dizer para os amigos.', 'Ficou dois dias sem jantar com vocês.']) : r.pick(['Cancelou a viagem da turma sem ninguém pedir.', 'Arrumou um jeito de ganhar o próprio dinheiro.']))
        : mal ? r.pick(['Achou exagero e disse isso três vezes.', 'Descobriu pelo extrato, e esse foi o problema.', 'Lembrou que avisou.']) : r.pick(['Fez uma planilha antes de você terminar a frase.', 'Disse que já viveu com menos e que era bom.', 'Pegou a sua mão e perguntou o que mais dá para cortar.']);
    falas.push({ id: p.id, nome: p.nome, texto });
    laco70(v, p.id, mal ? -4 : 2);
    x.clima = clamp(x.clima + (mal ? -5 : 2));
  }
  for (const e of x.equipe) { const mal = e.laco < 50; falas.push({ id: e.p.id, nome: e.p.nome, texto: mal ? 'Perguntou se é para procurar outra casa.' : 'Disse que pode contar com o trabalho.' }); if (mal) e.laco = clamp(e.laco - 5); }
  x.reacoes = { t: v.t, oque, falas: falas.slice(0, 8) };
}

export function fazerPadrao70(v: Vida, op: OpPadrao70): string {
  const x = abrir(v), r = rngDe(v.id, 'padrao70', op.acao, v.t, v.seq);
  switch (op.acao) {
    case 'conhecer': return `${listaNatural(darNome(v))}. O salário já estava na conta do mês.`;
    case 'procurar': {
      x.procura = { t: v.t, funcao: op.funcao, quem: op.quem, gente: [alguem(v, r, op.funcao, op.quem), alguem(v, r, op.funcao, op.quem)] };
      return `Duas pessoas vieram conversar: ${listaNatural(x.procura.gente.map(e => e.p.nome))}.`;
    }
    case 'contratar': {
      const e = x.procura!.gente.find(k => k.p.id === op.pessoa)!;
      e.desde = v.t; x.equipe.push(e); x.procura = { ...x.procura!, gente: [] }; x.clima = clamp(x.clima + 3);
      const nome = nomeDaFuncao70(e.funcao, e.p.genero);
      anotar(x, v.t, `${e.p.nome} começou a trabalhar aqui.`);
      escrever(v, { texto: `Contratou ${e.p.nome} como ${nome}${e.quem ? ` de ${v.pessoas[e.quem].nome}` : ''}.`, relevancia: 'cotidiano', tema: 'casa', escolha: true });
      return `${e.p.nome} começa na segunda. São ${fmt(salario70(v, e))} por mês.`;
    }
    case 'dispensar': {
      const e = x.equipe.find(k => k.p.id === op.pessoa)!, aviso = e.conta ? 0 : salario70(v, e);
      if (aviso) gastar70(v, `Acerto com ${e.p.nome}`, aviso);
      e.laco = clamp(e.laco - 12); x.clima = clamp(x.clima - (e.laco >= 50 ? 8 : 2));
      const cuida = e.quem ? v.pessoas[e.quem] : undefined;
      if (cuida?.vivo && v.vinculos[cuida.id]) laco70(v, cuida.id, -4);
      tirar(v, e, `${e.p.nome} não trabalha mais aqui.`);
      return `${e.p.nome} recebeu ${aviso ? `o acerto de ${fmt(aviso)}` : 'o mês'} e se despediu de um por um. ${cuida ? `${cuida.nome} perguntou por ${flex(e.p.genero, 'ele', 'ela', 'elu')} a semana inteira.` : FUNCOES70[e.funcao].sozinho}`;
    }
    case 'voltar': {
      const a = x.antigos.find(k => k.quem.p.id === op.pessoa)!;
      x.antigos = x.antigos.filter(k => k !== a);
      x.equipe.push({ ...a.quem, desde: v.t, laco: clamp(a.quem.laco + 6), meio: undefined }); x.clima = clamp(x.clima + 5);
      anotar(x, v.t, `${a.quem.p.nome} voltou.`);
      return `${a.quem.p.nome} voltou. Pediu um dia de folga a mais, e você deu.`;
    }
    case 'meio': {
      const e = x.equipe.find(k => k.p.id === op.pessoa)!;
      e.meio = e.meio ? undefined : true; e.laco = clamp(e.laco + (e.meio ? -9 : 9));
      return e.meio ? `${e.p.nome} passou a vir três dias por semana, por ${fmt(salario70(v, e))}.` : `${e.p.nome} voltou a vir a semana inteira, por ${fmt(salario70(v, e))}.`;
    }
    case 'cortar': {
      x.cortou = v.t; x.queda = undefined;
      const antes = mes70(v).sai;
      if (op.oque === 'gastos') v.financas.estilo = DESCE[v.financas.estilo];
      else for (const e of x.equipe) if (!e.conta) { e.mes = Math.round(e.mes * 0.85 / 10) * 10; e.laco = clamp(e.laco - 14); }
      reagir(v, op.oque === 'gastos' ? 'O corte nos gastos da casa' : 'O corte nos salários', r);
      const menos = antes - mes70(v).sai;
      anotar(x, v.t, op.oque === 'gastos' ? 'A casa cortou gastos.' : 'Os salários da casa caíram 15%.');
      return `${menos > 0 ? `Saem ${fmt(menos)} a menos por mês. ` : ''}Cada pessoa da casa reagiu do seu jeito.`;
    }
    case 'caso': {
      const k = x.casos.find(c => c.id === op.id)!, m = modelo(k.id)!, c = contexto(v, k)!, o = m.opcoes(c).find(y => y.id === op.opcao)!, custo = custoDoCaso(v, m, o);
      x.casos = x.casos.filter(y => y !== k);
      if (custo) gastar70(v, o.x === 'emprestimo' ? `Empréstimo para ${c.A}` : o.x === 'socio' ? `Sociedade com ${c.A}` : m.de === 'parente' ? `Ajuda para ${c.A}` : `A casa: ${c.A}`, custo);
      humor70(v, o.e); mexer(v, k.quem, o.e.a); mexer(v, k.b, o.e.b);
      const e = x.equipe.find(y => y.p.id === k.quem);
      if (o.x === 'emprestimo') x.emprestimos.push({ id: `${m.id}${v.t}`, quem: k.quem, valor: custo, volta: v.t + 24 });
      if (o.x === 'socio') x.socios.push({ quem: k.quem, ano: Math.round(custo * 0.28), ate: v.t + 60 });
      if (o.x === 'curso' && e) e.curso = v.t + 24;
      if (o.x === 'aumento' && e) e.mes = Math.round(e.mes * 1.12 / 10) * 10;
      if (o.x === 'sai' && e) tirar(v, e, `${c.A} foi trabalhar em outra casa.`);
      if (m.de === 'parente' && v.vinculos[k.quem]) { lembrarCom(v, k.quem, `${m.titulo(c)}: ${o.rotulo.toLowerCase()}.`, (o.e.a ?? 0) >= 0 ? 'apoio' : 'conflito', 1); if (custo) escrever(v, { texto: `Ajudou ${c.A} com ${fmt(custo)}.`, relevancia: 'cotidiano', tema: 'familia', pessoas: [k.quem], escolha: true }); }
      anotar(x, v.t, `${m.titulo(c)}: ${o.rotulo.toLowerCase()}.`);
      return o.diz;
    }
  }
}
registrarExtra38(['padrao70'], dispPadrao70 as never, fazerPadrao70 as never);

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const x = v.padrao70;
  if (!x) return;
  for (const k of x.casos) { const m = modelo(k.id), c = contexto(v, k); mexer(v, k.quem, -5); if (m && c) anotar(x, v.t - 12, `${m.titulo(c)}: ficou sem resposta.`); }
  x.casos = [];
  if (x.procura) x.procura = undefined;
});

export function anoDoPadrao70(v: Vida): void {
  if (!v.padrao70 && !portaPadrao70(v)) return;
  const x = abrir(v), r = rngDe(v.id, 'padrao70', 'ano', v.t);
  const semCasa = v.moradia.tipo === 'pais' || v.moradia.tipo === 'parente' || !!v.justica?.prisao;
  // Mudou de cidade, foi preso, voltou para a casa de alguém: quem trabalhava aqui fica onde está.
  if (x.equipe.length && (x.cidade !== v.moradia.municipioId || semCasa)) {
    const nomes = x.equipe.map(e => e.p.nome);
    for (const e of [...x.equipe]) tirar(v, e, semCasa ? `${e.p.nome} saiu quando a casa fechou.` : `${e.p.nome} ficou na outra cidade.`);
    escrever(v, { texto: `${listaNatural(nomes)} ${nomes.length > 1 ? 'deixaram' : 'deixou'} de trabalhar na casa.`, relevancia: 'cotidiano', tema: 'casa' });
  }
  x.cidade = v.moradia.municipioId;
  if (semCasa) return;
  darNome(v);
  // De quem se cuidava: a criança cresceu, a pessoa morreu, a conta antiga venceu.
  for (const e of [...x.equipe]) {
    if (!e.quem) continue;
    const q = v.pessoas[e.quem], acabou = !q?.vivo || (e.funcao === 'baba' && idadePessoa(v, q) >= 12) || (e.conta === 'baba59' && !contasDaFamilia59(v).some(c => c.tipo === 'baba' && c.pessoa === e.quem)) || (e.conta === 'cuidadora' && v.fatos[`paga_cuidadora_${e.quem}`] === undefined);
    if (acabou) tirar(v, e, q?.vivo ? (e.funcao === 'baba' ? `${q.nome} cresceu, e ${e.p.nome} se despediu.` : `${e.p.nome} terminou o trabalho com ${q.nome}.`) : `${e.p.nome} ficou até o fim e ajudou a arrumar o quarto.`);
  }
  // O bem que a casa cuidada faz, com teto; e o laço que anda.
  let estresse = 0, feliz = 0, saude = 0;
  const m = mes70(v), aperto = m.sobra < 0 && v.financas.conta <= 0;
  for (const e of [...x.equipe]) {
    const g = FUNCOES70[e.funcao].ganho, k = e.meio ? 0.5 : 1;
    estresse += (g.estresse ?? 0) * k; feliz += (g.feliz ?? 0) * k; saude += (g.saude ?? 0) * k;
    e.p.renda = salario70(v, e);
    e.laco = clamp(e.laco + r.int(-3, 4) + (aperto ? -14 : 0) + (e.meio ? -2 : 0) + (e.laco > 80 ? -2 : 0));
    if (e.curso && v.t >= e.curso) { e.curso = undefined; anotar(x, v.t, `${e.p.nome} se formou.`); if (r.chance(0.45)) { tirar(v, e, `${e.p.nome} se formou e foi trabalhar na área.`); continue; } }
    if (r.chance(e.laco < 25 ? 0.55 : idadePessoaDe(v, e.p) >= 68 ? 0.4 : 0.03)) { const texto = e.laco < 25 ? `${e.p.nome} foi trabalhar em outra casa.` : idadePessoaDe(v, e.p) >= 68 ? `${e.p.nome} se aposentou.` : `${e.p.nome} voltou para perto da família.`; tirar(v, e, texto); escrever(v, { texto, relevancia: 'cotidiano', tema: 'casa' }); }
  }
  if (x.equipe.length || estresse) humor70(v, { estresse: Math.max(-6, Math.round(estresse)), feliz: Math.min(2, Math.round(feliz)), saude: Math.min(1, Math.round(saude)) });
  x.clima = clamp(x.clima + (x.clima < 60 ? 3 : x.clima > 70 ? -2 : 0));
  // O dinheiro que volta (ou não).
  for (const k of x.emprestimos.filter(y => v.t >= y.volta)) {
    const p = v.pessoas[k.quem], nome = p?.nome ?? 'a família', honesto = p ? p.temperamento.responsabilidade * 0.25 : 0;
    if (p?.vivo && r.chance(0.5 + honesto)) { gastar70(v, `${nome} pagou o empréstimo`, -k.valor); anotar(x, v.t, `${nome} devolveu ${fmt(k.valor)}.`); escrever(v, { texto: `${nome} devolveu os ${fmt(k.valor)} do empréstimo.`, relevancia: 'cotidiano', tema: 'dinheiro', tom: 'bom', pessoas: p ? [p.id] : undefined }); }
    else { if (p?.vivo) laco70(v, p.id, -5); anotar(x, v.t, `O empréstimo de ${nome} não voltou.`); escrever(v, { texto: `Os ${fmt(k.valor)} emprestados para ${nome} não voltaram.`, relevancia: 'cotidiano', tema: 'dinheiro', tom: 'ruim', pessoas: p ? [p.id] : undefined }); }
  }
  x.emprestimos = x.emprestimos.filter(y => v.t < y.volta);
  for (const s of [...x.socios]) {
    const p = v.pessoas[s.quem];
    if (!p?.vivo || r.chance(0.16)) { x.socios = x.socios.filter(y => y !== s); anotar(x, v.t, `O negócio com ${p?.nome ?? 'a família'} fechou.`); escrever(v, { texto: `O negócio com ${p?.nome ?? 'a família'} fechou as portas.`, relevancia: 'cotidiano', tema: 'dinheiro', tom: 'ruim' }); continue; }
    gastar70(v, `Sua parte no negócio de ${p.nome}`, -s.ano);
    if (v.t >= s.ate) x.socios = x.socios.filter(y => y !== s);
  }
  // A queda da renda: a casa percebe.
  const antes = x.renda;
  x.renda = m.entra;
  if (antes !== undefined && antes > 0 && m.entra < antes * 0.7 && (x.equipe.length > 0 || faixaDaCasa58(v) >= 2)) {
    x.queda = { t: v.t, de: antes, para: m.entra }; x.clima = clamp(x.clima - 6);
    reagir(v, 'A renda da casa caiu', r); humor70(v, { estresse: 3 });
  } else if (x.queda && v.t - x.queda.t >= 24) x.queda = undefined;
  // O que pede resposta: uma história de quem trabalha aqui e um pedido da família.
  const por = (de: 'equipe' | 'parente', ids: { id: string; b?: string }[], chance: number) => {
    if (!ids.length || naEstrada70(v) || !r.chance(chance)) return;
    const q = r.pick(ids), cabem = CASOS70.filter(c => { const ctx = contexto(v, { id: c.id, quem: q.id, b: q.b }); return c.de === de && !!ctx && (c.cabe?.(ctx) ?? true); });
    if (!cabem.length) return;
    const c = r.pick(semRepetir70(cabem, x.vistas));
    x.casos.push({ id: c.id, quem: q.id, b: c.id === 'briga' ? q.b : undefined, t: v.t }); x.vistas = [...x.vistas, c.id].slice(-60);
  };
  por('equipe', x.equipe.map((e, k) => ({ id: e.p.id, b: x.equipe[k + 1]?.p.id ?? x.equipe[k - 1]?.p.id })), 0.75);
  if (faixaDaCasa58(v) >= 3) por('parente', vinculosVivos(v).filter(({ p, vin }) => ['irmao', 'meio_irmao', 'tio', 'primo', 'filho', 'enteado', 'sogro', 'mae', 'pai', 'genro'].includes(vin.parentesco ?? '') && !p.especie && !!p.nome && !vin.convivio.includes('casa') && !vin.ruptura && idadePessoa(v, p) >= 21 && idadePessoa(v, p) <= 82).map(x2 => ({ id: x2.p.id })), 0.55);
}
const idadePessoaDe = (v: Vida, p: Pessoa) => Math.floor((v.t - p.tNasc) / 12);
registrarGanchoDoAno39(v => anoDoPadrao70(v));
