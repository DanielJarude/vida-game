/**
 * VIDA 70 · O ÁLBUM DA FAMÍLIA: a árvore, o que passou de mão e as fotos. Só LEITURA: tudo sai do que a vida já guarda
 * (os vínculos, `linhagem.geracoes`, relíquias, tradições, cartas, a biografia). O que não foi registrado não aparece:
 * gerações de antes da 70, sem `familia`, mostram só quem viveu.
 */
import type { Genero, ParenteDaGeracao70, Pessoa, Vida, Visual } from '../tipos';
import { idadeEm, anoDe } from '../tempo';
import { emAnos, flex, listaNatural, rotuloParentesco } from '../texto';
import { linhaDoGemeo70 } from '../sistemas/gemeos70base';
import { nomeDaTradicao69 } from '../v69/tradicoes69';

export interface NoDoAlbum70 {
  id: string; nome: string; curto: string; genero: Genero; tNasc: number; tMorte?: number; visual?: Visual;
  /** 0 a sua geração; para cima, negativos. */
  nivel: number;
  genitores: string[];
  rotulo: string; linha: string;
  /** Existe na vida de agora: dá para abrir a página. */
  abre: boolean;
}
export interface NivelDoAlbum70 { nivel: number; titulo: string; gente: NoDoAlbum70[] }

const NIVEL: Record<string, number> = { avo: -2, mae: -1, pai: -1, madrasta: -1, padrasto: -1, tio: -1, sogro: -1, irmao: 0, meio_irmao: 0, primo: 0, cunhado: 0, filho: 1, enteado: 1, genro: 1, sobrinho: 1, neto: 2, bisneto: 3 };
const TITULO: Record<number, string> = { [-3]: 'Bisavós', [-2]: 'Avós', [-1]: 'Pais e tios', 0: 'Você e os seus', 1: 'Filhos e sobrinhos', 2: 'Netos', 3: 'Bisnetos' };
const IDADES70 = [2, 9, 18, 35, 60, 80];
const curta = (x: string, n = 130) => (x.length <= n ? x : `${x.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);
const anos = (n: { tNasc: number; tMorte?: number }) => (n.tMorte !== undefined ? `${anoDe(n.tNasc)} a ${anoDe(n.tMorte)}` : `nasc. ${anoDe(n.tNasc)}`);
export const datasDoNo70 = anos;

/** Uma linha sobre alguém que está na vida: o que ela guarda de mais marcante, ou o que faz. */
function linhaDaPessoa(v: Vida, p: Pessoa): string {
  const partes: string[] = [];
  const rel = (v.reliquias69 ?? []).find(x => x.com === p.id);
  const trad = (v.tradicoes69 ?? []).find(x => x.fim === undefined && x.dona === p.id);
  const gem = linhaDoGemeo70(v, p);
  if (gem) partes.push(gem);
  if (trad) partes.push(`Cuida da tradição da família: ${nomeDaTradicao69(trad)}.`);
  if (rel) partes.push(`Ficou com ${rel.nome} da família.`);
  if (partes.length < 2) {
    const marco = [...(v.vinculos[p.id]?.historia ?? [])].filter(m => (m.peso ?? 0) >= 2 && m.tipo !== 'inicio').sort((a, b) => (b.peso ?? 0) - (a.peso ?? 0) || b.t - a.t)[0];
    if (marco) partes.push(`${anoDe(marco.t)}: ${marco.texto}`);
  }
  if (!partes.length && p.ocupacao && p.vivo) partes.push(p.ocupacao === 'estudante' ? 'Está na escola.' : /^aposentad/.test(p.ocupacao) ? 'Já se aposentou.' : `${p.ocupacao.charAt(0).toUpperCase()}${p.ocupacao.slice(1)}.`);
  return partes.length ? curta(partes.join(' ')) : p.vivo ? '' : `Morreu aos ${idadeEm(p.tNasc, p.tMorte ?? v.t)}.`;
}
/** Quem deu a vida só entra depois do encontro (e uma adoção que a casa esconde não aparece aqui). */
const biologicosConhecidos = (v: Vida): string[] => (v.origem70?.achados ?? []).filter(a => a.papel === 'mae' && (a.modo === 'contato' || a.modo === 'perto' || a.modo === 'morte')).map(a => a.id);

export function arvore70(v: Vida): NivelDoAlbum70[] {
  const nos = new Map<string, NoDoAlbum70>(), euAntigo = v.eu.semente;
  const idDe = (x: string) => (x === euAntigo ? 'eu' : x);
  const bio = biologicosConhecidos(v).filter(id => v.pessoas[id]);
  const meusPais = Object.values(v.vinculos).filter(x => (x.parentesco === 'mae' || x.parentesco === 'pai') && v.pessoas[x.pessoaId]).map(x => x.pessoaId);
  nos.set('eu', { id: 'eu', nome: `${v.eu.nome} ${v.eu.sobrenome}`.trim(), curto: v.eu.nome, genero: v.eu.genero, tNasc: v.eu.tNasc, ...(v.morte ? { tMorte: v.morte.t } : {}), visual: v.eu.visual, nivel: 0, genitores: [...meusPais, ...bio], rotulo: 'você', linha: 'É por você que este álbum continua.', abre: false });
  const daVida = (p: Pessoa, nivel: number, rotulo: string) => {
    if (nos.has(p.id) || p.especie || !p.nome) return;
    nos.set(p.id, { id: p.id, nome: `${p.nome} ${p.sobrenome}`.trim(), curto: p.nome, genero: p.genero, tNasc: p.tNasc, ...(p.vivo ? {} : { tMorte: p.tMorte ?? v.t }), visual: p.visual, nivel, genitores: (p.genitores ?? []).map(idDe), rotulo, linha: linhaDaPessoa(v, p), abre: !!v.vinculos[p.id] });
  };
  for (const vin of Object.values(v.vinculos)) {
    const p = v.pessoas[vin.pessoaId], e = vin.romance?.estagio;
    if (!p) continue;
    if (vin.parentesco && NIVEL[vin.parentesco] !== undefined) daVida(p, NIVEL[vin.parentesco], rotuloParentesco(p, vin.parentesco));
    else if (e && !vin.romance!.secreto && (['casamento', 'morando_junto', 'noivado'].includes(e) || vin.romance!.fim === 'morte')) daVida(p, 0, flex(p.genero, 'seu par', 'seu par', 'seu par'));
  }
  for (const id of bio) daVida(v.pessoas[id], -1, 'mãe biológica');
  // As vidas de antes, da mais recente para a mais antiga: quem viveu e a família que ficou registrada no fim.
  const gs = v.linhagem?.geracoes ?? [];
  let nivel = 0;
  for (let k = gs.length - 1; k >= 0; k--) {
    const g = gs[k], laco = g.sucessor?.laco ?? '';
    const daVidaDeHoje = v.vinculos[g.pessoaId]?.parentesco;
    nivel = daVidaDeHoje && NIVEL[daVidaDeHoje] !== undefined ? NIVEL[daVidaDeHoje] : nivel - (/^bisnet/.test(laco) ? 3 : /^net/.test(laco) ? 2 : /^(filh|enteid|enteade|sobrinh)/.test(laco) || !laco ? 1 : 0);
    const ja = nos.get(g.pessoaId), linha = curta(g.resumo[0] ?? g.trajetorias[0]?.titulo ?? `Viveu até os ${idadeEm(g.tNasc, g.tMorte)}.`);
    if (ja) { ja.linha = linha; ja.tMorte ??= g.tMorte; }
    else nos.set(g.pessoaId, { id: g.pessoaId, nome: `${g.nome} ${g.sobrenome}`.trim(), curto: g.nome, genero: g.genero, tNasc: g.tNasc, tMorte: g.tMorte, visual: g.visual, nivel, genitores: (g.familia ?? []).filter(x => x.nivel === -1).map(x => x.id), rotulo: 'de antes de você', linha, abre: false });
    for (const f of Array.isArray(g.familia) ? g.familia : []) doRegistro(nos, f, nivel, idDe, g.nome);
  }
  const niveis = [...new Set([...nos.values()].map(n => n.nivel))].sort((a, b) => a - b);
  return niveis.map(n => ({ nivel: n, titulo: TITULO[n] ?? (n < 0 ? 'Quem veio antes' : 'Quem veio depois'), gente: [...nos.values()].filter(x => x.nivel === n).sort((a, b) => (a.id === 'eu' ? -1 : b.id === 'eu' ? 1 : a.tNasc - b.tNasc)) }));
}
function doRegistro(nos: Map<string, NoDoAlbum70>, f: ParenteDaGeracao70, base: number, idDe: (x: string) => string, deQuem: string): void {
  if (!f || typeof f.id !== 'string' || typeof f.nome !== 'string' || nos.has(idDe(f.id))) return;
  nos.set(f.id, { id: f.id, nome: f.nome, curto: f.nome.split(' ')[0], genero: f.genero, tNasc: f.tNasc, ...(f.tMorte !== undefined ? { tMorte: f.tMorte } : {}), ...(f.visual ? { visual: f.visual } : {}), nivel: base + (f.nivel ?? 0), genitores: (f.genitores ?? []).map(idDe), rotulo: 'da família', linha: `Da família de ${deQuem}.`, abre: false });
}
/** Quem vem antes e depois de alguém, por sangue ou criação (com a própria pessoa). */
export function linhagemDe70(niveis: NivelDoAlbum70[], id: string): Set<string> {
  const todos = new Map(niveis.flatMap(n => n.gente).map(n => [n.id, n])), out = new Set([id]);
  const sobe = (x: string) => { for (const p of todos.get(x)?.genitores ?? []) if (todos.has(p) && !out.has(p)) { out.add(p); sobe(p); } };
  const desce = (x: string) => { for (const n of todos.values()) if (n.genitores.includes(x) && !out.has(n.id)) { out.add(n.id); desce(n.id); } };
  sobe(id); desce(id);
  return out;
}
/** A idade de agora (ou a do fim) e as idades por onde já passou. */
export const idadeDoNo70 = (v: Vida, n: NoDoAlbum70) => Math.max(0, idadeEm(n.tNasc, n.tMorte ?? v.t));
export const idadesDoNo70 = (v: Vida, n: NoDoAlbum70): number[] => { const fim = idadeDoNo70(v, n); return [...IDADES70.filter(i => i < fim), fim]; };

/* ------------------------------------------------------------------ O que passou de mão */
export interface Passou70 { id: string; titulo: string; texto: string }
export function oQuePassou70(v: Vida): Passou70[] {
  const out: Passou70[] = [];
  for (const x of v.reliquias69 ?? []) {
    const antes = x.donos.map(d => d.nome), com = x.com ? v.pessoas[x.com]?.nome : undefined;
    out.push({ id: `r:${x.id}`, titulo: x.nome.charAt(0).toUpperCase() + x.nome.slice(1), texto: `${antes.length ? `Foi de ${listaNatural(antes)}. ` : ''}${x.vendida !== undefined ? 'Já não está na família: foi à venda.' : com ? `Hoje está com ${com}.` : 'Hoje está com você.'}` });
  }
  for (const t of v.tradicoes69 ?? []) {
    const nome = nomeDaTradicao69(t), sabem = t.sabem.map(id => (id === 'eu' ? 'você' : v.pessoas[id]?.nome)).filter((x): x is string => !!x);
    out.push({ id: `t:${t.id}:${t.desde}`, titulo: nome.charAt(0).toUpperCase() + nome.slice(1), texto: `Começou em ${anoDe(t.desde)}${t.de ? `, com ${t.de}` : ''}.${t.geracoes > 1 ? ` Já passou por ${t.geracoes} gerações.` : ''}${t.fim !== undefined ? ` Acabou em ${anoDe(t.fim)}.` : sabem.length ? ` Sabe fazer: ${listaNatural(sabem)}.` : ''}` });
  }
  for (const [k, c] of (v.cartas69?.legado ?? []).entries()) {
    const n = c.cartas.length, m = c.paginas.length;
    out.push({ id: `c:${k}`, titulo: `Os papéis de ${c.de}`, texto: [n ? `${n} ${n === 1 ? 'carta que ficou fechada' : 'cartas que ficaram fechadas'}` : '', m ? `${m} ${m === 1 ? 'página' : 'páginas'} do diário` : ''].filter(Boolean).join(' e ') + '.' });
  }
  return out;
}

/* ------------------------------------------------------------------ As fotos */
export interface RostoDaFoto70 { id: string; nome: string; visual: Visual; genero: Genero; idade: number }
export interface Foto70 { id: string; t: number; cena: 'casamento' | 'bebe' | 'viagem' | 'festa'; legenda: string; rostos: RostoDaFoto70[] }
export const LIMITE_FOTOS70 = 24;
export function fotos70(v: Vida): Foto70[] {
  const eu = (t: number): RostoDaFoto70 => ({ id: 'eu', nome: v.eu.nome, visual: v.eu.visual, genero: v.eu.genero, idade: Math.max(0, idadeEm(v.eu.tNasc, t)) });
  const rosto = (id: string | undefined, t: number): RostoDaFoto70[] => { const p = id ? v.pessoas[id] : undefined; return p && !p.especie && p.nome && p.visual && t >= p.tNasc && (p.vivo || (p.tMorte ?? t) >= t) ? [{ id: p.id, nome: p.nome, visual: p.visual, genero: p.genero, idade: Math.max(0, idadeEm(p.tNasc, t)) }] : []; };
  const out: Foto70[] = [], nascidos = new Set<string>();
  for (const e of v.biografia) {
    const tipo = e.evento?.tipo, id = e.evento?.pessoaId ?? e.pessoas?.[0];
    if (tipo === 'casamento' || tipo === 'uniao') { const r = rosto(id, e.t); if (r.length) out.push({ id: `f:${e.id}`, t: e.t, cena: 'casamento', legenda: tipo === 'casamento' ? 'O casamento' : 'A casa nova', rostos: [eu(e.t), ...r] }); }
    else if (tipo === 'filho_nasceu' || tipo === 'neto_nasceu' || tipo === 'virou_avo' || tipo === 'virou_bisavo') {
      const bebe = id ? v.pessoas[id] : undefined;
      if (!bebe?.nome || nascidos.has(bebe.id)) continue;
      const outro = bebe.gemeoDe ? v.pessoas[bebe.gemeoDe] : undefined;
      nascidos.add(bebe.id); if (outro) nascidos.add(outro.id);
      const bebes = [...rosto(bebe.id, bebe.tNasc), ...(outro?.nome ? rosto(outro.id, bebe.tNasc) : [])].map(x => ({ ...x, idade: 0 }));
      out.push({ id: `f:${e.id}`, t: bebe.tNasc, cena: 'bebe', legenda: `${listaNatural(bebes.map(b => b.nome))}, no dia em que ${bebes.length > 1 ? 'nasceram' : 'nasceu'}`, rostos: [eu(bebe.tNasc), ...bebes] });
    }
  }
  for (const [k, x] of (v.viagens14?.registro ?? []).entries()) {
    const par = Object.values(v.vinculos).find(y => y.romance?.estagio === 'casamento' && y.romance.tEstagio <= x.t && v.pessoas[y.pessoaId]?.vivo);
    out.push({ id: `v:${k}`, t: x.t, cena: 'viagem', legenda: x.destino, rostos: [eu(x.t), ...(x.via === 'lua_de_mel' ? rosto(par?.pessoaId, x.t) : [])] });
  }
  // As festas que você organizou (outra frente grava): lidas com tolerância.
  const passadas = (v.festa70 as { passadas?: unknown } | undefined)?.passadas;
  for (const [k, x] of (Array.isArray(passadas) ? passadas : []).entries()) {
    if (!x || typeof x.t !== 'number') continue;
    out.push({ id: `p:${k}`, t: x.t, cena: 'festa', legenda: typeof x.motivo === 'string' && x.motivo ? x.motivo.charAt(0).toUpperCase() + x.motivo.slice(1) : 'A festa', rostos: [eu(x.t), ...(Array.isArray(x.pessoas) ? x.pessoas : []).flatMap((id: unknown) => (typeof id === 'string' ? rosto(id, x.t) : [])).slice(0, 3)] });
  }
  // Cabem 24: casamentos, nascimentos e festas ficam; das viagens, as mais recentes.
  const peso = (f: Foto70) => (f.cena === 'viagem' ? 1 : 0);
  return out.sort((a, b) => peso(a) - peso(b) || b.t - a.t).slice(0, LIMITE_FOTOS70).sort((a, b) => b.t - a.t);
}
export const quandoFoiAFoto70 = (f: Foto70): string => { const i = f.rostos[0]?.idade ?? 0; return `${anoDe(f.t)}, você com ${emAnos(i)}`; };
