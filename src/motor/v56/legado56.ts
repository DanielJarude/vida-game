/**
 * VIDA 56 · a tela final conta as carreiras novas: a reitoria, o sindicato e a direção do hospital entram no legado como
 * trajetórias (o cargo mais alto, os anos, as obras, os mandatos, as greves). Só lê o estado (nenhum módulo da 56 é importado aqui: este arquivo vai no pacote-base, com `sistemas/legado`).
 */
import type { Vida } from '../tipos';
import type { TrajetoriaDaVida } from '../sistemas/legado';
import { anoDe } from '../tempo';

const fem = (v: Vida) => (v.eu.tratamento ?? v.eu.genero) === 'feminino';
const fimDaVida = (v: Vida) => anoDe(v.morte?.t ?? v.t);
const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

function montar(v: Vida, x: { id: string; area: TrajetoriaDaVida['area']; titulo: string; de: number; ate?: number; resumo: string; marcas: string[]; linhas?: [string, string[]]; peso: number }): TrajetoriaDaVida {
  const fim = x.ate ?? (v.morte ? fimDaVida(v) : undefined);
  return {
    id: x.id, area: x.area, titulo: x.titulo, de: x.de, ...(x.ate !== undefined ? { ate: x.ate } : {}), ativa: x.ate === undefined,
    periodo: fim === undefined ? `desde ${x.de}` : fim === x.de ? String(x.de) : `${x.de}–${fim}`,
    resumo: x.resumo, realizacoes: x.marcas, reconhecimento: [],
    detalhe: x.linhas?.[1].length ? [{ titulo: x.linhas[0], linhas: x.linhas[1] }] : [],
    peso: x.peso
  } as TrajetoriaDaVida;
}

const CARGO_UNI: Record<string, [string, string, number]> = {
  chefe: ['chefe de departamento', 'chefe de departamento', 1], diretor: ['diretor de unidade', 'diretora de unidade', 2],
  pro_reitor: ['pró-reitor', 'pró-reitora', 3], reitor: ['reitor', 'reitora', 4]
};
const CARGO_SIND: Record<string, [string, string, number]> = {
  filiado: ['filiado', 'filiada', 0], delegado: ['delegado de base', 'delegada de base', 1], diretor: ['diretor do sindicato', 'diretora do sindicato', 2],
  presidente: ['presidente do sindicato', 'presidente do sindicato', 3], federacao: ['presidente do sindicato e diretor da federação', 'presidente do sindicato e diretora da federação', 4]
};

/** O ano em que o emprego daquela entrada acabou (indefinido: é o de agora). */
function fimDoEmprego(v: Vida, chave: number): number | undefined {
  if (v.trabalho.atual?.tInicio === chave) return undefined;
  const h = v.trabalho.historico.find(e => e.tInicio === chave);
  return h ? anoDe(h.tFim) : anoDe(v.t);
}

function daReitoria(v: Vida): TrajetoriaDaVida[] {
  const itens = [...(v.passado56?.reitoria ?? []), ...(v.reit56 ? [{ cargos: [...v.reit56.foi, v.reit56.cargo], de: v.reit56.desde, ate: fimDoEmprego(v, v.reit56.chave), mandatos: v.reit56.mandatos, obras: v.reit56.obras.length, livro: v.reit56.livro.slice(0, 8).map(l => `${l.ano} · ${l.texto}`) }] : [])];
  return itens.map((x, k) => {
    const cargos = [...new Set(x.cargos)].filter(c => CARGO_UNI[c]).sort((a, b) => CARGO_UNI[a][2] - CARGO_UNI[b][2]);
    if (!cargos.length) return undefined;
    const alto = cargos[cargos.length - 1];
    const nome = CARGO_UNI[alto][fem(v) ? 1 : 0];
    return montar(v, {
      id: `reitoria56:${k}`, area: 'academia', titulo: `A universidade (${nome})`, de: x.de, ate: x.ate,
      resumo: `Na administração da universidade, chegou a ${nome}${x.mandatos > 1 ? `, com ${x.mandatos} mandatos na reitoria` : ''}${x.obras ? `; deixou ${plural(x.obras, 'obra', 'obras')} no campus` : ''}.`,
      marcas: cargos.map(c => CARGO_UNI[c][fem(v) ? 1 : 0]).map(n => n.charAt(0).toUpperCase() + n.slice(1)),
      linhas: ['O que ficou no livro', x.livro],
      peso: 6 + CARGO_UNI[alto][2] * 6 + x.obras * 2 + x.mandatos * 3
    });
  }).filter((t): t is TrajetoriaDaVida => !!t);
}

function doSindicato(v: Vida): TrajetoriaDaVida[] {
  const s = v.sind56;
  const itens = [
    ...(v.passado56?.sindicato ? [{ ...v.passado56.sindicato, ate: v.passado56.sindicato.ate as number | undefined }] : []),
    ...(s ? [{ nome: s.nome, cargo: s.cargo as string, de: s.desde, ate: undefined as number | undefined, mandatos: s.mandatos, greves: s.historico.filter(h => h.como !== 'acordo' && h.como !== 'prazo').length }] : [])
  ];
  return itens.filter(x => (CARGO_SIND[x.cargo]?.[2] ?? 0) >= 1 || x.greves > 0).map((x, k) => {
    const c = CARGO_SIND[x.cargo] ?? CARGO_SIND.filiado;
    const nome = c[fem(v) ? 1 : 0];
    return montar(v, {
      id: `sindicato56:${k}`, area: 'politica', titulo: x.nome, de: x.de, ate: x.ate,
      resumo: `No sindicato, chegou a ${nome}${x.mandatos > 0 ? `, com ${plural(x.mandatos, 'mandato', 'mandatos')}` : ''}${x.greves > 0 ? `; esteve em ${plural(x.greves, 'greve', 'greves')}` : ''}.`,
      marcas: [...(c[2] >= 3 ? ['Presidiu o sindicato'] : []), ...(c[2] >= 4 ? ['Chegou à federação'] : []), ...(x.greves >= 3 ? [`${x.greves} greves`] : [])],
      peso: 4 + c[2] * 5 + x.mandatos * 3 + x.greves * 2
    });
  });
}

function doHospital(v: Vida): TrajetoriaDaVida[] {
  const h = v.hosp56;
  const NOME: Record<string, string> = { chefe: 'chefe de serviço', clinico: fem(v) ? 'diretora clínica' : 'diretor clínico', tecnico: fem(v) ? 'diretora técnica' : 'diretor técnico', geral: fem(v) ? 'diretora geral' : 'diretor geral' };
  const itens = [
    ...(v.passado56?.hospital ? [{ ...v.passado56.hospital, ate: v.passado56.hospital.ate as number | undefined }] : []),
    ...(h ? [{ nome: h.nome, cargo: h.ramo === 'enfermagem' && h.cargo === 'chefe' ? 'chefe de enfermagem' : NOME[h.cargo] ?? h.cargo, de: h.desde, ate: undefined as number | undefined, leitos: h.leitos, obras: Object.keys(h.obras).length }] : [])
  ];
  return itens.map((x, k) => montar(v, {
    id: `hospital56:${k}`, area: 'medicina', titulo: x.nome, de: x.de, ate: x.ate,
    resumo: `Na direção do hospital, chegou a ${x.cargo}; a casa tinha ${x.leitos} leitos${x.obras ? ` e ganhou ${plural(x.obras, 'obra', 'obras')} na sua gestão` : ''}.`,
    marcas: [...(x.obras ? [`${plural(x.obras, 'obra entregue', 'obras entregues')}`] : []), ...(/geral/.test(x.cargo) ? ['Dirigiu o hospital'] : [])],
    peso: 8 + x.obras * 3 + (/geral/.test(x.cargo) ? 12 : /clínic|técnic/.test(x.cargo) ? 7 : 2)
  }));
}

export const trajetorias56 = (v: Vida): TrajetoriaDaVida[] => [...daReitoria(v), ...doSindicato(v), ...doHospital(v)];
