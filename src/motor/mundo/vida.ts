/**
 * Onde a vida está no mundo. TRÊS PERGUNTAS DIFERENTES:
 *   - onde nasceu      → o país da cidade natal (não muda nunca);
 *   - de onde é        → as nacionalidades (mudam só por naturalização);
 *   - onde mora        → o país da moradia (muda numa migração).
 * Ninguém deriva uma da outra fora daqui.
 */

import { definirMesHistorico } from '../eras/base/moedas';
import { ladoNoMes, pacoteDaEra } from '../eras/base/pacote';
import { escolaMasculina, escolaPublicaNoAno } from '../eras/base/escolas71';
import { CORTE_DESDE, cursoGratuitoNoAno, escolaTecnicaNoAno, universidadeNoAno, VESTIBULAR_DESDE } from '../eras/base/ensino71';
import { definirLugarDaHistoria } from '../eras/base/sociedade4';
import type { Pessoa, Vida } from '../tipos';
import { existeMunicipio, municipio, paisDaCidade } from '../dados/lugares';
import { PAIS_PADRAO, perfilDoPais, temPerfil } from './registro';
import { definirPaisCorrente } from './moeda';
import type { PerfilDePais } from './tipos';
import { nacionalidadesAoNascer } from './cidadania';

/** O país onde a pessoa mora. */
export const paisDaVida = (v: Vida): string => paisDaCidade(v.moradia.municipioId);
/** O país onde nasceu. */
export const paisNatal = (v: Vida): string => paisDaCidade(v.eu.municipioNatal);
/** As nacionalidades (a primeira, a de nascença). */
export const nacionalidadesDaVida = (v: Vida): string[] => (v.eu.nacionalidades?.length ? v.eu.nacionalidades : [paisNatal(v)]);
export const temNacionalidade = (v: Vida, pais: string) => nacionalidadesDaVida(v).includes(pais);

/** As instituições do lugar onde a pessoa mora (escola, trabalho, política, saúde...). */
export const perfilDaVida = (v: Vida): PerfilDePais => perfilDoPais(paisDaVida(v));

/** Uma pessoa do mundo: onde mora e de onde é. */
export const paisDaPessoa = (p: Pessoa): string => (existeMunicipio(p.municipioId) ? paisDaCidade(p.municipioId) : PAIS_PADRAO);
export function nacionalidadesDaPessoa(p: Pessoa): string[] {
  if (p.nacionalidades?.length) return p.nacionalidades;
  // Sem o campo: a do país onde nasceu; sem a cidade natal, a do país onde mora (quem nasceu no mundo do jogo nasceu
  // onde a família morava — e quem mudou de país depois teve a nacionalidade gravada na mudança).
  const lugar = p.municipioNatal && existeMunicipio(p.municipioNatal) ? p.municipioNatal : existeMunicipio(p.municipioId) ? p.municipioId : undefined;
  return [lugar ? paisDaCidade(lugar) : PAIS_PADRAO];
}

/** Os blocos de livre circulação de um país. */
export const blocosDoPais = (pais: string): string[] => (temPerfil(pais) ? perfilDoPais(pais).migracao.blocos : []);

/** A pessoa (por alguma nacionalidade) circula livremente até este país? */
export function circulaLivre(nacionalidades: string[], destino: string): boolean {
  const blocos = blocosDoPais(destino);
  return nacionalidades.some(n => n === destino || blocosDoPais(n).some(b => blocos.includes(b)));
}

/** As línguas que a pessoa fala: a da terra onde nasceu e as que aprendeu. */
export function linguasDaPessoa(v: Vida): string[] {
  const natal = paisNatal(v);
  const casa = temPerfil(natal) ? perfilDoPais(natal).idiomas[0] : 'português';
  return [...new Set([casa, ...(v.mundo?.idiomas ?? [])])];
}

/** Fala a língua do dia a dia do país onde mora? */
export const falaALingua = (v: Vida): boolean => linguasDaPessoa(v).includes(perfilDaVida(v).idiomas[0]);

/**
 * O peso de ter chegado há pouco (para uma vaga, para uma entrevista): sem a
 * língua e sem rede, a mesma pessoa é menos chamada. Some com a adaptação.
 */
export function penaDeChegada(v: Vida): number {
  const a = v.mundo?.adaptacao;
  if (a === undefined) return 0;
  return ((falaALingua(v) ? 0 : 0.14) + 0.05) * (1 - a / 100);
}

/**
 * A escola do país onde a pessoa mora, em palavras: o exame que abre a
 * universidade ("o ENEM", "a EBAU", "o gaokao"), o sistema de vagas, a bolsa
 * e o crédito públicos. As telas e os textos falam por aqui — nunca "ENEM"
 * escrito à mão.
 */
export function educacaoDaVida(v: Vida) {
  const pais = paisDaVida(v);
  const ano = Math.floor(v.t / 12);
  return v.era && pais === 'BR' && ano < 2010 ? educacaoDoPais(pais, ano) : educacaoDoPais(pais);
}

/**
 * VIDA 55: a entrada na universidade no Brasil de cada época. Antes do Enem (1998), o vestibular; o Enem só passou a distribuir
 * vagas com o Sisu (2010); o ProUni é de 2005; o crédito, do Crédito Educativo (1976) ao FIES (1999). Antes disso, nada disso havia.
 */
const ETAPAS_BR = () => perfilDoPais(PAIS_PADRAO).educacao.etapas;
/** VIDA 71: o grupo escolar e o ginásio, a escola de 1º e de 2º grau: a escola pública com o nome do ano. */
function instituicoesBR71(ano: number) {
  const hoje = perfilDoPais(PAIS_PADRAO).educacao.instituicoes!;
  const f = escolaPublicaNoAno(ano, 'fund1'), g = escolaPublicaNoAno(ano, 'fund2'), m = escolaPublicaNoAno(ano, 'medio');
  return { ...hoje, universidade: universidadeNoAno(ano), tecnico: escolaTecnicaNoAno(ano), livre: cursoGratuitoNoAno(ano), escolaFundamental: f.tipo, escolaGinasio: g.tipo, escolaMedio: m.tipo, nomeEscolaFundamental: f.nome, nomeEscolaMedio: m.nome };
}
function educacaoBR55(ano: number) {
  const inst = instituicoesBR71(ano);
  const comArtigo = (n: string) => `${escolaMasculina(n) ? 'o' : 'a'} ${n}`;
  return {
    instituicoes: inst,
    ...(ano < 1998 ? { exame: { nome: ano < VESTIBULAR_DESDE ? 'exame de admissão' : 'vestibular', artigo: 'o' as const } } : {}),
    sistemaDeVagas: ano < VESTIBULAR_DESDE ? 'a nota no exame de admissão' : ano < CORTE_DESDE ? 'a nota no vestibular' : 'a classificação no vestibular',
    ...(ano < 2005 ? { bolsa: undefined } : {}),
    credito: ano >= 1999 ? { nome: 'FIES', teto: 3 } : ano >= 1976 ? { nome: 'Crédito Educativo', teto: 3 } : undefined,
    ...(ano < 2004 ? { cotas: false } : {}),
    // VIDA 71: o ginásio e o colegial (1942), o 1º e o 2º grau (Lei 5.692/1971), antes do fundamental e do médio da LDB (1996).
    ...(ano < 1997 ? { etapas: { ...ETAPAS_BR(), publica: { creche: ano < 1972 ? 'a creche do bairro' : ETAPAS_BR().publica.creche, fundamental: comArtigo(inst.escolaFundamental), medio: comArtigo(inst.escolaMedio) }, ...(ano < 1931 ? { fundamental: 'ginásio', medio: 'curso preparatório' } : ano < 1942 ? { fundamental: 'ginásio', medio: 'curso complementar' } : ano < 1972 ? { fundamental: 'ginásio', medio: 'colegial' } : { fundamental: '1º grau', medio: '2º grau' }) } } : {})
  };
}

/** O gênero do nome de uma etapa ("a primária", "o liceu", "a ESO", "o Gymnasium"). */
const artigoEtapa = (n: string): 'o' | 'a' => (/^(escola|primária|preparatória|ESO|Grundschule|senior school)/i.test(n) ? 'a' : 'o');
const formas = (nome: string) => {
  const a = artigoEtapa(nome);
  return { nome, o: `${a} ${nome}`, no: `${a === 'o' ? 'no' : 'na'} ${nome}`, do: `${a === 'o' ? 'do' : 'da'} ${nome}`, completo: `${nome} ${a === 'o' ? 'completo' : 'completa'}` };
};

/**
 * A escola de um país, em palavras e regras — a FONTE ÚNICA do exame de
 * ingresso: o rótulo do botão, a elegibilidade, a ação, o resultado, a
 * Linha da Vida e a tela leem daqui. Se o lugar usa o SAT, tudo diz SAT.
 */
export function educacaoDoPais(pais: string, anoBR?: number) {
  const base = perfilDoPais(temPerfil(pais) ? pais : PAIS_PADRAO).educacao;
  const e: typeof base = anoBR !== undefined ? { ...base, ...educacaoBR55(anoBR) } : base;
  const a = e.exame.artigo;
  const nome = e.exame.nome;
  const prova = e.exame.prova !== false;
  return {
    ...e,
    pais,
    nome,
    /** O exame é uma prova (o ENEM, o SAT) — ou é o boletim do último ano (o Canadá), que não "se faz". */
    prova,
    /** O rótulo da ação, o mesmo em toda tela: "Fazer o SAT deste ano". */
    acao: e.exame.acao ?? `Fazer ${a} ${nome} deste ano`,
    /** "Você fez o SAT e tirou 640." / "Fechou o boletim do último ano com média 640." */
    fez: (nota: number) => (prova ? `Você fez ${a} ${nome} e tirou ${nota}.` : `Fechou ${a} ${nome} com média ${nota}.`),
    /** As etapas da escola com artigo ("o fundamental", "a primária", "o liceu"). */
    fundamental: formas(e.etapas.fundamental),
    medio: formas(e.etapas.medio),
    /** O rótulo de cada via de ingresso (as ids `sisu`/`prouni`/`fies` são internas; o nome é do país). */
    via: {
      sisu: e.ingresso === 'acesso_aberto' ? 'Universidade pública — matrícula aberta' : `${anoBR !== undefined && anoBR < 1934 ? 'Faculdade oficial' : 'Universidade pública'} — ${e.sistemaDeVagas ? e.sistemaDeVagas.replace(/^(o|a) /, '') : e.ingresso === 'candidatura' ? 'candidatura' : 'pela nota'}`,
      prouni: e.bolsa ? `${e.bolsa.nome} — bolsa` : 'Bolsa pública',
      fies: e.credito ? `${e.credito.nome} — crédito estudantil` : 'Crédito estudantil'
    },
    o: `${a} ${nome}`, O: `${a.toUpperCase()} ${nome}`,
    do: `${a === 'o' ? 'do' : 'da'} ${nome}`, no: `${a === 'o' ? 'no' : 'na'} ${nome}`, No: `${a === 'o' ? 'No' : 'Na'} ${nome}`,
    pelo: `${a === 'o' ? 'pelo' : 'pela'} ${nome}`, para: `para ${a} ${nome}`,
    /** O sistema que distribui as vagas pela nota (no Brasil, o SISU). */
    vagas: e.sistemaDeVagas ?? 'a seleção pela nota',
    aberto: e.ingresso === 'acesso_aberto',
    inst: e.instituicoes ?? {
      universidade: 'a universidade pública', tecnico: 'a escola técnica pública', livre: 'um curso gratuito de formação profissional',
      escolaFundamental: 'escola pública', escolaMedio: 'escola secundária pública', nomeEscolaFundamental: 'Escola Pública', nomeEscolaMedio: 'Escola Secundária'
    }
  };
}

/** O nome de um programa sem artigo ("a bolsa da JASSO" → "bolsa da JASSO"). */
const limpo = (n: string) => n.replace(/^(o|a) /, '');
const feminino = (n: string) => /^(a |bolsa|gratuidade|política|becas?)/i.test(n);
/** "o FIES", "o HECS-HELP", "a bolsa da JASSO". */
export const oPrograma = (n: string) => `${feminino(n) ? 'a' : 'o'} ${limpo(n)}`;
/** "do ProUni", "da bolsa da JASSO". */
export const doPrograma = (n: string) => `${feminino(n) ? 'da' : 'do'} ${limpo(n)}`;

/** Há quantos anos a pessoa mora no país onde está (a vida inteira, para quem nunca saiu). */
export const anosNoPais = (v: Vida): number => Math.floor((v.t - (v.fatos['chegou_pais'] ?? v.eu.tNasc)) / 12);

/**
 * As nacionalidades de quem nasce (filho, neto, irmão), pelo lugar e pelos
 * pais (`mundo/cidadania`). Devolve undefined quando é a de sempre — a do
 * país onde nasce, sozinha —, para não gravar o óbvio.
 */
export function nacionalidadesDoBebe(municipioNatal: string, dosPais: string[][], anosDosPais: number): string[] | undefined {
  const pais = paisDaCidade(municipioNatal);
  const n = nacionalidadesAoNascer(pais, [...new Set(dosPais.flat())], anosDosPais);
  return n.length === 1 && n[0] === pais ? undefined : n;
}

/** O texto e as telas desta vida falam na moeda do país onde ela mora. Quem entra no motor chama. */
export function entrarNaVida(v: Vida): void {
  definirPaisCorrente(paisDaVida(v));
  // ERAS HISTÓRICAS: a moeda da época sai do mês corrente da vida (nada muda numa vida contemporânea).
  definirMesHistorico(v.era ? v.t : null, paisDaVida(v), v.era ? ladoDaVida(v) : 'oeste');
  // ERAS v4: onde a vida está e o que ela já mudou no mundo (as reformas valem no alcance delas). Contemporânea: nada.
  definirLugarDaHistoria(v.era?.historia, v.era ? v.moradia.municipioId : undefined, v.era && existeMunicipio(v.moradia.municipioId) ? municipio(v.moradia.municipioId).uf : undefined);
}

/**
 * ERAS v3: de que lado do país dividido a vida está agora (a Alemanha de 1949–1990): pela divisão onde mora; numa cidade
 * partilhada (Berlim), pelo lado da família (`era.partilha`). Fora disso, 'oeste' (o país inteiro).
 */
export function ladoDaVida(v: Vida): 'oeste' | 'leste' {
  const pais = paisDaVida(v);
  const p = pacoteDaEra(pais);
  if (!p?.divisao || !v.era) return 'oeste';
  return ladoNoMes(p, municipio(v.moradia.municipioId).uf, v.t, v.era.partilha ?? 0.99);
}
