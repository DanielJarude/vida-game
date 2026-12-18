/**
 * VIDA 57 · fase 12 · A RELAÇÃO LONGA.
 *
 * O que já existia fica (`sistemas/romance`: o envolvimento, as crises com causa, o término; `sistemas/partilha`: o
 * regime de bens e a divisão; `sistemas/dinheiro`: a pensão). Aqui entra o que faltava para a relação de muitos anos:
 *
 *   as fases       namoro, morando juntos, os primeiros anos de casamento, os anos de rotina, a crise, o recomeço. É
 *                  leitura do romance mais o estado daqui.
 *   a rotina       quem paga as contas da casa (tudo junto, proporcional, meio a meio, só você, só a outra pessoa) e
 *                  quem cuida da casa e dos filhos. A escolha fica, muda a conta do mês e é cobrada quando é injusta.
 *   a crise        antes de a outra pessoa ir embora de uma vida em comum, ela avisa: abre-se a crise, com um ano e
 *                  quatro saídas. Só depois desse ano o fim vem (antes, o casamento acabava no ano em que esfriava).
 *   os casos       o ciúme, a confiança e a vontade da outra pessoa: um a cada dois anos, nunca o mesmo em menos de
 *                  seis; cada saída diz o efeito antes.
 *   a guarda       na separação com filhos menores, a escolha: deixar como ficou, pedir a guarda, ceder.
 *
 * Estado: `v.casal57` (opcional). Números em `docs/VIDA57-FONTES.md`.
 */
import type { Pessoa, Vida, Vinculo } from '../../tipos';
import { clamp, rngDe, type Rng } from '../../rng';
import { escrever, idade, idadePessoa, lembrarCom, parceiro, vinculosVivos } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro, flex } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { lancar } from '../../sistemas/extrato';
import { rendaPropriaMensal } from '../../sistemas/dinheiro';
import { SALARIO_MINIMO } from '../../sistemas/renda';
import { terminar } from '../../sistemas/romance';
import { filhosEmComum } from '../../sistemas/vinculos';
import { CASAL57, FICHA57 } from '../../sistemas/ganchos57';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { ESPERAS58 } from '../../sistemas/ganchos58';
import type { OpCasal57 } from '../ops57';

/* ------------------------------------------------------------------ estado */

export type Contas57 = 'junto' | 'proporcional' | 'meio' | 'eu' | 'par';
export type Casa57 = 'dividido' | 'eu' | 'par';
export interface Casal57 {
  /** Com quem (a relação de hoje; vazio quando só resta a guarda por decidir). */
  par: string;
  contas?: Contas57;
  casa?: Casa57;
  /** Quando o combinado foi feito. */
  tAcordo?: number;
  /** Anos seguidos em que a outra pessoa carrega mais do que o justo. */
  injusto?: number;
  crise?: { t: number; causa: string; agiu?: number };
  recomeco?: number;
  caso?: { id: string; t: number };
  /** O ano em que cada caso veio pela última vez (nenhum volta em menos de seis). */
  vistos?: Record<string, number>;
  proximo?: number;
  /** A outra pessoa largou o emprego para tentar outra coisa: quando, e a renda de antes. */
  sonho?: { t: number; renda: number };
  /** Depois da separação: a guarda por decidir (com quem era a relação). */
  guarda?: { ex: string; t: number };
}

const gasto = (v: Vida, rotulo: string, valor: number) => { if (valor <= 0) return; v.financas.conta -= valor; lancar(v, rotulo, 'despesa', -valor); };
const ele = (p: Pessoa) => flex(p.genero, 'ele', 'ela', 'elu');
const dele = (p: Pessoa) => flex(p.genero, 'dele', 'dela', 'delu');
const o = (p: Pessoa) => flex(p.genero, 'o', 'a', 'e');

const emComum = (estagio?: string) => estagio === 'morando_junto' || estagio === 'casamento';
/** O estado do casal de hoje (zera quando a relação é outra). */
function st(v: Vida, parId: string): Casal57 {
  const x = v.casal57;
  if (x && x.par === parId) return x;
  return (v.casal57 = { par: parId, ...(x?.guarda ? { guarda: x.guarda } : {}) });
}
export const casal57De = (v: Vida): Casal57 | undefined => { const par = parceiro(v); return par && v.casal57?.par === par.p.id ? v.casal57 : undefined; };

/* ------------------------------------------------------------------ as fases */

export type Fase57 = 'namoro' | 'noivado' | 'juntos' | 'primeiros_anos' | 'rotina' | 'crise' | 'recomeco';
export const NOME_FASE57: Record<Fase57, string> = { namoro: 'Namoro', noivado: 'Noivado', juntos: 'Morando juntos', primeiros_anos: 'Os primeiros anos de casamento', rotina: 'Os anos de rotina', crise: 'A crise', recomeco: 'O recomeço' };
export interface FaseDoCasal57 { fase: Fase57; nome: string; desde: number; anosJuntos: number; trilha: { fase: Fase57; nome: string; ano: number }[] }

/** A fase de hoje e o caminho até aqui (só de quem tem par). */
export function faseDoCasal57(v: Vida): FaseDoCasal57 | undefined {
  const par = parceiro(v);
  const rom = par?.vin.romance;
  if (!par || !rom) return undefined;
  const x = casal57De(v);
  const tDe = (fase: string) => par.vin.fases?.filter(f => f.fase === fase).pop()?.t;
  const tNamoro = tDe('namoro') ?? rom.tInicio ?? rom.tEstagio;
  const tJuntos = tDe('morando_junto');
  const tCasou = tDe('casamento') ?? (rom.estagio === 'casamento' ? rom.tEstagio : undefined);
  const tVida = tJuntos ?? tCasou;
  const trilha: FaseDoCasal57['trilha'] = [{ fase: 'namoro', nome: NOME_FASE57.namoro, ano: anoDe(tNamoro) }];
  if (rom.noivado && rom.estagio !== 'casamento') trilha.push({ fase: 'noivado', nome: NOME_FASE57.noivado, ano: anoDe(rom.noivado.t) });
  if (tJuntos !== undefined) trilha.push({ fase: 'juntos', nome: NOME_FASE57.juntos, ano: anoDe(tJuntos) });
  if (tCasou !== undefined) trilha.push({ fase: 'primeiros_anos', nome: NOME_FASE57.primeiros_anos, ano: anoDe(tCasou) });
  // A rotina chega com três anos de casamento ou cinco de casa comum.
  const tRotina = tCasou !== undefined ? tCasou + 36 : tJuntos !== undefined ? tJuntos + 60 : undefined;
  if (emComum(rom.estagio) && tRotina !== undefined && v.t >= tRotina) trilha.push({ fase: 'rotina', nome: NOME_FASE57.rotina, ano: anoDe(tRotina) });
  if (x?.recomeco !== undefined && v.t - x.recomeco < 36) trilha.push({ fase: 'recomeco', nome: NOME_FASE57.recomeco, ano: anoDe(x.recomeco) });
  if (x?.crise) trilha.push({ fase: 'crise', nome: NOME_FASE57.crise, ano: anoDe(x.crise.t) });
  const ultima = trilha[trilha.length - 1];
  const desde = ultima.fase === 'crise' ? x!.crise!.t : ultima.fase === 'recomeco' ? x!.recomeco! : ultima.fase === 'rotina' ? tRotina! : ultima.fase === 'primeiros_anos' ? tCasou! : ultima.fase === 'juntos' ? tJuntos! : ultima.fase === 'noivado' ? rom.noivado!.t : tNamoro;
  return { fase: ultima.fase, nome: ultima.nome, desde, anosJuntos: Math.max(0, Math.floor((v.t - (tVida ?? tNamoro)) / 12)), trilha };
}

/* ------------------------------------------------------------------ a rotina a dois */

export const NOME_CONTAS57: Record<Contas57, string> = { junto: 'Tudo junto', proporcional: 'Proporcional à renda', meio: 'Meio a meio', eu: 'Você paga tudo', par: 'A outra pessoa paga tudo' };
export const NOME_CASA57: Record<Casa57, string> = { dividido: 'Dividido', eu: 'Fica com você', par: 'Fica com a outra pessoa' };

/** O combinado em vigor (sem escolha, o de sempre: casados juntam tudo; quem só mora junto divide pela renda). */
export function contasDeHoje57(v: Vida): Contas57 | undefined {
  const par = parceiro(v);
  if (!par || !emComum(par.vin.romance?.estagio)) return undefined;
  return casal57De(v)?.contas ?? (par.vin.romance!.estagio === 'casamento' ? 'junto' : 'proporcional');
}
export const casaDeHoje57 = (v: Vida): Casa57 | undefined => (contasDeHoje57(v) ? casal57De(v)?.casa ?? 'dividido' : undefined);

/** Quanto a outra pessoa põe nas contas da casa por mês, pelo combinado. `undefined`: a conta de sempre. */
export function parteDoPar57(v: Vida, par: Pessoa, compartilhadas: number, propria: number): { rotulo: string; valor: number } | undefined {
  const x = v.casal57?.par === par.id ? v.casal57 : undefined;
  const c = x?.contas;
  if (!c || c === 'junto') return undefined;
  const rp = Math.max(0, par.renda), re = Math.max(1, propria);
  const teto = rp * 0.75;
  const valor = c === 'eu' ? 0 : c === 'par' ? Math.min(teto, compartilhadas) : c === 'meio' ? Math.min(teto, compartilhadas / 2) : Math.min(teto, compartilhadas * rp / (rp + re));
  return { rotulo: `Parte de ${par.nome} nas contas da casa (${NOME_CONTAS57[c].toLowerCase()})`, valor: Math.round(valor) };
}

/** O combinado pesa em quem? (Para a outra pessoa: vira tensão. Para você: vira cansaço.) */
export function pesoDoCombinado57(v: Vida): { noPar: string[]; emVoce: string[] } {
  const par = parceiro(v);
  const noPar: string[] = [], emVoce: string[] = [];
  const c = contasDeHoje57(v), casa = casaDeHoje57(v);
  if (!par || !c || !casa) return { noPar, emVoce };
  const rp = Math.max(0, par.p.renda), re = Math.max(0, rendaPropriaMensal(v));
  if (c === 'par' && re >= rp * 0.5) noPar.push(`${par.p.nome} paga todas as contas, e você também tem renda`);
  if (c === 'meio' && rp < re * 0.6) noPar.push(`meio a meio pesa em ${par.p.nome}, que ganha bem menos do que você`);
  if (c === 'eu' && rp >= re * 0.5) emVoce.push(`você paga todas as contas, e ${par.p.nome} também tem renda`);
  if (c === 'meio' && re < rp * 0.6) emVoce.push(`meio a meio pesa em você, que ganha bem menos do que ${par.p.nome}`);
  if (casa === 'par' && rp > 0) noPar.push(`a casa e os filhos ficam com ${par.p.nome}, que também trabalha fora`);
  if (casa === 'eu' && re > 0) emVoce.push('a casa e os filhos ficam com você, que também trabalha fora');
  return { noPar, emVoce };
}

/** O que cada escolha faz, dito antes. */
export function efeitoDasContas57(v: Vida, c: Contas57): string {
  const par = parceiro(v)!.p;
  const base = c === 'junto' ? `Toda a renda de ${par.nome} entra na conta da casa, e os gastos dos dois saem dela.`
    : c === 'proporcional' ? `Cada um paga as contas da casa na proporção do que ganha. O resto da renda de ${par.nome} é ${dele(par)}.`
      : c === 'meio' ? `Cada um paga metade das contas da casa. O resto da renda de ${par.nome} é ${dele(par)}.`
        : c === 'eu' ? `Você paga todas as contas da casa. A renda de ${par.nome} é ${dele(par)}.`
          : `${par.nome} paga as contas da casa, até três quartos do que ganha. A sua renda fica com você.`;
  const antes = v.casal57;
  v.casal57 = { ...(antes?.par === par.id ? antes : { par: par.id }), contas: c };
  const peso = pesoDoCombinado57(v);
  v.casal57 = antes;
  return `${base}${peso.noPar.length ? ' Combinado que pesa na outra pessoa: a tensão sobe 6 por ano, e em dois anos vem a cobrança.' : ''}${peso.emVoce.length ? ' Combinado que pesa em você: o seu estresse sobe 3 por ano.' : ''}`;
}
export function efeitoDaCasa57(v: Vida, c: Casa57): string {
  const par = parceiro(v)!.p;
  return c === 'dividido' ? 'Os dois dividem a casa e os filhos. A confiança sobe 1 por ano.'
    : c === 'eu' ? `A casa e os filhos ficam com você.${rendaPropriaMensal(v) > 0 ? ' Com trabalho fora, o seu estresse sobe 3 por ano.' : ''} O envolvimento de ${par.nome} sobe 2 por ano.`
      : `A casa e os filhos ficam com ${par.nome}.${par.renda > 0 ? ` Com trabalho fora, a tensão sobe 6 por ano, e em dois anos vem a cobrança.` : ''}`;
}

/* ------------------------------------------------------------------ a crise */

/**
 * A outra pessoa ia embora agora (`romance.processarRomance`). Numa vida em comum de dois anos ou mais, ela avisa antes:
 * abre-se a crise, e o fim só vem se um ano depois nada tiver mudado. Devolve `true` quando segurou o fim.
 */
export function antesDeTerminar57(v: Vida, p: Pessoa, vin: Vinculo): boolean {
  const rom = vin.romance;
  if (!rom || !emComum(rom.estagio) || v.t - (rom.tInicio ?? vin.tInicio) < 24) return false;
  const x = st(v, p.id);
  if (x.crise) {
    if (v.t - x.crise.t < 12) return true;
    delete x.crise;
    return false;
  }
  const peso = pesoDoCombinado57(v).noPar;
  const causa = peso.length ? `o combinado da casa (${peso[0]})` : vin.tensao >= 60 ? 'as brigas que não se resolvem' : rom.infiel?.descoberto !== undefined ? 'a confiança quebrada' : 'o afastamento dos últimos anos';
  x.crise = { t: v.t, causa };
  delete x.caso;
  escrever(v, { texto: `${p.nome} disse com todas as letras: do jeito que está, não fica. O motivo: ${causa}. Há um ano para mudar isso.`, relevancia: 'marco', tema: 'amor', tom: 'ruim', pessoas: [p.id] });
  lembrarCom(v, p.id, `Avisou que do jeito que estava não ficava: ${causa}.`, 'conflito', 3);
  return true;
}

export interface Saida57 { id: string; texto: string; efeito: string; custo?: number }
const TERAPIA = 4800;
export function saidasDaCrise57(v: Vida): Saida57[] {
  const par = parceiro(v);
  const x = casal57De(v);
  if (!par || !x?.crise) return [];
  const injusto = pesoDoCombinado57(v).noPar.length > 0;
  return [
    { id: 'conversar', texto: 'Sentar e conversar de verdade', efeito: `Envolvimento de ${par.p.nome} +8, tensão −15, o seu estresse +3.${injusto ? ' O combinado da casa passa a ser proporcional e dividido.' : ''}` },
    { id: 'terapia', texto: 'Fazer terapia de casal', custo: TERAPIA, efeito: `${dinheiro(TERAPIA)} por um ano de sessões. Envolvimento +14, tensão −25, confiança +5.` },
    { id: 'tempo', texto: 'Dar um tempo, cada um num canto', efeito: `Metade das vezes a distância faz bem (envolvimento +10, tensão −20). Na outra metade, ${par.p.nome} decide que acabou.` },
    { id: 'fim', texto: 'Terminar', efeito: `A relação acaba agora, por decisão sua. ${par.vin.romance!.estagio === 'casamento' ? 'O divórcio divide os bens pelo regime combinado.' : 'A separação divide o que construíram juntos.'}` }
  ];
}

/* ------------------------------------------------------------------ os casos */

interface Ctx { v: Vida; p: Pessoa; vin: Vinculo; r: Rng; x: Casal57 }
interface SaidaDoCaso extends Saida57 { aplicar: (c: Ctx) => string }
interface CasoDef { id: string; titulo: string; quando?: (c: Omit<Ctx, 'r'>) => boolean; texto: (p: Pessoa, v: Vida) => string; saidas: (c: Omit<Ctx, 'r'>) => SaidaDoCaso[] }

const mexe = (c: Ctx, d: { env?: number; ten?: number; conf?: number; est?: number; fel?: number }) => {
  const rom = c.vin.romance!;
  if (d.env) rom.envolvimento = clamp(rom.envolvimento + d.env);
  if (d.ten) c.vin.tensao = clamp(c.vin.tensao + d.ten);
  if (d.conf) c.vin.confianca = clamp(c.vin.confianca + d.conf);
  if (d.est) c.v.mente.estresse = clamp(c.v.mente.estresse + d.est);
  if (d.fel) c.v.mente.felicidade = clamp(c.v.mente.felicidade + d.fel);
};
const sd = (id: string, texto: string, efeito: string, aplicar: (c: Ctx) => string, custo?: number): SaidaDoCaso => ({ id, texto, efeito, aplicar, ...(custo ? { custo } : {}) });
const filhoMenorEmCasa = (v: Vida) => vinculosVivos(v).some(q => q.vin.parentesco === 'filho' && q.vin.convivio.includes('casa') && idadePessoa(v, q.p) < 16);
const anosDeCasa = (c: Omit<Ctx, 'r'>) => (c.v.t - (c.vin.romance!.tInicio ?? c.vin.tInicio)) / 12;

export const CASOS_DO_CASAL57: CasoDef[] = [
  { id: 'ciume_colega', titulo: 'Ciúme de alguém do seu trabalho', quando: c => !!c.v.trabalho.atual,
    texto: p => `${p.nome} anda com ciúme de uma pessoa do seu trabalho: o nome aparece demais nas suas histórias, e as mensagens chegam fora de hora.`,
    saidas: () => [
      sd('abrir', 'Apresentar a pessoa e abrir a rotina', 'Confiança +6, tensão −4.', c => { mexe(c, { conf: 6, ten: -4 }); return `Você levou ${c.p.nome} a um almoço do trabalho. O ciúme perdeu o rosto que imaginava.`; }),
      sd('exagero', 'Dizer que é exagero', 'Tensão +12, confiança −3.', c => { mexe(c, { ten: 12, conf: -3 }); return `${c.p.nome} ouviu "é coisa da sua cabeça" e não respondeu. O assunto ficou na casa.`; }),
      sd('afastar', 'Afastar-se da pessoa', 'Confiança +3; o seu desempenho no trabalho cai 3.', c => { mexe(c, { conf: 3 }); if (c.v.trabalho.atual) c.v.trabalho.atual.desempenho = clamp(c.v.trabalho.atual.desempenho - 3); return 'Você passou a almoçar em outra mesa. No trabalho, estranharam.'; })
    ] },
  { id: 'celular', titulo: 'O celular na mão errada', quando: c => anoDe(c.v.t) >= 2005,
    texto: p => `Você entrou no quarto e ${p.nome} estava com o seu celular na mão, lendo as suas mensagens.`,
    saidas: () => [
      sd('porque', 'Perguntar o que está acontecendo', 'Confiança +5, tensão −5.', c => { mexe(c, { conf: 5, ten: -5 }); return `${c.p.nome} contou o que vinha imaginando. Era medo, e deu para falar dele.`; }),
      sd('brigar', 'Brigar pela invasão', 'Tensão +14.', c => { mexe(c, { ten: 14 }); return 'A briga foi sobre o celular. O motivo de terem olhado ficou sem conversa.'; }),
      sd('senha', 'Trocar a senha e não falar nada', 'Confiança −8.', c => { mexe(c, { conf: -8 }); return `${c.p.nome} percebeu a senha nova no dia seguinte.`; })
    ] },
  { id: 'proposta_fora', titulo: 'A proposta em outra cidade', quando: c => c.p.renda > 0 && idadePessoa(c.v, c.p) < 60,
    texto: p => `${p.nome} recebeu uma proposta de trabalho em outra cidade: um quarto a mais de salário, a semana inteira fora durante um ano.`,
    saidas: c => [
      sd('apoiar', 'Apoiar', `A renda de ${c.p.nome} sobe um quarto. Envolvimento −4 (a distância), confiança +6.`, k => { k.p.renda = Math.round(k.p.renda * 1.25); mexe(k, { env: -4, conf: 6 }); lembrarCom(k.v, k.p.id, 'Você apoiou a proposta de fora.', 'apoio', 2); return `${k.p.nome} aceitou. A casa ficou mais quieta de segunda a sexta.`; }),
      sd('recusar', 'Pedir que recuse', 'Envolvimento −8. A outra pessoa não esquece.', k => { mexe(k, { env: -8 }); lembrarCom(k.v, k.p.id, 'Recusou uma proposta de trabalho porque você pediu.', 'conflito', 3); return `${k.p.nome} recusou a proposta. Disse que tudo bem.`; }),
      sd('decidir', `Dizer que a decisão é ${dele(c.p)}`, `Metade das vezes aceita (a renda sobe um quarto, envolvimento −4); na outra metade fica, sem mágoa (envolvimento +3).`, k => { if (k.r.chance(0.5)) { k.p.renda = Math.round(k.p.renda * 1.25); mexe(k, { env: -4, conf: 4 }); return `${k.p.nome} pensou uma semana e aceitou.`; } mexe(k, { env: 3, conf: 4 }); return `${k.p.nome} pensou uma semana e ficou. A escolha foi ${dele(k.p)}.`; })
    ] },
  { id: 'sogros', titulo: 'A família precisa de teto',
    texto: p => `A mãe de ${p.nome} ficou sem ter onde morar por uns meses, e ${ele(p)} quer trazê-la para casa.`,
    saidas: c => [
      sd('receber', 'Receber em casa', `Envolvimento de ${c.p.nome} +8, tensão +5, o seu estresse +4.`, k => { mexe(k, { env: 8, ten: 5, est: 4 }); lembrarCom(k.v, k.p.id, `Você abriu a casa para a mãe ${dele(k.p)}.`, 'apoio', 2); return 'Quatro meses de casa cheia. Não foi fácil, e ninguém esqueceu que você topou.'; }),
      sd('pagar', 'Pagar três meses de aluguel para ela', 'Envolvimento +4.', k => { gasto(k.v, 'Aluguel da sogra', 3600); mexe(k, { env: 4 }); return 'Você pagou o aluguel de uma quitinete por três meses. Resolveu sem dividir o banheiro.'; }, 3600),
      sd('negar', 'Dizer que não dá', 'Envolvimento −9.', k => { mexe(k, { env: -9 }); lembrarCom(k.v, k.p.id, `Você não quis receber a mãe ${dele(k.p)}.`, 'conflito', 2); return `${k.p.nome} arrumou outro jeito, sem contar com você.`; })
    ] },
  { id: 'divida_escondida', titulo: 'A dívida que ninguém contou', quando: c => c.p.renda > 0,
    texto: p => `Chegou uma cobrança no nome de ${p.nome}: uma dívida de cartão que ${ele(p)} vinha rolando há meses sem contar.`,
    saidas: c => { const valor = Math.max(1500, Math.round(c.p.renda * 2 / 100) * 100); return [
      sd('pagar', 'Pagar e encerrar o assunto', `Envolvimento +6, confiança −4.`, k => { gasto(k.v, `Dívida de ${k.p.nome}`, valor); mexe(k, { env: 6, conf: -4 }); return `Você pagou os ${dinheiro(valor)}. ${k.p.nome} agradeceu sem olhar nos olhos.`; }, valor),
      sd('plano', 'Montar juntos um plano para pagar', 'Confiança +5, tensão +3.', k => { mexe(k, { conf: 5, ten: 3 }); return 'Uma noite de planilha na mesa da cozinha. A dívida ficou com dono e com prazo.'; }),
      sd('cobrar', 'Cobrar a mentira', 'Tensão +12, confiança −6.', k => { mexe(k, { ten: 12, conf: -6 }); return 'A conversa foi sobre a mentira. A dívida continuou lá.'; })
    ]; } },
  { id: 'ex_reaparece', titulo: 'Uma mensagem do passado',
    texto: p => `Um antigo amor de ${p.nome} reapareceu com uma mensagem comprida. ${ele(p).charAt(0).toUpperCase() + ele(p).slice(1)} mesm${o(p)} mostrou a você.`,
    saidas: c => [
      sd('confiar', 'Confiar', 'Confiança +6.', k => { mexe(k, { conf: 6 }); return `${k.p.nome} respondeu duas linhas educadas e encerrou.`; }),
      sd('bloquear', 'Pedir que bloqueie', 'Tensão +6, confiança −2.', k => { mexe(k, { ten: 6, conf: -2 }); return `${k.p.nome} bloqueou. Achou que você não precisava ter pedido.`; }),
      sd('vasculhar', 'Não dizer nada e conferir depois, escondido', `Metade das vezes ${c.p.nome} percebe: confiança −12. Na outra metade, nada muda.`, k => { if (k.r.chance(0.5)) { mexe(k, { conf: -12, ten: 6 }); return `${k.p.nome} viu você mexendo nas coisas ${dele(k.p)}. A mensagem antiga virou o menor dos problemas.`; } return 'Você conferiu. Não havia nada.'; })
    ] },
  { id: 'sonho', titulo: 'Largar tudo e tentar', quando: c => c.p.renda > 0 && idadePessoa(c.v, c.p) < 50 && !c.x.sonho,
    texto: p => `${p.nome} quer largar o emprego para tentar o que sempre quis fazer. Seriam uns três anos de renda pela metade.`,
    saidas: c => [
      sd('apoiar', 'Apoiar', `A renda de ${c.p.nome} cai pela metade agora; em três anos passa a ser 60% maior do que a de hoje. Envolvimento +10.`, k => { k.x.sonho = { t: k.v.t, renda: k.p.renda }; k.p.renda = Math.round(k.p.renda / 2); mexe(k, { env: 10 }); lembrarCom(k.v, k.p.id, 'Você bancou a mudança de rumo.', 'apoio', 3); return `${k.p.nome} pediu demissão na segunda-feira.`; }),
      sd('noite', 'Propor que tente à noite, sem largar o emprego', 'Envolvimento +4, tensão +4.', k => { mexe(k, { env: 4, ten: 4 }); return `${k.p.nome} topou o meio-termo. As noites da casa mudaram de dono.`; }),
      sd('negar', 'Dizer que agora não dá', 'Envolvimento −10. A outra pessoa não esquece.', k => { mexe(k, { env: -10 }); lembrarCom(k.v, k.p.id, 'Você não quis que largasse o emprego para tentar outra coisa.', 'conflito', 3); return `${k.p.nome} guardou o plano numa gaveta.`; })
    ] },
  { id: 'data_esquecida', titulo: 'A data esquecida',
    texto: p => `Você esqueceu o aniversário da relação. ${p.nome} não esqueceu, e esperou o dia inteiro.`,
    saidas: () => [
      sd('viagem', 'Compensar com um fim de semana fora', 'Envolvimento +7.', c => { gasto(c.v, 'Fim de semana a dois', 1800); mexe(c, { env: 7 }); return 'Dois dias numa pousada, sem celular. Valeu pela data e por mais alguma coisa.'; }, 1800),
      sd('desculpa', 'Pedir desculpa', 'Tensão −2, envolvimento +2.', c => { mexe(c, { ten: -2, env: 2 }); return `${c.p.nome} aceitou a desculpa. Disse que no ano que vem avisa na véspera.`; }),
      sd('minimizar', 'Dizer que data é bobagem', 'Envolvimento −6, tensão +6.', c => { mexe(c, { env: -6, ten: 6 }); return `Para ${c.p.nome}, não era bobagem.`; })
    ] },
  { id: 'tempo_juntos', titulo: 'Você nunca está', quando: c => !!c.v.trabalho.atual,
    texto: p => `${p.nome} disse no jantar: você chega tarde, sai cedo, e no fim de semana está com a cabeça no trabalho.`,
    saidas: () => [
      sd('reduzir', 'Reduzir o ritmo no trabalho', 'Envolvimento +8; o seu desempenho no trabalho cai 5.', c => { mexe(c, { env: 8 }); if (c.v.trabalho.atual) c.v.trabalho.atual.desempenho = clamp(c.v.trabalho.atual.desempenho - 5); return 'Você passou a sair no horário. No trabalho, notaram; em casa, também.'; }),
      sd('prometer', 'Prometer que vai mudar', 'Tensão −4 agora; confiança −6 (a promessa não se cumpre sozinha).', c => { mexe(c, { ten: -4, conf: -6 }); return 'A promessa durou três semanas.'; }),
      sd('fase', 'Dizer que é uma fase', 'Tensão +8.', c => { mexe(c, { ten: 8 }); return `${c.p.nome} perguntou há quantos anos dura essa fase.`; })
    ] },
  { id: 'criacao', titulo: 'Dois jeitos de criar', quando: c => filhoMenorEmCasa(c.v),
    texto: p => `Você e ${p.nome} discordam sobre os filhos: um acha que falta limite, o outro acha que sobra bronca. As crianças já perceberam.`,
    saidas: c => [
      sd('combinar', 'Combinar uma regra só, a portas fechadas', 'Tensão −6, confiança +4.', k => { mexe(k, { ten: -6, conf: 4 }); return 'Uma regra só, dita pelos dois. As crianças pararam de escolher a quem pedir.'; }),
      sd('ceder', `Deixar do jeito ${dele(c.p)}`, 'Envolvimento +4; o seu estresse +3.', k => { mexe(k, { env: 4, est: 3 }); return `Ficou do jeito de ${k.p.nome}. Você engoliu algumas.`; }),
      sd('impor', 'Impor o seu jeito', 'Tensão +10.', k => { mexe(k, { ten: 10 }); return `Ficou do seu jeito, com ${k.p.nome} contrariad${o(k.p)} na frente das crianças.`; })
    ] },
  { id: 'amigo_do_par', titulo: 'A amizade de que você não gosta',
    texto: p => `${p.nome} tem uma amizade antiga que você não suporta, e ela agora aparece toda semana em casa.`,
    saidas: c => [
      sd('conviver', 'Conviver', 'Envolvimento +3; o seu estresse +2.', k => { mexe(k, { env: 3, est: 2 }); return 'Você aprendeu a hora certa de ir lavar a louça.'; }),
      sd('dizer', 'Dizer o que acha, sem pedir nada', 'Confiança +3, tensão +3.', k => { mexe(k, { conf: 3, ten: 3 }); return `${k.p.nome} ouviu, não concordou, e passou a marcar os encontros fora de casa.`; }),
      sd('proibir', 'Pedir que se afaste', `${c.p.nome} não aceita: tensão +12, confiança −4.`, k => { mexe(k, { ten: 12, conf: -4 }); return `${k.p.nome} respondeu que amizade ${dele(k.p)} não é assunto para pedido.`; })
    ] },
  { id: 'casa_nova', titulo: 'A reforma', quando: c => c.v.moradia.tipo === 'propria',
    texto: p => `${p.nome} quer reformar a cozinha: diz que a casa parou no tempo e que é lá que a família vive.`,
    saidas: c => [
      sd('fazer', 'Fazer a reforma', 'Envolvimento +6.', k => { gasto(k.v, 'Reforma da cozinha', 12000); mexe(k, { env: 6 }); return 'Dois meses de poeira e marmita. A cozinha nova virou o lugar da casa.'; }, 12000),
      sd('metade', 'Fazer só o essencial', 'Envolvimento +2.', k => { gasto(k.v, 'Reforma da cozinha (o essencial)', 4000); mexe(k, { env: 2 }); return 'Trocaram a pia e o piso. O resto ficou para depois.'; }, 4000),
      sd('adiar', 'Adiar', `Envolvimento de ${c.p.nome} −4.`, k => { mexe(k, { env: -4 }); return `${k.p.nome} guardou o orçamento na gaveta da cozinha velha.`; })
    ] },
  { id: 'doenca_do_par', titulo: 'Meses de cama', quando: c => idadePessoa(c.v, c.p) >= 40,
    texto: p => `${p.nome} adoeceu: nada que mate, mas são três meses sem conseguir cuidar de si.`,
    saidas: () => [
      sd('cuidar', 'Cuidar você mesmo', `Envolvimento +10, confiança +6; o seu estresse +6.`, k => { mexe(k, { env: 10, conf: 6, est: 6 }); lembrarCom(k.v, k.p.id, `Cuidou ${dele(k.p)} nos meses de cama.`, 'apoio', 3); return `Três meses de remédio na hora certa. ${k.p.nome} não vai esquecer quem estava lá.`; }),
      sd('pagar', 'Pagar alguém para cuidar', 'Envolvimento +3.', k => { gasto(k.v, 'Cuidadora', 6000); mexe(k, { env: 3 }); return 'A cuidadora veio de segunda a sábado. Você ficou com os domingos.'; }, 6000),
      sd('seguir', 'Seguir a vida como estava', 'Envolvimento −12, confiança −6.', k => { mexe(k, { env: -12, conf: -6 }); lembrarCom(k.v, k.p.id, 'Atravessou a doença sem você por perto.', 'conflito', 3); return `${k.p.nome} se virou com a ajuda de uma irmã.`; })
    ] },
  { id: 'ciume_seu', titulo: 'As noites fora',
    texto: p => `${p.nome} passou a sair toda semana com um grupo novo de amigos. Volta tarde e feliz, e você fica em casa contando as horas.`,
    saidas: c => [
      sd('aceitar', 'Aceitar: cada um tem a sua vida', 'Confiança +5; a sua felicidade −2.', k => { mexe(k, { conf: 5, fel: -2 }); return 'Você arrumou o que fazer nas quintas-feiras.'; }),
      sd('junto', 'Pedir para ir junto de vez em quando', 'Envolvimento +4.', k => { mexe(k, { env: 4 }); return `${k.p.nome} achou ótimo. O grupo novo, mais ou menos.`; }),
      sd('reclamar', 'Reclamar', `${c.p.nome} não deixa de ir: tensão +10.`, k => { mexe(k, { ten: 10 }); return `${k.p.nome} continuou indo, agora sem contar como foi.`; })
    ] },
  { id: 'bodas', titulo: 'Vinte anos', quando: c => anosDeCasa(c) >= 20,
    texto: (p, v) => `Você e ${p.nome} completam ${Math.floor((v.t - (v.vinculos[p.id].romance!.tInicio ?? v.vinculos[p.id].tInicio)) / 12)} anos juntos. ${ele(p).charAt(0).toUpperCase() + ele(p).slice(1)} perguntou, meio de lado, se vocês vão fazer alguma coisa.`,
    saidas: () => [
      sd('festa', 'Fazer uma festa e renovar os votos', 'Envolvimento +10, a sua felicidade +4.', c => { gasto(c.v, 'Festa de bodas', 8000); mexe(c, { env: 10, fel: 4 }); lembrarCom(c.v, c.p.id, 'Renovaram os votos, com festa.', 'romance', 3); return 'A família inteira, os amigos de antes, a música do primeiro baile.'; }, 8000),
      sd('jantar', 'Um jantar a dois', 'Envolvimento +5.', c => { gasto(c.v, 'Jantar de bodas', 500); mexe(c, { env: 5 }); return 'O mesmo restaurante do começo. O garçom era outro.'; }, 500),
      sd('nada', 'Deixar passar', 'Envolvimento −5.', c => { mexe(c, { env: -5 }); return `${c.p.nome} disse que tudo bem.`; })
    ] },
  { id: 'cobranca_do_combinado', titulo: 'O combinado da casa', quando: c => (c.x.injusto ?? 0) >= 2,
    texto: (p, v) => `${p.nome} pôs na mesa: ${pesoDoCombinado57(v).noPar[0] ?? 'o combinado da casa pesa de um lado só'}. Quer refazer o combinado.`,
    saidas: c => [
      sd('refazer', 'Refazer: contas proporcionais, casa dividida', 'O combinado muda. Tensão −12, confiança +5.', k => { k.x.contas = 'proporcional'; k.x.casa = 'dividido'; k.x.tAcordo = k.v.t; k.x.injusto = 0; mexe(k, { ten: -12, conf: 5 }); return 'O combinado novo ficou escrito na porta da geladeira.'; }),
      sd('depois', 'Dizer que vê isso depois', 'Tensão +8.', k => { mexe(k, { ten: 8 }); return `${k.p.nome} anotou o "depois".`; }),
      sd('manter', 'Dizer que fica como está', `${c.p.nome} não aceita calad${o(c.p)}: tensão +15, envolvimento −8.`, k => { mexe(k, { ten: 15, env: -8 }); return 'Ficou como estava. O assunto, não.'; })
    ] }
];

/** Quanto se paga de pensão por filho que mora com o outro lado (a conta de `sistemas/dinheiro`). */
const pensaoPorFilho = (v: Vida) => Math.round(Math.max(SALARIO_MINIMO * 0.3, rendaPropriaMensal(v) * 0.15) / 10) * 10;
const ADVOGADO = 9000;
const menoresCom = (v: Vida, exId: string) => filhosEmComum(v, exId).filter(f => f.vivo && idadePessoa(v, f) < 18);

export interface CasoAberto57 { id: string; titulo: string; texto: string; saidas: Saida57[]; tipo: 'caso' | 'guarda' }
export function casoDoCasal57(v: Vida): CasoAberto57 | undefined {
  const x = v.casal57;
  if (!x) return undefined;
  if (x.guarda) {
    const ex = v.pessoas[x.guarda.ex];
    const menores = ex ? menoresCom(v, ex.id) : [];
    if (!ex || !menores.length) return undefined;
    const comigo = menores.filter(f => v.vinculos[f.id]?.convivio.includes('casa'));
    const nomes = menores.map(f => f.nome).join(' e ');
    const onde = comigo.length === menores.length ? 'com você' : comigo.length === 0 ? `com ${ex.nome}` : 'divididos entre as duas casas';
    const saidas: Saida57[] = [{ id: 'acordo', texto: 'Deixar como ficou', efeito: comigo.length === menores.length ? `${nomes} ${menores.length === 1 ? 'mora' : 'moram'} com você, e ${ex.nome} paga a pensão.` : `${nomes} ${menores.length === 1 ? 'mora' : 'moram'} ${onde}. Você paga cerca de ${dinheiro(pensaoPorFilho(v))} por mês por filho que mora lá.` }];
    if (comigo.length < menores.length) {
      const chance = chanceDaGuarda(v, menores.filter(f => !comigo.includes(f)));
      saidas.push({ id: 'pedir', texto: 'Pedir a guarda na Justiça', custo: ADVOGADO, efeito: `${dinheiro(ADVOGADO)} de advogado. ${emDez(chance)} pedidos como o seu são atendidos (pesa a proximidade com os filhos). Se for, eles vêm morar com você e a pensão passa a ser paga por ${ex.nome}.` });
    }
    if (comigo.length > 0) saidas.push({ id: 'ceder', texto: `Deixar a guarda com ${ex.nome}`, efeito: `Os filhos vão morar com ${ex.nome}. Você passa a pagar cerca de ${dinheiro(pensaoPorFilho(v))} por mês por filho.` });
    return { id: 'guarda', tipo: 'guarda', titulo: 'A guarda dos filhos', texto: `Depois da separação de ${ex.nome}: ${nomes} ${menores.length === 1 ? 'está' : 'estão'} ${onde}.`, saidas };
  }
  const par = parceiro(v);
  if (!x.caso || !par || par.p.id !== x.par) return undefined;
  const def = CASOS_DO_CASAL57.find(c => c.id === x.caso!.id);
  if (!def) return undefined;
  return { id: def.id, tipo: 'caso', titulo: def.titulo, texto: def.texto(par.p, v), saidas: def.saidas({ v, p: par.p, vin: par.vin, x }).map(({ id, texto, efeito, custo }) => ({ id, texto, efeito, ...(custo ? { custo } : {}) })) };
}
const emDez = (p: number) => { const n = Math.max(1, Math.min(9, Math.round(p * 10))); return `${['Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove'][n - 1]} em cada dez`; };
function chanceDaGuarda(v: Vida, filhos: Pessoa[]): number {
  const prox = filhos.reduce((s, f) => s + (v.vinculos[f.id]?.proximidade ?? 40), 0) / Math.max(1, filhos.length);
  // Fase 17: a ficha que ainda pesa tira 15 pontos (o juiz da família lê).
  return clamp(0.2 + prox / 200 - (v.justica?.prisao ? 0.3 : 0) - (FICHA57.ativa?.(v) ? 0.15 : 0), 0.1, 0.7);
}

/* ------------------------------------------------------------------ as ações */

export function dispCasal57(v: Vida, op: OpCasal57): Veredito {
  const par = parceiro(v);
  if (op.acao === 'caso') {
    const m = casoDoCasal57(v);
    if (!m) return bloqueio('impossivel', 'Não há nada por decidir.');
    const s = m.saidas.find(q => q.id === op.saida);
    if (!s) return bloqueio('impossivel', 'Essa saída não existe.');
    if (s.custo && v.financas.conta < s.custo) return bloqueio('requisito', `Custa ${dinheiro(s.custo)}, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
    return PERMITIDO;
  }
  if (!par || !emComum(par.vin.romance?.estagio)) return bloqueio('impossivel', 'Isso é de quem divide a casa com alguém.');
  if (op.acao === 'crise') {
    const x = casal57De(v);
    if (!x?.crise) return bloqueio('impossivel', 'A relação não está em crise.');
    const s = saidasDaCrise57(v).find(q => q.id === op.saida);
    if (!s) return bloqueio('impossivel', 'Essa saída não existe.');
    if (x.crise.agiu === anoDe(v.t) && op.saida !== 'fim') return bloqueio('incompativel', 'Vocês já tentaram uma coisa este ano. O resultado aparece na virada.');
    if (s.custo && v.financas.conta < s.custo) return bloqueio('requisito', `Custa ${dinheiro(s.custo)}, e você tem ${dinheiro(Math.max(0, v.financas.conta))} na conta.`);
    return PERMITIDO;
  }
  if (op.acao === 'contas') {
    if (!(op.valor in NOME_CONTAS57)) return bloqueio('impossivel', 'Esse combinado não existe.');
    if (op.valor === 'junto' && par.vin.romance!.estagio !== 'casamento') return bloqueio('requisito', 'Juntar toda a renda é de quem casou. Morando juntos, as contas se dividem.');
    return contasDeHoje57(v) === op.valor ? bloqueio('incompativel', 'Já é esse o combinado.') : PERMITIDO;
  }
  if (op.acao === 'casa') {
    if (!(op.valor in NOME_CASA57)) return bloqueio('impossivel', 'Esse combinado não existe.');
    return casaDeHoje57(v) === op.valor ? bloqueio('incompativel', 'Já é esse o combinado.') : PERMITIDO;
  }
  return bloqueio('impossivel', 'Isso não existe.');
}

export function fazerCasal57(v: Vida, op: OpCasal57): string {
  if (op.acao === 'caso') {
    const x = v.casal57!;
    const m = casoDoCasal57(v)!;
    const s = m.saidas.find(q => q.id === op.saida)!;
    if (m.tipo === 'guarda') {
      const ex = v.pessoas[x.guarda!.ex];
      const menores = menoresCom(v, ex.id);
      const r = rngDe(v.id, 'casal57:guarda', x.guarda!.t);
      const fora = menores.filter(f => !v.vinculos[f.id]?.convivio.includes('casa'));
      const chance = chanceDaGuarda(v, fora);
      delete x.guarda;
      if (!x.par) { const temMais = x.vistos && Object.keys(x.vistos).length; if (!temMais) v.casal57 = undefined; }
      if (op.saida === 'pedir') {
        gasto(v, 'Advogado (guarda dos filhos)', ADVOGADO);
        if (r.chance(chance)) {
          for (const f of fora) { const vin = v.vinculos[f.id]; if (!vin.convivio.includes('casa')) vin.convivio.push('casa'); f.municipioId = v.moradia.municipioId; delete v.fatos[`guarda_outro_${f.id}`]; }
          escrever(v, { texto: `Pediu a guarda na Justiça e ganhou: ${fora.map(f => f.nome).join(' e ')} ${fora.length === 1 ? 'veio' : 'vieram'} morar com você.`, relevancia: 'marco', tema: 'familia', tom: 'bom', pessoas: fora.map(f => f.id), escolha: true });
          return `O juiz deu a guarda a você. ${ex.nome} passa a pagar a pensão.`;
        }
        escrever(v, { texto: `Pediu a guarda dos filhos na Justiça e não levou. ${fora.map(f => f.nome).join(' e ')} ${fora.length === 1 ? 'segue' : 'seguem'} com ${ex.nome}.`, relevancia: 'biografia', tema: 'familia', tom: 'ruim', pessoas: fora.map(f => f.id), escolha: true });
        return `O juiz manteve a guarda com ${ex.nome}. Você segue pagando a pensão e vendo os filhos nos fins de semana.`;
      }
      if (op.saida === 'ceder') {
        const comigo = menores.filter(f => v.vinculos[f.id]?.convivio.includes('casa'));
        for (const f of comigo) { const vin = v.vinculos[f.id]; vin.convivio = vin.convivio.filter(c => c !== 'casa'); f.municipioId = ex.municipioId; v.fatos[`guarda_outro_${f.id}`] = v.t; }
        escrever(v, { texto: `Deixou a guarda com ${ex.nome}: ${comigo.map(f => f.nome).join(' e ')} ${comigo.length === 1 ? 'foi' : 'foram'} morar lá.`, relevancia: 'marco', tema: 'familia', tom: 'neutro', pessoas: comigo.map(f => f.id), escolha: true });
        return `Os filhos foram morar com ${ex.nome}. A pensão entra na sua conta do mês.`;
      }
      return 'Ficou como estava.';
    }
    const par = parceiro(v)!;
    const def = CASOS_DO_CASAL57.find(c => c.id === x.caso!.id)!;
    const r = rngDe(v.id, `casal57:${def.id}`, x.caso!.t);
    const saida = def.saidas({ v, p: par.p, vin: par.vin, x }).find(q => q.id === op.saida)!;
    delete x.caso;
    const texto = saida.aplicar({ v, p: par.p, vin: par.vin, r, x });
    escrever(v, { texto: `${def.titulo}: ${s.texto.charAt(0).toLowerCase()}${s.texto.slice(1)}. ${texto}`, relevancia: 'cotidiano', tema: 'amor', pessoas: [par.p.id], escolha: true });
    return texto;
  }
  const par = parceiro(v)!;
  const x = st(v, par.p.id);
  const rom = par.vin.romance!;
  if (op.acao === 'contas') { x.contas = op.valor; x.tAcordo = v.t; x.injusto = 0; escrever(v, { texto: `Combinou com ${par.p.nome} as contas da casa: ${NOME_CONTAS57[op.valor].toLowerCase()}.`, relevancia: 'cotidiano', tema: 'amor', pessoas: [par.p.id], escolha: true }); return `Combinado: ${NOME_CONTAS57[op.valor].toLowerCase()}. ${efeitoDasContas57(v, op.valor)}`; }
  if (op.acao === 'casa') { x.casa = op.valor; x.tAcordo = v.t; x.injusto = 0; escrever(v, { texto: `Combinou com ${par.p.nome} a casa e os filhos: ${NOME_CASA57[op.valor].toLowerCase()}.`, relevancia: 'cotidiano', tema: 'amor', pessoas: [par.p.id], escolha: true }); return `Combinado: ${NOME_CASA57[op.valor].toLowerCase()}. ${efeitoDaCasa57(v, op.valor)}`; }
  // A crise.
  const crise = x.crise!;
  const c: Ctx = { v, p: par.p, vin: par.vin, r: rngDe(v.id, 'casal57:crise', crise.t), x };
  crise.agiu = anoDe(v.t);
  if (op.saida === 'fim') { delete x.crise; terminar(v, par.p, par.vin, 'jogador'); return `Acabou. ${rom.fim === 'divorcio' ? 'O divórcio dividiu o que havia pelo regime combinado.' : 'Cada um seguiu para um lado.'}`; }
  if (op.saida === 'conversar') {
    mexe(c, { env: 8, ten: -15, est: 3 });
    if (pesoDoCombinado57(v).noPar.length) { x.contas = 'proporcional'; x.casa = 'dividido'; x.tAcordo = v.t; x.injusto = 0; }
    escrever(v, { texto: `Na crise, sentou com ${par.p.nome} e conversaram de verdade, uma noite inteira.`, relevancia: 'biografia', tema: 'amor', pessoas: [par.p.id], escolha: true });
    return 'Uma noite inteira de conversa, sem televisão. Não resolveu tudo, e mudou o tom da casa.';
  }
  if (op.saida === 'terapia') {
    gasto(v, 'Terapia de casal', TERAPIA);
    mexe(c, { env: 14, ten: -25, conf: 5 });
    escrever(v, { texto: `Na crise, fez um ano de terapia de casal com ${par.p.nome}.`, relevancia: 'biografia', tema: 'amor', pessoas: [par.p.id], escolha: true });
    return 'Toda terça, uma hora, com alguém de fora ouvindo. Os dois disseram coisas que nunca tinham dito.';
  }
  if (c.r.chance(0.5)) {
    mexe(c, { env: 10, ten: -20 });
    escrever(v, { texto: `Na crise, deram um tempo. ${par.p.nome} voltou para casa dois meses depois.`, relevancia: 'biografia', tema: 'amor', tom: 'bom', pessoas: [par.p.id], escolha: true });
    return `Dois meses cada um num canto. ${par.p.nome} voltou querendo tentar.`;
  }
  delete x.crise;
  terminar(v, par.p, par.vin, 'ela');
  return `Longe de casa, ${par.p.nome} decidiu que acabou.`;
}

/* ------------------------------------------------------------------ o ano */

export function viradaDoCasal57(v: Vida): void {
  const par = parceiro(v);
  const antes = v.casal57;
  const ano = anoDe(v.t);
  // A relação acabou (ou é outra): se era vida em comum com filhos menores, a guarda fica por decidir.
  if (antes && antes.par && (!par || par.p.id !== antes.par)) {
    const vinEx = v.vinculos[antes.par];
    const acabouAgora = vinEx?.romance?.estagio === 'ex' && v.t - vinEx.romance.tEstagio <= 12 && vinEx.romance.fim !== 'morte';
    const guarda = acabouAgora && v.pessoas[antes.par]?.vivo && menoresCom(v, antes.par).length ? { ex: antes.par, t: v.t } : antes.guarda;
    v.casal57 = guarda ? { par: '', guarda } : undefined;
  }
  // A guarda sem resposta em três anos fica como está.
  if (v.casal57?.guarda && (v.t - v.casal57.guarda.t > 36 || !menoresCom(v, v.casal57.guarda.ex).length)) { delete v.casal57.guarda; if (!v.casal57.par) v.casal57 = undefined; }
  if (!par || !emComum(par.vin.romance?.estagio)) return;
  const rom = par.vin.romance!;
  const x = st(v, par.p.id);
  // O combinado: o que pesa de um lado só é cobrado.
  const peso = pesoDoCombinado57(v);
  if (peso.noPar.length) { par.vin.tensao = clamp(par.vin.tensao + 6); x.injusto = (x.injusto ?? 0) + 1; } else x.injusto = 0;
  if (peso.emVoce.length) v.mente.estresse = clamp(v.mente.estresse + 3);
  if (casaDeHoje57(v) === 'dividido' && x.casa === 'dividido') par.vin.confianca = clamp(par.vin.confianca + 1);
  if (x.casa === 'eu') rom.envolvimento = clamp(rom.envolvimento + 2);
  // O rumo novo da outra pessoa: três anos depois, rende.
  if (x.sonho && v.t - x.sonho.t >= 36) {
    par.p.renda = Math.round(x.sonho.renda * 1.6);
    escrever(v, { texto: `Três anos depois de largar o emprego, ${par.p.nome} vive do que sempre quis fazer, e ganha mais do que antes.`, relevancia: 'biografia', tema: 'amor', tom: 'bom', pessoas: [par.p.id] });
    lembrarCom(v, par.p.id, 'Deu certo, e foi com o seu apoio.', 'apoio', 2);
    x.sonho = { t: Number.MAX_SAFE_INTEGER, renda: x.sonho.renda };
  }
  // A crise: melhorou, é recomeço (a saída ruim é a de `antesDeTerminar57`, um ano depois do aviso).
  if (x.crise && v.t - x.crise.t >= 12 && rom.envolvimento >= 45 && par.vin.tensao < 60) {
    delete x.crise;
    x.recomeco = v.t;
    escrever(v, { texto: `Você e ${par.p.nome} atravessaram a crise. Não é a relação de antes: é outra, com os dois dentro.`, relevancia: 'marco', tema: 'amor', tom: 'bom', pessoas: [par.p.id] });
    lembrarCom(v, par.p.id, 'Atravessaram a crise juntos.', 'apoio', 3);
  }
  // Os casos: um a cada dois anos; nenhum volta em menos de seis; em crise, nenhum.
  if (x.caso && v.t - x.caso.t >= 24) { delete x.caso; par.vin.tensao = clamp(par.vin.tensao + 4); }
  if (x.caso || x.crise || idade(v) < 18) return;
  if (x.proximo === undefined) { x.proximo = ano + 1; return; }
  if (ano < x.proximo) return;
  const ctx = { v, p: par.p, vin: par.vin, x };
  const vistos = (x.vistos ??= {});
  const livres = CASOS_DO_CASAL57.filter(c => (vistos[c.id] === undefined || ano - vistos[c.id] >= 6) && (!c.quando || c.quando(ctx)));
  if (!livres.length) { x.proximo = ano + 1; return; }
  // Primeiro os que nunca vieram; depois, o que veio há mais tempo.
  const nunca = livres.filter(c => vistos[c.id] === undefined);
  const r = rngDe(v.id, 'casal57:caso', v.t);
  const cobranca = livres.find(c => c.id === 'cobranca_do_combinado');
  const escolhido = cobranca ?? (nunca.length ? r.pick(nunca) : [...livres].sort((a, b) => vistos[a.id] - vistos[b.id])[0]);
  x.caso = { id: escolhido.id, t: v.t };
  vistos[escolhido.id] = ano;
  x.proximo = ano + 2;
}

CASAL57.antesDeTerminar = antesDeTerminar57;
CASAL57.parteDoPar = parteDoPar57;
registrarExtra38(['casal57'], dispCasal57 as never, fazerCasal57 as never);
registrarGanchoDoAno39(v => viradaDoCasal57(v));
ESPERAS58.push(v => { const m = casoDoCasal57(v); return m ? { id: `casal:${m.id}:${v.casal57?.caso?.t ?? v.casal57?.guarda?.ex ?? ''}`, titulo: m.titulo, onde: 'Pessoas' } : undefined; });
