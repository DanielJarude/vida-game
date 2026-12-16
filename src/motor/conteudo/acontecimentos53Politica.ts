/**
 * VIDA 53 · Fase 4 — AS SITUAÇÕES DO PARTIDO. Modelo: Grupo (as alas) + Mesa (o assunto do ano).
 *
 * Uma por ano, para quem está filiado e já subiu um degrau na direção (ou tem mandato): o racha, a denúncia contra o
 * correligionário, a janela da troca de legenda, o fundo eleitoral disputado, o candidato imposto pela nacional, a
 * ficha suja. Cada uma uma vez por vida (memória da Fase 0), com as alas de nome no texto e o efeito dito antes.
 */
import type { Conteudo, Ctx } from './base';
import { clamp, rngDe } from '../rng';
import { anoDe } from '../tempo';
import { paisDaVida } from '../mundo/vida';
import type { Vida } from '../tipos';
import type { Ala53 } from '../v53/politica/partido53';
import { marcarVisto53, sortear53 } from '../v53/vistos53';

// Lidos direto do estado (o catálogo não importa os pacotes de cima: v41 e os extras da v53 — sem ciclo entre pacotes).
// As alas são criadas pelo gancho anual do partido (`v53/politica/partido53`) para todo filiado.
// VIDA 55 · item 115: quem encerrou a vida pública não é mais chamado para as conversas do partido.
const nivelInterno41 = (v: Vida) => { if (v.caminhos.politica?.fase === 'encerrada') return 0; const x = v.pol41?.interno; const sig = v.caminhos.politica?.partido; return x && sig && x.sigla === sig ? x.nivel : 0; };
const alas53 = (v: Vida): Ala53[] => { if (v.caminhos.politica?.fase === 'encerrada') return []; const sig = v.caminhos.politica?.partido; const d = v.pol41?.dentro53; return sig && d?.sigla === sig ? d.alas : []; };

interface SaidaP53 { id: string; texto: string; consequencia: string; efeito: (c: Ctx, a: Ala53[]) => void; fim: string }
interface SitP53 { id: string; titulo: string; texto: (a: Ala53[]) => string; desde?: number; saidas: SaidaP53[] }

const mexer = (a: Ala53 | undefined, d: number) => { if (a) a.apoio = Math.round(clamp(a.apoio + d)); };
const pp = (c: Ctx) => c.v.caminhos.politica!;
const Up = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const SITUACOES_P53: SitP53[] = [
  { id: 'racha', titulo: 'A ala que ameaça sair', texto: a => `${Up(a[0].nome)}, com ${a[0].lider} à frente, ameaça deixar o partido: dizem que a direção não ouve ninguém.`, saidas: [
    { id: 'ceder', texto: 'Ceder espaço na executiva', consequencia: 'A ala fica e fecha com você; as outras acham que quem grita leva.', efeito: (_c, a) => { mexer(a[0], 15); mexer(a[1], -5); mexer(a[2], -5); }, fim: 'A ala ficou, com dois cargos na executiva.' },
    { id: 'enfrentar', texto: 'Dizer que a porta está aberta', consequencia: 'Se saírem, o partido encolhe; se ficarem, a autoridade é sua.', efeito: (c, a) => { const ficou = rngDe(c.v.id, 'p53_racha', anoDe(c.v.t)).chance(0.5); mexer(a[0], ficou ? -5 : -20); if (!ficou) a[0].tamanho = Math.max(5, a[0].tamanho - 10); mexer(a[1], 4); mexer(a[2], 4); }, fim: 'O blefe foi testado. Uns ficaram, outros fizeram as malas.' },
    { id: 'mediar', texto: 'Chamar um mediador de fora', consequencia: 'Demora; ninguém perde a cara.', efeito: (_c, a) => { mexer(a[0], 6); }, fim: 'Um ex-presidente do partido sentou todo mundo à mesma mesa.' }] },
  { id: 'denuncia', titulo: 'O correligionário denunciado', texto: a => `Um vereador do partido, ligado a ${a[1].nome}, foi denunciado por desvio de verba de gabinete. A imprensa liga para você.`, saidas: [
    { id: 'afastar', texto: 'Pedir o afastamento dele do partido', consequencia: 'O nome do partido fica limpo; a ala dele não perdoa.', efeito: (c, a) => { mexer(a[1], -12); pp(c).reputacao = clamp(pp(c).reputacao + 3); }, fim: 'O vereador foi afastado até o fim da investigação.' },
    { id: 'defender', texto: 'Defender o companheiro', consequencia: 'A ala agradece; se a denúncia se confirmar, o desgaste é seu.', efeito: (c, a) => { mexer(a[1], 10); const caiu = rngDe(c.v.id, 'p53_denuncia', anoDe(c.v.t)).chance(0.55); if (caiu) pp(c).desgaste = clamp(pp(c).desgaste + 8); }, fim: 'Você disse que confiava nele. O resto, a investigação vai dizer.' },
    { id: 'silencio', texto: 'Esperar a Justiça e não comentar', consequencia: 'Ninguém fica satisfeito; ninguém fica com raiva.', efeito: () => {}, fim: '"Confio na Justiça." A frase saiu em todos os jornais.' }] },
  { id: 'janela', titulo: 'A janela da troca de legenda', texto: a => `A janela partidária abriu, e cinco deputados do partido — a maioria de ${a[2].nome} — negociam a saída para uma legenda maior.`, desde: 2016, saidas: [
    { id: 'segurar', texto: 'Segurar com espaço e verba de campanha', consequencia: 'Ficam quase todos; o fundo de campanha encolhe para o resto.', efeito: (_c, a) => { mexer(a[2], 10); mexer(a[0], -6); }, fim: 'Quatro dos cinco ficaram — com a promessa do fundo.' },
    { id: 'deixar', texto: 'Deixar ir quem quer ir', consequencia: 'A bancada encolhe; quem fica é fiel.', efeito: (_c, a) => { a[2].tamanho = Math.max(5, a[2].tamanho - 12); mexer(a[2], -10); mexer(a[0], 5); mexer(a[1], 5); }, fim: 'Saíram cinco. O partido ficou menor e mais unido.' }] },
  { id: 'fundo', titulo: 'O fundo eleitoral', texto: a => `O fundo eleitoral chegou, e cada ala quer a sua parte: ${a[0].nome} pede pelo tamanho, ${a[1].nome} pede pelos candidatos novos.`, desde: 2018, saidas: [
    { id: 'tamanho', texto: 'Dividir pelo tamanho de cada ala', consequencia: 'A maior ala fecha com você; a menor reclama.', efeito: (_c, a) => { const maior = [...a].sort((x, y) => y.tamanho - x.tamanho); mexer(maior[0], 10); mexer(maior[2], -8); }, fim: 'A conta foi pelo tamanho. A planilha circulou nos grupos do partido.' },
    { id: 'chance', texto: 'Dividir pela chance de eleger', consequencia: 'Mais cadeiras na eleição; quem tem pouca chance se sente abandonado.', efeito: (c, a) => { c.v.fatos['partido41:quadros'] = anoDe(c.v.t); mexer(a[1], -6); }, fim: 'O dinheiro foi para quem tinha voto. O partido elegeu mais — e brigou mais.' },
    { id: 'igual', texto: 'Dividir igual entre todos os candidatos', consequencia: 'Ninguém reclama muito; ninguém recebe o bastante.', efeito: (_c, a) => { for (const x of a) mexer(x, 2); }, fim: 'Igual para todos: pouco para cada um.' }] },
  { id: 'imposto', titulo: 'O candidato da nacional', texto: () => 'A direção nacional mandou um nome de fora para encabeçar a chapa na sua região. A militância local não conhece o sujeito.', saidas: [
    { id: 'aceitar', texto: 'Aceitar e fazer campanha', consequencia: 'A nacional anota a lealdade; a base local, a submissão.', efeito: (c, a) => { pp(c).reputacao = clamp(pp(c).reputacao + 2); mexer(a[0], -4); }, fim: 'Você subiu no palanque com ele. A militância foi, de má vontade.' },
    { id: 'rebelar', texto: 'Lançar um nome da casa e enfrentar a nacional', consequencia: 'A base local fecha com você; a nacional pode intervir no diretório.', efeito: (c, a) => { for (const x of a) mexer(x, 5); const interveio = rngDe(c.v.id, 'p53_imposto', anoDe(c.v.t)).chance(0.4); if (interveio) pp(c).desgaste = clamp(pp(c).desgaste + 6); }, fim: 'A convenção local votou no nome da casa. A nacional ainda não respondeu.' }] },
  { id: 'ficha', titulo: 'A ficha suja', texto: a => `${a[2].lider}, de ${a[2].nome}, quer ser candidato — e tem uma condenação em segunda instância.`, desde: 2010, saidas: [
    { id: 'barrar', texto: 'Barrar a candidatura', consequencia: 'A Lei da Ficha Limpa está do seu lado; a ala dele, não.', efeito: (c, a) => { mexer(a[2], -12); pp(c).reputacao = clamp(pp(c).reputacao + 3); }, fim: 'A candidatura não foi registrada.' },
    { id: 'registrar', texto: 'Registrar e deixar a Justiça Eleitoral decidir', consequencia: 'A ala agradece; o caso vira manchete na campanha.', efeito: (c, a) => { mexer(a[2], 8); pp(c).desgaste = clamp(pp(c).desgaste + 5); }, fim: 'O registro foi impugnado no mês seguinte, como todo mundo sabia que seria.' }] }
];

function situacaoDoAno(c: Ctx): SitP53 | undefined {
  const a = anoDe(c.v.t);
  const xs = SITUACOES_P53.filter(s => !s.desde || (paisDaVida(c.v) === 'BR' && a >= s.desde));
  return sortear53(c.v, 'pol53_partido', xs, s => s.id, rngDe(c.v.id, 'pol53_partido', a), a, { regra: { unica: true }, marcar: false });
}

const SITUACAO: Conteudo = {
  id: 'pol53_partido', tipo: 'decisao', idade: [18, 95], tema: 'trabalho', repetir: 0, peso: 3,
  quando: c => {
    const p = c.v.caminhos.politica;
    if (!p?.partido || c.v.fatos['pol53_partido_ano'] === anoDe(c.v.t)) return false;
    if (nivelInterno41(c.v) < 1 && !p.mandato) return false;
    return alas53(c.v).length === 3 && !!situacaoDoAno(c);
  },
  titulo: c => situacaoDoAno(c)!.titulo,
  texto: c => situacaoDoAno(c)!.texto(alas53(c.v)),
  opcoes: [0, 1, 2].map(k => ({
    id: `s${k}`,
    texto: (c: Ctx) => situacaoDoAno(c)?.saidas[k]?.texto ?? '—',
    disponivel: (c: Ctx) => !!situacaoDoAno(c)?.saidas[k],
    consequencia: (c: Ctx) => situacaoDoAno(c)?.saidas[k]?.consequencia,
    resolver: (c: Ctx) => {
      const s = situacaoDoAno(c)!;
      const o = s.saidas[k];
      return { texto: o.fim, memoria: null, efeito: () => { const a = anoDe(c.v.t); c.v.fatos['pol53_partido_ano'] = a; marcarVisto53(c.v, 'pol53_partido', s.id, a); o.efeito(c, alas53(c.v)); } };
    }
  }))
};

export const ACONTECIMENTOS_53_POLITICA: Conteudo[] = [SITUACAO];
export const SITUACOES_PARTIDO53 = SITUACOES_P53.length;
