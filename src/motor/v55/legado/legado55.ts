/**
 * VIDA 55 · AS TRAJETÓRIAS QUE A TELA FINAL NÃO VIA. O legado (`sistemas/legado`) nasceu dos empregos: o crime, a escola
 * de samba, a torcida organizada, a obra da VIDA 53 (o livro, o filme, o portfólio) e a empresa grande moram fora de
 * `trabalho.historico`, e uma vida inteira de bicheiro terminava como "nunca teve emprego fixo".
 *
 * Leitura pura do que cada sistema já guarda. O que se perdia no caminho agora fica em `v.passado55`: a obra de um ofício
 * quando se muda para outro, o degrau do crime de quem parou e a empresa vendida ou fechada.
 */
import type { Vida } from '../../tipos';
import type { Obra53 } from '../../v53/arte/tiposObra53';
import type { TrajetoriaDaVida } from '../../sistemas/legado';
import { anoDe } from '../../tempo';
import { dinheiro as fmt, flex, ge, listaNatural } from '../../texto';
import { carreira40 } from '../../v40/crime/dados40';
import { CARGOS40 } from '../../dados40/cargosTorcida40';
import { nomeOcupacaoId } from '../../sistemas/trabalho';
import { nomeCargo, ORDEM_CARGOS } from '../../sistemas/politica';

const anos = (n: number) => `${n} ${n === 1 ? 'ano' : 'anos'}`;
const qtd = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;
const fimDaVida = (v: Vida) => anoDe(v.morte?.t ?? v.t);

function montar(v: Vida, x: { id: string; area: TrajetoriaDaVida['area']; titulo: string; de: number; ate?: number; resumo: string; marcas: string[]; linhas?: [string, string[]]; peso: number }): TrajetoriaDaVida {
  const ativa = x.ate === undefined;
  const fim = x.ate ?? (v.morte ? fimDaVida(v) : undefined);
  return {
    id: x.id, area: x.area, titulo: x.titulo, de: x.de, ...(x.ate !== undefined ? { ate: x.ate } : {}), ativa,
    periodo: fim === undefined ? `desde ${x.de}` : fim === x.de ? String(x.de) : `${x.de}–${fim}`,
    resumo: x.resumo, realizacoes: x.marcas, reconhecimento: [],
    detalhe: x.linhas?.[1].length ? [{ titulo: x.linhas[0], linhas: x.linhas[1] }] : [],
    peso: x.peso
  };
}

function doCrime(v: Vida): TrajetoriaDaVida[] {
  const c = v.crime40;
  if (!c) return [];
  // A mesma carreira retomada depois de largada é uma história só: do primeiro começo ao último fim, o degrau mais alto.
  const juntas = new Map<string, { degrau: number; trabalhos: number; de: number; ate?: number }>();
  const somar = (id: string, degrau: number, trabalhos: number, de: number, ate?: number) => {
    const j = juntas.get(id);
    juntas.set(id, j ? { degrau: Math.max(j.degrau, degrau), trabalhos: j.trabalhos + trabalhos, de: Math.min(j.de, de), ate: ate === undefined || j.ate === undefined ? undefined : Math.max(j.ate, ate) } : { degrau, trabalhos, de, ate });
  };
  for (const x of v.passado55?.crime ?? []) somar(x.id, x.degrau, x.trabalhos, x.desde, x.ate);
  // VIDA 59 · item 49: a carreira que nunca foi largada em papel, mas parou de fato, acaba no último ano em que deixou
  // marca na ficha (antes, corria até a morte: "38 anos no crime" de quem fez dois trabalhos aos 20). Vale quando há
  // três anos ou mais sem nada na ficha; sem marca nenhuma, fica como era.
  for (const x of Object.values(c.carreiras)) if (x) {
    const de = anoDe(x.desde);
    // A última marca: a ficha desta carreira ou o último dinheiro que o crime rendeu (o trabalho sem ocorrência também conta).
    const marcas = [...c.ficha.filter(f => f.carreira === x.id), ...(c.ganhos55 ?? [])];
    const ultimo = marcas.reduce((m, f) => Math.max(m, anoDe(f.t)), de);
    // Sem marca nenhuma não há como saber quando parou: fica como era (até o fim).
    somar(x.id, x.degrau, x.trabalhos, de, marcas.length && fimDaVida(v) - ultimo >= 3 ? Math.max(de + 1, ultimo) : undefined);
  }
  return [...juntas].flatMap(([id, x]) => {
    const k = carreira40(id as never);
    if (!k) return [];
    const durou = Math.max(1, (x.ate ?? fimDaVida(v)) - x.de);
    const bancas = id === 'bicheiro' ? v.bicho53?.bancas.length ?? 0 : 0;
    const graves = c.ficha.filter(f => f.carreira === id && f.grave).slice(-3).reverse().map(f => `${f.texto.replace(/\.$/, '')} (${anoDe(f.t)})`);
    return [montar(v, {
      id: `crime:${id}`, area: 'crime', titulo: k.nome, de: x.de, ate: x.ate,
      resumo: `${anos(durou)} no crime; chegou a ${k.degraus[x.degrau]}${x.trabalhos ? `, com ${qtd(x.trabalhos, 'trabalho', 'trabalhos')}` : ''}${bancas ? ` e ${qtd(bancas, 'banca', 'bancas')}` : ''}.`,
      marcas: graves, linhas: ['O que ficou na ficha', c.ficha.filter(f => f.carreira === id).slice(-15).reverse().map(f => `${anoDe(f.t)} · ${f.texto}`)],
      peso: durou * 2 + x.degrau * 8 + graves.length * 2
    })];
  });
}

const CARGO_SAMBA: Record<string, [string, string]> = {
  componente: ['componente de ala', 'componente de ala'], passista: ['passista', 'passista'], ritmista: ['ritmista da bateria', 'ritmista da bateria'],
  mestre_bateria: ['mestre de bateria', 'mestra de bateria'], puxador: ['puxador de samba', 'puxadora de samba'], mestre_sala: ['mestre-sala', 'mestre-sala'],
  porta_bandeira: ['porta-bandeira', 'porta-bandeira'], compositor: ['compositor', 'compositora'], carnavalesco: ['carnavalesco', 'carnavalesca'], presidente: ['presidente da escola', 'presidenta da escola']
};

function doSamba(v: Vida): TrajetoriaDaVida[] {
  const c = v.carnaval53;
  if (!c) return [];
  const h = c.historico;
  const titulos = h.filter(x => x.colocacao === 1), subidas = h.filter(x => x.subiu).length, quedas = h.filter(x => x.caiu).length;
  const melhor = [...h].sort((a, b) => a.grupo - b.grupo || a.colocacao - b.colocacao)[0];
  const cargo = CARGO_SAMBA[c.cargo] ?? [c.cargo, c.cargo];
  return [montar(v, {
    id: 'samba', area: 'samba', titulo: c.escola, de: c.desde, ate: c.saiu,
    resumo: `${h.length ? `${qtd(h.length, 'carnaval', 'carnavais')}; ` : ''}${flex(ge(v), cargo[0], cargo[1])}${subidas ? `; ${qtd(subidas, 'acesso', 'acessos')}` : ''}${quedas ? `; ${qtd(quedas, 'rebaixamento', 'rebaixamentos')}` : ''}.`,
    marcas: [...titulos.slice(0, 3).map(x => `Campeã do carnaval de ${x.ano}`), ...(!titulos.length && melhor ? [`A melhor colocação: ${melhor.colocacao}º lugar em ${melhor.ano}`] : [])],
    linhas: ['Na escola', [...c.livro].slice(-15).reverse().map(x => `${x.ano} · ${x.texto}`)],
    peso: h.length * 1.2 + titulos.length * 6 + (c.cargo === 'componente' ? 0 : 8) + (c.cargo === 'presidente' ? 8 : 0)
  })];
}

function daTorcida(v: Vida): TrajetoriaDaVida[] {
  const t = v.torcida40;
  if (!t) return [];
  const de = anoDe(t.desde), ate = t.saiu === undefined ? undefined : anoDe(t.saiu);
  const durou = Math.max(1, (ate ?? fimDaVida(v)) - de);
  return [montar(v, {
    id: 'torcida', area: 'torcida', titulo: t.nome, de, ate,
    resumo: `${anos(durou)} na torcida; ${CARGOS40[t.cargo]}, com ${qtd(t.jogos, 'jogo', 'jogos')}${t.caravanas ? ` e ${qtd(t.caravanas, 'caravana', 'caravanas')}` : ''}.`,
    marcas: t.historico.filter(x => /^Passou a|Eleit|título|campe/i.test(x.texto)).slice(-2).reverse().map(x => `${x.texto.replace(/\.$/, '')} (${anoDe(x.t)})`),
    linhas: ['Na torcida', t.historico.slice(-15).reverse().map(x => `${anoDe(x.t)} · ${x.texto}`)],
    peso: durou * 0.8 + t.cargo * 6
  })];
}

const AREA_DA_OBRA: Record<string, { area: TrajetoriaDaVida['area']; titulo: string; um: string; varios: string }> = {
  cinema: { area: 'cinema', titulo: 'Cinema', um: 'filme', varios: 'filmes' }, escrita: { area: 'escrita', titulo: 'Escrita', um: 'livro', varios: 'livros' },
  danca: { area: 'artes', titulo: 'Dança', um: 'temporada', varios: 'temporadas' }, orquestra: { area: 'musica', titulo: 'Orquestra', um: 'temporada', varios: 'temporadas' },
  produtor: { area: 'musica', titulo: 'Produção musical', um: 'produção', varios: 'produções' }, visual: { area: 'artes', titulo: 'Artes visuais', um: 'trabalho', varios: 'trabalhos' }
};

function dasObras(v: Vida): TrajetoriaDaVida[] {
  const todas: (Obra53 & { ate?: number })[] = [...(v.passado55?.obras ?? []), ...(v.obra53 ? [{ ...v.obra53, ...(v.trabalho.atual?.ocupacaoId === v.obra53.oc || v.morte ? {} : { ate: v.obra53.ano }) }] : [])];
  return todas.filter(x => x.feitos.length).map((x, k) => {
    const a = AREA_DA_OBRA[x.perfil];
    const bons = x.feitos.filter(f => f.resultado === 'sucesso');
    const premiados = x.feitos.filter(f => f.premio);
    return montar(v, {
      id: `obra55:${x.oc}:${k}`, area: a.area, titulo: `${a.titulo} (${nomeOcupacaoId(v, x.oc)})`, de: x.desde, ate: x.ate,
      resumo: `${qtd(x.feitos.length, a.um, a.varios)}${bons.length ? `; ${qtd(bons.length, 'deu certo', 'deram certo')}` : ''}: ${listaNatural(x.feitos.slice(-3).map(f => `"${f.titulo}"`))}${x.feitos.length > 3 ? ', entre outros' : ''}.`,
      marcas: [...premiados.map(f => `"${f.titulo}" (${f.ano}): ${f.premio}`), ...bons.filter(f => !f.premio).map(f => `"${f.titulo}" (${f.ano})`)].slice(0, 6),
      linhas: ['As obras', [...x.feitos].reverse().map(f => `${f.ano} · "${f.titulo}" — ${f.texto}`)],
      peso: x.feitos.length * 6 + bons.length * 4 + premiados.length * 6
    });
  });
}

function dasEmpresas(v: Vida): TrajetoriaDaVida[] {
  const agora = (v.financas.empresas ?? []).filter(e => e.estado !== 'encerrada').map(e => ({ nome: e.nome, de: anoDe(e.tInicio), ate: undefined as number | undefined, como: '', pico: Math.round(Math.max(e.marco40 ?? 0, e.avaliacao ?? 0)) }));
  return [...(v.passado55?.empresas ?? []), ...agora].map((e, k) => {
    const durou = Math.max(1, (e.ate ?? fimDaVida(v)) - e.de);
    return montar(v, {
      id: `empresa55:${k}`, area: 'empresa', titulo: e.nome, de: e.de, ate: e.ate,
      resumo: `${anos(durou)} de empresa${e.pico > 0 ? `, que chegou a valer ${fmt(e.pico)}` : ''}${e.como ? `; ${e.como}` : ''}.`,
      marcas: [], peso: durou * 4
    });
  });
}

function daGuerra(v: Vida): TrajetoriaDaVida[] {
  const g = v.feb55;
  if (g?.frente === undefined) return [];
  const como = { voluntario: flex(ge(v), 'voluntário', 'voluntária'), convocado: flex(ge(v), 'convocado', 'convocada'), enfermeira: 'enfermeira' }[g.como];
  return [montar(v, {
    id: 'feb', area: 'militar', titulo: 'A guerra, na Itália', de: anoDe(g.desde), ate: 1945,
    resumo: `Foi à Itália com a Força Expedicionária Brasileira (${como}); ${g.ato ?? 'esteve na frente'}.`,
    marcas: [...(g.medalha ? ['Medalha por bravura'] : []), ...(g.ferido ? ['Ferimento em combate'] : []), ...(g.associacao ? ['Fundou uma associação de ex-combatentes'] : [])],
    peso: 14 + (g.medalha ? 6 : 0) + (g.associacao ? 4 : 0)
  })];
}

/** Item 80: quem tentou ir ao espaço e não foi. A tentativa também é parte da vida (quem foi tem a carreira no lugar dela). */
function daTentativaDoEspaco(v: Vida): TrajetoriaDaVida[] {
  const n = v.fatos['espaco55_n'] ?? 0;
  if (!n || v.astro53) return [];
  return [montar(v, {
    id: 'espaco', area: 'academia', titulo: 'O espaço, que não veio', de: anoDe(v.fatos['espaco55_de']), ate: anoDe(v.fatos['espaco55_ate']),
    resumo: `${n === 1 ? 'Tentou uma vez' : `Tentou ${n} vezes`} a seleção de astronautas. O nome que saiu na lista era outro.`,
    marcas: [], peso: 5 + n * 2
  })];
}

export const trajetorias55 = (v: Vida): TrajetoriaDaVida[] => [...daTentativaDoEspaco(v), ...daGuerra(v), ...doCrime(v), ...doSamba(v), ...daTorcida(v), ...dasObras(v), ...dasEmpresas(v)];

/**
 * O que a pessoa foi, em uma expressão: o ofício que mais definiu a vida. Conta os anos de emprego e também o que não é
 * emprego (o mandato, o crime). Cargo alto pesa mais que um bico longo.
 */
export function oficioDaVida55(v: Vida, trajetorias: TrajetoriaDaVida[]): string | undefined {
  const meses = new Map<string, number>();
  const fim = v.morte?.t ?? v.t;
  for (const e of [...v.trabalho.historico, ...(v.trabalho.atual ? [{ ...v.trabalho.atual, tFim: fim }] : [])]) meses.set(e.ocupacaoId, (meses.get(e.ocupacaoId) ?? 0) + Math.max(1, e.tFim - e.tInicio));
  const [oc, m] = [...meses].sort((a, b) => b[1] - a[1])[0] ?? [];
  const emprego = oc ? nomeOcupacaoId(v, oc) : undefined;
  const anosDeEmprego = (m ?? 0) / 12;
  const crime = trajetorias.filter(t => t.area === 'crime').sort((a, b) => b.peso - a.peso)[0];
  const anosDeCrime = crime ? (crime.ate ?? fimDaVida(v)) - crime.de : 0;
  if (crime && anosDeCrime > anosDeEmprego) return /chegou a ([^.,]+?)(?:,| e \d|\.)/.exec(crime.resumo)?.[1] ?? crime.titulo.toLowerCase();
  // O cargo eletivo mais alto: quem presidiu o país não termina lembrado só pelo cargo em que ficou mais tempo.
  const eleitos = (v.caminhos.politica?.historico ?? []).filter(h => h.resultado === 'eleito').map(h => h.cargo);
  const alto = [...ORDEM_CARGOS].reverse().find(c => eleitos.includes(c));
  const cargo = alto ? nomeCargo(v, alto) : undefined;
  if (cargo && (!emprego || ORDEM_CARGOS.indexOf(alto!) >= 4)) return cargo;
  return emprego ?? cargo;
}
