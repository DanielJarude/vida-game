/**
 * VIDA 70 · A AUTOBIOGRAFIA, a partir dos 60. Os capítulos saem do que a vida registrou (a infância, as trajetórias, os
 * dias marcantes, as brigas, os segredos). Você conta, muda os nomes ou deixa de fora; dá um título; imprime para a
 * família ou manda a uma editora. Quem está no livro lê e reage. O livro fica na família: alguém o abre gerações depois.
 *
 * Estado: `v.livro70` (opcional). Um segredo contado vale como descoberto (segredos69 e segredos de sempre).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, parceiro, vinculosVivos } from '../nucleo';
import { dinheiro, listaNatural } from '../texto';
import { anoDe, idadeEm } from '../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal, existeMunicipio, municipio } from '../dados/lugares';
import { pagar, vereditoDePagar } from '../sistemas/dinheiro';
import { lancar } from '../sistemas/extrato';
import { ficouSabendo, tornarPublico } from '../sistemas/exposicao';
import { memoriasDaVida } from '../sistemas/albumDaVida';
import { trajetoriasDaVida } from '../sistemas/legado';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { habilidade70, notoriedade70 } from '../sistemas/verificar70';
import { textoDoSegredo69 } from '../v69/segredos69';

export type Modo70 = 'contar' | 'nomes' | 'fora';
export interface Capitulo70 {
  chave: string; titulo: string; texto: string; t: number;
  tom: 'bom' | 'ruim' | 'neutro';
  pessoas: string[];
  /** O segredo que este capítulo conta. */
  segredo?: { onde: '69' | 'base'; id: string };
  /** O que a pessoa fez com você ('dele') ou você com ela ('seu'), quando é briga. */
  culpa?: 'dele' | 'seu';
}
export interface Reacao70 { id: string; nome: string; texto: string; tom: 'bom' | 'ruim' | 'neutro' }
export interface LivroPronto70 {
  id: string; titulo: string; t: number;
  situacao: 'familia' | 'enviado' | 'recusado' | 'publicado';
  caps: { titulo: string; texto: string; modo: 'contar' | 'nomes' }[];
  chaves: Record<string, Modo70>;
  exemplares?: number; resposta?: string;
  reacoes: Reacao70[];
  /** Quem da família já o abriu, anos depois. */
  leu?: { nome: string; t: number };
}
export interface LivroDaFamilia70 { titulo: string; de: string; ano: number; caps: { titulo: string; texto: string }[]; publicado?: boolean; li?: number; leu?: { nome: string; t: number } }
export interface Livro70 { desde: number; rasc?: { caps: Record<string, Modo70>; titulo: string }; livros: LivroPronto70[]; familia?: LivroDaFamilia70[] }
export type OpLivro70 =
  | { o: 'livro70'; acao: 'capitulo'; chave: string; modo: Modo70 }
  | { o: 'livro70'; acao: 'titulo'; titulo: string }
  | { o: 'livro70'; acao: 'familia' | 'editora' }
  | { o: 'livro70'; acao: 'ler'; n: number };

export const IDADE_LIVRO70 = 60, MINIMO_CAPS70 = 3, LIMITE_TITULO70 = 40, LIVROS_NA_VIDA70 = 2, ENVIOS70 = 3;
export const portaLivro70 = (v: Vida): boolean => idade(v) >= IDADE_LIVRO70 || !!v.livro70?.familia?.length;
const curto = (x: string, n = 150) => (x.length > n ? `${x.slice(0, n - 1).replace(/\s+\S*$/, '')}…` : x);
const conhecida = (v: Vida, id?: string): id is string => !!id && !!v.pessoas[id]?.nome && !v.pessoas[id].especie;

/* ------------------------------------------------------------------ os capítulos */

export function capitulos70(v: Vida): Capitulo70[] {
  const out: Capitulo70[] = [], nasc = v.eu.tNasc, e = v.infancia70;
  if (e?.turma.length) {
    const ids = e.turma.map(x => x.id).filter(x => conhecida(v, x));
    out.push({ chave: 'infancia', titulo: 'A turma da rua', texto: `${listaNatural(ids.map(x => v.pessoas[x].nome))}. ${e.clube ? 'O clubinho, a senha e o que juramos não contar.' : 'O que fizemos e o que não contamos em casa.'}`, t: e.desde, tom: 'bom', pessoas: ids });
  } else out.push({ chave: 'infancia', titulo: existeMunicipio(v.eu.municipioNatal) ? `Os primeiros anos em ${municipio(v.eu.municipioNatal).nome}` : 'Os primeiros anos', texto: 'A casa, a rua e as vozes na cozinha.', t: nasc, tom: 'neutro', pessoas: [] });
  const j71 = v.jovem71; // VIDA 71: a turma da adolescência
  if (j71?.turma.length && j71.fim !== undefined) { const ids = j71.turma.map(x => x.id).filter(x => conhecida(v, x)); if (ids.length) out.push({ chave: 'jovem71', titulo: 'Os dezessete anos', texto: `${listaNatural(ids.map(x => v.pessoas[x].nome))}. ${j71.show && j71.show !== 'plateia' ? 'O festival, contado por quem estava no palco.' : 'A hora de voltar, e as vezes em que não voltamos.'}`, t: j71.desde, tom: 'bom', pessoas: ids }); }
  for (const x of [...trajetoriasDaVida(v)].sort((a, b) => b.peso - a.peso).slice(0, 2)) out.push({ chave: `traj:${x.id}`, titulo: x.titulo, texto: curto(x.resumo), t: x.de * 12, tom: 'bom', pessoas: [] });
  // Os dias marcantes: os mais fortes, sem repetir o tipo mais de duas vezes.
  const tipos: Record<string, number> = {}, vistas = new Set<string>();
  for (const m of memoriasDaVida(v).filter(x => x.tipo !== 'nascimento' && x.destaque >= 1 && x.idade >= 6).sort((a, b) => b.destaque - a.destaque || (rngDe(v.id, 'livro70', a.t, a.titulo).next() - rngDe(v.id, 'livro70', b.t, b.titulo).next()))) {
    if ((tipos[m.tipo] ?? 0) >= 2 || Object.values(tipos).reduce((s, n) => s + n, 0) >= 5) continue;
    const chave = `mem:${m.entradaId ?? `${m.tipo}:${m.t}:${m.pessoaId ?? ''}`}`;
    if (vistas.has(chave)) continue;
    vistas.add(chave); tipos[m.tipo] = (tipos[m.tipo] ?? 0) + 1;
    out.push({ chave, titulo: m.titulo, texto: curto(m.texto || `Aos ${m.idade} anos.`), t: m.t, tom: m.tom ?? 'neutro', pessoas: conhecida(v, m.pessoaId) ? [m.pessoaId] : [] });
  }
  // As brigas: o que alguém guarda de você (ou você dela).
  const brigas = Object.entries(v.vinculos).filter(([id]) => conhecida(v, id))
    .flatMap(([id, vin]) => { const m = [...(vin.historia ?? [])].filter(x => ['traicao', 'conflito', 'abandono', 'promessa_quebrada'].includes(x.tipo ?? '')).sort((a, b) => (b.peso ?? 1) - (a.peso ?? 1))[0]; return m ? [{ id, m }] : []; })
    .sort((a, b) => (b.m.peso ?? 1) - (a.m.peso ?? 1) || (a.id < b.id ? -1 : 1)).slice(0, 2);
  for (const { id, m } of brigas) out.push({ chave: `briga:${id}`, titulo: `O que houve com ${v.pessoas[id].nome}`, texto: curto(m.texto), t: m.t, tom: 'ruim', pessoas: [id], culpa: /^(Você|Levou a culpa)/.test(m.texto) ? 'seu' : 'dele' });
  // Os segredos.
  for (const s of (v.segredos69 ?? []).filter(x => x.estado !== 'encerrado' && !(x.de !== 'eu' && x.fiz) && (x.de === 'eu' || conhecida(v, x.de))).slice(-2)) {
    const seu = s.de === 'eu';
    out.push({ chave: `s69:${s.id}`, titulo: seu ? 'O que eu nunca contei' : `O segredo de ${v.pessoas[s.de].nome}`, texto: `Conta ${textoDoSegredo69(v, s)}.`, t: s.t, tom: 'ruim', pessoas: [seu ? s.naoDevia : s.de].filter((x): x is string => conhecida(v, x)), segredo: { onde: '69', id: s.id }, culpa: 'seu' });
  }
  for (const s of (v.segredos ?? []).filter(x => x.publico === undefined).slice(-2)) {
    const outra = conhecida(v, s.pessoaId) ? s.pessoaId : undefined, par = parceiro(v)?.p.id;
    out.push({ chave: `seg:${s.id}`, titulo: { caso: 'Um amor escondido', processo: 'O processo', prisao: 'A cela', ilicito: 'O dinheiro que não tinha nome' }[s.tipo], texto: { caso: outra ? `Conta o caso com ${v.pessoas[outra].nome}.` : 'Conta um caso que pouca gente soube.', processo: 'Conta o processo, do começo ao fim.', prisao: 'Conta o tempo atrás das grades.', ilicito: 'Conta de onde vinha o dinheiro.' }[s.tipo], t: s.t, tom: 'ruim', pessoas: [outra, s.tipo === 'caso' && par !== outra ? par : undefined].filter((x): x is string => conhecida(v, x)), segredo: { onde: 'base', id: s.id }, culpa: 'seu' });
  }
  const unicas = new Set<string>();
  return out.filter(c => !unicas.has(c.chave) && !!unicas.add(c.chave)).sort((a, b) => a.t - b.t);
}
/** O modo de cada capítulo: os segredos começam de fora. */
export const modo70 = (v: Vida, c: Capitulo70): Modo70 => v.livro70?.rasc?.caps[c.chave] ?? (c.segredo ? 'fora' : 'contar');
export const dentro70 = (v: Vida): Capitulo70[] => capitulos70(v).filter(c => modo70(v, c) !== 'fora');
export function titulos70(v: Vida): string[] {
  const r = rngDe(v.id, 'livro70', 'titulos'), cidade = existeMunicipio(v.eu.municipioNatal) ? municipio(v.eu.municipioNatal).nome : 'Lá';
  const pool = ['O que eu lembro', `De ${cidade} até aqui`, 'A parte que faltava', 'Quase tudo é verdade', `${v.eu.nome}, por extenso`, 'Antes que eu esqueça', 'Com a minha letra', 'As janelas todas abertas', 'Ninguém me perguntou', 'Uma vida em voz alta'].filter(x => x.length <= LIMITE_TITULO70);
  return [0, 1, 2].map(() => pool.splice(Math.floor(r.next() * pool.length), 1)[0]);
}
export const tituloAgora70 = (v: Vida): string => v.livro70?.rasc?.titulo || titulos70(v)[0];
export const custoDaFamilia70 = (v: Vida): number => Math.round(900 * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
const limpar = (x: string) => String(x ?? '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, LIMITE_TITULO70);
const impressos = (v: Vida) => (v.livro70?.livros ?? []).filter(l => l.situacao !== 'recusado').length;
export const chanceDaEditora70 = (v: Vida): number => clamp(0.22 + notoriedade70(v) / 160 + habilidade70(v, 'escrita') / 220 + (v.obra53?.perfil === 'escrita' ? 0.2 : 0) + Math.min(0.12, dentro70(v).length * 0.015) + (dentro70(v).some(c => c.segredo && modo70(v, c) === 'contar') ? 0.1 : 0), 0, 0.85);
export const chanceEmPalavras70 = (x: number): string => (x < 0.3 ? 'Vai ser difícil' : x < 0.5 ? 'Pode ser que sim' : 'Boas chances');

/* ------------------------------------------------------------------ quem leu */

function reagir(v: Vida, c: Capitulo70, modo: 'contar' | 'nomes', p: Pessoa): { d: number; tensao: number; texto: string; tom: Reacao70['tom'] } {
  const manso = p.temperamento.afabilidade > 0.1, vin = v.vinculos[p.id], perto = vin.proximidade >= 55;
  const r = rngDe(v.id, 'livro70', 'reacao', p.id, c.chave);
  if (c.segredo) {
    const base = c.segredo.onde === 'base', traido = base && c.titulo === 'Um amor escondido' && parceiro(v)?.p.id === p.id, dela = c.segredo.onde === '69' && c.titulo.startsWith('O segredo de');
    const k = modo === 'nomes' ? 0.5 : 1;
    if (dela) return { d: -16 * k, tensao: 18 * k, tom: 'ruim', texto: modo === 'nomes' ? 'Reconheceu a própria história na segunda linha, mesmo com outro nome.' : 'Leu o próprio segredo impresso. Fechou o livro e não ligou.' };
    if (traido) return { d: -14 * k, tensao: 22 * k, tom: 'ruim', texto: modo === 'nomes' ? 'Perguntou quem era a pessoa do capítulo. Você demorou a responder.' : 'Leu até o fim, de pé. Depois perguntou por que não ouviu isso de você.' };
    return manso ? { d: 5, tensao: 0, tom: 'bom', texto: 'Disse que já desconfiava, e que teria ajudado.' } : { d: -6 * k, tensao: 8 * k, tom: 'ruim', texto: 'Quis saber por que ficou sabendo por um livro.' };
  }
  if (c.culpa === 'seu') return manso || modo === 'nomes' ? { d: 9, tensao: -14, tom: 'bom', texto: 'Leu a sua versão e viu que você assumiu a sua parte. Ligou à noite.' } : { d: 3, tensao: -5, tom: 'neutro', texto: 'Disse que foi pior do que está escrito. Mas que está escrito.' };
  if (c.culpa === 'dele') return modo === 'nomes' ? { d: -2, tensao: 3, tom: 'neutro', texto: 'Perguntou de quem era aquele capítulo. Você disse que era inventado.' } : manso ? { d: 5, tensao: -8, tom: 'bom', texto: 'Ficou em silêncio uma semana. Depois pediu desculpas.' } : { d: -10, tensao: 14, tom: 'ruim', texto: 'Disse que não foi assim, e que vai escrever a versão certa.' };
  if (modo === 'nomes') return { d: 1, tensao: 0, tom: 'neutro', texto: 'Procurou o próprio nome e não achou. Reconheceu o casaco.' };
  return c.tom === 'ruim' ? { d: 3, tensao: 0, tom: 'neutro', texto: 'Pulou esse capítulo. Voltou a ele dias depois.' }
    : { d: perto ? 6 : 4, tensao: -3, tom: 'bom', texto: r.pick(['Leu em voz alta na cozinha e parou no meio.', 'Marcou a página e mostrou a todo mundo.', 'Corrigiu uma data. O resto, disse, foi assim mesmo.', 'Riu no começo e no fim precisou de um copo de água.']) };
}

/** O livro nas mãos dos outros: reações, segredos descobertos e quem sentiu falta de si. */
function lancarLivro(v: Vida, l: LivroPronto70, caps: Capitulo70[]): void {
  const publico = l.situacao === 'publicado', cita = new Map<string, Capitulo70>();
  for (const c of caps) for (const id of c.pessoas) {
    const p = v.pessoas[id];
    if (!p?.vivo || !v.vinculos[id] || idadePessoa(v, p) < 12) continue;
    const antes = cita.get(id), peso = (x: Capitulo70) => (x.segredo ? 3 : x.culpa ? 2 : 1);
    if (!antes || peso(c) > peso(antes)) cita.set(id, c);
  }
  for (const [id, c] of [...cita].slice(0, 7)) {
    const p = v.pessoas[id], vin = v.vinculos[id], x = reagir(v, c, l.chaves[c.chave] as 'contar', p);
    vin.proximidade = clamp(vin.proximidade + Math.round(x.d)); vin.tensao = clamp(vin.tensao + Math.round(x.tensao)); vin.tUltimoContato = v.t;
    lembrarCom(v, id, x.tom === 'ruim' ? `Se viu no livro “${l.titulo}” e não gostou.` : `Está no livro “${l.titulo}”.`, x.tom === 'ruim' ? 'conflito' : 'presente', 2);
    l.reacoes.push({ id, nome: p.nome, texto: x.texto, tom: x.tom });
  }
  // Quem é da casa e não está no livro repara.
  const fora = [parceiro(v)?.p, ...filhos(v)].find(p => !!p?.nome && p.vivo && idadePessoa(v, p) >= 14 && !cita.has(p.id) && v.vinculos[p.id].proximidade >= 30);
  if (fora) { v.vinculos[fora.id].proximidade = clamp(v.vinculos[fora.id].proximidade - 2); l.reacoes.push({ id: fora.id, nome: fora.nome, tom: 'neutro', texto: 'Leu tudo e perguntou em que página aparecia. Não aparecia.' }); }
  for (const c of caps) {
    if (!c.segredo) continue;
    const aberto = l.chaves[c.chave] === 'contar' || rngDe(v.id, 'livro70', 'descobrem', c.chave).chance(0.4);
    if (!aberto) continue;
    if (c.segredo.onde === '69') {
      const s = (v.segredos69 ?? []).find(x => x.id === c.segredo!.id);
      if (!s) continue;
      for (const id of c.pessoas) s.sabem[id] ??= { t: v.t, via: 'eu' };
      if (s.de === 'eu') s.estado = 'encerrado'; else { s.estado = 'vazou'; s.fiz = 'espalhou'; }
    } else {
      const s = (v.segredos ?? []).find(x => x.id === c.segredo!.id);
      if (!s || s.publico !== undefined) continue;
      const par = parceiro(v)?.p;
      // Quem já reagiu ao capítulo não reage duas vezes: só passa a saber.
      for (const id of cita.keys()) if (!s.quemSabe.includes(id) && c.pessoas.includes(id)) s.quemSabe.push(id);
      if (par && idadePessoa(v, par) >= 14 && !s.quemSabe.includes(par.id)) ficouSabendo(v, s.tipo, par.id, s.pessoaId);
      if (publico) tornarPublico(v, s);
    }
  }
}

/* ------------------------------------------------------------------ as ações */

export function dispLivro70(v: Vida, op: OpLivro70): Veredito {
  const e = v.livro70;
  if (op.acao === 'ler') { const x = e?.familia?.[op.n]; return !x ? bloqueio('impossivel', 'Esse livro não está aqui.') : idade(v) < 8 ? bloqueio('impossivel', 'A partir dos 8 anos.') : x.li !== undefined ? bloqueio('incompativel', 'Você já leu.') : PERMITIDO; }
  if (idade(v) < IDADE_LIVRO70) return bloqueio('impossivel', `A partir dos ${IDADE_LIVRO70} anos.`);
  if (e?.livros.some(l => l.situacao === 'enviado')) return bloqueio('incompativel', 'O livro está com a editora. A resposta chega no ano que vem.');
  if (impressos(v) >= LIVROS_NA_VIDA70) return bloqueio('incompativel', 'Você já contou a sua vida duas vezes.');
  if (op.acao === 'capitulo') { const c = capitulos70(v).find(x => x.chave === op.chave); return !c ? bloqueio('impossivel', 'Esse capítulo não existe.') : op.modo === 'nomes' && !c.pessoas.length ? bloqueio('incompativel', 'Não há nomes para mudar.') : modo70(v, c) === op.modo ? bloqueio('incompativel', 'Já está assim.') : PERMITIDO; }
  if (op.acao === 'titulo') return limpar(op.titulo) ? PERMITIDO : bloqueio('incompativel', 'O livro precisa de um título.');
  if (dentro70(v).length < MINIMO_CAPS70) return bloqueio('requisito', `Um livro pede pelo menos ${MINIMO_CAPS70} capítulos.`);
  if (op.acao === 'editora') return (e?.livros.filter(l => l.situacao === 'recusado').length ?? 0) >= ENVIOS70 ? bloqueio('incompativel', 'Três editoras já disseram não. Para a família, ainda dá.') : PERMITIDO;
  return vereditoDePagar(v, custoDaFamilia70(v));
}

function montar(v: Vida, situacao: LivroPronto70['situacao']): { l: LivroPronto70; caps: Capitulo70[] } {
  const caps = dentro70(v), e = v.livro70!;
  const chaves = Object.fromEntries(caps.map(c => [c.chave, modo70(v, c)]));
  const l: LivroPronto70 = { id: `livro${e.livros.length + 1}`, titulo: tituloAgora70(v), t: v.t, situacao, chaves, reacoes: [],
    caps: caps.map(c => { const trocar = (x: string) => c.pessoas.reduce((s, id) => s.split(v.pessoas[id].nome).join('uma pessoa'), x); const n = chaves[c.chave] === 'nomes'; return { titulo: n ? trocar(c.titulo) : c.titulo, texto: n ? trocar(c.texto) : c.texto, modo: chaves[c.chave] as 'contar' }; }) };
  e.livros.push(l);
  return { l, caps };
}

export function fazerLivro70(v: Vida, op: OpLivro70): string {
  const e = (v.livro70 ??= { desde: v.t, livros: [] });
  if (op.acao === 'ler') {
    const x = e.familia![op.n];
    x.li = v.t; v.mente.felicidade = clamp(v.mente.felicidade + 4);
    escrever(v, { texto: `Leu “${x.titulo}”, o livro de ${x.de}, numa noite só.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', escolha: true });
    return `“${x.caps[0]?.texto ?? ''}” Você leu até de manhã.`;
  }
  const r = (e.rasc ??= { caps: {}, titulo: '' });
  if (op.acao === 'capitulo') { r.caps[op.chave] = op.modo; return ''; }
  if (op.acao === 'titulo') { r.titulo = limpar(op.titulo); return ''; }
  if (op.acao === 'editora') {
    const { l } = montar(v, 'enviado');
    return `“${l.titulo}” foi pelo correio. A resposta costuma levar um ano.`;
  }
  const c = custoDaFamilia70(v);
  pagar(v, c); lancar(v, 'Impressão do seu livro', 'escolha', -c);
  const { l, caps } = montar(v, 'familia');
  l.exemplares = 10; e.rasc = undefined;
  v.mente.felicidade = clamp(v.mente.felicidade + 6);
  escrever(v, { texto: `Escreveu a própria história: “${l.titulo}”. Dez cópias, para a família.`, relevancia: 'marco', tema: 'escolha', tom: 'bom', escolha: true });
  lancarLivro(v, l, caps);
  return `Chegaram as dez cópias de “${l.titulo}”. ${l.reacoes.length ? 'Já tem gente lendo.' : 'Uma ficou na estante da sala.'}`;
}

/* ------------------------------------------------------------------ o ano */

function resposta(v: Vida, e: Livro70, l: LivroPronto70): void {
  const r = rngDe(v.id, 'livro70', 'editora', l.t), todos = capitulos70(v), caps = todos.filter(c => l.chaves[c.chave] && l.chaves[c.chave] !== 'fora');
  if (!r.chance(chanceDaEditora70(v))) {
    l.situacao = 'recusado'; l.resposta = r.pick(['“Escreve bem, mas não é o momento.” A carta tinha três linhas.', '“Gostamos muito, e não vamos publicar.”', '“Vidas comuns vendem pouco”, dizia a carta. Você sublinhou “comuns”.']);
    v.mente.felicidade = clamp(v.mente.felicidade - 3);
    escrever(v, { texto: `A editora devolveu “${l.titulo}”. ${l.resposta}`, relevancia: 'cotidiano', tema: 'escolha', tom: 'ruim' });
    return;
  }
  const forca = notoriedade70(v) / 100 + habilidade70(v, 'escrita') / 200;
  l.situacao = 'publicado'; l.t = v.t; e.rasc = undefined;
  l.exemplares = Math.round((600 + r.next() * 1800 + forca * 6000) / 50) * 50;
  const valor = Math.round(l.exemplares * 4 * economiaLocal(v.moradia.municipioId).custo / 10) * 10;
  v.financas.conta += valor; lancar(v, 'Direitos do seu livro', 'renda', valor);
  l.resposta = `${l.exemplares.toLocaleString('pt-BR')} exemplares vendidos. Vieram ${dinheiro(valor)}.`;
  v.mente.felicidade = clamp(v.mente.felicidade + 9);
  if (v.obra53?.perfil === 'escrita') v.obra53.feitos.push({ titulo: l.titulo, tipo: 'memorias', ano: anoDe(v.t), resultado: l.exemplares >= 3500 ? 'sucesso' : 'morno', texto: 'A própria vida, contada por quem viveu.' });
  escrever(v, { texto: `Publicou a própria história: “${l.titulo}”. ${l.resposta}`, relevancia: 'marco', tema: 'escolha', tom: 'bom' });
  lancarLivro(v, l, caps);
}

export function anoDoLivro70(v: Vida): void {
  const e = v.livro70;
  if (!e || v.morte) return;
  for (const l of e.livros) if (l.situacao === 'enviado' && v.t > l.t) resposta(v, e, l);
  // Alguém mais novo tira o livro da estante.
  const leitores = vinculosVivos(v).filter(x => !x.p.especie && !!x.p.nome && !x.vin.ruptura && (x.vin.parentesco === 'neto' || (x.vin.parentesco === 'filho' && idade(v) < 60)) && idadePessoa(v, x.p) >= 9 && idadePessoa(v, x.p) <= 25).map(x => x.p);
  const livro = e.livros.find(l => (l.situacao === 'familia' || l.situacao === 'publicado') && !l.leu && v.t - l.t >= 24) ?? (e.familia ?? []).find(l => !l.leu && l.li !== undefined);
  const r = rngDe(v.id, 'livro70', 'leitor', v.t);
  if (!livro || !leitores.length || !r.chance(0.18)) return;
  const p = r.pick(leitores), vin = v.vinculos[p.id], de = 'de' in livro ? livro.de : undefined;
  livro.leu = { nome: p.nome, t: v.t };
  vin.proximidade = clamp(vin.proximidade + 6); v.mente.felicidade = clamp(v.mente.felicidade + 4);
  lembrarCom(v, p.id, `Leu “${livro.titulo}”.`, 'descoberta', 2);
  const cap = r.pick(livro.caps);
  escrever(v, { texto: `${p.nome} achou “${livro.titulo}”${de ? `, o livro de ${de},` : ''} na estante e quis saber mais sobre “${cap?.titulo ?? 'o começo'}”.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [p.id] });
}

export const idadeNoLivro70 = (v: Vida, t: number): number => Math.max(0, idadeEm(v.eu.tNasc, t));

registrarExtra38(['livro70'], dispLivro70 as never, fazerLivro70 as never);
registrarGanchoDoAno39(anoDoLivro70);
