/**
 * VIDA 54 · A CRISE como TRAVESSIA (manual, seção 9, modelo 9; o Laço de apoio): o episódio que a VIDA 27 detecta
 * (`v27/mente/mente27`: o que pesa, o que protege, a fase) ganha entrada, meio e saída.
 *
 *   A ENTRADA    o dia em que não deu para levantar (ou o nome que faltava: o esgotamento, o burnout desde 2022);
 *   O MEIO       um momento por ano, do contexto real: a insônia, faltar ao trabalho, o primeiro psiquiatra, o remédio
 *                que demora a fazer efeito, o efeito colateral, a vontade de parar, a crise de pânico no ônibus, a família
 *                que diz que é frescura, o filho que percebe, o afastamento pelo médico, a volta ao trabalho, os sinais
 *                da recaída;
 *   A SAÍDA      a remissão (quando a VIDA 27 diz que a crise passou) — e o que se leva dela.
 *
 * As escolhas mexem no estado de verdade, não em números escondidos: a terapia (a rotina), o psiquiatra e o remédio, o
 * afastamento (a renda cai para o auxílio; o autônomo perde clientela), o apoio aceito (que protege por dois anos), o
 * corpo, o sono, a bebida. E o tratamento entra na conta da VIDA 27 (`fatoresDoSofrimento27`): o remédio tomado protege;
 * o remédio parado por conta pesa por dois anos — é daí que vem a recaída.
 *
 * RESPONSABILIDADE (as regras da VIDA 27 continuam): nenhuma ação, opção ou desfecho de morte; nenhum método; a crise
 * nunca é recompensada; o texto sempre aponta caminhos de ajuda.
 */
import type { Pessoa, Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, pais, parceiro, vinculosVivos } from '../../nucleo';
import { anoTemporada42, mudar } from '../../v42/comum42';
import { sm44 } from '../../v44/criacao/criacao44';
import type { Travessia44 } from '../../v44/tipos44';
import { emCurso44, montarAno44, novaTravessia44, registrarTipoTrav44, sair44, type EscolhaTrav44, type ModeloTrav44 } from '../../v44/travessia/travessia44';
import { aceitarApoio27, linhaDeApoio27, quemPercebe27 } from '../../v27/mente/mente27';
import { paisDaVida } from '../../mundo/vida';
import { anoDe } from '../../tempo';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';

/* ------------------------------------------------------------------ o tratamento (o estado que fica) */

export interface Tratamento54 {
  /** O remédio receitado pelo psiquiatra: desde quando; se foi ajustado (o efeito colateral resolvido); se parou por conta. */
  remedio?: { t: number; ajustado?: number; parou?: number; desmame?: number };
  /** O afastamento do trabalho pelo médico: desde quando e por quantos meses. */
  afastado?: { t: number; meses: number; volta?: boolean };
  /** Quantos episódios já houve na vida (a recaída lê daqui: "já aconteceu antes"). */
  episodios?: number;
  /** O episódio teve o trabalho como causa (o esgotamento). */
  burnout?: number;
  /** O atendimento público em saúde mental (o CAPS, no Brasil). */
  caps?: number;
}

export const trat54De = (v: Vida): Tratamento54 => (v.mente.trat54 ??= {});

/* ------------------------------------------------------------------ o contexto */

const ano = (v: Vida) => anoDe(v.t);
const br = (v: Vida) => paisDaVida(v) === 'BR';
const emprego = (v: Vida) => v.trabalho.atual;
const registrado = (v: Vida) => ['clt', 'servidor', 'militar'].includes(emprego(v)?.contrato ?? '');
const porConta = (v: Vida) => emprego(v)?.contrato === 'autonomo' || emprego(v)?.clientela !== undefined;
const estuda = (v: Vida) => !!v.educacao.matricula && !v.educacao.matricula.trancado;
const nivel = (v: Vida) => v.mente.crise27?.nivel ?? 0;
const comRemedio = (v: Vida) => { const r = v.mente.trat54?.remedio; return !!r && r.parou === undefined && r.desmame === undefined; };
const emTerapia = (v: Vida) => v.rotinas.some(r => r.id === 'terapia');
const temPsiquiatra = (v: Vida) => v.mente.crise27?.psiquiatra !== undefined;
const filhosQuePercebem = (v: Vida): Pessoa[] => filhos(v).filter(p => p.vivo && !p.especie && idadePessoa(v, p) >= 6 && idadePessoa(v, p) <= 17 && v.vinculos[p.id]?.convivio.includes('casa'));
const paisVivos = (v: Vida): Pessoa[] => pais(v).filter(p => p.vivo);
/** O CAPS: no Brasil, a rede pública a partir de 2002 (Portaria 336); antes, só o primeiro, na cidade de São Paulo (1987). */
const temCaps = (v: Vida) => br(v) && (ano(v) >= 2002 || (ano(v) >= 1987 && v.moradia.municipioId === 'sao-paulo-sp'));
/** O nome no consultório: "burnout" na CID-11 a partir de 2022; antes, "esgotamento". */
export const nomeDoEsgotamento54 = (v: Vida) => (ano(v) >= 2022 ? 'burnout (esgotamento profissional)' : 'esgotamento');
const trabalhoPesa = (v: Vida) => !!emprego(v) && ((v.mente.estresseAlto?.anos ?? 0) >= 1 || emprego(v)!.ritmo === 'puxado');

const cabeca = (v: Vida, humor: number, estresse = 0) => { v.mente.felicidade = Math.round(clamp(v.mente.felicidade + humor, 0, 100)); v.mente.estresse = Math.round(clamp(v.mente.estresse + estresse, 0, 100)); };
const corpo = (v: Vida, saude: number, forma = 0) => { v.corpo.saude = Math.round(clamp(v.corpo.saude + saude, 0, 100)); v.corpo.forma = Math.round(clamp(v.corpo.forma + forma, 0, 100)); };
const aproximar = (v: Vida, ps: Pessoa[], d: number, tensao = 0) => { for (const p of ps) { const vin = v.vinculos[p.id]; if (vin) { vin.proximidade = mudar(vin.proximidade, d); if (tensao) vin.tensao = mudar(vin.tensao, tensao); vin.tUltimoContato = v.t; } } };
const desempenho = (v: Vida, d: number) => { const e = emprego(v); if (e) e.desempenho = Math.round(clamp(e.desempenho + d, 0, 100)); };

/** Quem está perto para ouvir: a parceria, ou quem a VIDA 27 diz que percebe, ou o mais próximo. */
function quemOuve(v: Vida): Pessoa | undefined {
  const par = parceiro(v);
  if (par && par.vin.tensao < 60) return par.p;
  const id = quemPercebe27(v);
  if (id) return v.pessoas[id];
  return vinculosVivos(v).filter(({ p, vin }) => !p.especie && vin.proximidade >= 45 && vin.tensao < 55).sort((a, b) => b.vin.proximidade - a.vin.proximidade)[0]?.p;
}
const nomeDe = (p?: Pessoa) => p?.nome ?? 'alguém próximo';

/* ------------------------------------------------------------------ as ações reais */

function comecarTerapia(v: Vida): string {
  if (emTerapia(v)) return '';
  v.rotinas.push({ id: 'terapia', tInicio: v.t, nivel: 1 });
  return 'A terapia entrou na semana (Corpo e mente · Terapia).';
}
function irAoPsiquiatra(v: Vida, viaCaps = false): string {
  const c = v.mente.crise27;
  if (c && c.psiquiatra === undefined) c.psiquiatra = v.t;
  const tr = trat54De(v);
  if (viaCaps) tr.caps = v.t;
  if (!tr.remedio || tr.remedio.parou !== undefined || tr.remedio.desmame !== undefined) tr.remedio = { t: v.t };
  return 'Saiu com uma receita e um retorno marcado. O remédio leva semanas para fazer efeito.';
}
function apoiar(v: Vida, p?: Pessoa): string {
  aceitarApoio27(v, p ? 'pessoa' : 'linha', p?.id);
  return '';
}
/** O afastamento pelo médico. O registrado fica com o emprego (os 15 primeiros dias, o empregador; depois, o auxílio,
 *  que cobre parte do salário — a regra do Brasil, Lei 8.213); o autônomo não tem afastamento: perde clientela. */
function afastar(v: Vida, meses: number): string {
  const e = emprego(v);
  if (!e) return '';
  const tr = trat54De(v);
  tr.afastado = { t: v.t, meses };
  cabeca(v, 4, -18);
  if (registrado(v)) {
    const perda = Math.round(e.salario * meses * (br(v) ? 0.25 : 0.3) / 10) * 10;
    v.financas.conta -= perda;
    e.desempenho = Math.max(e.desempenho, 45);
    return br(v) ? `${meses} meses de afastamento: os primeiros quinze dias pagos pela empresa, depois o auxílio do INSS — uns ${Math.round(perda / meses).toLocaleString('pt-BR')} a menos por mês. O emprego espera.` : `${meses} meses de licença médica, com parte do salário. O emprego espera.`;
  }
  if (e.clientela !== undefined) e.clientela = Math.round(clamp(e.clientela - meses * 2, 0, 100));
  return `Quem trabalha por conta não tem licença: ${meses} meses de agenda parada custaram clientes.`;
}

/* ------------------------------------------------------------------ os momentos */

const C = (id: string, rotulo: string, sobre: string, ef: EscolhaTrav44['ef'], efeito?: EscolhaTrav44['efeito'], extra: Partial<EscolhaTrav44> = {}): EscolhaTrav44 => ({ id, rotulo, sobre, ef, ...(efeito ? { efeito } : {}), ...extra });

export const MODELOS_CRISE54: ModeloTrav44[] = [
  /* ------------------------------------------------ a entrada */
  // A recaída vem antes: quem já passou por isso reconhece os sinais (a entrada é a primeira que cabe).
  { tipo: 'de_novo', ritual: 'entrada', quando: v => (v.mente.trat54?.episodios ?? 0) >= 2,
    titulo: () => 'De novo',
    intro: () => 'Você reconhece os sinais: o sono que encurta, a vontade que some, o celular que você não responde. Já aconteceu antes. A diferença é que agora você sabe o nome — e o caminho.',
    escolhas: v => [
      C('cedo', 'Agir cedo: ligar para quem cuidou da última vez', 'Pegar no começo encurta tudo.', { cuidado: 14, esperanca: 6 }, v2 => { const a = comecarTerapia(v2); const b = temPsiquiatra(v2) || (v2.mente.trat54?.remedio) ? irAoPsiquiatra(v2) : ''; return [a, b].filter(Boolean).join(' '); }),
      C('esperar', 'Esperar para ver se passa sozinho', 'Às vezes passa. Às vezes, não.', { cuidado: -8 }, undefined, { padrao: true }),
      ...(quemOuve(v) ? [C('avisar', `Avisar ${nomeDe(quemOuve(v))}: "está voltando"`, 'Quem já viu antes sabe ajudar.', { rede: 12 }, (v2: Vida) => apoiar(v2, quemOuve(v2)))] : [])
    ] },
  { tipo: 'nome_esgotamento', ritual: 'entrada', quando: v => trabalhoPesa(v),
    titulo: v => (ano(v) >= 2022 ? 'O nome que faltava: burnout' : 'O nome que faltava: esgotamento'),
    intro: v => `O corpo parou antes de você. O médico ouviu a história do trabalho e deu um nome: ${nomeDoEsgotamento54(v)}. Não é preguiça nem fraqueza: é o que acontece quando a vida fica maior do que cabe por tempo demais.`,
    escolhas: v => [
      C('afastar', 'Aceitar o afastamento que o médico propõe', registrado(v) ? 'O emprego espera; a renda cai um pouco.' : 'Sem licença: a agenda para, os clientes sentem.', { cuidado: 10, rotina: 6 }, v2 => { trat54De(v2).burnout = v2.t; return afastar(v2, 3); }),
      C('terapia', 'Seguir trabalhando, mas começar a terapia', 'Um passo de cada vez.', { cuidado: 8 }, v2 => { trat54De(v2).burnout = v2.t; return comecarTerapia(v2); }),
      C('negar', 'Dizer que é só cansaço e voltar na segunda', 'O corpo vai lembrar.', { cuidado: -10, rotina: -4 }, v2 => { trat54De(v2).burnout = v2.t; cabeca(v2, -3, 6); }, { padrao: true })
    ] },
  { tipo: 'nao_levantou', ritual: 'entrada',
    titulo: () => 'O dia em que não deu para levantar',
    intro: v => `Faz semanas que tudo pesa. Hoje, o despertador tocou e não deu. ${quemOuve(v) ? `${nomeDe(quemOuve(v))} perguntou se estava tudo bem.` : 'Ninguém em casa para perguntar.'}`,
    escolhas: v => {
      const p = quemOuve(v);
      return [
        ...(p ? [C('contar', `Contar a verdade para ${p.nome}`, 'Falar em voz alta já é meio caminho.', { rede: 12, esperanca: 4 }, (v2: Vida) => { const q = v2.pessoas[p.id]; return apoiar(v2, q); })] : []),
        C('consulta', 'Marcar uma consulta', 'Psicólogo, posto, plano: alguém de fora.', { cuidado: 12 }, v2 => comecarTerapia(v2)),
        C('linha', `Ligar para ${linhaDeApoio27(v)}`, 'Alguém para ouvir, sem julgar, a qualquer hora.', { rede: 6, esperanca: 6 }, v2 => apoiar(v2)),
        C('esconder', 'Levantar no tranco e fingir que nada aconteceu', 'Funciona por um tempo.', { cuidado: -8, rede: -6 }, v2 => { cabeca(v2, -2, 4); }, { padrao: true })
      ];
    } },
  /* ------------------------------------------------ o meio */
  { tipo: 'insonia',
    titulo: () => 'As noites em claro', intro: () => 'Três da manhã, olhos abertos, a cabeça repassando tudo. De dia, o corpo arrasta.',
    escolhas: () => [
      C('rotina', 'Montar uma rotina de sono: horário, sem tela, sem café à tarde', 'Chato, lento, funciona.', { rotina: 10 }, v => { cabeca(v, 2, -5); corpo(v, 1); }),
      C('remedio_conta', 'Tomar o remédio para dormir de alguém da família', 'Dorme hoje. Amanhã, de novo?', { cuidado: -10 }, v => { cabeca(v, 1); corpo(v, -2); return 'Dormiu. Acordou pior, e com a caixa quase no fim.'; }),
      C('medico', 'Contar da insônia na consulta', 'O sono é sintoma: tratar a raiz.', { cuidado: 8 }, v => (temPsiquiatra(v) ? 'O médico ajustou a receita para o sono.' : comecarTerapia(v))),
      C('virar', 'Aproveitar a madrugada para trabalhar', 'Produz. Cobra.', { rotina: -8 }, v => { cabeca(v, -2, 6); desempenho(v, 2); }, { padrao: true })
    ] },
  { tipo: 'faltas', quando: v => !!emprego(v) && !v.mente.trat54?.afastado,
    titulo: () => 'As faltas no trabalho', intro: v => `Foram três segundas-feiras seguidas sem conseguir sair de casa. ${registrado(v) ? 'O RH mandou um e-mail.' : 'Dois clientes desmarcaram — ou foi você que desmarcou.'}`,
    escolhas: v => [
      C('atestado', 'Ir ao médico e levar o atestado', 'O que é doença tem nome e direito.', { cuidado: 8 }, v2 => { desempenho(v2, 1); return comecarTerapia(v2); }),
      C('chefe', registrado(v) ? 'Contar ao chefe o que está acontecendo' : 'Avisar os clientes que vai reduzir a agenda', 'Depende de quem ouve.', { rede: 6 }, (v2, _t, sim) => { const r = rngDe(v2.id, 'crise54_chefe', v2.t); if (sim) return; if (r.chance(0.6)) { desempenho(v2, 3); return registrado(v2) ? 'O chefe ouviu, ajustou as metas por uns meses e perguntou se você precisava de mais alguma coisa.' : 'Os clientes entenderam. Um mandou mensagem desejando melhoras.'; } desempenho(v2, -4); return registrado(v2) ? 'O chefe ouviu com cara de quem anota. Na reunião seguinte, você ficou de fora do projeto novo.' : 'Um cliente foi para outro profissional.'; }),
      C('forcar', 'Ir de qualquer jeito, mesmo sem condição', 'O corpo vai, a cabeça fica.', { rotina: -6, cuidado: -6 }, v2 => { desempenho(v2, -5); cabeca(v2, -3, 6); }, { padrao: true })
    ] },
  { tipo: 'afastamento', quando: v => !!emprego(v) && !v.mente.trat54?.afastado && nivel(v) >= 2 && (temPsiquiatra(v) || emTerapia(v)),
    titulo: () => 'O médico fala em afastamento', intro: v => `Na consulta, o médico foi direto: "Você precisa parar por uns meses." ${registrado(v) ? 'Ele dá o atestado; o resto é com o RH e com a perícia.' : 'Mas quem trabalha por conta não tem quem pague os meses parados.'}`,
    escolhas: v => [
      C('aceitar', `Aceitar: ${registrado(v) ? 'três meses de afastamento' : 'parar três meses'}`, registrado(v) ? 'A renda cai para o auxílio; a cabeça agradece.' : 'Sem renda nesses meses; clientes vão embora.', { cuidado: 12, rotina: 8 }, v2 => afastar(v2, 3)),
      C('reduzir', 'Pedir para trabalhar menos horas em vez de parar', 'Um meio-termo.', { cuidado: 4, rotina: 4 }, v2 => { const e = emprego(v2); if (e) e.reduzida = true; cabeca(v2, 2, -6); return 'A jornada diminuiu, e o salário também.'; }),
      C('recusar', 'Recusar: parar agora seria pior', 'Medo de perder o lugar.', { cuidado: -8 }, v2 => { cabeca(v2, -2, 5); }, { padrao: true })
    ] },
  { tipo: 'volta_trabalho', quando: v => { const a = v.mente.trat54?.afastado; return !!a && !a.volta && v.t - a.t >= a.meses && !!emprego(v); },
    titulo: () => 'A volta ao trabalho', intro: () => 'O afastamento acabou. Segunda-feira, a mesa de sempre, as mesmas pessoas — e a pergunta no corredor: "melhorou?"',
    escolhas: () => [
      C('aos_poucos', 'Voltar aos poucos, combinando o ritmo', 'Sem provar nada para ninguém.', { rotina: 8, esperanca: 6 }, v => { trat54De(v).afastado!.volta = true; const e = emprego(v); if (e) e.ritmo = 'leve'; cabeca(v, 3, -4); return 'O ritmo leve ficou combinado por uns meses.'; }),
      C('funcao', 'Pedir para mudar de função ou de equipe', 'O lugar que adoeceu pode continuar adoecendo.', { rotina: 6 }, v => { trat54De(v).afastado!.volta = true; desempenho(v, -2); cabeca(v, 4, -6); return 'Mudou de equipe. Gente nova, menos peso.'; }),
      C('tudo', 'Voltar com tudo, para recuperar o tempo perdido', 'O mesmo caminho que trouxe até aqui.', { rotina: -8 }, v => { trat54De(v).afastado!.volta = true; desempenho(v, 4); cabeca(v, -2, 8); }, { padrao: true })
    ] },
  { tipo: 'agenda', quando: v => porConta(v) && !registrado(v),
    titulo: () => 'A agenda que você não dá conta', intro: () => 'Quem trabalha por conta não tem atestado que pague o mês. A agenda está cheia — e você, vazio.',
    escolhas: () => [
      C('cortar', 'Cortar a agenda pela metade por uns meses', 'Menos dinheiro, mais fôlego.', { rotina: 10 }, v => { const e = emprego(v); if (e?.clientela !== undefined) e.clientela = Math.round(clamp(e.clientela - 5, 0, 100)); cabeca(v, 3, -10); return 'Alguns clientes esperaram. Outros foram embora.'; }),
      C('ajuda', 'Chamar um colega para dividir o trabalho', 'Divide o ganho, divide o peso.', { rede: 6, rotina: 6 }, v => { cabeca(v, 2, -6); }),
      C('seguir', 'Seguir atendendo todo mundo', 'Conta paga, cabeça no limite.', { rotina: -8 }, v => { cabeca(v, -2, 6); }, { padrao: true })
    ] },
  { tipo: 'psiquiatra', quando: v => !temPsiquiatra(v) && nivel(v) >= 1,
    titulo: () => 'O primeiro psiquiatra', intro: v => `A psicóloga sugeriu, ou o clínico encaminhou: uma consulta com psiquiatra. ${temCaps(v) ? 'Pelo SUS, a porta é o CAPS, com fila; no particular, a consulta custa.' : 'A consulta custa, e o nome ainda assusta.'}`,
    escolhas: v => [
      C('particular', 'Marcar no particular (ou pelo plano)', 'Rápido, e custa.', { cuidado: 14 }, v2 => irAoPsiquiatra(v2), { custo: sm44(v, 0.4) }),
      ...(temCaps(v) ? [C('caps', 'Procurar o CAPS', 'De graça; a fila é real, o cuidado também.', { cuidado: 12, rede: 4 }, (v2: Vida) => irAoPsiquiatra(v2, true))] : []),
      C('nao', 'Não ir: "psiquiatra é para louco"', 'O preconceito cobra de quem precisa.', { cuidado: -10 }, undefined, { padrao: true })
    ] },
  { tipo: 'remedio_semanas', quando: v => { const r = v.mente.trat54?.remedio; return !!r && comRemedio(v) && v.t - r.t <= 14; },
    titulo: () => 'As primeiras semanas do remédio', intro: () => 'Duas semanas de remédio e nada mudou — a não ser um enjoo de manhã. A bula diz que leva de quatro a seis semanas.',
    escolhas: () => [
      C('esperar', 'Seguir tomando e esperar o efeito', 'Paciência é parte do tratamento.', { cuidado: 10, esperanca: 4 }, v => { trat54De(v).remedio!.ajustado = v.t; }),
      C('retorno', 'Antecipar o retorno e contar do enjoo', 'O médico ajusta a dose.', { cuidado: 12 }, v => { trat54De(v).remedio!.ajustado = v.t; return 'A dose foi ajustada. O enjoo passou.'; }),
      C('parar', 'Parar: "não está funcionando"', 'O efeito vinha logo ali.', { cuidado: -12 }, v => { trat54De(v).remedio!.parou = v.t; return 'A caixa ficou na gaveta.'; }, { padrao: true })
    ] },
  { tipo: 'colateral', quando: v => comRemedio(v) && v.t - (v.mente.trat54?.remedio?.t ?? v.t) >= 3,
    titulo: () => 'O efeito colateral', intro: () => 'A cabeça melhorou — mas veio junto o sono demais de tarde, uns quilos a mais e a vontade que sumiu em outras áreas da vida.',
    escolhas: () => [
      C('trocar', 'Contar tudo ao médico e pedir para trocar', 'Há outras opções; nenhuma é perfeita.', { cuidado: 10 }, v => { trat54De(v).remedio!.ajustado = v.t; return 'Trocou de remédio. Três semanas estranhas, e depois bem melhor.'; }),
      C('aguentar', 'Aguentar: a cabeça melhorou, o resto se ajeita', 'Às vezes é o preço.', { cuidado: 4 }, v => { corpo(v, -1); }, { padrao: true }),
      C('parar', 'Parar por conta, sem avisar ninguém', 'O alívio de hoje é a recaída de depois.', { cuidado: -14 }, v => { trat54De(v).remedio!.parou = v.t; cabeca(v, -2); })
    ] },
  { tipo: 'parar_remedio', quando: v => comRemedio(v) && v.t - (v.mente.trat54?.remedio?.t ?? v.t) >= 12 && nivel(v) <= 1,
    titulo: () => '"Já estou bem. Posso parar?"', intro: () => 'Faz mais de um ano de remédio. Os dias estão bons — tão bons que dá vontade de esquecer que um dia não estiveram.',
    escolhas: () => [
      C('desmame', 'Combinar com o médico a retirada aos poucos', 'Devagar, com retorno marcado.', { cuidado: 12, esperanca: 6 }, v => { trat54De(v).remedio!.desmame = v.t; return 'O desmame levou meses. Sem susto.'; }),
      C('seguir', 'Seguir tomando mais um tempo', 'O médico concorda: mais seis meses.', { cuidado: 6 }, undefined, { padrao: true }),
      C('parar', 'Parar de uma vez, por conta', 'É o caminho mais comum para a recaída.', { cuidado: -12 }, v => { trat54De(v).remedio!.parou = v.t; })
    ] },
  { tipo: 'panico', quando: v => v.corpo.condicoes.some(c => c.id === 'ansiedade') || nivel(v) >= 1,
    titulo: v => (ano(v) >= 1974 && v.moradia.municipioId === 'sao-paulo-sp' ? 'A crise de pânico no metrô' : 'A crise de pânico no ônibus'),
    intro: () => 'O coração disparou, a mão formigou, o ar não entrava. Você teve certeza de que ia morrer ali, no meio de desconhecidos. Dez minutos depois, passou.',
    escolhas: v => [
      C('respirar', 'Descer, sentar, respirar devagar até passar', 'O corpo volta; o medo de voltar fica.', { rotina: 4, esperanca: 4 }, v2 => { cabeca(v2, -1, 3); return 'Na terapia, depois, você aprendeu que aquilo tem nome e tem saída.'; }),
      C('ps', 'Ir ao pronto-socorro', 'Exames normais. O médico fala em ansiedade.', { cuidado: 8 }, v2 => { cabeca(v2, 0, -2); return comecarTerapia(v2) || 'O médico explicou o que era. Já é alguma coisa.'; }),
      ...(quemOuve(v) ? [C('ligar', `Ligar para ${nomeDe(quemOuve(v))}`, 'Uma voz conhecida ajuda a voltar.', { rede: 8 }, (v2: Vida) => apoiar(v2, quemOuve(v2)))] : []),
      C('evitar', 'Nunca mais pegar aquele caminho', 'O mundo vai ficando menor.', { rotina: -8, esperanca: -4 }, v2 => { cabeca(v2, -2, 4); }, { padrao: true })
    ] },
  { tipo: 'frescura', quando: v => paisVivos(v).length > 0 && idade(v) >= 16,
    titulo: () => '"Isso é frescura"', intro: v => `${paisVivos(v)[0].nome} soube que você está em tratamento e disse, no almoço de domingo: "No meu tempo não tinha isso. É falta do que fazer."`,
    escolhas: () => [
      C('explicar', 'Explicar com calma o que é, e o que não é', 'Às vezes muda alguma coisa.', { rede: 6 }, (v, _t, sim) => { const ps = paisVivos(v); if (sim) return; const r = rngDe(v.id, 'crise54_pais', v.t); if (r.chance(0.5)) { aproximar(v, ps, 6, -6); return 'Na semana seguinte, mandou um artigo sobre depressão. Do jeito dele, entendeu.'; } aproximar(v, ps, -2, 4); return 'Não adiantou. Mas você disse.'; }),
      C('consulta_junto', 'Chamar para ir junto a uma consulta', 'Ouvir de um médico pesa diferente.', { rede: 10 }, v => { aproximar(v, paisVivos(v), 8, -8); return 'Saiu da consulta calado. No carro, pediu desculpas.'; }),
      C('afastar', 'Ficar um tempo sem ir aos almoços', 'Proteger-se também é cuidar.', { rede: -4, cuidado: 4 }, v => { aproximar(v, paisVivos(v), -6); }),
      C('engolir', 'Engolir e mudar de assunto', 'Fica entalado.', { esperanca: -4 }, v => { cabeca(v, -2, 3); }, { padrao: true })
    ] },
  { tipo: 'amigo_some', quando: v => vinculosVivos(v).some(({ p, vin }) => !p.especie && (vin.estagio === 'amigo' || vin.estagio === 'amigo_proximo')),
    titulo: () => 'Os convites que você recusou', intro: () => 'Foram tantos "hoje não vai dar" que os convites pararam de chegar. O grupo de mensagens segue animado — sem você.',
    escolhas: () => [
      C('mensagem', 'Mandar uma mensagem sincera: "estou num momento difícil"', 'Quem é amigo, aparece.', { rede: 10 }, v => { const am = vinculosVivos(v).filter(({ p, vin }) => !p.especie && (vin.estagio === 'amigo' || vin.estagio === 'amigo_proximo')).map(x => x.p).slice(0, 2); aproximar(v, am, 8, -4); for (const p of am) lembrarCom(v, p.id, 'Contou que estava num momento difícil, e a amizade ficou mais funda.', 'apoio', 2); return am.length ? `${am[0].nome} respondeu em dois minutos: "Posso passar aí amanhã?"` : ''; }),
      C('aceitar', 'Aceitar o próximo convite, mesmo sem vontade', 'Às vezes a vontade vem depois.', { rede: 6, rotina: 4 }, v => { cabeca(v, 3); }),
      C('sumir', 'Deixar quieto', 'A solidão também pesa na conta.', { rede: -8 }, undefined, { padrao: true })
    ] },
  { tipo: 'filho_percebe', quando: v => filhosQuePercebem(v).length > 0,
    titulo: v => `${filhosQuePercebem(v)[0].nome} percebe`, intro: v => { const f = filhosQuePercebem(v)[0]; return `${f.nome}, ${idadePessoa(v, f)} anos, parou na porta do quarto: "Por que você está sempre deitado?"`; },
    escolhas: v => [
      C('explicar', 'Explicar com palavras do tamanho da idade', '"Estou doente por dentro, estou me tratando, e não é culpa sua."', { rede: 10, esperanca: 6 }, v2 => { const f = filhosQuePercebem(v2); aproximar(v2, f, 8); for (const p of f) lembrarCom(v2, p.id, 'Ouviu, ainda criança, que a doença por dentro também se trata.', 'apoio', 2); }),
      C('cansaco', 'Dizer que é só cansaço', 'Crianças percebem mais do que parece.', { rede: -2 }, v2 => { aproximar(v2, filhosQuePercebem(v2), -2); }, { padrao: true }),
      ...(parceiro(v) ? [C('outro', `Pedir a ${parceiro(v)!.p.nome} que segure as pontas com as crianças`, 'Dividir o peso.', { rede: 6 }, (v2: Vida) => { const par = parceiro(v2); if (par) aproximar(v2, [par.p], 4); })] : [])
    ] },
  { tipo: 'parceria_cansada', quando: v => !!parceiro(v),
    titulo: () => 'Quem divide a casa também cansa', intro: v => `${parceiro(v)!.p.nome} tem segurado tudo: a casa, as contas, as perguntas dos outros. Ontem, chorou no banho achando que você não ouvia.`,
    escolhas: v => [
      C('casal', 'Propor terapia de casal, ou ao menos conversar com alguém juntos', 'O cuidado é dos dois.', { rede: 10, cuidado: 4 }, v2 => { const par = parceiro(v2); if (par) { aproximar(v2, [par.p], 8, -8); lembrarCom(v2, par.p.id, 'Procuraram ajuda juntos na fase mais difícil.', 'apoio', 2); } }, { custo: sm44(v, 0.3) }),
      C('reconhecer', 'Reconhecer em voz alta o que ela tem feito', 'Pequeno e enorme.', { rede: 8 }, v2 => { const par = parceiro(v2); if (par) aproximar(v2, [par.p], 6, -6); }),
      C('fechar', 'Se fechar mais, para não ser peso', 'É o que mais pesa.', { rede: -10 }, v2 => { const par = parceiro(v2); if (par) aproximar(v2, [par.p], -4, 8); }, { padrao: true })
    ] },
  { tipo: 'caminhada', quando: v => idade(v) <= 80,
    titulo: () => 'A caminhada que alguém sugeriu', intro: () => 'O médico, a terapeuta e até a vizinha disseram a mesma coisa: "sai um pouco, anda no sol". Parece pouco demais para o tamanho do que você sente.',
    escolhas: () => [
      C('andar', 'Andar vinte minutos por dia, mesmo sem vontade', 'Não cura. Ajuda.', { rotina: 10 }, v => { corpo(v, 2, 4); cabeca(v, 3, -4); if (v.corpo.habitos.sedentario) v.corpo.habitos.sedentario = false; return 'Na terceira semana, você foi sem precisar se convencer.'; }),
      C('grupo', 'Entrar num grupo de caminhada do bairro', 'Corpo e gente ao mesmo tempo.', { rotina: 8, rede: 6 }, v => { corpo(v, 2, 3); cabeca(v, 3, -3); }),
      C('nao', 'Não conseguir sair', 'Hoje não. Amanhã, talvez.', { rotina: -4 }, undefined, { padrao: true })
    ] },
  { tipo: 'redes', quando: v => ano(v) >= 2010 && idade(v) <= 60,
    titulo: () => 'A vida dos outros no celular', intro: () => 'Viagens, promoções, casamentos, corpos perfeitos. Duas horas rolando a tela na cama, e você se sentindo cada vez menor.',
    escolhas: () => [
      C('tirar', 'Apagar os aplicativos por um mês', 'O silêncio estranha, depois acalma.', { rotina: 8, esperanca: 4 }, v => { cabeca(v, 3, -5); }),
      C('limite', 'Pôr um limite de tempo no celular', 'Um meio-termo que às vezes funciona.', { rotina: 4 }, v => { cabeca(v, 1, -2); }),
      C('rolar', 'Seguir rolando', 'Mais uma, só mais uma.', { esperanca: -6 }, v => { cabeca(v, -3, 3); }, { padrao: true })
    ] },
  { tipo: 'bebida', quando: v => v.corpo.habitos.bebe !== 'nao' && idade(v) >= 18,
    titulo: () => 'A bebida para dormir', intro: () => 'Começou com uma taça para relaxar. Agora é a garrafa inteira para conseguir dormir — e o dia seguinte ainda mais pesado.',
    escolhas: () => [
      C('parar', 'Parar e contar na consulta', 'O álcool piora a depressão e atrapalha o remédio.', { cuidado: 10, rotina: 6 }, v => { v.corpo.habitos.bebe = 'social'; cabeca(v, 1, -3); }),
      C('reduzir', 'Beber só no fim de semana', 'Às vezes dá certo.', { rotina: 2 }, v => { v.corpo.habitos.bebe = 'social'; }),
      C('seguir', 'Seguir: "pelo menos eu durmo"', 'Não é sono, é apagão.', { cuidado: -10 }, (v, _t, sim) => { if (!sim) v.corpo.habitos.bebe = 'muito'; corpo(v, sim ? -1 : -3); cabeca(v, -2, 4); }, { padrao: true })
    ] },
  { tipo: 'terapia_cara', quando: v => !emTerapia(v) && v.financas.conta < sm44(v, 6),
    titulo: () => 'A terapia que não cabe no bolso', intro: v => `Uma sessão por semana, no particular, come um pedaço grande do mês. ${br(v) ? 'Mas existem as clínicas-escola das faculdades, os atendimentos sociais e o posto de saúde.' : 'Mas existem atendimentos sociais e serviços públicos.'}`,
    escolhas: v => [
      C('escola', 'Procurar a clínica-escola de uma faculdade', 'Estagiários supervisionados, preço simbólico, fila curta.', { cuidado: 12 }, v2 => comecarTerapia(v2)),
      ...(temCaps(v) ? [C('sus', 'Ir ao posto e pedir encaminhamento', 'Demora, mas é de graça.', { cuidado: 10 }, (v2: Vida) => { trat54De(v2).caps = v2.t; return comecarTerapia(v2); })] : []),
      C('desistir', 'Deixar para quando sobrar dinheiro', 'Raramente sobra.', { cuidado: -8 }, undefined, { padrao: true })
    ] },
  { tipo: 'escola', quando: v => idade(v) < 18 && !!v.educacao.basica,
    titulo: () => 'A escola percebe', intro: () => 'As notas caíram, você parou de falar na aula, faltou a semana de provas. A coordenadora chamou para conversar — e quer chamar a família.',
    escolhas: () => [
      C('falar', 'Contar à coordenadora o que está acontecendo', 'Às vezes a escola é o primeiro lugar seguro.', { rede: 10, cuidado: 6 }, v => { const b = v.educacao.basica; if (b) b.desempenho = Math.round(clamp(b.desempenho + 3, 0, 100)); return comecarTerapia(v); }),
      C('familia', 'Deixar que ela chame a família', 'Dá medo; pode ser o começo.', { rede: 8 }, v => { aproximar(v, paisVivos(v), 6); }),
      C('negar', 'Dizer que é só preguiça', 'E a nota segue caindo.', { esperanca: -6 }, v => { const b = v.educacao.basica; if (b) b.desempenho = Math.round(clamp(b.desempenho - 4, 0, 100)); }, { padrao: true })
    ] },
  { tipo: 'faculdade', quando: v => estuda(v) && idade(v) >= 17,
    titulo: () => 'O semestre que não anda', intro: () => 'Os textos acumulam, a presença está no limite, o trabalho final vence em duas semanas. Abrir o computador já cansa.',
    escolhas: () => [
      C('menos', 'Trancar metade das matérias', 'O curso atrasa; você não afunda.', { rotina: 8 }, v => { cabeca(v, 3, -8); return 'Ficou com duas matérias. Passou nas duas.'; }),
      C('apoio', 'Procurar o apoio psicológico da faculdade', 'Muitas têm, poucos usam.', { cuidado: 10 }, v => comecarTerapia(v)),
      C('forcar', 'Virar noites para entregar tudo', 'Entrega. A que custo?', { rotina: -8 }, v => { const m = v.educacao.matricula; if (m) m.desempenho = Math.round(clamp(m.desempenho + 2, 0, 100)); cabeca(v, -3, 8); }, { padrao: true })
    ] },
  { tipo: 'dia_bom', de: 2,
    titulo: () => 'Um dia bom, do nada', intro: () => 'Acordou leve. Fez café, abriu a janela, riu de uma bobagem. Um dia inteiro sem o peso — o primeiro em muito tempo.',
    escolhas: () => [
      C('aproveitar', 'Aproveitar sem pensar no amanhã', 'O dia bom também é parte da travessia.', { esperanca: 10 }, v => { cabeca(v, 6, -4); }),
      C('anotar', 'Anotar o que foi diferente nesse dia', 'O sono, a caminhada, a ligação: pistas.', { esperanca: 8, rotina: 4 }, v => { cabeca(v, 4); }),
      C('desconfiar', 'Desconfiar: "amanhã volta tudo"', 'Às vezes volta. Nem sempre.', { esperanca: -2 }, undefined, { padrao: true })
    ] },
  { tipo: 'aniversario', de: 2,
    titulo: () => 'Um ano daquele dia', intro: () => 'Faz um ano do dia em que não deu para levantar. O calendário lembrou antes de você.',
    escolhas: v => [
      C('olhar', 'Olhar para trás e ver o quanto andou', 'Nem tudo melhorou. Muita coisa, sim.', { esperanca: 10 }, v2 => { cabeca(v2, 4); }),
      ...(quemOuve(v) ? [C('agradecer', `Agradecer a ${nomeDe(quemOuve(v))}`, 'Quem ficou do lado merece ouvir.', { rede: 10 }, (v2: Vida) => { const p = quemOuve(v2); if (p) { aproximar(v2, [p], 6); lembrarCom(v2, p.id, 'Ouviu um obrigado por ter ficado do lado na fase mais difícil.', 'apoio', 2); } })] : []),
      C('esquecer', 'Fingir que é um dia qualquer', 'Também vale.', { esperanca: 0 }, undefined, { padrao: true })
    ] },
  { tipo: 'grupo_apoio', quando: v => ano(v) >= 1990,
    titulo: () => 'O grupo de apoio', intro: v => `${temCaps(v) && v.mente.trat54?.caps !== undefined ? 'No CAPS' : 'Numa sala emprestada de igreja'}, toda quinta, um grupo de gente que passa pelo mesmo. Você foi uma vez e ficou quieto o tempo todo.`,
    escolhas: () => [
      C('voltar', 'Voltar na semana seguinte, e na outra', 'Ouvir os outros ajuda a se ouvir.', { rede: 10, esperanca: 6 }, v => { cabeca(v, 3, -3); }),
      C('falar', 'Falar pela primeira vez', 'A voz treme. O grupo espera.', { rede: 12, esperanca: 8 }, v => { cabeca(v, 4, -4); }),
      C('nao', 'Não voltar: "não sou como eles"', 'Às vezes é exatamente isso.', { rede: -4 }, undefined, { padrao: true })
    ] }
];

/* ------------------------------------------------------------------ a saída */

MODELOS_CRISE54.push({ tipo: 'remissao', ritual: 'saida',
  titulo: () => 'Os dias voltaram a ter cor', intro: () => 'Não foi de um dia para o outro. Mas um dia você percebeu que fazia semanas que o peso não aparecia. A crise passou — e deixou marcas, e deixou aprendizados.',
  escolhas: v => {
    const sai = (como: string, texto: string) => (v2: Vida, t: Travessia44) => { sair44(v2, t, como, texto, 'escolha'); };
    return [
      C('manter', 'Manter o cuidado: a terapia, os retornos, a rotina', 'Cuidar quando está bem é o que segura.', { cuidado: 10 }, sai('cuidado', 'A crise passou, e o cuidado ficou.')),
      ...(quemOuve(v) ? [C('celebrar', `Comemorar com ${nomeDe(quemOuve(v))}`, 'Um jantar, um abraço longo, um obrigado.', { rede: 10 }, (v2: Vida, t: Travessia44) => { const p = quemOuve(v2); if (p) aproximar(v2, [p], 6); sair44(v2, t, 'gente', 'A crise passou, e quem ficou do lado ficou mais perto.', 'escolha'); })] : []),
      C('virar', 'Virar a página e não falar mais disso', 'Às vezes o silêncio é descanso; às vezes, esquecimento.', { cuidado: -4 }, sai('pagina', 'A crise passou. Você preferiu não olhar para trás.'), { padrao: true })
    ];
  } });

registrarTipoTrav44('crise', {
  modelos: MODELOS_CRISE54,
  eixos: {
    cuidado: ['cuidando de verdade', 'sem cuidar de si', 'cuidando aos poucos'],
    rede: ['com gente por perto', 'cada vez mais sozinho', 'contando com poucos'],
    rotina: ['o dia a dia se reorganizando', 'o dia a dia desmoronando', 'a rotina oscilando'],
    esperanca: ['enxergando saída', 'sem enxergar saída', 'um dia de cada vez']
  },
  porAno: 2
});

/* ------------------------------------------------------------------ o ano */

/** A travessia da crise de agora (a aberta, ou a última que terminou). */
export function crise54(v: Vida): Travessia44 | undefined {
  return emCurso44(v, 'crise') ?? Object.values(v.vp44?.trav ?? {}).filter(t => t.tipo === 'crise').sort((a, b) => b.ano0 - a.ano0)[0];
}

/**
 * O ano da travessia (depois da VIDA 27 decidir a fase): o episódio aberto ganha a entrada e, a cada ano, os momentos;
 * quando a crise passa, a saída (a remissão). Começa aos 14 (antes disso, quem cuida é a família — a VIDA 27 segue).
 */
export function anoDaCrise54(v: Vida): void {
  if (v.morte || idade(v) < 14) return;
  const c = v.mente.crise27;
  if (!c) return;
  const aberta = emCurso44(v, 'crise');
  const ano0 = anoTemporada42(v);
  const ativo = c.fim === undefined && c.nivel > 0;
  if (!aberta) {
    if (!ativo) return;
    // Um episódio novo: a travessia nasce (uma por episódio, pelo começo dele).
    const id = `crise_${c.inicio}`;
    if (v.vp44?.trav?.[id]) return;
    const tr = trat54De(v);
    tr.episodios = (tr.episodios ?? 0) + 1;
    const t = novaTravessia44(v, id, 'crise', ['cuidado', 'rede', 'rotina', 'esperanca'], { episodio: tr.episodios });
    montarAno44(v, t, 1, ['entrada']);
    escrever(v, { texto: tr.episodios >= 2 ? 'A crise voltou. Desta vez, você reconheceu os sinais.' : 'Começou a travessia mais difícil até aqui: a crise. Pedir ajuda é parte do caminho.', relevancia: 'cotidiano', tema: 'saude', tom: 'ruim', chave: `crise54_${id}` });
    return;
  }
  if (aberta.ano === ano0) return;
  const n = ano0 - aberta.ano0 + 1;
  // A crise passou (a VIDA 27 fechou o episódio): a saída.
  if (!ativo) { if (aberta.vistos.remissao === undefined) montarAno44(v, aberta, n, ['saida']); return; }
  montarAno44(v, aberta, n);
}

registrarGanchoDoAno39(v => { anoDaCrise54(v); });
