/**
 * VIDA 74 · A BASE EM OUTRA CIDADE É MORAR EM OUTRA CIDADE.
 *
 * Antes, a transferência mudava só o registro do atleta: a casa, a escola, os amigos e as situações do ano continuavam na
 * cidade de onde a pessoa tinha saído. Agora, a partir dos 14, quem treina longe mora no alojamento do clube. A casa da
 * família fica guardada em `moradia.alojamento74` e é para ela que se volta quando a base acaba.
 */
import type { CarreiraEsportiva, Moradia, Pessoa, Vida } from '../tipos';
import { escrever, filhos, idade, idadePessoa, parceiro, vinculosVivos } from '../nucleo';
import { municipio, paisDaCidade } from '../dados/lugares';
import { doClube } from '../dados/clubes';
import { modeloMoradia } from '../dados/bens';
import { aluguelDe } from './mercado';
import { moraComFamiliaDeOrigem, noAlojamento74 } from './domicilio';
import { mudarAgora } from './processos';

/** A idade em que o clube pode alojar (a mesma do vínculo de formação, `base30`). */
export const IDADE_DO_ALOJAMENTO74 = 14;

/** A cidade da casa de origem: a guardada, para quem está no alojamento; a de agora, para os outros. */
export const cidadeDeCasa74 = (v: Vida): string => (noAlojamento74(v) ? v.moradia.alojamento74!.casa.municipioId : v.moradia.municipioId);
/** Treinar neste lugar é treinar longe da casa de origem? */
export const longeDeCasa74 = (v: Vida, municipioId: string): boolean => municipioId !== cidadeDeCasa74(v);

const DA_CRIACAO = ['mae', 'pai', 'padrasto', 'madrasta', 'avo', 'tio'];

const quarto = (municipioId: string, clube: string, t: number, a: NonNullable<Moradia['alojamento74']>): Moradia =>
  ({ tipo: 'cedida', municipioId, aluguel: 0, padrao: 2, tInicio: t, bairro: `no alojamento ${doClube(clube)}`, aceitaPet: false, alojamento74: a });

/** Entra no alojamento (ou troca um alojamento por outro). */
function irParaOAlojamento(v: Vida, e: CarreiraEsportiva): void {
  const antes = v.moradia.alojamento74;
  let a = antes;
  if (!a) {
    const quem: string[] = [];
    for (const { vin } of vinculosVivos(v)) if (vin.convivio.includes('casa')) { quem.push(vin.pessoaId); vin.convivio = vin.convivio.filter(c => c !== 'casa'); }
    a = { casa: { ...v.moradia }, quem };
  }
  mudarAgora(v, e.municipioId!, `para morar no alojamento ${doClube(e.clube)}`, { moradia: quarto(e.municipioId!, e.clube, v.t, a) });
}

/** A casa para onde se volta: a mesma, onde a família está hoje. */
function casaDaVolta(v: Vida): { moradia: Moradia; quem: Pessoa[] } {
  const { casa, quem } = v.moradia.alojamento74!;
  const vivos = quem.map(id => v.pessoas[id]).filter((p): p is Pessoa => !!p?.vivo && v.fatos[`saiu_de_casa_${p.id}`] === undefined);
  if (casa.tipo === 'pais' || casa.tipo === 'parente') {
    // A família pode ter mudado de cidade enquanto isso: a casa é onde está quem cria.
    const cria = vivos.find(p => p.id === casa.anfitriaoId) ?? vivos.find(p => DA_CRIACAO.includes(v.vinculos[p.id]?.parentesco ?? '') && idadePessoa(v, p) >= 18);
    const onde = cria?.municipioId ?? casa.municipioId;
    return { moradia: { ...casa, municipioId: onde, bairro: onde === casa.municipioId ? casa.bairro : undefined, tInicio: v.t }, quem: vivos.filter(p => p.municipioId === onde) };
  }
  if (casa.tipo === 'propria' && v.financas.bens.some(b => b.id === casa.imovelId && b.tipo === 'imovel' && !b.alugadoPor)) return { moradia: { ...casa, tInicio: v.t }, quem: vivos };
  return { moradia: aluguelSimples(v, casa.municipioId), quem: vivos.filter(p => !!p.especie) };
}

function aluguelSimples(v: Vida, municipioId: string): Moradia {
  const m = modeloMoradia(idade(v) < 26 ? 'republica' : 'kitnet');
  return { tipo: m.id === 'republica' ? 'republica' : 'aluguel', municipioId, modeloId: m.id, aluguel: aluguelDe(v, m, municipioId), padrao: m.padrao, tInicio: v.t, aceitaPet: true };
}

/** A base acabou (ou passou a ser na cidade de casa): a mala volta. */
function voltarParaCasa(v: Vida, motivo: string): void {
  const { moradia, quem } = casaDaVolta(v);
  if (moradia.municipioId === v.moradia.municipioId) v.moradia = moradia;
  else mudarAgora(v, moradia.municipioId, motivo, { moradia });
  for (const p of quem) { const vin = v.vinculos[p.id]; if (vin && !vin.convivio.includes('casa')) vin.convivio.push('casa'); }
}

/** Profissional e adulto, o quarto do alojamento é de outro: a primeira casa por conta própria, na cidade do clube. */
function sairDoAlojamento(v: Vida): void {
  v.moradia = aluguelSimples(v, v.moradia.municipioId);
  escrever(v, { texto: `Deixou o alojamento e passou a morar por conta própria, em ${municipio(v.moradia.municipioId).nome}: ${v.moradia.tipo === 'republica' ? 'um quarto numa república' : 'uma kitnet'}.`, relevancia: 'biografia', tema: 'casa' });
}

/** Só quem mora com a família, ou só, vai para o alojamento. Quem tem casal ou filho em casa se muda como todo mundo. */
const cabeNoAlojamento = (v: Vida): boolean => {
  const par = parceiro(v), comFilho = filhos(v).some(p => v.vinculos[p.id]?.convivio.includes('casa'));
  return !comFilho && !(par && v.vinculos[par.p.id].convivio.includes('casa'));
};

/**
 * Põe a moradia de acordo com o clube. Chamada quando a base começa, muda ou acaba, e na virada do ano (é o que acerta
 * os saves de quem já tinha se transferido, e quem completa 14 anos treinando longe).
 */
export function acomodar74(v: Vida): void {
  const e = v.caminhos.esporte, la = noAlojamento74(v);
  if (v.morte || v.justica?.prisao || v.intercambio71?.atual) return;
  const noClube = !!e?.municipioId && e.modalidade !== 'tenis' && e.origem !== 'amador' && (e.fase === 'base' || (e.fase === 'profissional' && idade(v) < 18));
  if (noClube) {
    const casa = cidadeDeCasa74(v), onde = e!.municipioId!;
    if (onde === casa) { if (la) voltarParaCasa(v, `para jogar perto de casa, na base ${doClube(e!.clube)}`); return; }
    if (onde === v.moradia.municipioId || idade(v) < IDADE_DO_ALOJAMENTO74 || paisDaCidade(onde) !== paisDaCidade(v.moradia.municipioId)) return;
    if (la || moraComFamiliaDeOrigem(v) || cabeNoAlojamento(v)) irParaOAlojamento(v, e!);
    else mudarAgora(v, onde, `para treinar na base ${doClube(e!.clube)}`);
    return;
  }
  if (!la) return;
  if (e?.fase === 'profissional' && e.municipioId === v.moradia.municipioId) sairDoAlojamento(v);
  else if (e?.fase !== 'profissional') voltarParaCasa(v, 'de volta para casa, depois da base');
}
