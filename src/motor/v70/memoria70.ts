/**
 * VIDA 70 · A MEMÓRIA QUE FALHA. Pode chegar na velhice, para você, para a parceria, para os pais ou os avós. É rara
 * antes dos 75, vem devagar e nunca toca a biografia: o que foi vivido continua escrito.
 *
 *   as fases     os primeiros sinais, alguns anos depois, mais adiante. O passo é fixado quando a história nasce.
 *   o que ajuda  o que a vida realmente tem (diário, cartas, objetos, tradições, música, gente): melhora o ano, não o curso.
 *   quem decide  você, enquanto dá. Depois, quem você deixou por escrito; sem isso, quem está mais perto. A tela diz.
 *
 * Estado: `v.memoria70` (opcional). Não é condição de saúde: nada aqui entra em `v.corpo.condicoes`. Desligada, para.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { amigos, escrever, filhos, idade, idadePessoa, irmaos, lembrarCom, parceiro, pets, vinculosVivos } from '../nucleo';
import { flex } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { GASTOS_DO_MES } from '../sistemas/dinheiro';
import { DIAS_DELA70, DIAS_SEUS70, type Dia70 } from './dadosMemoria70';

export interface Decidido70 { op: string; t: number; texto: string; /** Quem decidiu ('eu' ou a pessoa) e por quê, quando não foi você. */ por: string; porque?: string }
export interface CasoMemoria70 {
  id: string; desde: number; fase: 0 | 1 | 2; prox: number; passo: number;
  dec: Record<string, Decidido70>;
  dia?: { t: number; id: string; feito?: string };
  vistos: string[];
  ajudou?: { t: number; ids: string[]; texto: string };
}
export interface Memoria70 { desde: number; desligada?: boolean; casos: CasoMemoria70[]; escrito?: { t: number; quem?: string; casa?: 'ficar' | 'perto' | 'repouso' } }
export type OpMemoria70 =
  | { o: 'memoria70'; acao: 'ligar' }
  | { o: 'memoria70'; acao: 'desligar' }
  | { o: 'memoria70'; acao: 'decidir'; caso: string; chave: string; op: string }
  | { o: 'memoria70'; acao: 'ajudar'; caso: string; id: string }
  | { o: 'memoria70'; acao: 'dia'; caso: string; op: number };

export const FASES70 = ['Os primeiros sinais', 'Alguns anos depois', 'Mais adiante'] as const;
export const AJUDAS_NO_ANO70 = 3;
const ele = (p: Pessoa) => flex(p.genero, 'ele', 'ela', 'elu');
const adultoPerto = (v: Vida, p: Pessoa) => p.vivo && !p.especie && !!p.nome && idadePessoa(v, p) >= 18 && !!v.vinculos[p.id] && !v.vinculos[p.id].ruptura;

/** A chance de começar num ano, pela idade. */
export const chance70 = (i: number): number => (i < 65 ? 0 : i < 70 ? 0.003 : i < 75 ? 0.007 : i < 80 ? 0.015 : i < 85 ? 0.03 : i < 90 ? 0.06 : 0.1);

export const casos70 = (v: Vida): CasoMemoria70[] => (v.memoria70 && !v.memoria70.desligada ? v.memoria70.casos.filter(c => c.id === 'eu' || (v.pessoas[c.id]?.vivo && v.vinculos[c.id])) : []);
export const casoDe70 = (v: Vida, id: string): CasoMemoria70 | undefined => casos70(v).find(c => c.id === id);

/** Quem pode decidir por você: a parceria, os filhos, os irmãos e os amigos mais próximos. */
export function dePerto70(v: Vida): Pessoa[] {
  const par = parceiro(v)?.p, prox = (p: Pessoa) => v.vinculos[p.id]?.proximidade ?? 0;
  const lista = [...(par ? [par] : []), ...filhos(v).sort((a, b) => prox(b) - prox(a)), ...irmaos(v).sort((a, b) => prox(b) - prox(a)), ...amigos(v, 'amigo_proximo').sort((a, b) => prox(b) - prox(a))];
  return lista.filter((p, k) => adultoPerto(v, p) && !casoDe70(v, p.id) && lista.findIndex(x => x.id === p.id) === k);
}
/** Quem decide quando você já não decide, e por quê. */
export function quemDecide70(v: Vida): { p?: Pessoa; porque: string } {
  const perto = dePerto70(v), e = v.memoria70?.escrito, nomeada = e?.quem ? v.pessoas[e.quem] : undefined;
  if (nomeada && adultoPerto(v, nomeada) && !casoDe70(v, nomeada.id)) return { p: nomeada, porque: 'Você deixou isso por escrito.' };
  const mora = perto.find(p => v.vinculos[p.id].convivio.includes('casa')), p = mora ?? perto[0];
  const antes = nomeada ? `${nomeada.nome} já não pode. ` : '';
  if (p) return { p, porque: `${antes}${mora ? `${p.nome} mora com você` : `${p.nome} é quem está mais perto`}.` };
  return { porque: `${antes}Não havia ninguém da família por perto: quem decidiu foi o serviço de assistência da cidade.` };
}

/* ------------------------------------------------------------------ o que ajuda */

export interface Ajuda70 { id: string; nome: string; sobre: string; texto: string; com?: string }
export function ajudas70(v: Vida, c: CasoMemoria70): Ajuda70[] {
  const seu = c.id === 'eu', p = seu ? undefined : v.pessoas[c.id], out: Ajuda70[] = [], quem = p?.nome ?? 'você';
  const curto = (x: string) => (x.length > 90 ? `${x.slice(0, 88).trimEnd()}…` : x);
  const pag = v.cartas69?.diario ?? [];
  if (pag.length) { const x = rngDe(v.id, 'memoria70', 'pagina', v.t).pick(pag); out.push({ id: 'diario', nome: 'Ler o diário', sobre: `Uma página dos seus ${x.idade} anos`, texto: `“${curto(x.texto)}” ${seu ? 'A letra era sua, e o dia voltou inteiro.' : `${quem} ouviu e pediu a página seguinte.`}` }); }
  const carta = v.cartas69?.cartas.find(x => x.chegou && x.lida !== 'rasgar');
  if (carta && seu) out.push({ id: 'carta', nome: 'Reler uma carta', sobre: 'A que você escreveu para si', texto: `“${curto(carta.texto)}” Você leu em voz alta, até o fim.` });
  const rel = (v.reliquias69 ?? []).find(x => !x.com && x.vendida === undefined);
  if (rel) out.push({ id: 'objeto', nome: 'Segurar um objeto da família', sobre: rel.nome, texto: `${seu ? 'Você soube' : `${quem} soube`} de quem era antes de alguém dizer: ${rel.donos[0]?.nome ?? 'alguém da família'}.` });
  const tr = (v.tradicoes69 ?? []).find(x => x.fim === undefined);
  if (tr) out.push({ id: 'tradicao', nome: 'Repetir uma tradição', sobre: { domingo: 'O almoço de domingo', receita: 'A receita da família', foto: 'A foto de fim de ano', jogos: 'A noite de jogos' }[tr.id], texto: `As mãos ${seu ? '' : `de ${quem} `}sabiam o que fazer. O resto da mesa foi atrás.` });
  out.push({ id: 'musica', nome: 'Ouvir música antiga', sobre: 'Da juventude', texto: `Na segunda estrofe, ${seu ? 'você já estava' : `${quem} já estava`} cantando.` });
  const com = seu ? dePerto70(v)[0] : undefined;
  if (com) out.push({ id: 'gente', nome: `Passar a tarde com ${com.nome}`, sobre: 'Conversa sem pressa', com: com.id, texto: `${com.nome} contou uma história de vocês dois. Você completou o final.` });
  if (!seu) out.push({ id: 'gente', nome: `Passar a tarde com ${quem}`, sobre: 'Sem corrigir, sem pressa', com: c.id, texto: `Vocês não fizeram nada de especial. ${quem} pediu para você voltar.` });
  const livro = v.livro70?.livros.find(x => x.situacao === 'familia' || x.situacao === 'publicado') ?? v.livro70?.familia?.[0];
  if (livro?.caps.length) out.push({ id: 'livro', nome: 'Abrir o livro da família', sobre: livro.titulo, texto: `${seu ? 'Você leu' : `${quem} pediu`} “${livro.caps[0].titulo}” ${seu ? 'e soube o que vinha na página seguinte.' : 'e corrigiu uma data.'}` });
  const bicho = pets(v).find(x => x.vivo && v.vinculos[x.id]?.convivio.includes('casa'));
  if (bicho) out.push({ id: 'bicho', nome: `Ficar com ${bicho.nome}`, sobre: 'Quem não pergunta nada', texto: `${bicho.nome} deitou junto e ficou.` });
  return out;
}
export const ajudasFeitas70 = (v: Vida, c: CasoMemoria70): string[] => (c.ajudou?.t === v.t ? c.ajudou.ids : []);
/** Quantos rostos ficam na névoa na tela (só a exibição): menos com o que ajudou este ano. */
export const nevoa70 = (v: Vida, c: CasoMemoria70): number => (c.id === 'eu' ? Math.max(0, c.fase + 1 - ajudasFeitas70(v, c).length) : 0);
/** Quem está com você, de quem está mais perto a quem está mais longe (a névoa começa pelo fim). */
export const rostos70 = (v: Vida): Pessoa[] => vinculosVivos(v).filter(x => !x.p.especie && !!x.p.nome && !x.vin.ruptura).sort((a, b) => (b.vin.convivio.includes('casa') ? 100 : 0) + b.vin.proximidade - (a.vin.convivio.includes('casa') ? 100 : 0) - a.vin.proximidade).slice(0, 6).map(x => x.p);

/* ------------------------------------------------------------------ as decisões */

export interface OpcaoMem70 { id: string; rotulo: string; efeito: string; texto: string; h?: number; s?: number; prox?: number; com?: string }
export interface DecisaoMem70 { chave: string; titulo: string; sobre: string; ops: OpcaoMem70[] }

const temCarro = (v: Vida) => v.financas.bens.some(b => b.tipo === 'veiculo');

export function decisoes70(v: Vida, c: CasoMemoria70): DecisaoMem70[] {
  const out: DecisaoMem70[] = [];
  if (c.id === 'eu') {
    const perto = dePerto70(v), a = perto[0], e = v.memoria70?.escrito;
    if (a) out.push({ chave: 'contar', titulo: `Contar a ${a.nome}?`, sobre: 'Os esquecimentos ficaram frequentes', ops: [
      { id: 'contar', rotulo: 'Contar hoje', efeito: 'Laço +6, estresse −4', com: a.id, prox: 6, s: -4, texto: `${a.nome} ouviu até o fim e perguntou o que você queria fazer primeiro.` },
      { id: 'calar', rotulo: 'Guardar por enquanto', efeito: 'Estresse +4', s: 4, texto: 'Você guardou. Passou a anotar mais coisas.' }] });
    out.push({ chave: 'exames', titulo: 'Procurar um médico?', sobre: 'Pode haver explicação e pode haver cuidado', ops: [
      { id: 'ir', rotulo: 'Marcar a consulta', efeito: 'Estresse −3', s: -3, texto: 'A consulta foi longa. Você saiu sem uma data e com uma lista do que dá para organizar agora.' },
      { id: 'esperar', rotulo: 'Esperar mais um pouco', efeito: 'Estresse +2', s: 2, texto: 'Ficou para depois. O papel com o telefone está na porta da geladeira.' }] });
    if (perto.length && (!e?.quem || c.dec.quem)) out.push({ chave: 'quem', titulo: 'Quem decide se você não puder?', sobre: 'Fica por escrito, e vale', ops: perto.slice(0, 3).map(p => ({ id: p.id, rotulo: p.nome, efeito: 'Laço +4, estresse −2', com: p.id, prox: 4, s: -2, texto: `Ficou assinado: se um dia for preciso, quem decide é ${p.nome}.` })) });
    out.push({ chave: 'escrito', titulo: 'Onde você quer morar mais adiante?', sobre: 'Quem decidir por você vai ler isto', ops: [
      { id: 'ficar', rotulo: 'Na minha casa, com ajuda', efeito: 'Estresse −2; a ajuda custará por mês', s: -2, texto: 'Você escreveu: quero ficar em casa, com a janela aberta de manhã.' },
      { id: 'perto', rotulo: 'Perto da família', efeito: 'Estresse −2; a família cuida', s: -2, texto: 'Você escreveu: quero ouvir gente na cozinha.' },
      { id: 'repouso', rotulo: 'Numa casa de repouso boa', efeito: 'Estresse −2; custará por mês', s: -2, texto: 'Você escreveu: um lugar com jardim. E o nome de dois.' }] });
    if (c.fase >= 1) {
      if (temCarro(v)) out.push({ chave: 'dirigir', titulo: 'Parar de dirigir?', sobre: 'Na semana passada você passou do sinal', ops: [
        { id: 'parar', rotulo: 'Entregar a chave', efeito: 'Ânimo −3, estresse −3', h: -3, s: -3, texto: 'Você entregou a chave do carro e ficou com o chaveiro.' },
        { id: 'perto', rotulo: 'Só de dia e por perto', efeito: 'Estresse +3', s: 3, texto: 'Até a feira e de volta. Alguém vai no banco do lado.' }] });
      out.push({ chave: 'dinheiro', titulo: 'Quem cuida das contas?', sobre: 'Uma conta foi paga duas vezes', ops: [
        { id: 'junto', rotulo: a ? `Cuidar junto com ${a.nome}` : 'Pôr tudo no débito automático', efeito: a ? 'Laço +3, estresse −3' : 'Estresse −3', com: a?.id, prox: 3, s: -3, texto: a ? `Toda segunda-feira, você e ${a.nome} abrem o caderno das contas.` : 'As contas agora se pagam sozinhas. Você confere no fim do mês.' },
        { id: 'so', rotulo: 'Continuar como está', efeito: 'Ânimo +1, estresse +4', h: 1, s: 4, texto: 'Você comprou uma pasta para cada conta e escreveu “paga” bem grande.' }] });
    }
    return c.fase === 2 ? [] : out;
  }
  const p = v.pessoas[c.id], par = v.vinculos[c.id]?.parentesco;
  if (!p || idade(v) < 18 || par === 'avo') return [];
  const el = ele(p), junto = v.vinculos[c.id].convivio.includes('casa');
  out.push({ chave: 'contar', titulo: `Conversar com ${p.nome} sobre isso?`, sobre: `Talvez ${el} já tenha percebido`, ops: [
    { id: 'conversar', rotulo: 'Conversar com calma', efeito: 'Laço +5, estresse −2', com: p.id, prox: 5, s: -2, texto: `${p.nome} já sabia. “Eu estava esperando alguém dizer primeiro.”` },
    { id: 'esperar', rotulo: 'Esperar que fale', efeito: 'Estresse +3', s: 3, texto: `Você esperou. ${p.nome} também.` }] });
  out.push({ chave: 'exames', titulo: `Levar ${p.nome} ao médico?`, sobre: 'Para entender e se organizar', ops: [
    { id: 'ir', rotulo: 'Ir junto', efeito: 'Laço +4, estresse +1', com: p.id, prox: 4, s: 1, texto: `Você foi junto e anotou tudo. ${p.nome} respondeu às perguntas olhando para o médico, e não para você.` },
    { id: 'respeitar', rotulo: `Respeitar: ${el} não quer ir`, efeito: 'Laço +2, estresse +2', com: p.id, prox: 2, s: 2, texto: `${p.nome} disse que não queria ir este ano. Ficou combinado perguntar de novo.` }] });
  if (c.fase >= 1) {
    out.push({ chave: 'dirigir', titulo: `${p.nome} ainda sai só?`, sobre: 'De ônibus, de carro, a pé', ops: [
      { id: 'junto', rotulo: 'Combinar companhia', efeito: 'Laço +3, estresse +2', com: p.id, prox: 3, s: 2, texto: `Ficou uma escala na geladeira. ${p.nome} escolheu os dias.` },
      { id: 'bilhete', rotulo: 'Um cartão no bolso, com o telefone', efeito: 'Laço +2, estresse +3', com: p.id, prox: 2, s: 3, texto: `${p.nome} achou exagero e guardou o cartão no bolso de cima.` }] });
    out.push({ chave: 'dinheiro', titulo: `E as contas de ${p.nome}?`, sobre: 'Uma venceu, outra foi paga duas vezes', ops: [
      { id: 'junto', rotulo: 'Fazer juntos, todo mês', efeito: 'Laço +4, estresse +2', com: p.id, prox: 4, s: 2, texto: `${p.nome} assina, você confere. Continua sendo o dinheiro de ${p.nome}.` },
      { id: 'assumir', rotulo: 'Assumir as contas', efeito: 'Laço −3, estresse −1', com: p.id, prox: -3, s: -1, texto: `Você levou a pasta. ${p.nome} ficou olhando a gaveta vazia.` }] });
    if (!v.fatos[`paga_cuidadora_${c.id}`] && !v.fatos[`casa_repouso_${c.id}`]) out.push({ chave: 'cuida', titulo: `Quem fica com ${p.nome} durante o dia?`, sobre: `${el.charAt(0).toUpperCase() + el.slice(1)} não deve ficar só`, ops: [
      { id: 'familia', rotulo: junto ? 'Você e a família, em casa' : 'A família, em escala', efeito: 'Laço +5; estresse +5 por ano', com: p.id, prox: 5, s: 5, texto: `Cada um ficou com um pedaço da semana. O seu tem café com ${p.nome}.` },
      { id: 'cuidadora', rotulo: 'Pagar uma cuidadora', efeito: 'Entra nas contas do mês; laço +2', com: p.id, prox: 2, s: -2, texto: `Ela chega às oito. ${p.nome} reclamou uma semana e depois passou a esperar na porta.` },
      ...(par === 'mae' || par === 'pai' ? [{ id: 'repouso', rotulo: 'Uma casa de repouso', efeito: 'Entra nas contas do mês; laço −2', com: p.id, prox: -2, s: -2, texto: `${p.nome} escolheu o quarto da janela. Você pendurou as fotos na altura dos olhos.` }] : [])] });
  }
  return out;
}
/** As que ainda esperam você. */
export const abertas70 = (v: Vida, c: CasoMemoria70): DecisaoMem70[] => decisoes70(v, c).filter(d => !c.dec[d.chave]);

/** O que ficou decidido, na ordem, com quem decidiu e por quê. */
export const decididas70 = (v: Vida, c: CasoMemoria70): (Decidido70 & { chave: string; nome: string })[] => Object.entries(c.dec)
  .map(([chave, d]) => ({ chave, ...d, nome: d.por === 'eu' ? 'Você' : v.pessoas[d.por]?.nome ?? 'O serviço de assistência' })).sort((a, b) => a.t - b.t);

/* ------------------------------------------------------------------ os dias */

export function frase70M(v: Vida, c: CasoMemoria70, texto: string): string {
  const p = c.id === 'eu' ? dePerto70(v)[0] : v.pessoas[c.id];
  const t = texto.replace(/\{p\}/g, p?.nome ?? 'alguém').replace(/\{ele\}/g, p ? ele(p) : 'a pessoa').replace(/\{o\}/g, flex(p?.genero ?? 'nao_binario', 'o', 'a', 'e'));
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const listaDe = (c: CasoMemoria70) => (c.id === 'eu' ? DIAS_SEUS70 : DIAS_DELA70);
export const diaDe70 = (v: Vida, c: CasoMemoria70): Dia70 | undefined => (c.dia?.t === v.t ? listaDe(c).find(d => d.id === c.dia!.id) : undefined);

function novoDia(v: Vida, c: CasoMemoria70): void {
  const serve = listaDe(c).filter(d => d.fase <= c.fase && d.fase >= c.fase - 1), livres = serve.filter(d => !c.vistos.includes(d.id));
  // Com ajuda no ano que passou, o dia bom vem mais.
  const ajuda = c.ajudou && v.t - c.ajudou.t <= 12 ? c.ajudou.ids.length : 0;
  const d = rngDe(v.id, 'memoria70', 'dia', c.id, v.t).weighted(livres.length ? livres : serve, x => (x.bom ? 1 + ajuda : 1));
  if (!d) return;
  c.dia = { t: v.t, id: d.id }; c.vistos = [...c.vistos.filter(x => x !== d.id), d.id];
}

/* ------------------------------------------------------------------ as ações */

export function dispMemoria70(v: Vida, op: OpMemoria70): Veredito {
  if (op.acao === 'ligar') return v.memoria70?.desligada ? PERMITIDO : bloqueio('incompativel', 'Já está ligada.');
  if (op.acao === 'desligar') return v.memoria70?.desligada ? bloqueio('incompativel', 'Já está desligada.') : PERMITIDO;
  const c = casoDe70(v, op.caso);
  if (!c) return bloqueio('impossivel', 'Isso já passou.');
  if (op.acao === 'decidir') {
    if (c.dec[op.chave]) return bloqueio('incompativel', 'Isso já foi decidido.');
    return decisoes70(v, c).find(d => d.chave === op.chave)?.ops.some(o => o.id === op.op) ? PERMITIDO : bloqueio('impossivel', 'Essa decisão já não é possível.');
  }
  if (op.acao === 'ajudar') {
    const f = ajudasFeitas70(v, c);
    if (f.includes(op.id)) return bloqueio('incompativel', 'Já ajudou este ano.');
    if (f.length >= AJUDAS_NO_ANO70) return bloqueio('incompativel', 'Por este ano, está bom. O descanso também ajuda.');
    return ajudas70(v, c).some(a => a.id === op.id) ? PERMITIDO : bloqueio('impossivel', 'Isso não está por perto.');
  }
  const d = diaDe70(v, c);
  return !d || !d.ops[op.op] ? bloqueio('impossivel', 'Hoje, não.') : c.dia!.feito ? bloqueio('incompativel', 'Esse dia já passou.') : PERMITIDO;
}

const mente = (v: Vida, h = 0, s = 0) => { v.mente.felicidade = clamp(v.mente.felicidade + h); v.mente.estresse = clamp(v.mente.estresse + s); };
const laco = (v: Vida, id: string | undefined, n = 0) => { const x = id ? v.vinculos[id] : undefined; if (x && n) { x.proximidade = clamp(x.proximidade + n); x.tUltimoContato = v.t; } };

/** Para tudo o que estava em curso. A biografia fica como está; o cuidado que já era pago também para. */
function parar(v: Vida, e: Memoria70): void {
  for (const c of e.casos) if (c.id !== 'eu') { const d = c.dec.cuida; if (d?.op === 'cuidadora') delete v.fatos[`paga_cuidadora_${c.id}`]; if (d?.op === 'repouso') delete v.fatos[`casa_repouso_${c.id}`]; }
  e.casos = []; e.escrito = undefined;
}

export function fazerMemoria70(v: Vida, op: OpMemoria70): string {
  const e = (v.memoria70 ??= { desde: v.t, casos: [] });
  if (op.acao === 'ligar') { e.desligada = undefined; return ''; }
  if (op.acao === 'desligar') { parar(v, e); e.desligada = true; return ''; }
  const c = casoDe70(v, op.caso)!;
  if (op.acao === 'decidir') {
    const o = decisoes70(v, c).find(d => d.chave === op.chave)!.ops.find(x => x.id === op.op)!;
    c.dec[op.chave] = { op: op.op, t: v.t, texto: o.texto, por: 'eu' };
    mente(v, o.h, o.s); laco(v, o.com, o.prox);
    if (op.chave === 'quem') e.escrito = { ...e.escrito, t: v.t, quem: op.op };
    if (op.chave === 'escrito') e.escrito = { ...e.escrito, t: v.t, casa: op.op as 'ficar' };
    if (op.chave === 'cuida' && op.op === 'cuidadora') v.fatos[`paga_cuidadora_${c.id}`] = v.t;
    if (op.chave === 'cuida' && op.op === 'repouso') v.fatos[`casa_repouso_${c.id}`] = v.t;
    if (o.com && (op.chave === 'contar' || op.chave === 'cuida') && op.op !== 'esperar') lembrarCom(v, o.com, c.id === 'eu' ? 'Contou o que estava acontecendo com a memória.' : 'Você ficou por perto quando a memória começou a falhar.', 'apoio', 3);
    if (['contar', 'cuida', 'quem', 'dirigir'].includes(op.chave)) escrever(v, { texto: o.texto, relevancia: 'biografia', tema: c.id === 'eu' ? 'saude' : 'familia', tom: 'neutro', escolha: true, ...(o.com ? { pessoas: [o.com] } : {}) });
    return o.texto;
  }
  if (op.acao === 'ajudar') {
    const a = ajudas70(v, c).find(x => x.id === op.id)!, ids = ajudasFeitas70(v, c);
    c.ajudou = { t: v.t, ids: [...ids, op.id], texto: a.texto };
    mente(v, 2, -2); laco(v, a.com ?? (c.id === 'eu' ? undefined : c.id), 3);
    return a.texto;
  }
  const [, , texto, h, s, pr] = diaDe70(v, c)!.ops[op.op];
  mente(v, h, s); laco(v, c.id === 'eu' ? dePerto70(v)[0]?.id : c.id, pr);
  return (c.dia!.feito = frase70M(v, c, texto));
}

/* ------------------------------------------------------------------ o ano */

function comecar(v: Vida, e: Memoria70, id: string): void {
  const r = rngDe(v.id, 'memoria70', 'caso', id), passo = r.int(2, 4) * 12;
  const c: CasoMemoria70 = { id, desde: v.t, fase: 0, passo, prox: v.t + passo, dec: {}, vistos: [] };
  e.casos.push(c); novoDia(v, c);
  const p = v.pessoas[id];
  escrever(v, { texto: id === 'eu' ? 'Alguns nomes começaram a demorar para vir.' : `${p.nome} começou a esquecer coisas pequenas: a chave, o dia, o fim da frase.`, relevancia: 'biografia', tema: id === 'eu' ? 'saude' : 'familia', tom: 'neutro', ...(p ? { pessoas: [id] } : {}) });
}

/** Mais adiante, outra pessoa decide: o que você escreveu vale. */
function decidemPorVoce(v: Vida, e: Memoria70, c: CasoMemoria70): void {
  if (c.dec.casa) return;
  const q = quemDecide70(v), por = q.p?.id ?? 'assistencia', nome = q.p?.nome ?? 'O serviço de assistência';
  if (temCarro(v) && c.dec.dirigir?.op !== 'parar') c.dec.dirigir = { op: 'parar', t: v.t, texto: `${nome} guardou a chave do carro.`, por, porque: q.porque };
  if (c.dec.dinheiro?.op !== 'junto') c.dec.dinheiro = { op: 'junto', t: v.t, texto: `${nome} passou a cuidar das contas, com o seu nome em cada uma.`, por, porque: q.porque };
  const quis = e.escrito?.casa, folga = v.financas.conta > 60000;
  const op = quis === 'ficar' && !folga && q.p ? 'perto' : quis === 'perto' && !q.p ? 'repouso' : quis ?? (q.p ? 'perto' : 'repouso');
  const texto = op === 'ficar' ? 'Você ficou em casa, com alguém para ajudar durante o dia.' : op === 'perto' ? `${nome} organizou os dias para nunca faltar gente por perto.` : 'Você foi para uma casa de repouso com jardim. As suas fotos foram junto.';
  const porque = quis === op ? 'Você tinha escrito que queria assim.' : quis ? `${q.porque} O que você tinha escrito não coube: ${quis === 'ficar' ? 'o dinheiro não dava para a ajuda em casa' : 'não havia quem ficasse por perto'}.` : `${q.porque} Não havia nada escrito sobre isso.`;
  c.dec.casa = { op, t: v.t, texto, por, porque };
  if (q.p) lembrarCom(v, q.p.id, 'Passou a decidir por você quando a memória falhou.', 'apoio', 3);
  escrever(v, { texto: `${texto} ${porque}`, relevancia: 'marco', tema: 'saude', tom: 'neutro', ...(q.p ? { pessoas: [q.p.id] } : {}) });
}

export function anoDaMemoria70(v: Vida): void {
  if (v.morte || v.memoria70?.desligada) return;
  const e0 = v.memoria70;
  if (e0) {
    e0.casos = e0.casos.filter(c => c.id === 'eu' || (v.pessoas[c.id]?.vivo && v.vinculos[c.id]));
    for (const c of e0.casos) {
      if (c.dia && c.dia.t < v.t && !c.dia.feito) { const d = listaDe(c).find(x => x.id === c.dia!.id); if (d) escrever(v, { texto: `${frase70M(v, c, d.t)}. ${frase70M(v, c, d.ops[1][2])}`, relevancia: 'cotidiano', tema: c.id === 'eu' ? 'saude' : 'familia', tom: 'neutro', ...(c.id === 'eu' ? {} : { pessoas: [c.id] }) }); }
      if (c.fase < 2 && v.t >= c.prox) {
        c.fase = (c.fase + 1) as 1 | 2; c.prox = v.t + c.passo;
        const nome = v.pessoas[c.id]?.nome;
        escrever(v, { texto: c.id === 'eu' ? (c.fase === 1 ? 'As manhãs ficaram mais claras que as tardes.' : 'Há dias em que os rostos chegam antes dos nomes.') : (c.fase === 1 ? `${nome} passou a precisar de companhia para sair.` : `${nome} nem sempre lembra os nomes. Lembra as músicas.`), relevancia: 'biografia', tema: c.id === 'eu' ? 'saude' : 'familia', tom: 'neutro', ...(nome ? { pessoas: [c.id] } : {}) });
      }
      if (c.id === 'eu' && c.fase === 2) decidemPorVoce(v, e0, c);
      const cu = c.dec.cuida;
      if (cu?.op === 'familia' && c.id !== 'eu') { mente(v, 0, 5); laco(v, c.id, 2); }
      novoDia(v, c);
    }
  }
  if ((e0?.casos.length ?? 0) >= 2 || e0?.casos.some(c => v.t - c.desde < 36)) return;
  const r = rngDe(v.id, 'memoria70', v.t), ja = new Set(e0?.casos.map(c => c.id)), par = parceiro(v)?.p;
  const alvos: { id: string; i: number }[] = [{ id: 'eu', i: idade(v) }];
  for (const { p, vin } of vinculosVivos(v)) {
    if (p.especie || !p.nome || vin.ruptura) continue;
    const perto = p.id === par?.id || vin.parentesco === 'mae' || vin.parentesco === 'pai' || (vin.parentesco === 'avo' && vin.proximidade >= 40);
    if (perto && idade(v) >= 6) alvos.push({ id: p.id, i: idadePessoa(v, p) });
  }
  for (const a of alvos.sort((x, y) => (x.id < y.id ? -1 : 1))) if (r.chance(chance70(a.i)) && !ja.has(a.id)) { comecar(v, (v.memoria70 ??= { desde: v.t, casos: [] }), a.id); return; }
}

registrarExtra38(['memoria70'], dispMemoria70 as never, fazerMemoria70 as never);
registrarGanchoDoAno39(anoDaMemoria70);
// O cuidado com você, quando outra pessoa decide: entra nas contas do mês.
GASTOS_DO_MES.push((v, k) => {
  const op = casoDe70(v, 'eu')?.dec.casa?.op;
  return op === 'ficar' ? [{ rotulo: 'Ajuda em casa', valor: 2800 * k, grupo: 'outros' as const }] : op === 'repouso' ? [{ rotulo: 'Casa de repouso', valor: 1900 * k, grupo: 'outros' as const }] : [];
});
// Só o que pede resposta de verdade: a primeira conversa e quem cuida.
ESPERAS58.push(v => {
  for (const c of casos70(v)) { const d = abertas70(v, c).find(x => x.chave === 'contar' || x.chave === 'cuida' || x.chave === 'quem'); if (d) return { id: `memoria70:${c.id}:${d.chave}`, titulo: d.titulo, onde: c.id === 'eu' ? 'Eu › Saúde' : `Pessoas › ${v.pessoas[c.id].nome}` }; }
  return undefined;
});
