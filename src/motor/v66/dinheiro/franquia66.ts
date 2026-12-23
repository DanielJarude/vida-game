/**
 * VIDA 66 · A FRANQUIA POR DENTRO. A 61 trouxe a proposta (uma vez) e os royalties do ano. Aqui ela vira uma rede que se vê
 * e se administra no painel do negócio: cada unidade tem dono, padrão e contas; dá para visitar, mudar a taxa, aceitar
 * outra unidade e resolver a que vai mal. Nada aqui tira dinheiro do caixa sem uma escolha sua: a rede não quebra ninguém.
 */
import type { Negocio, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { anoDe } from '../../tempo';
import { escrever } from '../../nucleo';
import { dinheiro as fmt } from '../../texto';
import { sortearNome } from '../../dados/nomes';
import { economiaLocal } from '../../dados/lugares';
import { paisDaVida } from '../../mundo/vida';
import { cidadesDaVida } from '../../conteudo/local';
import { cabeNoCaixaEBolso, em, negocioAberto, pagarPeloCaixa, tem } from '../../sistemas/negocio';
import { ESPERAS58 } from '../../sistemas/ganchos58';
import type { Franquia66, Taxa66, Unidade66 } from './regras66';

export const MAX_UNIDADES66 = 6;
export const TAXAS66: Record<Taxa66, { nome: string; fator: number; saude: number; diz: string }> = {
  leve: { nome: 'Leve', fator: 0.7, saude: 3, diz: '30% a menos de royalties; as unidades respiram melhor.' },
  normal: { nome: 'Normal', fator: 1, saude: 0, diz: 'Os royalties combinados no contrato.' },
  cheia: { nome: 'Cheia', fator: 1.35, saude: -4, diz: '35% a mais de royalties; aperta quem está começando.' }
};
export const valor66 = (v: Vida, x: number) => Math.max(10, Math.round(x * economiaLocal(v.moradia.municipioId).custo / 10) * 10);
export const custoDoManual66 = (v: Vida) => valor66(v, 5000);
export const custoDaVisita66 = (v: Vida) => valor66(v, 900);
export const custoDoSocorro66 = (v: Vida) => valor66(v, 4000);
export const entradaDaUnidade66 = (v: Vida) => valor66(v, 8000);
export const royaltyDe66 = (v: Vida, f: Franquia66, u: Unidade66) => Math.round(valor66(v, 3000) * TAXAS66[f.taxa].fator * clamp(u.saude / 70, 0.2, 1.3) / 10) * 10;
export const palavraDoPadrao66 = (x: number) => x >= 75 ? 'igual à sua' : x >= 55 ? 'parecida com a sua' : x >= 35 ? 'do jeito dela' : 'longe do combinado';
export const palavraDaSaude66 = (x: number) => x >= 70 ? 'vai bem' : x >= 45 ? 'se paga' : x >= 30 ? 'aperta' : 'vai mal';

const firme = (n: Negocio, v: Vida) => n.estado === 'firme' && v.t - n.tInicio >= 36 && (n.reputacao ?? 0) >= 50;
export const franquiaDe66 = (v: Vida): Franquia66 | undefined => negocioAberto(v)?.franquia66;

function cidadeNova(v: Vida, f: Franquia66 | undefined, chave: string): string {
  const usadas = new Set(f?.unidades.map(u => u.cidade));
  const outras = cidadesDaVida(v).filter(m => m.id !== v.moradia.municipioId && !usadas.has(m.nome)).map(m => m.nome);
  return outras.length ? rngDe(v.id, 'cidade66', chave, v.t).pick(outras) : 'outra cidade';
}
function gente(v: Vida, chave: string): { nome: string; genero: 'feminino' | 'masculino' } {
  const r = rngDe(v.id, 'dono66', chave, v.t), genero = r.chance(0.5) ? 'feminino' as const : 'masculino' as const;
  return { genero, nome: sortearNome(r, genero, anoDe(v.t) - r.int(28, 52), paisDaVida(v)) };
}
const unidade = (v: Vida, cidade: string, dono: string): Unidade66 => ({ id: `un${v.seq++}`, cidade, dono, t: v.t, padrao: 78, saude: 62 });

/** Quem aceitou a proposta da 61 já tem a primeira unidade: ela ganha dono e cidade. */
export function garantirFranquia66(v: Vida): void {
  const n = negocioAberto(v);
  if (!n || n.franquia66 || v.fatos['neg61_franquia'] !== 1 || (v.fatos['neg61_franquia_t'] ?? v.t) < n.tInicio) return;
  const f: Franquia66 = (n.franquia66 = { t: v.fatos['neg61_franquia_t'] ?? v.t, taxa: 'normal', unidades: [], total: 0, fecharam: 0 });
  const u = unidade(v, cidadeNova(v, f, 'primeira'), gente(v, 'primeira').nome);
  u.t = f.t;
  f.unidades.push(u);
}

const NOTA = 'O dinheiro sai do caixa do negócio e, se faltar, do seu bolso.';
const cabe = (v: Vida, n: Negocio, custo: number, oque: string): Veredito => cabeNoCaixaEBolso(v, n, custo) ? PERMITIDO : bloqueio('requisito', `${oque} ${fmt(custo)}, mais do que há no caixa e com você.`);

export function dispFranquia66(v: Vida, como: 'montar' | 'aceitar' | 'recusar'): Veredito {
  const n = negocioAberto(v);
  if (!n) return bloqueio('impossivel', 'Pede um negócio aberto.');
  if (como === 'montar') {
    if (n.franquia66) return bloqueio('incompativel', 'A rede já existe.');
    if (!firme(n, v)) return bloqueio('requisito', 'Pede um negócio firme, com três anos de casa e boa fama.');
    return cabe(v, n, custoDoManual66(v), 'O manual e o contrato custam');
  }
  if (!n.franquia66?.pedido) return bloqueio('incompativel', 'Não há pedido em aberto.');
  if (como === 'aceitar' && n.franquia66.unidades.length >= MAX_UNIDADES66) return bloqueio('requisito', `Você dá conta de ${MAX_UNIDADES66} unidades.`);
  return PERMITIDO;
}
export function fazerFranquia66(v: Vida, como: 'montar' | 'aceitar' | 'recusar'): string {
  const n = negocioAberto(v)!;
  if (como === 'montar') {
    pagarPeloCaixa(v, n, custoDoManual66(v));
    const g = gente(v, 'monta');
    n.franquia66 = { t: v.t, taxa: 'normal', unidades: [], total: 0, fecharam: 0 };
    n.franquia66.pedido = { dono: g.nome, genero: g.genero, cidade: cidadeNova(v, n.franquia66, 'monta'), t: v.t };
    v.fatos['neg61_franquia'] = 2;
    escrever(v, { texto: `${n.nome} virou franquia: o jeito de fazer foi parar num manual.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
    return `O manual ficou pronto, com o contrato. ${g.nome} já quer abrir a primeira unidade em ${n.franquia66.pedido.cidade}.`;
  }
  const f = n.franquia66!, p = f.pedido!;
  f.pedido = undefined;
  if (como === 'recusar') return `Você agradeceu e disse não. ${p.dono} entendeu.`;
  const entra = entradaDaUnidade66(v);
  n.caixa = (n.caixa ?? 0) + entra;
  f.unidades.push(unidade(v, p.cidade, p.dono));
  v.mente.estresse = clamp(v.mente.estresse + 3);
  escrever(v, { texto: `${p.dono} abriu uma unidade ${em(n.nome).replace(/^n/, 'd')} em ${p.cidade}.`, relevancia: f.unidades.length === 1 ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: 'bom', escolha: true });
  return `Contrato assinado: ${fmt(entra)} de entrada no caixa. A unidade de ${p.cidade} abre com o seu padrão; os royalties vêm uma vez por ano.`;
}

export function dispTaxa66(v: Vida, taxa: Taxa66): Veredito {
  const f = franquiaDe66(v);
  if (!f) return bloqueio('impossivel', 'Não há franquia.');
  if (f.taxa === taxa) return bloqueio('incompativel', 'Já é esta.');
  if (f.tTaxa !== undefined && v.t - f.tTaxa < 12) return bloqueio('requisito', 'A taxa muda uma vez por ano.');
  return PERMITIDO;
}
export function fazerTaxa66(v: Vida, taxa: Taxa66): string { const f = franquiaDe66(v)!; f.taxa = taxa; f.tTaxa = v.t; return `Taxa ${TAXAS66[taxa].nome.toLowerCase()} para toda a rede. ${TAXAS66[taxa].diz}`; }

type ComoUnidade66 = 'visitar' | 'socorrer' | 'cobrar' | 'tirar';
export function dispUnidade66(v: Vida, id: string, como: ComoUnidade66): Veredito {
  const n = negocioAberto(v), u = n?.franquia66?.unidades.find(x => x.id === id);
  if (!n || !u) return bloqueio('impossivel', 'Essa unidade não existe mais.');
  if (como === 'visitar') return v.anoAtual.acoes.includes(`visita66:${id}`) ? bloqueio('incompativel', 'Você já foi lá este ano.') : cabe(v, n, custoDaVisita66(v), 'A visita custa');
  if (como === 'tirar') return PERMITIDO;
  if (u.mal === undefined) return bloqueio('incompativel', 'A unidade não está em apuros.');
  return como === 'socorrer' ? cabe(v, n, custoDoSocorro66(v), 'O socorro custa') : PERMITIDO;
}
export function fazerUnidade66(v: Vida, id: string, como: ComoUnidade66): string {
  const n = negocioAberto(v)!, f = n.franquia66!, u = f.unidades.find(x => x.id === id)!;
  const conta = (t: string, tom: 'bom' | 'ruim' | 'neutro' = 'neutro') => escrever(v, { texto: t, relevancia: 'cotidiano', tema: 'trabalho', tom, escolha: true });
  switch (como) {
    case 'visitar':
      v.anoAtual.acoes.push(`visita66:${id}`);
      pagarPeloCaixa(v, n, custoDaVisita66(v));
      u.padrao = clamp(u.padrao + 18); u.saude = clamp(u.saude + 5);
      return `Dois dias em ${u.cidade}, da porta ao caixa. ${u.dono} anotou tudo: a unidade ficou ${palavraDoPadrao66(u.padrao)}.`;
    case 'socorrer':
      pagarPeloCaixa(v, n, custoDoSocorro66(v));
      u.mal = undefined; u.saude = clamp(u.saude + 32); u.padrao = clamp(u.padrao + 8);
      conta(`Socorreu a unidade de ${u.cidade}: ${fmt(custoDoSocorro66(v))} e um mês de atenção.`, 'bom');
      return `${u.dono} respirou. A unidade de ${u.cidade} voltou a ${palavraDaSaude66(u.saude).replace('vai bem', 'ir bem').replace('se paga', 'se pagar').replace('aperta', 'andar, apertada')}.`;
    case 'cobrar': {
      const deu = rngDe(v.id, 'cobrar66', id, v.t).chance(0.55);
      u.mal = undefined;
      if (deu) { u.padrao = clamp(u.padrao + 25); u.saude = clamp(Math.max(u.saude, 30) + 10); } else { u.saude = clamp(Math.max(u.saude, 30) - 6); u.padrao = clamp(u.padrao - 5); }
      conta(deu ? `Cobrou o contrato da unidade de ${u.cidade}, e ela se acertou.` : `Cobrou o contrato da unidade de ${u.cidade}. A relação azedou.`, deu ? 'bom' : 'ruim');
      return deu ? `A carta do contrato funcionou: ${u.dono} refez a casa como estava no manual.` : `${u.dono} respondeu por advogado. A unidade segue aberta, com má vontade.`;
    }
    case 'tirar':
      f.unidades = f.unidades.filter(x => x !== u); f.fecharam += 1;
      conta(`Tirou o nome ${em(n.nome).replace(/^n/, 'd')} da unidade de ${u.cidade}.`);
      return `A placa saiu na mesma semana. Os royalties de ${u.cidade} acabam aqui, e a fama ${em(n.nome).replace(/^n/, 'd')} fica protegida.`;
  }
}

/** Depois do ano do negócio: os royalties, o padrão que escorrega, a unidade que aperta e o pedido novo. */
export function anoDaFranquia66(v: Vida): void {
  garantirFranquia66(v);
  const n = negocioAberto(v), f = n?.franquia66;
  if (!n || !f) return;
  let veio = 0, contam = 0;
  for (const u of [...f.unidades]) {
    if (v.t - u.t < 12) continue;
    const r = rngDe(v.id, 'unidade66', u.id, v.t);
    if (u.mal !== undefined && v.t - u.mal >= 12) {
      f.unidades = f.unidades.filter(x => x !== u); f.fecharam += 1;
      // A fama sente, mas pouco e nunca abaixo do que é comum: a unidade de fora não derruba o negócio daqui.
      if ((n.reputacao ?? 0) > 52) n.reputacao = Math.max(50, n.reputacao! - 3);
      escrever(v, { texto: `A unidade de ${u.cidade} fechou sem resposta sua, com o nome ${em(n.nome).replace(/^n/, 'd')} ainda na porta.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' });
      continue;
    }
    u.padrao = clamp(u.padrao - (tem(n, 'gestao') ? 5 : 8) + r.normal() * 3);
    u.saude = clamp(u.saude + (u.padrao - 52) / 6 + TAXAS66[f.taxa].saude + (v.economia?.fase === 'crise' ? -8 : 0) + r.normal() * 7);
    u.ultimo = royaltyDe66(v, f, u);
    veio += u.ultimo; contam += 1;
    if (u.saude < 30) u.mal ??= v.t; else u.mal = undefined;
  }
  if (contam) {
    n.caixa = (n.caixa ?? 0) + veio; f.total += veio;
    escrever(v, { texto: contam === 1 ? `Os royalties da unidade de ${f.unidades.find(u => u.ultimo)?.cidade ?? 'fora'}: ${fmt(veio)} no caixa.` : `As ${contam} unidades da rede mandaram ${fmt(veio)} de royalties para o caixa.`, relevancia: 'tecnico', tema: 'trabalho', tom: 'bom' });
  }
  if (f.pedido && v.t - f.pedido.t >= 12) f.pedido = undefined;
  const r = rngDe(v.id, 'pedido66', v.t);
  if (!f.pedido && firme(n, v) && f.unidades.length < MAX_UNIDADES66 && r.chance(0.3)) { const g = gente(v, 'pedido'); f.pedido = { dono: g.nome, genero: g.genero, cidade: cidadeNova(v, f, 'pedido'), t: v.t }; }
}

const ONDE = 'Carreira › Trabalho › o seu negócio';
ESPERAS58.push(v => { const u = franquiaDe66(v)?.unidades.find(x => x.mal !== undefined); return u ? { id: `unidade66:${u.id}:${u.mal}`, titulo: `A unidade de ${u.cidade} vai mal`, onde: ONDE } : undefined; });
ESPERAS58.push(v => { const p = franquiaDe66(v)?.pedido; return p ? { id: `pedido66:${p.t}:${p.cidade}`, titulo: `${p.dono} quer abrir uma unidade em ${p.cidade}`, onde: ONDE } : undefined; });
export { NOTA as NOTA_DO_CAIXA66 };
