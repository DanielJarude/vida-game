/**
 * VIDA 71 · o que esta vida tem para contar: quem é quem, a casa, o trabalho de antes e de agora, a mudança, o corpo.
 * O caderno do humor lê daqui; uma piada só existe se o fato existe.
 */
import type { Especie, Pessoa, Vida } from '../../tipos';
import { avos, filhos, idade, idadePessoa, irmaos, mae, pai, parceiro, parentes, vinculosVivos, amigos } from '../../nucleo';
import { anoDe } from '../../tempo';
import { paisDaVida, paisNatal } from '../../mundo/vida';
import { municipio } from '../../dados/lugares';
import { ocupacaoOuNula } from '../../dados/ocupacoes';
import { familiaDaTrilha } from '../../dados/carreiras';
import { retrato71, type Retrato71 } from '../retrato71';

export interface Oficio71 { familia: string; nome: string; anos: number; empregado: boolean; demitido: boolean }
export interface Fatos71 {
  v: Vida; r: Retrato71; ano: number; i: number; fem: boolean;
  mae?: Pessoa; pai?: Pessoa; irmaos: Pessoa[]; filhos: Pessoa[]; netos: Pessoa[]; avos: Pessoa[]; sogros: Pessoa[]; amigos: Pessoa[];
  par?: Pessoa; casado: boolean; mora: boolean; anosJuntos: number; ex: Pessoa[]; bichos: Pessoa[];
  /** O trabalho de agora (sem contar o palco) e os de antes, os mais longos primeiro. */
  agora?: Oficio71; antes: Oficio71[];
  cidade: string; natal: string; mudou: boolean; estrangeiro: boolean; pequena: boolean; filhoUnico: boolean; familia: number; comPais: boolean;
}
const FORA = new Set(['comedia', 'circo', 'palco']);
const idF = (p: { ocupacaoId: string }) => { const o = ocupacaoOuNula(p.ocupacaoId); return o ? familiaDaTrilha(o.trilha).id : 'outra'; };

export function fatos71(v: Vida): Fatos71 {
  const r = retrato71(v), fem = v.eu.genero === 'feminino', par = parceiro(v), e = v.trabalho.atual, irs = irmaos(v), fs = filhos(v).filter(p => p.nome);
  const of = (x: { ocupacaoId: string; contrato: string; tInicio: number }, fim: number, demitido = false): Oficio71 => {
    const o = ocupacaoOuNula(x.ocupacaoId);
    return { familia: idF(x), nome: o ? o.nome[fem ? 1 : 0] : 'outra coisa', anos: Math.max(0, Math.floor((fim - x.tInicio) / 12)), empregado: ['clt', 'servidor'].includes(x.contrato), demitido };
  };
  const cidade = municipio(v.moradia.municipioId), natal = municipio(v.eu.municipioNatal);
  const temMaeOuPai = [mae(v), pai(v)].filter((p): p is Pessoa => !!p);
  return {
    v, r, ano: anoDe(v.t), i: idade(v), fem, mae: mae(v), pai: pai(v), irmaos: irs, filhos: fs, netos: parentes(v, 'neto'), avos: avos(v), sogros: parentes(v, 'sogro'), amigos: amigos(v).filter(p => !p.especie),
    par: par?.p, casado: par?.vin.romance?.estagio === 'casamento', mora: !!par && par.vin.convivio.includes('casa'), anosJuntos: par ? Math.floor((v.t - (par.vin.romance?.tInicio ?? par.vin.tInicio)) / 12) : 0,
    ex: vinculosVivos(v).filter(x => x.vin.romance?.estagio === 'ex' && x.vin.romance.fim !== 'morte' && !x.vin.romance.secreto).map(x => x.p), bichos: r.bichos,
    agora: e && !FORA.has(idF(e)) ? of(e, v.t) : undefined,
    antes: v.trabalho.historico.filter(h => !FORA.has(idF(h)) && h.tFim - h.tInicio >= 12).map(h => of(h, h.tFim, /demi|cort|fech/i.test(h.motivo))).sort((a, b) => b.anos - a.anos),
    cidade: cidade.nome, natal: natal.nome, mudou: cidade.id !== natal.id, estrangeiro: paisDaVida(v) !== paisNatal(v), pequena: natal.perfil === 'pequena',
    filhoUnico: !Object.values(v.vinculos).some(x => x.parentesco === 'irmao' || x.parentesco === 'meio_irmao'), familia: vinculosVivos(v).filter(x => x.vin.parentesco && !x.p.especie).length,
    comPais: temMaeOuPai.some(p => r.mora.some(m => m.p.id === p.id))
  };
}
export const NOME_ESPECIE71 = (e?: Especie): string => (e === 'cachorro' ? 'cachorro' : e === 'gato' ? 'gato' : e === 'papagaio' ? 'papagaio' : e === 'peixe' || e === 'betta' ? 'peixe' : e === 'jabuti' ? 'jabuti' : 'bicho');
export const idadeDe71 = (f: Fatos71, p: Pessoa): number => idadePessoa(f.v, p);
/** Os nomes que já têm dono nesta vida: quem chega de fora não repete o do pai nem o do vizinho. */
export const nomesDaVida71 = (v: Vida): Set<string> => new Set([v.eu.nome, ...Object.values(v.vinculos).filter(x => x.parentesco || x.proximidade >= 45).map(x => v.pessoas[x.pessoaId]?.nome ?? '')]);
