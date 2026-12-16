/**
 * VIDA 53 · Fase 7.3 — O JOGO DO BICHO POR DENTRO. Modelo: Projeto (as bancas e o resultado do dia) + Grupo (a cúpula)
 * e Escada (a carreira `bicheiro` de `v40/crime`: apontador → gerente de banca → banqueiro → cúpula).
 *
 * A carreira existia, mas genérica. Agora o bicho tem:
 *   AS BANCAS     pontos de aposta com lugar e apontador com nome (que pode ser fiel ou levar o dinheiro);
 *   A ECONOMIA    o que entra no ano, os prêmios pagos e a banca que quebra quando um milhar muito jogado sai
 *                 (a placa do acidente, a data do enterro famoso, o número do sonho de meio bairro);
 *   A PROTEÇÃO    o acerto com a polícia e com o político, que pesa contra a operação; o patrono da escola de samba
 *                 (a ponte com `v53/carnaval`);
 *   A CÚPULA      quem chega lá divide o território: o acordo, ou a guerra de sucessão;
 *   A HISTÓRIA    os marcos reais que passam pela vida: os cassinos fechados em 1946 (o bicho já era contravenção desde
 *                 1941), a condenação da cúpula do Rio em 1993, a CPI dos Bingos (2005) e a Operação Furacão (2007).
 *
 * O tom é o do resto do crime do jogo (o risco, o dinheiro sujo, a família no meio). O jogador não aposta no bicho:
 * aqui só se vive o lado da banca.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { lancar } from '../../sistemas/extrato';
import { economiaLocal, municipio } from '../../dados/lugares';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { nome42 } from '../../v42/comum42';
import { cidadeDoCarnaval53, escolaDoBairro53 } from '../carnaval/tiposCarnaval53';

/** Os 25 grupos do bicho (a tabela de 1892, a do zoológico de Vila Isabel): grupo k = dezenas 4k-3 a 4k. */
export const BICHOS53 = ['avestruz', 'águia', 'burro', 'borboleta', 'cachorro', 'cabra', 'carneiro', 'camelo', 'cobra', 'coelho', 'cavalo', 'elefante', 'galo', 'gato', 'jacaré', 'leão', 'macaco', 'porco', 'pavão', 'peru', 'touro', 'tigre', 'urso', 'veado', 'vaca'];
export const bichoDoMilhar53 = (milhar: number) => { const d = milhar % 100 || 100; return BICHOS53[Math.ceil(d / 4) - 1]; };

export interface Banca53 { id: string; ponto: string; apontador: string; lealdade: number; desde: number; /** Arrecadação do ano (bruto). */ arrecada: number }
export interface Bicho53 {
  bancas: Banca53[];
  /** O caixa da banca (separado do dinheiro da casa). */
  caixa: number;
  protecao: { policia: number; politico: number };
  patrono?: { escola: string; desde: number };
  /** Os últimos resultados (o do fim de cada ano jogado). */
  resultados: { ano: number; milhar: number; bicho: string; texto: string }[];
  livro: { ano: number; texto: string }[];
  /** A cúpula: o acordo de território (ou a guerra em curso). */
  cupula?: { acordo?: number; guerra?: number; rival?: string };
  /** VIDA 55 · item 58: outro bicheiro quer um ponto seu (a disputa é do bicho, e não do contrabando). */
  disputa55?: { rival: string; banca: string; desde: number };
  marcos: string[];
  ano: number;
  feitasNoAno: string[];
}

const PONTOS = ['a esquina da padaria', 'a porta da estação de trem', 'o salão de beleza da avenida', 'o bar do português', 'a banca de jornal da praça', 'a feira de sábado', 'a borracharia da entrada do bairro', 'o ponto final do ônibus', 'a porta do mercado municipal', 'a lotérica fechada da rua de cima'];
const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo / 100;
const r100 = (x: number) => Math.round(x / 100) * 100;
const ano = (v: Vida) => anoDe(v.t);
const degrau = (v: Vida) => v.crime40?.carreiras.bicheiro?.degrau;
export const bicheiroAtivo53 = (v: Vida) => degrau(v) !== undefined && !v.morte && idade(v) >= 16;

export function bicho53De(v: Vida): Bicho53 | undefined {
  if (!bicheiroAtivo53(v)) return undefined;
  const b = (v.bicho53 ??= { bancas: [], caixa: 0, protecao: { policia: 0, politico: 0 }, resultados: [], livro: [], marcos: [], ano: ano(v), feitasNoAno: [] });
  if (b.ano !== ano(v)) { b.ano = ano(v); b.feitasNoAno = []; }
  return b;
}

/** Quantas bancas cabem em cada degrau (o apontador trabalha para alguém; o gerente cuida de poucas; o banqueiro, de uma zona). */
export const LIMITE_BANCAS53 = [0, 3, 10, 20];
export const precoDaBanca53 = (v: Vida) => r100(4000 * custo(v));
export const precoDaProtecao53 = (v: Vida, k: 'policia' | 'politico') => r100((k === 'policia' ? 3000 : 6000) * custo(v) * (1 + (bicho53De(v)?.bancas.length ?? 0) * 0.15));

/* ------------------------------------------------------------------ as ações */

export type OpBicho53 =
  | { o: 'bicho53'; acao: 'abrir' }
  | { o: 'bicho53'; acao: 'fechar'; banca: string }
  | { o: 'bicho53'; acao: 'proteger'; quem: 'policia' | 'politico' }
  | { o: 'bicho53'; acao: 'patrocinar' }
  | { o: 'bicho53'; acao: 'cupula'; escolha: 'acordo' | 'guerra' }
  | { o: 'bicho53'; acao: 'ponto'; escolha: 'dividir' | 'segurar' | 'ceder' }
  | { o: 'bicho53'; acao: 'sacar' };

export function acoesDoBicho53(v: Vida): { op: OpBicho53; rotulo: string; sobre: string }[] {
  const b = bicho53De(v);
  const d = degrau(v);
  if (!b || d === undefined) return [];
  const out: { op: OpBicho53; rotulo: string; sobre: string }[] = [];
  if (d >= 1 && b.bancas.length < LIMITE_BANCAS53[d]) out.push({ op: { o: 'bicho53', acao: 'abrir' }, rotulo: 'Abrir uma banca nova', sobre: `Um ponto e um apontador: ${dinheiro(precoDaBanca53(v))} para começar. Mais dinheiro por ano; mais gente sabendo.` });
  if (d >= 1 && !b.feitasNoAno.includes('policia')) out.push({ op: { o: 'bicho53', acao: 'proteger', quem: 'policia' }, rotulo: 'Acertar com a polícia da área', sobre: `${dinheiro(precoDaProtecao53(v, 'policia'))} no ano: menos chance de batida nas bancas.` });
  if (d >= 2 && !b.feitasNoAno.includes('politico')) out.push({ op: { o: 'bicho53', acao: 'proteger', quem: 'politico' }, rotulo: 'Financiar um político', sobre: `${dinheiro(precoDaProtecao53(v, 'politico'))} na campanha dele: a operação grande demora mais a chegar.` });
  if (d >= 2 && !b.patrono && carnavalDaCidade(v)) out.push({ op: { o: 'bicho53', acao: 'patrocinar' }, rotulo: 'Virar patrono da escola de samba do bairro', sobre: 'O barracão passa a ter dinheiro; o bairro passa a ter dono. E o nome aparece.' });
  const z = b.disputa55, alvo = z && b.bancas.find(x => x.id === z.banca);
  if (z && alvo) {
    out.push({ op: { o: 'bicho53', acao: 'ponto', escolha: 'dividir' }, rotulo: `Dividir ${alvo.ponto} com ${z.rival.split(' ')[0]}`, sobre: 'Metade da arrecadação da banca passa para o outro lado. Ninguém se machuca.' });
    out.push({ op: { o: 'bicho53', acao: 'ponto', escolha: 'segurar' }, rotulo: 'Segurar o ponto', sobre: `Com gente na esquina e a polícia reparando. ${alvo.lealdade >= 60 ? `${alvo.apontador.split(' ')[0]} fica do seu lado.` : `${alvo.apontador.split(' ')[0]} ainda não decidiu de que lado está.`}` });
    out.push({ op: { o: 'bicho53', acao: 'ponto', escolha: 'ceder' }, rotulo: 'Entregar o ponto', sobre: 'Uma banca a menos e nenhuma briga.' });
  }
  // VIDA 55: a guerra não é uma só na vida: cinco anos depois, o assunto volta.
  if (d >= 3 && !b.cupula?.acordo && (!b.cupula?.guerra || ano(v) - b.cupula.guerra >= 5)) {
    out.push({ op: { o: 'bicho53', acao: 'cupula', escolha: 'acordo' }, rotulo: 'Sentar com a cúpula e dividir o território', sobre: 'Cada um na sua zona: paz e menos crescimento.' });
    out.push({ op: { o: 'bicho53', acao: 'cupula', escolha: 'guerra' }, rotulo: 'Tomar a zona de um rival', sobre: 'Mais bancas — se ganhar. Sangue, calor e a polícia em cima.' });
  }
  if (b.caixa > 0) out.push({ op: { o: 'bicho53', acao: 'sacar' }, rotulo: 'Tirar o lucro do caixa da banca', sobre: `${dinheiro(b.caixa)} no caixa. O que fica no caixa paga o prêmio grande.` });
  return out;
}
const carnavalDaCidade = (v: Vida) => !!cidadeDoCarnaval53(v.moradia.municipioId);

export function dispBicho53(v: Vida, op: OpBicho53): Veredito {
  const b = bicho53De(v);
  if (!b) return bloqueio('requisito', 'Só quem está no bicho.');
  const a = acoesDoBicho53(v).find(x => JSON.stringify(x.op) === JSON.stringify(op));
  if (op.acao === 'fechar') return b.bancas.some(x => x.id === op.banca) ? PERMITIDO : bloqueio('impossivel', 'Essa banca já não existe.');
  if (!a) return bloqueio('requisito', 'Isso não cabe agora.');
  const preco = op.acao === 'abrir' ? precoDaBanca53(v) : op.acao === 'proteger' ? precoDaProtecao53(v, op.quem) : 0;
  if (preco > v.financas.conta + b.caixa) return bloqueio('requisito', 'Não há esse dinheiro.');
  return PERMITIDO;
}

/** Paga do caixa da banca primeiro; o que faltar, da conta. */
function pagar(v: Vida, b: Bicho53, n: number, rotulo: string): void {
  const doCaixa = Math.min(b.caixa, n);
  b.caixa -= doCaixa;
  const resto = n - doCaixa;
  if (resto > 0) { v.financas.conta -= resto; lancar(v, rotulo, 'escolha', -resto); }
}
const calor = (v: Vida, d: number) => { if (v.crime40) v.crime40.calor = Math.round(clamp(v.crime40.calor + d)); };
const anotar = (b: Bicho53, a: number, texto: string) => { b.livro.push({ ano: a, texto }); if (b.livro.length > 40) b.livro.splice(0, b.livro.length - 40); };

export function fazerBicho53(v: Vida, op: OpBicho53): string {
  const b = bicho53De(v)!;
  const a = ano(v);
  const r = rngDe(v.id, 'bicho53', v.t, op.acao, b.bancas.length);
  switch (op.acao) {
    case 'abrir': {
      pagar(v, b, precoDaBanca53(v), 'Banca nova do bicho');
      const livres = PONTOS.filter(p => !b.bancas.some(x => x.ponto === p));
      const ponto = livres[r.int(0, Math.max(0, livres.length - 1))] ?? `um ponto novo em ${municipio(v.moradia.municipioId).nome}`;
      const apontador = nome42(v, `apontador53_${a}_${b.bancas.length}`, r.int(19, 66));
      b.bancas.push({ id: `bc53_${a}_${b.bancas.length}`, ponto, apontador, lealdade: r.int(45, 80), desde: a, arrecada: r100((20000 + r.int(0, 15000)) * custo(v)) });
      calor(v, 2);
      anotar(b, a, `Abriu uma banca em ${ponto}, com ${apontador} anotando.`);
      return `A banca de ${ponto} abriu. ${apontador.split(' ')[0]} vai anotar as apostas — e conhece todo mundo da rua.`;
    }
    case 'fechar': {
      const k = b.bancas.findIndex(x => x.id === op.banca);
      const x = b.bancas.splice(k, 1)[0];
      anotar(b, a, `Fechou a banca de ${x.ponto}.`);
      return `A banca de ${x.ponto} fechou. ${x.apontador.split(' ')[0]} ficou sem a comissão.`;
    }
    case 'proteger': {
      pagar(v, b, precoDaProtecao53(v, op.quem), op.quem === 'policia' ? 'O acerto com a polícia' : 'A campanha do político');
      b.feitasNoAno.push(op.quem);
      b.protecao[op.quem] = Math.min(100, b.protecao[op.quem] + (op.quem === 'policia' ? 35 : 30));
      return op.quem === 'policia' ? 'O envelope mudou de mão no estacionamento. A viatura passou a passar mais devagar.' : 'O político agradeceu a "ajuda na campanha". Disse que sabe quem são os amigos.';
    }
    case 'patrocinar': {
      const escola = v.carnaval53?.escola ?? escolaDoBairro53(v.id, v.moradia.municipioId);
      b.patrono = { escola, desde: a };
      pagar(v, b, r100(30000 * custo(v)), `Patrocínio da ${escola}`);
      calor(v, 3);
      anotar(b, a, `Virou patrono da ${escola}.`);
      escrever(v, { texto: `Você virou patrono da ${escola}. No barracão, o seu nome é dito com respeito — e baixinho.`, relevancia: 'biografia', tema: 'trabalho' });
      return `A ${escola} tem patrono. O carnaval vai ter dinheiro; a quadra, dono.`;
    }
    case 'cupula': {
      const rival = nome42(v, `bicheiro_rival53_${a}`, r.int(45, 70), 'masculino');
      b.cupula = { ...(b.cupula ?? {}), rival };
      if (op.escolha === 'acordo') {
        b.cupula.acordo = a;
        anotar(b, a, `Fez acordo com a cúpula: cada um na sua zona (com ${rival} do outro lado).`);
        return `Uma mesa num restaurante fechado. ${rival} apertou a sua mão: a cidade foi dividida num guardanapo.`;
      }
      b.cupula.guerra = a;
      calor(v, 15);
      const ganhou = r.chance(0.5);
      if (ganhou) {
        for (let i = 0; i < 4; i++) b.bancas.push({ id: `bc53_${a}_g${i}`, ponto: `uma banca que era de ${rival.split(' ')[0]}`, apontador: nome42(v, `apontador53_g_${a}_${i}`, 30 + i * 7), lealdade: 40, desde: a, arrecada: r100(25000 * custo(v)) });
        anotar(b, a, `Tomou a zona de ${rival}.`);
        return `A guerra durou meses. Quando acabou, as bancas de ${rival} eram suas — e o bairro tinha aprendido o seu nome do jeito errado.`;
      }
      const perdeu = Math.min(b.bancas.length, 3);
      b.bancas.splice(0, perdeu);
      anotar(b, a, `Perdeu a guerra para ${rival} (${perdeu} bancas).`);
      return `${rival} reagiu. Você perdeu ${perdeu} bancas e dois homens de confiança.`;
    }
    case 'ponto': {
      const z = b.disputa55!, x = b.bancas.find(y => y.id === z.banca)!, quem = z.rival.split(' ')[0];
      delete b.disputa55;
      if (op.escolha === 'dividir') {
        x.arrecada = r100(x.arrecada / 2);
        anotar(b, a, `Dividiu ${x.ponto} com ${z.rival}.`);
        return `Meio a meio em ${x.ponto}. ${quem} manda alguém conferir toda sexta, e os dois fingem que é amizade.`;
      }
      if (op.escolha === 'ceder') {
        b.bancas.splice(b.bancas.indexOf(x), 1);
        anotar(b, a, `Entregou ${x.ponto} a ${z.rival}.`);
        return `${quem} ficou com ${x.ponto}. No bairro, quem entrega um ponto é perguntado pelo próximo.`;
      }
      calor(v, 8);
      const segurou = r.chance(0.4 + x.lealdade / 250 + b.protecao.policia / 400);
      if (segurou) { x.lealdade = Math.min(100, x.lealdade + 10); anotar(b, a, `Segurou ${x.ponto} contra ${z.rival}.`); return `Foram três semanas de carro parado na esquina. ${quem} desistiu de ${x.ponto}, por enquanto.`; }
      b.bancas.splice(b.bancas.indexOf(x), 1);
      anotar(b, a, `Perdeu ${x.ponto} para ${z.rival}.`);
      return `${x.apontador.split(' ')[0]} passou para o lado de ${quem}, com os fregueses e o caderno. ${x.ponto.charAt(0).toUpperCase() + x.ponto.slice(1)} agora é deles.`;
    }
    case 'sacar': {
      const n = b.caixa;
      b.caixa = 0;
      v.financas.conta += n;
      lancar(v, 'O lucro da banca', 'escolha', n);
      return `${dinheiro(n)} saíram do caixa da banca. Para o prêmio grande, agora, só a sua conta.`;
    }
  }
  return '';
}


registrarExtra38(['bicho53'], dispBicho53 as never, fazerBicho53 as never);

/* ------------------------------------------------------------------ o ano */

const MARCOS = [
  { id: '1946', ano: 1946, texto: 'O governo fechou os cassinos do país (1946). O bicho, contravenção desde 1941, seguiu nas esquinas — com a polícia mais perto.', calor: 6 },
  { id: '1993', ano: 1993, texto: 'Uma juíza do Rio condenou a cúpula do bicho de uma vez (1993). Por um tempo, todo bicheiro olhou por cima do ombro.', calor: 10 },
  { id: '2005', ano: 2005, texto: 'A CPI dos Bingos chegou ao jogo ilegal e às campanhas (2005). Os nomes saíam no jornal toda semana.', calor: 8 },
  { id: '2007', ano: 2007, texto: 'A Operação Furacão, da Polícia Federal, prendeu bicheiros, policiais e até juízes ligados ao jogo (2007).', calor: 12 }
];

/** O ano da banca: a arrecadação, os prêmios, o milhar que quebra, a batida, o apontador que some, a história. */
export function anoDoBicho53(v: Vida, r: Rng): void {
  const b = v.bicho53;
  if (!b || !bicheiroAtivo53(v)) return;
  const a = ano(v);
  // Os marcos da história que passam pela carreira.
  for (const m of MARCOS) if (a >= m.ano && a <= m.ano + 1 && !b.marcos.includes(m.id)) { b.marcos.push(m.id); calor(v, m.calor); anotar(b, a, m.texto); escrever(v, { texto: m.texto, relevancia: 'biografia', tema: 'trabalho' }); }
  if (!b.bancas.length) return;
  // O resultado do ano (o milhar de fim de ano, que o bairro inteiro jogou).
  const milhar = r.int(0, 9999);
  const bicho = bichoDoMilhar53(milhar);
  const bruto = b.bancas.reduce((s, x) => s + x.arrecada, 0);
  // Os prêmios: em ano comum, perto de 60% do que entra; o milhar muito jogado (a placa do acidente, o sonho do bairro) quebra a banca.
  const quebra = r.chance(0.07);
  const premios = r100(bruto * (quebra ? 1.6 + r.next() : 0.55 + r.next() * 0.1));
  const comissao = r100(bruto * 0.15);
  b.caixa += bruto - premios - comissao;
  let texto = `O milhar ${String(milhar).padStart(4, '0')} (${bicho}): as bancas arrecadaram ${dinheiro(bruto)} e pagaram ${dinheiro(premios)} em prêmios.`;
  if (quebra) texto += ` Um milhar muito jogado saiu — ${['a placa do carro do acidente que todo mundo viu', 'a data do enterro do cantor famoso', 'o número que meio bairro sonhou na mesma semana', 'o número da camisa do craque na final'][r.int(0, 3)]}. A banca quebrou.`;
  if (b.caixa < 0) {
    const falta = -b.caixa;
    b.caixa = 0;
    if (v.financas.conta >= falta) { v.financas.conta -= falta; lancar(v, 'Os prêmios que o caixa da banca não cobriu', 'escolha', -falta); texto += ` Você cobriu ${dinheiro(falta)} do próprio bolso: bicheiro que não paga não é bicheiro.`; }
    else {
      // Não pagou: os apontadores perdem a confiança e a rua fica sabendo.
      for (const x of b.bancas) x.lealdade = Math.max(0, x.lealdade - 25);
      calor(v, 8);
      texto += ' Não houve como pagar todo mundo. O "vale o escrito" virou "vale quando der" — e a rua fica sabendo.';
    }
  }
  // O apontador que some com o dinheiro.
  for (const x of [...b.bancas]) if (x.lealdade < 35 && r.chance(0.3)) { b.bancas.splice(b.bancas.indexOf(x), 1); texto += ` ${x.apontador.split(' ')[0]}, de ${x.ponto}, sumiu com o dinheiro do mês.`; }
  // VIDA 55 · item 58: a disputa pelo ponto. Sem resposta em um ano, o rival fica com ele.
  if (b.disputa55) {
    const z = b.disputa55, x = b.bancas.find(y => y.id === z.banca);
    if (x && a > z.desde) { b.bancas.splice(b.bancas.indexOf(x), 1); texto += ` Sem resposta sua, ${z.rival} ficou com ${x.ponto}.`; }
    if (!x || a > z.desde) delete b.disputa55;
  } else if (b.bancas.length >= 2 && r.chance(0.16)) {
    const x = b.bancas[r.int(0, b.bancas.length - 1)], rival = nome42(v, `bicheiro_ponto55_${a}`, r.int(35, 68), 'masculino');
    b.disputa55 = { rival, banca: x.id, desde: a };
    escrever(v, { texto: `${rival}, bicheiro do outro lado do bairro, quer ${x.ponto}. Mandou dizer que espera uma resposta.`, relevancia: 'biografia', tema: 'trabalho' });
  }
  if (!b.bancas.length) { b.resultados.push({ ano: a, milhar, bicho, texto }); anotar(b, a, texto); return; }
  // A batida: a proteção pesa contra; o calor, a favor.
  const chanceBatida = clamp(0.12 + (v.crime40?.calor ?? 0) / 300 - b.protecao.policia / 400 - b.protecao.politico / 500, 0.02, 0.5);
  if (r.chance(chanceBatida)) {
    const x = b.bancas[r.int(0, b.bancas.length - 1)];
    b.bancas.splice(b.bancas.indexOf(x), 1);
    texto += ` A polícia fez uma batida em ${x.ponto}: levaram a banca, os papéis e ${x.apontador.split(' ')[0]}.`;
    calor(v, 5);
  }
  // A proteção vence com o ano (o acerto é anual).
  b.protecao.policia = Math.max(0, b.protecao.policia - 30);
  b.protecao.politico = Math.max(0, b.protecao.politico - 20);
  for (const x of b.bancas) x.lealdade = Math.min(100, x.lealdade + 3);
  b.resultados.push({ ano: a, milhar, bicho, texto });
  if (b.resultados.length > 12) b.resultados.splice(0, b.resultados.length - 12);
  anotar(b, a, texto);
}

registrarGanchoDoAno39(v => { if (bicho53De(v)) anoDoBicho53(v, rngDe(v.id, 'bicho53_ano', v.t)); });
