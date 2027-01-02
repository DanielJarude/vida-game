/**
 * VIDA 64 · A FILA ÚNICA DO "AGORA". O Hoje tinha quatro filas sem ranking (a carreira, Pessoas, o celular, a Semana),
 * cada uma com o seu "próximo passo". Esta é uma só: tudo o que pede o jogador, de todas as áreas, ordenado por urgência
 * (prazo, dinheiro, gente esperando), no máximo três itens no alto, cada um resolvido ali ou a um toque da decisão.
 * Só leitura do estado: nenhum item inventa número. O passado (mortes, notícias) nunca entra aqui: vai para o resumo do ano.
 */
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { anoDe, MESES, mesDe } from '../../motor/tempo';
import { ofForno71, ofTurma71, pedeCasas71, portaAtelie71 } from '../../motor/sistemas/portas71';
import { esperas58 } from '../../motor/sistemas/ganchos58';
import { oportunidadesAbertas } from '../../motor/sistemas/mercados';
import { seguranca } from '../../motor/sistemas/dinheiro';
import { meioDaVida, NOME_DO_APARELHO } from '../eras/epoca';
import { selosDoCelular64 } from './seloCelular64';
import { esperando66, type Esperando66 } from '../v66/telas/esperando66';
import { agendaDaSemana } from '../../motor/sistemas/agenda';
import { sinaisSociais } from '../leitura';
import { textoDaEpoca } from '../../motor/eras/base/anacronismos';
import { provaDoAno64 } from '../../motor/v64/enem64';
import { ativos54, empresario54De } from '../../motor/v54/empresario/empresario54';
import { fora71, podeIntercambio71 } from '../../motor/sistemas/fora71';
import { portaIntercambio71, portaJovem71 } from '../../motor/sistemas/portas71';
import { estrada70 } from '../../motor/sistemas/estrada70';
import { leituraDaSeguranca } from '../leituraMaterial';
import { dinheiroCurto } from '../apresentar';

export type DestinoFila64 =
  | { tipo: 'ir'; aba: string }
  | { tipo: 'pessoa'; id: string }
  | { tipo: 'convite'; id: string }
  | { tipo: 'acao'; acao: Acao; rotulo: string }
  | { tipo: 'celular' }
  /** O que já se responde ali mesmo, com os botões de sempre (a crise do negócio, o caso do casal, o pedido do filho). */
  | { tipo: 'inline'; qual: 'crise' | 'casal' | 'familia' | 'berco' }
  /** VIDA 66: a mensagem de alguém, com a frase e os botões de resposta. */
  | { tipo: 'mensagem'; x: Esperando66 };

export interface ItemFila64 {
  id: string;
  /** De que área vem (o rótulo pequeno do cartão). */
  area: string;
  titulo: string;
  detalhe?: string;
  /** Até quando (texto curto), quando tem prazo. */
  prazo?: string;
  /** Quanto mais alto, mais urgente. */
  peso: number;
  destino: DestinoFila64;
  tom?: 'alerta' | 'ruim' | 'bom';
}

/** Um conflito entre compromissos obrigatórios (o trabalho em cima da aula), não uma atividade que perde uma vez. */
export const conflitoObrigatorio = (v: Vida) => !!(v.educacao.basica || v.educacao.matricula) && !!v.trabalho.atual && agendaDaSemana(v).conflitos.some(c => c.tipo === 'sobreposicao' && (c.perde === 'escola' || c.perde === 'curso') && (c.ocupa ?? '').startsWith('trabalho'));

/** O que a mesa de uma carreira (esporte, arte, agência, clube) tem esperando: o que não tem tela própria no Hoje. */
export function mesaDaCarreira64(v: Vida): { n: number; frases: string[]; prejuizo?: number } {
  const frases: string[] = [];
  let n = 0;
  const m42 = v.c42?.mesa.length ?? 0;
  if (m42) { n += m42; frases.push(`${m42} ${m42 === 1 ? 'assunto' : 'assuntos'} na mesa da carreira`); }
  const m43 = v.c43?.mesa.length ?? 0;
  if (m43) { n += m43; frases.push(`${m43} ${m43 === 1 ? 'assunto' : 'assuntos'} na mesa`); }
  const clube = v.clube20?.mesa31?.length ?? 0;
  if (clube) { n += clube; frases.push(`${clube} ${clube === 1 ? 'assunto' : 'assuntos'} do clube`); }
  const jus = v.jus54?.ano === anoDe(v.t) ? v.jus54.casos.length : 0;
  if (jus) { n += jus; frases.push(`${jus} ${jus === 1 ? 'caso' : 'casos'} no gabinete`); }
  let prejuizo: number | undefined;
  const emp = empresario54De(v);
  if (emp) {
    const negs = emp.negs.length, casos = emp.casos.length;
    if (negs + casos) { n += negs + casos; frases.push(`${negs ? `${negs} ${negs === 1 ? 'negociação' : 'negociações'}` : ''}${negs && casos ? ' e ' : ''}${casos ? `${casos} ${casos === 1 ? 'caso' : 'casos'}` : ''} na agência`); }
    const ult = (emp.conta56 ?? []).slice(-1)[0];
    if (ult && ult.ano >= anoDe(v.t) - 1) {
      const saldo = ult.salarios + ult.vendas + ult.outros - ult.custos;
      if (saldo < 0 && ativos54(emp).length) prejuizo = -saldo;
    }
  }
  return { n, frases, prejuizo };
}

/** Todos os itens que pedem o jogador, do mais urgente ao menos. A tela mostra os três primeiros; o resto fica recolhido. */
export function filaAgora64(v: Vida): ItemFila64[] {
  const out: ItemFila64[] = [];
  const i = idade(v);
  const esp = esperas58(v);

  // O que espera resposta e vence sozinho: o jogo para nele no modo rápido, e o Hoje o põe no alto.
  for (const e of esp) {
    if (e.id.startsWith('desafio71')) continue; // VIDA 71: a faixa da Vida Desafio, no mesmo Hoje, já traz a conversa inteira
    const qual = e.id.startsWith('crise59') ? 'crise' : e.id.startsWith('casal') ? 'casal' : e.id.startsWith('familia') ? 'familia' : e.id.startsWith('berco') ? 'berco' : undefined;
    out.push({
      id: e.id, area: e.onde.split(' › ')[0], titulo: e.titulo, peso: qual === 'crise' ? 96 : 92, tom: 'alerta',
      prazo: qual === 'crise' ? `até o fim de ${anoDe(v.t) + 1}` : qual === 'berco' ? `até o fim de ${anoDe(v.t)}` : undefined,
      destino: qual ? { tipo: 'inline', qual } : { tipo: 'ir', aba: e.id.startsWith('reality70') || (e.id.startsWith('dir71') && v.trabalho.atual?.ocupacaoId !== 'diretor_cinema') || (e.id.startsWith('humor71') && !/^humorista/.test(v.trabalho.atual?.ocupacaoId ?? '')) ? 'arte' : e.id.startsWith('desastre71') ? 'casa_desastre' : /^(oficina71|estrada|rival66|unidade66|pedido66|detetive70|humor71|circo71|ator71|dir71|agencia71|investigar71|lida71|arqueologia71|chef71:emp)/.test(e.id) ? 'trabalho' : e.id.startsWith('inventor71') ? 'oficina' : e.id.startsWith('jovem71') ? 'turma71' : e.id.startsWith('fora71') ? 'intercambio71' : /^(contrato66|vago66|chef71:casa|parque71)/.test(e.id) ? 'pertences' : e.id.startsWith('dep14') ? 'prontuario' : e.id.startsWith('dp129') ? 'estudos' : /^(Carreira › )?Trabalho/.test(e.onde) ? 'trabalho' : 'pessoas' }
    });
  }

  // A vaga conquistada tem prazo para confirmar.
  const ap = v.educacao.aprovacao;
  if (ap && ap.tAte > v.t) out.push({ id: 'matricula', area: 'Estudos', titulo: `Confirmar a matrícula em ${ap.nome}`, detalhe: 'A vaga está reservada; sem confirmar, ela se perde.', prazo: `até ${anoDe(ap.tAte)}`, peso: 88, tom: 'alerta', destino: { tipo: 'ir', aba: 'cursos' } });

  // O dinheiro que falta.
  if (i >= 18) {
    const seg = seguranca(v);
    if (seg.nivel === 'no_vermelho') out.push({ id: 'dinheiro', area: 'Dinheiro', titulo: 'O dinheiro não fecha o mês', detalhe: leituraDaSeguranca(v).palavra, peso: 90, tom: 'ruim', destino: { tipo: 'ir', aba: 'dinheiro' } });
    else if (seg.nivel === 'apertado') out.push({ id: 'dinheiro', area: 'Dinheiro', titulo: 'O dinheiro está apertado', detalhe: leituraDaSeguranca(v).palavra, peso: 62, destino: { tipo: 'ir', aba: 'dinheiro' } });
  }

  // A prova do ano: quem se prepara para a universidade é chamado, não precisa procurar o botão.
  const prova = provaDoAno64(v);
  if (prova && prova.pode && !prova.feita) {
    const perto = prova.faltam <= 1;
    out.push({
      id: 'prova', area: 'Estudos', titulo: `Fazer ${prova.nome} de ${prova.ano}`,
      detalhe: perto ? 'A prova é em novembro: é agora ou só no ano que vem.' : `A prova é em novembro (${prova.faltam} ${prova.faltam === 1 ? 'mês' : 'meses'}). Dá para fazer já; ${textoDaEpoca(v, 'o cursinho')} e o estudo continuam valendo.`,
      prazo: `até dezembro de ${prova.ano}`, peso: perto ? 89 : 72, tom: perto ? 'alerta' : undefined,
      destino: { tipo: 'acao', acao: { tipo: 'enem' }, rotulo: `Fazer ${prova.nome} de ${prova.ano}` }
    });
  }

  // VIDA 71: a adolescência, o ano fora e o filho que foi. Sem resposta, o ano resolve.
  const fora = fora71(v), jv = v.jovem71, fx = v.intercambio71;
  if (fora) { if (!fora.pronto && !esp.some(e => e.id.startsWith('fora71'))) out.push({ id: 'fora71', area: 'Estudos', titulo: 'Você está no intercâmbio', detalhe: 'A casa de lá espera a sua resposta.', peso: 84, destino: { tipo: 'ir', aba: 'intercambio71' } }); }
  else {
    // VIDA 74: a porta estava só no fundo de Oportunidades. Quem pode ir fica sabendo, até responder.
    if (!fx?.convite && fx?.disseNao === undefined && portaIntercambio71(v)) out.push({ id: 'porta_fora74', area: 'Estudos', titulo: 'Dá para passar um ano noutro país', detalhe: 'Dez meses na casa de uma família, com bolsa ou não. Uma vez na vida.', peso: 47, destino: { tipo: 'ir', aba: 'intercambio71' } });
    if (fx?.convite && podeIntercambio71(v)) out.push({ id: 'convite71', area: 'Estudos', titulo: 'O convite para um ano fora', detalhe: 'Falta escolher o país, quem paga e a mala.', prazo: `até o fim de ${anoDe(v.t)}`, peso: 80, destino: { tipo: 'ir', aba: 'intercambio71' } });
    if (portaJovem71(v) && jv && jv.fim === undefined && !esp.some(e => e.id.startsWith('jovem71'))) {
      const fest = jv.fest?.t === v.t && jv.fest.fase !== 'fim' ? jv.fest : undefined, n = jv.hoje?.t === v.t ? jv.hoje.casos.filter(c => !c.feito).length : 0;
      if (fest) out.push({ id: 'jovem71', area: 'Semana', titulo: fest.inscrito === undefined ? 'A inscrição do festival fecha hoje' : 'As semanas até o festival', peso: 78, destino: { tipo: 'ir', aba: 'turma71' } });
      else if (n) out.push({ id: 'jovem71', area: 'Semana', titulo: n === 1 ? 'A turma espera uma resposta' : 'Duas coisas aconteceram com você', peso: 66, destino: { tipo: 'ir', aba: 'turma71' } });
    }
  }
  const noticia = fx?.filho && v.pessoas[fx.filho.id]?.vivo ? fx.filho.contatos.some(c => !c.feito) : false;
  if (noticia) out.push({ id: 'filho71', area: 'Pessoas', titulo: `Chegou notícia de ${v.pessoas[fx!.filho!.id].nome}`, detalhe: 'Do ano fora. Está na ficha.', peso: 74, destino: { tipo: 'ir', aba: 'pessoas' } });
  if (fx?.conviteFilho && v.pessoas[fx.conviteFilho.id]?.vivo) out.push({ id: 'convite_filho71', area: 'Pessoas', titulo: `O folheto de ${v.pessoas[fx.conviteFilho.id].nome} está na mesa`, detalhe: 'O ano fora se decide na ficha.', peso: 73, destino: { tipo: 'ir', aba: 'pessoas' } });

  // VIDA 71: os alunos e quem pede na cozinha. Sem resposta, o ano resolve.
  const oficio = ofTurma71(v) === v.turma71?.of && v.turma71 ? v.turma71 : v.forno71 && !v.forno71.dorme && v.forno71.of === ofForno71(v) ? v.forno71 : undefined, pedem = oficio?.fios.filter(x => v.t >= x.tp) ?? [];
  if (pedem.length) out.push({ id: 'fio71', area: 'Carreira', titulo: pedem.length === 1 ? `${pedem[0].g.nome} espera a sua resposta` : `${pedem[0].g.nome} e ${pedem.length === 2 ? pedem[1].g.nome : `mais ${pedem.length - 1}`} esperam a sua resposta`, detalhe: 'No seu trabalho.', peso: 58, destino: { tipo: 'ir', aba: 'trabalho' } });

  // VIDA 71: o cliente do ateliê, enquanto nada andou no ano. Depois do primeiro passo, o aviso sai.
  const at = portaAtelie71(v) && v.atelie71?.oc === v.trabalho.atual?.ocupacaoId ? v.atelie71 : undefined;
  if (at && !at.andou && (at.obra || at.pedidos.length)) {
    const quem = (at.obra ?? at.pedidos[0]).c, nome = at.clientes.find(c => c.k === quem)?.g.nome;
    if (nome) out.push({ id: 'atelie71', area: 'Carreira', titulo: at.obra ? `A encomenda de ${nome} espera a próxima decisão` : `${nome} quer encomendar com você`, detalhe: 'No seu trabalho.', peso: at.obra ? 58 : 50, destino: { tipo: 'ir', aba: 'trabalho' } });
  }

  // VIDA 70: a grande viagem, a casa dividida e quem trabalha em casa. Não param o modo rápido: sem resposta, o ano resolve.
  const viagem = estrada70(v);
  if (viagem) out.push({ id: 'viagem70', area: 'Viagens', titulo: viagem.chegou ? 'O ano na estrada acabou: voltar, ficar ou seguir' : 'Você está na grande viagem', detalhe: viagem.chegou ? undefined : 'As paradas esperam a sua escolha.', peso: viagem.chegou ? 90 : 70, tom: viagem.chegou ? 'alerta' : undefined, destino: { tipo: 'ir', aba: 'grande_viagem' } });
  else {
    const naCasa = v.casa70?.situacoes?.length ?? 0, daEquipe = v.padrao70?.casos?.length ?? 0;
    if (naCasa) out.push({ id: 'casa70', area: 'Casa', titulo: naCasa === 1 ? 'Quem divide a casa espera uma resposta' : `${naCasa} assuntos com quem divide a casa`, peso: 56, destino: { tipo: 'ir', aba: 'casa_dividida' } });
    const nasCasas = pedeCasas71(v);
    if (nasCasas) out.push({ id: 'casas71', area: 'Pessoas', titulo: v.casas71?.arcos.some(a => a.processo) ? 'Um processo pela semana das crianças' : 'As duas casas esperam uma decisão', peso: v.casas71?.arcos.some(a => a.processo) ? 74 : 55, destino: { tipo: 'ir', aba: 'duas_casas' } });
    if (daEquipe) out.push({ id: 'padrao70', area: 'Casa', titulo: daEquipe === 1 ? 'Um pedido na sua casa' : `${daEquipe} pedidos na sua casa`, peso: 54, destino: { tipo: 'ir', aba: 'casa_equipe' } });
  }

  // VIDA 72: quem veio procurar você, e o que há entre os seus.
  const vis72 = (v.pessoas72?.vis ?? []).map(x => v.pessoas[x.p]).filter(p => p?.vivo);
  if (vis72.length) out.push({ id: 'visita72', area: 'Pessoas', titulo: vis72.length === 1 ? `${vis72[0].nome} veio procurar você` : `${vis72[0].nome} e mais ${vis72.length - 1} vieram procurar você`, detalhe: 'Vale até o fim do ano.', peso: 50, destino: { tipo: 'pessoa', id: vis72[0].id } });
  const ent72 = (v.pessoas72?.ent ?? []).find(x => x.k === undefined && x.d === undefined && v.pessoas[x.a]?.vivo && v.pessoas[x.b]?.vivo);
  if (ent72) out.push({ id: 'entre72', area: 'Pessoas', titulo: `${v.pessoas[ent72.a].nome} e ${v.pessoas[ent72.b].nome}: dá para se meter ou deixar`, peso: 48, destino: { tipo: 'ir', aba: 'pessoas' } });

  // VIDA 71.1: alguém quer dar um carro, uma casa ou uma joia a você. Vale até o fim do ano.
  const of711 = v.presentes711?.oferta, quem711 = of711 && v.pessoas[of711.de];
  if (quem711?.vivo) out.push({ id: 'presente711', area: 'Pessoas', titulo: `${quem711.nome} quer dar um presente grande a você`, detalhe: 'Vale até o fim do ano.', peso: 60, destino: { tipo: 'pessoa', id: quem711.id } });

  // A mesa da carreira (esporte, arte, agência, clube): as decisões do ofício num lugar só.
  const mesa = mesaDaCarreira64(v);
  if (mesa.n) {
    out.push({
      id: 'mesa', area: 'Carreira', titulo: mesa.frases.join(' · '),
      detalhe: mesa.prejuizo ? `A agência fechou o último ano no vermelho: ${dinheiroCurto(mesa.prejuizo)} a menos.` : undefined,
      peso: mesa.prejuizo ? 86 : 78, tom: mesa.prejuizo ? 'ruim' : undefined,
      destino: { tipo: 'ir', aba: v.clube20?.mesa31?.length && !mesa.prejuizo && !v.c42?.mesa.length && !v.c43?.mesa.length ? 'pertences' : 'trabalho' }
    });
  } else {
    const emp = empresario54De(v);
    const ult = emp && (emp.conta56 ?? []).slice(-1)[0];
    if (emp && ult && ult.ano >= anoDe(v.t) - 1 && ult.salarios + ult.vendas + ult.outros - ult.custos < 0 && ativos54(emp).length) {
      out.push({ id: 'mesa', area: 'Carreira', titulo: 'A agência fechou o último ano no vermelho', detalhe: `${dinheiroCurto(ult.custos - ult.salarios - ult.vendas - ult.outros)} a menos: captar ou fechar uma venda muda a conta.`, peso: 84, tom: 'ruim', destino: { tipo: 'ir', aba: 'trabalho' } });
    }
  }

  // As portas com prazo.
  const portas = oportunidadesAbertas(v).slice().sort((a, b) => a.tFim - b.tFim);
  for (const o of portas.slice(0, 3)) {
    const meses = o.tFim - v.t;
    out.push({ id: `porta:${o.id}`, area: 'Oportunidade', titulo: o.titulo, prazo: `até ${MESES[mesDe(o.tFim)]} de ${anoDe(o.tFim)}`, peso: meses <= 6 ? 76 : meses <= 12 ? 68 : 50, destino: { tipo: 'convite', id: o.id } });
  }

  if (conflitoObrigatorio(v)) out.push({ id: 'conflito', area: 'Semana', titulo: 'Dois compromissos no mesmo horário', detalhe: 'A escola e o trabalho brigam pela mesma hora: a agenda diz as saídas.', peso: 65, destino: { tipo: 'ir', aba: 'semana' } });

  // Gente que pede (só o urgente atravessa as áreas; o resto mora em Pessoas).
  // VIDA 66: quem escreveu (ou chamou) e espera resposta é respondido aqui mesmo.
  const novas = selosDoCelular64(v).total;
  const conversas = v.justica?.prisao ? [] : esperando66(v);
  let aqui = 0;
  for (const s of sinaisSociais(v, 12).filter(x => x.escopo === 'global').slice(0, 2)) {
    const chamou = s.noCelular ? conversas.find(x => x.chamado && x.chave === s.pessoaId) : undefined;
    if (chamou && novas > 0) aqui++;
    out.push({ id: `sinal:${s.pessoaId ?? s.texto.slice(0, 24)}`, area: 'Pessoas', titulo: s.texto, peso: 58 + Math.min(10, Math.round(s.peso / 20)), destino: chamou ? { tipo: 'mensagem', x: chamou } : s.pessoaId && v.pessoas[s.pessoaId] ? { tipo: 'pessoa', id: s.pessoaId } : { tipo: 'ir', aba: 'pessoas' } });
  }

  // A felicidade no chão pede gente ou semana, antes de qualquer meta.
  if (i >= 8 && v.mente.felicidade < 32) out.push({ id: 'felicidade', area: 'Eu', titulo: 'A cabeça está no limite', detalhe: 'Gente, descanso ou uma atividade de que você gosta mudam isto mais que qualquer meta.', peso: 60, tom: 'ruim', destino: { tipo: 'ir', aba: 'gente' } });

  // O celular: só as novidades que ainda esperam resposta (o mesmo número do selo).
  const aparelho = meioDaVida(v);
  const proxima = novas > 0 ? conversas.find(x => !out.some(o => o.destino.tipo === 'mensagem' && o.destino.x === x)) : undefined;
  if (proxima) {
    aqui++;
    const aoAcaso = proxima.m && (proxima.m.tipo === 'encontro' || (proxima.m.tipo === 'fa' && proxima.m.onde));
    out.push({ id: 'mensagem', area: NOME_DO_APARELHO[aparelho], titulo: `${proxima.nome} ${aoAcaso ? 'cruzou com você' : aparelho === 'fixo' ? 'deixou um recado' : 'escreveu para você'}`, peso: 41, destino: { tipo: 'mensagem', x: proxima } });
  }
  const resto = novas - aqui;
  if (resto > 0) out.push({ id: 'celular', area: NOME_DO_APARELHO[aparelho], titulo: `${aqui ? 'Mais ' : ''}${resto} ${resto === 1 ? 'novidade espera' : 'novidades esperam'} resposta`, peso: 40, destino: { tipo: 'celular' } });

  // Sem repetir: uma pessoa ou id aparece uma vez.
  const vistos = new Set<string>();
  // VIDA 74: do outro lado do mundo, a prova e as vagas de casa não se oferecem (apareciam, bloqueadas, o ano inteiro).
  return out.filter(x => !(fora && (x.id === 'prova' || x.id.startsWith('porta:')))).filter(x => (vistos.has(x.id) ? false : (vistos.add(x.id), true))).sort((a, b) => b.peso - a.peso);
}

/** O número que o ponto da aba Hoje e o selo contam: tudo o que está na fila. */
export const quantosPedem64 = (v: Vida): number => filaAgora64(v).filter(x => x.peso >= 60).length;
