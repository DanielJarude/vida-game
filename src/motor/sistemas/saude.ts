/**
 * Saúde jogável: sinal → percepção → cuidado (ou não) → diagnóstico →
 * tratamento → evolução → recuperação, controle ou consequência.
 *
 * Uma condição crônica nasce SEM NOME (`diagnosticada: false`): ela já age
 * sobre o corpo (a mesma perda de saúde de uma condição sem tratamento), mas
 * a pessoa só percebe os sinais — e a tela "Você" os mostra, com o cuidado
 * possível (ir ao médico). Quem vai ao médico descobre cedo; quem ignora
 * pode descobrir tarde, num susto, e o tratamento rende menos. Quem tem
 * plano de saúde faz check-up com mais frequência (e descobre cedo mais vezes).
 *
 * Não é simulador médico: poucas condições, poucos estados, consequências
 * plausíveis em quem já lê o corpo (saúde, condicionamento, trabalho, escola,
 * treino, risco de morte, bem-estar) e uma linha na Linha da Vida quando algo
 * muda a vida (o diagnóstico, o susto, a remissão, o controle).
 */

import type { Rng } from '../rng';
import { clamp, rngDe } from '../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { anoDe } from '../tempo';
import type { Condicao, Vida } from '../tipos';
import { escrever, idade, lembrarCom, marcarFato, temFato } from '../nucleo';
import { perfilDaVida } from '../mundo/vida';

const CONTRAI = { o: ['pelo', 'do', 'no'], a: ['pela', 'da', 'na'], os: ['pelos', 'dos', 'nos'], as: ['pelas', 'das', 'nas'] } as const;

/**
 * A rede pública de saúde do país onde a pessoa mora (`perfil.saude`), nas
 * formas que o texto pede: "o SUS" → "pelo SUS", "do SUS", "no SUS"; "a
 * ASSE" → "pela ASSE". E o que o sistema muda na conta:
 *   - fatorParticular: onde a saúde depende de seguro, quem não tem plano
 *     paga o preço de verdade (o custo do plano do país mede esse preço);
 *   - fatorEspera: onde a rede é universal, a fila anda mais rápido.
 * No Brasil (misto), os dois são 1: tudo como sempre foi.
 */
export function redeDeSaude(v: Vida) {
  const s = perfilDaVida(v).saude;
  const m = /^(o|a|os|as) (.+)$/.exec(s.redePublica);
  const art = m?.[1] as keyof typeof CONTRAI | undefined;
  const nome = m ? m[2] : s.redePublica;
  const f = (k: 0 | 1 | 2, sem: string) => (art ? `${CONTRAI[art][k]} ${nome}` : `${sem} ${nome}`);
  return {
    sistema: s.sistema, nome, o: s.redePublica, pelo: f(0, 'por'), do: f(1, 'de'), no: f(2, 'em'),
    fatorParticular: s.sistema === 'seguro' ? s.custoPlano : 1,
    fatorEspera: s.sistema === 'universal' ? 0.5 : 1
  };
}

/** Os sinais que o corpo dá antes de a condição ter nome (o que a pessoa percebe). */
export const SINAIS: Record<string, string> = {
  hipertensao: 'dores de cabeça que voltam e um cansaço sem explicação',
  diabetes: 'muita sede, cansaço e a vista embaçando de vez em quando',
  depressao: 'um desânimo que não passa e o sono bagunçado',
  ansiedade: 'aperto no peito e o coração disparando sem motivo',
  coluna: 'uma dor nas costas que não vai embora',
  cancer: 'um cansaço diferente e peso perdido sem querer'
};

export const semNome = (c: Condicao) => c.diagnosticada === false;

/** Condições de saúde mental (o cuidado é acompanhamento: psicólogo, UBS, CAPS). */
export const MENTAIS = new Set(['depressao', 'ansiedade']);

/**
 * Encaminhamento público para acompanhamento psicológico: quem tem uma
 * condição de saúde mental com nome é atendido pelo SUS (UBS, e CAPS/CAPSi nos
 * casos que pedem mais) — o dinheiro da casa não impede o cuidado.
 */
export const encaminhado = (v: Vida) => v.corpo.condicoes.some(c => MENTAIS.has(c.id) && diagnosticada(c));
export const diagnosticada = (c: Condicao) => c.diagnosticada !== false;

/** Os sinais percebidos agora (condições que ainda não têm nome). */
export function sinaisDoCorpo(v: Vida): { id: string; texto: string; desde: number }[] {
  return v.corpo.condicoes.filter(semNome).map(c => ({ id: c.id, texto: SINAIS[c.id] ?? 'um incômodo que não passa', desde: c.tInicio }));
}

/** Quanto uma condição séria pesa no desempenho do trabalho (sem tratamento pesa mais). */
export function pesoDaSaudeNoTrabalho(v: Vida): number {
  let p = 0;
  for (const c of v.corpo.condicoes) {
    if (!c.cronica) continue;
    if (c.gravidade >= 3) p += c.tratando ? 3 : 6;
    else if (c.gravidade >= 2) p += c.tratando ? 0.5 : 3;
    else if (c.id === 'coluna' && !c.tratando) p += 1.5;
  }
  return Math.min(8, p);
}

/** Dá nome à condição (no consultório ou no susto). Tarde: depois de anos de sinais (câncer: um ano). */
export function diagnosticar(v: Vida, c: Condicao, _como: 'consulta' | 'susto' | 'checkup'): boolean {
  if (diagnosticada(c)) return false;
  // REWORK 10.5 · SAU-02: a demora conta até a primeira procura (os exames que não fecharam não são descuido).
  const anos = (Math.min(v.t, c.procurou ?? v.t) - c.tInicio) / 12;
  c.diagnosticada = true;
  delete c.procurou;
  c.tDiagnostico = v.t;
  c.tarde = c.id === 'cancer' ? anos >= 1 : anos >= 3;
  v.fatos[`diagnostico_${c.id}`] = v.t;
  return true;
}

const TEXTO_DIAGNOSTICO: Record<string, (tarde: boolean) => string> = {
  hipertensao: t => `A medição no consultório deu alta: pressão alta${t ? ', e pelo jeito há anos' : ''}. O médico falou em remédio para o resto da vida.`,
  diabetes: t => `O exame de sangue apontou diabetes${t ? ' — os sinais já vinham de tempos' : ''}. A comida da casa precisou mudar.`,
  depressao: () => 'Os meses pesados ganharam um nome no consultório: depressão.',
  ansiedade: () => 'As crises de falta de ar sem motivo tinham diagnóstico: ansiedade.',
  coluna: () => 'A dor nas costas virou hérnia de disco na ressonância.',
  cancer: t => (t ? 'Uma biópsia, uma palavra que ninguém quer ouvir: câncer. E já não era tão no começo.' : 'Um nódulo, uma biópsia, uma palavra que ninguém quer ouvir: câncer. Pego cedo, disse o médico.')
};

export function textoDoDiagnostico(c: Condicao): string {
  return (TEXTO_DIAGNOSTICO[c.id] ?? (() => `O médico deu nome ao que o corpo sentia: ${c.nome}.`))(!!c.tarde);
}

/** O diagnóstico entra na Linha da Vida (uma vez por condição). */
export function registrarDiagnostico(v: Vida, c: Condicao, como: 'consulta' | 'susto' | 'checkup'): string {
  const texto = como === 'susto' ? textoSusto(c) : textoDoDiagnostico(c);
  escrever(v, { texto, relevancia: c.gravidade >= 2 || c.tarde ? 'marco' : 'biografia', tema: 'saude', tom: 'ruim', escolha: como === 'consulta' });
  return texto;
}

function textoSusto(c: Condicao): string {
  return c.id === 'hipertensao' ? 'Passou mal de repente e foi parar no pronto-socorro: a pressão nas alturas. Os sinais vinham de anos.'
    : c.id === 'diabetes' ? 'Um mal-estar forte levou ao pronto-socorro: diabetes, descoberta tarde.'
      : c.id === 'cancer' ? 'Os sinais não passaram e vieram os exames: câncer — descoberto quando já não era tão no começo.'
        : c.id === 'coluna' ? 'Travou de dor e não levantou da cama: hérnia de disco.'
          : `O corpo obrigou a parar: ${c.nome}.`;
}

/** VIDA 66: a chance de remissão no ano (regra do jogo, não dado médico): a base de sempre mais o que as escolhas do tratamento somaram. */
export const chanceDeRemissao66 = (cond: Condicao): number => Math.max(0.05, Math.min(0.55, (cond.tarde ? 0.14 : 0.32) + (cond.jornada66?.ajuda ?? 0)));

/**
 * Um ano de condições: o que não tem nome pode se revelar num susto (e o
 * corpo cobra); o que é tratado há tempo pode entrar em remissão ou em
 * controle. Chamado pelo corpo, antes da deriva da saúde do ano seguinte.
 */
export function evoluirCondicoes(v: Vida, r: Rng): void {
  const c = v.corpo;
  for (const cond of [...c.condicoes]) {
    if (!cond.cronica) continue;
    const anos = (v.t - cond.tInicio) / 12;
    if (semNome(cond)) {
      // Saúde mental de criança e adolescente: a família ou a escola pode perceber e levar à UBS — o que
      // dá nome e encaminha (acompanhamento pela rede pública — no Brasil, o SUS —, de graça), mas o acompanhamento em si ainda é escolha.
      if (idade(v) < 18 && MENTAIS.has(cond.id)) {
        if (r.chance(0.2)) {
          diagnosticar(v, cond, 'consulta');
          escrever(v, { texto: `${idade(v) < 12 ? 'A família percebeu' : 'Na escola, perceberam'} que algo não ia bem, e a família levou ao posto de saúde: ${cond.nome}. Veio o encaminhamento para acompanhamento ${redeDeSaude(v).pelo}.`, relevancia: 'biografia', tema: 'saude', tom: 'ruim' });
        }
        continue;
      }
      // Criança e adolescente: quem percebe e leva ao médico são os adultos da casa — e o tratamento vem com eles.
      if (idade(v) < 18 && r.chance(0.6)) {
        diagnosticar(v, cond, 'consulta');
        cond.tratando = true;
        escrever(v, { texto: `${textoDoDiagnostico(cond)} A família levou ao médico e o tratamento começou.`, relevancia: cond.gravidade >= 2 ? 'marco' : 'biografia', tema: 'saude', tom: 'ruim' });
        continue;
      }
      // VIDA 66: quem fica no acompanhamento depois da remissão descobre a volta da doença num exame, não num susto.
      if (cond.id === 'cancer' && v.fatos['acompanha66'] !== undefined && rngDe(v.id, 'acompanha66', v.t).chance(0.8)) {
        diagnosticar(v, cond, 'checkup');
        cond.tarde = undefined; cond.tratando = true;
        escrever(v, { texto: 'O exame de acompanhamento mostrou que o câncer voltou. Descoberto cedo, o tratamento recomeçou no mesmo mês.', relevancia: 'marco', tema: 'saude', tom: 'ruim' });
        continue;
      }
      // Quem ignora os sinais: um dia o corpo obriga.
      const susto = cond.id === 'cancer' ? (anos >= 1 ? 0.45 : 0.15)
        : cond.id === 'hipertensao' || cond.id === 'diabetes' ? (anos >= 3 ? 0.14 : 0.03)
          : cond.id === 'coluna' ? (anos >= 2 ? 0.12 : 0.03) : 0;
      if (susto && r.chance(susto)) {
        diagnosticar(v, cond, 'susto');
        c.saude = clamp(c.saude - (cond.id === 'cancer' ? 6 : 8));
        v.fatos[`susto_${cond.id}`] = v.t;
        registrarDiagnostico(v, cond, 'susto');
        if (v.financas.planoDeSaude) cond.tratando = true;
      }
      continue;
    }
    if (!cond.tratando) { cobrarAbandono(v, cond); continue; }
    cond.tTratamento ??= v.t;
    const tratandoHa = cond.tDiagnostico !== undefined ? (v.t - cond.tDiagnostico) / 12 : anos;
    // Câncer tratado: remissão possível depois de um ano de tratamento (descoberto tarde, menos).
    if (cond.id === 'cancer' && tratandoHa >= 1 && r.chance(chanceDeRemissao66(cond))) {
      c.condicoes = c.condicoes.filter(x => x !== cond);
      v.fatos['remissao66_t'] = v.t;
      delete v.fatos['acompanha66'];
      const quem66 = cond.jornada66?.quem;
      if (quem66 && v.pessoas[quem66]?.vivo) lembrarCom(v, quem66, 'Esteve ao seu lado no tratamento, da primeira sessão à última.', 'apoio', 3);
      marcarFato(v, 'remissao_cancer');
      escrever(v, { texto: `Terminou o tratamento do câncer: remissão.${cond.tarde ? ' Depois de tudo, quase ninguém acreditava.' : ' Ter descoberto cedo fez diferença.'}`, relevancia: 'marco', tema: 'saude', tom: 'bom' });
      continue;
    }
    if (cond.id === 'coluna' && tratandoHa >= 1 && r.chance(0.2)) {
      c.condicoes = c.condicoes.filter(x => x !== cond);
      escrever(v, { texto: 'Com a fisioterapia, a dor nas costas foi embora. Levou tempo.', relevancia: 'biografia', tema: 'saude', tom: 'bom' });
      continue;
    }
    // Crônica tratada há anos: controle — uma linha, uma vez.
    if ((cond.id === 'hipertensao' || cond.id === 'diabetes') && tratandoHa >= 2 && !temFato(v, `controle_${cond.id}`)) {
      marcarFato(v, `controle_${cond.id}`);
      escrever(v, { texto: cond.id === 'hipertensao' ? 'A pressão ficou controlada com o remédio de todo dia.' : 'O diabetes ficou sob controle: remédio, dieta, exame a cada seis meses.', relevancia: 'biografia', tema: 'saude', tom: 'bom' });
    }
  }
}

/* ------------------------------------------------------------ REWORK 10.6 · P4 — parar o tratamento */

/** O que parar costuma trazer, por condição (dito ANTES de parar, e cobrado depois — nunca uma punição igual para tudo). */
const ABANDONO: Record<string, { risco: string; chance: number; saude: number; cobra: string }> = {
  cancer: { risco: 'Interromper o tratamento do câncer pode deixar a doença avançar — e a volta fica mais difícil.', chance: 0.4, saude: 9, cobra: 'O câncer, sem tratamento, voltou a avançar: os exames pioraram.' },
  hipertensao: { risco: 'Sem o remédio, a pressão volta a subir: risco de crise e, com os anos, de um susto mais sério.', chance: 0.18, saude: 5, cobra: 'Sem o remédio, a pressão subiu de novo: uma crise levou ao pronto-socorro.' },
  diabetes: { risco: 'Sem remédio e acompanhamento, o açúcar sai do controle: mal-estar, internação, complicações com o tempo.', chance: 0.18, saude: 5, cobra: 'Sem acompanhamento, o diabetes saiu do controle: um mal-estar forte, uns dias internado.' },
  coluna: { risco: 'Sem a fisioterapia, a dor nas costas tende a voltar.', chance: 0.22, saude: 3, cobra: 'A dor nas costas voltou forte, do jeito de antes da fisioterapia.' },
  depressao: { risco: 'Parar o acompanhamento pode trazer os sintomas de volta, aos poucos.', chance: 0.25, saude: 2, cobra: 'Sem o acompanhamento, a tristeza voltou a pesar nos dias.' },
  ansiedade: { risco: 'Parar o acompanhamento pode trazer as crises de volta.', chance: 0.25, saude: 2, cobra: 'Sem o acompanhamento, as crises voltaram.' }
};
const ABANDONO_GERAL = { risco: 'Sem o tratamento, a condição pode piorar — e o corpo cobra depois.', chance: 0.15, saude: 3, cobra: 'Sem o tratamento, a condição piorou.' };
const abandonoDe = (id: string) => ABANDONO[id] ?? ABANDONO_GERAL;

/** Dá para parar este tratamento? (é escolha de adulto; o de uma criança, os responsáveis decidem) */
export function podeParaTratamento(v: Vida, condicaoId: string): Veredito {
  const cond = v.corpo.condicoes.find(c => c.id === condicaoId);
  if (!cond || cond.lesao || !cond.cronica) return bloqueio('impossivel', 'Não há esse tratamento.');
  if (!cond.tratando) return bloqueio('incompativel', 'Esse tratamento já não está acontecendo.');
  if (idade(v) < 18) return bloqueio('ilegal', 'O tratamento de uma criança ou adolescente quem decide são os responsáveis.');
  return PERMITIDO;
}

/** O risco de parar, em palavras — com o peso da gravidade e da adesão até aqui. */
export function riscoDeParar(v: Vida, cond: Condicao): string {
  const a = abandonoDe(cond.id);
  const meses = cond.tTratamento !== undefined ? v.t - cond.tTratamento : 0;
  const peso = cond.gravidade >= 3 ? ' A condição é grave: o risco é maior.' : '';
  const volta = cond.id === 'cancer' ? ' Retomar depois é possível, procurando atendimento de novo.' : ' Dá para retomar depois, procurando atendimento de novo.';
  return `${a.risco}${peso}${meses >= 24 && cond.id !== 'cancer' ? ' Os anos de tratamento ajudam a segurar um pouco.' : ''}${volta}`;
}

/** Para o tratamento: registra quando e depois de quanto tempo (a adesão), e diz o que pode vir. */
export function pararTratamento(v: Vida, condicaoId: string): string {
  const cond = v.corpo.condicoes.find(c => c.id === condicaoId)!;
  const meses = cond.tTratamento !== undefined ? Math.max(0, v.t - cond.tTratamento) : 0;
  cond.tratando = false;
  cond.abandono = { t: v.t, meses, vezes: (cond.abandono?.vezes ?? 0) + 1 };
  cond.tTratamento = undefined;
  escrever(v, { texto: `Parou o tratamento ${cond.id === 'depressao' || cond.id === 'ansiedade' ? 'da' : 'de'} ${cond.nome}${meses >= 12 ? `, depois de ${Math.round(meses / 12)} ${Math.round(meses / 12) === 1 ? 'ano' : 'anos'} tratando` : ''}.`, relevancia: 'biografia', tema: 'saude', tom: 'ruim', escolha: true });
  return `Tratamento parado. ${abandonoDe(cond.id).risco}`;
}

/**
 * O corpo cobra o tratamento parado — conforme a condição, a gravidade, o tempo sem acompanhamento e a adesão anterior
 * (anos tratando seguram um pouco; parar de novo pesa mais). No máximo uma cobrança a cada dois anos, dita na Linha da
 * Vida como consequência de ter parado (o jogador sabe por quê). Retomar (a consulta, o tratamento) encerra a cobrança.
 */
function cobrarAbandono(v: Vida, cond: Condicao): void {
  const ab = cond.abandono;
  if (!ab || cond.diagnosticada === false || !cond.cronica) return;
  if (ab.cobrou !== undefined && v.t - ab.cobrou < 24) return;
  const a = abandonoDe(cond.id);
  const anos = (v.t - ab.t) / 12;
  const chance = a.chance * (0.7 + cond.gravidade * 0.15) * (anos >= 1 ? 1 : 0.5) * (ab.meses >= 24 ? 0.75 : 1) * (ab.vezes >= 2 ? 1.25 : 1);
  if (!rngDe(v.id, `abandono:${cond.id}`, v.t).chance(chance)) return;
  ab.cobrou = v.t;
  v.corpo.saude = clamp(v.corpo.saude - a.saude);
  if (MENTAIS.has(cond.id)) { v.mente.felicidade = clamp(v.mente.felicidade - 6); v.mente.estresse = clamp(v.mente.estresse + 6); }
  if (cond.id === 'cancer') { cond.gravidade = Math.min(3, cond.gravidade + 1); cond.tarde = true; }
  escrever(v, { texto: `${a.cobra} (O tratamento estava parado desde ${anoDe(ab.t)}; dá para retomar procurando atendimento.)`, relevancia: cond.id === 'cancer' ? 'marco' : 'biografia', tema: 'saude', tom: 'ruim' });
}

/** Plano de saúde: o check-up anual pega cedo parte do que ainda não tem nome. */
export function checkupDoPlano(v: Vida, r: Rng): void {
  if (!v.financas.planoDeSaude || idade(v) < 18) return;
  for (const cond of v.corpo.condicoes) {
    if (!semNome(cond) || !r.chance(0.35)) continue;
    diagnosticar(v, cond, 'checkup');
    cond.tratando = true;
    escrever(v, { texto: `O check-up do plano pegou: ${cond.nome}. O tratamento começou logo.`, relevancia: 'biografia', tema: 'saude', tom: 'neutro' });
  }
}

/** Perda de saúde de uma condição (descoberta tarde, o tratamento rende menos). */
export function perdaDaCondicao(cond: Condicao, perda: [number, number]): number {
  if (!cond.tratando) return perda[0];
  return cond.tarde ? perda[1] * 1.6 : perda[1];
}
