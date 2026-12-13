/**
 * VIDA 53 · Fase 4 — O PARTIDO POR DENTRO. Modelo: Escada (os degraus da direção) + Grupo (as alas).
 *
 * Antes, quase toda ação de partido pedia ter FUNDADO um partido: o filiado só tinha "disputar o próximo cargo", e nem o
 * presidente nacional escolhia candidato. Agora, em qualquer partido (o fundado ou o de sempre):
 *   AS ALAS      três por partido, com nome, líder de nome, tamanho e o que pensam de você (dito em palavras: fecha com
 *                você, simpatiza, dividida, desconfia, contra você — sem nota)
 *   OS DEGRAUS   o que cada cargo da direção pode fazer:
 *                  militante        panfletar, organizar um núcleo (numa ala), formar base
 *                  secretário       organizar o diretório, filiar gente (numa ala)
 *                  executiva        dividir o fundo partidário (desde 1995)
 *                  presidente       escolher os candidatos, fechar coligação, expulsar o infiel, acordo com outro
 *                                   partido (presidente estadual ou nacional)
 *   A CONVENÇÃO  campanha antes do voto: visitar uma ala por ano; na convenção, pesam as alas que fecham com você
 *   AS SITUAÇÕES o racha, a denúncia contra o correligionário, a janela da troca de legenda, o fundo eleitoral
 *                disputado, o candidato imposto pela nacional, a ficha suja — com memória (\`pol53_partido\`)
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { anoDe } from '../../tempo';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { paisDaVida } from '../../mundo/vida';
import { partidoDe } from '../../dados/partidos';
import { partidosDoPais } from '../../sistemas/politica';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { GANCHOS_PARTIDO53, marca41, nivelInterno41, nomeNpc41, pol41De } from '../../v41/politica/partido41';

/* ------------------------------------------------------------------ as alas */

export interface Ala53 { id: string; nome: string; lider: string; tamanho: number; apoio: number }
export interface Dentro53 { sigla: string; alas: Ala53[] }

const BANCO_ALAS: { id: string; nome: string; desde?: number }[] = [
  { id: 'historicos', nome: 'os históricos' },
  { id: 'jovem', nome: 'a ala jovem' },
  { id: 'sindical', nome: 'os sindicalistas' },
  { id: 'empresarial', nome: 'os empresários' },
  { id: 'religiosa', nome: 'a ala religiosa', desde: 1986 },
  { id: 'municipalista', nome: 'os prefeitos do interior' },
  { id: 'ideologica', nome: 'a ala ideológica' },
  { id: 'pragmatica', nome: 'os pragmáticos' }
];

const ano = (v: Vida) => anoDe(v.t);
const siglaDe = (v: Vida) => v.caminhos.politica?.partido;

/** As alas do partido em que a pessoa está (criadas na primeira vez; trocou de partido, as do novo). */
export function alas53(v: Vida): Ala53[] {
  const sig = siglaDe(v);
  if (!sig) return [];
  const x = pol41De(v);
  if (x.dentro53?.sigla === sig) return x.dentro53.alas;
  const r = rngDe(v.id, 'alas53', sig);
  const a = ano(v);
  const livres = BANCO_ALAS.filter(b => !b.desde || a >= b.desde);
  const escolhidas: typeof BANCO_ALAS = [];
  while (escolhidas.length < 3 && livres.length) escolhidas.push(livres.splice(r.int(0, livres.length - 1), 1)[0]);
  const pesos = escolhidas.map(() => 20 + r.int(0, 30));
  const soma = pesos.reduce((s, p) => s + p, 0);
  const alas = escolhidas.map((b, k) => ({ id: b.id, nome: b.nome, lider: nomeNpc41(v, `ala53_${sig}_${b.id}`, 50), tamanho: Math.round(pesos[k] / soma * 100), apoio: 35 + r.int(0, 25) }));
  x.dentro53 = { sigla: sig, alas };
  return alas;
}

/** O que a ala pensa de você, em palavras (relação sem nota). */
export const leituraDaAla53 = (a: Ala53) => (a.apoio >= 70 ? 'fecha com você' : a.apoio >= 55 ? 'simpatiza com você' : a.apoio >= 40 ? 'dividida' : a.apoio >= 25 ? 'desconfia de você' : 'contra você');
/** O peso das alas na convenção (o tamanho de cada uma vezes o quanto fecha com você), de −10 a +10. */
export function pesoNaConvencao53(v: Vida): number {
  const xs = alas53(v);
  if (!xs.length) return 0;
  const m = xs.reduce((s, a) => s + a.tamanho * a.apoio, 0) / 100;
  return Math.round(clamp((m - 45) / 2.5, -10, 10));
}
const mexer = (v: Vida, id: string, d: number) => { const a = alas53(v).find(x => x.id === id); if (a) a.apoio = Math.round(clamp(a.apoio + d)); };
const mexerTodas = (v: Vida, d: number, exceto?: string) => { for (const a of alas53(v)) if (a.id !== exceto) a.apoio = Math.round(clamp(a.apoio + d)); };

/* ------------------------------------------------------------------ as ações por degrau */

export type AcaoDentro53 = 'panfletar' | 'nucleo' | 'formar_base' | 'organizar_diretorio' | 'filiar_gente' | 'dividir_fundo' | 'escolher_candidatos' | 'coligacao' | 'expulsar_infiel' | 'acordo' | 'campanha_convencao';
export type OpDentro53 =
  | { o: 'partido53'; acao: Exclude<AcaoDentro53, 'nucleo' | 'filiar_gente' | 'dividir_fundo' | 'campanha_convencao' | 'escolher_candidatos' | 'coligacao'> }
  | { o: 'partido53'; acao: 'nucleo' | 'filiar_gente' | 'dividir_fundo' | 'campanha_convencao'; ala: string }
  | { o: 'partido53'; acao: 'escolher_candidatos'; criterio: 'fieis' | 'puxadores' | 'renovacao' }
  | { o: 'partido53'; acao: 'coligacao'; com: string };

/** O degrau mínimo de cada ação (0 militante … 6 presidente nacional) e o que ela faz, dito antes. */
export const ACOES_DENTRO53: Record<AcaoDentro53, { nome: string; sobre: string; degrau: number }> = {
  panfletar: { nome: 'Panfletar na feira e no terminal', sobre: 'O nome circula; os históricos e a ala jovem reparam em quem vai para a rua.', degrau: 0 },
  nucleo: { nome: 'Organizar um núcleo do partido', sobre: 'Uma ala ganha gente e passa a olhar você com outros olhos.', degrau: 0 },
  formar_base: { nome: 'Formar base no bairro', sobre: 'Reuniões em casa de apoiador: a base cresce, e cansa.', degrau: 0 },
  organizar_diretorio: { nome: 'Organizar o diretório', sobre: 'Ata em dia, reunião com pauta, contas abertas: todas as alas respeitam um pouco mais.', degrau: 1 },
  filiar_gente: { nome: 'Campanha de filiação', sobre: 'Os novos filiados entram por uma ala: ela cresce, e agradece.', degrau: 1 },
  dividir_fundo: { nome: 'Dividir o fundo partidário', sobre: 'Quem recebe mais fecha com você; as outras alas reclamam.', degrau: 3 },
  escolher_candidatos: { nome: 'Escolher os candidatos do partido', sobre: 'Quem entra na chapa: os fiéis, os puxadores de voto ou os novos.', degrau: 4 },
  coligacao: { nome: 'Fechar coligação com outro partido', sobre: 'Mais tempo de TV e mais votos; a ala ideológica torce o nariz.', degrau: 4 },
  expulsar_infiel: { nome: 'Expulsar quem vota contra o partido', sobre: 'O partido fica mais fiel; a ala do expulso, menos sua.', degrau: 4 },
  acordo: { nome: 'Fazer acordo com outro partido', sobre: 'Apoio mútuo na próxima eleição: os pragmáticos aplaudem; os ideológicos, não.', degrau: 4 },
  campanha_convencao: { nome: 'Fazer campanha para a convenção', sobre: 'Visitar uma ala, ouvir, prometer: na convenção, as alas que fecham com você pesam.', degrau: 0 }
};

const feitaNoAno = (v: Vida, k: string) => v.fatos[`partido53:${k}`] === ano(v);
const quantasNoAno = (v: Vida) => Object.keys(v.fatos).filter(k => k.startsWith('partido53:') && v.fatos[k] === ano(v)).length;

export function dispDentro53(v: Vida, op: OpDentro53): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const sig = siglaDe(v);
  if (!sig) return bloqueio('requisito', 'Primeiro, filie-se a um partido.');
  const x = pol41De(v);
  if (x.stf && x.stf.aposentado === undefined) return bloqueio('incompativel', 'Ministro do STF não pode ter atividade partidária (CF, art. 95).');
  if (x.partido?.sigla === sig && x.partido.fase !== 'registrado') return bloqueio('incompativel', 'O partido ainda não tem registro: primeiro, a formação.');
  const def = ACOES_DENTRO53[op.acao];
  const nivel = nivelInterno41(v) + (x.partido?.sigla === sig && x.partido.presidente === undefined ? 6 : 0);
  if (nivel < def.degrau) return bloqueio('requisito', `Isso é de quem é ${['militante', 'secretário do diretório', 'presidente do diretório', 'da executiva estadual', 'presidente estadual', 'da executiva nacional', 'presidente nacional'][def.degrau]} ou acima.`);
  if (feitaNoAno(v, op.acao)) return bloqueio('incompativel', 'Já foi feito este ano.');
  if (quantasNoAno(v) >= 3) return bloqueio('incompativel', 'Três frentes no partido por ano é o que o tempo dá.');
  const a = ano(v);
  if ('ala' in op && !alas53(v).some(y => y.id === op.ala)) return bloqueio('impossivel', 'Essa ala não existe no partido.');
  if (op.acao === 'dividir_fundo' && (paisDaVida(v) !== 'BR' || a < 1995)) return bloqueio('impossivel', 'O fundo partidário, como dinheiro para dividir, é da Lei dos Partidos (1995).');
  if (op.acao === 'coligacao') {
    if (!partidosDoPais(paisDaVida(v)).includes(op.com) || op.com === sig) return bloqueio('impossivel', 'Escolha outro partido.');
  }
  if (op.acao === 'campanha_convencao' && x.interno?.tentou === a) return bloqueio('incompativel', 'A convenção deste ano já foi.');
  return PERMITIDO;
}

export function fazerDentro53(v: Vida, op: OpDentro53): string {
  const a = ano(v);
  v.fatos[`partido53:${op.acao}`] = a;
  const pp = v.caminhos.politica!;
  const r = rngDe(v.id, 'partido53', op.acao, a);
  const ala = 'ala' in op ? alas53(v).find(y => y.id === op.ala) : undefined;
  const chamado = partidoDe(pp.partido!)?.chamado;
  switch (op.acao) {
    case 'panfletar': pp.reputacao = clamp(pp.reputacao + 1); pp.apoio = clamp(pp.apoio + 2); mexer(v, 'historicos', 3); mexer(v, 'jovem', 3); return 'Panfleto na mão, de banca em banca na feira. Os mais velhos do partido viram; a ala jovem também.';
    case 'nucleo': mexer(v, op.ala, 9); if (ala) ala.tamanho = Math.min(70, ala.tamanho + 2); pp.apoio = clamp(pp.apoio + 2); return `Um núcleo novo, ligado a ${ala!.nome}: doze pessoas, reunião às quintas. ${ala!.lider} passou a perguntar por você.`;
    case 'formar_base': pp.apoio = clamp(pp.apoio + 4); v.mente.estresse = clamp(v.mente.estresse + 3); return 'Reunião em casa de apoiador, café e cadeira emprestada. A base cresceu — e você chegou em casa às onze.';
    case 'organizar_diretorio': mexerTodas(v, 3); return 'O diretório ganhou ata em dia, reunião com pauta e prestação de contas. Até quem não gosta de você reconheceu.';
    case 'filiar_gente': mexer(v, op.ala, 7); if (ala) ala.tamanho = Math.min(70, ala.tamanho + 5); return `A campanha de filiação trouxe gente nova para ${ala!.nome}. ${ala!.lider} agradeceu em público.`;
    case 'dividir_fundo': mexer(v, op.ala, 15); mexerTodas(v, -6, op.ala); marca41(v, `Dividiu o fundo partidário favorecendo ${ala!.nome}.`, 'neutro'); return `${ala!.nome.replace(/^./, c => c.toUpperCase())} ficou com a maior parte do fundo. ${ala!.lider} fecha com você; as outras alas fizeram as contas.`;
    case 'escolher_candidatos': {
      if (op.criterio === 'fieis') { mexerTodas(v, 4); return `A chapa${chamado ? ` do ${chamado}` : ''} saiu com quem sempre esteve com o partido. As alas se sentiram lembradas; a chapa ficou menos competitiva.`; }
      if (op.criterio === 'puxadores') { v.fatos['partido41:quadros'] = a; mexer(v, 'ideologica', -8); mexer(v, 'historicos', -4); mexer(v, 'pragmatica', 6); return 'Você trouxe um apresentador de TV e um ex-jogador para a chapa: votos certos. Os históricos chamaram de "aluguel de legenda".'; }
      mexer(v, 'jovem', 10); mexer(v, 'historicos', -8); return 'Metade da chapa é de gente que nunca disputou nada. A ala jovem comemorou; os históricos se sentiram empurrados para fora.';
    }
    case 'coligacao': {
      const com = partidoDe(op.com)?.chamado ?? op.com;
      v.fatos['pol53_coligacao'] = a;
      pp.apoio = clamp(pp.apoio + 4); mexer(v, 'ideologica', -8); mexer(v, 'pragmatica', 6);
      const prop = a < 2020 ? '' : ' (desde 2020, só para prefeito, governador, senador e presidente: a proporcional acabou com a Emenda 97)';
      marca41(v, `Fechou coligação com ${com}.`, 'neutro');
      return `Coligação fechada com ${com}${prop}: mais tempo de TV, mais palanque. A ala ideológica soltou nota.`;
    }
    case 'expulsar_infiel': {
      const xs = alas53(v);
      const alvo = xs[r.int(0, xs.length - 1)];
      const quem = nomeNpc41(v, `infiel53_${a}`, 48);
      mexer(v, alvo.id, -10); mexerTodas(v, 3, alvo.id);
      marca41(v, `Expulsou ${quem}, de ${alvo.nome}, por infidelidade.`, 'neutro');
      return `${quem} votou contra a orientação do partido de novo: o conselho de ética expulsou. ${alvo.nome.replace(/^./, c => c.toUpperCase())} não gostou; as outras alas entenderam o recado.`;
    }
    case 'acordo': pp.reputacao = clamp(pp.reputacao + 2); mexer(v, 'pragmatica', 8); mexer(v, 'ideologica', -8); return 'Um acordo com outro partido para a próxima eleição: apoio aqui, apoio lá. Os pragmáticos brindaram.';
    case 'campanha_convencao': {
      mexer(v, op.ala, 10);
      return `Você passou a semana com ${ala!.nome}: ouviu, anotou, prometeu espaço. ${ala!.lider} disse que "vai conversar com o pessoal". Na convenção, isso pesa.`;
    }
  }
  return '';
}

/* ------------------------------------------------------------------ o peso na convenção */

GANCHOS_PARTIDO53.convencao = v => pesoNaConvencao53(v);

// O ano: as alas existem para quem está filiado (a tela só mostra) e o que pensam de você volta devagar ao meio —
// o favor de três anos atrás pesa menos que o de agora.
registrarGanchoDoAno39(v => {
  if (!siglaDe(v)) return;
  for (const a of alas53(v)) a.apoio = Math.round(a.apoio + (45 - a.apoio) * 0.12);
});

registrarExtra38(['partido53'], dispDentro53 as never, fazerDentro53 as never);
