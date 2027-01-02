/**
 * VIDA 71.1 · OS PRESENTES GRANDES. Dar um carro, uma casa, uma joia ou dinheiro: comprado na hora ou o que já é seu. O que se
 * dá passa a ser da pessoa de verdade (`Pessoa.posses`): entra na partilha, na herança e na vida de quem continuar a
 * história. Quem ganha pode recusar (a intimidade decide), muda de casa, vende, bate, e às vezes devolve o gesto. E quem
 * gosta de você, e pode, oferece também (`oferta`): aceitar, dividir a conta ou recusar.
 * Estado: `v.presentes711` (opcional). O que volta quando a pessoa morre: `sistemas/presentesDeVolta711`.
 */
import type { Bem, Colecionavel, Imovel, Pessoa, Veiculo, Vida, Vinculo } from '../tipos';
import { bloqueio, podeTentar, type Veredito } from '../plausibilidade';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, parceiro, tirarBem, vinculosVivos } from '../nucleo';
import { dinheiro as fmt, flex, listaNatural } from '../texto';
import { municipio, paisDaCidade } from '../dados/lugares';
import { modeloMoradia, modeloVeiculo, nomeDaVersao, versaoVeiculo } from '../dados/bens';
import { pecaDeColecao } from '../dados/colecionaveis';
import { regrasDoPais } from '../dados/sucessao';
import { paisDaVida } from '../mundo/vida';
import { converterEntrePaises } from '../mundo/moeda';
import { regrasDaVida } from '../mundo/regras';
import { patrimonio, rendaPropriaMensal, disponivel } from '../sistemas/dinheiro';
import { catalogoDeVeiculos, ofertasDeImoveis, ofertasDeVeiculos, type OfertaImovel, type OfertaVeiculo } from '../sistemas/mercado';
import { nomeDoVeiculo, valorDeMercadoDoVeiculo, vecFeminino } from '../sistemas/veiculos';
import { aluguelDeMercado } from '../sistemas/imoveis';
import { colecao, ofertasDeColecao, disponibilidadeComprarColecao, type OfertaDeColecao } from '../sistemas/colecao';
import { cambioDaFamilia, registrarAjudaDada, responsaveis } from '../sistemas/origem';
import { economiasEstimadas } from '../sistemas/economiasNpc';
import { estadoDaRelacao } from '../sistemas/lacos';
import { sairDeCasa } from '../sistemas/filhos';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { temCasa77 } from '../v77/memoria77';
import { gastar70, humor70, laco70, podePagar70, preco70, presoOuMenor70, viva70 } from '../v70/efeitos70';
import { DE_FAMILIA711, DEPOIS711, DESTINO711, OFERTAS711, REACOES711, type Ctx711, type CtxOferta711 } from './dados/presentes711';

export type Destino711 = 'sai_da_sua' | 'menor' | 'inquilino' | 'par' | 'longe' | 'tem' | 'muda';
export type Tipo711 = 'veiculo' | 'imovel' | 'peca' | 'dinheiro';
/** Um presente grande que você deu: a quem, o quê, quanto valia, e o que virou. */
export interface Dado711 { para: string; tipo: Tipo711; nome: string; bemId?: string; valor: number; t: number; destino?: Destino711; dirige?: 'aprende'; meu?: true; doAcervo?: 'familia'; alivio?: true; fim?: 'vendeu' | 'voltou'; ditos?: string[] }
/** O que oferecem a você: vale até o fim do ano. `preco` é o que a pessoa gasta (0 quando já era dela). */
export interface Oferta711 { id: string; de: string; t: number; tipo: 'veiculo' | 'imovel' | 'peca'; nome: string; valor: number; preco: number; bem?: Bem; peca?: Colecionavel; dela?: string; anos?: number }
export interface Presentes711 { dados: Dado711[]; oferta?: Oferta711; tOferta?: number; feitas: string[]; ditos: string[]; recebidos: { de: string; tipo: Tipo711; nome: string; t: number; motivo: string; como: 'aceitou' | 'dividiu' }[] }
export type OQue711 = { tipo: 'bem'; id: string } | { tipo: 'peca'; id: string } | { tipo: 'veiculo'; oferta: string } | { tipo: 'imovel'; oferta: string } | { tipo: 'joia'; oferta: string } | { tipo: 'dinheiro'; valor: number };
export type OpPresente711 = { o: 'presente711'; fazer: 'dar'; para: string; oque: OQue711 } | { o: 'presente711'; fazer: 'dois'; bem: string } | { o: 'presente711'; fazer: 'responder'; como: 'aceitar' | 'dividir' | 'recusar' };

const estado = (v: Vida): Presentes711 => (v.presentes711 ??= { dados: [], feitas: [], ditos: [], recebidos: [] });
const maioridade = (v: Vida): number => regrasDaVida(v).maioridade;
const JUNTOS = ['namoro', 'morando_junto', 'casamento'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const ehMoradiaFem = (id: string) => /^(casa|kitnet|mansao|cobertura)/.test(id) || /^(casa|quitinete|kitnet|vila|palafita|mansão|cabana)/i.test(modeloMoradia(id).nome);
const semArt = (s: string) => s.replace(/^(o|a|os|as) /, '');
const paisDe = (p: Pessoa) => paisDaCidade(p.municipioId);
const paraLa = (v: Vida, p: Pessoa, x: number) => Math.round(converterEntrePaises(x, paisDaVida(v), paisDe(p)));
const paraCa = (v: Vida, p: Pessoa, x: number) => Math.round(converterEntrePaises(x, paisDe(p), paisDaVida(v)));

/* ------------------------------------------------------------------ o que dá para dar */

export const cidadeDaCasa711 = (v: Vida, p: Pessoa): string => (paisDe(p) === paisDaVida(v) ? p.municipioId : v.moradia.municipioId);
/** Os carros, motos e bicicletas à venda na sua cidade que servem para a idade de quem ganha. */
export function veiculosPara711(v: Vida, p: Pessoa): OfertaVeiculo[] {
  const i = idadePessoa(v, p);
  return catalogoDeVeiculos(v).filter(o => { const m = modeloVeiculo(o.modeloId); return ['bicicleta', 'moto', 'carro'].includes(m.categoria) && i >= m.idadeMin; });
}
export const casasPara711 = (v: Vida, p: Pessoa): OfertaImovel[] => ofertasDeImoveis(v, 'venda', cidadeDaCasa711(v, p)).sort((a, b) => a.preco - b.preco);
export const joias711 = (v: Vida): OfertaDeColecao[] => [...ofertasDeColecao(v, 'joalheria'), ...ofertasDeColecao(v, 'relojoaria')]
  .filter(o => !o.unica && disponibilidadeComprarColecao(v, o.id).motivo?.startsWith('Lista de espera') !== true && !v.anoAtual.acoes.includes(`colecao:${o.id}`)).sort((a, b) => a.preco - b.preco);
export function quantias711(v: Vida): number[] {
  const tem = disponivel(v), xs = [500, 2000, 10000, 50000, 200000, 1000000].map(x => preco70(v, x));
  const cabe = xs.filter(x => x <= tem);
  return cabe.length ? cabe : [xs[0]];
}

interface Coisa711 { tipo: Tipo711; o: string; um: string; f: boolean; valor: number; preco: number; bem?: Bem; peca?: Colecionavel; ofV?: OfertaVeiculo; ofI?: OfertaImovel; ofJ?: OfertaDeColecao; cidade?: string }
const nomeVeic = (b: { versaoId?: string; modeloId: string; nome: string }) => { const f = vecFeminino(b), n = nomeDoVeiculo(b); return { f, o: `${f ? 'a' : 'o'} ${n}`, um: `${f ? 'uma' : 'um'} ${n}` }; };
const nomeCasa = (id: string, nome = modeloMoradia(id).nome) => { const f = ehMoradiaFem(id) || /^casa/.test(nome); return { f, o: `${f ? 'a' : 'o'} ${nome}`, um: `${f ? 'uma' : 'um'} ${nome}` }; };
function nomePeca(pecaId: string, nome: string) {
  const a = pecaDeColecao(pecaId)?.artigo ?? (/^(corrente|pulseira|tela|camisa|bola|tiara|aliança)/i.test(nome) ? 'a' : 'o');
  return { f: a.startsWith('a'), o: `${a} ${nome}`, um: `${{ o: 'um', a: 'uma', os: 'uns', as: 'umas' }[a as 'o'] ?? 'um'} ${nome}` };
}
const coisa = (v: Vida, p: Pessoa, q: OQue711): Coisa711 | undefined => {
  if (q.tipo === 'dinheiro') return q.valor > 0 && Number.isFinite(q.valor) ? { tipo: 'dinheiro', o: `os ${fmt(q.valor)}`, um: fmt(q.valor), f: false, valor: q.valor, preco: q.valor } : undefined;
  if (q.tipo === 'bem') {
    const b = v.financas.bens.find(x => x.id === q.id); if (!b) return undefined;
    return { tipo: b.tipo, ...(b.tipo === 'veiculo' ? nomeVeic(b) : nomeCasa(b.modeloId, b.nome)), valor: Math.round(b.tipo === 'veiculo' ? valorDeMercadoDoVeiculo(v, b) : b.valor), preco: 0, bem: b };
  }
  if (q.tipo === 'peca') { const c = colecao(v).find(x => x.id === q.id); return c && { tipo: 'peca', ...nomePeca(c.pecaId, c.nome), valor: c.valor, preco: 0, peca: c }; }
  if (q.tipo === 'veiculo') { const o = ofertasDeVeiculos(v, q.oferta.split('-')[1] as OfertaVeiculo['lugar']).find(x => x.id === q.oferta), x = o && versaoVeiculo(o.versaoId); return o && { tipo: 'veiculo', ...nomeVeic({ versaoId: o.versaoId, modeloId: o.modeloId, nome: x ? nomeDaVersao(x) : modeloVeiculo(o.modeloId).nome }), valor: o.preco, preco: o.preco, ofV: o }; }
  if (q.tipo === 'imovel') { const o = casasPara711(v, p).find(x => x.id === q.oferta); return o && { tipo: 'imovel', ...nomeCasa(o.modeloId), valor: o.preco, preco: o.preco, ofI: o, cidade: cidadeDaCasa711(v, p) }; }
  const o = joias711(v).find(x => x.id === q.oferta); return o && { tipo: 'peca', ...nomePeca(o.pecaId, o.nome), valor: o.valorEstimado, preco: o.preco, ofJ: o };
};

/* ------------------------------------------------------------------ quem ganha */

export function lacoDe711(vin: Vinculo): Ctx711['laco'] {
  const k = vin.parentesco ?? '';
  if (vin.romance && JUNTOS.includes(vin.romance.estagio)) return 'par';
  if (['mae', 'pai', 'madrasta', 'padrasto', 'sogro'].includes(k)) return 'pais';
  if (k === 'avo') return 'avo';
  if (['filho', 'enteado', 'neto', 'bisneto'].includes(k)) return 'filho';
  if (k === 'irmao' || k === 'meio_irmao') return 'irmao';
  return k ? 'parente' : 'amigo';
}
const moraAqui = (vin: Vinculo) => vin.convivio.includes('casa');
const temCasa = (v: Vida, p: Pessoa): boolean => {
  if (temCasa77(v, p)) return true;
  const i = idadePessoa(v, p);
  return i >= 22 && rngDe(p.id, 'casa711').next() < (i >= 60 ? 0.75 : i >= 40 ? 0.5 : 0.18) + (p.renda > 9000 ? 0.2 : 0);
};
/** Carteira de motorista: quem nunca tirou, e quem já parou. */
function dirige(v: Vida, p: Pessoa): 'sim' | 'aprende' | 'parou' {
  const i = idadePessoa(v, p), x = rngDe(p.id, 'cnh711').next();
  if (i >= 78 && x < 0.3 + (i - 78) * 0.06) return 'parou';
  return x > 0.82 || i <= 19 ? 'aprende' : 'sim';
}
/** A intimidade que cada presente pede; família próxima quase sempre aceita. */
function recusa(v: Vida, p: Pessoa, vin: Vinculo, c: Coisa711): string | undefined {
  const laco = lacoDe711(vin), renda = Math.max(p.renda, preco70(v, 1800)), n = p.nome;
  if (c.tipo === 'veiculo' && modeloVeiculo(c.bem?.tipo === 'veiculo' ? c.bem.modeloId : c.ofV!.modeloId).categoria === 'bicicleta') return undefined;
  const orgulho = p.temperamento.responsabilidade > 0.3 && p.temperamento.afabilidade < 0 ? 8 : 0;
  const familia = ['pais', 'avo', 'filho', 'irmao'].includes(laco) || (laco === 'par' && vin.romance!.estagio !== 'namoro');
  const pede = familia ? 22 + orgulho : c.tipo === 'imovel' ? 78 + orgulho : c.tipo === 'veiculo' ? 62 + orgulho : c.valor > renda * 6 ? 70 + orgulho : c.valor > renda ? 52 : 35;
  if (laco === 'par' && vin.romance!.estagio === 'namoro' && c.tipo === 'imovel' && v.t - vin.romance!.tEstagio < 12) return `Vocês namoram há menos de um ano. ${n} não aceitaria ${c.um} agora: pareceria pressa.`;
  if (vin.proximidade >= pede) return undefined;
  if (familia) return `Do jeito que vocês estão, ${n} não aceitaria. Antes do presente, falta a conversa.`;
  return p.temperamento.extroversao > 0.2 ? `${n} riria, achando que é brincadeira, e depois diria não. Vocês ainda não têm intimidade para isso.` : `${n} ficaria sem jeito e recusaria: é grande demais para a amizade que vocês têm hoje.`;
}
function destinoDe(v: Vida, p: Pessoa, vin: Vinculo, c: Coisa711): Destino711 {
  const b = c.bem?.tipo === 'imovel' ? c.bem : undefined, onde = b?.municipioId ?? c.cidade;
  if (b?.alugadoPor) return 'inquilino';
  if (idadePessoa(v, p) < 18) return 'menor';
  if (lacoDe711(vin) === 'par' && moraAqui(vin)) return 'par';
  if (onde !== p.municipioId) return 'longe';
  if (moraAqui(vin)) return lacoDe711(vin) === 'filho' || lacoDe711(vin) === 'irmao' ? 'sai_da_sua' : 'tem';
  return temCasa(v, p) ? 'tem' : 'muda';
}
function ctx(v: Vida, d: Dado711, c?: Coisa711): Ctx711 | undefined {
  const p = v.pessoas[d.para], vin = v.vinculos[d.para]; if (!p || !vin) return undefined;
  const b = c?.bem ?? p.posses?.bens.find(x => x.id === d.bemId), f = /^(a|as) /.test(d.nome);
  const par = p.parceiroId ? v.pessoas[p.parceiroId] : undefined, meus = Object.values(v.pessoas).filter(x => x.vivo && !x.especie && x.genitores?.includes(p.id) && idadePessoa(v, x) < 14).length;
  return { v, p, vin, d, b, i: idadePessoa(v, p), n: p.nome, g: (m, fe, x) => flex(p.genero, m, fe, x), c: (m, fe) => (f ? fe : m), o: d.nome, anos: Math.floor((v.t - d.t) / 12), perto: p.municipioId === v.moradia.municipioId, par: par?.vivo ? par : undefined, filhos: meus, cidade: municipio(p.municipioId).nome, laco: lacoDe711(vin) };
}

/* ------------------------------------------------------------------ a conta e o que muda */

export interface Conta711 { preco: number; papel: number; quitar: number; total: number }
function conta(v: Vida, c: Coisa711): Conta711 {
  const quitar = c.bem ? Math.round(v.financas.dividas.find(d => d.bemId === c.bem!.id)?.saldo ?? 0) : 0;
  // Comprado já no nome de quem ganha: a escritura da compra. O que era seu: o imposto da doação e o cartório do país.
  const papel = c.tipo === 'imovel' ? Math.round((c.ofI ? c.preco * 0.04 : c.valor * Math.max(0.01, regrasDoPais(paisDaVida(v)).custoTransmissao)) / 100) * 100 : c.bem ? preco70(v, 400) : 0;
  return { preco: c.preco, papel, quitar, total: c.preco + papel + quitar };
}
const comumCom = (p: Pessoa, par?: Pessoa) => !!par && !!p.genitores?.includes(par.id);
/** Quem também tem opinião: o par (quando é dos dois ou pesa) e os irmãos de quem ganha. */
function quemSente(v: Vida, p: Pessoa, c: Coisa711): { par?: { p: Pessoa; vin: Vinculo }; irmaos: Pessoa[] } {
  const x = parceiro(v), vin = v.vinculos[p.id], pesa = c.valor + c.preco > Math.max(preco70(v, 15000), patrimonio(v) * 0.12);
  const par = x && x.p.id !== p.id && moraAqui(x.vin) && pesa && !comumCom(p, x.p) && x.vin.proximidade < 72 ? x : undefined;
  if (vin.parentesco !== 'filho' || (c.tipo !== 'imovel' && c.valor < preco70(v, 30000))) return { par, irmaos: [] };
  const total = (id: string) => (v.presentes711?.dados ?? []).filter(d => d.para === id).reduce((s, d) => s + d.valor, 0), novo = total(p.id) + c.valor;
  return { par, irmaos: filhos(v).filter(f => f.vivo && f.id !== p.id && v.vinculos[f.id]?.parentesco === 'filho' && idadePessoa(v, f) >= 15 && f.temperamento.afabilidade < 0.45 && total(f.id) < novo * 0.6) };
}
/** O que se lê antes de dar: o que a pessoa vai fazer, quem não vai gostar, e a conta. */
export function leitura711(v: Vida, para: string, q: OQue711): { nome: string; um: string; linhas: string[]; conta: Conta711; destino?: Destino711 } | undefined {
  const p = v.pessoas[para], vin = v.vinculos[para], c = p && coisa(v, p, q); if (!p || !vin || !c) return undefined;
  const k = ctx(v, { para, tipo: c.tipo, nome: c.o, valor: c.valor, t: v.t }, c)!, linhas: string[] = [];
  const destino = c.tipo === 'imovel' ? destinoDe(v, p, vin, c) : undefined;
  if (destino) linhas.push(DESTINO711[destino](k));
  if (c.tipo === 'veiculo') {
    const m = modeloVeiculo(c.bem?.tipo === 'veiculo' ? c.bem.modeloId : c.ofV!.modeloId);
    if (m.cnh && dirige(v, p) === 'aprende') linhas.push(`${p.nome} ainda não dirige: vai tirar a carteira primeiro.`);
    else if (m.categoria === 'bicicleta') linhas.push(k.perto ? 'Para andar por perto, sem carteira nem imposto.' : `Segue pela transportadora até ${k.cidade}.`);
    else if (!k.perto) linhas.push(`Vai de cegonha até ${k.cidade}. Com ${c.f ? 'ela' : 'ele'} na porta, as visitas ficam mais fáceis.`);
    else if (k.filhos && m.categoria === 'carro') linhas.push(`${p.nome} tem criança pequena em casa: vai usar todo dia.`);
  }
  if (c.tipo === 'dinheiro' && aperto(p) && c.valor >= alivia(v, p)) linhas.push(`É o bastante para tirar ${p.nome} do aperto.`);
  if (c.peca?.afeto || c.peca?.procedencia === 'herdada') linhas.push(`Esta peça tem história na sua família, e ${p.nome} sabe.`);
  if (c.bem && v.financas.veiculoPrincipal === c.bem.id) linhas.push(`É ${c.f ? 'a sua' : 'o seu'} do dia a dia: você fica sem ${c.f ? 'ela' : 'ele'}.`);
  const s = quemSente(v, p, c);
  if (s.par) linhas.push(`${s.par.p.nome} vai achar que devia ter opinado.`);
  if (s.irmaos.length) linhas.push(`${listaNatural(s.irmaos.map(x => x.nome))} ${s.irmaos.length > 1 ? 'vão' : 'vai'} fazer a comparação.`);
  return { nome: c.o, um: c.um, linhas, conta: conta(v, c), destino };
}
const aperto = (p: Pessoa) => (p.aperto?.tipo === 'dinheiro' && !p.aperto.resolvido ? p.aperto : undefined);
const alivia = (v: Vida, p: Pessoa) => Math.max(preco70(v, 3000), paraCa(v, p, p.renda * 2));

/* ------------------------------------------------------------------ disponibilidade */

function dispDar(v: Vida, para: string, q: OQue711): Veredito {
  const no = presoOuMenor70(v, idade(v), q.tipo === 'dinheiro' ? 16 : maioridade(v)); if (no) return no;
  const p = viva70(v, para), vin = v.vinculos[para];
  if (!p || p.especie) return bloqueio('impossivel', 'Não dá para dar isso.');
  if (estadoDaRelacao(v, vin) === 'rompido') return bloqueio('incompativel', 'Vocês não se falam: um presente agora não chegaria como presente.');
  if (vin.digital?.bloqueado !== undefined) return bloqueio('incompativel', 'Você bloqueou essa pessoa.');
  const f = v.fatos[`presente711_${para}`];
  if (f !== undefined && Math.floor(f / 12) === Math.floor(v.t / 12)) return bloqueio('incompativel', `${p.nome} já ganhou um presente grande seu neste ano.`);
  const c = coisa(v, p, q); if (!c) return bloqueio('impossivel', 'Isso já não está disponível.');
  const b = c.bem, i = idadePessoa(v, p);
  if (b) {
    if (b.bloqueio) return bloqueio('ilegal', 'Bloqueado pela Justiça enquanto o processo corre: não se dá.');
    if (b.tipo === 'veiculo' && b.restauro71?.aberto !== undefined) return bloqueio('incompativel', 'Está em obra, desmontado. Termine antes de dar.');
    if (b.tipo === 'imovel' && b.rural) return bloqueio('incompativel', 'Terra com lavoura e bicho não se passa assim: ela fica para o testamento.');
    if (v.moradia.imovelId === b.id) return bloqueio('incompativel', lacoDe711(vin) === 'par' && moraAqui(vin) ? 'Vocês moram aqui. Dá para pôr a casa no nome dos dois, em Casa e bens.' : 'Você mora aqui. Mude-se antes, ou dê outra.');
    if (b.tipo === 'imovel' && v.financas.dividas.some(d => (d.atraso ?? 0) > 0)) return bloqueio('ilegal', 'Com dívida em atraso, a Justiça desfaz a doação de um imóvel. Acerte as contas antes.');
    if (b.dono === 'casal') {
      const x = parceiro(v);
      if (x && x.p.id !== para && !comumCom(p, x.p) && !(vin.parentesco && x.vin.proximidade >= 55) && x.vin.proximidade < 78) return bloqueio('requisito', `É dos dois, e ${x.p.nome} não assina.`);
      if (x && (vin.romance?.secreto || vin.romance?.paralelo || vin.romance?.estagio === 'ex')) return bloqueio('requisito', `É dos dois: a assinatura teria de ser de ${x.p.nome} também.`);
    }
  }
  if (c.tipo === 'veiculo') {
    const m = modeloVeiculo(b?.tipo === 'veiculo' ? b.modeloId : c.ofV!.modeloId);
    if (paisDe(p) !== paisDaVida(v)) return bloqueio('impossivel', `${p.nome} vive em outro país: levar ${c.o} custaria mais que comprar um lá. Dinheiro chega.`);
    if (i < m.idadeMin) return bloqueio('ilegal', `${p.nome} tem ${i} anos: ${m.nome}, só a partir dos ${m.idadeMin}.`);
    if (m.cnh && dirige(v, p) === 'parou') return bloqueio('incompativel', `${p.nome} parou de dirigir.`);
  }
  if (c.tipo === 'imovel' && i < 18 && !['filho', 'enteado', 'neto', 'irmao', 'meio_irmao'].includes(vin.parentesco ?? '')) return bloqueio('incompativel', `${p.nome} é menor, e quem responde são os pais.`);
  if (c.tipo === 'peca' && i < 12) return bloqueio('incompativel', `${p.nome} tem ${i} anos. Guarde para quando souber o que é.`);
  const r = recusa(v, p, vin, c); if (r) return bloqueio('incompativel', r);
  return podePagar70(v, conta(v, c).total);
}

/* ------------------------------------------------------------------ dar */

const RESPONSAVEL = new Set(['mae', 'pai']);
/** O que é da pessoa: com as economias que ela já tinha. Mãe e pai guardam só os presentes (a herança deles é a de sempre). */
function possesDe(v: Vida, p: Pessoa) {
  const so = RESPONSAVEL.has(v.vinculos[p.id]?.parentesco ?? '');
  return (p.posses ??= { dinheiro: so ? 0 : economiasEstimadas(v, p), bens: [], historia: [], ...(so ? { so711: true as const } : {}) });
}
function dar(v: Vida, para: string, q: OQue711): string {
  const p = v.pessoas[para], vin = v.vinculos[para], c = coisa(v, p, q)!, k = conta(v, c), s = quemSente(v, p, c), eu = v.eu.nome;
  const d: Dado711 = { para, tipo: c.tipo, nome: c.o, valor: Math.round(c.valor), t: v.t };
  if (c.tipo === 'imovel') d.destino = destinoDe(v, p, vin, c);
  gastar70(v, c.tipo === 'dinheiro' ? `Dinheiro para ${p.nome}` : `Presente para ${p.nome}: ${semArt(c.o)}`, k.total);
  let b: Bem | undefined;
  const historia = { t: v.t, texto: `Presente de ${eu} para ${p.nome}.` };
  if (c.bem) {
    b = { ...structuredClone(c.bem), dono: 'eu', valor: paraLa(v, p, c.valor), historia: [...(c.bem.historia ?? []), historia] } as Bem;
    if (b.tipo === 'veiculo') { delete b.papel; delete b.garagem; delete b.seguro66; delete b.temporada66; delete b.local; delete b.parado; if (b.restauro71) delete b.restauro71.para; }
    else { delete b.herdado; delete b.inquilino66; delete b.vago66; }
    tirarBem(v.financas, b.id); v.financas.dividas = v.financas.dividas.filter(x => x.bemId !== b!.id); d.meu = true;
  } else if (c.ofV) { b = veicDaOferta(v, c.ofV, historia); b.valor = paraLa(v, p, c.valor); }
  else if (c.ofI) { b = casaDaOferta(v, c.ofI, c.cidade!, historia); b.valor = paraLa(v, p, c.valor); }
  if (b) { d.bemId = b.id; possesDe(v, p).bens.push(b); }
  if (c.peca) {
    if (c.peca.afeto || c.peca.procedencia === 'herdada') d.doAcervo = 'familia';
    v.financas.colecao = colecao(v).filter(x => x !== c.peca); d.bemId = c.peca.id;
    (possesDe(v, p).colecao ??= []).push({ ...structuredClone(c.peca), local: undefined, comodo: undefined, exposta: undefined, emprestadaA: undefined, historia: [...(c.peca.historia ?? []), historia] });
  }
  if (c.ofJ) { v.anoAtual.acoes.push(`colecao:${c.ofJ.id}`); const x = pecaNova(v, c.ofJ, historia); d.bemId = x.id; (possesDe(v, p).colecao ??= []).push(x); }
  if (c.tipo === 'dinheiro') {
    if (responsaveis(v).some(x => x.p.id === para)) registrarAjudaDada(v, p, c.valor);
    else { const pos = possesDe(v, p); pos.dinheiro += paraLa(v, p, c.valor); pos.historia.push({ t: v.t, texto: `Presente de ${eu}`, valor: paraLa(v, p, c.valor) }); }
    if (aperto(p) && c.valor >= alivia(v, p)) { p.aperto!.resolvido = v.t; d.alivio = true; }
  }
  if (c.tipo === 'veiculo' && modeloVeiculo((b as Veiculo).modeloId).cnh && dirige(v, p) === 'aprende') d.dirige = 'aprende';
  estado(v).dados.push(d); v.fatos[`presente711_${para}`] = v.t; v.anoAtual.acoes.push(`pessoa:presente:${para}`);
  const texto = escolherReacao(v, ctx(v, d, { ...c, bem: b })!);
  // O gesto pesa pelo que é para quem dá e para quem ganha; o que já era seu, ou tinha história, pesa mais.
  const gesto = clamp(Math.round(c.valor / Math.max(1, rendaPropriaMensal(v) * 3)), 0, 5) + (c.tipo === 'imovel' ? 9 : c.tipo === 'veiculo' ? 6 : 4) + (d.doAcervo ? 4 : 0) + (d.alivio ? 3 : 0);
  vin.confianca = clamp(vin.confianca + 4); laco70(v, para, gesto); humor70(v, { feliz: c.tipo === 'imovel' ? 4 : 2 });
  if (d.destino === 'sai_da_sua') sairDeCasa(v, p, vin, null, `para ${c.o} que ganhou de presente`, true);
  lembrarCom(v, para, c.tipo === 'dinheiro' ? `Ganhou ${c.um} de você.` : `Ganhou de você ${c.um}.`, 'presente', 3);
  escrever(v, { texto: `Deu ${c.um} de presente para ${p.nome}.`, relevancia: c.tipo === 'imovel' || c.tipo === 'veiculo' ? 'biografia' : 'cotidiano', tema: vin.parentesco ? 'familia' : 'amizade', tom: 'bom', escolha: true, pessoas: [para] });
  return [texto, ...sentiram(v, p, vin, c, s)].join(' ');
}
function sentiram(v: Vida, p: Pessoa, vin: Vinculo, c: Coisa711, s: ReturnType<typeof quemSente>): string[] {
  const out: string[] = [];
  if (s.par) {
    const x = s.par, escondido = !!vin.romance && x.p.id !== p.id;
    x.vin.tensao = clamp(x.vin.tensao + (escondido ? 22 : 9)); if (escondido) x.vin.confianca = clamp(x.vin.confianca - 15);
    lembrarCom(v, x.p.id, `Soube depois que você deu ${c.um} a ${p.nome}.`, 'conflito', escondido ? 3 : 1);
    out.push(escondido ? `${x.p.nome} achou o recibo no bolso do seu casaco e perguntou quem era ${p.nome}.` : `${x.p.nome} soube quando já estava feito. "Eu teria dito sim. Queria ter sido perguntad${flex(x.p.genero, 'o', 'a', 'e')}."`);
  }
  for (const f of s.irmaos) { laco70(v, f.id, c.tipo === 'imovel' ? -7 : -4); lembrarCom(v, f.id, `Você deu ${c.um} a ${p.nome}.`, 'conflito', 1); }
  if (s.irmaos.length) out.push(`${listaNatural(s.irmaos.map(x => x.nome))} ${s.irmaos.length > 1 ? 'deram' : 'deu'} os parabéns com a boca fechada.`);
  return out;
}
function escolherReacao(v: Vida, c: Ctx711): string {
  const r = REACOES711.filter(x => x.tipo === c.d.tipo && x.quando(c)), usou = estado(v).ditos;
  const novo = r.find(x => !usou.includes(`r${REACOES711.indexOf(x)}`)) ?? r[0];
  usou.push(`r${REACOES711.indexOf(novo)}`);
  return novo.t(c);
}
type H = { t: number; texto: string };
const veicDaOferta = (v: Vida, o: OfertaVeiculo, h: H): Veiculo => ({ id: `v${v.seq++}`, tipo: 'veiculo', modeloId: o.modeloId, versaoId: o.versaoId, nome: versaoVeiculo(o.versaoId) ? nomeDaVersao(versaoVeiculo(o.versaoId)!) : modeloVeiculo(o.modeloId).nome, cor: o.cor, corNome: o.corNome, valor: o.preco, precoPago: o.preco, tCompra: v.t, estado: o.estado, anoFabricacao: o.anoFabricacao, usado: o.usado, dono: 'eu', historia: [h] });
const casaDaOferta = (v: Vida, o: OfertaImovel, cidade: string, h: H): Imovel => ({ id: `i${v.seq++}`, tipo: 'imovel', modeloId: o.modeloId, nome: modeloMoradia(o.modeloId).nome, valor: o.preco, precoPago: o.preco, tCompra: v.t, municipioId: cidade, estado: o.estado === 'novo' ? 100 : o.estado === 'bom' ? 82 : 55, bairro: o.bairro, indiceBairro: o.indiceBairro, dono: 'eu', tManutencao: v.t, historia: [h] });
const pecaNova = (v: Vida, o: OfertaDeColecao, h: H): Colecionavel => ({ id: `cl${v.seq++}`, pecaId: o.pecaId, nome: o.nome, categoria: o.categoria, raridade: o.raridade, procedencia: 'loja', certificado: o.certificado, estado: o.estado, valor: o.valorEstimado, precoPago: o.preco, tCompra: v.t, detalhe: o.detalhe, autenticidade: o.autenticidade, historia: [h] });

/* ------------------------------------------------------------------ no nome dos dois */

export const custoDosDois711 = (v: Vida) => preco70(v, 1500);
function dispDois(v: Vida, id: string): Veredito {
  const no = presoOuMenor70(v, idade(v), maioridade(v)); if (no) return no;
  const b = v.financas.bens.find(x => x.id === id), x = parceiro(v);
  if (!b || b.tipo !== 'imovel' || b.rural) return bloqueio('impossivel', 'Isso não dá para pôr no nome dos dois.');
  if (!x || !['morando_junto', 'casamento'].includes(x.vin.romance!.estagio)) return bloqueio('impossivel', 'É para quem vive junto.');
  if (b.dono === 'casal' && !b.herdado) return bloqueio('impossivel', 'Já é dos dois.');
  if (b.bloqueio) return bloqueio('ilegal', 'Bloqueado pela Justiça enquanto o processo corre.');
  return podePagar70(v, custoDosDois711(v));
}
function dois(v: Vida, id: string): string {
  const b = v.financas.bens.find(x => x.id === id) as Imovel, x = parceiro(v)!, n = nomeCasa(b.modeloId, b.nome);
  gastar70(v, `Cartório: ${semArt(n.o)} no nome dos dois`, custoDosDois711(v));
  b.dono = 'casal'; delete b.herdado; (b.historia ??= []).push({ t: v.t, texto: `Passou a ser também de ${x.p.nome}.` });
  laco70(v, x.p.id, 8); x.vin.confianca = clamp(x.vin.confianca + 8);
  lembrarCom(v, x.p.id, `Você pôs ${n.o} no nome dos dois.`, 'presente', 3);
  escrever(v, { texto: `Pôs ${n.o} também no nome de ${x.p.nome}.`, relevancia: 'biografia', tema: 'amor', tom: 'bom', escolha: true, pessoas: [x.p.id] });
  return `${x.p.nome} assinou embaixo do seu nome e ficou olhando os dois juntos. ${cap(n.o)} agora é de vocês, inclusive se um dia houver partilha.`;
}

/* ------------------------------------------------------------------ o que oferecem a você */

export function ofertaDeAgora711(v: Vida): { o: Oferta711; p: Pessoa; titulo: string; texto: string; metade: number; cobra: boolean } | undefined {
  const o = v.presentes711?.oferta, p = viva70(v, o?.de); if (!o || !p || v.morte || !OFERTAS711[o.id]) return undefined;
  const c = ctxOferta(v, o, p), t = OFERTAS711[o.id];
  return { o, p, titulo: t.titulo(c), texto: t.t(c), metade: metadeDe(o), cobra: cobra(p) };
}
const metadeDe = (o: Oferta711) => Math.round(o.valor / 200) * 100;
/** Quem costuma lembrar do que deu. */
const cobra = (p: Pessoa) => p.temperamento.afabilidade < -0.2;
function ctxOferta(v: Vida, o: Oferta711, p: Pessoa): CtxOferta711 {
  const f = /^(a|as) /.test(o.nome), um = o.nome.replace(/^(o|a|os|as) /, (_x, a: 'o') => `${{ o: 'um', a: 'uma', os: 'uns', as: 'umas' }[a]} `);
  const base: CtxOferta711 = { n: p.nome, o: o.nome, um, f, ele: (m, fe, x) => flex(p.genero, m, fe, x), idade: idadePessoa(v, p), bairro: o.bem?.tipo === 'imovel' ? o.bem.bairro : undefined, anos: o.anos };
  return { ...base, conta: DE_FAMILIA711.find(x => x.nome === o.nome)?.conta(base) };
}
function dispResponder(v: Vida, como: 'aceitar' | 'dividir' | 'recusar'): Veredito {
  const x = ofertaDeAgora711(v); if (!x) return bloqueio('impossivel', 'Essa oferta já passou.');
  if (como === 'dividir') return x.o.tipo === 'peca' ? bloqueio('impossivel', 'Presente assim não se divide.') : podePagar70(v, x.metade);
  return podePagar70(v, 0);
}
function responder(v: Vida, como: 'aceitar' | 'dividir' | 'recusar'): string {
  const { o, p, metade } = ofertaDeAgora711(v)!, s = estado(v), vin = v.vinculos[p.id], t = OFERTAS711[o.id], c = ctxOferta(v, o, p);
  s.oferta = undefined; s.feitas.push(o.id);
  if (como === 'recusar') {
    const magoa = p.temperamento.afabilidade > 0.3 || p.temperamento.estabilidade > 0.2 ? 0 : 5;
    vin.tensao = clamp(vin.tensao + magoa); vin.confianca = clamp(vin.confianca + 2);
    lembrarCom(v, p.id, `Quis dar ${c.um} a você, e você recusou.`, 'presente', 1, v.t, 'ela');
    return t.recusou(c);
  }
  if (como === 'dividir') { gastar70(v, `Metade d${o.nome}`, metade); vin.confianca = clamp(vin.confianca + 6); }
  pagarDele(v, p, o, como === 'dividir' ? metade : 0);
  const h: H = { t: v.t, texto: `Presente de ${p.nome}${como === 'dividir' ? ', com metade paga por você' : ''}.` };
  if (o.bem) {
    // Presente recebido é só seu: não entra na partilha.
    const b = { ...structuredClone(o.bem), id: `${o.tipo === 'imovel' ? 'i' : 'v'}${v.seq++}`, dono: 'eu' as const, valor: o.valor, precoPago: como === 'dividir' ? metade : 0, tCompra: v.t, historia: [...(o.bem.historia ?? []), h], ...(o.tipo === 'imovel' ? { herdado: true } : {}) } as Bem;
    v.financas.bens.push(b);
  }
  if (o.peca) (v.financas.colecao ??= []).push({ ...structuredClone(o.peca), id: `cl${v.seq++}`, tCompra: v.t, precoPago: 0, procedencia: 'presente', deFamilia: o.id === 'avo_peca' || undefined, afeto: `presente de ${p.nome}`, memoria: { origem: 'presente', de: p.nome, deId: p.id, afeto: 60 }, historia: [...(o.peca.historia ?? []), h] });
  s.recebidos.push({ de: p.id, tipo: o.tipo, nome: o.nome, t: v.t, motivo: o.id, como: como === 'dividir' ? 'dividiu' : 'aceitou' });
  laco70(v, p.id, como === 'dividir' ? 5 : 7); humor70(v, { feliz: o.tipo === 'imovel' ? 8 : 5, estresse: o.tipo === 'imovel' ? -5 : 0 });
  lembrarCom(v, p.id, `Deu ${c.um} a você.`, 'presente', 3, v.t, 'ela');
  escrever(v, { texto: `Ganhou de ${p.nome} ${c.um}${como === 'dividir' ? ' e fez questão de pagar metade' : ''}.`, relevancia: 'biografia', tema: vin.parentesco ? 'familia' : 'amor', tom: 'bom', escolha: true, pessoas: [p.id] });
  return `${t.aceitou(c)}${como === 'dividir' ? ` Você pagou ${fmt(metade)}, a sua metade.` : ''}${o.tipo === 'imovel' ? ' Está em Casa e bens: dá para morar lá ou alugar.' : ''}`;
}
/** Sai do bolso de quem deu: da reserva da família, das economias dela, ou das coisas dela. */
function pagarDele(v: Vida, p: Pessoa, o: Oferta711, ajuda: number): void {
  if (o.dela && p.posses) { p.posses.bens = p.posses.bens.filter(b => b.id !== o.dela); if (ajuda) p.posses.dinheiro += paraLa(v, p, ajuda); return; }
  const x = Math.max(0, o.preco - ajuda); if (!x) return;
  if (responsaveis(v).some(y => y.p.id === p.id) && (v.origem.reserva ?? 0) > 0) { v.origem.reserva = Math.max(0, Math.round((v.origem.reserva ?? 0) - x / cambioDaFamilia(v))); return; }
  const pos = possesDe(v, p); pos.dinheiro = Math.max(0, pos.dinheiro - paraLa(v, p, x));
}
/** Quanto a pessoa pode gastar num presente, na sua moeda. */
function bolso(v: Vida, p: Pessoa): number {
  if (responsaveis(v).some(x => x.p.id === p.id)) return (v.origem.reserva ?? 0) * cambioDaFamilia(v) * 0.45;
  return paraCa(v, p, economiasEstimadas(v, p) * 0.5);
}
type Quem = { p: Pessoa; vin: Vinculo };
function sortearOferta(v: Vida, r: Rng): Oferta711 | undefined {
  const s = v.presentes711, i = idade(v);
  if (v.morte || v.justica?.prisao || i < maioridade(v) || (s?.tOferta !== undefined && v.t - s.tOferta < 48)) return undefined;
  const perto = vinculosVivos(v).filter(x => !x.p.especie && !x.vin.ruptura && x.vin.proximidade >= 55 && x.vin.tensao < 45 && idadePessoa(v, x.p) >= 22).sort((a, b) => b.vin.proximidade - a.vin.proximidade || a.p.id.localeCompare(b.p.id));
  const de = (...l: Ctx711['laco'][]) => perto.filter(x => l.includes(lacoDe711(x.vin))), par = parceiro(v), feita = (id: string) => !!s?.feitas.includes(id);
  const semCarro = !v.financas.bens.some(b => b.tipo === 'veiculo' && ['carro', 'moto'].includes(modeloVeiculo(b.modeloId).categoria)), cnh = v.trabalho.licencas.includes('cnh');
  const semCasa = !v.financas.bens.some(b => b.tipo === 'imovel') && v.moradia.tipo !== 'propria', pequenos = filhos(v).filter(f => f.vivo && idadePessoa(v, f) < 12);
  const op: { id: string; chance: number; faz: () => Oferta711 | undefined }[] = [];
  const por = (id: string, chance: number, quando: boolean, faz: () => Oferta711 | undefined) => { if (quando && !feita(id)) op.push({ id, chance, faz }); };
  const carro = (id: string, q: Quem[], teto = 90000): Oferta711 | undefined => { for (const x of q) { const max = Math.min(bolso(v, x.p), preco70(v, teto)), l = catalogoDeVeiculos(v).filter(y => y.preco <= max && modeloVeiculo(y.modeloId).categoria === 'carro' && !['utilitario', 'motorhome'].includes(versaoVeiculo(y.versaoId)?.classe ?? '') && !modeloVeiculo(y.modeloId).raro && y.estado >= 45).slice(-3), o = l.length ? r.pick(l) : undefined; if (o) { const b = { ...veicDaOferta(v, o, { t: v.t, texto: `Escolhido por ${x.p.nome}.` }), id: 'oferta711' }; return { id, de: x.p.id, t: v.t, tipo: 'veiculo', nome: nomeVeic(b).o, valor: o.preco, preco: o.preco, bem: b }; } } return undefined; };
  const imovel = (id: string, q: Quem[], quartos: number): Oferta711 | undefined => { for (const x of q) { const max = bolso(v, x.p) / 1.04, o = ofertasDeImoveis(v, 'venda').filter(y => y.preco <= max && y.quartos >= quartos && y.estado !== 'reforma').sort((a, b) => a.preco - b.preco).pop(); if (o) { const b = { ...casaDaOferta(v, o, v.moradia.municipioId, { t: v.t, texto: `Escolhido por ${x.p.nome}.` }), id: 'oferta711' }; return { id, de: x.p.id, t: v.t, tipo: 'imovel', nome: nomeCasa(o.modeloId).o, valor: o.preco, preco: Math.round(o.preco * 1.04), bem: b }; } } return undefined; };
  /** O que já é da pessoa: um carro que ela larga, um imóvel em que ela não mora. */
  const dela = (id: string, q: Quem[], tipo: 'veiculo' | 'imovel', serve: (b: Bem, x: Quem) => boolean): Oferta711 | undefined => { for (const x of q) { const b = x.p.posses?.bens.find(y => y.tipo === tipo && serve(y, x)); if (b) return { id, de: x.p.id, t: v.t, tipo, nome: (b.tipo === 'veiculo' ? nomeVeic(b) : nomeCasa(b.modeloId, b.nome)).o, valor: paraCa(v, x.p, b.valor), preco: 0, bem: structuredClone(b), dela: b.id }; } return undefined; };
  const joia = (id: string, q: Quem | undefined, teto: number, anos?: number): Oferta711 | undefined => { if (!q) return undefined; const o = joias711(v).filter(y => y.categoria === 'joia' && y.preco <= teto).slice(-3), y = o.length ? r.pick(o) : undefined; return y && { id, de: q.p.id, t: v.t, tipo: 'peca', nome: nomePeca(y.pecaId, y.nome).o, valor: y.valorEstimado, preco: y.preco, peca: { ...pecaNova(v, y, { t: v.t, texto: `Escolhida por ${q.p.nome}.` }), id: 'oferta711' }, anos }; };
  const velhos = de('pais', 'avo'), crias = de('filho').filter(x => idadePessoa(v, x.p) >= 28);
  por('carteira', 0.6, i <= 25 && cnh && semCarro, () => carro('carteira', de('pais')));
  por('bebe', 0.5, cnh && semCarro && pequenos.some(f => idadePessoa(v, f) <= 2), () => carro('bebe', velhos, 160000));
  por('seu_velho', 0.4, cnh && semCarro, () => dela('seu_velho', de('pais', 'avo', 'irmao', 'filho', 'parente'), 'veiculo', (b, x) => b.tipo === 'veiculo' && x.p.municipioId === v.moradia.municipioId && modeloVeiculo(b.modeloId).categoria === 'carro' && (idadePessoa(v, x.p) >= 72 || v.t - b.tCompra >= 72)));
  // Quem não tem os bens anotados também tem carro velho: um usado que cabe na renda da pessoa.
  por('seu_velho', 0.12, cnh && semCarro, () => {
    const x = de('pais', 'avo', 'irmao', 'parente').find(y => !y.p.posses && y.p.municipioId === v.moradia.municipioId && idadePessoa(v, y.p) >= 45 && y.p.renda > 0);
    const l = x ? ofertasDeVeiculos(v, 'usados').filter(o => modeloVeiculo(o.modeloId).categoria === 'carro' && !['utilitario', 'motorhome'].includes(versaoVeiculo(o.versaoId)?.classe ?? '') && !modeloVeiculo(o.modeloId).raro && o.preco <= x.p.renda * 14).sort((a, b) => a.preco - b.preco).slice(0, 4) : [];
    if (!x || !l.length) return undefined;
    const o = r.pick(l), b = { ...veicDaOferta(v, o, { t: v.t, texto: `Era de ${x.p.nome}.` }), id: 'oferta711' };
    return { id: 'seu_velho', de: x.p.id, t: v.t, tipo: 'veiculo', nome: nomeVeic(b).o, valor: o.preco, preco: 0, bem: b };
  });
  por('filho_retribui', 0.3, cnh && i >= 50 && !v.financas.bens.some(b => b.tipo === 'veiculo' && b.estado > 45), () => carro('filho_retribui', crias, 160000));
  por('casamento', 0.6, semCasa && par?.vin.romance?.estagio === 'casamento' && v.t - par.vin.romance.tEstagio <= 18, () => imovel('casamento', de('pais'), 1));
  por('netos', 0.35, semCasa && i <= 50 && pequenos.length > 0, () => imovel('netos', velhos, 1 + Math.ceil(pequenos.length / 2)));
  por('em_vida', 0.3, true, () => dela('em_vida', velhos.filter(x => idadePessoa(v, x.p) >= 72), 'imovel', (b, x) => b.tipo === 'imovel' && !b.rural && x.p.posses!.bens.filter(y => y.tipo === 'imovel').length > 1));
  por('filho_casa', 0.35, semCasa && i >= 50, () => imovel('filho_casa', crias, 1));
  const avo = de('avo', 'pais').find(x => idadePessoa(v, x.p) >= 74);
  por('avo_peca', 0.05, !!avo, () => {
    const x = r.pick(DE_FAMILIA711), valor = preco70(v, x.valor), nome = x.nome.replace(/^(o|a|os|as) /, ''), base = pecaDeColecao(x.peca)!;
    const peca: Colecionavel = { id: 'oferta711', pecaId: x.peca, nome, categoria: base.categoria, raridade: 'comum', procedencia: 'herdada', certificado: false, estado: 70, valor, precoPago: 0, tCompra: v.t, historia: [{ t: v.t, texto: `Estava com ${avo!.p.nome}.` }] };
    return { id: 'avo_peca', de: avo!.p.id, t: v.t, tipo: 'peca', nome: x.nome, valor, preco: 0, peca };
  });
  const casados = par?.vin.romance?.estagio === 'casamento' ? Math.floor((v.t - par.vin.romance.tEstagio) / 12) : 0;
  por('bodas', 0.5, casados >= 10 && casados % 5 === 0, () => joia('bodas', par, bolso(v, par!.p), casados));
  for (const x of op) if (r.chance(x.chance)) { const o = x.faz(); if (o) return o; }
  return undefined;
}

/* ------------------------------------------------------------------ o ano */

export function anoDosPresentes711(v: Vida, r: Rng): void {
  const s = v.presentes711;
  if (s?.oferta && v.t > s.oferta.t) {
    const p = viva70(v, s.oferta.de); if (p) { laco70(v, p.id, -3); lembrarCom(v, p.id, 'Ofereceu um presente grande e ficou sem resposta.', 'presente', 1, v.t, 'ela'); }
    s.feitas.push(s.oferta.id); s.oferta = undefined;
  }
  if (v.morte) return;
  for (const d of s?.dados ?? []) mexer(v, d);
  if (s) depois(v, s, r);
  if (s) lembrarDoQueDeu(v, s, r);
  const o = sortearOferta(v, r);
  if (o) { const e = estado(v); e.oferta = o; e.tOferta = v.t; }
}
/** O tempo nas coisas dadas: o carro envelhece, a casa anda com o mercado, o aluguel cai na conta de quem ganhou. */
function mexer(v: Vida, d: Dado711): void {
  const p = viva70(v, d.para), b = p?.posses?.bens.find(x => x.id === d.bemId);
  if (!p || !b || d.fim) return;
  if (b.tipo === 'veiculo') { b.valor = Math.max(500, Math.round(b.valor * 0.92 / 100) * 100); b.estado = clamp(b.estado - 3); return; }
  b.valor = Math.round(b.valor * 1.008 / 1000) * 1000; b.estado = clamp(b.estado - 1);
  if (d.destino === 'menor' && idadePessoa(v, p) >= 18) {
    d.destino = b.municipioId === p.municipioId && !moraAqui(v.vinculos[p.id]) ? 'muda' : 'tem';
    escrever(v, { texto: `${p.nome} fez 18 anos e recebeu a escritura que você guardava: ${d.nome} é ${flex(p.genero, 'dele', 'dela', 'delu')} de vez.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [p.id] });
  }
  if (p.posses!.so711) return;
  const mes = paraLa(v, p, aluguelDeMercado(v, b));
  p.posses!.dinheiro += Math.round(d.destino === 'muda' || d.destino === 'sai_da_sua' ? mes * 5 : mes * 10);
}
function depois(v: Vida, s: Presentes711, r: Rng): void {
  if (!r.chance(0.5)) return;
  const cs = s.dados.filter(d => !d.fim && viva70(v, d.para)).flatMap(d => { const c = ctx(v, d); return c && (d.tipo === 'dinheiro' || d.tipo === 'peca' || c.b) && !c.vin.ruptura ? DEPOIS711.filter(x => x.tipo === d.tipo && c.anos >= x.apos && !s.ditos.includes(x.id) && x.quando(c)).map(x => ({ c, x })) : []; });
  if (!cs.length) return;
  const { c, x } = r.pick(cs), b = c.b;
  s.ditos.push(x.id); const texto = x.t(c);
  if (x.prox) laco70(v, c.p.id, x.prox);
  if (x.tensao) c.vin.tensao = clamp(c.vin.tensao + x.tensao);
  if (x.feliz) humor70(v, { feliz: x.feliz });
  if (x.estado && b) b.estado = clamp(b.estado + x.estado);
  if (x.vende) {
    const pos = c.p.posses, pc = pos?.colecao?.find(y => y.id === c.d.bemId); c.d.fim = 'vendeu';
    if (pos && b) { pos.bens = pos.bens.filter(y => y !== b); if (!pos.so711) pos.dinheiro += Math.round(b.valor * 0.92); else v.origem.reserva = Math.round((v.origem.reserva ?? 0) + b.valor * 0.92); }
    if (pos && pc) { pos.colecao = pos.colecao!.filter(y => y !== pc); if (!pos.so711) pos.dinheiro += Math.round(pc.valor * 0.6); }
    if (aperto(c.p)) c.p.aperto!.resolvido = v.t;
  }
  lembrarCom(v, c.p.id, texto, 'presente', 1, v.t, 'ela');
  escrever(v, { texto, relevancia: 'cotidiano', tema: c.vin.parentesco ? 'familia' : 'amizade', tom: x.tensao ? 'neutro' : 'bom', pessoas: [c.p.id] });
}
/** Quem dá e cobra: uma vez, no primeiro atrito depois do presente. */
function lembrarDoQueDeu(v: Vida, s: Presentes711, r: Rng): void {
  const x = s.recebidos.find(y => y.como === 'aceitou' && y.tipo !== 'peca' && v.t - y.t >= 12 && viva70(v, y.de) && cobra(v.pessoas[y.de]) && !s.ditos.includes(`cobrou_${y.de}`));
  if (!x || !r.chance(0.4)) return;
  const p = v.pessoas[x.de], vin = v.vinculos[x.de]; s.ditos.push(`cobrou_${x.de}`);
  vin.tensao = clamp(vin.tensao + 8); humor70(v, { feliz: -2 });
  const texto = `No meio de uma conversa sobre outra coisa, ${p.nome} disse: "depois de tudo que eu fiz". Tudo tinha nome: ${x.nome}.`;
  lembrarCom(v, p.id, texto, 'conflito', 2, v.t, 'ela');
  escrever(v, { texto, relevancia: 'cotidiano', tema: 'familia', tom: 'ruim', pessoas: [p.id] });
}

/** A quem dá para dar este bem: os mais próximos primeiro (para a tela de Casa e bens). */
export const quemPode711 = (v: Vida, id: string): Pessoa[] => vinculosVivos(v).filter(x => !x.p.especie && !!x.p.nome && podeTentar(dispDar(v, x.p.id, { tipo: 'bem', id }))).sort((a, b) => b.vin.proximidade - a.vin.proximidade || a.p.id.localeCompare(b.p.id)).map(x => x.p);

registrarExtra38(['presente711'],
  (v: Vida, op: OpPresente711) => (op.fazer === 'dar' ? dispDar(v, op.para, op.oque) : op.fazer === 'dois' ? dispDois(v, op.bem) : dispResponder(v, op.como)),
  (v: Vida, op: OpPresente711) => (op.fazer === 'dar' ? dar(v, op.para, op.oque) : op.fazer === 'dois' ? dois(v, op.bem) : responder(v, op.como)));
registrarGanchoDoAno39(anoDosPresentes711);
