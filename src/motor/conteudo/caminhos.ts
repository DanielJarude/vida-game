/**
 * Caminhos: as decisões e os acontecimentos que ligam a vida vivida às
 * portas profissionais. Quase tudo aqui é disparado por estado (passou na
 * peneira, a base dispensou, a carreira parou, o desemprego durou, o
 * negócio apertou), não sorteado do nada.
 *
 * Regras de agência: o jogador escolhe a reação; o texto do acontecimento só
 * narra o mundo. Escolhas de caminho (ir para a base, assinar contrato,
 * entrar numa banda) não movem personalidade por si; persistir depois de um
 * fracasso, arriscar, voltar atrás — isso é comportamento.
 */

import { ganharMedalha73, OLIMPIADA_DA_ESCOLA73 } from '../sistemas/medalhas73';
import { ofertaExisteAgora } from '../eras/base/ensino71';
import { conflitoNoMes68 } from '../v68/conflitos68';
import { palavrasDoEsporte } from '../sistemas/esportes129';
import { textoLocal } from '../mundo/locais';
import { ofertaIntegrada, rotaTecnica } from '../sistemas/ensinoTecnico';
import { dinheiro as moeda } from '../texto';
import { pesoNaSelecaoDoIf, registrarVivencia } from '../sistemas/formacao';
import { pagar as pagarGuardado } from '../sistemas/dinheiro';
import type { Conteudo, Ctx, Resultado } from './base';
import * as P from './papeis';
import { estresse, fato, feliz, custa, local } from './efeitos';
import { escrever, idade, lembrarCom, marcarFato, parceiro, temFato, idadePessoa } from '../nucleo';
import { portaAmadora } from '../sistemas/perfisEsportivos';
import { semVocabularioCorporativo } from '../sistemas/oficioDoTecnico';
import { arquivarCarreiraEsportiva, conviteDaBase, encerrarCarreira, entrarPeloAmador, etapaNaBase, fazerPeneira, IDADE_CONVITE, NOME_MOD, nomeDeClube, nomePosicao, posicaoSugerida } from '../sistemas/esporte';
/** "do futebol", "do vôlei", "da natação", "das lutas". */
const deModalidade = (d: string) => ({ natacao: 'da natação', lutas: 'das lutas' } as Record<string, string>)[d] ?? `do ${NOME_MOD[d as keyof typeof NOME_MOD] ?? d}`;
import { dinheiro as fmt } from '../texto';
import { TRILHAS_ARTISTICAS } from '../sistemas/paralelas';
import { conflitoDoContrato, contaDoContrato, descricaoDoContrato, podePausar as podePausarAV, resolverConflitoAV } from '../sistemas/audiovisual';
import { avaliarPeneira, ETAPAS_PENEIRA, falaDoTreinador, lerTecnica } from '../sistemas/peneira';
import type { Vida } from '../tipos';
import { roteiroDaSeletiva60, variacaoDaSeletiva61 } from '../sistemas/roteiroSeletiva60';
import { aberturaDoFutebol66, avisoDaSituacao66, FUTEBOL66, naoPassouNoFutebol66, pesoDaSituacao66, situacaoDaSeletiva66 } from '../v66/esporte/seletiva66';
import { registrarDevolutiva } from '../sistemas/devolutivas';
import { abalar } from '../sistemas/abalo';
import { MODS, MODS_ARTE, municipioIndice, municipioPorIndice, novaOportunidade } from '../sistemas/oportunidades';
import { criarProjeto } from '../sistemas/arte';
import { degrausAcima, elegibilidade, encerrarEmprego, experienciaNaTrilha, horizonte, nomeOcupacao, porContaPropria, semOcupacao, textoDeContratacao } from '../sistemas/trabalho';
import { OCUPACOES, comissaoDe, ocupacao, ROTULO_TRILHA } from '../dados/ocupacoes';
import { curso } from '../dados/cursos';
import { capitalDoEstado } from '../sistemas/escola';
import { analisarEntrada, contratacaoDoEvento, propor } from '../sistemas/compromissos';
import { temEmpresa, temOrgao } from '../sistemas/situacaoProfissional';
import { concordarVoce, ge, listaNatural } from '../texto';
import { doClube, noClube, oClube } from '../dados/clubes';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
import { cumprindoInicial, dataDaBaixa, duracaoDoServico, duracaoEmPalavras, mesEAno, mesesDoInicial, perderEmpregoGuardado, restaurarEmpregoGuardado } from '../sistemas/militar';
import { habilidade } from '../sistemas/frentes';
import { marcar } from '../sistemas/marcas';
import { abrirNegocio, demitirFuncionario, donoIntegral, emprestimoDoAperto, fecharNegocio, NEGOCIOS, presencaDe, valorDoNegocio, venderNegocio } from '../sistemas/negocio';
import { mudarAgora, custoDeMudanca } from '../sistemas/processos';
import { municipio, nivelDeOferta } from '../dados/lugares';
import { educacaoDaVida, paisDaVida, perfilDaVida, temNacionalidade } from '../mundo/vida';
import { doPais, noPais } from '../mundo/registro';
import { modeloRotina, podeComecarRotina } from '../sistemas/rotinas';
import { anoDe } from '../tempo';
import { chamadoAoAlistamento, convocadoPorLei } from '../sistemas/militar';
import { clamp } from '../rng';
import { editaisAbertos } from '../sistemas/concurso';
import { noTrabalho } from '../sistemas/ambiente';
import { ehCompetidor } from '../sistemas/mercados';
import { declararIntencao, mesesProcurando, podeDeclararIntencao } from '../sistemas/intencao';
import { podeTentar } from '../plausibilidade';

const mod = (c: Ctx) => MODS[c.v.fatos['peneira_mod'] ?? 0] ?? 'futebol';
const clubeDaBase = (c: Ctx) => conviteDaBase(c.v)?.clube ?? nomeDeClube(lugarPeneira(c), `${c.v.id}:${c.v.fatos['convite_base']}`, mod(c));
const novoDaBase = (c: Ctx) => ({ tipo: 'base' as const, dominio: mod(c), municipioId: lugarPeneira(c), clube: clubeDaBase(c) });
const lugarPeneira = (c: Ctx) => municipioPorIndice(c.v.fatos['peneira_lugar'] ?? -1) ?? c.v.moradia.municipioId;

function melhorEntrada(c: Ctx) {
  return OCUPACOES.filter(oc => !oc.concurso && !oc.entrada && oc.contrato !== 'estagio' && oc.contrato !== 'aprendiz')
    .map(oc => ({ oc, d: elegibilidade(c.v, oc) }))
    .filter(x => x.d.grau === 'permitido')
    .sort((a, b) => (b.d.chance ?? 0) * (1 + b.oc.salario / 8000) - (a.d.chance ?? 0) * (1 + a.oc.salario / 8000))[0]?.oc;
}

/**
 * Trabalho por conta ao alcance: não há entrevista, então conta o requisito,
 * não a chance — e só o que tem a ver com a vida da pessoa (estrada na
 * área, ofício aprendido ou formação). Ninguém vira diarista "por conta" por
 * acaso depois de trinta anos de auditoria.
 */
function autonomoPossivel(c: Ctx) {
  const areas = new Set(c.v.educacao.concluidos.map(x => x.area));
  return OCUPACOES.filter(oc => porContaPropria(oc) && oc.promocao === 'clientela')
    .filter(oc => (c.v.trabalho.experiencia[oc.trilha] ?? 0) >= 24 || (!!oc.habilidade && habilidade(c.v, oc.habilidade.dominio) >= oc.habilidade.minimo) || !!oc.area?.some(a => areas.has(a)))
    .filter(oc => { const d = elegibilidade(c.v, oc); return d.grau === 'permitido' || d.grau === 'improvavel'; })
    .sort((a, b) => b.salario - a.salario)[0];
}

/** VIDA 66: a proposta chegou a quem já jogou por um clube e estava sem contrato. */
const voltaDeEspera66 = (v: Vida): boolean => { const e = v.caminhos.esporte; return e?.fase === 'profissional' && e.modalidade !== 'tenis' && !v.trabalho.atual && !!e.proposta; };
function textoDaVolta66(v: Vida): string {
  const p = v.caminhos.esporte!.proposta!;
  return `${cap(noClube(p.clube))}, uma mesa e um contrato de ${p.meses >= 24 ? `${p.meses / 12} anos` : 'um ano'}: ${fmt(p.salario)} por mês, ${p.espaco === 'titular' ? 'para jogar' : 'para brigar por vaga'}.${p.saida66 ? ' A cláusula de saída está escrita: com uma boa temporada, um clube de cima leva você sem taxa.' : ''} Depois da espera, o papel pesa diferente.`;
}

export const CAMINHOS: Conteudo[] = [
  /* ============================================================= ESPORTE */
  {
    id: 'esp_peneira', tipo: 'decisao', idade: [10, 31], tema: 'lazer', manual: true, repetir: 0,
    titulo: c => {
      const pr = c.v.caminhos.processo;
      const nome = pr?.via === 'amador' ? 'O teste no time de cima' : mod(c) === 'futebol' ? 'A peneira' : 'A seletiva';
      return pr?.tipo === 'peneira' ? `${nome} · ${pr.atual === 0 ? 'o começo' : 'o fim do dia'}` : nome;
    },
    texto: c => {
      const pr = c.v.caminhos.processo;
      const etapa = pr?.tipo === 'peneira' ? ETAPAS_PENEIRA[pr.atual] : undefined;
      if (!etapa) return `${municipio(lugarPeneira(c)).nome}, oito da manhã. ${mod(c) === 'futebol' ? 'Duzentos garotos de colete, três treinadores de prancheta' : 'Dezenas de atletas, cronômetro na mão dos técnicos'}. Você tem uma chance de mostrar o que sabe.`;
      const lugar = pr?.lugar ?? municipio(lugarPeneira(c)).nome;
      const junto = pr?.via === 'familia' && pr.atual > 0 && P.genitor(c.v)[0] ? ` ${P.genitor(c.v)[0].nome} continua na arquibancada.` : '';
      // O teste de adulto não é a peneira de garotos: é uma semana com o elenco, e quem observa é a comissão do time de cima.
      if (pr?.via === 'amador' && roteiroDaSeletiva60(mod(c))) { const ad = roteiroDaSeletiva60(mod(c))!.adulto; return `${cap(lugar)}, ${pr.atual === 0 ? ad.comeco.charAt(0).toLowerCase() + ad.comeco.slice(1) : ad.fim.charAt(0).toLowerCase() + ad.fim.slice(1)}`; }
      if (pr?.via === 'amador') return pr.atual === 0 ? `${cap(lugar)}, primeiro treino com o elenco adulto. Os atletas do clube olham de lado: mais um que veio do amador. ${mod(c) === 'futebol' ? 'Rondo, passe, finalização.' : 'Aquecimento, séries, o técnico de olho.'}` : mod(c) === 'futebol' ? 'Jogo-treino contra os reservas, no último dia. A comissão técnica anota de pé, na beira do campo.' : `Último dia: ${palavrasDoEsporte(mod(c)).individual ? 'uma tomada de tempo valendo' : 'um coletivo contra os reservas'}. A comissão técnica anota de pé, na beira ${palavrasDoEsporte(mod(c)).deOnde}.`;
      // VIDA 61: a posição ou a prova com que você foi chamado (o texto da cena fala dela; o futebol segue sem).
      const vr = pr?.via !== 'amador' ? variacaoDaSeletiva61(mod(c), `${c.v.id}:${Math.floor(c.v.t / 12)}`) : undefined;
      const daVariacao = vr ? ` ${concordarVoce(ge(c.v), pr!.atual === 0 ? vr.comeco : vr.fim)}` : '';
      // VIDA 66: a posição no futebol, a abertura de quem já tentou e a situação do dia (`v66/esporte/seletiva66`).
      const n = c.v.fatos[`peneiras_${mod(c)}`] ?? 0;
      const fut = mod(c) === 'futebol' ? FUTEBOL66[posicaoSugerida(c.v)] : undefined;
      const daPosicao = fut ? ` ${concordarVoce(ge(c.v), pr!.atual === 0 ? fut.comeco : fut.fim)}` : '';
      const st = situacaoDaSeletiva66(mod(c), c.v.id, n, etapa.id);
      const abre = fut && pr!.atual === 0 ? aberturaDoFutebol66(n, lugar) : undefined;
      return (abre ?? etapa.texto(mod(c), lugar)) + daVariacao + daPosicao + (st ? ` ${st.texto}` : '') + junto;
    },
    opcoes: [
      ...[0, 1, 2, 3].map(k => ({
        id: `p${k}`,
        texto: (c: Ctx) => { const pr = c.v.caminhos.processo; return pr?.tipo === 'peneira' ? ETAPAS_PENEIRA[pr.atual]?.opcoes[k]?.texto(mod(c)) ?? '—' : '—'; },
        consequencia: (c: Ctx) => { const pr = c.v.caminhos.processo, et = pr?.tipo === 'peneira' && pr.via !== 'amador' ? ETAPAS_PENEIRA[pr.atual] : undefined; return et?.opcoes[k] ? avisoDaSituacao66(situacaoDaSeletiva66(mod(c), c.v.id, c.v.fatos[`peneiras_${mod(c)}`] ?? 0, et.id), et.opcoes[k].id) : undefined; },
        disponivel: (c: Ctx) => {
          const pr = c.v.caminhos.processo;
          const op = pr?.tipo === 'peneira' ? ETAPAS_PENEIRA[pr.atual]?.opcoes[k] : undefined;
          if (!op) return false;
          return op.id === 'familia' ? P.genitor(c.v).length > 0 : true;
        },
        resolver: (c: Ctx) => etapaDaPeneira(c, k)
      })),
      // Saves de antes das etapas: a peneira de um clique continua resolvível.
      { id: 'simples', texto: 'Jogar simples, sem errar', disponivel: () => false, resolver: c => peneira(c, 0.02) },
      { id: 'arriscar', texto: 'Arriscar para aparecer', disponivel: () => false, resolver: c => peneira(c, habilidade(c.v, mod(c)) >= 70 ? 0.08 : -0.06) },
      { id: 'nervoso', texto: 'Pedir para alguém de casa ir junto', disponivel: () => false, resolver: c => peneira(c, 0) }
    ]
  },
  {
    // Abre logo depois da peneira aprovada (o resultado encadeia); a virada do ano pega o convite que ficou sem resposta.
    // `repetir: 0`: quem é dispensado e passa de novo recebe outro convite (a etapa do caminho é que guarda).
    id: 'esp_base', tipo: 'decisao', idade: IDADE_CONVITE, tema: 'lazer', prioritario: true, prioridade: 4, repetir: 0,
    quando: c => etapaNaBase(c.v) === 'convidado',
    titulo: 'O convite',
    texto: c => {
      const longe = lugarPeneira(c) !== c.v.moradia.municipioId;
      const conflitos = analisarEntrada(c.v, novoDaBase(c));
      const aviso = conflitos.length ? ` A rotina não cabe junto com ${listaNatural(conflitos.map(x => x.motivo.charAt(0).toLowerCase() + x.motivo.slice(1)).map(t => t.replace(/ treina quase todo dia$/, '')))}: ir significa escolher o que fazer com isso.` : '';
      return `${cap(oClube(clubeDaBase(c)))} quer você ${mod(c) === 'futebol' ? 'na base' : 'na equipe'}. Treino quase todo dia${longe ? `, alojamento em ${municipio(lugarPeneira(c)).nome}` : ''}${c.v.educacao.basica ? ', escola à noite' : ''}.${aviso} ${P.genitor(c.v)[0] && idade(c.v) < 18 ? `${P.genitor(c.v)[0].nome} diz que a decisão é sua.` : ''}`;
    },
    opcoes: [
      { id: 'ir', texto: c => (lugarPeneira(c) !== c.v.moradia.municipioId ? `Ir — mesmo longe de casa` : `Ir para ${mod(c) === 'futebol' ? 'a base' : 'a equipe'}`),
        consequencia: c => (analisarEntrada(c.v, novoDaBase(c)).length ? 'Não cabe com o que você já faz: a próxima pergunta é o que fazer com isso.' : 'Treino quase todo dia: o resto da semana encolhe.'),
        resolver: c => {
          const novo = novoDaBase(c);
          delete c.v.fatos['convite_base'];
          return { texto: analisarEntrada(c.v, novo).length ? 'Você disse que sim. Agora falta o resto da vida caber.' : `A mochila ficou pesada de ${EQUIPO15[mod(c)] ?? 'treino'} e caderno. O sonho, agora, tem horário.`, memoria: null, efeito: () => { propor(c.v, c.r, novo); } };
        } },
      { id: 'ficar', texto: c => (c.v.educacao.matricula && !c.v.educacao.matricula.trancado ? 'Ficar: a faculdade e a vida daqui vêm primeiro' : c.v.trabalho.atual ? 'Ficar: o trabalho e a vida daqui vêm primeiro' : 'Ficar: a escola e a vida daqui vêm primeiro'),
        // VIDA 59: o clube é lido ANTES de apagar o convite (o nome sai do convite; apagado, sorteava outro clube da cidade).
        resolver: c => { const clube = clubeDaBase(c); delete c.v.fatos['convite_base']; const o = c.v.educacao.matricula && !c.v.educacao.matricula.trancado ? 'da faculdade' : c.v.trabalho.atual ? 'do trabalho' : 'da escola'; return { texto: `Você agradeceu. ${mod(c) === 'futebol' ? 'A bola' : 'O esporte'} continuou nos fins de semana.`, memoria: `Recusou o convite ${mod(c) === 'futebol' ? 'da base' : 'da equipe'} ${doClube(clube)} para ficar perto de casa e ${o}.`, relevancia: 'marco' }; } }
    ]
  },
  {
    id: 'esp_contrato', tipo: 'decisao', idade: [16, 31], tema: 'trabalho', manual: true, repetir: 0,
    titulo: c => (c.v.caminhos.esporte?.modalidade === 'tenis' ? 'Virar profissional' : 'O contrato'),
    // VIDA 66: quem já teve clube e volta de uma espera não ouve de novo a história do primeiro contrato, e pode recusar sem parar.
    texto: c => voltaDeEspera66(c.v) ? textoDaVolta66(c.v) : c.v.caminhos.esporte?.modalidade === 'tenis' ? `Não há papel para assinar: é decidir jogar o circuito como profissional. Sem salário — o que entra é prêmio, e o treinador, as viagens e o hotel passam a ser seus. ${c.v.educacao.basica ? 'A escola ainda não acabou.' : c.v.educacao.matricula ? 'A faculdade teria de esperar.' : ''}` : `Um papel de três páginas: salário, prazo, multa.${c.v.educacao.basica ? ' A escola ainda não acabou.' : c.v.educacao.matricula ? ' A faculdade teria de esperar.' : ''} Quase ninguém que começou com você chegou até aqui.`,
    opcoes: [
      { id: 'assinar', texto: 'Assinar', consequencia: c => (analisarEntrada(c.v, { tipo: 'contrato_esporte', nivel: c.v.fatos['contrato_nivel'] ?? 1 }).length ? 'O contrato é de tempo integral: não cabe com o que você já faz, e a próxima pergunta é essa.' : 'Treino e jogo em tempo integral, salário de atleta.'),
        resolver: c => ({ texto: 'A caneta falhou na primeira tentativa. Na segunda, foi.', memoria: null, efeito: () => { propor(c.v, c.r, { tipo: 'contrato_esporte', nivel: c.v.fatos['contrato_nivel'] ?? 1 }); } }) },
      { id: 'esperar', texto: 'Recusar esta e esperar outra', disponivel: c => voltaDeEspera66(c.v),
        consequencia: () => 'A proposta sai da mesa. A carreira continua, sem clube e com o prazo correndo.',
        resolver: c => ({ texto: 'Você agradeceu e disse que não era essa. O telefone voltou a ficar quieto.', memoria: null, efeito: () => { const e = c.v.caminhos.esporte; if (e) e.proposta = undefined; } }) },
      { id: 'estudar', texto: c => (voltaDeEspera66(c.v) ? 'Recusar e encerrar a carreira de atleta' : 'Recusar e seguir outro caminho'),
        resolver: c => ({ texto: 'Você disse não ao que quase todo mundo diria sim.', memoria: 'Recusou um contrato profissional para seguir outro caminho.', relevancia: 'marco', efeito: () => { const e = c.v.caminhos.esporte; if (e) encerrarCarreira(c.v, e, 'escolha'); } }) }
    ]
  },
  {
    // O contrato de dedicação integral e o trabalho de dia inteiro: nada muda sem escolha (FIX 3.1).
    id: 'av_conflito', tipo: 'decisao', idade: [14, 90], tema: 'trabalho', manual: true, repetir: 0,
    titulo: 'O contrato e o trabalho',
    texto: c => { const x = c.v.caminhos.audiovisual?.contratos[c.v.fatos['av_conflito'] ?? -1]; const nome = x ? conflitoDoContrato(c.v, x) : undefined; return x ? `${cap(descricaoDoContrato(x))}: ${x.meses} meses de dedicação integral, ${contaDoContrato(x)}. O trabalho de ${nome ?? 'agora'} é de dia inteiro — as duas coisas não cabem juntas.` : 'A proposta já não está na mesa.'; },
    opcoes: [
      { id: 'pausar', texto: c => (c.v.trabalho.atual?.contrato === 'servidor' ? 'Pedir licença sem salário e fazer a produção' : 'Pôr o trabalho em pausa e fazer a produção'),
        disponivel: c => (podePausarAV(c.v) ? true : 'Esse trabalho não tem como esperar (não dá para pausar).'),
        consequencia: c => (c.v.trabalho.atual?.contrato === 'servidor' ? 'O cargo espera por um tempo, sem salário. Dá para voltar depois.' : 'A carreira de agora fica em pausa: currículo, contatos e nome continuam, e voltar é retorno.'),
        resolver: c => ({ texto: resolverConflitoAV(c.v, 'pausar'), memoria: null }) },
      { id: 'deixar', texto: 'Deixar o trabalho e fazer a produção', comportamento: { coragem: 1 },
        consequencia: () => 'O trabalho de agora acaba (fica no currículo). Depois da produção, é procurar o próximo.',
        resolver: c => ({ texto: resolverConflitoAV(c.v, 'deixar'), memoria: null, relevancia: 'marco' }) },
      { id: 'recusar', texto: 'Recusar a produção e ficar no trabalho',
        consequencia: () => 'O papel vai para outra pessoa. O trabalho continua como está.',
        resolver: c => ({ texto: resolverConflitoAV(c.v, 'recusar'), memoria: null }) }
    ]
  },
  {
    // O tênis não demite ninguém: é a conta que aperta. Dois anos no vermelho e sem reserva — a vida pergunta.
    id: 'esp_tenis_conta', tipo: 'decisao', idade: [17, 45], tema: 'dinheiro', prioritario: true, prioridade: 3, repetir: 2,
    quando: c => c.v.fatos['tenis_aperto'] === c.v.t && c.v.caminhos.esporte?.fase === 'profissional' && c.v.caminhos.esporte.modalidade === 'tenis',
    titulo: 'A conta do circuito',
    texto: c => { const es = c.v.caminhos.esporte!; const t = es.temporadas?.[es.temporadas.length - 1]; return `Dois anos seguidos gastando mais do que os prêmios pagam${t ? ` (no último: ${fmt(t.premio ?? 0)} de prêmios, ${fmt(t.custos ?? 0)} de custos)` : ''}. A reserva não cobre o próximo ano de viagens.`; },
    opcoes: [
      { id: 'seguir', texto: 'Seguir no circuito e apertar tudo o resto', comportamento: { coragem: 1 },
        consequencia: () => 'A conta pode ficar no vermelho. Se o ranking subir, o prêmio sobe junto; se não, a pergunta volta.',
        resolver: () => ({ texto: 'Você cortou o que dava e renovou a inscrição dos torneios.', memoria: null }) },
      { id: 'nacional', texto: c => `Jogar só os torneios ${doPais(paisDaVida(c.v))} por um tempo`, disponivel: c => ((c.v.caminhos.esporte?.nivel ?? 1) > 1 ? true : 'Já é só o circuito nacional.'),
        consequencia: () => 'Prêmios menores, viagens muito mais baratas. O ranking internacional cai.',
        resolver: c => ({ texto: 'De volta aos torneios nacionais: ônibus em vez de avião.', memoria: `Voltou a jogar só ${noPais(paisDaVida(c.v))} para a conta fechar.`, efeito: () => { const es = c.v.caminhos.esporte!; es.nivel = 1; es.reputacao = Math.round((es.reputacao ?? 20) * 0.8); } }) },
      { id: 'parar', texto: 'Parar e dar aulas', comportamento: { disciplina: 1 },
        consequencia: () => 'A carreira de competição acaba. O que você sabe de tênis vira trabalho: aula em clube e academia.',
        resolver: c => ({ texto: 'Você guardou a raquete de competição e foi dar aula.', memoria: 'Parou o circuito porque a conta não fechava.', relevancia: 'marco', efeito: () => { const es = c.v.caminhos.esporte; if (es) encerrarCarreira(c.v, es, 'escolha'); c.v.fatos['pos_treinador'] = c.v.t; } }) }
    ]
  },
  {
    id: 'esp_dispensa', tipo: 'decisao', idade: [13, 23], tema: 'lazer', prioritario: true, prioridade: 3, repetir: 3,
    quando: c => c.v.caminhos.esporte?.fase === 'encerrada' && c.v.caminhos.esporte.motivoFim === 'dispensa' && c.v.caminhos.esporte.tFim === c.v.t,
    titulo: 'Depois da dispensa',
    texto: c => `${cap(oClube(c.v.caminhos.esporte!.clube))} mandou embora metade da categoria. Você estava na metade.${c.v.educacao.basica ? ' Os colegas de escola não entendem direito o que acabou.' : ''}`,
    opcoes: [
      { id: 'tentar', texto: 'Treinar mais e tentar outro clube', comportamento: { disciplina: 1 },
        disponivel: c => ((c.v.fatos['peneiras_' + c.v.caminhos.esporte!.modalidade] ?? 0) < 3 && idade(c.v) <= 18 ? true : 'Já não há idade para outra base: o caminho, agora, é jogar bem no amador e pedir um teste num time adulto.'),
        // VIDA 28: a carreira de base que acabou vai para o arquivo (a formação e a dispensa ficam): a próxima peneira procura OUTRO clube.
        resolver: c => ({ texto: 'Você voltou para o treino na semana seguinte. Ninguém mandou.', memoria: `Foi dispensado e decidiu tentar outro clube.`.replace('dispensado', c.g('dispensado', 'dispensada', 'dispensade')), efeito: () => { const e = c.v.caminhos.esporte!; delete c.v.caminhos.ultimas[`peneira_${e.modalidade}`]; arquivarCarreiraEsportiva(c.v); c.v.caminhos.esporte = undefined; const rot = c.v.rotinas.find(x => x.id === e.modalidade); if (rot) rot.nivel = 2; } }) },
      { id: 'gosto', texto: c => `Continuar a ${VERBOS[c.v.caminhos.esporte!.modalidade] ?? 'treinar'} por gosto`,
        // VIDA 28: é AQUI que o sonho fica para trás (a dispensa sozinha não decide isso — quem tenta outro clube não desistiu).
        resolver: c => ({ texto: `${cap(VERBOS[c.v.caminhos.esporte!.modalidade] ?? 'treinar')} voltou a ser coisa de fim de semana. Doeu menos do que parecia.`, memoria: `Continuou a ${VERBOS[c.v.caminhos.esporte!.modalidade] ?? 'treinar'} só por gosto: o sonho de viver ${deModalidade(c.v.caminhos.esporte!.modalidade)} ficou para trás.` }) },
      { id: 'largar', texto: 'Largar de vez',
        resolver: c => ({ texto: `Você guardou ${EQUIPO15[c.v.caminhos.esporte!.modalidade] ?? 'o material de treino'} no fundo do armário.`, memoria: `Largou de vez: o sonho de viver ${deModalidade(c.v.caminhos.esporte!.modalidade)} ficou para trás.`, efeito: () => { const d = c.v.caminhos.esporte!.modalidade; c.v.rotinas = c.v.rotinas.filter(x => x.id !== d); marcarFato(c.v, `largou_esporte_${d}`); } }) }
    ]
  },
  {
    id: 'esp_fim_carreira', tipo: 'decisao', idade: [20, 45], tema: 'trabalho', prioritario: true, prioridade: 3, repetir: 5,
    quando: c => c.v.caminhos.esporte?.fase === 'encerrada' && c.v.caminhos.esporte.tFim === c.v.t && temFato(c.v, 'fim_carreira_esportiva') && !c.v.trabalho.atual,
    titulo: 'E agora, sem o campo?',
    texto: c => `Foram ${Math.max(1, Math.round((c.v.caminhos.esporte!.tFim! - c.v.caminhos.esporte!.tInicio) / 12))} anos de treino e concentração. O corpo ainda acorda na hora do treino. ${c.v.educacao.escolaridade === 'medio' || c.v.educacao.escolaridade === 'medio_incompleto' ? 'O diploma que você tem é o do médio.' : ''}`,
    opcoes: [
      { id: 'treinador', texto: 'Treinar crianças numa escolinha',
        disponivel: c => (elegibilidade(c.v, ocupacao('treinador_escolinha')).grau === 'permitido' ? true : 'Ainda não dá.'),
        resolver: c => ({ memoria: null, ...contratacaoDoEvento(c.v, c.r, ocupacao('treinador_escolinha'), 'transicao', 'Na primeira aula, um menino perguntou se você já tinha jogado na TV.', { depois: e => { escrever(c.v, { texto: textoDeContratacao(c.v, ocupacao('treinador_escolinha'), e), relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); } }) }) },
      { id: 'comissao', texto: 'Aceitar o convite para a comissão técnica',
        // A comissão é a do esporte que se jogou (o auxiliar de vôlei não entra no banco de um time de futebol).
        disponivel: c => { const aux = c.v.caminhos.esporte && comissaoDe(c.v.caminhos.esporte.modalidade).auxiliar; return !!aux && (c.v.caminhos.esporte?.nivel ?? 1) >= 3 && idade(c.v) >= ocupacao(aux).idadeMin; },
        resolver: c => { const aux = ocupacao(comissaoDe(c.v.caminhos.esporte!.modalidade).auxiliar!); return { memoria: null, ...contratacaoDoEvento(c.v, c.r, aux, 'oportunidade', 'Do outro lado da linha lateral, o jogo parece outro.', { depois: e => { escrever(c.v, { texto: textoDeContratacao(c.v, aux, e), relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); } }) }; } },
      { id: 'preparo', texto: 'Trabalhar na preparação física de um clube', disponivel: c => (elegibilidade(c.v, ocupacao('preparador_fisico')).grau === 'permitido' ? true : false),
        resolver: c => ({ memoria: null, ...contratacaoDoEvento(c.v, c.r, ocupacao('preparador_fisico'), 'transicao', 'Agora é você quem cobra o treino dos outros.', { depois: e => { escrever(c.v, { texto: textoDeContratacao(c.v, ocupacao('preparador_fisico'), e), relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); } }) }) },
      { id: 'lutas', texto: 'Abrir turmas de luta', disponivel: c => (c.v.caminhos.esporte?.modalidade === 'lutas' && elegibilidade(c.v, ocupacao('instrutor_lutas')).grau === 'permitido' ? true : false),
        resolver: c => ({ memoria: null, ...contratacaoDoEvento(c.v, c.r, ocupacao('instrutor_lutas'), 'transicao', 'Tatame alugado, turma das seis e das oito.', { depois: e => { escrever(c.v, { texto: textoDeContratacao(c.v, ocupacao('instrutor_lutas'), e), relevancia: 'marco', tema: 'trabalho', tom: 'bom' }); } }) }) },
      { id: 'estudar', texto: 'Voltar a estudar',
        resolver: c => ({ texto: 'Você foi atrás dos cursos. Sentar numa carteira de novo pareceu estranho.', memoria: 'Depois do esporte, decidiu voltar a estudar.', efeito: () => fato(c, 'plano_estudar') }) },
      { id: 'recomecar', texto: 'Recomeçar em outra coisa, sem pressa', resolver: () => ({ texto: 'Você tirou um tempo. Depois, veria.', memoria: null }) }
    ]
  },

  /* ================================================================ ARTE */
  {
    id: 'arte_projeto', tipo: 'decisao', idade: [13, 85], tema: 'lazer', manual: true, repetir: 0,
    titulo: c => (MODS_ARTE[c.v.fatos['projeto_convite'] ?? 0] === 'musica' ? 'A banda' : 'O grupo'),
    texto: c => `${c.p.amigo ? `${c.p.amigo.nome} já tem nome para ${MODS_ARTE[c.v.fatos['projeto_convite'] ?? 0] === 'musica' ? 'a banda' : 'o grupo'} e um lugar para ensaiar.` : 'Tem gente, tem lugar para ensaiar e falta você.'} Ensaio todo sábado — ${semanaCheia(c) ? 'e a sua semana já está apertada' : 'e alguma coisa da semana vai ter de ceder'}.`,
    opcoes: [
      { id: 'entrar', texto: 'Entrar', resolver: c => ({ texto: 'No primeiro ensaio, ninguém acertou a entrada. No terceiro, quase todo mundo.', memoria: null, efeito: () => { const d = MODS_ARTE[c.v.fatos['projeto_convite'] ?? 0]; delete c.v.fatos['projeto_convite']; criarProjeto(c.v, c.r, d, c.p.amigo?.id); } }) },
      { id: 'recusar', texto: 'Recusar: é só por gosto', resolver: c => { delete c.v.fatos['projeto_convite']; return { texto: 'Você continuou tocando do seu jeito, no seu tempo.', memoria: null }; } }
    ]
  },

  /* =============================================================== ESCOLA */
  {
    id: 'esc_selecao_if', tipo: 'decisao', idade: [13, 16], tema: 'escola', manual: true, repetir: 0,
    titulo: c => cap(textoLocal(c.v, 'provaTecnica')),
    texto: c => {
      const ofs = cursosDoIf(c);
      const escolas = [...new Map(ofs.map(o => [o.inst.chave, o.inst])).values()];
      const quem = escolas.map(e => `${e.nome} (${e.sobre}: ${listaNatural(ofs.filter(o => o.inst.chave === e.chave).map(o => nomeCurto(o.curso)))})`);
      return `${capRota(paisDaVida(c.v))}: dia inteiro, laboratório — e um diploma de técnico junto com o ${c.v.era ? educacaoDaVida(c.v).medio.do : 'do ensino médio'}. ${quem.length > 1 ? `Abriram seleção: ${listaNatural(quem)}.` : `Abriu seleção: ${quem[0] ?? 'a escola técnica'}.`} A prova é concorrida.`;
    },
    opcoes: [0, 1, 2, 3].map(k => ({
      id: `curso${k}`,
      texto: (c: Ctx) => { const x = cursosDoIf(c)[k]; return x ? `Tentar ${nomeCurto(x.curso)}${new Set(cursosDoIf(c).map(o => o.inst.chave)).size > 1 ? ` — ${x.inst.nome}` : ''}` : '—'; },
      disponivel: (c: Ctx) => (cursosDoIf(c)[k] ? true : false),
      resolver: (c: Ctx) => selecaoIf(c, k)
    })).concat([{ id: 'nao', texto: () => 'Não fazer a prova', disponivel: () => true, resolver: () => ({ texto: 'Você seguiu na escola de sempre.', memoria: null }) } as never])
  },
  {
    id: 'esc_olimpiada', tipo: 'acontecimento', idade: [10, 17], tema: 'escola', repetir: 3,
    // A OBMEP chega a toda escola pública: a medalha pode vir sem preparação. Quem se prepara (a atividade) tem o próprio caminho (`formacao`).
    quando: c => ofertaExisteAgora('olimpiada') && !!c.v.educacao.basica && !c.v.rotinas.some(r => r.id === 'olimpiada') && habilidade(c.v, 'exatas') >= 60 && c.r.chance(0.35),
    narrar: c => {
      const ouro = habilidade(c.v, 'exatas') >= 78;
      const texto = c.vezes === 0 ? `Ganhou uma medalha ${ouro ? 'de prata' : 'de bronze'} na ${textoLocal(c.v, 'olimpiada')}. O nome saiu num cartaz na entrada da escola.` : `Mais uma medalha na olimpíada de matemática${ouro ? ' — dessa vez, entre as melhores do estado' : ''}.`;
      return { texto, relevancia: c.vezes === 0 ? 'biografia' : 'cotidiano', tom: 'bom', efeito: () => { fato(c, 'medalha_obmep'); registrarVivencia(c.v, 'olimpiada', { area: 'exatas', feito: `medalha ${ouro ? 'de prata' : 'de bronze'}` }); ganharMedalha73(c.v, OLIMPIADA_DA_ESCOLA73, ouro ? 'prata' : 'bronze'); feliz(c, 4); const f = c.v.caminhos.frentes.exatas; if (f) f.interesse = clamp(f.interesse + 10); if (c.vezes === 0) marcar(c.v, 'conquista', texto, 2, { dominio: 'exatas' }); } };
    }
  },
  {
    id: 'esc_feira_ciencias', tipo: 'acontecimento', idade: [10, 17], tema: 'escola', repetir: 3,
    quando: c => c.v.rotinas.some(r => r.id === 'clube_ciencias') && habilidade(c.v, 'ciencias') >= 45 && c.r.chance(0.5),
    narrar: c => {
      const ganhou = habilidade(c.v, 'ciencias') >= 58;
      const texto = ganhou ? `O projeto do clube de ciências ${c.r.pick(['— um filtro de água de garrafa PET —', '— um sensor de chuva feito de sucata —', '— uma horta que se rega sozinha —'])} ganhou a feira regional.` : 'O projeto do clube de ciências foi para a feira da cidade. Não ganhou, mas um professor da universidade parou para perguntar.';
      return { texto, relevancia: 'biografia', tom: 'bom', efeito: () => { const f = c.v.caminhos.frentes.ciencias; if (f) f.interesse = clamp(f.interesse + 8); if (ganhou) { marcar(c.v, 'conquista', texto, 2, { dominio: 'ciencias' }); registrarVivencia(c.v, 'ciencias', { area: 'ciencias', feito: 'prêmio na feira regional' }); } } };
    }
  },
  {
    id: 'esc_gremio_eleicao', tipo: 'acontecimento', idade: [13, 17], tema: 'escola',
    quando: c => c.v.rotinas.some(r => r.id === 'gremio') && habilidade(c.v, 'lideranca') >= 38,
    narrar: c => { const texto = `Foi ${c.g('eleito presidente', 'eleita presidenta', 'eleite presidente')} do grêmio, com uma chapa montada na hora do recreio.`; return { texto, relevancia: 'biografia', tom: 'bom', efeito: () => { marcar(c.v, 'conquista', texto, 2, { dominio: 'lideranca' }); fato(c, 'gremio_eleito'); registrarVivencia(c.v, 'gremio', { feito: 'presidência do grêmio' }); } }; }
  },

  /* ============================================================= MILITAR */
  {
    id: 'mil_alistamento', tipo: 'decisao', idade: [16, 27], tema: 'lugar', garantido: true,
    // Só onde o serviço é obrigatório (o alistamento de todos) ou seletivo (o registro, e a convocação por sorteio); onde é voluntário, a farda é concurso.
    // O alistamento é de quem tem a NACIONALIDADE do país onde mora (o estrangeiro residente não é convocado), na idade do país.
    // VIDA 25 · BUG-01: o alistamento só chama quem a lei chama — os homens; as mulheres, só onde e desde quando a janela
    // voluntária existe (Brasil: 2025). Antes, toda mulher de 18 recebia a decisão, em qualquer ano (até em 1988, com o
    // texto "Desde 2025...").
    quando: c => !c.v.justica?.prisao && c.v.fatos['piloto74'] === undefined && perfilDaVida(c.v).militar.servico !== 'voluntario' && idade(c.v) === perfilDaVida(c.v).militar.idade && temNacionalidade(c.v, paisDaVida(c.v)) && chamadoAoAlistamento(c.v),
    titulo: 'O alistamento',
    texto: c => comADuracao(c, (() => {
      const m = perfilDaVida(c.v).militar;
      if (m.alistamento) return c.v.eu.genero === 'masculino' ? m.alistamento.masculino : m.alistamento.feminino;
      if (!convocadoPorLei(c.v)) return 'Para as mulheres, o serviço militar é voluntário: as vagas são poucas e há seleção.';
      return m.servico === 'seletivo'
        ? 'O registro militar é obrigatório no ano dos 18; a convocação é por sorteio, e rara. Na ficha, uma pergunta: você deseja servir?'
        : m.convocacao ? 'Fila no posto de alistamento, exame, entrevista. Aqui quase todo mundo serve, e todos sabem disso. Ainda assim, há a pergunta: você deseja servir?'
        : 'Fila no posto de alistamento, formulário, exame. Na ficha, uma pergunta: você deseja servir?';
    })()),
    opcoes: [
      { id: 'servir', texto: c => (convocadoPorLei(c.v) ? 'Dizer que quer servir' : 'Alistar-se como voluntári' + c.g('o', 'a', 'e')), resolver: c => alistar(c, (convocadoPorLei(c.v) ? convocacaoDaqui(c)[0] : 0.3) * fatorDoServico(c), true) },
      { id: 'tanto_faz', texto: c => (convocadoPorLei(c.v) ? 'Não fazer questão' : 'Não se alistar'), consequencia: c => (convocadoPorLei(c.v) && perfilDaVida(c.v).militar.convocacao ? 'O mais provável é ser chamado do mesmo jeito.' : undefined), resolver: c => (convocadoPorLei(c.v) ? alistar(c, convocacaoDaqui(c)[1] * fatorDoServico(c)) : { texto: perfilDaVida(c.v).militar.alistamento ? 'Você deixou o site fechado.' : 'Você não se inscreveu.', memoria: null }) }
    ]
  },
  {
    id: 'mil_engajar', tipo: 'decisao', idade: [18, 29], tema: 'trabalho', prioritario: true, prioridade: 4, repetir: 1, // VIDA 70: urgente (4): a pergunta vem no ano em que o serviço acaba, sem esperar o seguinte
    quando: c => ['soldado_ep', 'cabo_ep'].includes(c.v.trabalho.atual?.ocupacaoId ?? '') && c.v.t - c.v.trabalho.atual!.tInicio >= 12 && !cumprindoInicial(c.v) && (c.v.t - (c.v.caminhos.militar?.tIngresso ?? c.v.trabalho.atual!.tInicio)) < 96,
    titulo: c => (primeiraBaixa(c) ? (mesesDoInicial(c.v) === 12 ? 'Fim do ano no quartel' : 'Fim do serviço militar') : 'Mais um ano de farda?'),
    texto: c => {
      const anos = Math.floor((c.v.t - (c.v.caminhos.militar?.tIngresso ?? c.v.t)) / 12);
      return `${primeiraBaixa(c) ? (mesesDoInicial(c.v) === 12 ? 'O ano de serviço acabou.' : `O serviço acabou em ${mesEAno(dataDaBaixa(c.v))}: foram ${duracaoEmPalavras(mesesDoInicial(c.v))}.`) : `${anos} anos de temporário, de um máximo de oito.`} O sargento perguntou quem quer engajar e ficar mais um ano. ${['medio', 'tecnico', 'superior_incompleto', 'superior'].includes(c.v.educacao.escolaridade) ? 'Alguns colegas estudam à noite para a escola de sargentos — lá, a carreira tem estabilidade.' : 'Sem o ensino médio, a escola de sargentos fica fora de alcance.'}`;
    },
    opcoes: [
      { id: 'engajar', texto: 'Engajar por mais um ano', comportamento: { disciplina: 1 }, consequencia: c => (c.v.caminhos.militar?.empregoGuardado ? 'O emprego que estava guardado deixa de esperar: engajar é escolha.' : 'Mais um ano de soldo, sem estabilidade.'),
        resolver: c => ({ texto: 'Mais um ano de farda, de formatura às seis e de soldo no fim do mês.', memoria: 'Engajou por mais um ano no quartel.', relevancia: 'cotidiano', efeito: () => perderEmpregoGuardado(c.v) }) },
      { id: 'carreira', texto: 'Engajar e estudar para a escola de sargentos', comportamento: { disciplina: 2 }, disponivel: c => (['medio', 'tecnico', 'superior_incompleto', 'superior'].includes(c.v.educacao.escolaridade) && idade(c.v) <= 24 ? true : 'Pede ensino médio e menos de 25 anos.'),
        consequencia: c => `O estudo entra na semana, à noite.${c.v.caminhos.militar?.empregoGuardado ? ' O emprego guardado deixa de esperar.' : ''}`,
        resolver: c => ({ texto: 'Apostila no armário do alojamento, estudo depois do toque de silêncio.', memoria: temFato(c.v, 'plano_carreira_militar') ? null : 'No quartel, começou a estudar para seguir carreira.', efeito: () => { perderEmpregoGuardado(c.v); fato(c, 'plano_carreira_militar'); if (!c.v.rotinas.some(r => r.id === 'estudar_concurso')) c.v.rotinas.push({ id: 'estudar_concurso', tInicio: c.v.t, nivel: 1 }); } }) },
      { id: 'baixa', texto: 'Dar baixa', consequencia: c => (c.v.caminhos.militar?.empregoGuardado ? 'Sai com o certificado de reservista e volta ao emprego que ficou guardado.' : 'Sai com o certificado de reservista.'),
        resolver: c => ({ texto: 'Você devolveu a farda e saiu pelo portão de sempre, agora sem voltar.', memoria: null, efeito: () => { const t = dataDaBaixa(c.v); encerrarEmprego(c.v, 'baixa do serviço militar', t); marcar(c.v, 'fim_carreira', 'Deu baixa do serviço militar.', 2, { t }); c.v.fatos['mil_baixa'] = t; escrever(c.v, { t, texto: primeiraBaixa(c) ? `Deu baixa depois de ${duracaoEmPalavras(mesesDoInicial(c.v))} de serviço militar.` : 'Deu baixa depois do serviço militar.', relevancia: 'biografia', tema: 'trabalho', escolha: true }); restaurarEmpregoGuardado(c.v); } }) }
    ]
  },

  /* ========================================================= MEIA-CARREIRA */
  {
    id: 'car_estagnacao', tipo: 'decisao', idade: [30, 58], tema: 'trabalho', repetir: 8, peso: 4,
    quando: c => {
      const e = c.v.trabalho.atual;
      if (!e || e.clientela !== undefined || e.posAposentadoria || e.formacaoAte || temFato(c.v, 'aceitou_estabilidade_' + e.ocupacaoId)) return false;
      const oc = ocupacao(e.ocupacaoId);
      // VIDA 71: quem escreve, dança ou toca em orquestra não tem mesa nem crachá; a escada deles é a obra.
      if (oc.promocao === 'antiguidade' || ehCompetidor(oc) || ['literatura', 'danca', 'orquestra'].includes(oc.trilha)) return false;
      return (c.v.t - (e.tPosto ?? e.tInicio)) >= 72;
    },
    titulo: c => `${Math.floor((c.v.t - (c.v.trabalho.atual!.tPosto ?? c.v.trabalho.atual!.tInicio)) / 12)} anos no mesmo lugar`,
    texto: c => `Os mesmos horários, o mesmo caminho até o trabalho: ${nomeOcupacao(c.v, ocupacao(c.v.trabalho.atual!.ocupacaoId))} há anos. ${horizonte(c.v) ?? ''}`,
    opcoes: [
      { id: 'estudar', texto: 'Voltar a estudar para destravar', comportamento: { disciplina: 1 },
        resolver: c => ({ texto: 'Você abriu o site de cursos numa noite de domingo e não fechou mais.', memoria: 'Decidiu voltar a estudar depois de anos parado no mesmo cargo.', relevancia: 'biografia', efeito: () => fato(c, 'plano_estudar') }) },
      { id: 'outra_empresa', texto: 'Procurar outra empresa',
        resolver: c => {
          const oc = ocupacao(c.v.trabalho.atual!.ocupacaoId);
          const alvo = degrausAcima(oc).find(x => elegibilidade(c.v, x).grau === 'permitido') ?? oc;
          const achou = c.r.chance(0.55);
          if (achou) novaOportunidade(c.v, { tipo: 'vaga', ocupacaoId: alvo.id, meses: 12, chave: 'troca_empresa', bonus: 0.2, titulo: 'Uma vaga lá fora', texto: `Depois de alguns currículos, uma empresa chamou: ${nomeOcupacao(c.v, alvo)}${alvo.id === oc.id ? ', por um salário melhor' : ''}.` });
          return { texto: achou ? 'Os currículos saíram. Uma resposta veio — está em "Ao seu alcance".' : 'Os currículos saíram. As respostas, não.', memoria: null };
        } },
      { id: 'mudar', texto: 'Mudar de área', comportamento: { coragem: 1 },
        resolver: c => {
          const alt = autonomoPossivel(c) ?? OCUPACOES.filter(x => x.trilha !== ocupacao(c.v.trabalho.atual!.ocupacaoId).trilha && !x.concurso && !x.entrada && elegibilidade(c.v, x).grau === 'permitido').sort((a, b) => b.salario - a.salario)[0];
          if (alt) novaOportunidade(c.v, { tipo: 'vaga', ocupacaoId: alt.id, meses: 12, chave: 'mudar_area', bonus: 0.15, titulo: 'Outra área', texto: `O que você sabe fazer abre uma porta diferente: ${nomeOcupacao(c.v, alt)}.` });
          return { texto: alt ? 'Você começou a olhar para o que sabe fazer além do cargo. Havia uma porta.' : 'Você procurou uma saída. Por ora, nenhuma cabia no que você sabe fazer — estudar talvez abra.', memoria: null, efeito: () => fato(c, 'quis_mudar_area') };
        } },
      { id: 'ficar', texto: 'Está bom assim',
        resolver: c => ({ texto: 'A estabilidade também é uma escolha. Você fez a sua.', memoria: null, efeito: () => { c.v.fatos['aceitou_estabilidade_' + c.v.trabalho.atual!.ocupacaoId] = c.v.t; marcar(c.v, 'estagnacao', `Escolheu ficar como ${nomeOcupacao(c.v, ocupacao(c.v.trabalho.atual!.ocupacaoId))}.`, 1); } }) }
    ]
  },
  {
    id: 'des_longo', tipo: 'decisao', idade: [20, 62], tema: 'trabalho', repetir: 3, prioritario: true, prioridade: 1,
    // Só para quem PROCURA (quem escolheu viver do que juntou não manda currículo): `intencao`.
    quando: c => semOcupacao(c.v) && !c.v.educacao.matricula && mesesProcurando(c.v) >= 24,
    titulo: c => `${Math.floor(mesesProcurando(c.v) / 12)} anos procurando trabalho`,
    texto: c => `Currículo enviado para tudo quanto é lugar. ${c.v.rotinas.some(r => r.id === 'bico') ? 'Os bicos seguram parte das contas.' : 'As contas chegam do mesmo jeito.'} ${parceiro(c.v) ? `${parceiro(c.v)!.p.nome} pergunta, com cuidado, o que você pensa fazer.` : ''}`,
    opcoes: [
      { id: 'qualquer', texto: 'Aceitar o que aparecer', disponivel: c => (melhorEntrada(c) ? true : 'Nem isso apareceu por aqui.'),
        resolver: c => { const oc = melhorEntrada(c); if (!oc) return { texto: 'Quando você foi atrás, o cenário já era outro. Ficou para depois.', memoria: null }; return { memoria: null, ...contratacaoDoEvento(c.v, c.r, oc, 'necessidade', `Você aceitou a primeira vaga que disse sim: ${nomeOcupacao(c.v, oc)}.`, { depois: e => { escrever(c.v, { texto: `${textoDeContratacao(c.v, oc, e)} Abaixo do que esperava, acima de nada.`, relevancia: 'marco', tema: 'trabalho' }); } }) }; } },
      { id: 'estudar', texto: 'Voltar a estudar', comportamento: { disciplina: 1 },
        resolver: c => ({ texto: 'Um curso técnico, uma qualificação, uma faculdade à noite: você foi ver o que cabia.', memoria: 'Desempregado, decidiu voltar a estudar.'.replace('Desempregado', c.g('Desempregado', 'Desempregada', 'Desempregade')), efeito: () => fato(c, 'plano_estudar') }) },
      { id: 'cidade', texto: 'Tentar a vida numa cidade maior', comportamento: { coragem: 1 },
        disponivel: c => (nivelDeOferta(c.v.moradia.municipioId) >= 2 ? false : custa(c, custoDeMudanca(c.v.moradia.municipioId, capitalDoEstado(c.v.moradia.municipioId)), 'Não há dinheiro nem para a mudança.')),
        resolver: c => ({ texto: 'Uma mala, um endereço de conhecido, a rodoviária de madrugada.', memoria: null, efeito: () => { const d = capitalDoEstado(c.v.moradia.municipioId); c.v.financas.conta -= custoDeMudanca(c.v.moradia.municipioId, d); mudarAgora(c.v, d, 'atrás de trabalho'); marcar(c.v, 'mudanca_cidade', `Mudou-se para ${municipio(d).nome} atrás de trabalho.`, 2); marcarFato(c.v, 'mudou_por_trabalho'); } }) },
      { id: 'conta', texto: 'Trabalhar por conta', disponivel: c => (autonomoPossivel(c) ? true : false),
        resolver: c => { const oc = autonomoPossivel(c); if (!oc) return { texto: 'Quando você foi atrás, o cenário já era outro. Ficou para depois.', memoria: null }; return { memoria: null, ...contratacaoDoEvento(c.v, c.r, oc, 'por_conta', `Você imprimiu uns cartões e avisou todo mundo: ${nomeOcupacao(c.v, oc)}, atende em casa.`, { depois: e => { escrever(c.v, { texto: textoDeContratacao(c.v, oc, e), relevancia: 'marco', tema: 'trabalho' }); } }) }; } },
      { id: 'procurar', texto: 'Continuar procurando', resolver: () => ({ texto: 'Mais um mês de currículo. Mais um.', memoria: null }) },
      // Quem tem como viver do que juntou pode parar de procurar — a escolha fica dita, e a procura deixa de pesar.
      { id: 'parar', texto: 'Parar de procurar e viver do que juntou', disponivel: c => (podeTentar(podeDeclararIntencao(c.v, 'nao_procurar')) ? true : false),
        resolver: c => ({ texto: 'Você parou de mandar currículo. O que juntou paga a vida; o tempo, agora, é seu.', memoria: 'Parou de procurar trabalho e passou a viver do que juntou.', efeito: () => declararIntencao(c.v, 'nao_procurar') }) }
    ]
  },
  {
    id: 'neg_aperto', tipo: 'decisao', idade: [18, 80], tema: 'trabalho', prioritario: true, prioridade: 2, repetir: 2,
    quando: c => (c.v.caminhos.negocio?.anosNoVermelho ?? 0) >= 2 && c.v.caminhos.negocio?.estado !== 'fechado',
    titulo: c => `${c.v.caminhos.negocio!.nome} no vermelho`,
    texto: c => {
      const n = c.v.caminhos.negocio!;
      const p = presencaDe(n);
      const conta = p === 'online' ? 'A taxa da plataforma e o estoque parado não esperam' : p === 'obra' ? 'A equipe e o material não esperam' : p === 'atendimento' ? 'O aluguel da sala e os horários vazios não esperam' : n.emCasa ? 'O fornecedor não espera' : 'O aluguel do ponto não espera';
      return `Dois anos de ${p === 'online' ? 'pedido fraco' : p === 'atendimento' ? 'agenda vazia' : p === 'obra' ? 'pouca obra' : 'movimento fraco'}. ${conta}; o fornecedor já liga duas vezes. ${parceiro(c.v) ? `${parceiro(c.v)!.p.nome} não diz nada, mas faz as contas na mesa da cozinha.` : ''}`;
    },
    opcoes: [
      { id: 'fechar', texto: c => (presencaDe(c.v.caminhos.negocio!) === 'online' ? 'Tirar a loja do ar, pagando quem tem de receber' : 'Fechar com dignidade, pagando quem tem de receber'),
        consequencia: () => 'O prejuízo para aqui: o que foi perdido não volta, mas a dívida não cresce mais e o nome fica limpo.',
        resolver: c => ({ texto: presencaDe(c.v.caminhos.negocio!) === 'online' ? 'Você tirou a loja do ar numa terça-feira à noite.' : presencaDe(c.v.caminhos.negocio!) === 'rua' ? 'Você baixou a porta de ferro pela última vez numa terça-feira.' : 'Você avisou os últimos clientes e encerrou as atividades.', memoria: null, efeito: () => { const dono = !!donoIntegral(c.v); fecharNegocio(c.v, 'o movimento não pagou as contas'); if (dono) encerrarEmprego(c.v, 'fechou o negócio'); estresse(c, 6); } }) },
      { id: 'insistir', texto: 'Insistir, com o dinheiro guardado', comportamento: { disciplina: 1 },
        consequencia: c => `Sai ${moeda(local(c, 5000))} do que você guardou; o movimento costuma reagir. Se não reagir, o aperto volta.`,
        disponivel: c => custa(c, local(c, 5000), 'Não há dinheiro guardado para isso.'),
        resolver: c => ({ texto: 'Você pôs mais dinheiro e mais horas. O movimento reagiu um pouco.', memoria: null, efeito: () => { pagarGuardado(c.v, local(c, 5000)); const n = c.v.caminhos.negocio!; n.clientela = clamp(n.clientela + 16); if (donoIntegral(c.v)) c.v.trabalho.atual!.clientela = n.clientela; n.anosNoVermelho = 0; estresse(c, 8); } }) },
      { id: 'emprestimo', texto: 'Pegar um empréstimo para atravessar o ano', comportamento: { coragem: 1 },
        consequencia: c => `Entra ${moeda(local(c, 15000))} no caixa, em 36 parcelas. A dívida é sua: fica mesmo se o negócio fechar.`,
        resolver: c => ({ texto: 'O gerente do banco aprovou. O caixa respirou, e a parcela entrou na conta do mês.', memoria: null, efeito: () => { emprestimoDoAperto(c.v, local(c, 15000)); const n = c.v.caminhos.negocio!; n.clientela = clamp(n.clientela + 6); if (donoIntegral(c.v)) c.v.trabalho.atual!.clientela = n.clientela; n.anosNoVermelho = 0; estresse(c, 6); } }) },
      { id: 'mudar', texto: 'Mudar o jeito de vender', comportamento: { coragem: 1 },
        consequencia: () => 'Uma aposta: metade das vezes o movimento volta forte; na outra metade, quase nada muda.',
        resolver: c => {
          const n = c.v.caminhos.negocio!;
          const deu = c.r.chance(0.5);
          const como = ({ online: 'Anúncio novo, catálogo refeito, frete mais barato', atendimento: 'Horário estendido, parceria com quem indica, preço de pacote', obra: 'Orçamento mais enxuto, visita no mesmo dia, garantia por escrito', rua: n.tipo === 'lanchonete' ? 'Entrega por aplicativo, promoção no bairro, cardápio novo' : n.tipo === 'salao' ? 'Pacotes, horário estendido, promoção para quem traz amiga' : n.tipo === 'oficina' ? 'Revisão com preço fechado, leva-e-traz, orçamento por mensagem' : 'Promoção no bairro, vitrine nova, vendas por mensagem' } as const)[presencaDe(n)];
          return { texto: deu ? `${como}: funcionou mais do que você esperava.` : `${como}. O movimento não mudou.`, memoria: null, efeito: () => { n.clientela = clamp(n.clientela + (deu ? 20 : 3)); if (donoIntegral(c.v)) c.v.trabalho.atual!.clientela = n.clientela; n.anosNoVermelho = deu ? 0 : 1; } };
        } },
      { id: 'enxugar', texto: c => { const f = c.v.caminhos.negocio?.equipe?.[c.v.caminhos.negocio.equipe.length - 1]; return f && c.v.pessoas[f.pessoaId] ? `Enxugar: demitir ${c.v.pessoas[f.pessoaId].nome}, quem entrou por último` : 'Enxugar a equipe'; },
        disponivel: c => ((c.v.caminhos.negocio?.equipe?.length ?? 0) > 0 ? true : false),
        consequencia: () => 'A folha fica menor já no mês que vem; quem fica trabalha mais, e a casa atende menos gente.',
        resolver: c => ({ texto: presencaDe(c.v.caminhos.negocio!) === 'rua' ? 'A folha ficou menor. O salão, mais silencioso.' : 'A folha ficou menor. O trabalho, mais pesado para quem ficou.', memoria: null, tom: 'ruim', efeito: () => { const n = c.v.caminhos.negocio!; const f = n.equipe![n.equipe!.length - 1]; demitirFuncionario(c.v, f.pessoaId); n.anosNoVermelho = 1; } }) },
      { id: 'vender', texto: 'Tentar vender enquanto vale alguma coisa',
        consequencia: () => 'Sai por uns 70% do que vale hoje — se aparecer comprador. Negócio no vermelho vende mal.',
        resolver: c => { const n = c.v.caminhos.negocio!; const valor = Math.round(valorDoNegocio(c.v, n) * 0.7 / 1000) * 1000; return { texto: valor > 0 ? `Apareceu um comprador, pagando pouco: ${moeda(valor)}.` : 'Ninguém quis comprar um negócio no vermelho.', memoria: null, efeito: () => { if (valor > 0) venderNegocio(c.v, valor); } }; } }
    ]
  },

  /* ============================================== O TRABALHO ACONTECE (mundo) */
  {
    id: 'car_reconhecimento', tipo: 'acontecimento', idade: [20, 64], tema: 'trabalho', repetir: 6, peso: 3,
    quando: c => { const e = c.v.trabalho.atual; return !!e && e.contrato !== 'eletivo' && e.clientela === undefined && e.desempenho >= 76 && !e.formacaoAte && !ehCompetidor(ocupacao(e.ocupacaoId)) && noTrabalho(c.v, 'chefia', 'organizacao') && !temFato(c.v, `reconhecido_${e.ocupacaoId}_${e.tPosto ?? e.tInicio}`); },
    narrar: c => {
      const e = c.v.trabalho.atual!;
      const texto = c.r.pick([
        `Na reunião de fim de ano, a chefia ${e.empregador.replace(/^o /, 'do ').replace(/^a /, 'da ').replace(/^(uma|um) /, 'de $1 ')} citou o seu trabalho como exemplo. O nome entrou na conversa da próxima promoção.`,
        'Um projeto difícil saiu bem por sua causa, e todo mundo ficou sabendo.',
        'Passaram a mandar os casos mais complicados direto para você.'
      ]);
      return { texto, relevancia: 'biografia', tom: 'bom', efeito: () => { fato(c, `reconhecido_${e.ocupacaoId}_${e.tPosto ?? e.tInicio}`); feliz(c, 3); } };
    }
  },
  {
    id: 'car_novato', tipo: 'acontecimento', idade: [30, 64], tema: 'trabalho', repetir: 10, peso: 2,
    quando: c => { const e = c.v.trabalho.atual; return !!e && e.contrato !== 'eletivo' && e.clientela === undefined && !ehCompetidor(ocupacao(e.ocupacaoId)) && noTrabalho(c.v, 'colegas') && (c.v.trabalho.experiencia[ocupacao(e.ocupacaoId).trilha] ?? 0) >= 144; },
    narrar: c => ({ texto: c.r.pick(['Puseram um novato para aprender o serviço com você. Na primeira semana, você se viu repetindo frases que ouviu vinte anos atrás.', 'Uma estagiária nova passou a andar atrás de você com um caderninho.', 'Chamaram você para treinar a turma que acabava de entrar.']), relevancia: 'biografia', efeito: () => { const f = c.v.caminhos.frentes.lideranca; if (f) f.interesse = clamp(f.interesse + 5); } })
  },
  {
    id: 'car_automacao', tipo: 'acontecimento', idade: [18, 64], tema: 'trabalho', repetir: 8,
    quando: c => { const e = c.v.trabalho.atual; const oc = e && ocupacao(e.ocupacaoId); return !!oc?.declinio && anoDe(c.v.t) >= oc.declinio; },
    narrar: c => ({ texto: ocupacao(c.v.trabalho.atual!.ocupacaoId).trilha === 'comercio' ? 'Chegaram os caixas de autoatendimento. Metade da equipe foi remanejada; a outra metade, dispensada.' : 'A linha ganhou máquinas novas que fazem sozinhas o que três pessoas faziam. Os colegas passaram a contar quem sobraria.', relevancia: 'biografia', tom: 'ruim', efeito: () => estresse(c, 6) })
  },
  {
    id: 'car_curso_empresa', tipo: 'acontecimento', idade: [20, 58], tema: 'trabalho', repetir: 7,
    // REWORK 11 · Fase B: "a empresa" só onde há empresa (`temEmpresa`): no serviço público é o órgão; na farda, a
    // corporação; a companhia do artista não entra. ESP-11.7: nem o atleta nem a comissão técnica de clube (o curso
    // deles é a licença). (A condição de empresa vem depois do sorteio: a sequência de números de quem já recebia o
    // acontecimento não muda.)
    quando: c => { const e = c.v.trabalho.atual; return !!e && ['clt', 'servidor', 'militar'].includes(e.contrato) && !ehCompetidor(ocupacao(e.ocupacaoId)) && !semVocabularioCorporativo(e) && !TRILHAS_ARTISTICAS.has(ocupacao(e.ocupacaoId).trilha) && noTrabalho(c.v, 'organizacao') && e.desempenho >= 55 && c.r.chance(0.5) && (temEmpresa(e) || temOrgao(e)); },
    narrar: c => {
      const e = c.v.trabalho.atual!;
      const oc = ocupacao(e.ocupacaoId);
      const quem = temEmpresa(e) ? 'A empresa pagou' : e.contrato === 'militar' ? 'A corporação mandou a turma para' : 'O órgão ofereceu';
      return { texto: c.r.pick([`${quem} um curso de atualização em ${ROTULO_TRILHA[oc.trilha] ?? 'na área'}. Três semanas de aula à noite.`, 'Veio uma certificação nova obrigatória; a turma inteira estudou junta nas sextas.', 'Um sistema novo chegou ao trabalho. Quem aprendeu primeiro virou referência.']), relevancia: 'cotidiano', efeito: () => { const e = c.v.trabalho.atual!; e.desempenho = clamp(e.desempenho + 4); } };
    }
  },
  {
    id: 'aut_cliente_grande', tipo: 'acontecimento', idade: [20, 75], tema: 'trabalho', repetir: 6, peso: 2,
    // REWORK 11 · ATR-08: artista não tem "cliente grande" (o trabalho grande dele é a produção, o show, a obra).
    quando: c => { const e = c.v.trabalho.atual; return !!e && (e.clientela ?? 0) >= 45 && !TRILHAS_ARTISTICAS.has(ocupacao(e.ocupacaoId).trilha); },
    narrar: c => ({ texto: c.r.pick(['Um cliente grande fechou com você e indicou outros três.', 'Um mês de agenda cheia por causa de um único cliente satisfeito que falou bem de você.', 'Apareceu um trabalho grande, desses que pagam o ano. Deu conta.']), relevancia: 'biografia', tom: 'bom', efeito: () => { const e = c.v.trabalho.atual!; e.clientela = clamp((e.clientela ?? 40) + 6); c.v.financas.conta += Math.round(e.salario * 1.5); } })
  },
  {
    id: 'aut_mes_fraco', tipo: 'acontecimento', idade: [20, 75], tema: 'trabalho', repetir: 5,
    quando: c => { const e = c.v.trabalho.atual; return !!e && e.clientela !== undefined && !TRILHAS_ARTISTICAS.has(ocupacao(e.ocupacaoId).trilha) && (e.clientela < 35 || c.r.chance(0.3)); },
    narrar: c => ({ texto: c.r.pick(['Três meses fracos seguidos. Você aprendeu a guardar dinheiro nos meses bons.', 'Um cliente antigo sumiu sem pagar.', 'Apareceu gente nova fazendo o mesmo serviço, cobrando mais barato.']), relevancia: 'cotidiano', tom: 'ruim', efeito: () => { const e = c.v.trabalho.atual!; e.clientela = clamp((e.clientela ?? 30) - 5); } })
  },
  {
    id: 'car_vendas_meta', tipo: 'acontecimento', idade: [18, 64], tema: 'trabalho', repetir: 5,
    quando: c => { const e = c.v.trabalho.atual; return !!e && ['comercio', 'vendas'].includes(ocupacao(e.ocupacaoId).trilha) && habilidade(c.v, 'vendas') >= 50 && e.desempenho >= 60; },
    narrar: c => ({ texto: 'Bateu a meta do ano antes de novembro. A comissão pagou as férias.', relevancia: 'cotidiano', tom: 'bom', efeito: () => { c.v.financas.conta += Math.round(c.v.trabalho.atual!.salario * 1.2); } })
  },

  /* ========================================================= APOSENTADORIA */
  {
    id: 'apo_segunda_feira', tipo: 'decisao', idade: [50, 90], tema: 'trabalho', prioritario: true, prioridade: 2,
    quando: c => !!c.v.trabalho.aposentadoria && c.v.t - c.v.trabalho.aposentadoria.t <= 12 && c.v.t > c.v.trabalho.aposentadoria.t && !temFato(c.v, 'bpc'),
    titulo: 'A primeira segunda-feira',
    texto: c => `O despertador tocou por costume e você não tinha para onde ir.${c.v.trabalho.historico.length ? ` Foram muitos anos de ${ROTULO_TRILHA[ocupacao(c.v.trabalho.historico[c.v.trabalho.historico.length - 1].ocupacaoId).trilha] ?? 'trabalho'}.` : ''} O dia inteiro pela frente.`,
    opcoes: [
      { id: 'antiga', texto: c => { const d = frenteAntiga(c); return d ? `Voltar a ${VERBOS[d] ?? 'fazer o que fazia'}` : 'Voltar a uma coisa antiga'; }, disponivel: c => (frenteAntiga(c) ? true : false),
        resolver: c => { const d = frenteAntiga(c); if (!d) return { texto: 'Quando você foi atrás, o cenário já era outro. Ficou para depois.', memoria: null }; return { texto: 'As mãos lembraram antes da cabeça.', memoria: `Aposentado, voltou a ${VERBOS[d] ?? 'praticar'}.`.replace('Aposentado', c.g('Aposentado', 'Aposentada', 'Aposentade')), efeito: () => { if (!c.v.rotinas.some(r => r.id === d)) c.v.rotinas.push({ id: d, tInicio: c.v.t, nivel: 1 }); marcar(c.v, 'retomada', `Voltou a ${VERBOS[d] ?? 'praticar'} depois de aposentar.`, 2, { dominio: d as never }); } }; } },
      { id: 'voluntario', texto: 'Oferecer o que sabe como voluntário', comportamento: { generosidade: 1 },
        resolver: c => ({ texto: 'A associação do bairro aceitou na hora. Tinha fila de coisas para fazer.', memoria: null, efeito: () => { if (!c.v.rotinas.some(r => r.id === 'voluntariado')) c.v.rotinas.push({ id: 'voluntariado', tInicio: c.v.t, nivel: 1 }); } }) },
      { id: 'conta', texto: 'Continuar trabalhando por conta', disponivel: c => (autonomoPossivel(c) ? true : false),
        resolver: c => { const oc = autonomoPossivel(c); if (!oc) return { texto: 'Quando você foi atrás, o cenário já era outro. Ficou para depois.', memoria: null }; return { memoria: null, ...contratacaoDoEvento(c.v, c.r, oc, 'aposentado', 'Aposentado no papel; na agenda, nem tanto.'.replace('Aposentado', c.g('Aposentado', 'Aposentada', 'Aposentade')), { ajuste: { posAposentadoria: true }, depois: () => { escrever(c.v, { texto: `Depois de aposentar, seguiu trabalhando por conta como ${nomeOcupacao(c.v, oc)}.`, relevancia: 'biografia', tema: 'trabalho' }); } }) }; } },
      { id: 'descansar', texto: 'Descansar, sem plano', resolver: c => ({ texto: 'Café sem pressa, jornal inteiro, cochilo depois do almoço. Por enquanto, basta.', memoria: null, efeito: () => feliz(c, 3) }) }
    ]
  }
];

/** VIDA 15: o material de cada modalidade (a natação não tem chuteira). */
const EQUIPO15: Record<string, string> = { futebol: 'chuteira', futsal: 'chuteira de salão', natacao: 'touca e óculos', atletismo: 'sapatilha', volei: 'joelheira', basquete: 'tênis de quadra', tenis: 'raquete', lutas: 'luva e faixa' };
const VERBOS: Record<string, string> = { musica: 'tocar', futebol: 'jogar bola', volei: 'jogar vôlei', basquete: 'jogar basquete', tenis: 'jogar tênis', teatro: 'fazer teatro', danca: 'dançar', desenho: 'desenhar', escrever: 'escrever', natacao: 'nadar', lutas: 'treinar', xadrez: 'jogar xadrez', fotografia: 'fotografar', cozinhar: 'cozinhar', leitura: 'ler' };

function frenteAntiga(c: Ctx): string | undefined {
  const cand = Object.entries(c.v.caminhos.frentes)
    .filter(([d, f]) => f && f.auge >= 35 && modeloRotina(d) && !c.v.rotinas.some(r => r.id === d) && podeComecarRotina(c.v, d, 1).grau === 'permitido')
    .sort((a, b) => (b[1]!.auge) - (a[1]!.auge));
  return cand[0]?.[0];
}

function semanaCheia(c: Ctx): boolean {
  const d = MODS_ARTE[c.v.fatos['projeto_convite'] ?? 0];
  return podeComecarRotina(c.v, d, 3).grau === 'incompativel';
}

/** Peneira antiga (save anterior às etapas): um clique, pela habilidade. */
function peneira(c: Ctx, ajuste: number) {
  const d = mod(c);
  const passou = fazerPeneira(c.v, c.r, d, ajuste);
  if (passou) {
    c.v.fatos['convite_base'] = c.v.t;
    const texto = `Passou na ${d === 'futebol' ? 'peneira' : 'seletiva'}.`;
    marcar(c.v, 'oportunidade', texto, 3, { dominio: d });
    return { texto: roteiroDaSeletiva60(d)?.lista.passou ?? 'No fim do dia, chamaram seu nome. Poucos nomes foram chamados.', memoria: `${texto} Chamaram poucos nomes; o seu foi um deles.`, relevancia: 'marco' as const, tom: 'bom' as const, abrir: { id: 'esp_base' } };
  }
  return { texto: roteiroDaSeletiva60(d)?.lista.naoPassou ? `${roteiroDaSeletiva60(d)!.lista.naoPassou} ${roteiroDaSeletiva60(d)!.lista.volta}` : 'Chamaram outros nomes. Na volta, o ônibus pareceu mais comprido.', memoria: `Não passou na ${d === 'futebol' ? 'peneira' : 'seletiva'} do clube.`, relevancia: 'biografia' as const, tom: 'ruim' as const };
}

/** Uma etapa da peneira em andamento; no fim, o resultado com a fala do treinador. */
function etapaDaPeneira(c: Ctx, k: number): Resultado {
  const pr = c.v.caminhos.processo;
  if (!pr || pr.tipo !== 'peneira') return { texto: 'O teste já tinha acabado.', memoria: null };
  const etapa = ETAPAS_PENEIRA[pr.atual];
  pr.etapas[pr.atual] = { id: etapa.id, resposta: etapa.opcoes[k].id };
  if (pr.via !== 'amador') { const m = pr.dominio ?? mod(c); pr.bonus += pesoDaSituacao66(situacaoDaSeletiva66(m, c.v.id, c.v.fatos[`peneiras_${m}`] ?? 0, etapa.id), etapa.opcoes[k].id); }
  if (etapa.opcoes[k].id === 'familia') pr.via = 'familia';
  pr.atual += 1;
  if (pr.atual < ETAPAS_PENEIRA.length) return { texto: '', memoria: null, reabrir: true };
  const d = pr.dominio ?? mod(c);
  const lugar = pr.municipioId ?? lugarPeneira(c);
  const notas = { comeco: pr.etapas[0]?.resposta, final: pr.etapas[1]?.resposta };
  c.v.caminhos.processo = undefined;
  c.v.fatos[`peneiras_${d}`] = (c.v.fatos[`peneiras_${d}`] ?? 0) + 1;
  const amador = pr.via === 'amador';
  const res = avaliarPeneira(c.v, c.r, d, lugar, notas, pr.bonus, amador);
  const antes = [...c.v.caminhos.devolutivas].reverse().find(x => x.tipo === 'peneira' && x.dominio === d && !x.passou);
  const fala = falaDoTreinador(d, res, antes?.falta && ['tecnica', 'fisico', 'leitura', 'nervos'].includes(antes.falta) ? antes.falta as 'tecnica' : undefined);
  const nome = d === 'futebol' ? 'peneira' : 'seletiva';
  if (pr.via === 'familia') { const g = P.genitor(c.v)[0]; if (g) lembrarCom(c.v, g.id, `Foi junto na ${nome}.`, 'apoio', 2); }
  // Um dia de teste também é treino.
  const f = c.v.caminhos.frentes[d];
  if (f) f.meses += 2;
  const doLugar = pr.lugar ? doClube(pr.lugar) : 'do clube';
  // A régua da técnica fica guardada: a próxima devolutiva diz se o treino apareceu.
  const tec = lerTecnica(c.v, d);
  const comparacao = tec.desde && !res.passou ? ` ${tec.desde}` : '';
  const caminho = !res.passou && (res.falta === 'tecnica' || res.fraco === 'tecnica') ? ` A técnica está "${tec.palavra}".` : '';
  const vr61 = pr.via !== 'amador' ? variacaoDaSeletiva61(d, `${c.v.id}:${Math.floor(c.v.t / 12)}`) : undefined;
  registrarDevolutiva(c.v, { tipo: 'peneira', titulo: `A ${nome} ${doLugar}${vr61 ? ` · ${vr61.rotulo}` : d === 'futebol' && !amador ? ` · ${nomePosicao(c.v, posicaoSugerida(c.v))}` : ''}`, texto: `${fala}${caminho}${comparacao}`, passou: res.passou, perto: res.perto, falta: res.passou ? undefined : res.falta, dominio: d, nivel: tec.nivel });
  if (res.passou && amador) {
    // A rota amadora: não há base para ir — o clube pequeno oferece o contrato do time de cima.
    entrarPeloAmador(c.v, d, lugar, pr.lugar ?? nomeDeClube(lugar, `${c.v.id}:amador`, d));
    return { texto: `No fim da semana, o treinador chamou você na sala. ${fala} ${d === 'futebol' ? 'O clube quer você no elenco adulto.' : `A equipe quer você ${portaAmadora(d).elenco === 'a equipe adulta' ? 'na equipe adulta' : 'no elenco adulto'}.`}`, memoria: null, tom: 'bom', abrir: { id: 'esp_contrato' } };
  }
  if (res.passou) {
    c.v.fatos['convite_base'] = c.v.t;
    c.v.fatos['peneira_lugar'] = municipioIndice(lugar);
    c.v.fatos['peneira_mod'] = MODS.indexOf(d);
    // VIDA 28: o convite é DO CLUBE DO TESTE — a modalidade, a cidade e o nome exatos (fonte única: `conviteDaBase`).
    c.v.caminhos.conviteBase = { clube: pr.lugar ?? nomeDeClube(lugar, `${c.v.id}:${c.v.t}`, d), municipioId: lugar, dominio: d, t: c.v.t };
    const texto = `Passou na ${nome} ${doLugar}.`;
    marcar(c.v, 'oportunidade', texto, 3, { dominio: d });
    // O convite vem na hora: passar é ser chamado — a resposta (ir ou ficar) é do jogador, e a tela não volta a mostrar "chegar a uma base".
    return { texto: `${roteiroDaSeletiva60(d)?.lista.passou ?? 'No fim do dia, chamaram seu nome. Poucos nomes foram chamados.'} ${fala}`, memoria: `${texto} ${roteiroDaSeletiva60(d) ? 'Poucos ficaram; você foi um deles.' : 'Chamaram poucos nomes; o seu foi um deles.'}`, relevancia: 'marco', tom: 'bom', abrir: { id: 'esp_base' } };
  }
  const tentativas = c.v.fatos[`peneiras_${d}`] ?? 1;
  marcar(c.v, 'fracasso', `Não passou na ${nome} ${doLugar} (${NOME_MOD[d] ?? d}). ${fala}`, 2, { dominio: d });
  abalar(c.v, `a ${nome} que não deu`, -5, 3);
  // Quem ficou perto pode ser chamado de novo mais cedo.
  if (res.perto) c.v.caminhos.ultimas[`peneira_${d}`] = c.v.t - 12;
  const depois = res.perto
    ? tentativas < 3 ? ' Pediram para você voltar no ano que vem.' : ''
    : res.falta === 'idade' ? '' : res.falta === 'tecnica' ? ' Um programa de fundamentos com treinador (dura um ano) trabalha exatamente a técnica — e a próxima peneira vê.' : ' Ainda dá para treinar e tentar outra.';
  return {
    texto: `${roteiroDaSeletiva60(d)?.lista.naoPassou ?? naoPassouNoFutebol66(tentativas - 1) ?? 'Chamaram outros nomes.'} ${fala}${caminho}${comparacao}${depois}`,
    memoria: `Não passou na ${nome} ${doLugar}. ${fala}`,
    relevancia: 'biografia', tom: 'ruim'
  };
}

/**
 * Os cursos do médio integrado na cidade (FIX pós-playtest humano): as escolas técnicas PÚBLICAS de lá que juntam o
 * médio, cada uma com o catálogo dela (`sistemas/ensinoTecnico` — a rota do país, o perfil da escola). Até quatro
 * portas, alternando entre as escolas (a mesma cidade mostra as mesmas). Antes: 3 de uma lista fixa de 5, no mundo todo.
 */
const capRota = (pais: string) => { const x = rotaTecnica(pais).via.replace(/^(o|a) /, ''); return x.charAt(0).toUpperCase() + x.slice(1); };
const feminina = (nome: string) => /^(Escola|Escuela|Berufsschule)/.test(nome);
const em = (nome: string) => `${feminina(nome) ? 'na' : 'no'} ${nome}`;
const doNome = (nome: string) => `${feminina(nome) ? 'da' : 'do'} ${nome}`;
function cursosDoIf(c: Ctx) {
  const oferta = ofertaIntegrada(c.v.moradia.municipioId);
  const porEscola = new Map<string, typeof oferta>();
  for (const o of oferta) porEscola.set(o.inst.chave, [...(porEscola.get(o.inst.chave) ?? []), o]);
  const filas = [...porEscola.values()];
  const out: typeof oferta = [];
  for (let k = 0; out.length < 4 && filas.some(f => f.length > k); k++) for (const f of filas) if (f[k] && out.length < 4) out.push(f[k]);
  return out;
}
const nomeCurto = (x: { nome: string }) => x.nome.replace(/^Técnico em /, '').replace(/ \(tecnólogo\)$/, '');

function selecaoIf(c: Ctx, k: number) {
  const escolha = cursosDoIf(c)[k];
  const cc = escolha.curso;
  // A prova compara com quem está na mesma série: vai bem quem vai bem na escola.
  // A preparação que um professor ofereceu e a medalha da olimpíada também contam (`formacao`).
  const chance = clamp(0.3 + ((c.v.educacao.basica?.desempenho ?? 50) - 55) / 40 + (c.v.educacao.postura === 'dedicada' ? 0.08 : 0) + pesoNaSelecaoDoIf(c.v), 0.05, 0.85);
  if (c.r.chance(chance) && c.v.educacao.basica) {
    return {
      texto: `Passou. No começo do ano letivo, começa ${rotaTecnica(paisDaVida(c.v)).via} em ${nomeCurto(cc)}, ${em(escolha.inst.nome)}.`,
      memoria: `Passou na seleção ${doNome(escolha.inst.nome)}: ${nomeCurto(cc)}.`,
      relevancia: 'marco' as const, tom: 'bom' as const,
      efeito: () => { const b = c.v.educacao.basica!; b.integrado = cc.id; b.integradoInst = escolha.inst.chave; b.rede = 'publica'; if (b.etapa === 'fundamental2') { b.etapa = 'medio'; b.serie = 1; } marcar(c.v, 'ingresso', `${capRota(paisDaVida(c.v))} (${curso(cc.id).nome}, ${escolha.inst.nome}).`, 3); }
    };
  }
  return { texto: 'A lista saiu e seu nome não estava. O médio seguiu na escola de sempre.', memoria: `Não passou na seleção ${doNome(escolha.inst.nome)} (${nomeCurto(cc)}).`, relevancia: 'biografia' as const, tom: 'ruim' as const };
}

/** VIDA 70: a farda ainda é a do serviço inicial (o tempo obrigatório acabou neste último ano, e ninguém engajou)? */
const primeiraBaixa = (c: Ctx) => { const m = c.v.caminhos.militar; return !!m && c.v.t - m.tIngresso - mesesDoInicial(c.v) < 12; };

/** VIDA 70: o texto do alistamento diz quanto dura o serviço no país (quando já não disse). */
function comADuracao(c: Ctx, texto: string): string {
  const dura = duracaoEmPalavras(duracaoDoServico(c.v));
  const oferecido = duracaoEmPalavras(duracaoDoServico(c.v, { voluntario: true }));
  if (oferecido !== dura) return `${texto} O serviço dura ${dura}; para quem se oferece, ${oferecido}.`;
  return texto.includes(dura) ? texto : `${texto} O serviço dura ${dura}.`;
}

function alistar(c: Ctx, chance: number, quis = false) {
  const dura = duracaoEmPalavras(duracaoDoServico(c.v, { voluntario: quis }));
  const aptoFisico = c.v.corpo.saude >= 50;
  if (aptoFisico && c.r.chance(chance)) {
    return {
      texto: `Na lista de convocados, o seu nome. ${cap(dura)} de quartel pela frente.`,
      memoria: convocadoPorLei(c.v) ? `Foi ${c.g('convocado', 'convocada', 'convocade')} para o serviço militar: ${dura} no quartel da região.` : `Foi incorporada ao serviço militar voluntário: ${dura} de quartel.`.replace('incorporada', c.g('incorporado', 'incorporada', 'incorporade')),
      relevancia: 'marco' as const,
      // O serviço é obrigatório; o que fazer com a faculdade, o negócio ou a base, o jogador escolhe (`compromissos`).
      efeito: () => { propor(c.v, c.r, { tipo: 'servico_militar', ...(quis ? { voluntario: true } : {}) }); }
    };
  }
  if (!convocadoPorLei(c.v)) return { texto: 'A seleção foi concorrida. O seu nome não saiu na lista de incorporação.', memoria: 'Alistou-se voluntariamente, mas não foi selecionad' + c.g('o', 'a', 'e') + ' para o serviço militar.', relevancia: 'biografia' as const };
  const dispensa = perfilDaVida(c.v).militar.alistamento?.dispensa ?? ['Não foi convocado: a lista daquele ano não chegou ao seu nome.', 'Fez o registro militar e não foi convocado.'];
  return { texto: dispensa[0], memoria: dispensa[1], relevancia: 'cotidiano' as const };
}

/** VIDA 68: a chance de ser chamado no país (quem quer, quem não faz questão); num conflito, chamam mais. */
const convocacaoDaqui = (c: Ctx): [number, number] => {
  const [a, b] = perfilDaVida(c.v).militar.convocacao ?? [0.45, 0.05];
  const g = conflitoNoMes68(c.v.id, paisDaVida(c.v), c.v.t)?.intensidade ?? 0;
  return g >= 2 ? [Math.min(0.99, a + 0.05), Math.min(0.95, b + 0.15)] : [a, b];
};

/** Onde o serviço é seletivo, a convocação é sorteio e rara. */
const fatorDoServico = (c: Ctx) => (perfilDaVida(c.v).militar.servico === 'seletivo' ? 0.25 : 1);

void NEGOCIOS; void abrirNegocio; void editaisAbertos; void idadePessoa; void experienciaNaTrilha;
