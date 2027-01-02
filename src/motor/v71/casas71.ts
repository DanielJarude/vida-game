/**
 * VIDA 71 · AS DUAS CASAS. A vida dos filhos depois da separação: em que casa cada um dorme em cada noite, o que o outro
 * lado responde a uma proposta, o que o juiz impõe quando não há acordo, o dinheiro, as datas, a gente nova de cada um.
 *
 * Uma verdade só: quem tem quatro noites ou mais com você tem o convívio 'casa' (é o que o resto do jogo lê), e o clima
 * entre os dois adultos é o vínculo com o ex (proximidade, confiança, tensão, mágoa), não uma barra nova. A pensão mora em
 * `sistemas/pensao71`. Um arco por pessoa com quem você tem filho menor; antes da primeira escolha, sai do que a vida já
 * sabe. Estado: `v.casas71` (opcional).
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe, type Rng } from '../rng';
import { escrever, idade, idadePessoa, lembrarCom, parceiro } from '../nucleo';
import { anoDe } from '../tempo';
import { flex, listaNatural } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { municipio, nomeLugar } from '../dados/lugares';
import { casamentoImpedidoPelaLei, UNIAO_ESTAVEL_MESMO_GENERO } from '../eras/base/leis';
import { celularNaEpoca, tecnologia } from '../eras/base/contexto';
import { paisDaVida } from '../mundo/vida';
import { modeloCondicao } from '../sistemas/corpo';
import { rendaPropriaMensal } from '../sistemas/dinheiro';
import { naEstrada70 } from '../sistemas/estrada70';
import { registrarExtra38 } from '../sistemas/extras38';
import { FICHA57 } from '../sistemas/ganchos57';
import { ESPERAS58 } from '../sistemas/ganchos58';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { FDS71, FERIAS71, outrosLados71, pensoes71, type Visita71 } from '../sistemas/pensao71';
import { CRENCAS14, crencaDaPessoa, crencaDe } from '../v14/crencas/crencas';
import { casosVivos71 } from '../sistemas/portas71';
import { cap70, gastar70, humor70, laco70, podePagar70, preco70, presoOuMenor70 } from '../v70/efeitos70';
import { anotar71, casasDe71, dizer71, type CasoNaTela71 } from './casasBase71';
import { DIAL71, melhorSemana71, noitesCa71, trocas71 } from './casasSemana71';
import type { Arco71, C71, Casas71, Data71, Dinheiro71, Ef71, OpCasas71, Perto71, Proposta71, QualData71, Resposta71 } from './casasTipos71';
import { SITUACOES71 } from './dados/casasCasos71';
import { ASSUNTOS71, comoEsta71, motivos71, segunda71, terceira71, type Assunto71 } from './dados/casasFalas71';
import { FESTAS71, leiDaGuarda71 } from './dados/casasLeis71';
import { anoDosEnteados71, fazerCasoDoEnteado71, situacaoDoEnteado71, sortearCasoDoEnteado71 } from './enteados71';
import { retrato71, sortear71 } from './retrato71';

export type { Casas71, OpCasas71 } from './casasTipos71';
export { casasDe71, dizer71, type CasoNaTela71 } from './casasBase71';

/* ------------------------------------------------------------------ a leitura */

/** O trabalho que ocupa a noite: em quais noites (sempre as mesmas para a mesma pessoa no mesmo emprego). */
export function noitesDeTrabalho71(ocupacao: string | undefined, semente: string): number[] {
  const x = ocupacao ?? '';
  if (!x || /familia|agente_saude|professor/.test(x)) return [];
  const r = rngDe(semente, 'plantao71', x);
  if (/enferm|^medico|cirurgi|bombeiro|policia|_pm$|sargento|vigilan|porteiro|guarda_municipal|delegado|cuidador/.test(x)) { const a = r.int(0, 3); return [a, a + 2]; }
  if (/garcom|cozinheiro|^chef$|musico_noite|^ator|dono_lanchonete/.test(x)) return [4, 5];
  if (/caminhoneiro|motorista_caminhao/.test(x)) return [0, 1, 2, 3];
  return [];
}
const PEQUENOS = new Set(['PT', 'BE', 'NL', 'CH', 'DK', 'IL', 'LU', 'SI', 'EE', 'IE', 'UY', 'CR', 'LB', 'SG', 'CU', 'DO', 'PA', 'JM']);
export function perto71(v: Vida, ex: Pessoa): Perto71 {
  if (ex.municipioId === v.moradia.municipioId) return rngDe(v.id, 'casas71', 'perto', ex.id, v.moradia.tInicio).weighted(['rua', 'bairro', 'longe'] as const, x => ({ rua: 1, bairro: 4, longe: 3 })[x])!;
  const a = municipio(v.moradia.municipioId), b = municipio(ex.municipioId);
  return a.pais !== b.pais ? 'pais' : a.uf === b.uf || PEQUENOS.has(a.pais) ? 'cidade' : 'distante';
}
export const PERTO71: Record<Perto71, string> = { rua: 'na mesma rua', bairro: 'no mesmo bairro', longe: 'do outro lado da cidade', cidade: 'em outra cidade', distante: 'longe, no mesmo país', pais: 'em outro país' };
export const modoDe71 = (p: Perto71): C71['modo'] => (p === 'cidade' ? 'fds' : p === 'distante' || p === 'pais' ? 'ferias' : 'semana');

/** O clima entre os dois adultos, lido do vínculo (0 a 100). */
export function tom71(v: Vida, ex: string): number {
  const x = v.vinculos[ex];
  if (!x) return 40;
  return Math.round(clamp(x.proximidade * 0.3 + x.confianca * 0.3 + (100 - x.tensao) * 0.4 - (x.magoa?.ressentimento ?? 0) * 0.15 - (x.ruptura ? 15 : 0), 3, 97));
}
export const tomEmPalavras71 = (t: number): string => (t >= 66 ? 'Parceria' : t >= 52 ? 'Dá para conversar' : t >= 36 ? 'Só o necessário' : 'Guerra');
function mexeTom(v: Vida, ex: string, n: number): void {
  const x = v.vinculos[ex];
  if (!x || !n) return;
  x.tensao = Math.round(clamp(x.tensao - n * 1.28)); x.confianca = Math.round(clamp(x.confianca + n * 0.96)); x.proximidade = Math.round(clamp(x.proximidade + n * 0.64));
  x.tUltimoContato = v.t;
}
const mora = (v: Vida, id: string) => !!v.vinculos[id]?.convivio.includes('casa');
const padraoDaCasa = (modo: C71['modo'], casa: boolean, sumiu: boolean) => (modo !== 'semana' || sumiu ? (casa ? 'ccccccc' : 'lllllll') : casa ? 'ccccllc' : 'llllccl');
const visitaPadrao = (modo: C71['modo'], sumiu: boolean): Visita71 => (sumiu ? 'nada' : modo === 'fds' ? 'quinze' : 'metade');
const mamaCom = (v: Vida, ex: Pessoa, f: Pessoa): C71['mama'] => {
  if (v.t - f.tNasc >= 18 || f.adotado70 || v.fatos[`adotado_${f.id}`] !== undefined || !f.genitores?.includes('eu')) return undefined;
  return v.corpo.podeGestar && v.eu.genero !== 'masculino' ? 'c' : ex.genero === 'feminino' ? 'l' : undefined;
};

/** O combinado que a vida já mostra, antes de alguém sentar para combinar. */
function arcoPadrao(v: Vida, ex: Pessoa, filhos: Pessoa[]): Arco71 {
  const perto = perto71(v, ex), modo = modoDe71(perto), vin = v.vinculos[ex.id], sumiu = !!vin?.ruptura;
  const semana: Arco71['semana'] = {}, visita: Record<string, Visita71> = {};
  for (const f of filhos) {
    const casa = mora(v, f.id), mama = mamaCom(v, ex, f);
    semana[f.id] = mama && modo === 'semana' ? (casa ? 'ccccccc' : 'lllllll') : padraoDaCasa(modo, casa, sumiu);
    if (modo !== 'semana') visita[f.id] = visitaPadrao(modo, sumiu);
  }
  const rom = vin?.romance;
  return { ex: ex.id, desde: rom?.estagio === 'ex' ? rom.tEstagio : Math.max(...filhos.map(f => f.tNasc)), semana, ...(modo !== 'semana' ? { visita } : {}), origem: 'costume', tSemana: v.t, dinheiro: 'deposito', bem: {}, datas: {}, perto };
}
/** Os combinados de hoje: os guardados e, para quem ainda não abriu, o que a vida já mostra. */
export function arcos71(v: Vida): Arco71[] {
  if (idade(v) < 18) return [];
  return outrosLados71(v).map(({ ex, filhos }) => {
    const a = v.casas71?.arcos.find(x => x.ex === ex.id);
    if (!a) return arcoPadrao(v, ex, filhos);
    if (filhos.every(f => a.semana[f.id] !== undefined)) return a;
    const novo = arcoPadrao(v, ex, filhos);
    return { ...a, semana: { ...novo.semana, ...a.semana }, ...(novo.visita ? { visita: { ...novo.visita, ...a.visita } } : {}) };
  });
}
export const arco71 = (v: Vida, ex: string): Arco71 | undefined => arcos71(v).find(a => a.ex === ex);
function abrir(v: Vida, ex: string): Arco71 {
  const s = casasDe71(v), a = arco71(v, ex)!, k = s.arcos.findIndex(x => x.ex === ex);
  if (k >= 0) return s.arcos[k] === a ? a : (s.arcos[k] = a);
  s.arcos.push(a);
  return a;
}
const anota = anotar71;

export function menores71(v: Vida, a: Arco71): Pessoa[] {
  return Object.keys(a.semana).map(id => v.pessoas[id]).filter(f => f?.vivo && !!f.nome && v.vinculos[f.id] && idadePessoa(v, f) < 18).sort((x, y) => x.tNasc - y.tNasc);
}
function culpa(v: Vida, ex: string): C71['culpa'] {
  const p = v.vinculos[ex]?.romance?.porque;
  return p?.motivo !== 'traicao' ? undefined : p.quem === 'ela' ? 'eu' : 'ex';
}
/** Quantos quartos tem a casa de lá: sai da renda e de quem mora com a pessoa. */
export function quartosDoEx71(ex: Pessoa): number {
  const junto = ['juntos', 'casados'].includes(ex.npc19?.uniao?.tipo ?? '');
  return Math.min(3, (ex.renda < 2600 ? 1 : ex.renda < 6500 ? 2 : 3) + (junto ? 1 : 0));
}
/** Tudo o que esta criança tem de particular, num lugar só. */
export function contexto71(v: Vida, a: Arco71, f: Pessoa): C71 {
  const ex = v.pessoas[a.ex], r = retrato71(v), i = idadePessoa(v, f), menores = menores71(v, a), s = a.semana[f.id], modo = modoDe71(a.perto);
  const perto = Object.values(v.vinculos).filter(x => (x.parentesco === 'mae' || x.parentesco === 'pai') && v.pessoas[x.pessoaId]?.vivo).map(x => v.pessoas[x.pessoaId]);
  const ajuda = perto.filter(p => p.municipioId === v.moradia.municipioId && idadePessoa(v, p) < 82 && p.saude > 35).sort((p, q) => Number(mora(v, q.id)) - Number(mora(v, p.id)));
  const daFamiliaDele = [...(ex.familia30?.ids ?? []), ...Object.values(v.vinculos).filter(x => x.parentesco === 'sogro').map(x => x.pessoaId)].map(id => v.pessoas[id]).filter(p => p?.vivo && p.municipioId === ex.municipioId && ex.tNasc - p.tNasc >= 192 && idadePessoa(v, p) < 82);
  const par = parceiro(v)?.p, parEx = ex.parceiroId ? v.pessoas[ex.parceiroId] : undefined, uniao = ex.npc19?.uniao?.tipo;
  const criancas = Object.values(v.pessoas).filter(p => p.vivo && !!p.nome && !p.especie && idadePessoa(v, p) < 18 && p.tNasc > a.desde);
  const doenca = f.condicoes?.find(c => c.diagnosticada && c.id !== 'coluna' && c.id !== 'dengue'), igual = ex.genero === v.eu.genero, dele = flex(ex.genero, 'o pai', 'a mãe', ex.nome);
  const quartosEx = quartosDoEx71(ex);
  return {
    v, a, ex, X: ex.nome, f, F: f.nome, i, menores, irmaos: menores.filter(x => x.id !== f.id), modo, perto: a.perto,
    n: a.visita?.[f.id] !== undefined ? (mora(v, f.id) ? 7 : 0) : noitesCa71(s), trocas: trocas71(s), s,
    tom: tom71(v, ex.id), anos: Math.floor((v.t - a.desde) / 12), ano: r.ano, r,
    plantao: noitesDeTrabalho71(v.trabalho.atual?.ocupacaoId, v.id), plantaoEx: ex.renda > 0 ? noitesDeTrabalho71(ex.ocupacaoId, ex.id) : [],
    avo: ajuda[0], avoEx: daFamiliaDele[0], pet: r.bichos.find(p => p.nome && /cachorro|gato/.test(p.especie ?? '')),
    par: par && par.id !== ex.id ? par : undefined, parEx: parEx?.vivo ? parEx : undefined, parExMora: !!parEx?.vivo && (uniao === 'juntos' || uniao === 'casados'),
    bebeEx: criancas.filter(p => p.genitores?.includes(ex.id) && !p.genitores.includes('eu')).sort((p, q) => q.tNasc - p.tNasc)[0],
    bebeMeu: criancas.filter(p => p.genitores?.includes('eu') && !p.genitores.includes(ex.id) && mora(v, p.id)).sort((p, q) => q.tNasc - p.tNasc)[0],
    enteado: Object.values(v.vinculos).filter(x => x.parentesco === 'enteado' && x.convivio.includes('casa')).map(x => v.pessoas[x.pessoaId]).find(p => p?.vivo && idadePessoa(v, p) < 18),
    doenca: doenca ? modeloCondicao(doenca.id)?.nome : undefined, mama: mamaCom(v, ex, f), quartosEx,
    apertado: r.posse !== 'familia' && r.quartos <= 1, apertadoLa: quartosEx === 1 || (quartosEx === 2 && menores.length >= 3),
    culpa: culpa(v, ex.id), quemTerminou: v.vinculos[ex.id]?.romance?.porque ? (v.vinculos[ex.id].romance!.porque!.quem === 'jogador' ? 'eu' : 'ex') : undefined,
    outroEx: outrosLados71(v).find(q => q.ex.id !== ex.id)?.ex,
    La: igual ? ex.nome : dele, daLa: igual || ex.genero === 'nao_binario' ? `da casa de ${ex.nome}` : flex(ex.genero, 'da casa do pai', 'da casa da mãe'), naLa: igual || ex.genero === 'nao_binario' ? `na casa de ${ex.nome}` : flex(ex.genero, 'na casa do pai', 'na casa da mãe'),
    euSou: flex(v.eu.genero, 'pai', 'mãe', 'mãe'), tel: tecnologia(v, 'telefone_fixo') !== 'indisponivel' || tecnologia(v, 'celular') !== 'indisponivel', cel: celularNaEpoca(v), carro: !!r.carro, deve: !mora(v, f.id)
  };
}

export interface Sente71 { n: number; fala?: string; bebe: boolean; como: string; motivos: [number, string][] }
/** Como a criança está com a semana (a de agora ou uma que se está montando). */
export function sente71(v: Vida, a: Arco71, f: Pessoa, pede?: Proposta71, ditas?: Set<string>): Sente71 {
  const x = pede ? { ...a, semana: { ...a.semana, ...pede.semana }, ...(pede.visita ? { visita: pede.visita } : {}) } : a;
  const m = motivos71(contexto71(v, x, f)).filter(q => q[1]).sort((p, q) => p[0] - q[0]), i = idadePessoa(v, f);
  const n = clamp(Math.round(66 + m.reduce((s, q) => s + q[0], 0) + (a.bem[f.id] ?? 0)));
  // Irmãos não repetem a frase um do outro: quem fala depois diz a próxima coisa que sente.
  const d = ditas ? m.filter(q => !ditas.has(q[1])) : m, fala = d[0]?.[0] <= -6 ? d[0][1] : d.length && d[d.length - 1][0] > 0 ? d[d.length - 1][1] : d[0]?.[1];
  if (fala) ditas?.add(fala);
  return { n, fala: fala ? cap70(fala) : undefined, bebe: i < 3, como: comoEsta71(f, i, n), motivos: m };
}

/* ------------------------------------------------------------------ a resposta do outro lado */

const la = (s: string) => 7 - noitesCa71(s);
/** Quantas noites lá a pessoa quer (e dá conta), pelo jeito dela, pelo trabalho e pela casa que tem. */
function quer(c: C71): number {
  if (c.mama === 'l') return 6.5;
  if (c.mama === 'c') return 0.6;
  let n = 2.4 + c.ex.temperamento.responsabilidade + c.ex.temperamento.afabilidade * 0.4 + (c.n < 4 ? 2 : 0);
  if (c.plantaoEx.length >= 2 && !c.avoEx && !c.parExMora) n -= 0.8;
  if (c.bebeEx && c.v.t - c.bebeEx.tNasc < 24) n -= 0.6;
  if (c.apertadoLa) n -= 0.4;
  return clamp(n, 0.6, 6.5);
}
/** O que a pessoa pediria se dependesse dela. */
function pedidoDoEx(v: Vida, a: Arco71): Proposta71 {
  const semana: Record<string, string> = {}, cs = menores71(v, a).map(f => contexto71(v, a, f));
  const media = cs.filter(c => !c.mama).reduce((s, c) => s + quer(c), 0) / Math.max(1, cs.filter(c => !c.mama).length);
  for (const c of cs) semana[c.f.id] = c.modo !== 'semana' ? a.semana[c.f.id] : melhorSemana71(c.mama ? quer(c) : media, { plantao: c.plantao, plantaoEx: c.avoEx || c.parExMora ? [] : c.plantaoEx, perto: c.s });
  if (modoDe71(a.perto) === 'semana') return { semana };
  const mais: Visita71 = modoDe71(a.perto) === 'fds' ? 'todo' : 'inteiras', visita: Record<string, Visita71> = {};
  for (const c of cs) visita[c.f.id] = mora(v, c.f.id) ? mais : visitaPadrao(c.modo, false);
  return { semana, visita };
}
const PESO_VISITA: Record<Visita71, number> = { ...FERIAS71, ...FDS71 };

export function avaliar71(v: Vida, a: Arco71, pede: Proposta71): Resposta71 {
  const cs = menores71(v, a).map(f => contexto71(v, a, f)), c = cs[0], tom = c.tom, seco = tom < 36, ex = c.ex;
  const bebe = cs.find(x => x.mama), nome = bebe?.F ?? c.F;
  const resp = (tipo: Resposta71['tipo'], fala: string, contra?: Proposta71): Resposta71 => ({ tipo, pede, fala, ...(contra ? { contra } : {}) });
  if (v.vinculos[ex.id]?.ruptura && tom < 25) return resp('nao', c.tel ? 'Não atendeu. Na terceira vez, o telefone estava fora do gancho.' : 'A carta voltou fechada.');
  if (c.modo !== 'semana') {
    const mudaCasa = cs.find(x => (noitesCa71(pede.semana[x.f.id]) >= 4) !== mora(v, x.f.id));
    if (mudaCasa) {
      const vem = !mora(v, mudaCasa.f.id), i = mudaCasa.i;
      if (vem && !(i >= 13 && tom >= 45)) return resp('nao', i >= 13 ? `${mudaCasa.F} nunca me falou disso. Quando falar, a gente conversa.` : `Tirar ${mudaCasa.F} da escola, dos amigos e de mim, tudo de uma vez? Não.`);
      if (!vem && quer(mudaCasa) < 2 && ex.temperamento.responsabilidade < 0.2) return resp('nao', 'Morar aqui? Eu trabalho o dia inteiro. Nas férias, sim.');
      return resp('sim', vem ? `${mudaCasa.F} me pediu a mesma coisa. Eu só não queria ouvir. Pode ir.` : `Aqui tem lugar. ${mudaCasa.F} escolhe a cor da parede.`);
    }
    const antes = cs.reduce((s, x) => s + PESO_VISITA[a.visita?.[x.f.id] ?? 'nada'], 0), depois = cs.reduce((s, x) => s + PESO_VISITA[pede.visita?.[x.f.id] ?? 'nada'], 0), cá = mora(v, c.f.id);
    const melhora = cá ? depois > antes : depois < antes;
    if (melhora) return resp('sim', seco ? 'Está bem. Manda as datas por escrito.' : cá ? 'Mais tempo? Eu já estou olhando passagem.' : `Está bem. ${c.F} vai sentir falta, mas a estrada estava pesada.`);
    if (tom >= 55) return resp('sim', cá ? 'Vou sentir falta. Mas eu sei como está a escola.' : `Pode levar. Traz ${c.menores.length > 1 ? 'todo mundo inteiro' : flex(c.f.genero, 'inteiro', 'inteira')}.`);
    return resp('nao', cá ? 'Já é pouco. Menos do que isso, eu viro fotografia.' : 'Do jeito que está, já é muito tempo na estrada.');
  }
  if (bebe?.mama === 'l' && la(pede.semana[bebe.f.id]) < 6) return resp(tom < 40 ? 'nao' : 'troca', `${nome} ainda mama. Vem todo dia, fica o quanto quiser. A noite, por enquanto, é aqui.`, tom < 40 ? undefined : { semana: { ...pede.semana, [bebe.f.id]: 'lllllll' } });
  if (bebe?.mama === 'c' && la(pede.semana[bebe.f.id]) > 2) return resp('troca', `${['', 'Uma', 'Duas', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete'][la(pede.semana[bebe.f.id])]} noites sem mamar? Eu não tenho o que ${nome} quer às três da manhã. Uma noite, e a gente vê.`, { semana: { ...pede.semana, [bebe.f.id]: melhorSemana71(1, { plantaoEx: c.plantaoEx }) } });
  const livres = cs.filter(x => !x.mama);
  if (!livres.length) return resp('sim', 'Por enquanto é isso mesmo. Quando desmamar, a gente refaz.');
  const media = livres.reduce((s, x) => s + la(pede.semana[x.f.id]), 0) / livres.length, hoje = livres.reduce((s, x) => s + la(x.s), 0) / livres.length;
  const q = livres.reduce((s, x) => s + quer(x), 0) / livres.length, folga = 1 + Math.max(0, tom - 50) / 25;
  const nova = (n: number): Proposta71 => { const s = { ...pede.semana }; for (const x of livres) s[x.f.id] = melhorSemana71(n, { plantao: x.plantao, plantaoEx: x.avoEx || x.parExMora ? [] : x.plantaoEx, perto: pede.semana[x.f.id] }); return { semana: s }; };
  const igual = (p: Proposta71) => livres.every(x => p.semana[x.f.id] === pede.semana[x.f.id]);
  const plantao = c.avoEx || c.parExMora ? undefined : c.plantaoEx.find(d => livres.some(x => pede.semana[x.f.id][d] === 'l'));
  if (seco && media < hoje) return resp('nao', c.culpa === 'eu' ? 'Você já levou a casa, a paz e metade dos amigos. As noites, não.' : 'Tirar noite minha? Fala com o meu advogado.');
  if (a.origem === 'juiz' && v.t - a.tSemana < 24 && tom < 50) return resp('nao', 'O juiz já decidiu. Está no papel, com carimbo.');
  if (plantao !== undefined) {
    const contra = nova(media);
    if (!igual(contra)) { const boas = DIAL71.filter((_d, k) => contra.semana[livres[0].f.id][k] === 'l'); return resp('troca', `${cap70(DIAL71[plantao])} eu trabalho de noite, você sabe. ${boas.length ? `Me dá ${listaNatural(boas)}. Nessas noites eu estou em casa.` : 'Assim não adianta.'}`, contra); }
  }
  if (media < q - folga) {
    if (seco) return resp('nao', `${media < 1 ? 'Nenhuma noite?' : 'Só isso?'} Eu não sou visita.`);
    return resp('troca', `${media < 1 ? 'Nenhuma noite?' : media < 2 ? 'Uma noite por semana?' : 'Está quase.'} Eu não sou visita. ${c.perto === 'rua' ? 'Eu moro na mesma rua.' : c.i >= 6 ? 'Eu levo para a escola nos meus dias.' : 'Eu sei dar banho e fazer dormir.'}`, nova(Math.min(q, media + 2)));
  }
  if (media > q + folga) return resp(ex.temperamento.responsabilidade < -0.35 && tom < 45 ? 'nao' : 'troca', c.bebeEx && c.v.t - c.bebeEx.tNasc < 24 ? `Com ${c.bebeEx.nome} acordando de três em três horas, eu não dou conta de tudo isso.` : c.apertadoLa ? `Aqui só ${c.quartosEx === 1 ? 'tem um quarto' : 'há dois quartos'}. Tantas noites não cabem.` : c.plantaoEx.length ? 'Com o meu trabalho, tudo isso eu não dou conta. Fica com mais uma ou duas.' : 'É muita noite para quem cozinha três pratos. Fica com mais uma ou duas.', nova(Math.max(q, media - 2)));
  const mala = livres.find(x => trocas71(pede.semana[x.f.id]) >= 5);
  if (mala) return resp('troca', `São ${trocas71(pede.semana[mala.f.id])} trocas de casa por semana. ${mala.F} não é encomenda. Junta essas noites.`, nova(media));
  const soltos = livres.length > 1 && livres.some(x => pede.semana[x.f.id] !== pede.semana[livres[0].f.id] && [...pede.semana[x.f.id]].filter((d, k) => d !== pede.semana[livres[0].f.id][k]).length >= 3);
  if (soltos && ex.temperamento.afabilidade > -0.2) {
    const s = { ...pede.semana }, elas = livres.every(x => x.f.genero === 'feminino');
    for (const x of livres) s[x.f.id] = pede.semana[livres[0].f.id];
    return resp('troca', elas ? 'Uma para lá, outra para cá? Elas brigam o dia inteiro e não dormem separadas. Põe juntas.' : 'Um para lá, outro para cá? Eles brigam o dia inteiro e não dormem separados. Põe juntos.', { semana: s });
  }
  return resp('sim', media > hoje + 0.5 ? (seco ? 'Está bem.' : 'Achei que você ia me oferecer um sábado e olhe lá. Fechado.') : media < hoje - 0.5 ? 'Vou sentir falta. Mas faz sentido. Fechado.' : seco ? 'Pode ser. Põe por escrito.' : tecnologia(v, 'geladeira') === 'indisponivel' ? 'Assim dá. Eu anoto na folhinha daqui, você na daí.' : 'Assim dá. Eu prendo na geladeira daqui, você na daí.');
}

/* ------------------------------------------------------------------ o combinado e o juiz */

function aplicarSemana(v: Vida, a: Arco71, p: Proposta71, origem: Arco71['origem']): void {
  const ex = v.pessoas[a.ex];
  for (const f of menores71(v, a)) {
    const s = p.semana[f.id];
    if (!s) continue;
    a.semana[f.id] = s;
    const vin = v.vinculos[f.id], casa = noitesCa71(s) >= 4;
    if (casa && !mora(v, f.id)) { vin.convivio.push('casa'); f.municipioId = v.moradia.municipioId; delete v.fatos[`guarda_outro_${f.id}`]; }
    if (!casa && mora(v, f.id)) { vin.convivio = vin.convivio.filter(c => c !== 'casa'); f.municipioId = ex.municipioId; v.fatos[`guarda_outro_${f.id}`] = v.t; }
  }
  if (p.visita) a.visita = { ...a.visita, ...p.visita };
  a.origem = origem; a.tSemana = v.t; delete a.resp;
  if (a.dinheiro === 'dividido' && !podeDividir(v, a)) a.dinheiro = 'deposito';
}
/** A semana em frases curtas, uma por grupo de irmãos com as mesmas noites: "Caio e Lia dormem lá: sexta e sábado". */
export function frasesDaSemana71(v: Vida, a: Arco71, p: Proposta71 = a): string[] {
  const grupos = new Map<string, Pessoa[]>(), longe = modoDe71(a.perto) !== 'semana', X = v.pessoas[a.ex].nome;
  for (const f of menores71(v, a)) { const k = `${p.semana[f.id] ?? a.semana[f.id]}|${p.visita?.[f.id] ?? 'nada'}`; grupos.set(k, [...(grupos.get(k) ?? []), f]); }
  return [...grupos].map(([k, fs]) => {
    const [s, vis] = k.split('|') as [string, Visita71], F = listaNatural(fs.map(f => f.nome)), muitos = fs.length > 1, n = la(s);
    if (longe) { const cá = noitesCa71(s) >= 4; return `${F} ${muitos ? 'moram' : 'mora'} ${cá ? 'com você' : `com ${X}`}; ${cá ? 'lá' : 'aqui'}, ${NOME_VISITA71[vis].toLowerCase()}`; }
    const dorme = `${F} ${muitos ? 'dormem' : 'dorme'}`, poucos = n <= 3 ? 'l' : 'c';
    return n === 0 ? `${dorme} com você todas as noites` : n === 7 ? `${dorme} lá todas as noites` : `${dorme} ${n <= 3 ? 'lá' : 'aqui'}: ${listaNatural(DIAL71.filter((_x, q) => s[q] === poucos))}`;
  });
}
export const NOME_VISITA71: Record<Visita71, string> = { nada: 'Nenhuma visita', mes: 'Um fim de semana por mês', quinze: 'Um fim de semana sim, outro não', todo: 'Todo fim de semana', julho: 'Quinze dias nas férias', metade: 'Metade das férias', inteiras: 'As férias inteiras' };
export const visitasDoModo71 = (m: C71['modo']): Visita71[] => (m === 'fds' ? ['nada', 'mes', 'quinze', 'todo'] : ['nada', 'julho', 'metade', 'inteiras']);

const custoDoAdvogado71 = (v: Vida) => preco70(v, 9000);
/** Por que não há juiz para isto (ou nada, se há). */
export function semJuiz71(v: Vida, a: Arco71): string | undefined {
  const ex = v.pessoas[a.ex], mesmo = ex.genero === v.eu.genero;
  if (mesmo && (paisDaVida(v) === 'BR' ? v.t < UNIAO_ESTAVEL_MESMO_GENERO : casamentoImpedidoPelaLei(v, v.eu.genero, ex.genero))) return `A lei daqui ainda não reconhece vocês como família, e nem você nem ${ex.nome} quis pôr ${menores71(v, a).length > 1 ? 'as crianças' : 'uma criança'} num processo assim.`;
  if (a.perto === 'pais') return `Com ${ex.nome} em ${nomeLugar(ex.municipioId)}, nenhum advogado daqui prometeu resultado.`;
  return undefined;
}
interface Sentenca71 { p: Proposta71; favor: boolean; pesou: string[] }
function julgar(v: Vida, a: Arco71, meu: Proposta71, dele: Proposta71, advogado: boolean, r: Rng): Sentenca71 {
  const cs = menores71(v, a).map(f => contexto71(v, a, f)), c = cs[0], lei = leiDaGuarda71(paisDaVida(v), anoDe(v.t)), pesou: string[] = [];
  const prox = cs.reduce((s, x) => s + (v.vinculos[x.f.id]?.proximidade ?? 40), 0) / cs.length, comigo = cs.filter(x => mora(v, x.f.id)).length / cs.length;
  let p = 0.5 + (prox - 55) / 150 + (comigo - 0.5) * 0.24 + (advogado ? 0.08 : -0.12);
  pesou.push(`${cs.length > 1 ? 'as crianças já moravam' : `${c.F} já morava`} com ${comigo >= 0.5 ? 'você' : c.X}`);
  if (c.modo === 'semana' && c.plantaoEx.length && !c.avoEx && !c.parExMora) { p += 0.1; pesou.push(`as noites de trabalho de ${c.X}`); }
  if (c.modo === 'semana' && c.plantao.length && !c.avo && !c.par) { p -= 0.1; pesou.push('as suas noites de trabalho'); }
  if (FICHA57.ativa?.(v)) { p -= 0.15; pesou.push('a sua ficha'); }
  if (c.apertado) { p -= 0.05; pesou.push('a sua casa de um quarto só'); }
  if (lei.culpa && c.culpa) { p += c.culpa === 'eu' ? -0.25 : 0.22; pesou.push(c.culpa === 'eu' ? 'a sua traição, que a lei da época conta contra você' : `a traição de ${c.X}`); }
  const favor = r.chance(clamp(p, 0.12, 0.88));
  const semana: Record<string, string> = {}, visita: Record<string, Visita71> = {};
  for (const x of cs) {
    let n = lei.tipo === 'dois' ? (favor ? 3 : 4) : lei.tipo === 'pode' ? (favor ? clamp(la(meu.semana[x.f.id]), 2, 3) : clamp(la(dele.semana[x.f.id]), 3, 5)) : favor ? 2 : 5;
    if (x.i >= 12) {
      const gosta = (v.vinculos[x.f.id]?.proximidade ?? 50) + rngDe(v.id, 'casas71', 'ouvida', x.f.id).int(-20, 20) >= 55 ? 'c' : 'l';
      n = clamp(n + (gosta === 'c' ? -1 : 1) * (x.i >= 15 ? 2 : 1), 0, 7);
      pesou.push(`${x.F}, de ${x.i} anos, disse que prefere ficar mais ${gosta === 'c' ? 'com você' : `com ${x.X}`}`);
    }
    if (x.mama === 'c') { n = Math.min(n, 1); pesou.push(`${x.F} ainda mama`); }
    if (x.mama === 'l') { n = Math.max(n, 6); pesou.push(`${x.F} ainda mama`); }
    if (c.modo === 'semana') semana[x.f.id] = melhorSemana71(n, { plantao: x.plantao, plantaoEx: x.plantaoEx, perto: (favor ? meu : dele).semana[x.f.id] });
    else { semana[x.f.id] = n <= 3 ? 'ccccccc' : 'lllllll'; visita[x.f.id] = c.modo === 'fds' ? (lei.tipo === 'dois' ? 'todo' : 'quinze') : 'metade'; }
  }
  return { p: { semana, ...(c.modo !== 'semana' ? { visita } : {}) }, favor, pesou: [...new Set(pesou)].slice(0, 4) };
}
/** A decisão vale para os dois, gostem ou não. */
function sentenciar(v: Vida, a: Arco71, s: Sentenca71, prefixo: string): string {
  aplicarSemana(v, a, s.p, 'juiz');
  mexeTom(v, a.ex, -10);
  const fs = menores71(v, a), X = v.pessoas[a.ex].nome;
  const texto = `${prefixo} ${s.favor ? 'O juiz foi mais pelo que você pediu' : `O juiz foi mais pelo que ${X} pediu`}, e a semana agora é a que ele fixou. ${frasesDaSemana71(v, a).join('. ')}. Pesou: ${listaNatural(s.pesou)}.`;
  escrever(v, { texto, relevancia: 'marco', tema: 'familia', tom: s.favor ? 'bom' : 'ruim', pessoas: [a.ex, ...fs.map(f => f.id)], escolha: true });
  anota(v, `O juiz fixou a semana. ${frasesDaSemana71(v, a).join('. ')}.`, a.ex);
  return texto;
}

/* ------------------------------------------------------------------ o dinheiro e as datas */

const mediaCa = (v: Vida, a: Arco71) => { const fs = menores71(v, a); return fs.reduce((s, f) => s + noitesCa71(a.semana[f.id]), 0) / Math.max(1, fs.length); };
const podeDividir = (v: Vida, a: Arco71) => modoDe71(a.perto) === 'semana' && mediaCa(v, a) >= 2 && mediaCa(v, a) <= 5;
/** Quanto entra e quanto sai com este arco, pela mesma conta do orçamento. */
export function contaDoArco71(v: Vida, a: Arco71, modo: Dinheiro71 = a.dinheiro): { entra: number; sai: number } {
  const com: Vida = { ...v, casas71: { desde: v.t, pares: {}, casos: [], diario: [], antigos: [], ...v.casas71, arcos: [...(v.casas71?.arcos ?? []).filter(x => x.ex !== a.ex), { ...a, dinheiro: modo, ...(modo === 'folha' ? { atraso: 0 } : {}) }] } };
  const p = pensoes71(com, rendaPropriaMensal(v)), ids = Object.keys(a.semana);
  return { entra: Math.round(p.recebe.find(r => r.ex === a.ex)?.valor ?? 0), sai: Math.round(p.porFilho.filter(x => ids.includes(x.id)).reduce((s, x) => s + x.valor, 0)) };
}
function vereditoDoDinheiro(v: Vida, a: Arco71, valor: Dinheiro71): Veredito {
  const ex = v.pessoas[a.ex], ano = anoDe(v.t), c = contaDoArco71(v, a);
  if (a.dinheiro === valor) return bloqueio('incompativel', 'Já é assim.');
  if (valor === 'dividido') {
    if (!podeDividir(v, a)) return bloqueio('requisito', 'Só com pelo menos duas noites por semana em cada casa.');
    if (ex.renda <= 0) return bloqueio('requisito', `${ex.nome} está sem renda agora.`);
    if (tom71(v, a.ex) < 45) return bloqueio('requisito', `Vocês precisam se falar mais do que hoje: isso se acerta toda semana.`);
  }
  if (valor === 'folha') {
    const quemPaga = c.sai >= c.entra ? 'eu' : 'ex', e = v.trabalho.atual;
    if (ano < 1969) return bloqueio('impossivel', 'Isso ainda não se faz por aqui.');
    if (quemPaga === 'eu' ? !e || !['clt', 'servidor', 'militar'].includes(e.contrato) : !ex.ocupacaoId || ex.renda <= 0) return bloqueio('requisito', quemPaga === 'eu' ? 'Só com salário de carteira ou de cargo público.' : `Só se ${ex.nome} tiver salário fixo.`);
  }
  return PERMITIDO;
}
/** A festa de cada um dos dois lados; a mesma, quando a família é da mesma crença. */
export function festas71(v: Vida, ex: Pessoa): { sua: string; dele: string; mesma: boolean } {
  const pais = paisDaVida(v), padrao = ['SA', 'EG', 'MA', 'TR', 'ID', 'IR', 'PK', 'AE', 'DZ', 'MY'].includes(pais) ? 'o Eid al-Fitr' : pais === 'IN' ? 'o Diwali' : pais === 'IL' ? 'o Pessach' : ['JP', 'CN', 'KR', 'VN', 'TH', 'RU'].includes(pais) ? 'o Ano-Novo' : 'o Natal';
  const de = (c: string) => FESTAS71[c] ?? (CRENCAS14[c as keyof typeof CRENCAS14]?.grupo === 'sem' ? padrao : 'o Ano-Novo'), sua = de(crencaDe(v).atual), dele = de(crencaDaPessoa(v, ex));
  return { sua, dele, mesma: sua === dele };
}
/** Com quem a festa e as férias caem neste ano, quando alternam. */
export const vezDoAno71 = (v: Vida, a: Arco71, q: QualData71, t = v.t): 'c' | 'l' => ((anoDe(t) + (q === 'ferias' ? 1 : 0) + rngDe(v.id, 'casas71', 'vez', a.ex).int(0, 1)) % 2 ? 'c' : 'l');
export const JUNTOS71: Record<QualData71, number> = { festa: 58, aniversario: 42, ferias: 72 };

/* ------------------------------------------------------------------ a conversa difícil */

export const LUGARES71: Record<string, { rotulo: string; sobre: string; calor: number; custo?: number; quando?: (c: C71) => boolean }> = {
  cafe: { rotulo: 'Num café, no meio do caminho', sobre: 'Terreno neutro. Ninguém grita com garçom perto', calor: 0, quando: c => c.modo === 'semana' },
  mediador: { rotulo: 'Com uma mediadora', sobre: 'Começa mais calma', calor: -1, custo: 320, quando: c => c.modo === 'semana' && c.ano >= 1990 },
  portao: { rotulo: 'No portão, na hora da troca', sobre: 'Começa mais tensa, e as crianças ouvem', calor: 1, quando: c => c.modo === 'semana' },
  avo: { rotulo: 'Na mesa da sua família', sobre: 'Alguém segura a conversa; alguém também dá palpite', calor: 0, quando: c => c.modo === 'semana' && !!c.avo && c.ano < 1990 },
  tela: { rotulo: 'Por chamada de vídeo', sobre: 'Dá para desligar, e os dois sabem', calor: 0, quando: c => c.modo !== 'semana' && c.ano >= 2012 },
  telefone: { rotulo: 'Por telefone', sobre: 'Sem ver a cara, tudo parece bronca', calor: 1, quando: c => c.modo !== 'semana' && c.tel },
  carta: { rotulo: 'Por carta', sobre: 'Devagar. Dá tempo de riscar a pior frase', calor: -1, quando: c => c.modo !== 'semana' && c.ano < 1995 }
};
export interface Conversa71 { titulo: string; onde: string; falas: { eu: boolean; texto: string }[]; calor: number; pausou: boolean; opcoes: { id: 'o' | 'p' | 'c' | 'v'; rotulo: string; efeito: string }[]; fim?: 'acordo' | 'depois' | 'porta' }
const assuntoDe = (id: string): Assunto71 | undefined => ASSUNTOS71.find(x => x.id === id);
const maisVelho = (v: Vida, a: Arco71): C71 => contexto71(v, a, menores71(v, a)[0]);
/** O caso é uma sequência de letras: a mesma sequência dá sempre a mesma conversa. */
export function conversa71(v: Vida, a: Arco71): Conversa71 | undefined {
  const k = a.conversa, as = k && assuntoDe(k.assunto);
  if (!k || !as || !menores71(v, a).length) return undefined;
  const c = maisVelho(v, a), g = c.ex.temperamento.afabilidade;
  // O clima de quando a conversa começou: o fim dela muda o clima, e a tela relê a mesma sequência.
  let calor = clamp((k.tom < 36 ? 2 : k.tom < 52 ? 1 : 0) + (LUGARES71[k.onde]?.calor ?? 0), 0, 5), avanco = 0, ouviu = false, pausou = false, rodada = 0;
  const falas: Conversa71['falas'] = [], parte = (): Omit<Assunto71, 'id' | 'quando' | 'titulo'> => (rodada === 0 ? as : rodada === 1 ? segunda71(c, calor) : terceira71(c, calor));
  let atual = parte();
  falas.push({ eu: false, texto: atual.abre(c) });
  for (const j of k.js) {
    if (j === 'v') { pausou = true; calor = Math.max(0, calor - 2); falas.push({ eu: true, texto: k.onde === 'carta' ? 'Você deixou a carta na gaveta por uma semana.' : k.onde === 'tela' || k.onde === 'telefone' ? '"Te ligo em dez minutos."' : 'Você deu uma volta no quarteirão.' }); continue; }
    falas.push({ eu: true, texto: (j === 'o' ? atual.ouvir : j === 'p' ? atual.pedir : atual.cobrar)(c) });
    if (j === 'o') { calor = Math.max(0, calor - 1); ouviu = true; avanco += 0.5; }
    if (j === 'p') { if (ouviu || calor <= 1) avanco += 1.5; else calor += 1; }
    if (j === 'c') { calor += g < 0 ? 2 : 1.5; avanco += c.ex.temperamento.estabilidade > 0.3 ? 0.5 : 0; ouviu = false; }
    calor = clamp(calor, 0, 5); rodada++;
    if (calor >= 5 || rodada >= 3) break;
    atual = parte();
    falas.push({ eu: false, texto: atual.abre(c) });
  }
  const fim = calor >= 5 ? 'porta' as const : rodada >= 3 ? (avanco >= 2.5 && calor <= 3 ? 'acordo' as const : 'depois' as const) : undefined;
  return {
    titulo: as.titulo(c), onde: LUGARES71[k.onde]?.rotulo ?? '', falas, calor: Math.round(calor), pausou, fim,
    opcoes: fim ? [] : [
      { id: 'o', rotulo: atual.ouvir(c), efeito: 'Ouvir. A conversa esfria um pouco' },
      { id: 'p', rotulo: atual.pedir(c), efeito: ouviu || calor <= 1 ? 'Pedir. Agora a pessoa escuta' : 'Pedir sem ter ouvido. Pode esquentar' },
      { id: 'c', rotulo: atual.cobrar(c), efeito: 'Cobrar. Esquenta' },
      ...(!pausou && calor >= 2 ? [{ id: 'v' as const, rotulo: k.onde === 'carta' ? 'Esperar uma semana para responder' : c.modo === 'semana' ? 'Pedir dez minutos e dar uma volta' : 'Ligar de novo em dez minutos', efeito: 'Uma vez só. Esfria bastante' }] : [])
    ]
  };
}
export const assuntosParaConversar71 = (v: Vida, a: Arco71): { id: string; titulo: string }[] => { const c = maisVelho(v, a); return ASSUNTOS71.filter(x => x.quando(c)).slice(0, 5).map(x => ({ id: x.id, titulo: x.titulo(c) })); };
export const lugaresParaConversar71 = (v: Vida, a: Arco71): { id: string; rotulo: string; sobre: string; custo: number }[] => { const c = maisVelho(v, a); return Object.entries(LUGARES71).filter(([, l]) => !l.quando || l.quando(c)).map(([id, l]) => ({ id, rotulo: l.rotulo, sobre: l.sobre, custo: preco70(v, l.custo ?? 0) })); };
export const conversouNesteAno71 = (v: Vida, a: Arco71): boolean => !!a.conversa && anoDe(a.conversa.t) === anoDe(v.t);

/* ------------------------------------------------------------------ o que aconteceu */

export function casosNaTela71(v: Vida): CasoNaTela71[] {
  return casosVivos71(v).flatMap(k => {
    if (!k.ex) return situacaoDoEnteado71(v, k);
    const a = arco71(v, k.ex), f = v.pessoas[k.f], d = SITUACOES71.find(s => s.id === k.id);
    if (!a || !d || !f?.vivo || a.semana[f.id] === undefined) return [];
    const c = contexto71(v, a, f);
    // A semana, o bicho ou a casa mudaram no meio do ano: o que não existe mais não pede decisão.
    if (!d.quando(c)) return [];
    return [{ id: k.id, f, ex: c.ex, titulo: d.titulo(c), texto: d.texto(c), opcoes: d.opcoes.filter(o => !o.quando || o.quando(c)).map(o => ({ id: o.id, rotulo: typeof o.rotulo === 'string' ? o.rotulo : o.rotulo(c), efeito: dizer71(v, o.e, { f: c.F, ex: c.X, par: c.par?.nome }), custo: preco70(v, o.e.custo ?? 0) })) }];
  });
}
function mudarNoites(v: Vida, a: Arco71, f: Pessoa, x: Ef71['x']): void {
  const c = contexto71(v, a, f), n = la(c.s), semana: Record<string, string> = {};
  if (c.modo !== 'semana') return;
  const o = { plantao: c.plantao, plantaoEx: c.avoEx || c.parExMora ? [] : c.plantaoEx, perto: c.s };
  if (x === 'mais_la' || x === 'menos_la') {
    const d = x === 'mais_la' ? 1 : -1;
    for (const g of c.menores) if (g.id === f.id || a.semana[g.id] === c.s) semana[g.id] = melhorSemana71(clamp(n + d, 0, 7), o);
  } else if (x === 'juntar') for (const g of c.menores) { if (!contexto71(v, a, g).mama) semana[g.id] = melhorSemana71(n, { ...o, perto: undefined }); }
  else semana[f.id] = x === 'mora_la' ? 'llllccl' : 'ccccccc';
  aplicarSemana(v, a, { semana }, 'acordo');
}
function fazerCaso(v: Vida, id: string, fId: string, opcao: string): string {
  const s = casasDe71(v), k = s.casos.find(x => x.id === id && x.f === fId)!;
  s.casos = s.casos.filter(x => x !== k);
  if (!k.ex) { const t = fazerCasoDoEnteado71(v, k, opcao); anota(v, t); return t; }
  const a = abrir(v, k.ex), f = v.pessoas[fId], d = SITUACOES71.find(x => x.id === id)!, c = contexto71(v, a, f), o = d.opcoes.find(x => x.id === opcao)!, e = o.e;
  const depois = o.depois(c), titulo = d.titulo(c);
  for (const g of c.menores) { const q = (g.id === f.id ? e.f ?? 0 : 0) + (e.todos ?? 0); if (q) a.bem[g.id] = clamp((a.bem[g.id] ?? 0) + q, -30, 30); }
  mexeTom(v, a.ex, e.tom ?? 0);
  laco70(v, f.id, e.laco); if (c.par) laco70(v, c.par.id, e.par);
  gastar70(v, `As duas casas de ${c.F}`, preco70(v, e.custo ?? 0));
  humor70(v, { feliz: e.feliz, estresse: e.estresse });
  if (e.x === 'quita') a.atraso = undefined; else if (e.x === 'folha') { a.dinheiro = 'folha'; a.atraso = undefined; } else if (e.x === 'bicho_vai') a.bicho = c.pet?.id; else if (e.x) mudarNoites(v, a, f, e.x);
  lembrarCom(v, f.id, depois, (e.f ?? 0) < 0 ? 'conflito' : 'casa', 1);
  escrever(v, { texto: `${titulo}. ${depois}`, relevancia: 'cotidiano', tema: 'familia', tom: (e.f ?? 0) + (e.tom ?? 0) < 0 ? 'ruim' : 'neutro', pessoas: [f.id, a.ex], escolha: true });
  anota(v, depois, a.ex);
  return depois;
}

/* ------------------------------------------------------------------ as ações */

const mesma = (a: Arco71, p: Proposta71, fs: Pessoa[]) => fs.every(f => p.semana[f.id] === a.semana[f.id] && (p.visita?.[f.id] ?? a.visita?.[f.id]) === a.visita?.[f.id]);
export function dispCasas71(v: Vida, op: OpCasas71): Veredito {
  const nao = presoOuMenor70(v, idade(v), 18);
  if (nao) return nao;
  if (op.acao === 'caso') {
    const k = casosNaTela71(v).find(x => x.id === op.id && x.f.id === op.f), o = k?.opcoes.find(x => x.id === op.opcao);
    return !k || !o ? bloqueio('impossivel', 'Isso já passou.') : podePagar70(v, o.custo);
  }
  const a = arco71(v, op.ex);
  if (!a || a.suspensa) return bloqueio('impossivel', 'Não há combinado com essa pessoa agora.');
  const fs = menores71(v, a), modo = modoDe71(a.perto), X = v.pessoas[a.ex].nome;
  if (naEstrada70(v) && op.acao !== 'data') return bloqueio('incompativel', 'Você está viajando. Isso se resolve na volta.');
  switch (op.acao) {
    case 'propor': {
      if (a.processo) return bloqueio('incompativel', `${X} entrou na Justiça: responda a isso primeiro.`);
      if (!fs.every(f => /^[cl]{7}$/.test(op.semana[f.id] ?? '')) || Object.keys(op.semana).some(id => !fs.some(f => f.id === id))) return bloqueio('impossivel', 'Falta dizer onde cada criança dorme.');
      if (modo !== 'semana' && !fs.every(f => /^(c{7}|l{7})$/.test(op.semana[f.id]) && visitasDoModo71(modo).includes(op.visita?.[f.id] as Visita71))) return bloqueio('impossivel', `Com ${X} ${PERTO71[a.perto]}, não dá para trocar de casa no meio da semana.`);
      if (mesma(a, op, fs)) return bloqueio('incompativel', 'É a semana que já vale. Mude alguma noite.');
      if (a.propos?.[0] === anoDe(v.t) && a.propos[1] >= 3) return bloqueio('incompativel', `Três propostas em um ano. ${X} pediu para deixar para o ano que vem.`);
      return PERMITIDO;
    }
    case 'responder': {
      if (!a.resp) return bloqueio('impossivel', 'Não há proposta na mesa.');
      if (op.como === 'fechar') return a.resp.tipo === 'nao' ? bloqueio('impossivel', `${X} disse não.`) : PERMITIDO;
      if (op.como === 'insistir') {
        if (a.resp.tipo === 'sim') return bloqueio('impossivel', 'Vocês já concordaram.');
        if (a.origem === 'juiz') return bloqueio('incompativel', 'A semana de hoje é ordem do juiz. Ninguém muda por conta própria.');
        return fs.every(f => mora(v, f.id) || a.resp!.pede.semana[f.id] === a.semana[f.id]) ? PERMITIDO : bloqueio('requisito', `Quem mora com ${X} não muda de casa sem ${X} ou um juiz.`);
      }
      if (op.como === 'juiz') { const s = semJuiz71(v, a); return a.resp.tipo === 'sim' ? bloqueio('impossivel', 'Vocês já concordaram.') : s ? bloqueio('requisito', s) : podePagar70(v, custoDoAdvogado71(v)); }
      return PERMITIDO;
    }
    case 'processo': return !a.processo ? bloqueio('impossivel', 'Não há processo aberto.') : op.como === 'advogado' ? podePagar70(v, custoDoAdvogado71(v)) : PERMITIDO;
    case 'dinheiro': return vereditoDoDinheiro(v, a, op.valor);
    case 'data': {
      if ((a.datas[op.qual] ?? 'alterna') === op.valor) return bloqueio('incompativel', 'Já é esse o combinado.');
      if (op.valor === 'juntos' && modo === 'ferias') return bloqueio('requisito', `Com ${X} ${PERTO71[a.perto]}, não dá.`);
      if (op.valor === 'juntos' && tom71(v, a.ex) < JUNTOS71[op.qual]) return bloqueio('requisito', `O clima entre vocês ainda não deixa. Precisa ${op.qual === 'ferias' ? 'ser de parceria' : 'melhorar'}.`);
      return PERMITIDO;
    }
    case 'conversar': {
      if (conversouNesteAno71(v, a)) return bloqueio('incompativel', 'Vocês já tiveram essa conversa neste ano.');
      const l = lugaresParaConversar71(v, a).find(x => x.id === op.onde);
      return !l || !assuntosParaConversar71(v, a).some(x => x.id === op.assunto) ? bloqueio('impossivel', 'Esse assunto não existe agora.') : podePagar70(v, l.custo);
    }
    case 'dizer': { const c = conversa71(v, a); return c?.opcoes.some(o => o.id === op.como) ? PERMITIDO : bloqueio('impossivel', 'A conversa já acabou.'); }
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

export function fazerCasas71(v: Vida, op: OpCasas71): string {
  const texto = agir(v, op), tela = casosNaTela71(v);
  if (v.casas71) v.casas71.casos = v.casas71.casos.filter(k => tela.some(x => x.id === k.id && x.f.id === k.f));
  return texto;
}
function agir(v: Vida, op: OpCasas71): string {
  if (op.acao === 'caso') return fazerCaso(v, op.id, op.f, op.opcao);
  const a = abrir(v, op.ex), X = v.pessoas[a.ex].nome, fs = menores71(v, a);
  switch (op.acao) {
    case 'propor': {
      a.propos = [anoDe(v.t), a.propos?.[0] === anoDe(v.t) ? a.propos[1] + 1 : 1];
      a.resp = avaliar71(v, a, { semana: { ...op.semana }, ...(op.visita ? { visita: { ...op.visita } } : {}) });
      return `${X}: "${a.resp.fala}"`;
    }
    case 'responder': {
      const r = a.resp!;
      if (op.como === 'largar') { delete a.resp; return 'A conversa fica para depois. Vale a semana de antes.'; }
      if (op.como === 'juiz') {
        gastar70(v, 'Advogado (a semana dos filhos)', custoDoAdvogado71(v));
        return sentenciar(v, a, julgar(v, a, r.pede, r.contra ?? pedidoDoEx(v, a), true, rngDe(v.id, 'casas71', 'juiz', a.ex, v.t)), 'Vocês não chegaram a um acordo, e você levou o caso à Justiça.');
      }
      if (op.como === 'insistir') {
        aplicarSemana(v, a, r.pede, 'imposta'); mexeTom(v, a.ex, -14);
        const texto = `Sem acordo com ${X}, a semana ${fs.length > 1 ? 'das crianças' : `de ${fs[0].nome}`} ficou como você quis. ${X} disse que não concorda.`;
        escrever(v, { texto, relevancia: 'biografia', tema: 'familia', tom: 'ruim', pessoas: [a.ex, ...fs.map(f => f.id)], escolha: true }); anota(v, texto, a.ex);
        return texto;
      }
      const trocou = r.tipo === 'troca';
      aplicarSemana(v, a, trocou ? r.contra! : r.pede, 'acordo'); mexeTom(v, a.ex, trocou ? 9 : 7);
      const texto = `Você e ${X} fecharam a semana${trocou ? `, com a troca que ${X} pediu` : ''}. ${frasesDaSemana71(v, a).join('. ')}.`;
      escrever(v, { texto, relevancia: 'biografia', tema: 'familia', tom: 'bom', pessoas: [a.ex, ...fs.map(f => f.id)], escolha: true }); anota(v, texto, a.ex);
      return texto;
    }
    case 'processo': {
      const pede = a.processo!.pede; delete a.processo; delete a.resp;
      if (op.como === 'aceitar') {
        aplicarSemana(v, a, pede, 'acordo'); mexeTom(v, a.ex, 6);
        const texto = `Você aceitou o que ${X} pediu, antes da audiência. ${frasesDaSemana71(v, a).join('. ')}.`;
        escrever(v, { texto, relevancia: 'biografia', tema: 'familia', tom: 'neutro', pessoas: [a.ex, ...fs.map(f => f.id)], escolha: true }); anota(v, texto, a.ex);
        return texto;
      }
      if (op.como === 'advogado') gastar70(v, 'Advogado (a semana dos filhos)', custoDoAdvogado71(v));
      return sentenciar(v, a, julgar(v, a, { semana: { ...a.semana }, visita: a.visita }, pede, op.como === 'advogado', rngDe(v.id, 'casas71', 'juiz', a.ex, v.t)), op.como === 'advogado' ? `${X} entrou na Justiça, e você se defendeu com advogado.` : `${X} entrou na Justiça, e você foi à audiência sem advogado.`);
    }
    case 'dinheiro': {
      a.dinheiro = op.valor;
      if (op.valor === 'folha') { mexeTom(v, a.ex, -5); a.atraso = undefined; } else if (op.valor === 'dividido') mexeTom(v, a.ex, 4);
      const texto = op.valor === 'folha' ? 'O valor passou a sair direto do salário, no dia do pagamento.' : op.valor === 'dividido' ? `Você e ${X} dividiram por assunto: escola de um lado, saúde do outro. Sobra um acerto pequeno por mês.` : 'O combinado voltou a ser o depósito do mês.';
      anota(v, texto, a.ex);
      return texto;
    }
    case 'data': { a.datas[op.qual] = op.valor; return 'Combinado. Vale a partir deste ano.'; }
    case 'conversar': {
      const l = lugaresParaConversar71(v, a).find(x => x.id === op.onde)!;
      gastar70(v, 'Mediação', l.custo);
      a.conversa = { assunto: op.assunto, onde: op.onde, js: '', t: v.t, tom: tom71(v, a.ex) };
      return conversa71(v, a)!.falas[0].texto;
    }
    case 'dizer': {
      a.conversa!.js += op.como;
      const c = conversa71(v, a)!;
      if (!c.fim) return c.falas[c.falas.length - 1].texto;
      // No meio da frase, só a primeira letra baixa, e nunca a de um nome.
      const assuntoNoMeio = /^(par|par_meu)$/.test(a.conversa!.assunto) ? c.titulo : c.titulo.charAt(0).toLowerCase() + c.titulo.slice(1);
      const texto = c.fim === 'acordo' ? `Você e ${X} se acertaram sobre isto: ${assuntoNoMeio}.` : c.fim === 'depois' ? `Você e ${X} conversaram sobre isto: ${assuntoNoMeio}. Não resolveram, e ninguém bateu a porta.` : `A conversa com ${X} acabou em porta batida.`;
      const noPortao = a.conversa!.onde === 'portao' && c.calor >= 3;
      mexeTom(v, a.ex, c.fim === 'acordo' ? 13 : c.fim === 'depois' ? 3 : -9);
      if (c.fim === 'acordo') { if (a.conversa!.assunto === 'atraso') a.atraso = undefined; if (a.origem === 'imposta') a.origem = 'acordo'; }
      if (noPortao) for (const f of fs) a.bem[f.id] = clamp((a.bem[f.id] ?? 0) - 6, -30, 30);
      escrever(v, { texto: `${texto}${noPortao ? ` ${listaNatural(fs.map(f => f.nome))} ${fs.length > 1 ? 'ouviram' : 'ouviu'}.` : ''}`, relevancia: 'cotidiano', tema: 'familia', tom: c.fim === 'porta' ? 'ruim' : c.fim === 'acordo' ? 'bom' : 'neutro', pessoas: [a.ex], escolha: true });
      anota(v, texto, a.ex);
      return `${texto}${noPortao ? ` ${listaNatural(fs.map(f => f.nome))} ${fs.length > 1 ? 'ouviram' : 'ouviu'}.` : ''}`;
    }
  }
}
registrarExtra38(['casas71'], dispCasas71, fazerCasas71);
/** Só o que tem prazo: o processo que o outro lado abriu. O resto não segura o modo rápido. */
ESPERAS58.push(v => { const a = v.casas71?.arcos.find(x => x.processo && v.pessoas[x.ex]?.vivo && !x.suspensa); return a ? { id: `casas71:${a.ex}:${a.processo!.t}`, titulo: `${v.pessoas[a.ex].nome} foi à Justiça pela semana dos filhos`, onde: 'Pessoas · Duas casas' } : undefined; });

/* ------------------------------------------------------------------ o ano */

registrarGanchoAntesDoAno43(v => {
  const s = v.casas71;
  if (!s || v.morte) return;
  for (const a of s.arcos) {
    if (!v.pessoas[a.ex]?.vivo || !menores71(v, a).length) continue;
    delete a.resp;
    if (a.processo && !a.suspensa) { const pede = a.processo.pede; delete a.processo; sentenciar(v, a, julgar(v, a, { semana: { ...a.semana }, visita: a.visita }, pede, false, rngDe(v.id, 'casas71', 'juiz', a.ex, v.t)), `A audiência que ${v.pessoas[a.ex].nome} pediu aconteceu sem uma resposta sua.`); }
  }
  // O que ninguém respondeu passou, sem castigo grande: alguém resolveu do jeito que deu.
  for (const k of s.casos) { const x = casosNaTela71(v).find(q => q.id === k.id && q.f.id === k.f); if (x) { anota(v, `"${x.titulo.replace(/"/g, '')}" passou sem uma decisão sua${x.ex ? `, e ${x.ex.nome} resolveu do jeito que deu` : ''}.`, k.ex); if (k.ex) mexeTom(v, k.ex, -2); } }
  s.casos = [];
});

const FESTA_DO_ANO: Record<'c' | 'l' | 'juntos', ((F: string, X: string, festa: string) => string)[]> = {
  c: [(F, _X, o) => `${cap70(o)} foi na sua casa, com ${F}.`, (F, X, o) => `${F} passou ${o} com você e levou um prato coberto para ${X}.`, (F, X, o) => `Na véspera, ${X} trouxe ${F} de roupa nova. ${cap70(o)} foi com você.`],
  l: [(F, X, o) => `${cap70(o)} foi com ${X}. Você viu ${F} no dia seguinte.`, (F, X, o) => `${F} passou ${o} na casa de ${X}. A sua mesa teve um prato a menos.`, (F, X, o) => `${F} saiu de mochila na véspera: ${o} era a vez de ${X}.`],
  juntos: [(F, X, o) => `Vocês passaram ${o} na mesma mesa: você, ${X} e ${F}.`, (F, X, o) => `${X} trouxe a sobremesa. ${F} contou para todo mundo que ${o} foi com a família inteira.`]
};
function datasDoAno(v: Vida, a: Arco71, r: Rng): void {
  const ex = v.pessoas[a.ex], fs = menores71(v, a), F = listaNatural(fs.map(f => f.nome)), fe = festas71(v, ex), tom = tom71(v, a.ex), t = v.t - 6;
  if (modoDe71(a.perto) === 'ferias' || (a.visita && fs.every(f => a.visita![f.id] === 'nada'))) return;
  let q: Data71 = a.datas.festa ?? 'alterna';
  if (q === 'juntos' && tom < JUNTOS71.festa - 8) { a.datas.festa = 'alterna'; q = 'alterna'; anota(v, `Neste ano não deu para juntar todo mundo: o clima com ${ex.nome} não deixou.`, a.ex); }
  if (!fe.mesma && q === 'alterna') { anota(v, `${F} teve duas festas: ${fe.sua} com você, ${fe.dele} com ${ex.nome}.`, a.ex); for (const f of fs) a.bem[f.id] = clamp((a.bem[f.id] ?? 0) + 2, -30, 30); return; }
  const onde = q === 'alterna' ? vezDoAno71(v, a, 'festa', t) : q;
  anota(v, r.pick(FESTA_DO_ANO[onde])(F, ex.nome, fe.sua), a.ex);
  if (onde === 'juntos') { for (const f of fs) a.bem[f.id] = clamp((a.bem[f.id] ?? 0) + 5, -30, 30); mexeTom(v, a.ex, 2); }
  // Sempre do mesmo lado: a criança sente, e quem ficou sem também.
  if (q === 'c') mexeTom(v, a.ex, -4);
  if (q === 'l') humor70(v, { feliz: -2 });
  if (a.datas.aniversario === 'juntos' && tom >= JUNTOS71.aniversario - 8) for (const f of fs) a.bem[f.id] = clamp((a.bem[f.id] ?? 0) + 3, -30, 30);
  if (a.datas.ferias === 'juntos' && tom >= JUNTOS71.ferias - 8) { for (const f of fs) a.bem[f.id] = clamp((a.bem[f.id] ?? 0) + 6, -30, 30); humor70(v, { feliz: 2 }); }
}

function fechar(v: Vida, s: Casas71, a: Arco71, porque: 'cresceram' | 'morte' | 'voltaram' | 'sem'): void {
  const ex = v.pessoas[a.ex], nome = ex?.nome ?? 'Alguém', anos = Math.max(1, Math.round((v.t - a.desde) / 12)), tom = tomEmPalavras71(tom71(v, a.ex)).toLowerCase();
  const texto = porque === 'cresceram' ? `Ninguém mais precisa de semana combinada. Foram ${anos} ${anos === 1 ? 'ano' : 'anos'} de duas casas com ${nome}, e terminou assim: ${tom}.` : porque === 'morte' ? `${nome} morreu, e a outra casa deixou de existir.` : porque === 'voltaram' ? `Você e ${nome} voltaram a morar juntos: uma casa só.` : `O combinado com ${nome} acabou.`;
  s.arcos = s.arcos.filter(x => x !== a); s.casos = s.casos.filter(k => k.ex !== a.ex);
  s.antigos = [...s.antigos, { ex: a.ex, nome, de: a.desde, ate: v.t, texto }].slice(-6);
  if (porque === 'cresceram') escrever(v, { texto, relevancia: 'biografia', tema: 'familia', tom: tom71(v, a.ex) >= 52 ? 'bom' : 'neutro', pessoas: [a.ex] });
}
const vemMorar = (v: Vida, f: Pessoa) => { const vin = v.vinculos[f.id]; if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); f.municipioId = v.moradia.municipioId; delete v.fatos[`guarda_outro_${f.id}`]; };

export function anoDasCasas71(v: Vida): void {
  if (v.morte || idade(v) < 18) return;
  const preso = !!v.justica?.prisao;
  if (preso) { for (const a of v.casas71?.arcos ?? []) { a.suspensa = 'prisao'; delete a.processo; delete a.resp; } if (v.casas71) v.casas71.casos = []; return; }
  anoDosEnteados71(v, x => anota(v, x));
  const lados = outrosLados71(v);
  if (!lados.length && !v.casas71) return;
  const s = casasDe71(v), r = rngDe(v.id, 'casas71', 'ano', v.t);
  // O que acabou: cresceram, a outra pessoa morreu, os dois voltaram.
  for (const a of [...s.arcos]) {
    if (lados.some(x => x.ex.id === a.ex)) continue;
    const ex = v.pessoas[a.ex], fs = menores71(v, a);
    if (!ex?.vivo && fs.length) {
      for (const f of fs) if (!mora(v, f.id)) { vemMorar(v, f); escrever(v, { texto: `Sem ${ex?.nome ?? 'a outra pessoa'}, ${f.nome} veio morar com você.`, relevancia: 'marco', tema: 'familia', tom: 'neutro', pessoas: [f.id] }); }
      fechar(v, s, a, 'morte');
    } else if (fs.length && ex && mora(v, ex.id)) { for (const f of fs) vemMorar(v, f); fechar(v, s, a, 'voltaram'); }
    else fechar(v, s, a, fs.length ? 'sem' : 'cresceram');
  }
  let livre = !naEstrada70(v);
  for (const { ex, filhos } of lados) {
    const novo = !s.arcos.some(x => x.ex === ex.id), a = abrir(v, ex.id), vinEx = v.vinculos[ex.id];
    // Quem fez dezoito sai da semana, com o que ficou.
    for (const id of Object.keys(a.semana)) if (!filhos.some(f => f.id === id)) {
      const f = v.pessoas[id];
      if (f?.vivo && v.vinculos[id] && idadePessoa(v, f) >= 18) { const bem = sente71(v, { ...a, semana: { ...a.semana } }, f).n; lembrarCom(v, id, bem >= 60 ? 'Cresceu com duas casas e uma chave de cada.' : 'Cresceu entre duas casas, com a mochila sempre pronta.', 'casa', 2); laco70(v, id, bem >= 60 ? 3 : -3); }
      delete a.semana[id]; delete a.bem[id]; if (a.visita) delete a.visita[id];
    }
    if (a.suspensa) {
      delete a.suspensa;
      const modo = modoDe71(a.perto);
      for (const f of filhos) a.semana[f.id] = mora(v, f.id) ? a.semana[f.id] : modo === 'semana' ? 'llllccl' : 'lllllll';
      if (filhos.some(f => !mora(v, f.id))) { a.origem = 'costume'; anota(v, `Você saiu da prisão. ${filhos.length > 1 ? 'As crianças estavam' : `${filhos[0].nome} estava`} com ${ex.nome}, e as visitas recomeçam aos poucos.`, ex.id); }
    }
    // A distância mudou: a semana de antes já não cabe.
    const perto = perto71(v, ex);
    if (perto !== a.perto) {
      const antes = modoDe71(a.perto), modo = modoDe71(perto); a.perto = perto;
      if (antes !== modo) {
        const p = arcoPadrao(v, ex, filhos); a.semana = p.semana; a.visita = p.visita; a.origem = 'costume'; a.tSemana = v.t; delete a.processo; delete a.bicho;
        if (a.dinheiro === 'dividido') a.dinheiro = 'deposito';
        if (modo !== 'semana') { mexeTom(v, ex.id, -8); anota(v, `As duas casas agora ficam em cidades diferentes. A semana dividida acabou: ficaram ${modo === 'fds' ? 'os fins de semana' : 'as férias'}.`, ex.id); }
        else anota(v, 'As duas casas voltaram a ficar na mesma cidade, e a semana pode ser dividida de novo.', ex.id);
      }
    }
    // Outra parte da vida mudou a casa de uma criança: vale a casa.
    for (const f of filhos) if ((noitesCa71(a.semana[f.id]) >= 4) !== mora(v, f.id)) a.semana[f.id] = padraoDaCasa(modoDe71(a.perto), mora(v, f.id), !!vinEx.ruptura);
    if (a.bicho && !v.pessoas[a.bicho]?.vivo) delete a.bicho;
    vinEx.tUltimoContato = v.t;
    for (const id of Object.keys(a.bem)) { a.bem[id] = Math.round(a.bem[id] * 0.7); if (!a.bem[id]) delete a.bem[id]; }
    if (!novo) datasDoAno(v, a, r);
    // Como estão as crianças pesa no laço e na sua cabeça.
    const ns = filhos.map(f => ({ f, n: sente71(v, a, f).n }));
    for (const { f, n } of ns) v.vinculos[f.id].proximidade = clamp(v.vinculos[f.id].proximidade + Math.round((n - 58) / 14));
    if (ns.some(x => x.n < 38)) humor70(v, { estresse: 3, feliz: -1 });
    // O dinheiro que atrasa: só de quem deposita e tem o jeito, ou o aperto, de atrasar.
    if (a.dinheiro === 'deposito' && contaDoArco71(v, a).entra > 0) {
      if (a.atraso) a.atraso = r.chance(0.5) ? undefined : Math.min(6, a.atraso + 1);
      else if (r.chance(clamp(0.1 - ex.temperamento.responsabilidade * 0.14 + (ex.npc19?.divida ? 0.08 : 0), 0.01, 0.3))) a.atraso = r.int(2, 4);
    } else delete a.atraso;
    // Sem acordo de verdade e com o clima no chão, o outro lado procura o juiz.
    const quis = a.origem === 'costume' || a.origem === 'imposta', tom = tom71(v, ex.id);
    if (livre && !novo && !a.processo && !semJuiz71(v, a) && !vinEx.ruptura && (a.origem !== 'juiz' || v.t - a.tSemana >= 48) && tom < 42 && (quis || tom < 28)) {
      const pede = pedidoDoEx(v, a), dif = filhos.reduce((m, f) => m + la(pede.semana[f.id]) - la(a.semana[f.id]), 0) / filhos.length, visitaMais = !!pede.visita && filhos.some(f => mora(v, f.id) && pede.visita![f.id] !== a.visita?.[f.id]);
      if ((dif >= 1 || visitaMais) && r.chance(a.origem === 'imposta' ? 0.55 : 0.25)) { a.processo = { t: v.t, pede }; livre = false; }
    }
    // O que pede decisão: quase todo ano no começo, depois só de vez em quando.
    if (livre && !a.processo && r.chance(v.t - a.desde < 36 ? 0.95 : 0.5)) {
      const cs = filhos.map(f => contexto71(v, a, f)), k = sortear71(v, 'casas', SITUACOES71.filter(d => cs.some(c => d.quando(c))).map(d => ({ id: d.id, peso: d.peso, regra: d.regra })), undefined, r), d = k && SITUACOES71.find(x => x.id === k.id)!;
      if (d) { const c = r.pick(cs.filter(q => d.quando(q))); s.casos.push({ id: d.id, t: v.t, ex: ex.id, f: c.f.id, par: parceiro(v)?.p.id }); livre = false; }
    }
  }
  if (!s.casos.length && !naEstrada70(v)) { const k = sortearCasoDoEnteado71(v, r); if (k) s.casos.push(k); }
}
registrarGanchoDoAno39(v => anoDasCasas71(v));
