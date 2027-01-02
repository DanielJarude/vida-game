/**
 * VIDA 71 · A OFICINA DO INVENTOR. Aberta a qualquer adulto. O problema nasce de um incômodo que existe nesta vida
 * (`dados/inventos71`); o aparelho tem três vagas, cada peça falha do jeito dela, a prova mostra, o conserto resolve.
 *
 *   um projeto por vez   montar, testar (até quatro provas por ano), consertar, proteger a ideia, escolher o mercado
 *   o mercado            vender de uma vez; licença por ano enquanto a proteção valer; fabricar em casa por três anos;
 *                        vender no negócio que você já tem
 *   o que volta          no segundo ano, uma cópia; depois, as reclamações do defeito que ficou, ou a carta de quem usa
 *
 * Estado: `v.inventor71` (opcional). O dinheiro só anda por `gastar70`. O projeto parado espera, sem se perder.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade, lembrarCom, vinculosVivos } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoAntesDoAno43 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { habilidade, praticar } from '../sistemas/frentes';
import { negocioAberto } from '../sistemas/negocio';
import { nomeOcupacao } from '../sistemas/trabalho';
import { ocupacaoOuNula } from '../dados/ocupacoes';
import { temAcesso } from '../eras/base/contexto';
import { idadePessoa } from '../nucleo';
import { gastar70, humor70, laco70, podePagar70, preco70, viva70 } from '../v70/efeitos70';
import { dizer70, type Gente70 } from '../v70/dados/molde70';
import { INVENTOS_71, invento71, type CtxInv71, type Invento71, type Peca71 } from './dados/inventos71';
import { retrato71 } from './retrato71';

export type Direito71 = 'patente' | 'modelo' | 'segredo' | 'certificado';
export type Mercado71 = 'venda' | 'licenca' | 'fabrica' | 'negocio' | 'premio' | 'gaveta';
export interface Proj71 {
  id: string; quem?: string; t: number; et: 1 | 2 | 3; pec: number[]; montado?: true; fix: string[]; vistos: string[];
  testes: number; provas: [ano: number, n: number]; aberto?: true; busca?: true; dir?: Direito71; f: number; gasto: number; msg?: string; ok?: true;
}
export interface Feito71 {
  id: string; quem?: string; t: number; pec: number[]; fix: string[]; como: Mercado71; dir?: Direito71; aberto?: true; f: number; q: number;
  /** Enquanto rende: o ano em que a proteção acaba e quantos anos já pagou. */ ate?: number; n: number; bonus: number; total: number;
  ev?: 'copia' | 'recall' | 'carta'; passou: string[]; fim?: string; herdado?: string;
}
export interface Inventor71 { desde: number; proj?: Proj71; feitos: Feito71[]; log: { t: number; texto: string }[] }
export type Prova71 = 'so' | 'quem' | 'casa' | 'amigo' | 'trabalho' | 'predio' | 'escola' | 'feira';
export type OpInventor71 =
  | { o: 'inventor71'; acao: 'comecar'; id: string }
  | { o: 'inventor71'; acao: 'peca'; vaga: number; k: number }
  | { o: 'inventor71'; acao: 'montar' | 'papel' | 'voltar' | 'busca' | 'gaveta' }
  | { o: 'inventor71'; acao: 'testar'; prova: Prova71 }
  | { o: 'inventor71'; acao: 'consertar'; id: string }
  | { o: 'inventor71'; acao: 'direito'; dir: Direito71 }
  | { o: 'inventor71'; acao: 'mercado'; como: Exclude<Mercado71, 'gaveta'> }
  | { o: 'inventor71'; acao: 'evento'; id: string; op: number };

export const PROVAS_ANO71 = 4;
const est = (v: Vida): Inventor71 => (v.inventor71 ??= { desde: v.t, feitos: [], log: [] });
const log = (v: Vida, texto: string) => { const e = est(v); e.log = [{ t: v.t, texto }, ...e.log].slice(0, 24); };
/** Os preços da oficina contam em unidades: uma folha de lata, um dia de peças. */
export const un71 = (v: Vida, u: number): number => (u ? Math.sign(u) * preco70(v, Math.abs(u) * 50) : 0);

/* ------------------------------------------------------------------ esta vida */

const FRIOS = new Set(['CA', 'CH', 'DE', 'GB', 'NL', 'BE', 'NO', 'SE', 'PL', 'RU', 'UA', 'KR', 'JP', 'FR', 'US', 'CL', 'AR', 'UY', 'NZ', 'CN', 'DK', 'IE', 'AT', 'CZ', 'RS']);
export function ctx71(v: Vida): CtxInv71 {
  const r = retrato71(v), o = v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId) : undefined;
  return { v, r, luz: temAcesso(v, 'eletricidade'), tem: id => temAcesso(v, id), trilha: o?.trilha, ocupacaoId: o?.id, ocupacao: o ? nomeOcupacao(v, o) : undefined, frio: FRIOS.has(r.pais) || /-(rs|sc|pr)$/.test(r.municipioId), quente: !FRIOS.has(r.pais) };
}
/** Onde a invenção era do Estado: quem inventava recebia um certificado e um prêmio (União Soviética). */
export const doEstado71 = (v: Vida): boolean => { const r = retrato71(v); return (r.pais === 'RU' || r.pais === 'UA') && r.ano >= 1931 && r.ano < 1991; };
export const quemE71 = (v: Vida, id?: string): Pessoa | undefined => (id ? v.pessoas[id] : undefined);
const gente = (p?: Pessoa): Gente70 | undefined => (p ? { nome: p.nome, sobrenome: '', genero: p.genero, idade: 0 } : undefined);
/** O texto com o nome e o gênero de quem é o incômodo. */
export function texto71(v: Vida, t: string, quem?: string): string {
  const q = gente(quemE71(v, quem)) ?? { nome: 'alguém', sobrenome: '', genero: 'masculino' as const, idade: 0 };
  const s = dizer70(t, { gente: { q, eu: { nome: v.eu.nome, sobrenome: '', genero: v.eu.genero, idade: idade(v) } }, ano: anoDe(v.t) });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export interface Oferta71 { inv: Invento71; quem?: Pessoa; prob: string; cena: string }
/** Os incômodos desta casa, hoje: até três, os mais particulares primeiro. Cada problema aparece uma vez na vida. */
export function ofertas71(v: Vida): Oferta71[] {
  const c = ctx71(v), ja = new Set((v.inventor71?.feitos ?? []).filter(f => !f.herdado).map(f => f.id));
  const out: (Oferta71 & { p: number })[] = [];
  for (const inv of INVENTOS_71) {
    if (ja.has(inv.id) || c.r.ano < inv.desde || (inv.ate && c.r.ano > inv.ate) || (inv.quando && !inv.quando(c))) continue;
    const quem = inv.quem?.(c);
    if (inv.quem && !quem) continue;
    if (inv.vagas.some(([, l]) => l.filter(p => !naoServe71(c, p)).length < 1)) continue;
    out.push({ inv, quem, prob: texto71(v, inv.prob, quem?.id), cena: texto71(v, inv.cena(c, quem), quem?.id), p: (inv.peso ?? 1) + rngDe(v.id, inv.id, 'oferta71').next() * 0.9 });
  }
  return out.sort((a, b) => b.p - a.p).slice(0, 3);
}
/** Uma invenção lançada por ano: a que saiu da bancada neste ano, se houver (a gaveta não conta). */
export const lancadaNoAno71 = (v: Vida) => v.inventor71?.feitos.find(f => !f.herdado && f.como !== 'gaveta' && anoDe(f.t) === anoDe(v.t));
/** Por que a peça não entra nesta casa ou neste ano (`undefined`: entra). `some`: ela nem aparece. */
export function naoServe71(c: CtxInv71, p: Peca71): { motivo: string; some?: boolean } | undefined {
  if (p.desde && c.r.ano < p.desde) return { motivo: 'Ainda não existe', some: true };
  if (p.ate && c.r.ano > p.ate) return { motivo: 'Já não se usa', some: true };
  if (p.luz && !c.luz) return { motivo: 'A casa não tem luz elétrica' };
  const m = p.nao?.(c);
  return m ? { motivo: m } : undefined;
}
export const pecas71 = (id: string, pec: number[]): Peca71[] => { const i = invento71(id); return i ? i.vagas.map(([, l], k) => l[pec[k]] ?? l[0]) : []; };
export const custoPecas71 = (v: Vida, x: Proj71): number => pecas71(x.id, x.pec).reduce((s, p) => s + un71(v, p.custo), 0);
export const abertas71 = (x: { id: string; pec: number[]; fix: string[] }): Peca71[] => pecas71(x.id, x.pec).filter(p => !x.fix.includes(p.id));
export const briga71 = (x: { id: string; pec: number[] }): string | undefined => { const i = invento71(x.id), l = pecas71(x.id, x.pec).map(p => p.id); return i && l.includes(i.briga[0]) && l.includes(i.briga[1]) ? i.briga[2] : undefined; };
export const qualidade71 = (x: { id: string; pec: number[]; fix: string[] }): number => Math.max(0.15, 1 - abertas71(x).length * 0.22 - (briga71(x) ? 0.25 : 0));

/* ------------------------------------------------------------------ as provas */

export interface ProvaAberta71 { id: Prova71; rotulo: string; ef: string; n: number; custo: number; aberto?: true; pessoa?: string; laco?: number }
const maoFirme = (v: Vida) => habilidade(v, 'manual') >= 45 || (v.inventor71?.feitos.some(f => !f.herdado) ?? false);
export function provas71(v: Vida): ProvaAberta71[] {
  const x = v.inventor71?.proj; if (!x) return [];
  const c = ctx71(v), q = viva70(v, x.quem), out: ProvaAberta71[] = [], mais = maoFirme(v) ? 1 : 0;
  const diz = (n: number) => (n >= 9 ? 'mostra tudo; alguém pode copiar' : n + mais > 1 ? `mostra até ${n + mais} defeitos` : 'mostra um defeito');
  const add = (p: Omit<ProvaAberta71, 'ef'>, extra = '') => out.push({ ...p, ef: diz(p.n) + extra });
  add({ id: 'so', rotulo: v.eu.genero === 'feminino' ? 'Testar sozinha, de noite' : 'Testar sozinho, de noite', n: 1, custo: 2 });
  if (q) {
    const bebe = !q.especie && idadePessoa(v, q) < 3;
    add({ id: 'quem', rotulo: bebe ? `Testar com um saco de batatas do peso de ${q.nome}` : q.especie ? `Deixar ${q.nome} experimentar` : `Testar com ${q.nome}`, n: 2, custo: 3, pessoa: q.id, laco: bebe ? 0 : 3 }, bebe ? `; ${q.nome} só assiste` : `; ${q.especie ? 'o vínculo com' : 'o laço com'} ${q.nome} melhora`);
  }
  const outro = c.r.mora.find(m => m.idade >= 14 && m.p.id !== q?.id);
  if (outro) add({ id: 'casa', rotulo: `Chamar ${outro.p.nome} para dar palpite`, n: 2, custo: 4, pessoa: outro.p.id, laco: 2 }, `; o laço com ${outro.p.nome} melhora`);
  else if (c.r.so) {
    const a = vinculosVivos(v).filter(y => !y.p.especie && idadePessoa(v, y.p) >= 14 && y.vin.proximidade >= 40).sort((m, n) => n.vin.proximidade - m.vin.proximidade)[0];
    if (a) add({ id: 'amigo', rotulo: `Convidar ${a.p.nome} e mostrar`, n: 2, custo: 5, pessoa: a.p.id, laco: 3 }, `; o laço com ${a.p.nome} melhora`);
  }
  if (['giz', 'bandeja'].includes(x.id) && v.trabalho.atual) add({ id: 'trabalho', rotulo: x.id === 'giz' ? 'Usar numa aula de verdade' : 'Usar num dia de casa cheia', n: 3, custo: 3 });
  const filho = c.r.mora.find(m => m.idade >= 7 && m.idade <= 16);
  if (['escada', 'ronco', 'pote'].includes(x.id) && !c.r.casa) add({ id: 'predio', rotulo: 'Deixar no corredor do prédio com um bilhete', n: 9, custo: 4, aberto: true });
  else if (filho && c.r.ano >= 1950) add({ id: 'escola', rotulo: `Levar à feira de ciências de ${filho.p.nome}`, n: 9, custo: 5, aberto: true, pessoa: filho.p.id, laco: 4 }, `; o laço com ${filho.p.nome} melhora`);
  else add({ id: 'feira', rotulo: 'Mostrar na feira do bairro', n: 9, custo: 7, aberto: true });
  return out;
}
export const provasNoAno71 = (v: Vida): number => { const p = v.inventor71?.proj?.provas; return p && p[0] === anoDe(v.t) ? p[1] : 0; };

const DEU_CERTO: Record<Prova71, string> = {
  so: 'Funcionou. Você olhou em volta, e não havia ninguém para contar.', quem: 'Funcionou. {q} pediu para repetir seis vezes, do jeito que sabe pedir.', casa: 'Funcionou. Pediram para repetir seis vezes, e chamaram a vizinha na sétima.',
  amigo: 'Funcionou. A visita foi embora perguntando quanto custa.', trabalho: 'Funcionou o dia inteiro. No fim, três colegas queriam um.', predio: 'O bilhete voltou cheio de assinaturas. No fim, alguém escreveu: "quanto?".',
  escola: 'Funcionou diante de duzentas crianças, que são o pior público que existe. Uma pessoa tirou medida com a mão.', feira: 'Funcionou na feira. Onze pessoas perguntaram o preço, e uma tirou medida com a mão.'
};

/* ------------------------------------------------------------------ o papel e o mercado */

export interface OpcaoDireito71 { id: Direito71; rotulo: string; ef: string; custo: number; f: number; anos: number }
/** A proteção que existe no país e no ano. O prazo só é dito onde a lei foi conferida (docs/notas/FONTES-71-oficio.md). */
export function direitos71(v: Vida): OpcaoDireito71[] {
  const { pais, ano } = ctx71(v).r;
  const seg: OpcaoDireito71 = { id: 'segredo', rotulo: 'Guardar segredo', ef: 'De graça; quem copiar não deve nada', custo: 0, f: 0.55, anos: 8 };
  if (doEstado71(v)) return [{ id: 'certificado', rotulo: 'Pedir o certificado de invenção', ef: 'A invenção passa a ser do Estado; você recebe o certificado e um prêmio', custo: 4, f: 1, anos: 0 }];
  const anos = pais === 'US' ? (ano >= 1995 ? 20 : 17) : ano >= 1996 ? 20 : 15;
  const dito = pais === 'BR' && ano >= 1945 ? `vale ${ano >= 1997 ? '20 anos a partir do pedido' : '15 anos'}` : pais === 'US' ? `vale ${ano >= 1995 ? '20 anos a partir do pedido' : '17 anos'}` : 'a proteção mais forte e a mais demorada';
  const mod = pais === 'US' ? { rotulo: 'Registrar só o desenho', ef: 'mais barato; protege a aparência, não o mecanismo' } : { rotulo: 'Registrar só a melhoria', ef: pais === 'BR' && ano >= 1997 ? 'mais barato; vale 15 anos a partir do pedido' : 'mais barato; protege menos' };
  return [
    { id: 'patente', rotulo: 'Pedir a patente completa', ef: dito, custo: 30, f: 1, anos },
    { id: 'modelo', ...mod, custo: 14, f: 0.8, anos: pais === 'BR' && ano >= 1997 ? 15 : 10 }, seg
  ];
}
const VENDA = 330, LICENCA = [80, 130, 150], FABRICA = [-60, 170, 420], NEGOCIO = [60, 130, 170], ABRIR = 40;
export const venda71 = (v: Vida, x: Proj71): number => un71(v, Math.round(VENDA * qualidade71(x) * x.f));
export interface OpcaoMercado71 { id: Exclude<Mercado71, 'gaveta'>; rotulo: string; ef: string }
export function mercados71(v: Vida): OpcaoMercado71[] {
  const x = v.inventor71?.proj; if (!x?.dir) return [];
  if (x.dir === 'certificado') return [{ id: 'premio', rotulo: 'Entregar o projeto e receber o prêmio', ef: `Entram ${fmt(un71(v, Math.round(150 * qualidade71(x))))}, uma vez; a fábrica faz para o país inteiro` }];
  const q = qualidade71(x) * x.f, d = direitos71(v).find(y => y.id === x.dir), n = negocioAberto(v), out: OpcaoMercado71[] = [];
  out.push({ id: 'venda', rotulo: 'Vender a ideia de uma vez', ef: `Entram ${fmt(venda71(v, x))} hoje; o nome na caixa será o deles` });
  out.push({ id: 'licenca', rotulo: 'Deixar uma fábrica fazer e receber por ano', ef: `Perto de ${fmt(un71(v, Math.round(LICENCA[0] * q)))} no primeiro ano, por até ${d?.anos ?? 8} anos; sem risco` });
  if (n) out.push({ id: 'negocio', rotulo: 'Vender no seu negócio', ef: `Perto de ${fmt(un71(v, Math.round(NEGOCIO[0] * q)))} no primeiro ano, enquanto o negócio estiver aberto` });
  if (v.moradia.tipo !== 'republica') out.push({ id: 'fabrica', rotulo: 'Fabricar em casa por três anos', ef: `Custa ${fmt(un71(v, ABRIR))}; o primeiro ano dá prejuízo e o terceiro é o melhor; a casa vira depósito` });
  return out;
}
export const rendendo71 = (v: Vida): Feito71[] => (v.inventor71?.feitos ?? []).filter(f => !f.fim);
/** O que a invenção rende neste ano dela. */
export function renda71(v: Vida, f: Feito71): number {
  const tab = f.como === 'fabrica' ? FABRICA : f.como === 'negocio' ? NEGOCIO : LICENCA, k = Math.min(f.n, tab.length - 1);
  const cai = f.como === 'fabrica' ? 1 : Math.pow(0.9, Math.max(0, f.n - 3));
  return un71(v, Math.round(tab[k] * (tab[k] < 0 ? 1 : f.q * f.f) * cai + (f.n ? f.bonus * cai : 0)));
}

/* ------------------------------------------------------------------ o que volta */

export interface OpcaoEvento71 { rotulo: string; ef: string; custo: number }
export function evento71(v: Vida, f: Feito71): { titulo: string; sobre: string; texto: string; ops: OpcaoEvento71[] } | undefined {
  const i = invento71(f.id); if (!i || !f.ev) return undefined;
  const c = (u: number) => un71(v, u);
  if (f.ev === 'copia') return {
    titulo: `Alguém copiou: ${i.nome.toLowerCase()}`, sobre: 'O igual está na loja, pela metade do preço',
    texto: f.aberto ? 'Uma pessoa tirou medida com a mão no dia em que você mostrou. Era ela.' : 'O parafuso torto do seu desenho está lá, igualzinho.',
    ops: [
      { rotulo: 'Ir à Justiça', ef: `Custa ${fmt(c(35))}; ${f.dir === 'segredo' ? 'sem papel, você perde' : f.dir === 'modelo' ? 'o registro ajuda; paga a indenização e devolve o mercado' : 'a patente está do seu lado; paga a indenização e devolve o mercado'}`, custo: 35 },
      { rotulo: 'Propor sociedade a quem copiou', ef: 'Vocês dividem o mercado; ninguém gasta com advogado', custo: 0 },
      { rotulo: 'Lançar um modelo melhor', ef: `Custa ${fmt(c(18))}; você fica na frente`, custo: 18 }]
  };
  if (f.ev === 'recall') return {
    titulo: 'Chegaram onze reclamações iguais', sobre: `${i.nome}: o defeito que ficou`,
    texto: `${texto71(v, abertas71(f)[0]?.falha ?? briga71(f) ?? '', f.quem)} Desta vez, na casa dos outros. Ninguém se feriu a sério.`,
    ops: [{ rotulo: 'Recolher tudo e consertar', ef: `Custa ${fmt(c(60))}; o conserto entra em todos`, custo: 60 }, { rotulo: 'Colar um aviso na caixa', ef: 'De graça; as vendas caem pela metade', custo: 0 }]
  };
  return {
    titulo: 'Uma carta de quem usa', sobre: i.carta[0], texto: `${i.carta[0]}. A carta veio com uma foto e um pedido de peça.`,
    ops: [{ rotulo: i.carta[1], ef: `Custa ${fmt(c(15))}; abre outro público`, custo: 15 }, { rotulo: 'Responder à mão e seguir igual', ef: 'De graça; o ânimo sobe 2', custo: 0 }]
  };
}
function resolver71(v: Vida, f: Feito71, op: number, sozinho = false): string {
  const i = invento71(f.id)!, ev = f.ev!; let t = '';
  const paga = (u: number, r: string) => { gastar70(v, r, un71(v, u)); f.total -= un71(v, Math.abs(u)) * Math.sign(u); };
  if (ev === 'copia') {
    if (op === 0 && !sozinho) {
      paga(35, 'Advogado da invenção');
      if (f.dir === 'segredo') { f.f *= 0.8; t = 'O juiz foi gentil. Disse que a ideia era boa e que ideia sem papel é de quem chega.'; }
      else { paga(-60, 'Indenização pela cópia'); f.f = Math.min(1, f.f + 0.15); t = 'A cópia saiu das lojas, e você recebeu uma indenização. O parafuso torto foi a prova.'; }
    } else if (op === 2 && !sozinho) { paga(18, 'Modelo novo da invenção'); f.bonus += 30; f.f *= 0.9; t = 'Quando a cópia chegou às lojas, já era a antiga.'; }
    else if (sozinho) { f.f *= 0.8; t = `Ninguém respondeu à cópia do seu aparelho (${i.nome.toLowerCase()}), e ela ficou com uma parte das vendas.`; }
    else { f.f *= 0.85; f.bonus += 12; t = 'Quem copiou tinha uma máquina melhor e nenhuma ideia. A sociedade deu certo.'; }
  } else if (ev === 'recall') {
    if (op === 0 && !sozinho) { paga(60, 'Conserto dos aparelhos vendidos'); f.fix = [...f.fix, ...abertas71(f).map(p => p.id)]; f.q = qualidade71(f); t = 'Foram três meses de caixas pela casa. Uma cliente mandou o aparelho de volta com um bolo dentro.'; }
    else { f.f *= 0.5; t = sozinho ? `As reclamações do seu aparelho (${i.nome.toLowerCase()}) ficaram sem resposta. As lojas passaram a pedir menos.` : 'O aviso tem onze linhas. As lojas passaram o produto para a prateleira de baixo.'; }
  } else if (op === 0 && !sozinho) { paga(15, 'Modelo novo da invenção'); f.bonus += 45; t = i.carta[2]; }
  else { if (!sozinho) humor70(v, { feliz: 2 }); t = sozinho ? 'A carta de quem usa o seu aparelho ficou na gaveta, com a promessa de resposta.' : 'Você respondeu à mão, duas páginas. Viraram quadro na parede de alguém.'; }
  f.passou.push(ev); f.ev = undefined;
  t = texto71(v, t, f.quem); log(v, t);
  return t;
}

/* ------------------------------------------------------------------ agir */

const livre = (v: Vida): Veredito | undefined => (idade(v) < 18 ? bloqueio('impossivel', 'A partir dos 18 anos.') : v.justica?.prisao ? bloqueio('incompativel', 'Na prisão, a oficina espera.') : v.viagem70?.atual ? bloqueio('incompativel', 'A oficina ficou em casa. Na volta.') : undefined);
export function dispInventor71(v: Vida, op: OpInventor71): Veredito {
  const e = v.inventor71, x = e?.proj, c = () => ctx71(v);
  if (op.acao === 'evento') {
    const f = rendendo71(v).find(y => y.id === op.id && y.ev), o = f && evento71(v, f)?.ops[op.op];
    return o ? podePagar70(v, un71(v, o.custo)) : bloqueio('impossivel', 'Isso já se resolveu.');
  }
  const nao = livre(v); if (nao) return nao;
  if (op.acao === 'comecar') {
    if (x) return bloqueio('incompativel', 'Um projeto por vez: termine ou guarde o que está na bancada.');
    if (rendendo71(v).some(f => f.como === 'fabrica' && !f.herdado)) return bloqueio('incompativel', 'A casa está cheia de caixas do aparelho que você fabrica.');
    if (lancadaNoAno71(v)) return bloqueio('incompativel', 'Você já lançou uma invenção neste ano. A bancada espera o ano que vem.');
    return ofertas71(v).some(o => o.inv.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'Esse incômodo não é da sua casa.');
  }
  if (!x) return bloqueio('impossivel', 'Não há projeto na bancada.');
  if (op.acao === 'gaveta') return PERMITIDO;
  if (op.acao === 'peca') {
    const p = x.et === 1 ? invento71(x.id)?.vagas[op.vaga]?.[1][op.k] : undefined;
    if (!p) return bloqueio('impossivel', 'Essa peça não existe.');
    if (x.pec[op.vaga] === op.k) return bloqueio('impossivel', 'Já está no desenho.');
    const m = naoServe71(c(), p);
    return m ? bloqueio(m.some ? 'impossivel' : 'requisito', `${m.motivo}.`) : x.montado ? podePagar70(v, un71(v, p.custo)) : PERMITIDO;
  }
  if (op.acao === 'montar') return x.et === 1 && !x.montado ? podePagar70(v, custoPecas71(v, x)) : bloqueio('impossivel', 'O protótipo já está montado.');
  if (op.acao === 'testar') {
    if (x.et !== 1 || !x.montado) return bloqueio('requisito', 'Monte o protótipo primeiro.');
    const p = provas71(v).find(y => y.id === op.prova);
    if (!p) return bloqueio('impossivel', 'Essa prova não cabe aqui.');
    if (provasNoAno71(v) >= PROVAS_ANO71) return bloqueio('incompativel', `Foram ${PROVAS_ANO71} provas neste ano. A casa pediu uma trégua até o ano que vem.`);
    return podePagar70(v, un71(v, p.custo));
  }
  if (op.acao === 'consertar') return x.et === 1 && x.vistos.includes(op.id) && abertas71(x).some(p => p.id === op.id) ? podePagar70(v, un71(v, 5)) : bloqueio('impossivel', 'Nada para consertar aí.');
  if (op.acao === 'papel') return x.et !== 1 ? bloqueio('impossivel', 'Já está no papel.') : x.testes ? PERMITIDO : bloqueio('requisito', 'Teste ao menos uma vez.');
  if (op.acao === 'voltar') return x.et === 2 ? PERMITIDO : bloqueio('impossivel', 'O pedido já foi feito.');
  if (op.acao === 'busca') return x.et === 2 && !x.busca && !doEstado71(v) ? podePagar70(v, un71(v, 8)) : bloqueio('impossivel', 'Você já procurou.');
  if (op.acao === 'direito') { const d = x.et === 2 ? direitos71(v).find(y => y.id === op.dir) : undefined; return d ? podePagar70(v, un71(v, d.custo)) : bloqueio('impossivel', 'Esse papel não existe aqui.'); }
  const m = x.et === 3 && 'como' in op ? mercados71(v).find(y => y.id === op.como) : undefined;
  return m ? podePagar70(v, m.id === 'fabrica' ? un71(v, ABRIR) : 0) : bloqueio('impossivel', 'Esse caminho não está aberto.');
}

function guardar71(v: Vida, x: Proj71, como: Mercado71, extra: Partial<Feito71>): Feito71 {
  const e = est(v);
  const f: Feito71 = { id: x.id, quem: x.quem, t: v.t, pec: x.pec, fix: x.fix, como, dir: x.dir, aberto: x.aberto, f: x.f, q: qualidade71(x), n: 0, bonus: 0, total: -x.gasto, passou: [], ...extra };
  e.feitos.push(f); e.proj = undefined;
  if (como !== 'gaveta') {
    const p = viva70(v, x.quem), i = invento71(x.id)!;
    if (p) { laco70(v, p.id, 6); lembrarCom(v, p.id, `Você inventou uma coisa por causa de ${p.nome}: ${i.nome.toLowerCase()}.`, undefined, 2); }
    humor70(v, { feliz: 5 });
  }
  return f;
}
function fazerInventor71(v: Vida, op: OpInventor71): string {
  if (!podeTentar(dispInventor71(v, op))) return '';
  const e = est(v), x = e.proj!;
  const paga = (u: number, r: string) => { const n = un71(v, u); gastar70(v, r, n); x.gasto += n; };
  const diz = (t: string) => { const s = texto71(v, t, x?.quem); if (e.proj) e.proj.msg = s; log(v, s); return s; };
  if (op.acao === 'evento') return resolver71(v, rendendo71(v).find(y => y.id === op.id && y.ev)!, op.op);
  if (op.acao === 'comecar') {
    const o = ofertas71(v).find(y => y.inv.id === op.id)!, c = ctx71(v);
    e.proj = { id: op.id, quem: o.quem?.id, t: v.t, et: 1, pec: o.inv.vagas.map(([, l]) => Math.max(0, l.findIndex(p => !naoServe71(c, p)))), fix: [], vistos: [], testes: 0, provas: [anoDe(v.t), 0], f: 1, gasto: 0 };
    log(v, `${o.prob}. O primeiro desenho foi feito em papel de pão.`);
    escrever(v, { texto: `${o.prob}, e você resolveu dar um jeito: começou a inventar.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'bom', escolha: true, pessoas: o.quem && !o.quem.especie ? [o.quem.id] : undefined });
    return `${o.prob}. O primeiro desenho foi feito em papel de pão.`;
  }
  if (op.acao === 'gaveta') { const n = invento71(x.id)!.nome; guardar71(v, x, 'gaveta', { fim: 'Ficou na gaveta, com o desenho dobrado em quatro. Nem toda ideia precisa ir até o fim.' }); log(v, `${n}: foi para a gaveta.`); return 'O desenho foi para a gaveta, dobrado em quatro.'; }
  if (op.acao === 'peca') {
    const p = invento71(x.id)!.vagas[op.vaga][1][op.k]; x.pec = x.pec.map((k, j) => (j === op.vaga ? op.k : k)); x.ok = undefined;
    if (x.montado) paga(p.custo, 'Peças da invenção');
    x.msg = `Agora com ${p.n.toLowerCase()}. ${p.s}.`; return x.msg;
  }
  if (op.acao === 'montar') { const n = custoPecas71(v, x); gastar70(v, 'Peças da invenção', n); x.gasto += n; x.montado = true; praticar(v, rngDe(v.id, v.t, 'montar71'), 'manual', 0.4); return diz('O protótipo está de pé. Falta saber se continua.'); }
  if (op.acao === 'testar') {
    const p = provas71(v).find(y => y.id === op.prova)!, ab = abertas71(x), br = briga71(x);
    paga(p.custo, 'Provas da invenção'); x.provas = [anoDe(v.t), provasNoAno71(v) + 1]; x.testes += 1;
    if (p.aberto) x.aberto = true;
    if (p.laco) laco70(v, p.pessoa, p.laco);
    const novas = ab.filter(y => !x.vistos.includes(y.id)).slice(0, p.n + (maoFirme(v) ? 1 : 0)); x.vistos.push(...novas.map(y => y.id));
    const mostraBriga = br && (p.id !== 'so' || !novas.length);
    x.ok = !ab.length && !br ? true : undefined;
    const t = [...novas.map(y => y.falha), ...(mostraBriga ? [`${br} Melhor trocar uma das duas peças.`] : [])];
    const s = t.length ? t.join(' ') : ab.length ? 'Os defeitos que você já conhece continuam lá, cada vez mais à vontade.' : DEU_CERTO[p.id];
    log(v, texto71(v, s, x.quem));
    x.msg = texto71(v, novas.length ? `${novas.length > 1 ? `A prova mostrou ${novas.length} defeitos.` : 'A prova mostrou um defeito.'}${mostraBriga ? ` ${br} Melhor trocar uma das duas peças.` : ''}` : s, x.quem);
    return texto71(v, s, x.quem);
  }
  if (op.acao === 'consertar') { const p = abertas71(x).find(y => y.id === op.id)!; paga(5, 'Peças da invenção'); x.fix.push(p.id); praticar(v, rngDe(v.id, v.t, p.id, 'cons71'), 'manual', 0.2); return diz(`${p.cons}. Entrou no desenho.`); }
  if (op.acao === 'papel') { x.et = 2; x.msg = undefined; return 'O aparelho saiu da bancada e foi para o papel.'; }
  if (op.acao === 'voltar') { x.et = 1; x.msg = undefined; return 'De volta à bancada.'; }
  if (op.acao === 'busca') { paga(8, 'Busca de patentes'); x.busca = true; return diz('Existe um parecido, bem antigo, que só funcionava de cabeça para baixo. O seu é outro. O caminho está livre.'); }
  if (op.acao === 'direito') {
    const d = direitos71(v).find(y => y.id === op.dir)!; paga(d.custo, 'Registro da invenção');
    const recusa = op.dir === 'patente' && !x.busca && rngDe(v.id, x.id, x.t, 'recusa71').chance(0.5);
    x.dir = recusa ? 'modelo' : op.dir; x.f = recusa ? 0.8 : op.dir === 'segredo' && x.aberto ? 0.45 : d.f; x.et = 3;
    return diz(recusa ? 'A patente foi recusada: existia um parecido, e ninguém procurou antes. Aceitaram só a parte nova.' : op.dir === 'segredo' ? 'O desenho está no fundo da gaveta de talheres. Ninguém procura nada ali.' : op.dir === 'certificado' ? 'O certificado tem o seu nome, um carimbo grande e um número. A invenção agora é de todos.' : 'Protocolado. O carimbo tem a data de hoje, e é ela que conta.');
  }
  if (op.acao !== 'mercado') return '';
  const i = invento71(x.id)!, q = qualidade71(x), nome = i.nome.toLowerCase();
  if (op.como === 'venda' || op.como === 'premio') {
    const n = op.como === 'venda' ? venda71(v, x) : un71(v, Math.round(150 * q));
    gastar70(v, op.como === 'venda' ? 'Venda da invenção' : 'Prêmio pela invenção', -n);
    const fim = op.como === 'premio' ? (q > 0.7 ? 'Está em toda loja, sem nome nenhum na caixa. Em casa, todo mundo sabe.' : 'A fábrica fez uma remessa e parou. O certificado continua na parede.') : q > 0.7 ? 'Anos depois, está em toda loja, com o nome de outra pessoa. Em casa, todo mundo sabe. As festas ficam compridas por causa disso.' : 'Compraram barato e guardaram numa gaveta. Às vezes você passa na frente da fábrica.';
    guardar71(v, x, op.como, { fim, total: n - x.gasto });
    escrever(v, { texto: `Você inventou: ${nome}. ${op.como === 'venda' ? `A ideia foi vendida por ${fmt(n)}.` : 'O Estado ficou com a invenção, e você, com o certificado e o prêmio.'}`, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
    const s = `${op.como === 'venda' ? 'Vendida.' : 'Entregue.'} Entraram ${fmt(n)}. ${fim}`; log(v, s); return s;
  }
  const d = direitos71(v).find(y => y.id === x.dir);
  if (op.como === 'fabrica') paga(ABRIR, 'Bancada para fabricar');
  guardar71(v, x, op.como, { ate: anoDe(v.t) + (op.como === 'fabrica' ? 3 : op.como === 'negocio' ? 10 : d?.anos ?? 8) });
  escrever(v, { texto: `Você inventou: ${nome}. ${op.como === 'fabrica' ? 'A casa virou uma pequena fábrica.' : op.como === 'negocio' ? 'Vende no seu próprio negócio.' : 'Uma fábrica vai produzir e pagar a você por ano.'}`, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
  const s = op.como === 'fabrica' ? 'A sala tem uma bancada, um caderno de pedidos e caixas até a janela.' : op.como === 'negocio' ? 'O aparelho foi para a prateleira da frente do seu negócio, com o preço escrito à mão.' : 'Contrato assinado. A fábrica prometeu a primeira remessa para o meio do ano.';
  log(v, s); return s;
}
registrarExtra38(['inventor71'], dispInventor71, fazerInventor71);

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const e = v.inventor71; if (!e) return;
  const x = e.proj, ano = anoDe(v.t);
  if (x?.quem) {
    const p = v.pessoas[x.quem], i = invento71(x.id)!;
    if (p && !viva70(v, x.quem)) { log(v, `${p.nome} não está mais aqui. ${i.nome}: o desenho continua na bancada, e serve para outra pessoa.`); x.msg = `Você começou por causa de ${p.nome}. Dá para terminar por outra pessoa, ou guardar.`; x.quem = undefined; }
  }
  // O que ficou sem resposta no ano passado se resolve sozinho, e a queda é a do botão mais fraco.
  for (const f of rendendo71(v)) if (f.ev) resolver71(v, f, -1, true);
  let chegou = false;
  for (const f of rendendo71(v)) {
    const i = invento71(f.id)!;
    if (f.como === 'negocio' && !negocioAberto(v)) { f.fim = 'O negócio fechou, e o aparelho saiu da prateleira junto com o resto.'; log(v, `${i.nome}: ${f.fim}`); continue; }
    const g = renda71(v, f); gastar70(v, f.herdado ? `Invenção de ${f.herdado}` : `Invenção: ${i.nome.toLowerCase()}`, -g); f.total += g; f.n += 1;
    if (f.como === 'fabrica') v.mente.estresse = clamp(v.mente.estresse + 4);
    if (ano >= (f.ate ?? ano)) {
      f.fim = f.como === 'fabrica' ? (f.q > 0.7 ? 'Depois de três anos, uma fábrica de verdade ficou com os moldes. A sala voltou a ser sala, e o primeiro protótipo está na parede, com todos os remendos.' : 'A fábrica de casa fechou. As últimas caixas foram dadas de presente, com o conserto explicado à mão.')
        : f.dir === 'segredo' ? 'Um dia, todo mundo já sabia fazer. O envelope parou de chegar.' : f.como === 'negocio' ? 'O aparelho saiu de linha. O último ficou para você.' : 'A proteção venceu. Agora qualquer um pode fazer, e muita gente faz.';
      log(v, `${i.nome}: ${f.fim}`);
      if (!f.herdado) escrever(v, { texto: `${i.nome}, a sua invenção: ${f.fim.charAt(0).toLowerCase()}${f.fim.slice(1)}`, relevancia: 'cotidiano', tema: 'trabalho' });
      continue;
    }
    if (chegou || f.herdado) continue;
    const r = rngDe(v.id, f.id, f.t, f.n, 'ev71'), ruim = abertas71(f);
    if (f.n === 2 && !f.passou.includes('copia') && r.chance(f.aberto ? 0.85 : 0.45)) f.ev = 'copia';
    else if (f.n === 3 && (briga71(f) || ruim.length > 1 || ruim.some(p => p.perigo))) f.ev = 'recall';
    else if (f.n === 3 && f.como !== 'fabrica') f.ev = 'carta';
    if (f.ev) chegou = true;
  }
});
ESPERAS58.push(v => {
  const f = v.justica?.prisao ? undefined : rendendo71(v).find(y => y.ev), ev = f && evento71(v, f);
  return ev ? { id: `inventor71:${f!.id}:${f!.ev}`, titulo: ev.titulo, onde: 'Semana › Hobbies › A oficina' } : undefined;
});
