/**
 * VIDA 71 · as portas: quando cada tela nova aparece. Folha (só lê a vida; não importa `v71/`), porque as telas que
 * decidem isso são do pacote do Jogo e as mecânicas são do pacote de extras.
 */
import type { Vida } from '../tipos';
import { fora71, podeIntercambio71 } from './fora71';
import { idade, parceiro } from '../nucleo';
import { rngDe } from '../rng';
import { anoDe } from '../tempo';
import { cursoExiste } from '../eras/base/profissoes';
import { enteadosDaCasa71, outrosLados71 } from './pensao71';

/** Tempo livre · A turma: dos 13 aos 17, livre e em casa. */
export const portaJovem71 = (v: Vida): boolean => idade(v) >= 13 && idade(v) <= 17 && !v.justica?.prisao && !v.morte && !fora71(v);
/** Carreira · Formação: o ano fora (o convite, a ida, ou a possibilidade de pedir). */
export const portaIntercambio71 = (v: Vida): boolean => !!fora71(v) || podeIntercambio71(v);
/** Quem tem filho menor com alguém de outra casa, ou mora com os filhos de quem ama. */
export const portaCasas71 = (v: Vida): boolean => idade(v) >= 18 && (outrosLados71(v).length > 0 || enteadosDaCasa71(v).length > 0);
/** Os casos que ainda fazem sentido: um namoro que acabou no meio do ano leva o caso junto. */
export const casosVivos71 = (v: Vida) => (v.casas71?.casos ?? []).filter(k => k.par === parceiro(v)?.p.id || (k.id === 'e_fica' && !v.pessoas[k.par ?? '']?.vivo));
/** Quantas coisas esperam resposta nas duas casas. */
export const pedeCasas71 = (v: Vida): number => (portaCasas71(v) ? casosVivos71(v).length + (v.casas71?.arcos.filter(a => (a.processo || a.resp) && !a.suspensa).length ?? 0) : 0);
/** A ficha de um filho menor, ou de quem está do outro lado, leva às duas casas. */
export const temArco71 = (v: Vida, id: string): boolean => idade(v) >= 18 && outrosLados71(v).some(g => g.ex.id === id || g.filhos.some(f => f.id === id));
/** Quando há uma travessia, quando já houve, ou quando a casa é por sua conta (o seguro e o preparo). */
export const portaDesastre71 = (v: Vida): boolean => !!v.desastre71?.atual || !!v.desastre71?.passados.length || (v.t - v.eu.tNasc >= 216 && (v.moradia.tipo === 'propria' || v.moradia.tipo === 'aluguel'));
/** A cozinha que a pessoa comanda: o restaurante dela (o id da empresa) ou o emprego de chef (`emp:` + a entrada). */
export function casaDoChef71(v: Vida): string | undefined {
  if (v.justica?.prisao) return undefined;
  const e = v.financas.empresas?.find(x => x.tipo === 'restaurante' && x.papel !== 'investidor' && !!x.setor?.restaurante && x.estado !== 'encerrada' && x.estado !== 'abrindo' && x.estado !== 'interditada');
  return e ? e.id : v.trabalho.atual?.ocupacaoId === 'chef' ? `emp:${v.trabalho.atual.tPosto ?? v.trabalho.atual.tInicio}` : undefined;
}
export const portaChef71 = (v: Vida): boolean => !!casaDoChef71(v);
/** Quem vive de cliente com nome (`v71/atelie71`): a tatuagem, o desenho, a foto, o artesanato, a beleza e a costura. */
export const DO_ATELIE71: ReadonlySet<string> = new Set(['tatuador', 'ilustrador', 'fotografo', 'fotografo_estudio', 'artesao', 'cabeleireiro', 'cabeleireiro_salao', 'barbeiro', 'manicure', 'manicure_salao', 'costureiro', 'costureiro_piloto']);
export const portaAtelie71 = (v: Vida): boolean => idade(v) >= 18 && !v.justica?.prisao && !v.morte && !fora71(v) && DO_ATELIE71.has(v.trabalho.atual?.ocupacaoId ?? '');
/** O palco: Carreira · Arte para quem começa ou faz nas horas vagas; Carreira · Trabalho para quem vive disso. */
export const portaHumor71 = (v: Vida): boolean => idade(v) >= 18 && !v.justica?.prisao;
export const oficioDoHumor71 = (v: Vida): boolean => /^humorista/.test(v.trabalho.atual?.ocupacaoId ?? '');
export const oficioDoCirco71 = (v: Vida): boolean => /^circo_/.test(v.trabalho.atual?.ocupacaoId ?? '');
/** O circo não passa todo ano: um ano em cada três, mais ou menos, e sempre o mesmo ano para a mesma cidade desta vida. */
export const circoNaCidade71 = (v: Vida): boolean => rngDe(v.id, 'circo71', v.moradia.municipioId, Math.floor(v.t / 12)).chance(0.36);
/** O trabalho que dura (`v71/escritorio71`): a carteira, o projeto, o dinheiro dos outros, o caso. Os ofícios de cada pacote. */
export const OFICIOS_LONGOS71 = new Set(['corretor_imoveis', 'representante', 'jovem_aprendiz', 'estagio_adm', 'recepcionista', 'aux_adm', 'assistente_adm', 'analista_adm', 'analista_rh', 'coordenador_adm', 'gerente_adm', 'escriturario_banco', 'gerente_banco', 'analista_financeiro', 'auditor_fiscal', 'analista_judiciario', 'pesquisador_instituto']);
export const portaEscritorio71 = (v: Vida): boolean => { const e = v.trabalho.atual; return !!e && !v.justica?.prisao && !e.posAposentadoria && !e.formacaoAte && OFICIOS_LONGOS71.has(e.ocupacaoId); };
/** Quem ensina gente a mexer o corpo, dançar, tocar ou jogar bola (`v71/turma71`). */
export type OfTurma71 = 'treino' | 'danca' | 'musica' | 'bola';
const OF_TURMA71: Readonly<Record<string, OfTurma71>> = { personal: 'treino', coordenador_academia: 'treino', professor_danca: 'danca', professor_musica: 'musica', treinador_escolinha: 'bola' };
export const ofTurma71 = (v: Vida): OfTurma71 | undefined => (v.justica?.prisao ? undefined : OF_TURMA71[v.trabalho.atual?.ocupacaoId ?? '']);
/** Quem vive do forno ou do fogão dos outros (`v71/forno71`). O chef tem a cozinha dele. */
export type OfForno71 = 'fogao' | 'pao' | 'bolo';
const OF_FORNO71: Readonly<Record<string, OfForno71>> = { cozinheiro: 'fogao', padeiro: 'pao', confeiteiro: 'bolo', confeiteiro_padaria: 'bolo' };
export const ofForno71 = (v: Vida): OfForno71 | undefined => (v.justica?.prisao ? undefined : OF_FORNO71[v.trabalho.atual?.ocupacaoId ?? '']);
/** Quem vive do palco, da lona ou da cozinha de outra pessoa: o Trabalho vem em partes do ofício. */
export const palcoDoOficio71 = (v: Vida): boolean => portaEscritorio71(v) || !v.justica?.prisao && (oficioDoAtor71(v) || oficioDoDiretor71(v) || !!familiaOficina71(v)) || !v.justica?.prisao && idade(v) >= 18 && (portaArqueologia71(v) || portaAgencia71(v) || portaInvestigar71(v) || oficioDoHumor71(v) || oficioDoCirco71(v) || (v.trabalho.atual?.ocupacaoId === 'chef' && !!casaDoChef71(v)?.startsWith('emp:')) || !!ofTurma71(v) || !!ofForno71(v) || portaAtelie71(v) || portaLida71(v));
export const portaCirco71 = (v: Vida): boolean => !v.justica?.prisao && (oficioDoCirco71(v) || (idade(v) >= 18 && idade(v) <= 55 && circoNaCidade71(v)));
/** Quem vive de atuar, do teatro de bairro ao nome conhecido. */
export const oficioDoAtor71 = (v: Vida): boolean => /^ator/.test(v.trabalho.atual?.ocupacaoId ?? '');
export const oficioDoDiretor71 = (v: Vida): boolean => v.trabalho.atual?.ocupacaoId === 'diretor_cinema';
/** Dirigir começa perto do palco, do set, da câmera, do livro ou de um curso; o filme em curso segue com quem o começou. */
export const portaCinema71 = (v: Vida): boolean => !v.justica?.prisao && idade(v) >= 15 && (oficioDoDiretor71(v) || !!v.dir71 || (anoDe(v.t) >= 1912 && (!!v.caminhos.frentes.teatro || !!v.caminhos.frentes.fotografia || (v.caminhos.curriculo ?? []).length > 0 || oficioDoAtor71(v) || /^(fotografo|produtor_audiovisual|escritor)/.test(v.trabalho.atual?.ocupacaoId ?? '') || v.educacao.concluidos.some(c => ['cinema', 'artes_cenicas', 'tec_audiovisual'].includes(c.cursoId ?? '')))));
export const cursou71 = (v: Vida): boolean => v.educacao.concluidos.some(c => ['cinema', 'artes_cenicas', 'tec_audiovisual'].includes(c.cursoId ?? ''));
/** O que abre o ofício de dirigir, sem esperar convite. */
export function portasDoOficio71(v: Vida): { ok: boolean; texto: string }[] {
  const d = v.dir71, c = d?.curtas ?? [], bons = c.filter(f => f.resultado !== 'fracasso').length, // Quem dirigiu a montagem da companhia (a situação do palco) já sentou nessa cadeira uma vez.
  sets = (d?.assist ?? 0) + ((v.caminhos.situacoes ?? []).some(s => s.id === 'cena_dirigir' && s.intencao !== 'recusar') ? 1 : 0);
  return [{ ok: bons >= 2, texto: `Dois curtas que deram certo (você tem ${bons})` }, ...(cursou71(v) || ['cinema', 'artes_cenicas', 'tec_audiovisual'].some(c => cursoExiste(v, c)) ? [{ ok: cursou71(v) && bons >= 1, texto: `ou um curso de cinema, artes cênicas ou audiovisual e um curta (${cursou71(v) ? 'curso feito' : 'sem o curso'})` }] : []), { ok: sets >= 2 && c.length >= 1, texto: `ou dois sets como assistente e um curta (você tem ${sets})` }];
}
/** Em Carreira · Arte: quem atua sem viver disso (o elenco amador, a criança do teatro). */
export const portaAtor71 = (v: Vida): boolean => !oficioDoAtor71(v) && !!v.ator71 && (v.ator71.em.length > 0 || v.ator71.casos.length > 0 || !!v.ator71.mirim || !!v.caminhos.audiovisual?.contratos.some(c => c.status === 'proposta'));
export const portaArqueologia71 = (v: Vida): boolean => ['ajudante_escavacao', 'arqueologo', 'arqueologo_coord', 'arqueologo_missao', 'diretor_museu'].includes(v.trabalho.atual?.ocupacaoId ?? '');
export const portaAgencia71 = (v: Vida): boolean => v.trabalho.atual?.ocupacaoId === 'detetive_agencia';
/** O plantão da estrada, da guarda e da prisão. */
export const oficioDoPlantao71 = (v: Vida): 'prf' | 'gcm' | 'pen' | undefined => { const e = v.trabalho.atual; return !e || v.justica?.prisao || (e.formacaoAte && v.t < e.formacaoAte) ? undefined : e.ocupacaoId === 'policial_rodoviario' ? 'prf' : e.ocupacaoId === 'guarda_municipal' ? 'gcm' : e.ocupacaoId === 'policial_penal' ? 'pen' : undefined; };
/** Quem é da polícia e tem trabalho em andamento: a pasta, a bancada ou a escala. */
export const portaInvestigar71 = (v: Vida): boolean => portaInquerito71(v) || portaLaudo71(v) || !!oficioDoPlantao71(v);
/** A lida: quem trabalha na casa dos outros, no prédio dos outros, no mar ou na terra dos outros. */
const daLida71 = <T extends string>(m: Record<string, T>) => (v: Vida): T | undefined => (v.justica?.prisao ? undefined : m[v.trabalho.atual?.ocupacaoId ?? '']);
export const lidaDeCasa71 = daLida71<'ido' | 'bab' | 'dom'>({ cuidador: 'ido', baba: 'bab', diarista: 'dom', trabalhador_domestico: 'dom' });
export const lidaDePredio71 = daLida71<'por' | 'vig' | 'lim'>({ porteiro: 'por', zelador: 'por', vigilante: 'vig', supervisor_vigilancia: 'vig', aux_limpeza: 'lim', lider_limpeza: 'lim' });
export const lidaDoAno71 = daLida71<'pes' | 'rur' | 'agr'>({ pescador: 'pes', trabalhador_rural: 'rur', operador_maquinas: 'rur', tecnico_agricola: 'agr', agronomo: 'agr', agronomo_consultor: 'agr', agronomo_coordenador: 'agr' });
export const portaLida71 = (v: Vida): boolean => !!(lidaDeCasa71(v) || lidaDePredio71(v) || lidaDoAno71(v));
/** Quem faz laudo: a perícia oficial. */
export const portaLaudo71 = (v: Vida): boolean => !v.justica?.prisao && v.trabalho.atual?.ocupacaoId === 'perito_criminal' && !(v.trabalho.atual.formacaoAte && v.t < v.trabalho.atual.formacaoAte);
/** Quem investiga: investigador e delegado no Brasil; fora dele, a polícia do país, depois da academia. */
export const portaInquerito71 = (v: Vida): boolean => !v.justica?.prisao && ['policial_civil', 'delegado', 'policial', 'sargento_policia', 'inspetor_policia', 'comissario_policia'].includes(v.trabalho.atual?.ocupacaoId ?? '') && !(v.trabalho.atual?.formacaoAte && v.t < v.trabalho.atual.formacaoAte);
/** A oficina: qualquer adulto (com algum incômodo em casa, um projeto aberto ou uma invenção na estante a tela tem o que mostrar). */
export const portaInventor71 = (v: Vida): boolean => v.t - v.eu.tNasc >= 18 * 12;
export const portaRestauro71 = (v: Vida): boolean => idade(v) >= 18 && !v.justica?.prisao;
export const portaParque71 = (_v: Vida): boolean => false;
export const portaReality71 = (_v: Vida): boolean => false;
const FAMILIA71: Record<string, 'carro' | 'caminhao' | 'onibus' | 'marceneiro' | 'pedreiro' | 'eletricista' | 'encanador' | undefined> = {
  mecanico: 'carro', dono_oficina: 'carro', motorista_caminhao: 'caminhao', caminhoneiro: 'caminhao', motorista_onibus: 'onibus', marceneiro: 'marceneiro', dono_marcenaria: 'marceneiro',
  pedreiro: 'pedreiro', empreiteiro: 'pedreiro', eletricista: 'eletricista', encanador: 'encanador'
};
/** VIDA 71: o ofício que tem um serviço em andamento (`v71/oficina71`). */
export function familiaOficina71(v: Vida): 'carro' | 'caminhao' | 'onibus' | 'marceneiro' | 'pedreiro' | 'eletricista' | 'encanador' | undefined {
  if (v.justica?.prisao || v.morte) return undefined;
  const oc = v.trabalho.atual?.ocupacaoId ?? '';
  return FAMILIA71[oc];
}
