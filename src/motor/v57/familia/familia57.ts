/**
 * VIDA 57 · fases 13 e 14 (a família de quem envelhece) · O FILHO ADULTO E O TESTAMENTO.
 *
 * O que já existia fica (`sistemas/filhos`: a trajetória de cada filho; `sistemas/sucessao`: a partilha pela regra do
 * país, com a parte disponível decidida na tela final). Aqui entra:
 *
 *   a ficha do filho   o que faz, onde mora, com quem vive, quantos filhos tem, a idade (a mesma de toda tela) e o
 *                      que ele lembra de você (a ajuda dada e a negada).
 *   o pedido           dinheiro, a volta para casa, cuidar do neto, um emprego no seu negócio. Um a cada três anos.
 *                      Sim e não mexem na relação na hora e ficam guardados por toda a vida.
 *   o filho cuida      na sua velhice com saúde fraca, cada filho decide vir ou não: pesa a proximidade, a distância
 *                      e o que foi dado e negado. A decisão é dele, com o motivo dito.
 *   a herança          a disputa entre irmãos (o que cuidou, o que recebeu ajuda, os do primeiro casamento). A saída
 *                      escolhida escreve o testamento.
 *   o testamento       escrito e mudado em vida: por igual, favorecendo alguém, com parte para uma causa, com carta.
 *                      Quem ficou de fora pode contestar. A tela final abre com o que o testamento diz.
 *
 * Estado: `v.familia57` (opcional).
 */
import { anotarPedido66, pedidoRecente66 } from './pedidos66';
import { feitos77, lembrar77, recordacao77, temCarro77, temCasa77 } from '../../v77/memoria77';
import type { DecisoesDeHeranca, Pessoa, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, parceiro } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro, flex } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { municipio } from '../../dados/lugares';
import { DESTINOS_DE_DOACAO, nomeDoDestino, regrasDoPais } from '../../dados/sucessao';
import { paisDaVida } from '../../mundo/vida';
import { lancar } from '../../sistemas/extrato';
import { balanco } from '../../sistemas/dinheiro';
import { TESTAMENTO57 } from '../../sistemas/ganchos57';
import { ESPERAS58 } from '../../sistemas/ganchos58';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import type { OpFamilia57 } from '../ops57';

/* ------------------------------------------------------------------ estado */

export type Pedido57 = 'dinheiro' | 'voltar' | 'neto' | 'emprego';
export type CasoDaFamilia57 = Pedido57 | 'heranca' | 'contestacao';
export interface Memoria57 { atendidos: { tipo: Pedido57; ano: number }[]; negados: { tipo: Pedido57; ano: number }[]; /** VIDA 58: o pedido que venceu sem resposta (não é um não dito por você, e pesa menos). */ semResposta?: { tipo: Pedido57; ano: number }[] }
export interface Testamento57 {
  t: number;
  /** Quantas vezes foi escrito ou mudado. */
  versoes: number;
  modelo: 'igual' | 'favorecer' | 'causa';
  decisoes: DecisoesDeHeranca;
  carta?: string;
  /** O ano em que alguém contestou (uma vez por versão). */
  contestado?: number;
}
export interface Familia57 {
  memoria?: Record<string, Memoria57>;
  caso?: { tipo: CasoDaFamilia57; filho: string; t: number; valor?: number; neto?: string; motivo?: string };
  proximo?: number;
  /** O filho que veio cuidar de você (e desde quando), ou o ano em que nenhum veio. */
  cuidador?: { filho: string; t: number };
  ninguemVeio?: number;
  herancaVista?: number;
  testamento?: Testamento57;
}

const st = (v: Vida): Familia57 => (v.familia57 ??= {});
const mem = (v: Vida, id: string): Memoria57 => ((st(v).memoria ??= {})[id] ??= { atendidos: [], negados: [] });
const gasto = (v: Vida, rotulo: string, valor: number) => { if (valor <= 0) return; v.financas.conta -= valor; lancar(v, rotulo, 'despesa', -valor); };
const ele = (p: Pessoa) => flex(p.genero, 'ele', 'ela', 'elu');
const o = (p: Pessoa) => flex(p.genero, 'o', 'a', 'e');
const NOME_PEDIDO: Record<Pedido57, string> = { dinheiro: 'dinheiro', voltar: 'a volta para casa', neto: 'cuidar do neto', emprego: 'um emprego' };

/** Os filhos adultos e vivos (21 anos ou mais), do mais velho para o mais novo. */
export const filhosAdultos57 = (v: Vida): Pessoa[] => filhos(v).filter(f => f.vivo && f.nome && idadePessoa(v, f) >= 21).sort((a, b) => a.tNasc - b.tNasc);
const netosDe = (v: Vida, f: Pessoa) => Object.values(v.pessoas).filter(n => n.vivo && n.genitores?.includes(f.id));
const semTrabalho = (f: Pessoa) => /desempregad/.test(f.ocupacao ?? '') || (f.renda <= 0 && !/estudante|aposentad/.test(f.ocupacao ?? ''));
const temNegocio = (v: Vida) => !!v.caminhos.negocio || (v.financas.empresas?.length ?? 0) > 0;

/* ------------------------------------------------------------------ a ficha do filho */

export interface FichaDoFilho57 { id: string; nome: string; idade: number; oQueFaz: string; ondeMora: string; comQuem: string; netos: { nome: string; idade: number }[]; lembra: string[] }
/** O filho adulto numa ficha só: a idade é a de `idadePessoa` (a mesma de toda tela). */
export function fichaDoFilho57(v: Vida, f: Pessoa): FichaDoFilho57 {
  const vin = v.vinculos[f.id];
  const par = f.parceiroId ? v.pessoas[f.parceiroId] : undefined;
  const netos = netosDe(v, f).map(n => ({ nome: n.nome || 'o bebê', idade: idadePessoa(v, n) })).sort((a, b) => b.idade - a.idade);
  const m = v.familia57?.memoria?.[f.id];
  const lembra = [
    ...(m?.atendidos ?? []).map(x => `Você ajudou em ${x.ano} (${NOME_PEDIDO[x.tipo]}).`),
    ...(m?.negados ?? []).map(x => `Você negou em ${x.ano} (${NOME_PEDIDO[x.tipo]}).`),
    ...(m?.semResposta ?? []).map(x => `Um pedido ficou sem resposta em ${x.ano} (${NOME_PEDIDO[x.tipo]}).`),
    ...(v.familia57?.cuidador?.filho === f.id ? [`Cuida de você desde ${anoDe(v.familia57.cuidador.t)}.`] : [])
  ];
  const naCasa = vin?.convivio.includes('casa');
  const cidade = f.municipioId === v.moradia.municipioId ? 'na mesma cidade que você' : `em ${municipio(f.municipioId).nome}`;
  return {
    id: f.id, nome: f.nome, idade: idadePessoa(v, f),
    oQueFaz: f.ocupacao ? f.ocupacao.charAt(0).toUpperCase() + f.ocupacao.slice(1) : semTrabalho(f) ? 'Sem trabalho' : 'Trabalha',
    ondeMora: naCasa ? 'Mora com você' : `Mora ${cidade}`,
    comQuem: naCasa ? 'Na sua casa' : par?.vivo ? `Vive com ${par.nome}` : `Vive sozinh${o(f)}`,
    netos, lembra
  };
}

/* ------------------------------------------------------------------ os pedidos */

export interface Saida57 { id: string; texto: string; efeito: string; custo?: number }
export interface CasoAberto57 { tipo: CasoDaFamilia57; titulo: string; texto: string; saidas: Saida57[]; filho: string }

const valorDoPedido = (v: Vida, f: Pessoa) => Math.max(2000, Math.min(60000, Math.round((Math.max(0, balanco(v).liquido) * 0.04 + Math.max(1500, f.renda) * 3) / 500) * 500));

/**
 * VIDA 77: por que o filho pede. Antes havia um motivo só para quem trabalha ("uma chance de dar entrada numa casa"), mesmo
 * para quem já tinha a casa que você deu. Agora o motivo sai do que a pessoa tem: casa para quem não tem, o telhado para quem
 * tem, a oficina para quem tem carro, a escola para quem tem criança.
 */
const MOTIVOS77: Record<string, { cabe: (v: Vida, f: Pessoa) => boolean; diz: (v: Vida, f: Pessoa) => string }> = {
  casa: { cabe: (v, f) => !temCasa77(v, f) && idadePessoa(v, f) >= 23 && !feitos77(v, f.id).some(x => x.o === 'casa'), diz: () => 'apareceu uma chance de dar entrada numa casa' },
  telhado: { cabe: (v, f) => temCasa77(v, f), diz: () => 'a casa precisa de um telhado novo, e a chuva não espera' },
  encanamento: { cabe: (v, f) => temCasa77(v, f), diz: () => 'um cano estourou atrás da parede da cozinha, e o conserto virou obra' },
  oficina: { cabe: (v, f) => temCarro77(v, f), diz: () => 'o carro parou no meio da rua, e a oficina passou um valor que não cabe no mês' },
  escola: { cabe: (v, f) => netosDe(v, f).some(n => { const i = idadePessoa(v, n); return !!n.nome && i >= 6 && i <= 17; }), diz: (v, f) => `a escola de ${netosDe(v, f).find(n => { const i = idadePessoa(v, n); return !!n.nome && i >= 6 && i <= 17; })?.nome ?? 'quem estuda'} ficou mais cara` },
  dentista: { cabe: () => true, diz: () => 'um tratamento de dente não pôde mais esperar' },
  contas: { cabe: () => true, diz: () => 'três contas grandes venceram no mesmo mês' }
};
const escolherMotivo77 = (v: Vida, f: Pessoa, x: number): string => { if (semTrabalho(f)) return 'trabalho'; const l = Object.keys(MOTIVOS77).filter(k => MOTIVOS77[k].cabe(v, f)); return l[Math.floor(x * l.length)] ?? 'contas'; };
function motivoDoDinheiro77(v: Vida, f: Pessoa, motivo?: string): string {
  if (semTrabalho(f)) return 'está sem trabalho, e as contas venceram';
  // Um pedido de antes da 77 (sem motivo guardado), ou a casa que chegou enquanto ele esperava resposta.
  const m = MOTIVOS77[motivo ?? 'casa'];
  return m && m.cabe(v, f) ? m.diz(v, f) : MOTIVOS77.contas.diz(v, f);
}

export function casoDaFamilia57(v: Vida): CasoAberto57 | undefined {
  const c = v.familia57?.caso;
  const f = c ? v.pessoas[c.filho] : undefined;
  if (!c || !f?.vivo) return undefined;
  const base = { tipo: c.tipo, filho: f.id };
  if (c.tipo === 'dinheiro') {
    const valor = c.valor ?? 2000, metade = Math.round(valor / 2);
    return { ...base, titulo: `${f.nome} pede dinheiro`, texto: `${f.nome} ligou sem jeito: ${motivoDoDinheiro77(v, f, c.motivo)}. Pede ${dinheiro(valor)}.${recordacao77(v, f.id)}`, saidas: [
      { id: 'sim', texto: 'Dar o valor inteiro', custo: valor, efeito: `${dinheiro(valor)} saem da sua conta. Proximidade +8. ${f.nome} vai lembrar.` },
      { id: 'metade', texto: 'Dar a metade', custo: metade, efeito: `${dinheiro(metade)} saem da sua conta. Proximidade +3.` },
      { id: 'nao', texto: 'Dizer que não', efeito: `Proximidade −8, tensão +10. ${f.nome} vai lembrar, e isso pesa no dia em que você precisar.` }
    ] };
  }
  if (c.tipo === 'voltar') return { ...base, titulo: `${f.nome} quer voltar para casa`, texto: `${f.nome}, aos ${idadePessoa(v, f)} anos, pergunta se pode voltar a morar com você por um tempo: ${semTrabalho(f) ? 'o emprego acabou' : 'a relação acabou'}, e o aluguel não fecha.`, saidas: [
    { id: 'sim', texto: 'Abrir a casa', efeito: `${f.nome} volta a morar com você: os gastos da casa sobem. Proximidade +10; o seu estresse +3.` },
    { id: 'aluguel', texto: 'Pagar três meses de aluguel', custo: 4500, efeito: `${dinheiro(4500)} saem da sua conta. Proximidade +4.` },
    { id: 'nao', texto: 'Dizer que não', efeito: `Proximidade −10, tensão +12. ${f.nome} vai lembrar.` }
  ] };
  if (c.tipo === 'neto') { const n = c.neto ? v.pessoas[c.neto] : undefined; const nome = n?.nome || 'o bebê'; return { ...base, titulo: `${f.nome} pede ajuda com ${nome}`, texto: `${f.nome} voltou a trabalhar o dia inteiro e pede que você fique com ${nome} três tardes por semana.`, saidas: [
    { id: 'sim', texto: `Ficar com ${nome}`, efeito: `Proximidade com ${f.nome} +8 e com ${nome} +12; a sua felicidade +3, o seu estresse +2.` },
    { id: 'creche', texto: 'Pagar a creche', custo: 7200, efeito: `${dinheiro(7200)} por um ano de creche. Proximidade +4.` },
    { id: 'nao', texto: 'Dizer que não pode', efeito: `Proximidade −6, tensão +6. ${f.nome} vai lembrar.` }
  ] }; }
  if (c.tipo === 'emprego') return { ...base, titulo: `${f.nome} pede um emprego`, texto: `${f.nome} está sem trabalho e pergunta se há lugar no seu negócio.`, saidas: [
    { id: 'sim', texto: 'Contratar', efeito: `${f.nome} passa a trabalhar com você, com salário de mercado. Proximidade +6. A equipe repara.` },
    { id: 'indicar', texto: 'Indicar para um conhecido', efeito: `Metade das vezes dá certo (proximidade +4); na outra metade, não dá em nada (proximidade −2).` },
    { id: 'nao', texto: 'Dizer que não mistura família e negócio', efeito: `Proximidade −7, tensão +8. ${f.nome} vai lembrar.` }
  ] };
  if (c.tipo === 'heranca') {
    const disp = disponivelDoPais(v);
    return { ...base, titulo: 'A conversa sobre a herança', texto: `${c.motivo ?? `${f.nome} puxou o assunto da herança`}. Os irmãos já souberam da conversa.`, saidas: [
      { id: 'igual', texto: 'Escrever o testamento: tudo por igual', efeito: `O testamento fica escrito, por igual. Tensão de ${f.nome} +6; os outros ficam em paz.` },
      { id: 'favorecer', texto: `Escrever o testamento favorecendo ${f.nome}`, efeito: disp > 0 ? `A parte de que a lei deixa dispor (${Math.round(disp * 100)}% da herança) vai inteira para ${f.nome}. Proximidade +10 com ${ele(f)}; tensão +15 com cada um dos outros, que podem contestar.` : `Aqui a lei não deixa dispor de nada: o testamento sai por igual, e ${f.nome} fica sabendo que você tentou.` },
      { id: 'reuniao', texto: 'Reunir a família e ouvir todo mundo', efeito: 'Nada vai para o papel. Tensão −6 com cada filho; o seu estresse +3.' },
      { id: 'calar', texto: 'Dizer que não se fala disso com você vivo', efeito: `Tensão +8 com ${f.nome}. O assunto volta.` }
    ] };
  }
  return { ...base, titulo: `${f.nome} contesta o testamento`, texto: `${f.nome} soube do testamento e disse que não aceita: vai contestar na Justiça quando chegar a hora, e deixou de atender as suas ligações.`, saidas: [
    { id: 'manter', texto: 'Manter o testamento', efeito: `O testamento fica como está. Proximidade −12 com ${f.nome}.` },
    { id: 'igual', texto: 'Refazer o testamento por igual', efeito: `O testamento muda. Tensão −10 com ${f.nome}; quem era favorecido fica sabendo (proximidade −6).` },
    { id: 'carta', texto: 'Manter, e escrever uma carta explicando', efeito: `O testamento fica. A carta vai junto, para ser lida no fim. Proximidade −5 com ${f.nome}.` }
  ] };
}

/** A fração da herança de que a lei do país deixa dispor quando há herdeiros necessários. */
export const disponivelDoPais = (v: Vida): number => Math.max(0, 1 - regrasDoPais(paisDaVida(v)).legitima);

/* ------------------------------------------------------------------ o testamento */

export const testamento57De = (v: Vida): Testamento57 | undefined => v.familia57?.testamento;
/** As decisões que a partilha lê na morte (só de quem escreveu testamento). */
export function decisoesDoTestamento57(v: Vida): DecisoesDeHeranca | undefined {
  const t = v.familia57?.testamento;
  if (!t) return undefined;
  // Quem morreu antes sai do papel.
  const vivos = t.decisoes.disponivel?.filter(d => v.pessoas[d.pessoaId]?.vivo);
  return { ...t.decisoes, ...(t.decisoes.disponivel ? { disponivel: vivos } : {}) };
}
export function testamentoEmPalavras57(v: Vida): string {
  const t = v.familia57?.testamento;
  if (!t) return 'Sem testamento: a herança segue a lei, por igual entre os herdeiros.';
  const quem = t.decisoes.disponivel?.[0] ? v.pessoas[t.decisoes.disponivel[0].pessoaId]?.nome : undefined;
  const base = t.modelo === 'igual' ? 'Tudo por igual entre os herdeiros.' : t.modelo === 'favorecer' ? `A parte de que a lei deixa dispor vai para ${quem ?? 'quem foi escolhido'}; o resto, por igual.` : `${Math.round((t.decisoes.doacao?.fracao ?? 0) * 100)}% da parte de que a lei deixa dispor vai para ${nomeDoDestino(t.decisoes.doacao?.destino ?? '').toLowerCase()}; o resto, por igual.`;
  return `Testamento de ${anoDe(t.t)}${t.versoes > 1 ? ` (${t.versoes}ª versão)` : ''}. ${base}${t.carta ? ' Com carta.' : ''}`;
}
const CUSTO_DO_TESTAMENTO = 1200;
export const CARTAS57: { id: string; texto: string }[] = [
  { id: 'gratidao', texto: 'Não deixo dívida de afeto com ninguém. O que fica é pouco perto do que vocês me deram.' },
  { id: 'explicar', texto: 'Dividi como dividi por um motivo, e o motivo não é gostar mais de um do que de outro. Quem cuidou sabe; quem ficou longe também sabe.' },
  { id: 'pedido', texto: 'Só peço uma coisa: não briguem por causa disto. Nada do que deixo vale um irmão.' },
  { id: 'casa', texto: 'A casa foi onde vocês cresceram. Se der, não vendam logo. Se não der, vendam sem culpa.' }
];

function escreverTestamento(v: Vida, modelo: Testamento57['modelo'], decisoes: DecisoesDeHeranca): Testamento57 {
  const x = st(v);
  const antes = x.testamento;
  x.testamento = { t: v.t, versoes: (antes?.versoes ?? 0) + 1, modelo, decisoes, ...(antes?.carta ? { carta: antes.carta } : {}) };
  return x.testamento;
}

/* ------------------------------------------------------------------ as ações */

export function dispFamilia57(v: Vida, op: OpFamilia57): Veredito {
  if (op.acao === 'caso') {
    const m = casoDaFamilia57(v);
    if (!m) return bloqueio('impossivel', 'Não há pedido em aberto.');
    const s = m.saidas.find(q => q.id === op.saida);
    if (!s) return bloqueio('impossivel', 'Essa saída não existe.');
    if (s.custo && v.financas.conta < s.custo) return bloqueio('requisito', `São ${dinheiro(s.custo)}, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
    return PERMITIDO;
  }
  if (idade(v) < 18) return bloqueio('ilegal', 'Testamento é de maior de idade.');
  if (op.acao === 'rasgar') return v.familia57?.testamento ? PERMITIDO : bloqueio('impossivel', 'Não há testamento.');
  if (op.acao === 'carta') {
    if (!v.familia57?.testamento) return bloqueio('requisito', 'A carta acompanha o testamento: escreva o testamento primeiro.');
    return CARTAS57.some(c => c.id === op.carta) ? PERMITIDO : bloqueio('impossivel', 'Essa carta não existe.');
  }
  if (v.financas.conta < CUSTO_DO_TESTAMENTO) return bloqueio('requisito', `O cartório cobra ${dinheiro(CUSTO_DO_TESTAMENTO)}, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
  if (op.modelo === 'favorecer') {
    const p = v.pessoas[op.pessoaId ?? ''];
    if (!p?.vivo || !v.vinculos[p.id]) return bloqueio('impossivel', 'Essa pessoa não pode ser favorecida.');
    if (disponivelDoPais(v) <= 0) return bloqueio('ilegal', 'Aqui a lei não deixa dispor de parte nenhuma da herança.');
  }
  if (op.modelo === 'causa') {
    if (!DESTINOS_DE_DOACAO.some(d => d.id === op.destino)) return bloqueio('impossivel', 'Essa causa não existe.');
    if (disponivelDoPais(v) <= 0) return bloqueio('ilegal', 'Aqui a lei não deixa dispor de parte nenhuma da herança.');
  }
  return PERMITIDO;
}

export function fazerFamilia57(v: Vida, op: OpFamilia57): string {
  const x = st(v);
  if (op.acao === 'rasgar') { delete x.testamento; escrever(v, { texto: 'Rasgou o testamento. A herança volta a seguir a lei.', relevancia: 'biografia', tema: 'familia', escolha: true }); return 'Testamento desfeito. A herança segue a lei, por igual entre os herdeiros.'; }
  if (op.acao === 'carta') { x.testamento!.carta = CARTAS57.find(c => c.id === op.carta)!.texto; return 'A carta ficou junto do testamento, para ser lida no fim.'; }
  if (op.acao === 'testamento') {
    gasto(v, 'Testamento em cartório', CUSTO_DO_TESTAMENTO);
    const decisoes: DecisoesDeHeranca = op.modelo === 'favorecer' ? { disponivel: [{ pessoaId: op.pessoaId!, fracao: 1 }] } : op.modelo === 'causa' ? { doacao: { fracao: clamp(op.fracao ?? 0.5, 0.1, 1), destino: op.destino! } } : {};
    const t = escreverTestamento(v, op.modelo, decisoes);
    escrever(v, { texto: `${t.versoes > 1 ? 'Mudou' : 'Fez'} o testamento. ${testamentoEmPalavras57(v).replace(/^Testamento de \d{4}[^.]*\. /, '')}`, relevancia: 'biografia', tema: 'familia', escolha: true });
    if (op.modelo === 'favorecer') for (const f of filhosAdultos57(v)) if (f.id !== op.pessoaId) { const vin = v.vinculos[f.id]; vin.tensao = clamp(vin.tensao + 15); }
    return testamentoEmPalavras57(v);
  }
  // O caso.
  const c = x.caso!;
  const f = v.pessoas[c.filho];
  const vin = v.vinculos[f.id];
  const m = mem(v, f.id);
  const ano = anoDe(v.t);
  const r = rngDe(v.id, `familia57:${c.tipo}`, c.t);
  const s = casoDaFamilia57(v)!.saidas.find(q => q.id === op.saida)!;
  delete x.caso;
  const mexe = (prox: number, ten = 0) => { vin.proximidade = clamp(vin.proximidade + prox); vin.tensao = clamp(vin.tensao + ten); };
  const negar = (tipo: Pedido57, prox: number, ten: number, texto: string) => { mexe(prox, ten); m.negados.push({ tipo, ano }); lembrarCom(v, f.id, texto, 'conflito', 3); escrever(v, { texto: `${f.nome} pediu ${NOME_PEDIDO[tipo]}, e você disse que não.`, relevancia: 'biografia', tema: 'familia', tom: 'ruim', pessoas: [f.id], escolha: true }); };
  const atender = (tipo: Pedido57, prox: number, texto: string) => { mexe(prox); m.atendidos.push({ tipo, ano }); lembrarCom(v, f.id, texto, 'apoio', 3); escrever(v, { texto: `${f.nome} pediu ${NOME_PEDIDO[tipo]}, e você ajudou.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [f.id], escolha: true }); };
  if (c.tipo === 'dinheiro') {
    if (c.motivo === 'casa' && op.saida !== 'metade') { lembrar77(v, f.id, 'casa', op.saida === 'sim' ? 'deu' : 'negou'); } else lembrar77(v, f.id, 'dinheiro', op.saida === 'nao' ? 'negou' : 'deu');
    if (op.saida === 'nao') { negar('dinheiro', -8, 10, 'Pediu dinheiro, e você negou.'); return `${f.nome} disse "tudo bem" e desligou rápido.`; }
    gasto(v, `Ajuda a ${f.nome}`, s.custo ?? 0);
    if (f.posses) f.posses.dinheiro += s.custo ?? 0;
    if (op.saida === 'sim') { atender('dinheiro', 8, 'Pediu dinheiro, e você deu sem perguntar.'); return `${f.nome} chorou ao telefone. Disse que devolve; você disse que não precisa.`; }
    mexe(3); return `${f.nome} agradeceu a metade, e foi atrás do resto.`;
  }
  if (c.tipo === 'voltar') {
    if (op.saida === 'nao') { negar('voltar', -10, 12, 'Pediu para voltar para casa, e você negou.'); return `${f.nome} foi para o sofá de um amigo.`; }
    if (op.saida === 'aluguel') { gasto(v, `Aluguel de ${f.nome}`, s.custo ?? 0); mexe(4); return `Três meses pagos. ${f.nome} ganhou tempo para se arrumar.`; }
    if (!vin.convivio.includes('casa')) vin.convivio.push('casa');
    f.municipioId = v.moradia.municipioId;
    v.mente.estresse = clamp(v.mente.estresse + 3);
    atender('voltar', 10, 'Voltou para casa quando precisou, e a porta estava aberta.');
    return `${f.nome} chegou com duas malas e ocupou o quarto de antes.`;
  }
  if (c.tipo === 'neto') {
    const n = c.neto ? v.pessoas[c.neto] : undefined;
    if (op.saida === 'nao') { negar('neto', -6, 6, 'Pediu ajuda com a criança, e você não pôde.'); return `${f.nome} arrumou uma vizinha para ficar com a criança.`; }
    if (op.saida === 'creche') { gasto(v, `Creche de ${n?.nome || 'neto'}`, s.custo ?? 0); mexe(4); return 'A creche ficou paga por um ano.'; }
    if (n && v.vinculos[n.id]) v.vinculos[n.id].proximidade = clamp(v.vinculos[n.id].proximidade + 12);
    v.mente.felicidade = clamp(v.mente.felicidade + 3); v.mente.estresse = clamp(v.mente.estresse + 2);
    atender('neto', 8, 'Você ficou com a criança quando precisou.');
    return `Três tardes por semana, a casa cheia de brinquedo. ${n?.nome || 'A criança'} já sabe onde fica o biscoito.`;
  }
  if (c.tipo === 'emprego') {
    if (op.saida === 'nao') { negar('emprego', -7, 8, 'Pediu um emprego, e você negou.'); return `${f.nome} respondeu que entendia. Não entendeu.`; }
    if (op.saida === 'indicar') { if (r.chance(0.5)) { f.ocupacao = 'auxiliar administrativo'; f.renda = Math.max(f.renda, 2200); mexe(4); return `O conhecido contratou ${f.nome}.`; } mexe(-2); return 'A indicação não deu em nada.'; }
    f.ocupacao = 'trabalha no seu negócio'; f.renda = Math.max(f.renda, 2800);
    atender('emprego', 6, 'Você abriu uma vaga no negócio quando precisou.');
    return `${f.nome} começou na segunda-feira. A equipe reparou no sobrenome.`;
  }
  const outros = filhosAdultos57(v).filter(q => q.id !== f.id);
  if (c.tipo === 'heranca') {
    x.herancaVista = ano;
    if (op.saida === 'reuniao') { for (const q of [f, ...outros]) v.vinculos[q.id].tensao = clamp(v.vinculos[q.id].tensao - 6); v.mente.estresse = clamp(v.mente.estresse + 3); escrever(v, { texto: 'Reuniu a família para falar da herança. Cada um disse o que pensava.', relevancia: 'biografia', tema: 'familia', escolha: true }); return 'Uma tarde inteira na sala. Ninguém saiu batendo porta.'; }
    if (op.saida === 'calar') { mexe(0, 8); return `${f.nome} engoliu o assunto. Por enquanto.`; }
    if (op.saida === 'favorecer' && disponivelDoPais(v) > 0) {
      escreverTestamento(v, 'favorecer', { disponivel: [{ pessoaId: f.id, fracao: 1 }] });
      mexe(10); for (const q of outros) v.vinculos[q.id].tensao = clamp(v.vinculos[q.id].tensao + 15);
      escrever(v, { texto: `Fez o testamento favorecendo ${f.nome}. Os outros filhos souberam.`, relevancia: 'marco', tema: 'familia', pessoas: [f.id, ...outros.map(q => q.id)], escolha: true });
      return testamentoEmPalavras57(v);
    }
    escreverTestamento(v, 'igual', {});
    mexe(0, 6);
    escrever(v, { texto: 'Fez o testamento: tudo por igual entre os herdeiros.', relevancia: 'biografia', tema: 'familia', escolha: true });
    return testamentoEmPalavras57(v);
  }
  // A contestação.
  const favorecido = x.testamento?.decisoes.disponivel?.[0]?.pessoaId;
  if (x.testamento) x.testamento.contestado = ano;
  if (op.saida === 'igual') { escreverTestamento(v, 'igual', {}); x.testamento!.contestado = ano; mexe(0, -10); if (favorecido && v.vinculos[favorecido]) v.vinculos[favorecido].proximidade = clamp(v.vinculos[favorecido].proximidade - 6); escrever(v, { texto: `Depois da contestação de ${f.nome}, refez o testamento por igual.`, relevancia: 'biografia', tema: 'familia', pessoas: [f.id], escolha: true }); return testamentoEmPalavras57(v); }
  if (op.saida === 'carta') { x.testamento!.carta = CARTAS57[1].texto; mexe(-5); return 'O testamento ficou. A carta explica o motivo, para quando for lida.'; }
  mexe(-12); lembrarCom(v, f.id, 'Contestou o testamento, e você manteve.', 'conflito', 3);
  return `O testamento ficou como está. ${f.nome} não ligou mais.`;
}

/* ------------------------------------------------------------------ o filho também cuida */

/** A chance de este filho vir cuidar de você, e o que pesa nela (dito em palavras). */
export function chanceDeCuidar57(v: Vida, f: Pessoa): { chance: number; pesa: string[] } {
  const vin = v.vinculos[f.id];
  const m = v.familia57?.memoria?.[f.id];
  const longe = f.municipioId !== v.moradia.municipioId;
  const pesa: string[] = [];
  let c = 0.35 + ((vin?.proximidade ?? 40) - 50) / 100;
  if ((vin?.proximidade ?? 0) >= 70) pesa.push('a proximidade de vocês');
  if (m?.atendidos.length) { c += 0.12 * m.atendidos.length; pesa.push(`a ajuda que você deu (${m.atendidos.map(x => x.ano).join(', ')})`); }
  if (m?.negados.length) { c -= 0.2 * m.negados.length; pesa.push(`o que você negou (${m.negados.map(x => x.ano).join(', ')})`); }
  if (m?.semResposta?.length) { c -= 0.08 * m.semResposta.length; pesa.push(`o pedido que ficou sem resposta (${m.semResposta.map(x => x.ano).join(', ')})`); }
  if (longe) { c -= 0.15; pesa.push('a distância: mora em outra cidade'); }
  if ((vin?.tensao ?? 0) >= 50) { c -= 0.15; pesa.push('a mágoa entre vocês'); }
  return { chance: clamp(c, 0.03, 0.95), pesa };
}

/* ------------------------------------------------------------------ o ano */

export function viradaDaFamilia57(v: Vida): void {
  const adultos = filhosAdultos57(v);
  if (!adultos.length) { if (v.familia57?.caso) delete v.familia57.caso; return; }
  const x = st(v);
  const ano = anoDe(v.t);
  const i = idade(v);
  // O pedido sem resposta por dois anos vence. VIDA 58: fica lembrado como "ficou sem resposta", e não como um não
  // dito pelo jogador (antes, a tela final cobrava "o que você negou" de quem nunca viu o pedido).
  if (x.caso && v.t - x.caso.t >= 24) {
    const c = x.caso; const f = v.pessoas[c.filho];
    if (f?.vivo && c.tipo !== 'heranca' && c.tipo !== 'contestacao') { (mem(v, f.id).semResposta ??= []).push({ tipo: c.tipo as Pedido57, ano }); const vin = v.vinculos[f.id]; vin.proximidade = clamp(vin.proximidade - 4); escrever(v, { texto: `${f.nome} pediu ${NOME_PEDIDO[c.tipo as Pedido57]} e ficou sem resposta.`, relevancia: 'cotidiano', tema: 'familia', tom: 'ruim', pessoas: [f.id] }); }
    delete x.caso;
  }
  // O filho também cuida: na velhice com saúde fraca, cada um decide vir ou não (uma vez; de novo cinco anos depois).
  if (i >= 70 && v.corpo.saude < 45 && !x.cuidador && (x.ninguemVeio === undefined || ano - x.ninguemVeio >= 5)) {
    const ordem = adultos.map(f => ({ f, ...chanceDeCuidar57(v, f) })).sort((a, b) => b.chance - a.chance);
    // VIDA 58: o filho que já mora com você é quem cuida (antes, a tela final dizia "nenhum filho veio cuidar" com a
    // filha dentro de casa).
    const emCasa = adultos.find(f => v.vinculos[f.id]?.convivio.includes('casa'));
    const veio = emCasa ? { f: emCasa, chance: 1, pesa: ['que já morava com você'] } : ordem.find(q => rngDe(v.id, `familia57:cuidar:${q.f.id}`, v.t).chance(q.chance));
    if (veio) {
      x.cuidador = { filho: veio.f.id, t: v.t };
      veio.f.municipioId = v.moradia.municipioId;
      lembrarCom(v, veio.f.id, 'Veio cuidar de você quando a saúde faltou.', 'apoio', 3);
      escrever(v, { texto: `${veio.f.nome} veio para perto cuidar de você.${veio.pesa.length ? ` Pesou ${veio.pesa[0]}.` : ''}`, relevancia: 'marco', tema: 'familia', tom: 'bom', pessoas: [veio.f.id] });
    } else {
      x.ninguemVeio = ano;
      const pior = ordem[0];
      escrever(v, { texto: `A saúde faltou, e nenhum dos filhos veio para perto.${pior.pesa.length ? ` Para ${pior.f.nome}, pesou ${pior.pesa[pior.pesa.length - 1]}.` : ''}`, relevancia: 'marco', tema: 'familia', tom: 'ruim', pessoas: adultos.map(f => f.id) });
    }
  }
  if (x.cuidador) {
    const c = v.pessoas[x.cuidador.filho];
    if (!c?.vivo) delete x.cuidador;
    else { v.corpo.saude = clamp(v.corpo.saude + 2); v.mente.felicidade = clamp(v.mente.felicidade + 2); v.vinculos[c.id].proximidade = clamp(v.vinculos[c.id].proximidade + 2); }
  }
  if (x.caso) return;
  // A contestação: quem ficou de fora de um testamento que favorece outro, e tem mágoa, contesta (uma vez por versão).
  const t = x.testamento;
  if (t && t.modelo === 'favorecer' && t.contestado === undefined && v.t - t.t >= 12) {
    const favorecido = t.decisoes.disponivel?.[0]?.pessoaId;
    const fora = adultos.filter(f => f.id !== favorecido).sort((a, b) => v.vinculos[b.id].tensao - v.vinculos[a.id].tensao)[0];
    if (fora && v.vinculos[fora.id].tensao >= 15) { x.caso = { tipo: 'contestacao', filho: fora.id, t: v.t }; return; }
  }
  // A herança: com dois ou mais herdeiros, patrimônio e idade, alguém puxa o assunto (uma vez; de novo dez anos depois).
  const patrimonio = Math.max(0, balanco(v).liquido);
  const par = parceiro(v);
  const segundaUniao = par && adultos.some(f => f.genitores && !f.genitores.includes(par.p.id));
  if (i >= 62 && patrimonio >= 100000 && (adultos.length >= 2 || segundaUniao) && (x.herancaVista === undefined || ano - x.herancaVista >= 10) && rngDe(v.id, 'familia57:heranca', v.t).chance(0.3)) {
    const cuidou = x.cuidador ? adultos.find(f => f.id === x.cuidador!.filho) : undefined;
    const semAjuda = adultos.find(f => !(x.memoria?.[f.id]?.atendidos.length) && adultos.some(q => q.id !== f.id && x.memoria?.[q.id]?.atendidos.length));
    const quem = cuidou ?? (segundaUniao ? adultos.find(f => f.genitores && !f.genitores.includes(par!.p.id)) : undefined) ?? semAjuda ?? adultos[0];
    const motivo = quem === cuidou ? `${quem.nome} cuida de você há anos e disse que isso devia contar na herança`
      : segundaUniao && quem.genitores && !quem.genitores.includes(par!.p.id) ? `${quem.nome} tem medo de que a herança fique toda com ${par!.p.nome}, e quis saber o que está no papel`
        : quem === semAjuda ? `${quem.nome} lembrou que os irmãos já receberam ajuda sua em vida, e ${ele(quem)} não` : `${quem.nome} perguntou, sem rodeio, como fica a casa quando você faltar`;
    x.caso = { tipo: 'heranca', filho: quem.id, t: v.t, motivo };
    x.herancaVista = ano;
    return;
  }
  // O pedido: um a cada três anos, do filho que mais precisa.
  if (x.proximo === undefined) { x.proximo = ano + 1; return; }
  if (ano < x.proximo) return;
  const r = rngDe(v.id, 'familia57:pedido', v.t);
  const candidatos = adultos.filter(f => !v.vinculos[f.id].ruptura && idadePessoa(v, f) < 60);
  if (!candidatos.length) { x.proximo = ano + 3; return; }
  const precisa = (f: Pessoa) => (semTrabalho(f) ? 3 : 0) + (netosDe(v, f).some(n => idadePessoa(v, n) < 8) ? 2 : 0) + (f.aperto ? 2 : 0) + r.next();
  const f = [...candidatos].sort((a, b) => precisa(b) - precisa(a))[0];
  const naCasa = v.vinculos[f.id].convivio.includes('casa');
  const netoPequeno = netosDe(v, f).find(n => idadePessoa(v, n) < 8);
  const opcoes: Pedido57[] = pedidoRecente66(v, f.id) || v.momento?.situacaoId === 'adu1241_filho_entrada' ? [] : ['dinheiro'];
  if (semTrabalho(f) && temNegocio(v)) opcoes.push('emprego');
  if (!naCasa && (semTrabalho(f) || !f.parceiroId) && idadePessoa(v, f) < 45 && !temCasa77(v, f)) opcoes.push('voltar'); // VIDA 77: quem tem casa não pede o quarto
  if (netoPequeno && i < 80) opcoes.push('neto');
  if (!opcoes.length) { x.proximo = ano + 1; return; }
  const ultimo = [...(x.memoria?.[f.id]?.atendidos ?? []), ...(x.memoria?.[f.id]?.negados ?? []), ...(x.memoria?.[f.id]?.semResposta ?? [])].sort((a, b) => b.ano - a.ano)[0]?.tipo;
  const livres = opcoes.filter(q => q !== ultimo);
  const tipo = r.pick(livres.length ? livres : opcoes);
  if (tipo === 'dinheiro') anotarPedido66(v, f.id);
  x.caso = { tipo, filho: f.id, t: v.t, ...(tipo === 'dinheiro' ? { valor: valorDoPedido(v, f), motivo: escolherMotivo77(v, f, r.next()) } : {}), ...(tipo === 'neto' ? { neto: netoPequeno!.id } : {}) };
  x.proximo = ano + 3;
}

TESTAMENTO57.de = decisoesDoTestamento57;
ESPERAS58.push(v => { const c = v.familia57?.caso; const m = c && casoDaFamilia57(v); return c && m ? { id: `familia:${c.tipo}:${c.filho}:${c.t}`, titulo: m.titulo, onde: 'Pessoas' } : undefined; });
registrarExtra38(['familia57'], dispFamilia57 as never, fazerFamilia57 as never);
registrarGanchoDoAno39(v => viradaDaFamilia57(v));
