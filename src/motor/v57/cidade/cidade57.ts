/**
 * VIDA 57 · fase 15 · A CIDADE MUDA COM VOCÊ. Modelo: Campo (a cidade como algo que muda).
 *
 * O que já existia fica: o mapa ilustrado (17), o índice do bairro de cada imóvel (`indiceBairro`, de `sistemas/mercado`),
 * a tabela dos clubes (`sistemas/ligas`). Aqui entra:
 *
 *   o bairro tem estado   o asfalto, o metrô, o shopping, a praça, a escola; a violência, a enchente, a fábrica que
 *                         fecha. Cada fato mexe no índice do bairro do SEU imóvel, e o valor acompanha (pela mesma
 *                         conta de sempre). A tela diz o motivo de o imóvel valer o que vale (item 8).
 *   o que você fez fica   a loja, a sede da empresa, a promessa cumprida: entram no mapa quando existem e continuam
 *                         lá depois de fechadas ("onde foi a sua loja").
 *   o time da cidade      sobe e cai; a cidade comenta (para a vida em que a tabela do país já está viva).
 *   a cidade lembra       o filho da terra que foi à Copa, a promessa que ficou parada.
 *   a volta               voltar a uma cidade depois de cinco anos ou mais: o texto diz o que mudou.
 *
 * Estado: `v.cidade57` (opcional).
 */
import type { Imovel, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { municipio } from '../../dados/lugares';
import { clubesDoPais } from '../../dados/clubes';
import { paisDaCidade } from '../../dados/lugares';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';

export type FatoDoBairro57 = 'asfalto' | 'metro' | 'shopping' | 'praca' | 'escola' | 'violencia' | 'enchente' | 'fabrica';
export interface EventoDoBairro57 { ano: number; municipioId: string; bemId: string; fato: FatoDoBairro57; pct: number }
export interface Marca57 { id: string; tipo: 'loja' | 'empresa' | 'promessa'; nome: string; municipioId: string; de: number; ate?: number }
export interface Cidade57 {
  aqui?: string;
  /** O último ano vivido em cada cidade. */
  vivi?: Record<string, number>;
  bairro?: EventoDoBairro57[];
  marcas?: Marca57[];
  memoria?: { ano: number; municipioId: string; texto: string; chave: string }[];
  /** A divisão do time da cidade, da última vez que se olhou. */
  time?: Record<string, { clube: string; div: number }>;
  /** A última volta: para onde, depois de quantos anos, e o que mudou. */
  volta?: { ano: number; municipioId: string; fora: number; mudou: string[] };
}

const st = (v: Vida): Cidade57 => (v.cidade57 ??= {});

export interface Fato57 { id: FatoDoBairro57; pct: number; texto: string; peso: number; pode?: (municipioId: string, ano: number) => boolean }
const grande = (id: string) => { const p = municipio(id).perfil as string; return p === 'metropole' || p === 'capital'; };
const naoPequena = (id: string) => (municipio(id).perfil as string) !== 'pequena';
export const FATOS_DO_BAIRRO57: Fato57[] = [
  { id: 'asfalto', pct: 0.05, texto: 'a rua ganhou asfalto e iluminação', peso: 3 },
  { id: 'metro', pct: 0.12, texto: 'abriu uma estação de metrô a três quadras', peso: 1, pode: (m, a) => grande(m) && a >= 1975 },
  { id: 'shopping', pct: 0.07, texto: 'inauguraram um shopping no bairro', peso: 2, pode: (m, a) => naoPequena(m) && a >= 1980 },
  { id: 'praca', pct: 0.04, texto: 'a prefeitura fez uma praça na quadra de cima', peso: 3 },
  { id: 'escola', pct: 0.03, texto: 'abriu uma escola nova perto', peso: 3 },
  { id: 'violencia', pct: -0.09, texto: 'o bairro ficou violento: assalto toda semana', peso: 3 },
  { id: 'enchente', pct: -0.06, texto: 'a rua alagou na chuva forte, e o bairro ficou com a fama', peso: 2 },
  { id: 'fabrica', pct: -0.07, texto: 'a fábrica do bairro fechou, e o comércio em volta foi atrás', peso: 2 }
];
export const fatoDoBairro57 = (id: FatoDoBairro57) => FATOS_DO_BAIRRO57.find(f => f.id === id)!;
/** A chance, por ano e por imóvel, de o bairro mudar. */
export const CHANCE_DO_BAIRRO57 = 0.1;
const imoveisDaVida = (v: Vida): Imovel[] => v.financas.bens.filter((b): b is Imovel => b.tipo === 'imovel' && !(b as Imovel & { rural?: unknown }).rural);

/** Aplica um fato ao bairro de um imóvel: o índice do bairro muda, e metade do efeito já vai para o valor (o resto vem com os anos). */
export function aplicarFatoDoBairro57(v: Vida, b: Imovel, fato: FatoDoBairro57): EventoDoBairro57 {
  const f = fatoDoBairro57(fato);
  const antes = b.valor;
  b.indiceBairro = Math.round(clamp((b.indiceBairro ?? 1) * (1 + f.pct), 0.5, 2.5) * 1000) / 1000;
  b.valor = Math.max(10000, Math.round(b.valor * (1 + f.pct / 2) / 1000) * 1000);
  const e: EventoDoBairro57 = { ano: anoDe(v.t), municipioId: b.municipioId, bemId: b.id, fato, pct: f.pct };
  (st(v).bairro ??= []).push(e);
  (b.historia ??= []).push({ t: v.t, texto: `O bairro: ${f.texto}.` });
  escrever(v, { texto: `No bairro ${b.nome.startsWith('casa') ? 'da sua casa' : 'do seu imóvel'}, ${f.texto}. O imóvel foi de ${dinheiro(antes)} para ${dinheiro(b.valor)}, e ${f.pct > 0 ? 'deve subir mais' : 'pode cair mais'} nos próximos anos.`, relevancia: 'biografia', tema: 'casa', tom: f.pct > 0 ? 'bom' : 'ruim' });
  return e;
}

/** Por que este imóvel vale o que vale: o que foi pago, o que o bairro fez, o estado, e quanto vale hoje (item 8). */
export function porqueDoValor57(v: Vida, b: Imovel): string[] {
  const linhas: string[] = [];
  const de = b.herdado ? `Herdado em ${anoDe(b.tCompra)}` : `Comprado em ${anoDe(b.tCompra)}`;
  linhas.push(b.precoPago ? `${de} por ${dinheiro(b.precoPago)}.` : `${de}.`);
  for (const e of (v.cidade57?.bairro ?? []).filter(x => x.bemId === b.id)) linhas.push(`${e.ano}: ${fatoDoBairro57(e.fato).texto} (${e.pct > 0 ? '+' : '−'}${Math.round(Math.abs(e.pct) * 100)}% no bairro).`);
  linhas.push(b.estado >= 70 ? `O estado é bom (${Math.round(b.estado)} de 100).` : b.estado >= 30 ? `O estado pede reforma (${Math.round(b.estado)} de 100): isso tira preço.` : `O estado é ruim (${Math.round(b.estado)} de 100): é o que mais tira preço hoje.`);
  linhas.push(`Hoje vale ${dinheiro(b.valor)}.`);
  return linhas;
}

/* ------------------------------------------------------------------ o que você fez fica no mapa */

function marcar(v: Vida, m: Omit<Marca57, 'ate'>): void {
  const x = st(v);
  const ja = (x.marcas ??= []).find(q => q.id === m.id);
  if (ja) { delete ja.ate; ja.nome = m.nome; return; }
  x.marcas.push({ ...m });
}
/** As marcas desta cidade (as de pé e as que já fecharam), da mais antiga para a mais nova. */
export const marcasDaCidade57 = (v: Vida, municipioId = v.moradia.municipioId): Marca57[] => (v.cidade57?.marcas ?? []).filter(m => m.municipioId === municipioId).sort((a, b) => a.de - b.de);
export const marcaEmPalavras57 = (m: Marca57): string => m.tipo === 'promessa' ? `${m.nome} (entregue em ${m.de})`
  : m.ate !== undefined ? `Onde foi ${m.tipo === 'loja' ? 'o seu negócio' : 'a sede da sua empresa'}, ${m.nome} (${m.de} a ${m.ate})` : `${m.tipo === 'loja' ? 'O seu negócio' : 'A sede da sua empresa'}, ${m.nome} (desde ${m.de})`;

/** A cidade lembra: os fatos desta cidade sobre você. */
export const memoriaDaCidade57 = (v: Vida, municipioId = v.moradia.municipioId) => (v.cidade57?.memoria ?? []).filter(m => m.municipioId === municipioId).sort((a, b) => a.ano - b.ano);
function lembrar(v: Vida, municipioId: string, chave: string, texto: string): boolean {
  const x = st(v);
  if ((x.memoria ??= []).some(m => m.chave === chave)) return false;
  x.memoria.push({ ano: anoDe(v.t), municipioId, texto, chave });
  return true;
}

/* ------------------------------------------------------------------ a volta */

const MUDANCAS = [
  'a rua principal virou mão única', 'o cinema do centro fechou', 'a padaria da esquina mudou de dono', 'abriram um supermercado grande na entrada da cidade',
  'a rodoviária mudou de lugar', 'a praça foi reformada e perdeu as árvores velhas', 'o bairro novo chegou até onde era pasto', 'a escola onde você passava na frente ganhou mais um andar',
  'o rio foi canalizado', 'a feira mudou de dia', 'derrubaram o casarão da avenida', 'o bar de sempre virou farmácia'
];
/** O que mudou numa cidade em `fora` anos longe: fatos da cidade (estáveis por cidade e por ano) e os que são seus. */
export function oQueMudou57(v: Vida, municipioId: string, fora: number): string[] {
  const r = rngDe(v.id, `cidade57:volta:${municipioId}`, anoDe(v.t));
  const quantos = fora >= 20 ? 4 : fora >= 10 ? 3 : 2;
  const resto = [...MUDANCAS];
  const mudou: string[] = [];
  while (mudou.length < quantos && resto.length) mudou.push(resto.splice(Math.floor(r.next() * resto.length), 1)[0]);
  for (const m of marcasDaCidade57(v, municipioId)) mudou.push(m.ate !== undefined ? `onde foi ${m.nome}, hoje é outra coisa` : `${m.nome} continua lá`);
  for (const m of memoriaDaCidade57(v, municipioId).slice(-2)) mudou.push(`a cidade ainda lembra: ${m.texto.charAt(0).toLowerCase()}${m.texto.slice(1).replace(/\.$/, '')}`);
  return mudou;
}

/* ------------------------------------------------------------------ o time da cidade */

// VIDA 58: o nível da liga cresce com a divisão (`sistemas/ligas`: 4 é a elite, 1 é o estadual). Antes, a cidade lia o
// número ao contrário: o time que caía para a segunda divisão "subia para a terceira".
const NOME_DA_DIVISAO = ['', 'o estadual', 'a terceira divisão', 'a segunda divisão', 'a primeira divisão'];
/** O maior clube da cidade (o primeiro do catálogo entre os de maior porte). */
export function timeDaCidade57(municipioId: string): { nome: string; artigo: string } | undefined {
  const daqui = clubesDoPais(paisDaCidade(municipioId)).filter(c => c.cidade === municipioId);
  const ordem = { grande: 0, tradicional: 1, regional: 2 } as const;
  const c = [...daqui].sort((a, b) => ordem[a.porte] - ordem[b.porte])[0];
  return c ? { nome: c.nome, artigo: c.artigo } : undefined;
}

/* ------------------------------------------------------------------ o ano */

export function viradaDaCidade57(v: Vida): void {
  if (v.morte) return;
  const x = st(v);
  const ano = anoDe(v.t);
  const aqui = v.moradia.municipioId;
  // A mudança e a volta.
  if (x.aqui === undefined) { x.aqui = aqui; (x.vivi ??= {})[aqui] = ano; }
  if (x.aqui !== aqui) {
    const ultima = x.vivi?.[aqui];
    if (ultima !== undefined && ano - ultima >= 5) {
      const fora = ano - ultima;
      const mudou = oQueMudou57(v, aqui, fora);
      x.volta = { ano, municipioId: aqui, fora, mudou };
      escrever(v, { texto: `Voltou a ${municipio(aqui).nome} depois de ${fora} anos. A cidade mudou: ${mudou.slice(0, 3).join('; ')}.`, relevancia: 'marco', tema: 'lugar', chave: `cidade57:volta:${aqui}:${ano}` });
    }
    x.aqui = aqui;
  }
  (x.vivi ??= {})[aqui] = ano;
  // O bairro de cada imóvel.
  for (const b of imoveisDaVida(v)) {
    const r = rngDe(v.id, `cidade57:bairro:${b.id}`, v.t);
    if (!r.chance(CHANCE_DO_BAIRRO57)) continue;
    const ultimo = [...(x.bairro ?? [])].reverse().find(e => e.bemId === b.id);
    const podem = FATOS_DO_BAIRRO57.filter(f => (!f.pode || f.pode(b.municipioId, ano)) && f.id !== ultimo?.fato && !(f.id === 'metro' && x.bairro?.some(e => e.bemId === b.id && e.fato === 'metro')));
    const total = podem.reduce((s, f) => s + f.peso, 0);
    let alvo = r.next() * total;
    const f = podem.find(q => (alvo -= q.peso) < 0) ?? podem[0];
    aplicarFatoDoBairro57(v, b, f.id);
  }
  // O que você fez fica no mapa: a loja e a sede entram quando existem; quando fecham, ficam com a data.
  const vivos = new Set<string>();
  const n = v.caminhos.negocio;
  if (n) { const id = `loja:${n.nome}:${anoDe(n.tInicio)}`; vivos.add(id); marcar(v, { id, tipo: 'loja', nome: n.nome, municipioId: (n as unknown as { municipioId?: string }).municipioId ?? aqui, de: anoDe(n.tInicio) }); }
  for (const e of v.financas.empresas ?? []) { const id = `empresa:${e.id}`; vivos.add(id); marcar(v, { id, tipo: 'empresa', nome: e.nome, municipioId: e.municipioId, de: anoDe(e.tInicio) }); }
  for (const m of x.marcas ?? []) if (m.tipo !== 'promessa' && !vivos.has(m.id) && m.ate === undefined) m.ate = ano;
  // A cidade lembra: a promessa cumprida vira marca; a que venceu sem entrega fica na memória.
  const pol = v.caminhos.politica as unknown as { promessas?: { id: string; texto: string; prazo: number; cumprida?: number; origem: string }[]; municipioId?: string } | undefined;
  for (const p of pol?.promessas ?? []) {
    if (p.origem !== 'campanha') continue;
    const onde = pol?.municipioId ?? aqui;
    if (p.cumprida !== undefined) { const id = `promessa:${p.id}`; if (!x.marcas?.some(m => m.id === id)) (x.marcas ??= []).push({ id, tipo: 'promessa', nome: p.texto, municipioId: onde, de: anoDe(p.cumprida) }); }
    else if (v.t > p.prazo && lembrar(v, onde, `promessa:${p.id}`, `Você prometeu em campanha e não entregou: ${p.texto}.`)) escrever(v, { texto: `A cidade não esqueceu a promessa de campanha que ficou parada: ${p.texto}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' });
  }
  // O filho da terra que foi à Copa ou aos Jogos.
  const natal = v.eu.municipioNatal;
  for (const t of v.caminhos.esporte?.selecao?.torneios ?? []) {
    const nome = (t as { nome: string }).nome, a = (t as { ano: number }).ano;
    if (natal && lembrar(v, natal, `torneio:${a}:${nome}`, `Filho da terra, você jogou ${nome} de ${a}.`) && a >= ano - 1) escrever(v, { texto: `Em ${municipio(natal).nome}, pintaram o seu nome no muro do campo onde você começou: o filho da terra jogou ${nome}.`, relevancia: 'biografia', tema: 'lugar', tom: 'bom' });
  }
  // O time da cidade: sobe, cai, e a cidade comenta (só onde a tabela do país já está viva nesta vida).
  const time = timeDaCidade57(aqui);
  const liga = v.caminhos.ligas?.[paisDaCidade(aqui)] as { div?: Record<string, number> } | undefined;
  const div = time ? liga?.div?.[time.nome] : undefined;
  if (time && div !== undefined && idade(v) >= 8) {
    const antes = (x.time ??= {})[aqui];
    if (antes && antes.clube === time.nome && antes.div !== div) {
      const subiu = div > antes.div;
      escrever(v, { texto: subiu ? `${time.artigo.toUpperCase()} ${time.nome} subiu para ${NOME_DA_DIVISAO[div] ?? 'a divisão de cima'}. A cidade parou para a festa.` : `${time.artigo.toUpperCase()} ${time.nome} caiu para ${NOME_DA_DIVISAO[div] ?? 'a divisão de baixo'}. Na padaria não se falou de outra coisa.`, relevancia: 'cotidiano', tema: 'lugar', tom: subiu ? 'bom' : 'ruim' });
      lembrar(v, aqui, `time:${ano}`, subiu ? `${ano}: o ano em que ${time.artigo} ${time.nome} subiu.` : `${ano}: o ano em que ${time.artigo} ${time.nome} caiu.`);
    }
    x.time[aqui] = { clube: time.nome, div };
  }
}

registrarGanchoDoAno39(v => viradaDaCidade57(v));
