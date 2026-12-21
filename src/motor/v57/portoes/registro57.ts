/**
 * VIDA 57 · o registro dos portões: cada área diz os portões que ESTA vida tem à frente agora (nenhum, se a área não é
 * dela). Uma lista declarada — sem inscrição no carregamento (os pacotes do motor vivem em ciclo: só funções).
 *
 * Os portões que já diziam o que falta (a direção do hospital, a reitoria, o sindicato, o crime, a torcida, o espaço, o
 * cinema, a aposentadoria, a sede da agência, a vocação) entram pelo que já calculavam. Os que não diziam nada entram
 * com a conta do próprio sistema: a convocação da seleção (`selecao.reguaDaSelecao57`).
 */
import { faltasDaCat57, pesados57, temCat57 } from '../estrada/estrada57';
import { CATEGORIA57, type Cat57 } from '../../dados57/pesados57';
import type { Vida } from '../../tipos';
import { idade } from '../../nucleo';
import { perfilDe } from '../../sistemas/perfisEsportivos';
import { reguaDaSelecao57, representacaoDe } from '../../sistemas/selecao';
import { faltaParaAposentar55 } from '../../sistemas/trabalho';
import { torcidaAtiva40, faltaNaTorcida55 } from '../../sistemas/torcida40';
import { faltaNoCrime55 } from '../../v40/crime/crime40';
import { astro53De, ESCADA_ASTRO53, faltaParaSubir53 } from '../../v53/espaco/astronauta53';
import { faltaParaDirigir55, faltaParaOEspaco55, IDADE_ESPACO55 } from '../../v55/rumos/portas55';
import { faltaParaHosp56, hosp56De, noHospital56, nomeCargoHosp56, ORDEM_HOSP56 } from '../../v56/hospital/hospital56';
import { faltaPara56, nomeCargo56, ORDEM_CARGO56, reit56De } from '../../v56/reitoria/reitoria56';
import { faltaParaSind56, nomeSind56, ORDEM_SIND56, sind56De } from '../../v56/sindicato/sindicato56';
import { faltaParaSede56, SEDES56 } from '../../v56/empresario/agente56';
import { OCUPACOES, ocupacaoOuNula } from '../../dados/ocupacoes';
import { anoDe } from '../../tempo';
import { FOCO_DO_CARGO, NOME_FOCO, editalAberto } from '../../sistemas/concurso';
import { elegibilidade, nomeOcupacao } from '../../sistemas/trabalho';
import { NOME_CAMADA57, nome57 } from '../fama/nome57';
import { NOME_SEQUELA57, oQueFecha57, sequelas57 } from '../saude/prontuario57';
import { deFrases57, deItens57, numero57, type Falta57, type Portao57 } from './portao57';

type Leitor = (v: Vida) => Portao57[];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------ a seleção */

const selecao: Leitor = v => {
  const e = v.caminhos.esporte;
  if (!e || e.fase !== 'profissional') return [];
  const r = reguaDaSelecao57(v, e);
  const nac = representacaoDe(v, e.modalidade);
  const nome = `Convocação ${nac.paraSelecao}`;
  if (!r) return [{ id: 'selecao', nome, area: 'Esporte', onde: 'Esporte › Seleção', estado: 'falta', faltas: [{ o: 'Uma temporada profissional completa', como: 'a comissão só olha quem já fechou um ano' }] }];
  const individual = perfilDe(e.modalidade).estrutura !== 'clube';
  const como = individual ? 'sobe com pódio, com a melhor colocação do ano e com o nível do circuito' : 'sobe com temporada boa, na divisão mais alta, e com o nome no mercado; cai com lesão e depois dos 32';
  const out: Portao57[] = [];
  const faltas: Falta57[] = [...numero57(individual ? 'O índice que a comissão pede' : 'O olhar da comissão técnica', r.olhar, r.convocacao, como)];
  if (e.suspensoAte) faltas.push({ o: 'Cumprir a suspensão' });
  out.push({ id: 'selecao', nome, area: 'Esporte', onde: 'Esporte › Seleção', estado: faltas.length ? 'falta' : 'aberto', faltas });
  if (!faltas.length && !individual) out.push({ id: 'selecao_titular', nome: `Titular ${nac.naSelecao}`, area: 'Esporte', onde: 'Esporte › Seleção', estado: r.olhar >= r.titular ? 'aberto' : 'falta', faltas: numero57('O olhar da comissão técnica', r.olhar, r.titular, como) });
  return out;
};

/* ------------------------------------------------------------------ as escadas da 56 */

const hospital: Leitor = v => {
  const ramo = noHospital56(v);
  if (!ramo) return [];
  const x = hosp56De(v);
  const prox = x ? ORDEM_HOSP56[ORDEM_HOSP56.indexOf(x.cargo) + 1] : 'chefe';
  if (!prox) return [];
  return [deFrases57(`hosp:${prox}`, cap(nomeCargoHosp56(v, prox, ramo)), 'Trabalho › A direção do hospital', faltaParaHosp56(v, prox), 'Hospital')];
};

const reitoria: Leitor = v => {
  const x = reit56De(v);
  if (!x) return [];
  const prox = ORDEM_CARGO56[ORDEM_CARGO56.indexOf(x.cargo) + 1];
  if (!prox) return [];
  return [deFrases57(`reit:${prox}`, cap(nomeCargo56(v, prox)), 'Trabalho › A universidade', faltaPara56(v, x, prox), 'Universidade')];
};

const sindicato: Leitor = v => {
  const x = sind56De(v);
  if (!x) return [];
  const prox = ORDEM_SIND56[ORDEM_SIND56.indexOf(x.cargo) + 1];
  if (!prox) return [];
  return [deFrases57(`sind:${prox}`, cap(nomeSind56(v, prox)), 'Trabalho › O sindicato', faltaParaSind56(v, x, prox), 'Sindicato')];
};

/* ------------------------------------------------------------------ o que já dizia, cada um do seu jeito */

const crime: Leitor = v => Object.values(v.crime40?.carreiras ?? {}).flatMap(ca => {
  if (!ca) return [];
  const f = faltaNoCrime55(v, ca);
  if (!f) return [];
  const pronto = /^pronto/.test(f.falta);
  return [{ id: `crime:${ca.id}`, nome: cap(f.nome), area: 'Submundo', onde: 'O submundo', estado: pronto ? 'espera' as const : 'falta' as const, faltas: pronto ? [] : [{ o: cap(f.falta) }], ...(pronto ? { quando: 'no próximo trabalho que der certo' } : {}) }];
});

const torcida: Leitor = v => {
  const t = torcidaAtiva40(v);
  const f = t ? faltaNaTorcida55(v, t) : null;
  return f ? [{ id: 'torcida', nome: cap(f.nome), area: 'Torcida', onde: 'A torcida organizada', estado: 'falta', faltas: [{ o: cap(f.falta), como: 'jogo, caravana e sede dão nome' }] }] : [];
};

const espaco: Leitor = v => {
  const x = astro53De(v);
  if (x) {
    const esc = ESCADA_ASTRO53(v, x);
    const falta = faltaParaSubir53(v, x);
    const prox = esc[x.degrau + 1];
    return prox && falta ? [{ id: 'astro:subir', nome: cap(String(prox)), area: 'Espaço', onde: 'Trabalho › O programa espacial', estado: 'falta', faltas: [{ o: cap(falta) }] }] : [];
  }
  const i = idade(v);
  // Só para quem pode querer: a idade da seleção e algum estudo ou farda (o portão não aparece para todo mundo).
  if (i < 16 || i > IDADE_ESPACO55[1]) return [];
  const itens = faltaParaOEspaco55(v);
  if (itens.filter(x2 => x2.ok).length < 3) return []; // país e idade certos não bastam: falta ser piloto militar ou cientista diplomado (v65)
  return [deItens57('astro:entrar', 'Seleção de astronautas', 'Trabalho › Procurar trabalho › Astronauta', itens, 'Espaço')];
};

const cinema: Leitor = v => {
  const o = v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId) : undefined;
  if (!o || o.id === 'diretor_cinema' || !(o.trilha === 'cena' || ['produtor_audiovisual', 'fotografo', 'escritor'].includes(o.id))) return [];
  return [deItens57('cinema:dirigir', 'Convite para dirigir um filme', 'Trabalho › A arte', faltaParaDirigir55(v), 'Arte')];
};

const aposentadoria: Leitor = v => {
  const f = faltaParaAposentar55(v);
  if (!f) return [];
  const pode = /já pode/.test(f);
  return [{ id: 'aposentadoria', nome: 'Aposentadoria', area: 'Trabalho', onde: 'Trabalho', estado: pode ? 'aberto' : 'falta', faltas: pode ? [] : [{ o: f.replace(/\.$/, '') }] }];
};

const agencia: Leitor = v => {
  const x = v.emp54;
  if (!x) return [];
  const prox = SEDES56[(x.estrutura?.sede ?? 0) + 1];
  if (!prox) return [];
  // O "nome maior no mercado" passa a ter número (o que se tem e o que a sede pede).
  const frases = faltaParaSede56(v, x).filter(f => f !== 'um nome maior no mercado');
  const p = deFrases57('agencia:sede', cap(prox.nome), 'Trabalho › A agência', frases, 'Agência');
  p.faltas.push(...numero57('Nome da agência no mercado', x.rep, prox.rep, 'sobe com negociação bem fechada e atleta que vai bem'));
  if (p.faltas.length) p.estado = 'falta';
  return [p];
};

/** VIDA 57 · fase 6: as categorias C, D e E da habilitação, para quem está na estrada, tem veículo de trabalho ou já tirou uma delas. */
const estrada: Leitor = v => {
  const o = v.trabalho.atual && ocupacaoOuNula(v.trabalho.atual.ocupacaoId);
  const cats: Cat57[] = ['C', 'D', 'E'];
  const tem = pesados57(v);
  if (!(o?.trilha === 'estrada' || tem.length || cats.some(c => temCat57(v, c)))) return [];
  return cats.filter(c => !temCat57(v, c)).map(c => {
    const faltas = faltasDaCat57(v, c);
    return { id: `estrada:cat_${c}`, nome: `Habilitação ${CATEGORIA57[c].nome} (${CATEGORIA57[c].serve})`, area: 'Estrada', onde: 'Trabalho › A estrada', estado: faltas.length ? 'falta' as const : 'aberto' as const, faltas };
  });
};

/* ------------------------------------------------------------------ o edital de concurso */

/** O ano em que o edital deste cargo abre de novo, no lugar onde se mora (a mesma conta de `concurso.editalAberto`). */
export function proximoEdital57(v: Vida, id: string, ate = 12): number | undefined {
  const oc = ocupacaoOuNula(id);
  if (!oc) return undefined;
  const ano = anoDe(v.t);
  for (let k = 0; k <= ate; k++) if (editalAberto({ ...v, t: (ano + k) * 12 + (k ? 0 : v.t % 12) } as Vida, oc)) return ano + k;
  return undefined;
}
/**
 * Para quem estuda para concurso: cada cargo da área escolhida, com o que falta (a escolaridade, a idade) ou com a data
 * em que o edital abre. Antes, a tela dizia só "nenhum edital para você este ano".
 */
const edital: Leitor = v => {
  const foco = v.caminhos.concurso?.foco;
  if (!foco) return [];
  const out: Portao57[] = [];
  for (const oc of OCUPACOES.filter(o => o.concurso && FOCO_DO_CARGO[o.id] === foco)) {
    if (v.trabalho.atual?.ocupacaoId === oc.id) continue;
    const el = elegibilidade(v, oc);
    const nome = `Edital: ${nomeOcupacao(v, oc)}`;
    const base = { id: `edital:${oc.id}`, nome, area: 'Concurso', onde: 'Carreira › Vida pública › Concursos' };
    if (el.grau === 'impossivel') { if (/não existe no país/.test(el.motivo ?? '')) continue; out.push({ ...base, estado: 'falta', faltas: [{ o: el.motivo ?? 'Requisito do edital' }] }); continue; }
    const abre = proximoEdital57(v, oc.id);
    if (abre === undefined) out.push({ ...base, estado: 'nao_existe', faltas: [], motivo: `Não há edital previsto para os próximos 12 anos em ${NOME_FOCO[foco]} onde você mora.` });
    else if (abre === anoDe(v.t)) out.push({ ...base, estado: 'aberto', faltas: [] });
    else out.push({ ...base, estado: 'espera', faltas: [], quando: `o edital abre em ${abre}` });
  }
  return out.slice(0, 6);
};

/* ------------------------------------------------------------------ o nome */

/** A próxima camada do nome (o bairro, a cidade, o país, o mundo), para quem já é conhecido de alguém. */
const nome: Leitor = v => {
  const n = nome57(v);
  if (!n.proxima || n.indice === 0) return [];
  return [{ id: `nome:${n.proxima.camada}`, nome: `Ser ${NOME_CAMADA57[n.proxima.camada]}`, area: 'Fama', onde: 'Você › Fama', estado: n.proxima.faltas.length ? 'falta' : 'aberto', faltas: n.proxima.faltas }];
};

/* ------------------------------------------------------------------ a sequela */

/** O que a sequela fechou de vez: dito como portão que não existe mais para esta vida, com o motivo. */
const saude: Leitor = v => sequelas57(v).map(s => ({ id: `sequela:${s.id}`, nome: `${oQueFecha57(s).map(cap).join(' e ')}`, area: 'Saúde', onde: 'Você › Saúde', estado: 'nao_existe' as const, faltas: [], motivo: `${NOME_SEQUELA57[s.id]} (${s.parte}, desde ${anoDe(s.t)}). Não tem volta.` }));

export const LEITORES57: [string, Leitor][] = [
  ['Concurso', edital], ['Fama', nome], ['Saúde', saude],
  ['Esporte', selecao], ['Hospital', hospital], ['Universidade', reitoria], ['Sindicato', sindicato], ['Submundo', crime], ['Torcida', torcida],
  ['Espaço', espaco], ['Arte', cinema], ['Trabalho', aposentadoria], ['Agência', agencia], ['Estrada', estrada]
];

/** Todos os portões que esta vida tem à frente agora. */
export function portoes57(v: Vida): Portao57[] {
  const out: Portao57[] = [];
  for (const [area, ler] of LEITORES57) for (const p of ler(v)) out.push({ ...p, area: p.area || area });
  return out;
}
export const portao57 = (v: Vida, id: string) => portoes57(v).find(p => p.id === id);
