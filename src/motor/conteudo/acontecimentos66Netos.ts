/**
 * VIDA 66 · A CASA CHEIA. A casa com dinheiro já pagava a escola do neto e as férias (`acontecimentos61`), uma vez cada.
 * Agora o que se dá a um neto volta anos depois, e os outros reparam:
 *
 *   neto66_domingo    dois netos ou mais: o almoço de domingo vira costume (e volta a cada cinco anos, com quem cresceu).
 *   neto66_poupanca   um dinheiro no nome do neto pequeno; `neto66_dezoito`, a maioridade e a chave da conta.
 *   neto66_morar      o neto que vai estudar pede para morar com você; `neto66_saiu`, quando termina.
 *   neto66_outros     o que foi dado a um e não aos primos: igualar, explicar ou deixar.
 *
 * Valores são abstração do jogo. Estado em `fatos` (por neto): `neto66_poup_` (quanto), `neto66_poup_t_`, `neto66_casa_`.
 */
import type { Conteudo, Ctx } from './base';
import type { Pessoa, Vida } from '../tipos';
import * as P from './papeis';
import { custa, dinheiro, estresse, feliz, gp, local, prox, tensao } from './efeitos';
import { dinheiro as moeda, flex, listaNatural } from '../texto';
import { idadePessoa, lembrarCom, vinculosVivos } from '../nucleo';
import { clamp, rngDe } from '../rng';
import { faixaDaCasa58 } from '../sistemas/posse58';
import { abrirConta59 } from '../sistemas/familiaDaCasa59';
import { anoDe } from '../tempo';

const f = (c: Ctx, chave: string, id = c.p.neto.id) => c.v.fatos[`neto66_${chave}_${id}`];
const por = (c: Ctx, chave: string, valor: number, id = c.p.neto.id) => { c.v.fatos[`neto66_${chave}_${id}`] = valor; };
const netos = (v: Vida) => P.neto(0, 40)(v);
const paisDe = (v: Vida, neto: Pessoa) => vinculosVivos(v).filter(x => x.vin.parentesco === 'filho' && neto.genitores?.includes(x.p.id));
const aosPais = (c: Ctx, n: number, neto = c.p.neto) => { for (const x of paisDe(c.v, neto)) x.vin.proximidade = clamp(x.vin.proximidade + n); };
const ele = (c: Ctx) => gp(c, 'neto', 'ele', 'ela', 'elu');
const nomesDe = (ps: Pessoa[]) => listaNatural(ps.slice(0, 4).map(p => p.nome));
/** O que já foi dado a um neto: a escola (61), a poupança, o quarto na sua casa ou o aluguel. */
const ganhou = (v: Vida, id: string) => (v.fatos[`neto61_escola_${id}`] ?? 0) >= 1 || (v.fatos[`neto66_poup_${id}`] ?? 0) > 0 || (v.fatos[`neto66_casa_${id}`] ?? 0) > 1;
/** O dinheiro guardado no nome do neto, com o rendimento do tempo (4% ao ano, regra do jogo). */
const guardado = (c: Ctx) => Math.round((f(c, 'poup') ?? 0) * Math.pow(1.04, Math.max(0, (c.v.t - (f(c, 'poup_t') ?? c.v.t)) / 12)) / 100) * 100;
const entregar = (p: Pessoa, t: number, valor: number) => { const pos = (p.posses ??= { dinheiro: 0, bens: [], historia: [] }); pos.dinheiro += valor; pos.historia.push({ t, texto: 'O dinheiro guardado desde criança', valor }); };

const ALMOCOS = [
  (n: string) => `O almoço de domingo continua. ${n}: cada um com o seu lugar na mesa, e ninguém combinou isso.`,
  (n: string) => `Num domingo de chuva, a mesa ficou cheia até escurecer. ${n} discutiram quem fazia o melhor arroz. Ninguém quis ir embora.`,
  (n: string) => `A cadeira da ponta já não basta: puxaram o banco da varanda. ${n} chegaram antes do almoço ficar pronto, como sempre.`
];

export const ACONTECIMENTOS_66_NETOS: Conteudo[] = [
  {
    id: 'neto66_domingo', tipo: 'decisao', idade: [48, 105], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { neto: P.neto(2, 25) },
    quando: c => c.v.fatos['neto66_domingo'] === undefined && netos(c.v).length >= 2 && faixaDaCasa58(c.v) >= 3,
    titulo: () => 'A mesa de domingo',
    texto: c => `${nomesDe(netos(c.v))}: já são ${netos(c.v).length} netos, e a família só se junta em aniversário. ${c.p.neto.nome} perguntou por que não almoçam todos aqui no domingo. A casa tem espaço.`,
    opcoes: [
      { id: 'todo', texto: c => `Todo domingo, para quem vier (${moeda(local(c, 6000))} no ano)`, disponivel: c => custa(c, local(c, 6000) * 2, 'Isso não cabe na conta.'),
        consequencia: c => `${moeda(local(c, 6000))} saem da conta neste ano. Todos os netos e os pais deles ficam mais perto (+5). O ânimo sobe 6 e o estresse, 2. O costume volta a aparecer com os anos.`,
        resolver: c => ({ texto: 'No primeiro domingo vieram todos. No quarto, já havia briga pelo mesmo pedaço de pudim. Era isso.', memoria: 'Começou o almoço de domingo com os filhos e os netos.', efeito: () => { c.v.fatos['neto66_domingo'] = c.v.t; dinheiro(c, -local(c, 6000)); feliz(c, 6); estresse(c, 2); for (const x of vinculosVivos(c.v)) if (x.vin.parentesco === 'neto' || x.vin.parentesco === 'filho') x.vin.proximidade = clamp(x.vin.proximidade + 5); } }) },
      { id: 'mes', texto: c => `Uma vez por mês (${moeda(local(c, 1800))} no ano)`, disponivel: c => custa(c, local(c, 1800) * 2, 'Isso não cabe na conta.'),
        consequencia: c => `${moeda(local(c, 1800))} saem da conta neste ano. Os netos e os pais deles ficam um pouco mais perto (+2) e o ânimo sobe 3.`,
        resolver: c => ({ texto: 'O primeiro domingo do mês ficou marcado no calendário da cozinha, com um círculo.', memoria: 'Marcou um almoço por mês com a família inteira.', efeito: () => { c.v.fatos['neto66_domingo'] = c.v.t; dinheiro(c, -local(c, 1800)); feliz(c, 3); for (const x of vinculosVivos(c.v)) if (x.vin.parentesco === 'neto' || x.vin.parentesco === 'filho') x.vin.proximidade = clamp(x.vin.proximidade + 2); } }) },
      { id: 'nao', texto: 'Deixar como está: aniversário basta',
        consequencia: () => 'Nada muda na conta. A relação com quem perguntou cai 2.',
        resolver: c => ({ texto: `${c.p.neto.nome} disse "ah, tá" e voltou para o que estava fazendo.`, memoria: null, efeito: () => { c.v.fatos['neto66_domingo'] = 0; prox(c, 'neto', -2); } }) }
    ]
  },
  {
    id: 'neto66_domingo_eco', tipo: 'acontecimento', idade: [50, 110], tema: 'filhos', repetir: 5,
    quando: c => (c.v.fatos['neto66_domingo'] ?? 0) > 0 && c.v.t - c.v.fatos['neto66_domingo'] >= 48 && netos(c.v).length >= 2,
    narrar: c => ({ texto: ALMOCOS[Math.floor(rngDe(c.v.id, 'almoco66', anoDe(c.v.t)).next() * ALMOCOS.length)](nomesDe(netos(c.v))), relevancia: 'cotidiano', tom: 'bom', efeito: () => { feliz(c, 3); for (const p of netos(c.v)) { const x = c.v.vinculos[p.id]; if (x) x.proximidade = clamp(x.proximidade + 2); } } })
  },
  {
    id: 'neto66_poupanca', tipo: 'decisao', idade: [45, 105], tema: 'dinheiro', prioritario: true, repetir: 0,
    papeis: { neto: P.neto(0, 8) },
    quando: c => f(c, 'poup') === undefined && faixaDaCasa58(c.v) >= 3,
    titulo: c => `Um dinheiro no nome de ${c.p.neto.nome}`,
    texto: c => `O gerente do banco perguntou da família, e a conversa acabou numa ideia: guardar um dinheiro no nome de ${c.p.neto.nome}, para ${ele(c)} abrir aos dezoito.`,
    opcoes: [
      { id: 'muito', texto: c => `Guardar ${moeda(local(c, 20000))}`, disponivel: c => custa(c, local(c, 20000) * 2, 'Isso não cabe na conta.'),
        consequencia: c => `${moeda(local(c, 20000))} saem da conta e rendem até os 18 anos ${gp(c, 'neto', 'dele', 'dela', 'delu')}. A relação com os pais sobe 4. Os primos vão saber.`,
        resolver: c => ({ texto: `Você assinou três folhas. ${c.p.neto.nome}, sem saber de nada, dormia no carrinho.`.replace('dormia no carrinho', idadePessoa(c.v, c.p.neto) <= 2 ? 'dormia no carrinho' : 'brincava com a caneta do banco'), memoria: `Guardou um dinheiro no nome de ${c.p.neto.nome}, para os dezoito anos.`, efeito: () => { por(c, 'poup', local(c, 20000)); por(c, 'poup_t', c.v.t); dinheiro(c, -local(c, 20000)); aosPais(c, 4); } }) },
      { id: 'pouco', texto: c => `Guardar ${moeda(local(c, 5000))}`, disponivel: c => custa(c, local(c, 5000) * 2, 'Isso não cabe na conta.'),
        consequencia: c => `${moeda(local(c, 5000))} saem da conta e rendem até os 18 anos ${gp(c, 'neto', 'dele', 'dela', 'delu')}. A relação com os pais sobe 2.`,
        resolver: c => ({ texto: 'Não é uma fortuna. É um começo, e tem nome.', memoria: `Guardou um dinheiro no nome de ${c.p.neto.nome}, para os dezoito anos.`, efeito: () => { por(c, 'poup', local(c, 5000)); por(c, 'poup_t', c.v.t); dinheiro(c, -local(c, 5000)); aosPais(c, 2); } }) },
      { id: 'nao', texto: 'Agradecer e deixar para lá',
        consequencia: () => 'Nada muda.',
        resolver: c => ({ texto: 'O gerente guardou o folheto. Você ficou com a caneta.', memoria: null, efeito: () => { por(c, 'poup', 0); } }) }
    ]
  },
  {
    id: 'neto66_dezoito', tipo: 'decisao', idade: [50, 115], tema: 'dinheiro', prioritario: true, repetir: 0,
    papeis: { neto: P.neto(18, 24) },
    quando: c => (f(c, 'poup') ?? 0) > 0 && f(c, 'dezoito') === undefined,
    titulo: c => `Os dezoito anos de ${c.p.neto.nome}`,
    texto: c => `O dinheiro que você guardou no nome de ${c.p.neto.nome}, em ${anoDe(f(c, 'poup_t') ?? c.v.t)}, virou ${moeda(guardado(c))}. ${c.p.neto.nome} ainda não sabe que ele existe.`,
    opcoes: [
      { id: 'livre', texto: 'Entregar tudo, sem condição',
        consequencia: c => `${c.p.neto.nome} recebe ${moeda(guardado(c))}. A relação de vocês sobe 9.`,
        resolver: c => ({ texto: `${c.p.neto.nome} leu o extrato, leu de novo e perguntou se havia um erro. "O erro é você achar que é erro."`, memoria: `Entregou a ${c.p.neto.nome} o dinheiro guardado desde criança.`, efeito: () => { por(c, 'dezoito', 1); entregar(c.p.neto, c.v.t, guardado(c)); prox(c, 'neto', 9); feliz(c, 5); lembrarCom(c.v, c.p.neto.id, 'O dinheiro que você guardou por dezoito anos.', 'apoio', 3); } }) },
      { id: 'estudo', texto: 'Entregar para os estudos',
        consequencia: c => `${c.p.neto.nome} recebe ${moeda(guardado(c))} e passa a querer a faculdade. O jeito para o estudo sobe um pouco (+0,08 numa escala de −1 a 1) e a relação, 5.`,
        resolver: c => ({ texto: `"É para estudar", você disse. ${c.p.neto.nome} concordou depressa demais, e depois concordou de verdade.`, memoria: `O dinheiro guardado para ${c.p.neto.nome} foi para os estudos.`, efeito: () => { por(c, 'dezoito', 2); entregar(c.p.neto, c.v.t, guardado(c)); c.v.fatos[`fil_quer_${c.p.neto.id}`] = 1; if (c.p.neto.vida) c.p.neto.vida.aptidao = clamp(c.p.neto.vida.aptidao + 0.08, -1, 1); prox(c, 'neto', 5); feliz(c, 4); } }) },
      { id: 'pais', texto: 'Deixar os pais decidirem quando contar',
        consequencia: c => `O dinheiro (${moeda(guardado(c))}) passa para ${c.p.neto.nome} do mesmo jeito. A relação com os pais sobe 4 e com ${ele(c)}, 2.`,
        resolver: c => ({ texto: 'Os pais contaram num jantar, com a sobremesa na mesa. A ligação para você veio cinco minutos depois.', memoria: `Os pais entregaram a ${c.p.neto.nome} o dinheiro que você guardou.`, efeito: () => { por(c, 'dezoito', 3); entregar(c.p.neto, c.v.t, guardado(c)); aosPais(c, 4); prox(c, 'neto', 2); feliz(c, 3); } }) }
    ]
  },
  {
    id: 'neto66_morar', tipo: 'decisao', idade: [48, 100], tema: 'casa', prioritario: true, repetir: 0,
    papeis: { neto: P.neto(17, 22) },
    quando: c => f(c, 'casa') === undefined && faixaDaCasa58(c.v) >= 3 && !c.v.vinculos[c.p.neto.id].convivio.includes('casa') && !c.p.neto.parceiroId && c.v.vinculos[c.p.neto.id].proximidade >= 35,
    titulo: c => `${c.p.neto.nome} e o quarto vazio`,
    texto: c => `${c.p.neto.nome} vai começar a vida de gente grande e pediu, olhando para o chão, se podia morar com você por uns anos. "Eu não dou trabalho."`,
    opcoes: [
      { id: 'sim', texto: 'O quarto é seu',
        consequencia: () => 'A casa ganha mais uma pessoa por uns quatro anos. A relação de vocês sobe 8 e com os pais, 3. O ânimo sobe 5 e o estresse, 3.',
        resolver: c => ({ texto: `${c.p.neto.nome} chegou com duas malas, uma planta e uma caixa que ninguém pôde abrir. À noite, havia luz embaixo da porta outra vez.`, memoria: `${c.p.neto.nome} foi morar com você.`, efeito: () => { por(c, 'casa', c.v.t); const x = c.v.vinculos[c.p.neto.id]; x.convivio.push('casa'); c.p.neto.municipioId = c.v.moradia.municipioId; prox(c, 'neto', 8); aosPais(c, 3); feliz(c, 5); estresse(c, 3); } }) },
      { id: 'aluguel', texto: c => `Ajudar com um aluguel perto (${moeda(local(c, 1500))} por mês)`, disponivel: c => custa(c, local(c, 1500) * 12, 'Um ano disso não cabe na conta.'),
        consequencia: c => `${moeda(local(c, 1500))} entram no orçamento todo mês, por quatro anos (dá para encerrar em Dinheiro). A relação de vocês sobe 5.`,
        resolver: c => ({ texto: `Um quarto e sala, terceiro andar, sem elevador. ${c.p.neto.nome} mandou fazer uma cópia da chave para você.`, memoria: `Passou a pagar o aluguel de ${c.p.neto.nome}.`, efeito: () => { por(c, 'casa', 2); abrirConta59(c.v, { tipo: 'mesada', pessoa: c.p.neto.id, mes: 1500, ate: c.v.t + 48 }); prox(c, 'neto', 5); } }) },
      { id: 'nao', texto: 'Dizer que a casa já tem o ritmo dela',
        consequencia: () => 'Nada muda na casa. A relação de vocês cai 5.',
        resolver: c => ({ texto: `"Entendi", disse ${c.p.neto.nome}. E entendeu mesmo, o que foi pior.`, memoria: null, efeito: () => { por(c, 'casa', 0); prox(c, 'neto', -5); } }) }
    ]
  },
  {
    id: 'neto66_saiu', tipo: 'acontecimento', idade: [50, 115], tema: 'casa', repetir: 0,
    papeis: { neto: P.neto(18, 40) },
    quando: c => (f(c, 'casa') ?? 0) > 2 && c.v.t - f(c, 'casa')! >= 48 && c.v.vinculos[c.p.neto.id].convivio.includes('casa'),
    narrar: c => ({ texto: `Depois de ${Math.round((c.v.t - f(c, 'casa')!) / 12)} anos, ${c.p.neto.nome} alugou um lugar e levou as malas, a planta (enorme) e a caixa. Deixou a chave na mesa e voltou para buscar um abraço.`, relevancia: 'biografia', tom: 'neutro',
      efeito: () => { const x = c.v.vinculos[c.p.neto.id]; x.convivio = x.convivio.filter(k => k !== 'casa'); por(c, 'casa', 1); feliz(c, -2); prox(c, 'neto', 4); lembrarCom(c.v, c.p.neto.id, 'Os anos em que moraram na mesma casa.', 'casa', 3); } })
  },
  {
    id: 'neto66_outros', tipo: 'decisao', idade: [48, 110], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { neto: P.neto(6, 30) },
    quando: c => f(c, 'outros') === undefined && !ganhou(c.v, c.p.neto.id) && faixaDaCasa58(c.v) >= 3 && netos(c.v).some(p => p.id !== c.p.neto.id && ganhou(c.v, p.id) && !p.genitores?.some(g => c.p.neto.genitores?.includes(g))),
    titulo: () => 'E os outros?',
    texto: c => {
      const p = netos(c.v).find(x => x.id !== c.p.neto.id && ganhou(c.v, x.id) && !x.genitores?.some(g => c.p.neto.genitores?.includes(g)))!;
      const pai = paisDe(c.v, c.p.neto)[0]?.p;
      return `${pai ? `${pai.nome} esperou` : 'A família esperou'} a louça acabar para falar. ${p.nome} teve a sua ajuda; ${c.p.neto.nome}, não. "Não é pelo dinheiro", ${pai ? flex(pai.genero, 'ele', 'ela', 'elu') + ' disse' : 'disseram'}. Era um pouco pelo dinheiro.`;
    },
    opcoes: [
      { id: 'igualar', texto: c => `Dar a ${c.p.neto.nome} também (${moeda(local(c, 15000))})`, disponivel: c => custa(c, local(c, 15000), 'Não há esse dinheiro agora.'),
        consequencia: c => `${moeda(local(c, 15000))} saem da conta e ficam com ${c.p.neto.nome}. A relação com os pais ${gp(c, 'neto', 'dele', 'dela', 'delu')} sobe 6 e com ${ele(c)}, 4.`,
        resolver: c => ({ texto: 'Você fez a conta no papel, na frente de todo mundo. Ficou justo, e ninguém mais tocou no assunto.', memoria: `Igualou a ajuda entre os netos, com ${c.p.neto.nome}.`, efeito: () => { por(c, 'outros', 1); dinheiro(c, -local(c, 15000)); entregar(c.p.neto, c.v.t, local(c, 15000)); aosPais(c, 6); prox(c, 'neto', 4); } }) },
      { id: 'explicar', texto: 'Explicar por que foi assim',
        consequencia: () => 'Metade das vezes a conversa resolve (relação com os pais +1); na outra, fica a mágoa (−4).',
        resolver: c => { const ok = rngDe(c.v.id, 'outros66', c.p.neto.id).chance(0.5); return { texto: ok ? 'Você contou o porquê, sem rodeio. Houve um silêncio e um "tá, isso eu não sabia".' : 'Quanto mais você explicava, pior soava. No fim, os dois olhavam para a toalha.', memoria: null, efeito: () => { por(c, 'outros', ok ? 2 : 3); aosPais(c, ok ? 1 : -4); } }; } },
      { id: 'meu', texto: 'Dizer que o dinheiro é seu e a escolha também',
        consequencia: () => 'Nada sai da conta. A relação com os pais cai 7, e a tensão com o neto sobe 6.',
        resolver: c => ({ texto: 'Era verdade, e foi dito do pior jeito. O café esfriou nas xícaras.', memoria: `Discutiu com a família pela diferença entre os netos.`, tom: 'ruim', efeito: () => { por(c, 'outros', 4); aosPais(c, -7); tensao(c, 'neto', 6); } }) }
    ]
  }
];
