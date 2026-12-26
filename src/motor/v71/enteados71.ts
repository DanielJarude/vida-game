/**
 * VIDA 71 · OS ENTEADOS. Quem você começa a namorar pode já ter filhos: você fica sabendo no namoro, e eles entram na sua
 * casa quando vocês passam a morar juntos (é o primeiro `enteado` que o jogo cria). A criança tem as próprias noites entre
 * a sua casa e a do outro genitor dela. No fim da relação vai embora com quem a trouxe (`sistemas/romance`).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, parceiro } from '../nucleo';
import { anoDe } from '../tempo';
import { flex, listaNatural } from '../texto';
import { municipio } from '../dados/lugares';
import { sortearNome } from '../dados/nomes';
import { celularNaEpoca } from '../eras/base/contexto';
import { criarPessoa, vincular } from '../pessoas';
import { garantirVida } from '../sistemas/filhos';
import { ancestralidadeDe, geneticaDe } from '../sistemas/identidade';
import { filhosEmComum } from '../sistemas/vinculos';
import { visualHerdado } from '../pessoas';
import { gastar70, humor70, laco70, preco70 } from '../v70/efeitos70';
import { casasDe71, dizer71, type CasoNaTela71 } from './casasBase71';
import type { Casas71, E71, FilhoDoPar71 } from './casasTipos71';
import { SITUACOES_DO_ENTEADO71 } from './dados/casasCasos71';
import { retrato71, sortear71 } from './retrato71';

const JUNTOS = ['morando_junto', 'casamento'];
/** Quem tem filhos de antes: decidido uma vez por pessoa, pela idade e pela época. Relação antiga não ganha filho do nada. */
function descobrir(v: Vida, par: Pessoa, r: Rng): FilhoDoPar71[] {
  const rom = v.vinculos[par.id].romance!, i = idadePessoa(v, par), ano = anoDe(v.t);
  const outroVivo = (): 'vivo' | 'morto' => (r.chance(ano < 1977 ? 0.65 : 0.12) ? 'morto' : 'vivo');
  const noites = (o: 'vivo' | 'morto') => (o === 'morto' ? 7 : r.weighted([7, 5, 2] as const, n => ({ 7: 2, 5: 4, 2: par.genero === 'feminino' ? 1 : 4 })[n])!);
  const reais = Object.values(v.pessoas).filter(p => p.vivo && !!p.nome && !p.especie && p.genitores?.includes(par.id) && !p.genitores.includes('eu') && idadePessoa(v, p) < 18 && !v.vinculos[p.id]?.parentesco);
  if (reais.length) return reais.slice(0, 3).map(p => { const o = p.genitores!.some(q => q !== par.id && v.pessoas[q]?.vivo) ? 'vivo' as const : 'morto' as const; return { nome: p.nome, genero: p.genero, tNasc: p.tNasc, outro: o, noites: noites(o), id: p.id }; });
  if (i < 23 || filhosEmComum(v, par.id).length || (JUNTOS.includes(rom.estagio) && v.t - rom.tEstagio > 14)) return [];
  // Amizade de muitos anos: você saberia.
  if ((rom.tInicio ?? v.t) - v.vinculos[par.id].tInicio > 60 && !par.nFilhos) return [];
  const base = i < 28 ? 0.08 : i < 35 ? 0.25 : i < 55 ? 0.4 : 0.15;
  if (!par.nFilhos && !r.chance(base * (par.querFilhos === 'nao' ? 0.3 : 1) * (ano < 1970 ? 0.6 : 1))) return [];
  const m = municipio(par.municipioId), n = par.nFilhos ? Math.min(3, par.nFilhos) : r.chance(0.72) ? 1 : 2, o = outroVivo(), nn = noites(o), out: FilhoDoPar71[] = [], max = Math.min(16, i - 19);
  const usados = new Set([v.eu.nome, par.nome, ...Object.keys(v.vinculos).map(id => v.pessoas[id]?.nome)]);
  for (let k = 0; k < n; k++) {
    const genero = r.chance(0.5) ? 'masculino' as const : 'feminino' as const, tNasc = v.t - r.int(Math.max(1, max - 10), Math.max(1, max)) * 12 - r.int(0, 11);
    let nome = sortearNome(r, genero, anoDe(tNasc), m.pais, m.uf, par.sobrenome);
    for (let t = 0; t < 12 && usados.has(nome); t++) nome = sortearNome(r, genero, anoDe(tNasc), m.pais, m.uf, par.sobrenome);
    usados.add(nome);
    out.push({ nome, genero, tNasc, noites: nn, outro: o });
  }
  return out;
}
const anosDe = (v: Vida, f: { tNasc: number }) => Math.floor((v.t - f.tNasc) / 12);
const idadeDita = (n: number) => (n < 1 ? 'menos de um ano' : `${n} ${n === 1 ? 'ano' : 'anos'}`);
const noitesDitas = (f: FilhoDoPar71, E: string) => (f.outro === 'morto' ? '' : f.noites === 7 ? '' : f.noites === 5 ? ` ${E} dorme cinco noites por semana aqui e duas na outra casa.` : ` ${E} vem nos fins de semana.`);

/** A pessoa de verdade, quando a criança passa a dormir na sua casa. */
function entrar(v: Vida, par: Pessoa, f: FilhoDoPar71): Pessoa {
  let p = f.id ? v.pessoas[f.id] : undefined;
  if (!p) {
    const r = rngDe(v.id, 'casas71', 'enteado', par.id, f.tNasc, f.nome), anc = ancestralidadeDe(par);
    p = criarPessoa(v, r, { nome: f.nome, genero: f.genero, idade: Math.max(0, anosDe(v, f)), municipioId: v.moradia.municipioId, sobrenome: par.sobrenome, visual: visualHerdado(r, f.genero, geneticaDe(par), undefined, anc), familia: { ancestralidade: anc } });
    p.tNasc = f.tNasc; p.nome = f.nome; p.genitores = [par.id]; p.municipioNatal = par.municipioId;
    const i = idadePessoa(v, p);
    p.ocupacao = i >= 6 ? 'estudante' : i >= 4 ? 'na pré-escola' : undefined;
    f.id = p.id;
  }
  const vin = v.vinculos[p.id] ?? vincular(v, p, { parentesco: 'enteado', origem: 'familia', proximidade: 28, confianca: 35 });
  vin.parentesco = 'enteado'; vin.estagio = undefined; vin.presenca ??= 15;
  garantirVida(p);
  if (f.noites >= 4) { if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); p.municipioId = v.moradia.municipioId; }
  return p;
}
const vivos = (v: Vida, fs: FilhoDoPar71[]) => fs.filter(f => anosDe(v, f) < 18 && (!f.id || v.pessoas[f.id]?.vivo));

/** O ano: quem conta que tem filhos, quem chega para morar, quem cresceu. */
export function anoDosEnteados71(v: Vida, anota: (texto: string) => void): void {
  const par = parceiro(v);
  if (!par || idade(v) < 18 || par.p.especie) return;
  const rom = par.vin.romance!, nome = par.p.nome;
  const s: Casas71 | undefined = v.casas71;
  let x = s?.pares[par.p.id];
  if (!x) {
    const fs = descobrir(v, par.p, rngDe(v.id, 'casas71', 'par', par.p.id));
    // Sem filhos, só se guarda quando já há estado: não se cria nada na vida de quem não tem duas casas.
    x = casasDe71(v).pares[par.p.id] = { t: v.t, filhos: fs };
    if (fs.length && !JUNTOS.includes(rom.estagio)) {
      par.p.nFilhos = Math.max(par.p.nFilhos ?? 0, fs.length);
      const texto = `${nome} contou que tem ${listaNatural(fs.map(f => `${flex(f.genero, 'um filho', 'uma filha')}, ${f.nome}, de ${idadeDita(anosDe(v, f))}`))}.${fs[0].outro === 'morto' ? ` ${flex(par.p.genero, 'É viúvo', 'É viúva')}.` : ''} Mostrou a foto antes de você perguntar.`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'amor', pessoas: [par.p.id] }); anota(texto);
      lembrarCom(v, par.p.id, `Contou que tem ${fs.length === 1 ? flex(fs[0].genero, 'um filho', 'uma filha') : 'filhos'}.`, 'descoberta', 1);
    }
  }
  if (!JUNTOS.includes(rom.estagio) || !par.vin.convivio.includes('casa') || par.p.municipioId !== v.moradia.municipioId) return;
  const chegam = vivos(v, x.filhos).filter(f => !f.id || !v.vinculos[f.id]?.parentesco || (f.noites >= 4 && !v.vinculos[f.id].convivio.includes('casa') && v.fatos[`saiu_de_casa_${f.id}`] === undefined));
  if (!chegam.length) return;
  const gente = chegam.map(f => ({ f, nova: !f.id || !v.vinculos[f.id]?.parentesco, p: entrar(v, par.p, f) })).filter(g => g.nova);
  par.p.nFilhos = Math.max(par.p.nFilhos ?? 0, x.filhos.length);
  if (!gente.length) return;
  const texto = `${listaNatural(gente.map(g => `${g.p.nome}, de ${idadeDita(idadePessoa(v, g.p))}`))}, ${gente.length > 1 ? 'os filhos' : flex(gente[0].p.genero, 'filho', 'filha')} de ${nome}, ${gente.length > 1 ? 'chegaram' : 'chegou'} com a mudança.${noitesDitas(gente[0].f, gente.length > 1 ? 'Cada um' : gente[0].p.nome)}`;
  escrever(v, { texto, relevancia: 'marco', tema: 'familia', tom: 'bom', pessoas: [par.p.id, ...gente.map(g => g.p.id)] }); anota(texto);
}

function contexto(v: Vida, id: string): E71 | undefined {
  const e = v.pessoas[id], dono = Object.entries(v.casas71?.pares ?? {}).find(([, x]) => x.filhos.some(f => f.id === id));
  const par = dono && v.pessoas[dono[0]], f = dono?.[1].filhos.find(q => q.id === id), vin = v.vinculos[id];
  if (!e?.vivo || !par || !f || !vin || idadePessoa(v, e) >= 18) return undefined;
  const parMorreu = !par.vivo;
  if (parMorreu ? !vin.convivio.includes('casa') : parceiro(v)?.p.id !== par.id) return undefined;
  const seu = Object.values(v.vinculos).filter(x => x.parentesco === 'filho' && x.convivio.includes('casa')).map(x => v.pessoas[x.pessoaId]).find(p => p?.vivo && !!p.nome && idadePessoa(v, p) >= 4 && idadePessoa(v, p) < 18);
  return { v, par, P: par.nome, e, E: e.nome, i: idadePessoa(v, e), laco: vin.proximidade, noites: f.noites, outro: f.outro, seu, r: retrato71(v), anos: Math.floor((v.t - vin.tInicio) / 12), ano: anoDe(v.t), cel: celularNaEpoca(v), parMorreu };
}
export const enteados71 = (v: Vida): E71[] => Object.values(v.casas71?.pares ?? {}).flatMap(x => x.filhos.flatMap(f => { const c = f.id ? contexto(v, f.id) : undefined; return c ? [c] : []; }));
/** A situação do ano com quem chegou (ou nada). A morte de quem trouxe a criança vem sempre primeiro. */
export function sortearCasoDoEnteado71(v: Vida, r: Rng): Casas71['casos'][number] | undefined {
  const cs = enteados71(v);
  if (!cs.length) return undefined;
  if (!cs.some(c => c.parMorreu) && !r.chance(cs.some(c => c.anos < 2) ? 0.9 : 0.45)) return undefined;
  const lista = SITUACOES_DO_ENTEADO71.filter(d => cs.some(c => d.quando(c) && (!c.parMorreu || d.id === 'e_fica'))).map(d => ({ id: d.id, peso: d.peso, regra: d.regra }));
  const k = sortear71(v, 'enteado', lista, undefined, r), d = k && SITUACOES_DO_ENTEADO71.find(x => x.id === k.id)!;
  return d ? { id: d.id, t: v.t, f: r.pick(cs.filter(c => d.quando(c))).e.id, par: parceiro(v)?.p.id } : undefined;
}
export function situacaoDoEnteado71(v: Vida, k: Casas71['casos'][number]): CasoNaTela71[] {
  const c = contexto(v, k.f), d = SITUACOES_DO_ENTEADO71.find(x => x.id === k.id);
  if (!c || !d || !d.quando(c)) return [];
  return [{ id: k.id, f: c.e, titulo: d.titulo(c), texto: d.texto(c), opcoes: d.opcoes.filter(o => !o.quando || o.quando(c)).map(o => ({ id: o.id, rotulo: typeof o.rotulo === 'string' ? o.rotulo : o.rotulo(c), efeito: dizer71(v, o.e, { f: c.E, par: c.parMorreu ? undefined : c.P, seu: c.seu?.nome }), custo: preco70(v, o.e.custo ?? 0) })) }];
}
export function fazerCasoDoEnteado71(v: Vida, k: Casas71['casos'][number], opcao: string): string {
  const c = contexto(v, k.f)!, d = SITUACOES_DO_ENTEADO71.find(x => x.id === k.id)!, o = d.opcoes.find(x => x.id === opcao)!, e = o.e, depois = o.depois(c), titulo = d.titulo(c);
  // Uma criança que chegou há pouco sente mais: o que melhora ou piora nela é o laço com você.
  laco70(v, c.e.id, clamp((e.laco ?? 0) + Math.round((e.f ?? 0) / 3), -20, 20));
  if (!c.parMorreu) laco70(v, c.par.id, e.par);
  if (c.seu) laco70(v, c.seu.id, e.seu);
  gastar70(v, `As coisas de ${c.E}`, preco70(v, e.custo ?? 0));
  humor70(v, { feliz: e.feliz, estresse: e.estresse });
  if (e.x === 'vai_embora') { const vin = v.vinculos[c.e.id]; vin.convivio = vin.convivio.filter(q => q !== 'casa'); }
  lembrarCom(v, c.e.id, depois, (e.laco ?? 0) < 0 ? 'conflito' : 'casa', 1);
  escrever(v, { texto: `${titulo}. ${depois}`, relevancia: 'cotidiano', tema: 'familia', tom: (e.laco ?? 0) < 0 ? 'ruim' : 'neutro', pessoas: [c.e.id], escolha: true });
  return depois;
}
