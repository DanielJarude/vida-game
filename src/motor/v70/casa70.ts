/**
 * VIDA 70 · DIVIDIR A CASA COM AMIGOS. Quem mora tem nome, quarto e jeito; o clima com cada um sobe e desce com os
 * combinados (louça, visita, contas) e com o que acontece na casa. O desconto do aluguel sai de quem mora de verdade
 * (`sistemas/divide70`). Quem sai, sai por um motivo; quem morou bem junto continua na sua vida.
 *
 * Ninguém daqui usa o convívio 'casa' (é o da família e da parceria: a conta do mercado é por ele).
 * Estado: `v.casa70` (opcional). Nas vidas salvas antes, os moradores vêm de `divide_com_<id>`.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, parceiro } from '../nucleo';
import { dinheiro as fmt } from '../texto';
import { criarPessoa, vincular } from '../pessoas';
import { modeloMoradia } from '../dados/bens';
import { economiaLocal } from '../dados/lugares';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { CONTAS_DA_CASA, GASTOS_DO_MES, rendaPropriaMensal } from '../sistemas/dinheiro';
import { entraram70, mesmaCasa70, moradores70, porqueSaiu70, quartosParaDividir70, suaParte70, type Saida70 } from '../sistemas/divide70';
import { naEstrada70 } from '../sistemas/estrada70';
import { registrarExtra38 } from '../sistemas/extras38';
import { empregarAdulto } from '../sistemas/filhos';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { romper } from '../sistemas/lacos';
import { amigosParaDividir } from '../sistemas/moradia';
import { SITUACOES_CASA70, type CtxCasa70, type OpcaoCasa70, type SituacaoCasa70 } from './dadosCasa70';
import { dizer70, gastar70, humor70, laco70, podePagar70, preco70, presoOuMenor70, semRepetir70 } from './efeitos70';

export interface Regras70 { louca: 'rodizio' | 'cada' | 'paga'; visita: 'livre' | 'avisa' | 'nao'; contas: 'igual' | 'renda' }
export interface Morador70 { id: string; desde: number; clima: number; quarto: number; /** Divide o quarto com quem já morava (o id). */ com?: string }
export interface SituacaoViva70 { id: string; a: string; b?: string; t: number }
export interface Candidato70 { p: Pessoa; fala: string }
export interface Casa70 {
  desde: number;
  /** De que casa é este estado (a mudança de casa recomeça). */
  tCasa: number; cidade: string;
  moradores: Morador70[];
  regras: Regras70;
  /** O ano em que cada combinado mudou (um por ano). */
  mudou?: Partial<Record<keyof Regras70, number>>;
  situacoes: SituacaoViva70[];
  feitas: { id: string; titulo: string; texto: string; t: number }[];
  vistas: string[];
  anuncio?: { t: number; gente: Candidato70[] };
  bicho?: string;
  antigos: { id: string; nome: string; de: number; ate: number; porque: string }[];
  diario: { t: number; texto: string }[];
}
export type OpCasa70 =
  | { o: 'casa70'; acao: 'regra'; qual: keyof Regras70; valor: string }
  | { o: 'casa70'; acao: 'anunciar' | 'conhecer' | 'tirar_anuncio' }
  | { o: 'casa70'; acao: 'receber' | 'chamar' | 'pedir_sair'; pessoa: string }
  | { o: 'casa70'; acao: 'situacao'; id: string; opcao: string };

export const REGRAS70: { [K in keyof Regras70]: { nome: string; opcoes: Record<Regras70[K], { rotulo: string; sobre: string }> } } = {
  louca: { nome: 'A louça', opcoes: { rodizio: { rotulo: 'Rodízio na semana', sobre: 'Cada dia é de uma pessoa' }, cada: { rotulo: 'Cada um lava a sua', sobre: 'Sem dívida e sem favor' }, paga: { rotulo: 'Pagar diarista', sobre: 'Entra na conta, e o clima de todos melhora' } } },
  visita: { nome: 'Visita que dorme', opcoes: { livre: { rotulo: 'Livre', sobre: 'A luz e a água sobem um pouco' }, avisa: { rotulo: 'Avisar antes', sobre: 'Uma mensagem basta' }, nao: { rotulo: 'Só no fim de semana', sobre: 'Quem namora reclama' } } },
  contas: { nome: 'As contas', opcoes: { igual: { rotulo: 'Partes iguais', sobre: 'O total dividido por quem mora' }, renda: { rotulo: 'Quem ganha mais paga mais', sobre: 'A sua parte segue a sua renda' } } }
};
const PADRAO: Regras70 = { louca: 'rodizio', visita: 'avisa', contas: 'igual' };

/* ------------------------------------------------------------------ a leitura */

export const climaEmPalavras70 = (n: number): string => (n > 75 ? 'Parceria' : n > 50 ? 'Tudo certo' : n > 30 ? 'Clima ruim' : 'Quer sair');
const comParceria = (v: Vida) => { const p = parceiro(v); return !!p && p.vin.convivio.includes('casa'); };
export const casaAtual70 = (v: Vida): Casa70 | undefined => (mesmaCasa70(v) ? v.casa70 : undefined);
/** Quem mora, com o estado da casa. Antes da primeira ação, sai do que a vida já sabe (o amigo do contrato). */
export function quemMora70(v: Vida): { p: Pessoa; m: Morador70 }[] {
  const x = casaAtual70(v);
  return moradores70(v).map((p, k) => ({ p, m: x?.moradores.find(m => m.id === p.id) ?? { id: p.id, desde: v.moradia.tInicio, clima: climaInicial(v, p.id), quarto: k + 1 } }));
}
const climaInicial = (v: Vida, id: string) => clamp(50 + Math.round((v.vinculos[id]?.proximidade ?? 30) / 5), 40, 72);
export const vagas70 = (v: Vida): number => Math.max(0, (comParceria(v) ? 0 : quartosParaDividir70(v)) - quemMora70(v).filter(x => !x.m.com).length);
export const regrasDaCasa70 = (v: Vida): Regras70 => casaAtual70(v)?.regras ?? PADRAO;

/** O que cada pessoa prefere (estável: é do jeito dela). */
export function gosto70(v: Vida, p: Pessoa): { louca: Regras70['louca']; visita: Regras70['visita']; frase: string } {
  const r = rngDe(v.id, 'casa70', 'gosto', p.id), t = p.temperamento;
  const louca = t.responsabilidade > 0.35 ? 'rodizio' as const : r.pick(['rodizio', 'cada', 'cada'] as const);
  const visita = t.extroversao > 0.2 ? 'livre' as const : t.extroversao < -0.3 ? 'nao' as const : 'avisa' as const;
  const jeito = r.pick([
    ...(t.extroversao > 0 ? ['Canta no banho', 'Conhece o prédio inteiro', 'Fala com a televisão'] : ['Quase não se ouve chegar', 'Lê na escada quando quer silêncio', 'Passa o domingo no quarto']),
    ...(t.responsabilidade > 0 ? ['Etiqueta os potes', 'Paga antes de vencer', 'Rega as plantas de todo mundo'] : ['Esquece a luz acesa', 'Deixa a toalha na cadeira', 'Perde a chave uma vez por mês']),
    ...(t.afabilidade > 0 ? ['Faz café para dois', 'Pergunta como foi o dia'] : ['Não gosta de conversa antes das dez', 'Discute até a cor do pano de prato'])
  ]);
  const prefere = visita === 'livre' ? 'gosta de casa cheia' : visita === 'nao' ? 'prefere casa sem visita' : louca === 'rodizio' ? 'gosta de rodízio' : 'prefere cada um lavar a sua';
  return { louca, visita, frase: `${jeito}; ${prefere}.` };
}

export interface Contas70 { linhas: { rotulo: string; valor: number }[]; total: number; pessoas: number; parte: number; igual: number; republica: boolean }
const diarista = (v: Vida) => (regrasDaCasa70(v).louca === 'paga' ? preco70(v, 420) : 0);
const visitas = (v: Vida) => (regrasDaCasa70(v).visita === 'livre' && quemMora70(v).length ? preco70(v, 90) : 0);
/** As contas do mês. A sua parte é a mesma que entra no orçamento. */
export function contas70(v: Vida): Contas70 {
  const m = v.moradia, rep = m.tipo === 'republica', c = economiaLocal(m.municipioId).custo;
  const modelo = m.modeloId ? modeloMoradia(m.modeloId) : undefined;
  const linhas = [
    { rotulo: rep ? 'O seu quarto' : 'Aluguel', valor: Math.round(m.aluguel) },
    { rotulo: rep ? 'Luz, água e internet (a sua parte)' : 'Luz, água e internet', valor: Math.round(CONTAS_DA_CASA * c * (rep ? 0.4 : 1)) },
    ...(modelo?.condominio && !rep ? [{ rotulo: 'Condomínio', valor: Math.round(modelo.condominio * c) }] : []),
    ...(diarista(v) ? [{ rotulo: rep ? 'Diarista (a sua parte)' : 'Diarista', valor: rep ? Math.round(diarista(v) / 4) : diarista(v) }] : []),
    ...(visitas(v) ? [{ rotulo: rep ? 'O que as visitas gastam (a sua parte)' : 'O que as visitas gastam', valor: rep ? Math.round(visitas(v) / 4) : visitas(v) }] : [])
  ];
  const total = linhas.reduce((s, l) => s + l.valor, 0), n = quemMora70(v).length;
  return { linhas, total, pessoas: n + 1, parte: Math.round(total * (rep ? 1 : suaParte70(v, rendaPropriaMensal(v)))), igual: Math.round(total / (rep ? 1 : n + 1)), republica: rep };
}
GASTOS_DO_MES.push(v => {
  if (v.moradia.tipo !== 'aluguel' && v.moradia.tipo !== 'republica') return [];
  if (!casaAtual70(v) || !quemMora70(v).length) return [];
  const parte = v.moradia.tipo === 'republica' ? 1 / 4 : suaParte70(v, rendaPropriaMensal(v));
  return [
    { rotulo: 'Diarista da casa (a sua parte)', valor: Math.round(diarista(v) * parte), grupo: 'moradia' as const },
    { rotulo: 'O que as visitas gastam (a sua parte)', valor: Math.round(visitas(v) * parte), grupo: 'casa' as const }
  ].filter(l => l.valor > 0);
});

/* ------------------------------------------------------------------ o estado */

const ligar = (v: Vida) => { if (v.moradia.tipo === 'aluguel') v.moradia.divide = moradores70(v).length || undefined; };
const anotar = (x: Casa70, t: number, texto: string) => { x.diario = [{ t, texto }, ...x.diario].slice(0, 14); };

/** O estado desta casa. Mudou de casa: quem morava na outra vira história, e os combinados recomeçam. */
export function abrirCasa70(v: Vida): Casa70 {
  if (mesmaCasa70(v)) return v.casa70!;
  const velha = v.casa70;
  const ids = entraram70(v);
  const antigos = [...(velha?.antigos ?? []), ...(velha?.moradores ?? []).filter(m => !ids.includes(m.id)).map(m => ({ id: m.id, nome: v.pessoas[m.id]?.nome ?? 'Alguém', de: m.desde, ate: v.moradia.tInicio, porque: 'Você mudou de casa.' }))].slice(-20);
  const x: Casa70 = {
    desde: v.t, tCasa: v.moradia.tInicio, cidade: v.moradia.municipioId,
    moradores: ids.map((id, k) => ({ id, desde: v.moradia.tInicio, clima: climaInicial(v, id), quarto: k + 1 })),
    regras: { ...PADRAO }, situacoes: [], feitas: [], vistas: velha?.vistas ?? [], antigos, diario: velha?.diario ?? []
  };
  v.casa70 = x;
  return x;
}
const quartoLivre = (x: Casa70) => [1, 2, 3].find(q => !x.moradores.some(m => m.quarto === q)) ?? x.moradores.length + 1;
function entrar(v: Vida, p: Pessoa, com?: string): void {
  const x = abrirCasa70(v);
  x.moradores.push({ id: p.id, desde: v.t, clima: climaInicial(v, p.id), quarto: com ? x.moradores.find(m => m.id === com)?.quarto ?? 1 : quartoLivre(x), com });
  v.fatos[`divide_com_${p.id}`] = v.t;
  lembrarCom(v, p.id, 'Vocês passaram a dividir a casa.', 'casa', 2);
  anotar(x, v.t, `${p.nome} entrou na casa.`);
  ligar(v);
}

const DE_SAIDA: Record<Saida70, (n: string) => string> = {
  morte: n => `${n} não está mais aqui. O quarto ficou fechado por um tempo.`,
  cidade: n => `${n} mudou de cidade e entregou o quarto.`,
  casou: n => `${n} foi morar com quem casou.`,
  briga: n => `${n} saiu depois da briga com você.`,
  sumiu: n => `${n} saiu da casa.`
};
/** A pessoa deixa a casa: a conta se ajusta, e o que foi a convivência decide o que fica entre vocês. */
function sair(v: Vida, id: string, porque: string, amizade = true): void {
  const x = abrirCasa70(v), m = x.moradores.find(k => k.id === id);
  if (!m) return;
  const p = v.pessoas[id], vin = v.vinculos[id], nome = p?.nome ?? 'Alguém', anos = (v.t - m.desde) / 12;
  x.moradores = x.moradores.filter(k => k.id !== id && k.com !== id);
  x.situacoes = x.situacoes.filter(s => s.a !== id && s.b !== id);
  x.antigos = [...x.antigos, { id, nome, de: m.desde, ate: v.t, porque }].slice(-20);
  anotar(x, v.t, porque);
  if (p?.vivo && vin && amizade) {
    lembrarCom(v, id, porque, 'casa', 1);
    if (m.clima >= 65 && anos >= 1 && !vin.parentesco && !vin.romance && !vin.ruptura) {
      if (vin.estagio === 'conhecido' || vin.estagio === 'colega' || vin.estagio === undefined || (vin.estagio === 'amigo' && m.clima >= 80 && anos >= 2)) {
        vin.estagio = vin.estagio === 'amigo' ? 'amigo_proximo' : 'amigo';
        lembrarCom(v, id, 'A casa acabou, a amizade não.', 'amizade', 2);
      }
      vin.proximidade = clamp(Math.max(vin.proximidade, 50) + 4); vin.aproximacao = v.t;
    }
  }
  ligar(v);
}

const ctx = (v: Vida, s: { a: string; b?: string }): CtxCasa70 | undefined => {
  const a = v.pessoas[s.a], b = s.b ? v.pessoas[s.b] : undefined;
  return a ? { v, a, b, A: a.nome, B: b?.nome ?? '' } : undefined;
};
const FALA_X: Record<NonNullable<OpcaoCasa70['x']>, (c: CtxCasa70) => string> = {
  sai_a: c => `${c.A} sai da casa e a sua parte do aluguel aumenta.`, sai_b: c => `${c.B} sai da casa e a sua parte do aluguel aumenta.`,
  par: () => 'Entra mais uma pessoa, e a parte de cada um cai.', bicho: () => 'A casa ganha um gato.',
  louca_cada: () => 'O combinado da louça muda.', visita_nao: () => 'O combinado das visitas muda.'
};
export interface SituacaoNaTela70 { id: string; a: Pessoa; titulo: string; texto: string; opcoes: { id: string; rotulo: string; efeito: string }[] }
const modeloSit = (id: string): SituacaoCasa70 | undefined => SITUACOES_CASA70.find(s => s.id === id);
export function situacoesDaCasa70(v: Vida): SituacaoNaTela70[] {
  return (casaAtual70(v)?.situacoes ?? []).flatMap(s => {
    const c = ctx(v, s), d = modeloSit(s.id);
    if (!c || !d) return [];
    return [{ id: s.id, a: c.a, titulo: d.titulo, texto: d.texto(c), opcoes: d.opcoes(c).map(o => ({ id: o.id, rotulo: o.rotulo, efeito: `${dizer70(o.e, { a: c.A, b: c.B, todos: 'todos', laco: 'o clima com' }, preco70(v, o.e.custo ?? 0))}${o.x ? ` ${FALA_X[o.x](c)}` : ''}` })) }];
  });
}
function mexer(x: Casa70, id: string | undefined, n?: number): void { const m = x.moradores.find(k => k.id === id); if (m && n) m.clima = clamp(m.clima + n); }

/* ------------------------------------------------------------------ as ações */

export function dispCasa70(v: Vida, op: OpCasa70): Veredito {
  const nao = presoOuMenor70(v, idade(v), 18);
  if (nao) return nao;
  if (v.moradia.tipo !== 'aluguel' && v.moradia.tipo !== 'republica') return bloqueio('requisito', 'Só numa casa alugada ou numa república.');
  const x = casaAtual70(v), mora = quemMora70(v);
  switch (op.acao) {
    case 'regra': {
      if (!mora.length) return bloqueio('requisito', 'Não há com quem combinar.');
      if (!(op.valor in REGRAS70[op.qual].opcoes)) return bloqueio('impossivel', 'Esse combinado não existe.');
      if (regrasDaCasa70(v)[op.qual] === op.valor) return bloqueio('incompativel', 'Já é assim.');
      if (op.qual === 'contas' && v.moradia.tipo === 'republica') return bloqueio('incompativel', 'Na república, cada um paga o seu quarto.');
      return x?.mudou?.[op.qual] === v.t ? bloqueio('incompativel', 'Esse combinado já mudou este ano.') : PERMITIDO;
    }
    case 'conhecer': return v.moradia.tipo !== 'republica' ? bloqueio('impossivel', 'Isso é de república.') : mora.length ? bloqueio('incompativel', 'Você já conhece quem mora aqui.') : PERMITIDO;
    case 'anunciar':
      if (v.moradia.tipo === 'republica') return bloqueio('incompativel', 'Na república, quem anuncia é a casa.');
      if (comParceria(v)) return bloqueio('incompativel', 'A casa é de vocês dois.');
      if (!vagas70(v)) return bloqueio('requisito', 'Não há quarto vago.');
      return x?.anuncio?.t === v.t ? bloqueio('incompativel', 'O anúncio deste ano já saiu.') : PERMITIDO;
    case 'tirar_anuncio': return x?.anuncio?.gente.length ? PERMITIDO : bloqueio('impossivel', 'Não há anúncio aberto.');
    case 'receber':
      if (!x?.anuncio?.gente.some(g => g.p.id === op.pessoa)) return bloqueio('impossivel', 'Essa pessoa já achou outro lugar.');
      return vagas70(v) ? PERMITIDO : bloqueio('requisito', 'Não há quarto vago.');
    case 'chamar':
      if (v.moradia.tipo === 'republica') return bloqueio('incompativel', 'Na república, quem escolhe é a casa.');
      if (mora.some(m => m.p.id === op.pessoa)) return bloqueio('incompativel', 'Já mora aqui.');
      if (!amigosParaDividir(v).some(p => p.id === op.pessoa)) return bloqueio('incompativel', 'Essa pessoa não pode dividir a casa agora.');
      return vagas70(v) ? PERMITIDO : bloqueio('requisito', 'Não há quarto vago.');
    case 'pedir_sair':
      if (v.moradia.tipo === 'republica') return bloqueio('incompativel', 'Na república, isso não depende de você.');
      return mora.some(m => m.p.id === op.pessoa) ? PERMITIDO : bloqueio('impossivel', 'Essa pessoa não mora aqui.');
    case 'situacao': {
      const s = x?.situacoes.find(k => k.id === op.id), c = s && ctx(v, s), o = c && modeloSit(op.id)?.opcoes(c).find(k => k.id === op.opcao);
      if (!o) return bloqueio('impossivel', 'Isso já se resolveu.');
      return podePagar70(v, (o.e.custo ?? 0) > 0 ? preco70(v, o.e.custo!) : 0);
    }
  }
}

const FALAS = ['Trabalha perto e quer dormir mais.', 'Saiu de uma casa onde ninguém lavava nada.', 'Chegou à cidade há um mês.', 'Traz uma geladeira nova.', 'Procura casa sem festa.', 'Procura casa com festa.', 'Toca violão, promete que baixo.', 'Cozinha bem e não gosta de lavar.', 'Pode pagar dois meses adiantados.', 'Estuda à noite e some de dia.'];
/** Gente nova, com nome e trabalho, que ainda não faz parte da sua vida. */
function novaPessoa(v: Vida, r: Rng): Pessoa {
  const i = idade(v);
  const p = criarPessoa(v, r, { idade: clamp(i + r.int(-6, 6), 18, 45), municipioId: v.moradia.municipioId });
  if (idadePessoa(v, p) < 24 && r.chance(0.5)) { p.ocupacao = 'estudante'; p.renda = preco70(v, 1100); } else empregarAdulto(v, p);
  delete v.pessoas[p.id]; // só entra na vida quando entra na casa
  return p;
}
function trazer(v: Vida, p: Pessoa): void {
  v.pessoas[p.id] = p;
  vincular(v, p, { origem: 'casa', proximidade: 26, estagio: 'colega' });
}

export function fazerCasa70(v: Vida, op: OpCasa70): string {
  const x = abrirCasa70(v), r = rngDe(v.id, 'casa70', op.acao, v.t, v.seq);
  switch (op.acao) {
    case 'regra': {
      (x.regras as unknown as Record<string, string>)[op.qual] = op.valor;
      (x.mudou ??= {})[op.qual] = v.t;
      const d = (REGRAS70[op.qual].opcoes as Record<string, { rotulo: string }>)[op.valor];
      anotar(x, v.t, `${REGRAS70[op.qual].nome}: ${d.rotulo.toLowerCase()}.`);
      if (op.qual === 'contas') return `Combinado novo. A sua parte agora fica em ${fmt(contas70(v).parte)} por mês.`;
      const contra = quemMora70(v).filter(k => gosto70(v, k.p)[op.qual as 'louca' | 'visita'] !== op.valor && op.valor !== 'paga');
      return contra.length ? `Combinado novo. ${contra.map(k => k.p.nome).join(' e ')} preferia de outro jeito, e isso pesa no fim do ano.` : 'Combinado novo. Ninguém reclamou.';
    }
    case 'conhecer': {
      for (let k = 0; k < 3; k++) { const p = novaPessoa(v, r); trazer(v, p); entrar(v, p); }
      return `Você bateu nas portas. Na casa moram ${x.moradores.map(m => v.pessoas[m.id].nome).join(', ')}.`;
    }
    case 'anunciar': {
      x.anuncio = { t: v.t, gente: [0, 1, 2].map(k => ({ p: novaPessoa(v, r), fala: FALAS[(r.int(0, 2) + k * 3) % FALAS.length] })) };
      return `Três pessoas responderam ao anúncio: ${x.anuncio.gente.map(g => g.p.nome).join(', ')}.`;
    }
    case 'tirar_anuncio': x.anuncio = { t: x.anuncio!.t, gente: [] }; return 'Você agradeceu a todos e guardou o quarto.';
    case 'receber': {
      const g = x.anuncio!.gente.find(k => k.p.id === op.pessoa)!;
      trazer(v, g.p); entrar(v, g.p);
      x.anuncio!.gente = vagas70(v) ? x.anuncio!.gente.filter(k => k !== g) : [];
      escrever(v, { texto: `${g.p.nome} respondeu ao anúncio e veio morar na casa.`, relevancia: 'cotidiano', tema: 'casa', pessoas: [g.p.id], escolha: true });
      return `${g.p.nome} trouxe três caixas e uma planta. As contas já saem divididas.`;
    }
    case 'chamar': {
      const p = v.pessoas[op.pessoa];
      entrar(v, p); laco70(v, p.id, 4);
      escrever(v, { texto: `${p.nome} veio dividir a casa com você.`, relevancia: 'biografia', tema: 'casa', tom: 'bom', pessoas: [p.id], escolha: true });
      return `${p.nome} aceitou antes de você terminar a pergunta. As contas já saem divididas.`;
    }
    case 'pedir_sair': {
      const p = v.pessoas[op.pessoa], m = x.moradores.find(k => k.id === p.id)!;
      laco70(v, p.id, m.clima < 35 ? -6 : -16);
      sair(v, p.id, `Você pediu para ${p.nome} sair.`, false);
      escrever(v, { texto: `Pediu para ${p.nome} deixar a casa.`, relevancia: 'cotidiano', tema: 'casa', tom: 'ruim', pessoas: [p.id], escolha: true });
      return `${p.nome} levou as coisas em duas viagens. O quarto ficou vago, e o aluguel pesa mais.`;
    }
    case 'situacao': {
      const s = x.situacoes.find(k => k.id === op.id)!, c = ctx(v, s)!, d = modeloSit(op.id)!, o = d.opcoes(c).find(k => k.id === op.opcao)!;
      x.situacoes = x.situacoes.filter(k => k !== s);
      if (o.e.custo) gastar70(v, 'A casa dividida', preco70(v, o.e.custo));
      humor70(v, o.e);
      mexer(x, s.a, o.e.a); mexer(x, s.b, o.e.b);
      laco70(v, s.a, o.e.a && Math.round(o.e.a / 2)); laco70(v, s.b, o.e.b && Math.round(o.e.b / 2));
      if (o.e.todos) for (const m of x.moradores) mexer(x, m.id, o.e.todos);
      if (o.x === 'louca_cada') x.regras.louca = 'cada';
      if (o.x === 'visita_nao') x.regras.visita = 'nao';
      if (o.x === 'bicho') x.bicho = r.pick(['Farofa', 'Tico', 'Pipoca', 'Fumaça', 'Biscoito', 'Neblina']);
      if (o.x === 'par') { const p = novaPessoa(v, r); trazer(v, p); entrar(v, p, s.a); }
      if (o.x === 'sai_a') sair(v, s.a, `${c.A} deixou a casa.`);
      if (o.x === 'sai_b' && s.b) sair(v, s.b, `${c.B} deixou a casa.`);
      const texto = o.x === 'bicho' ? `${o.diz} O nome é ${x.bicho}.` : o.diz;
      x.feitas = [{ id: s.id, titulo: d.titulo, texto, t: v.t }, ...x.feitas].slice(0, 8);
      anotar(x, v.t, `${d.titulo}: ${o.rotulo.toLowerCase()}.`);
      return texto;
    }
  }
}
registrarExtra38(['casa70'], dispCasa70 as never, fazerCasa70 as never);

/* ------------------------------------------------------------------ o ano */

/** O que ninguém resolveu passa sozinho, e custa clima. */
registrarGanchoAntesDoAno43(v => {
  const x = casaAtual70(v);
  if (!x) return;
  for (const s of x.situacoes) {
    mexer(x, s.a, -6); mexer(x, s.b, -6);
    anotar(x, v.t - 12, `${modeloSit(s.id)?.titulo ?? 'Uma conversa'}: ninguém resolveu, e o clima pagou.`);
  }
  x.situacoes = [];
  if (x.anuncio) x.anuncio = undefined;
});

/** As saídas da vida: gente que segue o próprio rumo, sem briga. */
const RUMOS: ((n: string) => string)[] = [
  n => `${n} arrumou um emprego do outro lado da cidade e foi morar perto.`, n => `${n} foi morar com quem namora.`,
  n => `${n} juntou dinheiro e alugou um lugar só seu.`, n => `${n} voltou para a casa da família por um tempo.`, n => `${n} terminou o curso e entregou o quarto.`
];

export function anoDaCasa70(v: Vida): void {
  const dividida = v.moradia.tipo === 'republica' || (v.moradia.tipo === 'aluguel' && ((v.moradia.divide ?? 0) > 0 || !!casaAtual70(v)?.moradores.length));
  if (!dividida || v.justica?.prisao) {
    // Uma casa que já não é a mesma: a história dela fica guardada, sem morador.
    if (v.casa70 && !mesmaCasa70(v) && v.casa70.moradores.length) { const velha = v.casa70; velha.antigos.push(...velha.moradores.map(m => ({ id: m.id, nome: v.pessoas[m.id]?.nome ?? 'Alguém', de: m.desde, ate: v.moradia.tInicio, porque: 'Você mudou de casa.' }))); velha.moradores = []; velha.situacoes = []; }
    return;
  }
  const r = rngDe(v.id, 'casa70', 'ano', v.t);
  const x = abrirCasa70(v);
  if (v.moradia.tipo === 'republica' && !x.moradores.length) for (let k = 0; k < 3; k++) { const p = novaPessoa(v, r); trazer(v, p); entrar(v, p); }
  // Quem já não pode morar aqui sai antes de tudo.
  for (const m of [...x.moradores]) {
    const porque = porqueSaiu70(v, m.id);
    if (!porque || !x.moradores.includes(m)) continue;
    const nome = v.pessoas[m.id]?.nome ?? 'Alguém', texto = DE_SAIDA[porque](nome);
    sair(v, m.id, texto);
    if (porque !== 'morte') escrever(v, { texto, relevancia: 'cotidiano', tema: 'casa', pessoas: v.pessoas[m.id] ? [m.id] : undefined });
  }
  if (comParceria(v)) {
    for (const m of [...x.moradores]) if (x.moradores.includes(m)) sair(v, m.id, `${v.pessoas[m.id].nome} deixou a casa para vocês dois.`);
    return;
  }
  // O clima do ano: os combinados, o jeito de cada um, a renda na conta.
  const minha = rendaPropriaMensal(v);
  for (const m of x.moradores) {
    const p = v.pessoas[m.id], g = gosto70(v, p);
    let d = Math.round(p.temperamento.afabilidade * 3) + r.int(-3, 3) + (m.clima > 62 ? -2 : 0);
    d += x.regras.louca === 'paga' ? 4 : x.regras.louca === g.louca ? 3 : -3;
    d += x.regras.visita === g.visita ? 3 : -3;
    if (x.regras.contas === 'renda') d += p.renda < minha ? 3 : -3;
    m.clima = clamp(m.clima + d);
    const vin = v.vinculos[m.id];
    vin.proximidade = clamp(vin.proximidade + Math.round((m.clima - 46) / 7));
    vin.tUltimoContato = v.t;
    if (m.clima < 30) vin.tensao = clamp(vin.tensao + 8);
    if (m.clima >= 68 && vin.proximidade >= 45 && (vin.estagio === 'colega' || vin.estagio === 'conhecido')) {
      vin.estagio = 'amigo'; vin.aproximacao = v.t;
      lembrarCom(v, m.id, 'De morar junto, viraram amigos.', 'amizade', 2);
      anotar(x, v.t, `Você e ${p.nome} viraram amigos.`);
    }
  }
  const media = x.moradores.length ? x.moradores.reduce((s, m) => s + m.clima, 0) / x.moradores.length : 50;
  if (media >= 65) humor70(v, { feliz: 2, estresse: -1 }); else if (media < 35) humor70(v, { feliz: -1, estresse: 3 });
  // Quem sai: o clima que não deu, ou a vida que andou (no máximo uma pessoa por ano).
  const saida = x.moradores.find(m => !m.com && v.t - m.desde >= 12 && r.chance(m.clima < 28 ? 0.65 : 0.1));
  if (saida) {
    const p = v.pessoas[saida.id], ruim = saida.clima < 28;
    const texto = ruim ? `${p.nome} foi embora da casa. O clima já não dava.` : r.pick(RUMOS)(p.nome);
    if (ruim && saida.clima < 12 && v.vinculos[p.id] && !v.vinculos[p.id].ruptura) romper(v, p, v.vinculos[p.id], 'A convivência na mesma casa acabou em briga.', 'ambos');
    sair(v, p.id, texto);
    escrever(v, { texto, relevancia: 'cotidiano', tema: 'casa', tom: ruim ? 'ruim' : 'neutro', pessoas: [p.id] });
  }
  // Na república, o quarto vago não espera você.
  if (v.moradia.tipo === 'republica' && x.moradores.filter(m => !m.com).length < 3) { const p = novaPessoa(v, r); trazer(v, p); entrar(v, p); }
  // Um amigo do contrato antigo, sem estado: a casa já aparece com ele.
  ligar(v);
  // O que pede decisão: duas histórias por ano, nunca a mesma enquanto houver outra.
  for (let k = 0; k < 2 && x.moradores.length && !naEstrada70(v); k++) {
    const m = r.pick(x.moradores), outros = x.moradores.filter(o => o !== m && o.com !== m.id && m.com !== o.id);
    const b = outros.length ? r.pick(outros).id : undefined, c = ctx(v, { a: m.id, b })!;
    const cabem = SITUACOES_CASA70.filter(s => (!s.dois || b) && !x.situacoes.some(y => y.id === s.id) && (s.cabe?.(c) ?? true));
    if (!cabem.length) break;
    // O que a vida da pessoa pede vem antes do sorteio (perdeu o trabalho, tem prova).
    const urgente = cabem.find(s => s.id === 'emprego' && !x.vistas.slice(-8).includes('emprego'));
    const s = urgente ?? r.pick(semRepetir70(cabem, x.vistas));
    x.situacoes.push({ id: s.id, a: m.id, b: s.dois ? b : undefined, t: v.t });
    x.vistas = [...x.vistas, s.id].slice(-80);
  }
}
registrarGanchoDoAno39(v => anoDaCasa70(v));
