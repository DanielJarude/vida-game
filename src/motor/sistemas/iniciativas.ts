/**
 * As outras pessoas também agem.
 *
 *   CONTEXTO (o momento dela e o seu, a relação, a história)
 *   → INICIATIVA dela (pede ajuda, convida, cobra a distância, aparece
 *     quando você está mal, demonstra interesse, pede para conversar)
 *   → PERCEPÇÃO (Pessoas → "Pedem atenção"; a ficha dela)
 *   → REAÇÃO do jogador (responder é escolha; não responder também é)
 *   → CONSEQUÊNCIA na relação (afeto, confiança, atrito, envolvimento)
 *   → MEMÓRIA (a história dos dois; a Linha da Vida, quando importa).
 *
 * Um chamado fica gravado no vínculo (`vin.chamado`) até o jogador reagir
 * ou até o ano seguinte — quando o silêncio vira a resposta. Não é um popup:
 * aparece em Pessoas, com as reações que fazem sentido para ELE.
 *
 * E quando alguém próximo atravessa um aperto (`Pessoa.aperto`), a relação
 * lembra se você esteve por perto: apoiar fica na história; sumir também.
 *
 * Sem energia social, sem obrigação anual: é no máximo uma iniciativa nova
 * por ano, e a convivência continua mantendo quem está perto.
 */

import { CHAMADOS76 } from '../dados76/recados76';
import { temCasa77 } from '../v77/memoria77';
import { variar76 } from '../v76/variar76';
import { montandoDesafio72 } from './ganchosDoAno39';
import { emAnos } from '../texto';
import { procuraComoSeNada, registrarTentativa } from './magoas';
import { rodizio53 } from '../v53/vistos53';
import { registrarAjudaDada, responsaveis } from './origem';
import type { Rng } from '../rng';
import { clamp } from '../rng';
import type { Chamado, Pessoa, TipoChamado, Vida, Vinculo } from '../tipos';
import { textoDaEpoca } from '../eras/base/anacronismos';
import { escrever, idade, idadePessoa, lembrarCom, marcarFato, parceiro, temFato, vinculosVivos, foraDaParceria } from '../nucleo';
import { arquivarChamado16 } from '../v16/celular/mensagens16';
import { abalar } from './abalo';
import { flex, comPreposicao } from '../texto';
import { papelDe, vinculoReal, type Papel } from './vinculos';
import { atraiGenero, podeTerRomance } from './romance';
import { compatibilidade } from './social';
import { mesesProcurando } from './intencao';
import { discutir } from './lacos';
import { rngDe } from '../rng';
import { pesoDaAparenciaPara } from './predisposicao';
import { receber17 } from './cotaDeMensagens';

const ele = (p: Pessoa) => flex(p.genero, 'ele', 'ela', 'elu');
const o = (p: Pessoa) => flex(p.genero, 'o', 'a', 'e');
const afeto = (vin: Vinculo, n: number) => { vin.proximidade = clamp(Math.round(vin.proximidade + n)); };
const confiar = (vin: Vinculo, n: number) => { vin.confianca = clamp(Math.round(vin.confianca + n)); };
const atrito = (vin: Vinculo, n: number) => { vin.tensao = clamp(Math.round(vin.tensao + n)); };

/** Quem importa o bastante para tomar a iniciativa (e para a relação cobrar quando você some). */
function importante(v: Vida, p: Pessoa, vin: Vinculo, papel: Papel): boolean {
  if (p.especie || !p.vivo) return false;
  // Parentesco sem história não toma iniciativa (nem cobra ausência): o mesmo critério de "Pede atenção".
  if (!vinculoReal(v, p, vin)) return false;
  const ip = idadePessoa(v, p);
  if (papel === 'amigo_proximo') return true;
  if (papel === 'amigo') return vin.proximidade >= 48;
  if (papel === 'irmao' || papel === 'genitor' || papel === 'avo') return vin.proximidade >= 42 && ip >= 14;
  if (papel === 'filho' || papel === 'neto') return ip >= 18 && vin.proximidade >= 42;
  return false;
}

const moraJunto = (vin: Vinculo) => vin.convivio.includes('casa');

/* ------------------------------------------------------------ Chamados */

export function temChamado(vin: Vinculo | undefined): vin is Vinculo & { chamado: Chamado } {
  return !!vin?.chamado;
}

/** Os chamados abertos, do mais recente para o mais antigo. */
export function chamadosAbertos(v: Vida): { p: Pessoa; vin: Vinculo; chamado: Chamado }[] {
  return vinculosVivos(v).filter(x => x.vin.chamado).map(x => ({ ...x, chamado: x.vin.chamado! })).sort((a, b) => b.chamado.t - a.chamado.t);
}

/** O rótulo das duas reações possíveis a um chamado (a ficha mostra as duas). */
export function rotulosDoChamado(p: Pessoa, ch: Chamado): { sim: string; nao: string } {
  switch (ch.tipo) {
    case 'pedido_ajuda': return { sim: ch.assunto === 'dinheiro' ? `Ajudar ${p.nome} com o dinheiro` : ch.assunto === 'consultas' ? `Ir com ${p.nome} às consultas` : ch.assunto === 'lugar' ? `Oferecer um canto para ${p.nome}` : `Ajudar ${p.nome}`, nao: 'Dizer que agora não dá' };
    case 'convite': return { sim: 'Aceitar o convite', nao: 'Agradecer e recusar' };
    case 'reclamacao': return { sim: 'Pedir desculpas e marcar de se ver', nao: 'Explicar que a vida anda corrida' };
    case 'apoio': return { sim: `Contar a ${p.nome} como você está de verdade`, nao: 'Agradecer e dizer que está tudo bem' };
    case 'interesse': return { sim: `Corresponder ao interesse de ${p.nome}`, nao: 'Deixar claro, com cuidado, que não' };
    case 'conversa_casal': return { sim: 'Sentar e conversar de verdade', nao: 'Deixar para depois' };
    case 'aproximacao': return { sim: 'Topar', nao: 'Agradecer e deixar para outro dia' };
    case 'distancia_casal': return { sim: 'Conversar sobre o que fazer com a distância', nao: 'Dizer que está bom assim, por enquanto' };
    case 'desculpas': return { sim: 'Aceitar as desculpas', nao: 'Dizer que ainda não dá' };
    case 'cobranca': return { sim: 'Ouvir e conversar de verdade', nao: 'Encerrar o assunto' };
    case 'reaparecer': return { sim: 'Responder e marcar um café', nao: 'Deixar sem resposta' };
  }
}

export interface RespostaChamado { resultado: string; titulo?: string }

/**
 * A reação do jogador. `interesse` aceito não é resolvido aqui (a saída
 * vira romance pelo mesmo caminho de qualquer outro começo: `interacoes`).
 */
export function responderChamado(v: Vida, r: Rng, p: Pessoa, vin: Vinculo, sim: boolean): RespostaChamado {
  const ch = vin.chamado!;
  const x = responderChamadoDe(v, r, p, vin, sim);
  // VIDA 16: o chamado respondido fica na conversa com a pessoa (o que ela disse, o que você fez, no que deu).
  arquivarChamado16(v, p.id, ch, { sim, texto: x.resultado });
  return x;
}

function responderChamadoDe(v: Vida, _r: Rng, p: Pessoa, vin: Vinculo, sim: boolean): RespostaChamado {
  const ch = vin.chamado!;
  vin.chamado = undefined;
  vin.tUltimoContato = v.t;
  // Responder que sim a quem procurou é gesto correspondido: é o que deixa uma amizade aprofundar (`social`).
  if (sim && !vin.parentesco && ch.tipo !== 'interesse' && ch.tipo !== 'conversa_casal' && ch.tipo !== 'distancia_casal') vin.aproximacao = v.t;
  const tituloP = p.nome;
  switch (ch.tipo) {
    case 'pedido_ajuda': {
      if (!sim) {
        afeto(vin, -3); confiar(vin, -2);
        return { resultado: `${p.nome} disse que entendia. Talvez entenda mesmo.`, titulo: tituloP };
      }
      afeto(vin, 8); confiar(vin, 9); atrito(vin, -8);
      if (ch.assunto === 'dinheiro') {
        // Quando é a casa de onde você veio, a ajuda segura a casa de lá (a reserva da família): `origem`.
        const valor = Math.min(Math.max(0, v.financas.conta), responsaveis(v).some(x => x.p.id === p.id) ? 1500 : 800);
        v.financas.conta -= valor;
        registrarAjudaDada(v, p, valor);
        if (p.aperto?.tipo === 'dinheiro') p.aperto.resolvido = v.t;
      }
      if (ch.assunto === 'consultas') { p.saude = clamp(p.saude + 3); v.mente.estresse = clamp(v.mente.estresse + 3); }
      if (p.aperto && (p.aperto.tipo === 'desemprego' || p.aperto.tipo === 'separacao' || p.aperto.tipo === 'fase')) p.aperto.t -= 6;
      lembrarCom(v, p.id, `Pediu ajuda ${textoAssunto(ch)}, e você foi.`, 'apoio', 2);
      return { resultado: `${ch.assunto === 'dinheiro' ? 'Você mandou o que dava.' : ch.assunto === 'consultas' ? `Sala de espera, exames, a volta de ônibus. ${p.nome} segurou seu braço o caminho todo.` : ch.assunto === 'lugar' ? `${p.nome} ficou umas semanas no sofá. Ajudou a pôr a cabeça no lugar.` : `Você ajudou como pôde: telefonemas, um currículo revisado, uma indicação.`} ${p.nome} não esqueceu.`, titulo: tituloP };
    }
    case 'convite': {
      if (!sim) { afeto(vin, -2); return { resultado: `${p.nome} disse "fica para a próxima".`, titulo: tituloP }; }
      afeto(vin, 7); confiar(vin, 2);
      abalar(v, `${ch.assunto ?? 'o programa'} com ${p.nome}`, 3, -3);
      lembrarCom(v, p.id, `${cap(ch.assunto ?? 'um programa')} juntos, a convite ${flex(p.genero, 'dele', 'dela', 'delu')}.`, 'amizade', 1);
      return { resultado: `Foi bom ter ido. ${cap(ch.assunto ?? 'o programa')} com ${p.nome} rendeu risada para o ano inteiro.`, titulo: tituloP };
    }
    case 'reclamacao': {
      if (!sim) { afeto(vin, 1); atrito(vin, 4); return { resultado: `${p.nome} respondeu "todo mundo anda corrido". Ficou um pouco no ar.`, titulo: tituloP }; }
      afeto(vin, 9); atrito(vin, -12); confiar(vin, 3);
      lembrarCom(v, p.id, 'Cobrou a distância; vocês voltaram a se ver.', 'reconciliacao', 1);
      return { resultado: `Marcaram e foram. Em meia hora, parecia que não tinha passado tempo nenhum.`, titulo: tituloP };
    }
    case 'apoio': {
      if (!sim) { afeto(vin, 1); return { resultado: `${p.nome} disse que está por perto, se precisar.`, titulo: tituloP }; }
      abalar(v, `conversar com ${p.nome}`, 3, -5);
      afeto(vin, 5); confiar(vin, 6);
      lembrarCom(v, p.id, 'Você deixou que cuidasse de você.', 'apoio', 2);
      return { resultado: `Você contou o que não vinha contando. ${p.nome} ouviu sem pressa, e ficou.`, titulo: tituloP };
    }
    case 'interesse': {
      // O sim é tratado em `interacoes` (começar a sair). Aqui, só o não.
      v.fatos[`recusa_romance_${p.id}`] = v.t;
      if (vin.romance?.estagio === 'interesse') vin.romance = undefined;
      atrito(vin, 5); afeto(vin, -4);
      return { resultado: `${p.nome} disse que tudo bem, e que preferia ter sabido logo. Nos dias seguintes, um pouco sem jeito; depois, passou.`, titulo: tituloP };
    }
    case 'aproximacao': {
      if (!sim) { afeto(vin, -2); return { resultado: `${p.nome} disse "outro dia, então". Talvez não chame de novo tão cedo.`, titulo: tituloP }; }
      afeto(vin, 9); confiar(vin, 4);
      vin.aproximacao = v.t;
      lembrarCom(v, p.id, `${cap(ch.assunto ?? 'um café')}, a convite ${flex(p.genero, 'dele', 'dela', 'delu')}: a conversa foi além do de sempre.`, 'amizade', 1);
      return { resultado: `Foi. A conversa saiu do assunto de sempre — e ${p.nome} parecia contente de você ter vindo.`, titulo: tituloP };
    }
    case 'distancia_casal': {
      const rom = vin.romance;
      if (!sim) { if (rom) rom.envolvimento = clamp(rom.envolvimento - 5); return { resultado: `${p.nome} disse "tá". A distância continuou do mesmo tamanho.`, titulo: tituloP }; }
      if (rom) rom.envolvimento = clamp(rom.envolvimento + 4);
      atrito(vin, -6);
      return { resultado: 'Vocês sentaram (cada um numa tela) para falar do que fazer.', titulo: tituloP };
    }
    case 'desculpas': {
      // A pessoa veio pedir desculpas pela briga que foi dela. Aceitar fecha o conflito (e, depois de uma ruptura, reabre a porta).
      // REWORK 10.5 · REL-07: a tentativa fica na memória da mágoa (de quem, e como terminou).
      registrarTentativa(vin, v.t, 'outro', sim ? 'aceita' : 'recusada');
      if (!sim) { atrito(vin, 4); v.fatos[`desculpas_recusou_${p.id}`] = v.t; return { resultado: `${p.nome} disse que entendia, e que a porta fica aberta.`, titulo: tituloP }; }
      atrito(vin, -26); confiar(vin, 4); afeto(vin, 5);
      vin.conflito = undefined;
      vin.reconciliacao = v.t;
      if (vin.estagio === 'ex_amigo') vin.estagio = 'afastado';
      lembrarCom(v, p.id, `${p.nome} pediu desculpas, e você aceitou.`, 'reconciliacao', 2);
      return { resultado: `Vocês se abraçaram meio sem jeito. Ficou leve — mais do que antes da briga.`, titulo: tituloP };
    }
    case 'cobranca': {
      // A pessoa traz a briga: ouvir pode resolver; encerrar o assunto deixa a ferida aberta.
      if (!sim && vin.magoa) registrarTentativa(vin, v.t, 'outro', 'recusada');
      if (!sim) { atrito(vin, 10); afeto(vin, -4); vin.conflito = { t: v.t, assunto: ch.assunto ?? 'o que ficou', gravidade: 2, quem: 'outro' }; lembrarCom(v, p.id, `Quis falar sobre ${ch.assunto ?? 'o que ficou'}; você encerrou o assunto.`, 'conflito', 1); return { resultado: `${p.nome} ficou em silêncio. Depois, mandou um "tá bom" seco.`, titulo: tituloP }; }
      const d = discutir(v, rngDe(v.id, 'cobranca', p.id, v.t), p, vin, 2, ch.assunto ?? 'o que ficou');
      return { resultado: d === 'resolveu' ? `Foi difícil de ouvir, e você ouviu. No fim, ${p.nome} disse que fazia tempo que precisava ter dito.` : d === 'desconforto' ? 'Cada um disse a sua parte. Não ficou resolvido, mas ficou dito.' : d === 'ruptura' ? `A conversa virou briga e terminou com uma porta batendo. ${p.nome} disse que não dá mais.` : `A conversa virou briga. Cada um saiu com a sua razão.`, titulo: tituloP };
    }
    case 'reaparecer': {
      if (!sim) { v.fatos[`reaparecer_nao_${p.id}`] = v.t; return { resultado: `A mensagem ficou ali, sem resposta. ${p.nome} não insistiu.`, titulo: tituloP }; }
      atrito(vin, -20); afeto(vin, 10); confiar(vin, 3);
      vin.reconciliacao = v.t;
      vin.conflito = undefined;
      if (vin.estagio === 'ex_amigo') vin.estagio = 'afastado';
      const anos = vin.ruptura ? Math.round((v.t - vin.ruptura.t) / 12) : undefined;
      lembrarCom(v, p.id, anos ? `${p.nome} reapareceu depois de ${anos} anos — e vocês tomaram um café.` : `${p.nome} reapareceu, e vocês tomaram um café.`, 'reconciliacao', 2);
      return { resultado: `O café durou três horas. Ninguém falou da briga até o fim — e, quando falaram, já não doía igual.`, titulo: tituloP };
    }
    case 'conversa_casal': {
      const rom = vin.romance;
      if (!sim) {
        if (rom) rom.envolvimento = clamp(rom.envolvimento - 6);
        atrito(vin, 6);
        return { resultado: `${p.nome} disse "tá bom" num tom que não era de tá bom.`, titulo: tituloP };
      }
      if (rom) rom.envolvimento = clamp(rom.envolvimento + 9);
      atrito(vin, -15); confiar(vin, 4);
      lembrarCom(v, p.id, 'Uma conversa séria sobre vocês, na hora certa.', 'reconciliacao', 2);
      return { resultado: `Foi uma conversa longa, com coisas difíceis de dizer e de ouvir. No fim, vocês estavam do mesmo lado da mesa.`, titulo: tituloP };
    }
  }
}

function textoAssunto(ch: Chamado): string {
  return ch.assunto === 'dinheiro' ? 'com dinheiro' : ch.assunto === 'consultas' ? 'com as consultas' : ch.assunto === 'lugar' ? 'um lugar para ficar' : ch.assunto === 'emprego' ? 'para arrumar trabalho' : 'num momento difícil';
}

/* ------------------------------------------------------------ O ano */

/**
 * Chamados do ano anterior que ficaram sem resposta: o silêncio responde.
 * Depois, o que ficou dos apertos das pessoas próximas. Por fim, no máximo
 * uma iniciativa nova (e, quando você atravessa um momento difícil, alguém
 * pode aparecer sem ser chamado).
 */
export function processarIniciativas(v: Vida, r: Rng): void {
  if (idade(v) < 10 || v.justica?.prisao) { expirarChamados(v); return; }
  expirarChamados(v);
  lembrarApertos(v);
  apoioEspontaneo(v, r);
  novaIniciativa(v, r);
}

function expirarChamados(v: Vida): void {
  for (const { p, vin } of vinculosVivos(v)) {
    const ch = vin.chamado;
    if (!ch || ch.t >= v.t) continue;
    vin.chamado = undefined;
    // VIDA 16: o chamado sem resposta fica no histórico das Mensagens.
    arquivarChamado16(v, p.id, ch);
    switch (ch.tipo) {
      case 'pedido_ajuda':
        afeto(vin, -8); confiar(vin, -8);
        lembrarCom(v, p.id, `Pediu ajuda ${textoAssunto(ch)}, e a resposta não veio.`, 'distancia', 2, ch.t);
        break;
      case 'convite': afeto(vin, -3); break;
      case 'reclamacao': afeto(vin, -6); atrito(vin, 8); lembrarCom(v, p.id, 'Cobrou a distância; ficou sem resposta.', 'distancia', 1, ch.t); break;
      case 'conversa_casal': if (vin.romance) vin.romance.envolvimento = clamp(vin.romance.envolvimento - 10); atrito(vin, 10); lembrarCom(v, p.id, 'Pediu para conversar sobre vocês; a conversa não aconteceu.', 'conflito', 1, ch.t); break;
      case 'interesse': if (vin.romance?.estagio === 'interesse' && vin.romance.tEstagio <= ch.t) vin.romance = undefined; break;
      case 'apoio': break;
      // O convite de um colega que ficou sem resposta: nada quebra — a chance só passa.
      case 'aproximacao': afeto(vin, -1); break;
      case 'distancia_casal': if (vin.romance) vin.romance.envolvimento = clamp(vin.romance.envolvimento - 7); atrito(vin, 6); lembrarCom(v, p.id, 'Pediu para falar da distância; a conversa não aconteceu.', 'distancia', 1, ch.t); break;
      // As desculpas sem resposta e a cobrança ignorada pesam; quem reapareceu e não teve resposta, some de novo.
      case 'desculpas': atrito(vin, 3); break;
      case 'cobranca': atrito(vin, 8); afeto(vin, -4); lembrarCom(v, p.id, `Quis falar sobre ${ch.assunto ?? 'o que ficou'}, e a conversa não veio.`, 'conflito', 1, ch.t); break;
      case 'reaparecer': v.fatos[`reaparecer_nao_${p.id}`] = v.t; break;
    }
  }
}

/**
 * O aperto de alguém próximo, um ano depois: você esteve por perto? Apoiar
 * fica na história (e a confiança dura); sumir também — e custa mais quando
 * a relação era funda e vocês não conviviam (a ausência foi escolha).
 */
function lembrarApertos(v: Vida): void {
  for (const { p, vin } of vinculosVivos(v)) {
    const ap = p.aperto;
    if (!ap || v.t - ap.t < 12) continue;
    // Lembrado, o aperto que já se resolveu pode sair da vida da pessoa.
    if (ap.resolvido !== undefined) p.aperto = undefined;
    const chave = `aperto_visto_${p.id}_${ap.t}`;
    if (v.fatos[chave] !== undefined) continue;
    const papel = papelDe(p, vin);
    if (!importante(v, p, vin, papel)) continue;
    v.fatos[chave] = v.t;
    const apoiou = vin.historia.some(h => h.tipo === 'apoio' && h.t >= ap.t - 1);
    if (apoiou) { confiar(vin, 4); continue; }
    const perto = vin.convivio.length > 0;
    const contato = vin.tUltimoContato >= ap.t && !perto;
    const peso = papel === 'amigo_proximo' ? 1.3 : papel === 'genitor' || papel === 'irmao' ? 1 : 0.8;
    const quando = { desemprego: 'perdeu o emprego', separacao: 'se separou', doenca: 'adoeceu', luto: 'perdeu alguém', dinheiro: 'passou aperto de dinheiro', fase: 'atravessou uma fase difícil' }[ap.tipo];
    if (perto) {
      afeto(vin, -3 * peso);
      lembrarCom(v, p.id, `Quando ${quando}, você estava por perto, mas não disse nada.`, 'distancia', 1, ap.t);
    } else if (contato) {
      afeto(vin, -2 * peso);
    } else {
      afeto(vin, -7 * peso); confiar(vin, -8 * peso);
      lembrarCom(v, p.id, `Quando ${quando}, você não apareceu.`, 'distancia', 2, ap.t);
      if (papel === 'amigo_proximo' && vin.proximidade < 55) escrever(v, { texto: `${p.nome} ${quando} e você não esteve por perto. Algo entre vocês não voltou a ser igual.`, relevancia: 'biografia', tema: 'amizade', tom: 'ruim', pessoas: [p.id] });
    }
  }
}

/** Você atravessa um momento difícil: quem está perto de verdade pode aparecer sem ser chamado. */
function momentoDificil(v: Vida): string | undefined {
  const luto = v.luto.find(l => l.peso >= 25 && v.t - l.t <= 12);
  if (luto) return 'luto';
  if (v.corpo.condicoes.some(c => c.gravidade >= 2 && c.tDiagnostico !== undefined && v.t - c.tDiagnostico <= 12)) return 'doenca';
  // Desemprego é procurar e não achar — não a escolha de viver do que juntou (`intencao`).
  if (mesesProcurando(v) >= 12) return 'desemprego';
  if (v.mente.felicidade < 40) return 'fase';
  return undefined;
}

function apoioEspontaneo(v: Vida, r: Rng): void {
  const motivo = momentoDificil(v);
  if (!motivo) return;
  const chave = `apoio_recebido_${Math.floor(v.t / 12)}`;
  if (temFato(v, chave) || (v.fatos['apoio_recebido_t'] !== undefined && v.t - v.fatos['apoio_recebido_t'] < 48)) return;
  const candidatos = vinculosVivos(v).filter(({ p, vin }) => {
    const papel = papelDe(p, vin);
    return !vin.chamado && (papel === 'parceiro' || importante(v, p, vin, papel)) && idadePessoa(v, p) >= 14 && vin.tensao < 45 && procuraComoSeNada(v, vin);
  });
  const quem = r.weighted(candidatos, ({ p, vin }) => (vin.proximidade / 30) * (1 + p.temperamento.afabilidade * 0.6));
  if (!quem || !r.chance(0.45 + quem.p.temperamento.afabilidade * 0.15)) return;
  const { p, vin } = quem;
  marcarFato(v, chave);
  v.fatos['apoio_recebido_t'] = v.t;
  // O apoio acontece — a pessoa não pede licença para aparecer. Amortece, não apaga.
  abalar(v, `${p.nome} por perto`, 3, -4);
  afeto(vin, 4); confiar(vin, 3);
  // VIDA 55: a visita não é sempre a mesma frase.
  const n55 = v.fatos['apoio55_n'] ?? 0;
  v.fatos['apoio55_n'] = n55 + 1;
  const base76 = motivo === 'luto' ? [`${p.nome} apareceu com comida, ficou, e voltou nos dias seguintes.`, `${p.nome} cuidou dos papéis do enterro para você não precisar pensar nisso.`, `${p.nome} não disse nada que prestasse, e ficou sentad${o(p)} do seu lado até tarde.`][montandoDesafio72() ? n55 % 3 : 0]
    : motivo === 'doenca' ? `Quando veio o diagnóstico, ${p.nome} foi a primeira pessoa a aparecer — e se ofereceu para ir junto às consultas.`
      : motivo === 'desemprego' ? `${p.nome} mandou vaga, revisou currículo, pagou um almoço sem dizer que era por isso.`
        : [`${p.nome} percebeu que você não andava bem e apareceu, sem ser chamad${o(p)}.`, `${p.nome} tirou você de casa num domingo em que você não ia sair.`, `${p.nome} perguntou como você estava e esperou a resposta de verdade.`, `${p.nome} passou a ligar toda quarta, "só para saber".`][montandoDesafio72() ? n55 % 4 : 0];
  const texto = montandoDesafio72() ? base76 : variar76(v, 'chamado', CHAMADOS76, base76, p);
  lembrarCom(v, p.id, 'Apareceu quando você precisava.', 'apoio', 2);
  escrever(v, { texto, relevancia: 'biografia', tema: papelDe(p, vin) === 'amigo_proximo' || papelDe(p, vin) === 'amigo' ? 'amizade' : papelDe(p, vin) === 'parceiro' ? 'amor' : 'familia', tom: 'bom', pessoas: [p.id] });
  // VIDA 17: o apoio acontece de todo jeito; a mensagem só chega se houver cota no ano.
  // VIDA 21: o motivo vai junto (o "Pede atenção" diz por que a pessoa apareceu, não um "você não anda bem" genérico).
  if (receber17(v, 'alta') !== undefined) vin.chamado = { tipo: 'apoio', t: v.t, texto, assunto: motivo };
}

interface Candidato { p: Pessoa; vin: Vinculo; tipo: TipoChamado; peso: number; texto: string; assunto?: string }

function novaIniciativa(v: Vida, r: Rng): void {
  const eu = idade(v);
  const lista: Candidato[] = [];
  const par = parceiro(v);
  const solteiro = !par && !vinculosVivos(v).some(x => x.vin.romance && !foraDaParceria(x.vin.romance) && (x.vin.romance.estagio === 'saindo' || x.vin.romance.pediuTempo !== undefined));
  for (const { p, vin } of vinculosVivos(v)) {
    if (p.especie || vin.chamado || !p.nome) continue;
    const papel = papelDe(p, vin);
    const ip = idadePessoa(v, p);
    const semContato = (v.t - vin.tUltimoContato) / 12;
    const ultimo = v.fatos[`chamado_${p.id}`];
    if (ultimo !== undefined && v.t - ultimo < 24) continue;
    // Quem tomou distância não é procurado (a escolha foi respeitada, por enquanto).
    if (vin.distancia !== undefined && v.t - vin.distancia < 60 && papel !== 'parceiro') continue;
    // Relações 2.0 — o outro lado também age sobre o conflito (só a partir dos estados novos: o conflito, a ruptura).
    const conf = vin.conflito;
    if (conf && v.t - conf.t <= 36 && eu >= 12 && ip >= 12) {
      const t = p.temperamento;
      // Quem começou a briga e tem bom gênio pede desculpas; quem foi ferido e é franco volta ao assunto.
      if (conf.quem === 'outro' && t.afabilidade > -0.1 && v.fatos[`desculpas_recusou_${p.id}`] === undefined) { lista.push({ p, vin, tipo: 'desculpas', peso: 1.4 + t.afabilidade, texto: `${p.nome} procurou você para pedir desculpas pela briga sobre ${conf.assunto}.` }); continue; }
      if (conf.quem === 'eu' && vin.proximidade >= 30 && t.estabilidade > -0.4) { lista.push({ p, vin, tipo: 'cobranca', peso: 0.9 + Math.max(0, t.extroversao) * 0.5, texto: `${p.nome} disse que precisa falar sobre ${conf.assunto}.`, assunto: conf.assunto }); continue; }
    }
    // REWORK 10.5 · REL-07: a briga que esfriou no clima mas não na memória. Quem está magoado não aparece com conversa
    // de sempre: tenta resolver (se tem jeito para isso e ainda gosta) — ou fica em silêncio.
    const m = vin.magoa;
    if (m && m.ressentimento >= 25 && !conf && !vin.ruptura && eu >= 12 && ip >= 12) {
      const t = p.temperamento;
      const ultima = m.tentativas?.[m.tentativas.length - 1];
      const podeTentar = !ultima || v.t - ultima.t >= 24;
      if (podeTentar && m.quem === 'outro' && t.afabilidade > 0 && v.fatos[`desculpas_recusou_${p.id}`] === undefined) { lista.push({ p, vin, tipo: 'desculpas', peso: 0.8 + t.afabilidade, texto: `${p.nome} procurou você: disse que ainda pensa ${comPreposicao('em', m.motivo)} e que queria pedir desculpas direito.` }); continue; }
      if (podeTentar && m.quem === 'eu' && vin.proximidade >= 35 && t.estabilidade > -0.2) { lista.push({ p, vin, tipo: 'cobranca', peso: 0.7, texto: `${p.nome} disse que ${m.motivo} ainda não desceu — e que quer conversar sobre isso.`, assunto: m.motivo }); continue; }
      continue;
    }
    // Rompidos, bloqueados ou em conflito sem nada a dizer sobre ele: nada de "sumiu, hein?".
    if (!procuraComoSeNada(v, vin) && !(vin.estagio === 'ex_amigo' && vin.ruptura)) continue;
    // O ex-amigo que reaparece anos depois da ruptura (uma mensagem, um "lembrei de você").
    if (vin.estagio === 'ex_amigo' && vin.ruptura && v.t - vin.ruptura.t >= 60 && v.fatos[`reaparecer_nao_${p.id}`] === undefined && eu >= 16) {
      lista.push({ p, vin, tipo: 'reaparecer', peso: 0.5 + Math.max(0, p.temperamento.afabilidade) * 0.6, texto: `${p.nome} mandou mensagem depois de ${emAnos(Math.round((v.t - vin.ruptura.t) / 12))} sem se falarem: "lembrei de você hoje".` });
      continue;
    }
    // O casal em cidades diferentes: alguém pergunta o que fazer com isso.
    if (papel === 'parceiro' && vin.romance && !moraJunto(vin) && p.municipioId !== v.moradia.municipioId && v.t - vin.romance.tEstagio >= 12) {
      lista.push({ p, vin, tipo: 'distancia_casal', peso: 2.2, texto: `${p.nome} perguntou até quando vai ser assim, cada um numa cidade.` });
      continue;
    }
    // O casal: quem está insatisfeito pede para conversar (antes de desistir).
    if (papel === 'parceiro' && vin.romance && (vin.romance.envolvimento < 46 || vin.tensao >= 45)) {
      lista.push({ p, vin, tipo: 'conversa_casal', peso: 3, texto: `${p.nome} disse que precisa conversar sobre vocês.` });
      continue;
    }
    if (!importante(v, p, vin, papel)) {
      // Interesse romântico: alguém do convívio pode tomar a frente.
      const daFormacao = !!vin.formacao && vin.formacao.papel !== 'colega';
      if (solteiro && eu >= 15 && ip >= 15 && (papel === 'amigo' || papel === 'colega' || papel === 'conhecido') && vin.convivio.length > 0 && !vin.romance && !daFormacao
        && v.eu.atracao && atraiGenero(v.eu.atracao, p.genero) && atraiGenero(p.atracao, v.eu.genero) && !p.parceiroId && podeTerRomance(v, p, vin)
        && v.fatos[`recusa_romance_${p.id}`] === undefined) {
        const comp = compatibilidade(v, p);
        // REWORK 9.7 · ATR-02: a aparência pesa pelo gosto de quem olha (`pesoDaAparenciaPara`), como em todo o romance —
        // antes, sem o gosto: 4,5× mais interesse para a aparência 85 do que para a 25, e peso negativo abaixo de 10.
        if (comp > 0.1) lista.push({ p, vin, tipo: 'interesse', peso: Math.max(0.05, 0.35 + comp * 0.6 + (v.corpo.aparencia - 55) / 200 * pesoDaAparenciaPara(p.id)), texto: `${p.nome} anda procurando você mais do que o normal — e deixou claro que está interessad${o(p)}.` });
      }
      // Um colega que gosta de você dá o primeiro passo (um café, ficar depois do treino). Não é amizade ainda: é a chance.
      const gestoRecente = vin.aproximacao !== undefined && v.t - vin.aproximacao <= 24;
      if (eu >= 15 && ip >= 15 && (papel === 'colega' || papel === 'conhecido') && vin.convivio.length > 0 && !vin.romance && !gestoRecente && !daFormacao && vin.proximidade >= 30) {
        const comp = compatibilidade(v, p);
        if (comp > 0.15) {
          const onde = vin.convivio.includes('trabalho') ? r.pick(['almoçar junto', 'um café depois do trabalho', 'uma cerveja na sexta, depois do trabalho'])
            : vin.convivio.includes('faculdade') ? r.pick(['estudar junto para a prova', 'um bar depois da aula'])
              : vin.convivio.includes('escola') ? r.pick(['fazer o trabalho junto', 'ir para a casa dele depois da aula'.replace('dele', flex(p.genero, 'dele', 'dela', 'delu'))])
                : r.pick(['ficar para conversar depois da atividade', 'um lanche depois do encontro']);
          lista.push({ p, vin, tipo: 'aproximacao', peso: 0.3 + comp * 0.7 + Math.max(0, p.temperamento.extroversao) * 0.3, texto: `${p.nome} chamou você para ${onde}.`, assunto: onde });
        }
      }
      continue;
    }
    // Pedido de ajuda: quem está num aperto recente e confia em você.
    const ap = p.aperto;
    if (ap && !ap.resolvido && v.t - ap.t <= 12 && eu >= 16 && ap.tipo !== 'luto' && !moraJunto(vin) && vin.confianca >= 40) {
      const assunto = ap.tipo === 'dinheiro' ? 'dinheiro' : ap.tipo === 'desemprego' ? 'emprego' : ap.tipo === 'separacao' ? (temCasa77(v, { ...p, parceiroId: undefined }) ? 'fase' : 'lugar') : ap.tipo === 'doenca' ? 'consultas' : 'fase';
      const texto = assunto === 'dinheiro' ? `${p.nome} pediu ajuda com dinheiro, com vergonha de pedir.`
        : assunto === 'emprego' ? `${p.nome} perdeu o emprego e pediu ajuda: uma indicação, um currículo revisado, qualquer coisa.`
          : assunto === 'lugar' ? `${p.nome} está se separando e perguntou se pode ficar uns dias na sua casa.`
            : assunto === 'consultas' ? `${p.nome} pediu companhia nas consultas.`
              : `${p.nome} ligou numa noite ruim e pediu para você ir até lá.`;
      lista.push({ p, vin, tipo: 'pedido_ajuda', peso: 2.2, texto, assunto });
      continue;
    }
    // Pai ou mãe envelhecendo: pede companhia no médico.
    if (papel === 'genitor' && ip >= 68 && p.saude < 58 && eu >= 20 && !moraJunto(vin)) {
      lista.push({ p, vin, tipo: 'pedido_ajuda', peso: 1.6, texto: `${p.nome} pediu para você ir junto às consultas: a saúde anda pedindo cuidado.`, assunto: 'consultas' });
      continue;
    }
    // A distância cobrada: quem gosta de você e não te vê há anos.
    if (semContato >= 2 && vin.proximidade >= 40 && !moraJunto(vin) && vin.convivio.length === 0 && eu >= 14) {
      const texto = rodizio53(v, `sumiu_${papel === 'genitor' ? 'g' : papel === 'irmao' ? 'i' : 'a'}`, papel === 'genitor' ? SUMIU_PAIS53 : papel === 'irmao' ? SUMIU_IRMAO53 : SUMIU_AMIGO53)(p.nome);
      lista.push({ p, vin, tipo: 'reclamacao', peso: 1.2, texto });
      continue;
    }
    // Convite: amigo por perto chama para alguma coisa.
    if ((papel === 'amigo' || papel === 'amigo_proximo') && eu >= 14 && ip >= 14 && p.municipioId === v.moradia.municipioId) {
      const assunto = r.pick(eu < 18 ? ['a festa de aniversário', 'o show no fim de semana', 'um dia de praia ou cachoeira'] : ['uma viagem curta de fim de semana', 'o aniversário', 'um show', 'um almoço com a turma antiga']);
      lista.push({ p, vin, tipo: 'convite', peso: 0.5 + Math.max(0, p.temperamento.extroversao) * 0.6, texto: `${p.nome} chamou você para ${assunto}.`, assunto });
    }
  }
  if (!lista.length) return;
  // Nem todo ano alguém toma a iniciativa: o mais comum é a vida seguir.
  const peso = lista.reduce((s, x) => s + x.peso, 0);
  if (!r.chance(Math.min(0.6, 0.18 + peso * 0.08))) return;
  const x = r.weighted(lista, c => c.peso);
  if (!x) return;
  // VIDA 17: o chamado é uma mensagem recebida — só chega se houver cota no ano (4 no total, todas as fontes).
  if (receber17(v, x.tipo === 'pedido_ajuda' || x.tipo === 'conversa_casal' ? 'alta' : 'normal') === undefined) return;
  // VIDA 76: o mesmo pedido, dito de um jeito que ainda não se leu neste aparelho.
  if (!montandoDesafio72()) x.texto = variar76(v, 'chamado', CHAMADOS76, x.texto, x.p);
  x.vin.chamado = { tipo: x.tipo, t: v.t, texto: textoDaEpoca(v, x.texto), assunto: x.assunto };
  v.fatos[`chamado_${x.p.id}`] = v.t;
  if (x.tipo === 'interesse') x.vin.romance = { estagio: 'interesse', tEstagio: v.t, envolvimento: 58 };
  // Pedidos de ajuda entram na Linha da Vida como textura (o que se fez com eles é que marca).
  const papel = papelDe(x.p, x.vin);
  const familia = papel === 'genitor' || papel === 'irmao' || papel === 'filho' || papel === 'avo';
  escrever(v, { texto: x.texto, relevancia: familia && (x.tipo === 'pedido_ajuda' || x.tipo === 'reclamacao') || x.tipo === 'conversa_casal' ? 'biografia' : 'cotidiano', tema: x.tipo === 'interesse' || x.tipo === 'conversa_casal' ? 'amor' : papelDe(x.p, x.vin) === 'amigo' || papelDe(x.p, x.vin) === 'amigo_proximo' ? 'amizade' : 'familia', pessoas: [x.p.id] });
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
void ele;

/** VIDA 53: a mesma cobrança dita de jeitos diferentes (a pessoa é a mesma; as palavras, não). */
const SUMIU_PAIS53: ((n: string) => string)[] = [
  n => `${n} reclamou que você quase não aparece.`,
  n => `${n} ligou só para dizer que fez a comida que você gosta, "caso você apareça".`,
  n => `${n} comentou com alguém da família que não sabe mais da sua vida — e a notícia chegou até você.`,
  n => `${n} mandou uma foto antiga sua, sem legenda. Era um recado.`
];
const SUMIU_IRMAO53: ((n: string) => string)[] = [
  n => `${n} mandou mensagem: "a gente só se vê em enterro e casamento?"`,
  n => `${n} mandou: "lembra que você tem irmão?" Com emoji, mas era sério.`,
  n => `${n} contou uma novidade grande no grupo da família antes de contar para você.`,
  n => `${n} perguntou se você vai aparecer no próximo aniversário ou se é para mandar foto do bolo.`
];
const SUMIU_AMIGO53: ((n: string) => string)[] = [
  n => `${n} mandou mensagem: "sumiu, hein?"`,
  n => `${n} marcou você numa foto de anos atrás: "saudade dessa época".`,
  n => `${n} mandou áudio de quatro minutos contando tudo o que você perdeu desde a última vez.`,
  n => `${n} perguntou se você ainda mora no mesmo lugar. Fazia tanto tempo que precisou perguntar.`
];
