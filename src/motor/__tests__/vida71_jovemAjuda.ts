/** VIDA 71 · as vidas bem diferentes usadas nos testes da adolescência e do intercâmbio. */
import { entrarNaBase } from '../sistemas/esporte';
import { remuneracaoDaBase30, transferirNaBase30 } from '../sistemas/base30';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import type { Acao } from '../acoes';
import { disponibilidade, executar } from '../acoes';
import { OCUPACOES } from '../dados/ocupacoes';
import { idade } from '../nucleo';
import { podeTentar } from '../plausibilidade';
import { criarRng } from '../rng';
import { contratar } from '../sistemas/trabalho';
import type { Vida } from '../tipos';
import { nova, responderTudo, viverAte } from './ajuda';
import * as C from './cenarios';

export const op71 = (o: string, x: object): Acao => ({ tipo: 'personalizar', op: { o, ...x } } as unknown as Acao);
export const pode71 = (v: Vida, o: string, x: object) => podeTentar(disponibilidade(v, op71(o, x)));
export const faz71 = (v: Vida, o: string, x: object): Vida => { const d = disponibilidade(v, op71(o, x)); if (!podeTentar(d)) throw new Error(`${JSON.stringify(x)}: ${d.motivo}`); return executar(v, op71(o, x)).vida; };
/** Uma vida que chega viva à idade pedida, sem decisão aberta e sem o que o ano já tenha aberto. */
export function jovem71(i: number, o: Parameters<typeof nova>[0] = {}): Vida {
  let s = o.semente ?? 100, v = responderTudo(viverAte(nova({ ...o, semente: s }), i));
  while (v.morte || idade(v) !== i || v.justica?.prisao) v = responderTudo(viverAte(nova({ ...o, semente: ++s }), i));
  v.momento = null; v.jovem71 = undefined; v.intercambio71 = undefined;
  return v;
}
const semCasa = (v: Vida) => { for (const vin of Object.values(v.vinculos)) vin.convivio = vin.convivio.filter(c => c !== 'casa'); };
export function comAvo(v: Vida): Vida { C.semPais(v); semCasa(v); const { vin } = C.comParente(v, 'avo', 68, 'feminino', 80); vin.convivio = ['casa']; vin.confianca = 60; return v; }
export function comIrmaoQueCria(v: Vida): Vida { C.semPais(v); semCasa(v); const { vin } = C.comParente(v, 'irmao', 26, 'masculino', 70); vin.convivio = ['casa']; return v; }
export function acolhido(v: Vida): Vida { C.semPais(v); semCasa(v); v.moradia = { tipo: 'parente', municipioId: v.moradia.municipioId, aluguel: 0, padrao: 3, tInicio: v.t, acolhimento: true }; return v; }
export function semEscola(v: Vida): Vida { v.educacao.basica = undefined; v.educacao.evadiu = true; return v; }
export function duasCasas(v: Vida): Vida { for (const vin of Object.values(v.vinculos)) if (vin.parentesco === 'pai') { vin.convivio = vin.convivio.filter(c => c !== 'casa'); vin.proximidade = 60; } return v; }

/** Doze vidas: país, época, dinheiro, quem cria e se está na escola mudam. */
export const VIDAS71: [string, (i: number) => Vida][] = [
  ['recife, dois pais', i => jovem71(i, { semente: 101 })],
  ['tarauacá pobre, com a avó', i => comAvo(jovem71(i, { semente: 102, municipioId: 'tarauaca-ac', classe: 'vulneravel' }))],
  ['são paulo rica', i => jovem71(i, { semente: 103, municipioId: 'sao-paulo-sp', classe: 'alta', genero: 'masculino' })],
  ['acolhimento', i => acolhido(jovem71(i, { semente: 104 }))],
  ['fora da escola', i => semEscola(jovem71(i, { semente: 105, classe: 'trabalhadora', genero: 'masculino' }))],
  ['duas casas', i => duasCasas(jovem71(i, { semente: 106 }))],
  ['o irmão cria', i => comIrmaoQueCria(jovem71(i, { semente: 107 }))],
  ['osaka', i => jovem71(i, { semente: 108, municipioId: 'jp:osaka' })],
  ['verona 1935', i => jovem71(i, { semente: 109, municipioId: 'it:verona', ano: 1922, genero: 'masculino' })],
  ['recife 1950', i => jovem71(i, { semente: 110, ano: 1936 })],
  ['quem não é binário, em sydney', i => jovem71(i, { semente: 111, municipioId: 'au:sydney', genero: 'nao_binario', tratamento: 'feminino' })],
  ['um filho pequeno em casa', i => jovem71(i, { semente: 112, municipioId: 'us:bozeman' })]
];
const em = (v: Vida, parentesco: 'irmao' | 'padrasto', i: number, g: 'masculino' | 'feminino') => { const { vin } = C.comParente(v, parentesco, i, g, 60); vin.convivio = ['casa']; };
const bicho = (v: Vida) => { const { p, vin } = C.comParente(v, 'irmao', 3); p.especie = 'cachorro'; p.nome = 'Bolota'; delete vin.parentesco; vin.convivio = ['casa']; };
const trabalha = (v: Vida) => { if (!v.trabalho.atual) contratar(v, criarRng(3), OCUPACOES.find(o => o.idadeMin <= 14 && o.contrato !== 'eletivo') ?? OCUPACOES.find(o => o.id === 'jovem_aprendiz') ?? OCUPACOES[0]); };
/** As situações que pedem uma casa bem específica: cada linha existe por causa delas. */
export const VIDAS_RARAS71: [string, (i: number) => Vida][] = [
  ['casa cheia em 1995', i => { const v = jovem71(i, { semente: 301, ano: 1995 - i, classe: 'media' }); em(v, 'irmao', 7, 'feminino'); em(v, 'irmao', 19, 'masculino'); bicho(v); v.moradia.modeloId = 'casa_3q'; return v; }],
  ['a mãe e o padrasto', i => { const v = duasCasas(jovem71(i, { semente: 302 })); em(v, 'padrasto', 45, 'masculino'); em(v, 'irmao', 6, 'masculino'); for (const vin of Object.values(v.vinculos)) if (vin.parentesco === 'mae') vin.confianca = 30; return v; }],
  ['o pai em outra cidade', i => { const v = duasCasas(jovem71(i, { semente: 303 })); for (const [id, vin] of Object.entries(v.vinculos)) if (vin.parentesco === 'pai') v.pessoas[id].municipioId = 'sao-paulo-sp'; for (const vin of Object.values(v.vinculos)) if (vin.parentesco === 'mae') vin.confianca = 30; return v; }],
  ['veio de fora', i => { const v = jovem71(i, { semente: 304, municipioId: 'us:bozeman' }); v.eu.municipioNatal = 'it:verona'; return v; }],
  ['mora sem ninguém e trabalha', i => { const v = semEscola(jovem71(i, { semente: 305 })); C.sozinho(v); semCasa(v); trabalha(v); return v; }],
  ['trabalha e estuda, no interior, em 1970', i => { const v = jovem71(i, { semente: 306, ano: 1970 - i, municipioId: 'tarauaca-ac', classe: 'vulneravel' }); trabalha(v); return v; }],
  ['apartamento, 2005, clubinho na infância', i => { const v = jovem71(i, { semente: 307, ano: 2005 - i, municipioId: 'sao-paulo-sp', classe: 'media' }); v.moradia.modeloId = 'apto_2q'; const am = [1, 2, 3].map(() => { const { p, vin } = C.comParente(v, 'irmao', i); delete vin.parentesco; vin.proximidade = 60; return p.id; }); v.infancia70 = { desde: v.t - 60, turma: am.map(id => ({ id, jeito: 'x' })), clube: { lugar: 'garagem', regra: 'todos', segredo: 'x', t: v.t - 60 } } as never; return v; }],
  ['rimouski', i => jovem71(i, { semente: 308, municipioId: 'ca:rimouski' })],
  // VIDA 74 · quem mora no alojamento do clube, longe de casa (o clube só aloja a partir dos 14).
  ['no alojamento do clube', i => {
    const v = jovem71(Math.max(14, i), { semente: 309, municipioId: 'campinas-sp', genero: 'masculino' }); v.caminhos.esporte = undefined;
    entrarNaBase(v, 'futebol', 'campinas-sp', 'Guarani'); const e = v.caminhos.esporte!;
    transferirNaBase30(v, e, { op: 'x', t: v.t, de: e.clube, para: 'Santos', municipioId: 'santos-sp', porte: 'grande', categoria: 'sub-17', via: 'convite', remuneracao: remuneracaoDaBase30(v, e, { clube: 'Santos', municipioId: 'santos-sp' }), motivo: 'a temporada' });
    return v;
  }]
];
/** O que nunca pode aparecer num texto. */
export const SUJO71 = /undefined|\s(e|com|de) (O|A) (seu|sua)\b|NaN|\[object|\{|\}|null| {2}|\bde (o|a) (seu|sua)\b|\bem (o|a) (seu|sua)\b|\ba (o|a) (seu|sua)\b| ,| \.(?!\.)|~\d|\.\.(?!\.)/;
