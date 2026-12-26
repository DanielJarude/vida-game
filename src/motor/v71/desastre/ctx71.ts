/** VIDA 71 · o desastre de perto: a pessoa, a casa, quem mora nela e o que ela TEM. Tudo o que a travessia mostra sai daqui. */
import type { CoisaTida, Pessoa, Vida } from '../../tipos';
import { coisa } from '../../dados/coisas';
import { modeloMoradia } from '../../dados/bens';
import { municipio } from '../../dados/lugares';
import { ocupacao } from '../../dados/ocupacoes';
import { tecnologia } from '../../eras/base/contexto';
import { idadePessoa, parceiro, vinculosVivos } from '../../nucleo';
import { mesDe } from '../../tempo';
import { flex, ge, rotuloParentesco } from '../../texto';
import { textoVeiculo } from '../../sistemas/veiculos';
import { nomeOcupacao } from '../../sistemas/trabalho';
import { nomeDaTempestade71, perigosDaCidade71 } from '../../sistemas/perigos71';
import { RELIQUIAS69, reliquias69De } from '../../v69/reliquias69';
import type { Perigo } from '../../dados14/mundo/catalogo';
import { retrato71, type Morador71, type Retrato71 } from '../retrato71';
import { HORA_REAL71, type Periodo71 } from '../dados/desastresReais71';
import { rngDe } from '../../rng';
import type { DesastrePassado71, Forma71, Preparo71, Travessia71 } from './tipos71';

export interface Item71 {
  id: string; nome: string;
  /** Altura dentro de casa (cm), minutos para salvar e espaço na mochila (9: só dá para subir). */
  cm: number; min: number; peso: number;
  valor: number; coisaId?: string; tipo: 'papel' | 'familia' | 'cuidado' | 'coisa' | 'oficio';
}
export interface Ctx71 {
  v: Vida; x?: Travessia71; R: Retrato71; ano: number; mes: number; cidade: string; pais: string;
  crianca: boolean;
  par?: Pessoa; bebe?: Pessoa; criancas: Pessoa[]; jovens: Pessoa[];
  /** Quem precisa de ajuda para sair (muito idoso ou doente grave). */
  velho?: Pessoa; adultos: Pessoa[]; /** Quem manda na casa quando você é menor. */ responsavel?: Pessoa;
  cao?: Pessoa; caoGrande: boolean; gato?: Pessoa; outros: Pessoa[];
  gravida?: 'eu' | Pessoa;
  casa: boolean; andar: number; doisAndares: boolean; palafita: boolean; praia: boolean; taipa: boolean; predioAntigo: boolean; sitio: boolean; gado: number;
  dono: boolean; inquilino: boolean; daFamilia: boolean;
  carro?: string; oficio?: 'saude' | 'resgate' | 'ensino' | 'rua'; trabalho?: string;
  /** Quem abre a porta na mesma cidade, e quem mora longe. */
  acolhe?: Pessoa; longe?: Pessoa;
  viz?: Pessoa; antes?: DesastrePassado71; preparo: Partial<Record<Preparo71, number>>;
  /** A parte do dia em que começou (a do fato, ou sorteada); vazia quando o fato não diz. */
  hora?: Periodo71; aula: boolean; cama: boolean;
  trilha?: string; /** O que há em casa (ids do catálogo). */ coisas: ReadonlySet<string>; /** Alguém da rua que já é da sua vida. */ conhecido?: Pessoa;
  luz: boolean; gas: boolean; radio: boolean; celular: boolean; internet: boolean; geladeira: boolean; ar: boolean; freezer: boolean;
}

const maior = (v: Vida, p: Pessoa) => idadePessoa(v, p) >= 18;
/** Como se fala de alguém da casa: "sua mãe", "seu avô", ou o nome. */
export function quem71(v: Vida, p: Pessoa): string {
  const k = v.vinculos[p.id]?.parentesco;
  if (k === 'mae' || k === 'pai') return `${flex(p.genero, 'seu', 'sua')} ${rotuloParentesco(p, k)}`;
  if (k === 'avo') return `${flex(p.genero, 'seu', 'sua')} ${rotuloParentesco(p, k)} ${p.nome}`;
  return p.nome;
}
export const Quem71 = (v: Vida, p: Pessoa): string => { const s = quem71(v, p); return s.charAt(0).toUpperCase() + s.slice(1); };

const OFICIO: Record<string, Ctx71['oficio']> = {
  enfermagem: 'saude', medicina: 'saude', saude_publica: 'saude', cuidado: 'saude', fisioterapia: 'saude', radiologia: 'saude', farmacia: 'saude',
  bombeiro: 'resgate', pm: 'resgate', pm_oficial: 'resgate', policia: 'resgate', guarda: 'resgate', exercito_praca: 'resgate', exercito_sargento: 'resgate', exercito_oficial: 'resgate',
  educacao: 'ensino', ensino_tecnico: 'ensino', ensino_musica: 'ensino',
  construcao: 'rua', reciclagem: 'rua', limpeza: 'rua', transporte: 'rua', logistica: 'rua', informal: 'rua', agro: 'rua', pesca: 'rua', eletrica: 'rua'
};
/** A chave desta casa: o imóvel, ou o aluguel que começou neste mês. */
export const casa71 = (v: Vida): string => v.moradia.imovelId ?? `${v.moradia.municipioId}:${v.moradia.tInicio}`;

export function ctx71(v: Vida): Ctx71 {
  const R = retrato71(v), x = v.desastre71?.atual, id = v.moradia.modeloId ?? '', mod = v.moradia.modeloId ? modeloMoradia(id) : undefined;
  const mora = R.mora.filter(m => !m.p.especie && !!m.p.nome), por = (f: (m: Morador71) => boolean) => mora.filter(f).map(m => m.p);
  const velho = [...mora].filter(m => m.idade >= 80 || (m.fragil && m.idade >= 12)).sort((a, b) => b.idade - a.idade)[0]?.p;
  const adultos = por(m => m.idade >= 16 && m.p.id !== velho?.id), par = parceiro(v)?.p;
  const pais = adultos.filter(p => ['mae', 'pai', 'avo', 'madrasta', 'padrasto', 'tio'].includes(v.vinculos[p.id]?.parentesco ?? ''));
  const cao = R.bichos.find(b => b.especie === 'cachorro'), gato = R.bichos.find(b => b.especie === 'gato');
  const gest = v.processos.find(p => p.tipo === 'gestacao' && (p as { descoberta?: boolean }).descoberta) as { gestanteId?: string } | undefined;
  const im = v.financas.bens.find(b => b.id === v.moradia.imovelId), rural = im?.tipo === 'imovel' ? im.rural : undefined;
  const gado = (rural?.rebanhos ?? []).reduce((s, r) => s + (/abelha/.test(r.especie) ? 0 : r.cabecas), 0);
  const t = v.trabalho.atual, oc = t ? ocupacao(t.ocupacaoId) : undefined;
  const noLar = new Set(mora.map(m => m.p.id));
  const portas = vinculosVivos(v).filter(({ p, vin }) => !p.especie && p.nome && !noLar.has(p.id) && maior(v, p) && !vin.ruptura && !vin.romance?.secreto && vin.proximidade >= 45 && p.saude > 25 && (!!vin.parentesco || !!vin.estagio?.startsWith('amigo')))
    .sort((a, b) => b.vin.proximidade + (b.vin.parentesco ? 15 : 0) - a.vin.proximidade - (a.vin.parentesco ? 15 : 0)).map(k => k.p);
  const p71 = v.desastre71?.preparo, tem = (k: string) => (v.financas.coisas ?? []).some(c => c.coisaId.startsWith(k) && !c.emprestadaA && (!c.local || c.local === 'casa'));
  const tec = (k: string) => tecnologia(v, k) !== 'indisponivel';
  const real = x?.real ? HORA_REAL71[x.real] : undefined, hora = real?.h ?? (x && !x.real ? rngDe(v.id, 'desastre71', x.t, 'hora').pick(['madrugada', 'manha', 'tarde', 'noite'] as const) : undefined);
  const perigo = x?.perigo, anteriores = (v.desastre71?.passados ?? []).filter(p => !perigo || p.perigo === perigo);
  return {
    v, x, R, ano: R.ano, mes: mesDe(v.t), cidade: municipio(v.moradia.municipioId).nome, pais: R.pais, crianca: R.idade < 14,
    par: par && noLar.has(par.id) ? par : undefined, bebe: por(m => m.bebe)[0], criancas: por(m => m.idade >= 3 && m.idade < 12), jovens: por(m => m.idade >= 12 && m.idade < 18),
    velho, adultos, responsavel: pais[0] ?? adultos.find(p => maior(v, p)),
    cao, caoGrande: cao?.pet?.porte === 'grande', gato, outros: R.bichos.filter(b => b !== cao && b !== gato && b.pet?.porte !== 'grande'),
    gravida: gest ? (gest.gestanteId === 'eu' ? 'eu' : gest.gestanteId && noLar.has(gest.gestanteId) ? v.pessoas[gest.gestanteId] : undefined) : undefined,
    casa: R.casa, andar: R.andar, doisAndares: ['casa_grande', 'mansao', 'sobrado_br', 'enxaimel_br', 'terraced_gb', 'brownstone_us', 'suburbio_us'].includes(id),
    palafita: id === 'palafita_br', praia: id === 'praia_br', taipa: id === 'taipa_br', predioAntigo: /predio_antigo|altbau|haussmann|piso_es/.test(id), sitio: !!mod?.rural || !!rural, gado,
    dono: R.posse === 'propria', inquilino: R.posse === 'aluguel' || R.posse === 'republica', daFamilia: R.posse === 'familia' || R.posse === 'favor',
    carro: R.carro && R.idade >= 18 ? textoVeiculo(R.carro) : undefined, oficio: oc ? OFICIO[oc.trilha] : undefined, trabalho: oc ? nomeOcupacao(v, oc) : undefined,
    acolhe: portas.find(p => p.municipioId === v.moradia.municipioId), longe: portas.find(p => p.municipioId !== v.moradia.municipioId && municipio(p.municipioId).pais === R.pais),
    viz: x?.viz, antes: anteriores[anteriores.length - 1], preparo: p71?.casa === casa71(v) ? p71.itens : {},
    hora, cama: hora === 'madrugada' || !!real?.cama, aula: x?.real ? !!real?.aula : hora === 'manha' || hora === 'tarde', trilha: oc?.trilha,
    coisas: new Set((v.financas.coisas ?? []).filter(k => !k.emprestadaA && (!k.local || k.local === 'casa')).map(k => k.coisaId)),
    conhecido: vinculosVivos(v).filter(({ p, vin }) => !p.especie && p.nome && !noLar.has(p.id) && maior(v, p) && p.municipioId === v.moradia.municipioId && vin.convivio.includes('vizinhanca') && !vin.ruptura && !vin.romance?.secreto && vin.proximidade >= 35).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p,
    luz: tec('eletricidade'), gas: tec('fogao_gas'), radio: tec('radio'), celular: tec('celular') && R.ano >= 1995, internet: tec('smartphone'), geladeira: tec('geladeira'),
    ar: tem('ar_condicionado'), freezer: tem('freezer')
  };
}
export const eu71 = (c: Ctx71, m: string, f: string): string => flex(ge(c.v), m, f);
/** Quantas bocas há na casa, com você. */
export const bocas71 = (c: Ctx71): number => 1 + c.R.mora.filter(m => !m.p.especie && m.p.nome).length;

/* ------------------------------------------------------------------ que jogo é este */

export function forma71(c: Ctx71, perigo: Perigo): Forma71 {
  if (perigo === 'enchente') return c.casa || c.andar === 0 ? 'agua' : 'ilhado';
  if (perigo === 'terremoto') return 'tremor';
  if (perigo === 'furacao') return 'vento';
  if (perigo === 'incendio') return c.casa && (c.sitio || ['pequena', 'polo'].includes(municipio(c.v.moradia.municipioId).perfil)) ? 'fogo' : 'fumaca';
  return perigo;
}
export const NOME_DO_PERIGO71 = (perigo: Perigo, pais: string): string => ({ enchente: 'a enchente', terremoto: 'o terremoto', furacao: `o ${nomeDaTempestade71(pais).nome}`, incendio: 'o fogo', calor: 'o calor', seca: 'a seca' })[perigo];
export const perigosDaCasa71 = (v: Vida): Perigo[] => perigosDaCidade71(v.moradia.municipioId);

/* ------------------------------------------------------------------ o que há para salvar */

/** O que cabe numa mochila, e a altura onde costuma ficar. O resto só sobe. */
const PORTATIL: Record<string, [cm: number, peso: number]> = {
  notebook: [75, 1], tablet: [75, 1], camera: [110, 1], videogame: [45, 2], violao: [20, 2], violino: [60, 1], cavaquinho: [60, 1], pandeiro: [60, 1], sanfona: [30, 2], saxofone: [30, 2], teclado: [70, 2],
  livros_estudo: [70, 1], material_arte: [60, 1], tabuleiro: [60, 1], jogos_tabuleiro: [60, 1], chuteira_bola: [5, 1], raquete: [30, 1], caixa_som: [70, 1], controladora_dj: [75, 1], cavalete: [10, 2]
};
const PESADO: Record<string, [cm: number, min: number]> = {
  computador: [5, 8], tv: [70, 8], tv_oled: [90, 12], geladeira: [10, 18], geladeira_inox: [10, 20], freezer: [10, 18], maquina_lavar: [10, 15], colchao: [40, 8], colchao_hotel: [45, 12], guitarra: [10, 8], bateria: [5, 15], piano: [15, 30], livros: [10, 15], discos: [20, 10], som_hifi: [50, 8], home_studio: [70, 12],
  sofa: [10, 12], sofa_couro: [10, 15], fogao: [10, 12], tapete_persa: [0, 8], quadros: [140, 6], esteira: [5, 15], poltrona: [10, 8], beliche: [20, 15], cama_box: [30, 12], fliperama: [10, 15]
};
const OFICIO_ITEM: Record<string, [nome: string, cm: number, peso: number, valor: number]> = {
  costura: ['a máquina de costura do trabalho', 75, 9, 1800], marcenaria: ['a caixa de ferramentas', 10, 2, 1600], mecanica: ['a caixa de ferramentas', 10, 2, 1900], eletrica: ['a maleta de ferramentas', 20, 1, 1200], hidraulica: ['a maleta de ferramentas', 20, 1, 1200],
  beleza: ['a maleta de tesouras e tinturas', 60, 1, 900], educacao: ['as provas da turma, ainda sem nota', 70, 1, 0], literatura: ['o caderno do livro que você escreve', 60, 1, 0], ilustracao: ['a pasta de desenhos', 40, 1, 400], arquitetura: ['os projetos em papel', 70, 1, 500], confeitaria: ['a batedeira das encomendas', 90, 9, 1500], artesanato: ['as peças prontas para a feira', 50, 2, 800], imagem: ['a mala de lentes', 40, 1, 4500]
};
const cor = (t: CoisaTida) => coisa(t.coisaId);

export function itens71(c: Ctx71): Item71[] {
  const { v } = c, out: Item71[] = [], por = (i: Item71) => { if (!out.some(k => k.id === i.id)) out.push(i); };
  const casado = !!c.par && parceiro(v)?.vin.romance?.estagio === 'casamento';
  const deCasa = c.R.idade >= 18 && !c.daFamilia;
  por({ id: 'docs', nome: c.sitio && c.dono ? 'a pasta com a escritura da terra e os documentos' : c.dono ? 'a pasta da escritura e dos documentos' : c.crianca ? 'a pasta de documentos que o adulto da casa esqueceu na gaveta' : c.ano < 1930 ? 'os papéis de registro e batismo' : 'a pasta de documentos', cm: 95, min: 5, peso: 1, valor: 0, tipo: 'papel' });
  if (c.bebe) por({ id: 'bebe', nome: `a bolsa ${c.bebe.genero === 'feminino' ? 'da' : 'do'} ${c.bebe.nome}: leite, fralda, manta`, cm: 80, min: 5, peso: 1, valor: 0, tipo: 'cuidado' });
  const doente = c.velho ?? c.adultos.find(p => p.condicoes?.some(k => k.diagnosticada && k.gravidade >= 2));
  if (doente) por({ id: 'remedio', nome: `os remédios de ${quem71(v, doente)}`, cm: 110, min: 4, peso: 1, valor: 0, tipo: 'cuidado' });
  if (v.corpo.condicoes.some(k => k.cronica && k.tratando)) por({ id: 'meu_remedio', nome: 'os seus remédios de todo dia', cm: 110, min: 3, peso: 1, valor: 0, tipo: 'cuidado' });
  for (const r of reliquias69De(v).slice(0, 3)) { const k = RELIQUIAS69[r.tipo], d = r.donos[0]?.nome; por({ id: `r:${r.id}`, nome: `${k.artigo} ${r.nome}${d && d !== v.eu.nome && !r.nome.includes(d) ? ` que foi de ${d}` : ''}`, cm: r.tipo === 'camera' ? 120 : 75, min: 4, peso: 1, valor: r.preco, tipo: 'familia' }); }
  const pequeno = c.R.mora.find(m => m.idade < 12 && ['filho', 'enteado', 'neto'].includes(v.vinculos[m.p.id]?.parentesco ?? ''))?.p;
  if (c.ano >= 1915) por({ id: 'fotos', nome: casado ? `o álbum do casamento com ${c.par!.nome}` : pequeno ? `as fotos de ${pequeno.nome} recém-${flex(pequeno.genero, 'nascido', 'nascida')}` : c.crianca || c.daFamilia ? 'a caixa de fotos da família' : 'o envelope de fotos antigas', cm: 15, min: 5, peso: c.ano >= 2010 && !casado ? 1 : 2, valor: 0, tipo: 'familia' });
  const oc = v.trabalho.atual ? ocupacao(v.trabalho.atual.ocupacaoId) : undefined, of = oc && OFICIO_ITEM[oc.trilha];
  if (of) por({ id: 'oficio', nome: of[0], cm: of[1], min: 6, peso: of[2], valor: of[3], tipo: 'oficio' });
  const minhas = (v.financas.coisas ?? []).filter(t => !t.emprestadaA && !t.doImovel && (!t.local || t.local === 'casa') && t.estado > 15 && cor(t));
  const nota = (t: CoisaTida) => t.preco * (0.4 + t.estado / 160) + (t.apelido ? 4000 : 0) + (t.memoria ? 6000 : 0) + (Object.keys(cor(t)!.ajuda ?? {}).length ? 1200 : 0);
  const usa = (lista: CoisaTida[], n: number, f: (t: CoisaTida) => Item71) => { const vistos = new Set<string>(); for (const t of [...lista].sort((a, b) => nota(b) - nota(a))) { if (vistos.has(t.coisaId) || vistos.size >= n) continue; vistos.add(t.coisaId); por(f(t)); } };
  const nome = (t: CoisaTida) => `${cor(t)!.artigo} ${t.apelido ?? cor(t)!.nome}${t.memoria?.de ? ` que veio de ${t.memoria.de}` : ''}`;
  usa(minhas.filter(t => PORTATIL[t.coisaId]), c.crianca ? 4 : 3, t => ({ id: `c:${t.id}`, nome: nome(t), cm: PORTATIL[t.coisaId][0], min: 4, peso: PORTATIL[t.coisaId][1], valor: t.preco, coisaId: t.id, tipo: 'coisa' }));
  if (!c.crianca) usa(minhas.filter(t => PESADO[t.coisaId]), deCasa ? 4 : 2, t => ({ id: `c:${t.id}`, nome: nome(t), cm: PESADO[t.coisaId][0], min: PESADO[t.coisaId][1], peso: 9, valor: t.preco, coisaId: t.id, tipo: 'coisa' }));
  const q = (v.financas.colecao ?? []).filter(k => !k.emprestadaA && !k.emprestadaFora && (!k.local || k.local === 'casa')).sort((a, b) => (b.afeto ? 1e6 : 0) + b.valor - (a.afeto ? 1e6 : 0) - a.valor)[0];
  if (q) por({ id: `k:${q.id}`, nome: `${q.nome.charAt(0).toLowerCase()}${q.nome.slice(1)}, da sua coleção`, cm: 120, min: 5, peso: 1, valor: q.valor, tipo: 'familia' });
  return out;
}
/** Os nomes que faltam na mochila de quem é criança: o que ela mesma escolheria. */
export const MOCHILA71 = (c: Ctx71): number => (c.crianca ? 3 : c.velho || c.bebe ? 4 : 5);
