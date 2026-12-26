/**
 * VIDA 57 · fase 10: O PATROCÍNIO VIRA CONTRATO. Antes, o patrocínio era uma renda mensal que caía sozinha
 * (`notoriedade.rendaDeImagem`) e uma decisão solta a cada três anos. Agora é contrato:
 *   · a marca (da vida real, por categoria, só na época e no país em que existe: `dados57/marcas57`);
 *   · o valor por ano e o prazo;
 *   · o que pede: publicações na rede (de 2010 em diante) e aparições;
 *   · as cláusulas: exclusividade na categoria, imagem (polêmica dá multa; crime e doping dão rescisão), bônus por
 *     título, Copa ou medalha;
 *   · a renovação só vem para quem entregou.
 * A renda de imagem de antes passa a ser A SOMA DOS CONTRATOS (uma fonte só: `rendaDeImagem` lê daqui, e o dinheiro
 * lê `rendaDeImagem`): nada é contado duas vezes. A vida que já recebia imagem ganha contratos equivalentes na primeira
 * virada de ano. A fama também cobra: de tempos em tempos, um caso (a foto, o fotógrafo, o golpe com o seu nome).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { lancar } from '../../sistemas/extrato';
import { IMAGEM_POR_CONTRATO57, imagemPublica, origemDoNome, potencialDeImagem, somarAoNome } from '../../sistemas/notoriedade';
import { receberDaFama13 } from '../../sistemas/reconhecimento13';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { naEstrada70 } from '../../sistemas/estrada70';
import { NOME_CATEGORIA57, categoriaFechada57, marca57, marcasDaCategoria57, temRedeSocial57, type Categoria57 } from '../../dados57/marcas57';
import { nome57 } from './nome57';
import type { OpContratos57 } from '../ops57';

export type { OpContratos57 };
export interface Contrato57 {
  id: string;
  marca: string;
  cat: Categoria57;
  valorAno: number;
  tInicio: number;
  meses: number;
  /** O que a marca pede POR ANO de contrato. */
  pede: { publicacoes: number; aparicoes: number };
  /** O que já foi entregue no ano de contrato em curso. */
  feito: { publicacoes: number; aparicoes: number };
  /** O bônus pago uma vez por título, Copa ou medalha no ano. */
  bonus: number;
  /** Os avisos por falta de entrega (o segundo rompe o contrato, com multa). */
  avisos: number;
  /** Veio da renda de imagem de antes (a vida que já recebia). */
  migrado?: true;
}
export interface Oferta57 { id: string; marca: string; cat: Categoria57; valorAno: number; meses: number; pede: { publicacoes: number; aparicoes: number }; bonus: number; ate: number; renovacao?: true }
export interface CasoDaFama57 { id: string; t: number }
export interface Contratos57 {
  contratos: Contrato57[];
  ofertas: Oferta57[];
  /** O último ano processado. */
  ano: number;
  /** A manchete do ano (a polêmica, a rescisão): aparece na banca só no ano. */
  manchete?: { ano: number; texto: string };
  caso?: CasoDaFama57;
  /** Quando foi o último caso da fama (um a cada três anos, no máximo). */
  tCaso?: number;
  /** A entrevista do ano já foi dada. */
  entrevista?: number;
  /** O que aconteceu com os contratos na última virada (para a tela dizer). */
  avisos: string[];
}
export const contratos57De = (v: Vida) => v.contratos57;
const estado = (v: Vida): Contratos57 => (v.contratos57 ??= { contratos: [], ofertas: [], ano: anoDe(v.t), avisos: [] });

/** As categorias que procuram cada origem de nome (a exclusividade é por categoria). */
const CATEGORIAS: Record<string, { cat: Categoria57; peso: number }[]> = {
  esporte: [{ cat: 'material', peso: 0.34 }, { cat: 'banco', peso: 0.2 }, { cat: 'bebida', peso: 0.14 }, { cat: 'carro', peso: 0.14 }, { cat: 'tecnologia', peso: 0.14 }, { cat: 'aposta', peso: 0.18 }, { cat: 'cerveja', peso: 0.12 }, { cat: 'cigarro', peso: 0.12 }],
  arte: [{ cat: 'moda', peso: 0.32 }, { cat: 'bebida', peso: 0.16 }, { cat: 'banco', peso: 0.18 }, { cat: 'carro', peso: 0.14 }, { cat: 'tecnologia', peso: 0.16 }, { cat: 'cerveja', peso: 0.14 }, { cat: 'cigarro', peso: 0.12 }]
};
/** Quantos contratos cabem em cada camada do nome. */
const TETO = [0, 0, 1, 3, 5];

export const ativos57 = (v: Vida) => (v.contratos57?.contratos ?? []).filter(c => v.t < c.tInicio + c.meses);
/** A renda mensal de imagem: a soma dos contratos em vigor. */
export const rendaDosContratos57 = (v: Vida) => Math.round(ativos57(v).reduce((s, c) => s + c.valorAno / 12, 0) / 10) * 10;
export const nomeDaMarca57 = (id: string) => marca57(id)?.nome ?? id;

function pedidoPor(valorAno: number, ano: number): { publicacoes: number; aparicoes: number } {
  const peso = valorAno >= 600000 ? 3 : valorAno >= 120000 ? 2 : 1;
  return temRedeSocial57(ano) ? { publicacoes: 2 * peso, aparicoes: peso } : { publicacoes: 0, aparicoes: 1 + peso };
}

/** As ofertas que o ano traz: até duas, em categorias sem contrato, de marcas que existem aqui e agora. */
function novasOfertas(v: Vida, x: Contratos57): void {
  const origem = origemDoNome(v);
  const cats = CATEGORIAS[origem ?? ''];
  const n = nome57(v);
  const potencialAno = potencialDeImagem(v) * 12;
  x.ofertas = x.ofertas.filter(o => o.renovacao && v.t <= o.ate);
  if (!cats || potencialAno <= 0 || ativos57(v).length + x.ofertas.length >= TETO[n.indice]) return;
  const ano = anoDe(v.t), pais = paisDaVida(v), i = idade(v);
  const ocupadas = new Set([...ativos57(v).map(c => c.cat), ...x.ofertas.map(o => o.cat)]);
  const livres = cats.filter(c => !ocupadas.has(c.cat) && marcasDaCategoria57(c.cat, ano, pais, i).length > 0);
  const r = rngDe(v.id, 'contratos57_oferta', ano);
  const quantas = Math.min(2, TETO[n.indice] - ativos57(v).length - x.ofertas.length, livres.length);
  for (let k = 0; k < quantas; k++) {
    const c = livres.splice(Math.floor(r.next() * livres.length), 1)[0];
    const m = r.pick(marcasDaCategoria57(c.cat, ano, pais, i));
    const valorAno = Math.max(1200, Math.round(potencialAno * c.peso * (0.85 + r.next() * 0.3) / 100) * 100);
    x.ofertas.push({ id: `of${ano}${c.cat}`, marca: m.id, cat: c.cat, valorAno, meses: r.pick([12, 24, 24, 36]), pede: pedidoPor(valorAno, ano), bonus: Math.round(valorAno * 0.15 / 100) * 100, ate: v.t + 11 });
  }
}

/** A vida que já recebia imagem pela conta antiga ganha contratos equivalentes (a mesma renda, agora com papel assinado). */
function migrar(v: Vida, x: Contratos57): void {
  const mensal = potencialDeImagem(v);
  const cats = CATEGORIAS[origemDoNome(v) ?? ''];
  if (mensal <= 0 || !cats) return;
  const ano = anoDe(v.t), pais = paisDaVida(v), i = idade(v);
  const com = cats.filter(c => marcasDaCategoria57(c.cat, ano, pais, i).length > 0).slice(0, Math.max(1, Math.min(3, TETO[nome57(v).indice] || 1)));
  if (!com.length) return;
  const total = com.reduce((s, c) => s + c.peso, 0);
  const r = rngDe(v.id, 'contratos57_migra');
  for (const c of com) {
    const valorAno = Math.round(mensal * 12 * c.peso / total / 100) * 100;
    x.contratos.push({ id: `ct${ano}${c.cat}m`, marca: r.pick(marcasDaCategoria57(c.cat, ano, pais, i)).id, cat: c.cat, valorAno, tInicio: v.t, meses: 24, pede: pedidoPor(valorAno, ano), feito: { publicacoes: 0, aparicoes: 0 }, bonus: Math.round(valorAno * 0.15 / 100) * 100, avisos: 0, migrado: true });
  }
}

/* ------------------------------------------------------------------ a fama cobra: os casos */

export interface SaidaDoCaso57 { id: string; r: string; e: string }
export interface ModeloDeCaso57 { id: string; titulo: string; texto: string; saidas: SaidaDoCaso57[] }
export const CASOS_DA_FAMA57: readonly ModeloDeCaso57[] = [
  { id: 'foto', titulo: 'O pedido de foto', texto: 'No restaurante, com a família, a quinta pessoa da noite pede uma foto. A comida esfriou.', saidas: [
    { id: 'tirar', r: 'Levantar e tirar a foto', e: 'O nome sobe 1. O estresse sobe 3.' },
    { id: 'depois', r: 'Pedir para ser depois do jantar', e: 'Metade das vezes a pessoa entende. Na outra metade, vira vídeo: o nome cai 1 e a fala vira polêmica por dois anos.' },
    { id: 'sair', r: 'Pedir a conta e ir embora', e: 'A noite acaba. A felicidade cai 3.' }] },
  { id: 'fotografo', titulo: 'O fotógrafo na porta', texto: 'Há três dias um fotógrafo dorme no carro em frente à sua casa. A vizinhança já reclamou.', saidas: [
    { id: 'posar', r: 'Sair, posar e mandar embora', e: 'Ele vai embora com a foto. O estresse sobe 2.' },
    { id: 'seguranca', r: 'Contratar segurança por um ano', e: 'Custa o que a tela diz ao lado. O estresse cai 4.' },
    { id: 'ignorar', r: 'Fechar a cortina', e: 'Uma em três: sai uma foto sua de pijama. O estresse sobe 5.' }] },
  { id: 'familia', titulo: 'A família exposta', texto: 'Um perfil publicou o nome da escola de uma criança da sua família e o endereço de quem mora com você.', saidas: [
    { id: 'advogado', r: 'Mandar o advogado tirar do ar', e: 'Custa o que a tela diz ao lado. Sai do ar em uma semana.' },
    { id: 'falar', r: 'Falar em público, pedindo respeito', e: 'O nome sobe 1. Duas em três: o perfil apaga. Uma em três: mais gente vai procurar.' },
    { id: 'calar', r: 'Não dar palco', e: 'O perfil continua lá. A felicidade cai 4 e o estresse sobe 4.' }] },
  { id: 'golpe', titulo: 'O golpe com o seu nome', texto: 'Estão usando a sua foto para vender um investimento que não existe. Gente que confia em você já perdeu dinheiro.', saidas: [
    { id: 'desmentir', r: 'Desmentir em todo canal que tiver', e: 'O estresse sobe 3. A imagem fica boa por dois anos.' },
    { id: 'policia', r: 'Registrar na polícia e esperar', e: 'Demora. Uma em duas: o golpe continua, e parte da culpa cola em você (o nome cai 2).' },
    { id: 'nada', r: 'Não fazer nada', e: 'O nome cai 3, e a fala de quem perdeu dinheiro vira polêmica por dois anos.' }] },
  { id: 'parente', titulo: 'O parente que pede dinheiro', texto: 'Um parente que você não vê há anos apareceu. Tem uma dívida, e deixou claro que conhece jornalistas.', saidas: [
    { id: 'dar', r: 'Dar o dinheiro', e: 'Custa o que a tela diz ao lado. Ele some por um tempo.' },
    { id: 'negar', r: 'Dizer não', e: 'Uma em três: ele dá entrevista contando "a verdade sobre a família" (polêmica por dois anos).' },
    { id: 'ajudar', r: 'Não dar dinheiro, e arrumar um trabalho para ele', e: 'O estresse sobe 2. Não há entrevista.' }] }
];
/** O custo das saídas que custam dinheiro (o mesmo número para a tela e para a conta). */
export function custoDoCaso57(v: Vida, caso: string, saida: string): number {
  const base = Math.max(1500, Math.round(potencialDeImagem(v) * 1.2 / 100) * 100);
  if (caso === 'fotografo' && saida === 'seguranca') return base * 3;
  if (caso === 'familia' && saida === 'advogado') return base;
  if (caso === 'parente' && saida === 'dar') return base * 2;
  return 0;
}
export const casoAberto57 = (v: Vida) => { const c = v.contratos57?.caso; return c ? CASOS_DA_FAMA57.find(m => m.id === c.id) : undefined; };

function resolverCaso(v: Vida, saida: string): string {
  const x = estado(v), c = x.caso!, r = rngDe(v.id, 'contratos57_caso', c.id, c.t);
  const origem = origemDoNome(v) ?? 'esporte';
  const custo = custoDoCaso57(v, c.id, saida);
  if (custo) { v.financas.conta -= custo; lancar(v, c.id === 'parente' ? 'Ajuda a um parente' : c.id === 'familia' ? 'Advogado' : 'Segurança particular', 'despesa', -custo); }
  const polemica = () => { v.fatos['vis_polemica'] = v.t; };
  const cabeca = (felicidade: number, estresse: number) => { v.mente.felicidade = clamp(v.mente.felicidade + felicidade); v.mente.estresse = clamp(v.mente.estresse + estresse); };
  x.caso = undefined;
  switch (`${c.id}:${saida}`) {
    case 'foto:tirar': somarAoNome(v, origem, 1); cabeca(0, 3); return 'Você levantou, sorriu e voltou para a mesa. A comida estava fria.';
    case 'foto:depois': if (r.chance(0.5)) return 'A pessoa pediu desculpas e esperou. Depois do jantar, a foto saiu boa.'; somarAoNome(v, origem, -1); polemica(); return 'A pessoa filmou a sua resposta. Sem o começo da conversa, o vídeo rodou a semana toda.';
    case 'foto:sair': cabeca(-3, 0); return 'Vocês terminaram o jantar em casa.';
    case 'fotografo:posar': cabeca(0, 2); return 'Ele fez a foto que queria e foi embora.';
    case 'fotografo:seguranca': cabeca(0, -4); return `A rua voltou a ser só a rua. Custou ${dinheiro(custo)}.`;
    case 'fotografo:ignorar': cabeca(0, 5); return r.chance(0.33) ? 'Saiu uma foto sua de pijama, pegando o jornal no portão.' : 'No quarto dia, ele desistiu.';
    case 'familia:advogado': return `Saiu do ar em uma semana. Custou ${dinheiro(custo)}.`;
    case 'familia:falar': somarAoNome(v, origem, 1); if (r.chance(0.67)) return 'O perfil apagou e pediu desculpas.'; cabeca(-2, 3); return 'O seu pedido levou mais gente a procurar a publicação.';
    case 'familia:calar': cabeca(-4, 4); return 'A publicação continua lá. Em casa, ninguém fala de outra coisa.';
    case 'golpe:desmentir': cabeca(0, 3); v.fatos['vis_boa'] = v.t; return 'Você avisou em todo canal. O golpe perdeu força, e o público viu de que lado você estava.';
    case 'golpe:policia': if (r.chance(0.5)) return 'A polícia derrubou o site em dois meses.'; somarAoNome(v, origem, -2); return 'O inquérito anda devagar, o golpe continua, e tem gente achando que você sabia.';
    case 'golpe:nada': somarAoNome(v, origem, -3); polemica(); return 'Quem perdeu dinheiro foi à televisão, e o seu rosto apareceu ao lado da palavra "golpe".';
    case 'parente:dar': return `Ele agradeceu, e sumiu. Custou ${dinheiro(custo)}.`;
    case 'parente:negar': if (r.chance(0.33)) { polemica(); return 'Ele deu a entrevista. A semana foi de explicações.'; } return 'Ele foi embora batendo o portão, e não procurou ninguém.';
    default: cabeca(0, 2); return 'Você ligou para um conhecido. Em um mês, o parente tinha trabalho, e parou de ligar.';
  }
}

/* ------------------------------------------------------------------ as ações */

export function dispContratos57(v: Vida, o: OpContratos57): Veredito {
  const x = v.contratos57;
  if (o.acao === 'caso') { const m = casoAberto57(v); if (!m) return bloqueio('impossivel', 'Não há caso aberto.'); if (!m.saidas.some(s => s.id === o.saida)) return bloqueio('impossivel', 'Essa saída não existe.'); const custo = custoDoCaso57(v, m.id, o.saida); return custo > v.financas.conta ? bloqueio('improvavel', `Custa ${dinheiro(custo)}; na conta há ${dinheiro(Math.max(0, v.financas.conta))}.`) : PERMITIDO; }
  if (o.acao === 'entrevista') {
    if (nome57(v).indice < 2) return bloqueio('improvavel', `Ninguém pede entrevista a quem ainda não é conhecido na cidade (reconhecimento: ${nome57(v).valor} de 28).`);
    return x?.entrevista === anoDe(v.t) ? bloqueio('incompativel', 'A entrevista deste ano já foi dada.') : PERMITIDO;
  }
  if (o.acao === 'assinar' || o.acao === 'recusar') {
    const of = x?.ofertas.find(q => q.id === o.id);
    if (!of || v.t > of.ate) return bloqueio('impossivel', 'Essa oferta não está mais na mesa.');
    if (o.acao === 'recusar') return PERMITIDO;
    const fechada = categoriaFechada57(of.cat, anoDe(v.t), paisDaVida(v), idade(v));
    if (fechada) return bloqueio('impossivel', fechada);
    const mesma = ativos57(v).find(c => c.cat === of.cat);
    return mesma ? bloqueio('incompativel', `Exclusividade: você já tem contrato de ${NOME_CATEGORIA57[of.cat]} com a ${nomeDaMarca57(mesma.marca)}.`) : PERMITIDO;
  }
  const c = ativos57(v).find(q => q.id === o.id);
  if (!c) return bloqueio('impossivel', 'Esse contrato não está em vigor.');
  if (o.acao === 'publicar' && !temRedeSocial57(anoDe(v.t))) return bloqueio('impossivel', 'Ainda não há rede social para publicar.');
  if (o.acao === 'romper') { const multa = multaDeRomper57(v, c); return multa > v.financas.conta ? bloqueio('improvavel', `A multa é de ${dinheiro(multa)}; na conta há ${dinheiro(Math.max(0, v.financas.conta))}.`) : PERMITIDO; }
  return PERMITIDO;
}
/** Sair antes do fim custa 30% do que o contrato ainda pagaria. */
export const multaDeRomper57 = (v: Vida, c: Contrato57) => Math.round(c.valorAno / 12 * Math.max(0, c.tInicio + c.meses - v.t) * 0.3 / 100) * 100;
/** O que falta entregar no ano de contrato em curso. */
export const faltaEntregar57 = (c: Contrato57) => ({ publicacoes: Math.max(0, c.pede.publicacoes - c.feito.publicacoes), aparicoes: Math.max(0, c.pede.aparicoes - c.feito.aparicoes) });
const emDia = (c: Contrato57) => { const f = faltaEntregar57(c); return f.publicacoes === 0 && f.aparicoes === 0; };

export function fazerContratos57(v: Vida, o: OpContratos57): string {
  const x = estado(v);
  if (o.acao === 'caso') return resolverCaso(v, o.saida);
  if (o.acao === 'entrevista') {
    x.entrevista = anoDe(v.t);
    somarAoNome(v, origemDoNome(v) ?? 'esporte', 2);
    v.fatos['vis_boa'] = v.t;
    v.mente.estresse = clamp(v.mente.estresse + 2);
    for (const c of ativos57(v)) c.feito.aparicoes = Math.min(c.pede.aparicoes, c.feito.aparicoes + 1);
    return `Uma hora de entrevista, e o que você disse rodou bem. O nome subiu 2${ativos57(v).length ? ', e a entrevista contou como uma aparição em cada contrato' : ''}.`;
  }
  if (o.acao === 'recusar') { const of = x.ofertas.find(q => q.id === o.id)!; x.ofertas = x.ofertas.filter(q => q.id !== o.id); return `Você recusou a ${nomeDaMarca57(of.marca)}.`; }
  if (o.acao === 'assinar') {
    const of = x.ofertas.find(q => q.id === o.id)!;
    x.ofertas = x.ofertas.filter(q => q.id !== o.id);
    x.contratos.push({ id: `ct${v.t}${of.cat}`, marca: of.marca, cat: of.cat, valorAno: of.valorAno, tInicio: v.t, meses: of.meses, pede: of.pede, feito: { publicacoes: 0, aparicoes: 0 }, bonus: of.bonus, avisos: 0 });
    if (x.contratos.length > 24) x.contratos.splice(0, x.contratos.length - 24);
    const texto = `Assinou com a ${nomeDaMarca57(of.marca)} (${NOME_CATEGORIA57[of.cat]}): ${dinheiro(of.valorAno)} por ano, por ${of.meses / 12 === 1 ? 'um ano' : `${of.meses / 12} anos`}.`;
    escrever(v, { texto, relevancia: of.valorAno >= 120000 ? 'biografia' : 'cotidiano', tema: 'trabalho', tom: 'bom' });
    return texto;
  }
  const c = ativos57(v).find(q => q.id === o.id)!;
  if (o.acao === 'publicar') { c.feito.publicacoes++; v.mente.estresse = clamp(v.mente.estresse + 1); const f = faltaEntregar57(c); return `Publicação feita para a ${nomeDaMarca57(c.marca)}. ${f.publicacoes ? `Faltam ${f.publicacoes} neste ano de contrato.` : 'As publicações do ano estão entregues.'}`; }
  if (o.acao === 'aparecer') { c.feito.aparicoes++; v.mente.estresse = clamp(v.mente.estresse + 2); const f = faltaEntregar57(c); return `Um dia de agenda com a ${nomeDaMarca57(c.marca)}. ${f.aparicoes ? `Faltam ${f.aparicoes} ${f.aparicoes === 1 ? 'aparição' : 'aparições'} neste ano de contrato.` : 'As aparições do ano estão entregues.'}`; }
  // Romper.
  const multa = multaDeRomper57(v, c);
  v.financas.conta -= multa;
  if (multa) lancar(v, `Multa de rescisão (${nomeDaMarca57(c.marca)})`, 'despesa', -multa);
  c.meses = Math.max(0, v.t - c.tInicio);
  return `Você rompeu com a ${nomeDaMarca57(c.marca)}. A multa foi de ${dinheiro(multa)}.`;
}

/* ------------------------------------------------------------------ a virada do ano */

function multar(v: Vida, c: Contrato57, parte: number, rotulo: string): number {
  const multa = Math.round(c.valorAno * parte / 100) * 100;
  v.financas.conta -= multa;
  if (multa) lancar(v, `${rotulo} (${nomeDaMarca57(c.marca)})`, 'despesa', -multa);
  return multa;
}

export function viradaDosContratos57(v: Vida): void {
  const novo = !v.contratos57;
  const x = estado(v);
  const ano = anoDe(v.t);
  if (novo) { migrar(v, x); x.ano = ano; novasOfertas(v, x); return; }
  if (x.ano === ano) return;
  x.ano = ano;
  x.avisos = [];
  const emVigor = ativos57(v);
  // 1. A cláusula de imagem: o crime e o doping rompem; a polêmica dá multa.
  const crime = (v.justica?.antecedentes ?? []).some(a => v.t - a.t <= 12 && a.desfecho !== 'absolvicao');
  const doping = !!v.caminhos.esporte?.suspensoAte && v.t < v.caminhos.esporte.suspensoAte;
  const polemica = imagemPublica(v)?.palavra === 'polêmica';
  if (emVigor.length && (crime || doping)) {
    let total = 0;
    for (const c of emVigor) { total += multar(v, c, 0.2, 'Multa da cláusula de imagem'); c.meses = Math.max(0, v.t - c.tInicio); }
    const texto = `${emVigor.length === 1 ? `A ${nomeDaMarca57(emVigor[0].marca)} rompeu o contrato` : `${emVigor.length} marcas romperam o contrato`} pela cláusula de imagem (${crime ? 'a condenação' : 'a suspensão por doping'}). Multas: ${dinheiro(total)}.`;
    x.manchete = { ano, texto: crime ? 'Marcas abandonam o nome depois da condenação' : 'Depois do doping, os patrocinadores saem' };
    x.avisos.push(texto);
    escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
  } else if (emVigor.length && polemica) {
    let total = 0;
    for (const c of emVigor) total += multar(v, c, 0.1, 'Multa da cláusula de imagem');
    x.manchete = { ano, texto: 'A polêmica chega aos patrocinadores' };
    x.avisos.push(`A polêmica acionou a cláusula de imagem: ${dinheiro(total)} de multa${emVigor.length > 1 ? `, somando os ${emVigor.length} contratos` : ''}. Os contratos continuam.`);
  }
  // 2. A entrega do ano de contrato: quem não entregou leva aviso; no segundo aviso, multa e fim.
  // (Conta também o contrato cujo prazo acabou neste ano: o último ano de contrato é conferido antes da renovação.)
  for (const c of x.contratos) {
    const fim = c.tInicio + c.meses;
    if (c.meses === 0 || fim < v.t || v.t - c.tInicio < 11) continue;
    // VIDA 71: quem passou o ano longe não tinha como aparecer; as publicações continuam valendo.
    if (naEstrada70(v) && c.pede.aparicoes > c.feito.aparicoes) { c.feito.aparicoes = c.pede.aparicoes; x.avisos.push(`A ${nomeDaMarca57(c.marca)} cancelou as aparições do ano: você estava longe.`); }
    if (emDia(c)) { c.feito = { publicacoes: 0, aparicoes: 0 }; continue; }
    const f = faltaEntregar57(c);
    const oque = [f.publicacoes ? `${f.publicacoes} ${f.publicacoes === 1 ? 'publicação' : 'publicações'}` : '', f.aparicoes ? `${f.aparicoes} ${f.aparicoes === 1 ? 'aparição' : 'aparições'}` : ''].filter(Boolean).join(' e ');
    c.avisos++;
    c.feito = { publicacoes: 0, aparicoes: 0 };
    if (c.avisos >= 2) { const multa = multar(v, c, 0.25, 'Multa por descumprimento'); c.meses = Math.max(0, v.t - c.tInicio); x.avisos.push(`A ${nomeDaMarca57(c.marca)} rompeu o contrato: pelo segundo ano faltou entregar (${oque}). Multa: ${dinheiro(multa)}.`); }
    else x.avisos.push(`Aviso da ${nomeDaMarca57(c.marca)}: faltou entregar ${oque} no ano. Mais um ano assim, e o contrato acaba com multa.`);
  }
  // 3. O bônus: título, Copa ou medalha nos últimos doze meses.
  const feitos = (v.caminhos.palmares ?? []).filter(p => v.t - p.t <= 12 && (p.tipo === 'titulo' || (p.tipo === 'selecao' && /^(Campe|Medalha)/.test(p.texto))));
  if (feitos.length) {
    const total = ativos57(v).reduce((s, c) => s + c.bonus, 0);
    if (total > 0) { receberDaFama13(v, total, 'Bônus de contrato de patrocínio'); x.avisos.push(`Bônus de contrato pelo feito do ano (${feitos[0].texto}): ${dinheiro(total)}.`); }
  }
  // 4. O fim do prazo: a renovação só vem para quem entregou.
  x.ofertas = x.ofertas.filter(o => v.t <= o.ate);
  for (const c of x.contratos) {
    const fim = c.tInicio + c.meses;
    if (fim > v.t || v.t - fim >= 12 || c.meses === 0) continue;
    if (x.ofertas.some(o => o.id === `rn${c.id}`) || ativos57(v).some(q => q.cat === c.cat)) continue;
    if (c.avisos > 0 || crime || doping || categoriaFechada57(c.cat, ano, paisDaVida(v), idade(v)) || potencialDeImagem(v) <= 0) { if (c.avisos > 0) x.avisos.push(`A ${nomeDaMarca57(c.marca)} não ofereceu renovação: houve aviso por falta de entrega.`); continue; }
    const valorAno = Math.round(c.valorAno * 1.1 / 100) * 100;
    x.ofertas.push({ id: `rn${c.id}`, marca: c.marca, cat: c.cat, valorAno, meses: 24, pede: pedidoPor(valorAno, ano), bonus: Math.round(valorAno * 0.15 / 100) * 100, ate: v.t + 11, renovacao: true });
    x.avisos.push(`A ${nomeDaMarca57(c.marca)} quer renovar: ${dinheiro(valorAno)} por ano, por dois anos.`);
  }
  // 5. As ofertas novas e, de tempos em tempos, a conta da fama.
  novasOfertas(v, x);
  if (!x.caso && nome57(v).indice >= 3 && (x.tCaso === undefined || v.t - x.tCaso >= 36) && rngDe(v.id, 'contratos57_tem_caso', ano).chance(0.5)) {
    const usados = v.fatos['fama57_casos'] ?? 0;
    x.caso = { id: CASOS_DA_FAMA57[usados % CASOS_DA_FAMA57.length].id, t: v.t };
    x.tCaso = v.t;
    v.fatos['fama57_casos'] = usados + 1;
  }
  if (x.manchete && x.manchete.ano < ano) x.manchete = undefined;
}

IMAGEM_POR_CONTRATO57.de = v => (v.contratos57 ? rendaDosContratos57(v) : undefined);
registrarExtra38(['contratos57'], dispContratos57 as never, fazerContratos57 as never);
registrarGanchoDoAno39(v => viradaDosContratos57(v));
