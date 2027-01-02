/**
 * Um ano de vida.
 *
 * O ano é preenchido primeiro pela VIDA SISTÊMICA — o corpo, a escola, o
 * trabalho, a casa, as pessoas, os processos em curso — e só depois pelo
 * conteúdo: marcos garantidos, situações disparadas pelo estado (um pedido de
 * namoro, um bebê que nasceu) e, se sobrar espaço, algo sorteado do mundo.
 * Silêncio é permitido: nem todo ano precisa de uma história.
 */

import { abrirCaderneta77 } from './v77/caderneta77';
import { TESTAMENTO57 } from './sistemas/ganchos57';
import { porqueDaMorte55 } from './v55/saude/corpo55';
import { processarEquipes32 } from './v32/equipes/equipe32';
import { iniciativaDasDimensoes, processarRelacoes28 } from './sistemas/relacoes28';
import { processarBoatos29 } from './sistemas/boatos29';
import { processarVidas19 } from './v19/npcs/vidas19';
import { processarConectada19 } from './v19/conectada/conectada19';
import { processarHaras19 } from './v19/haras/haras19';
import { processarAgro19 } from './v19/agro/agro19';
import { processarAutomobilismo20 } from './v20/automobilismo/automobilismo20';
import { processarPosCarreira26 } from './v26/carreira/posCarreira26';
import { processarHobbies26 } from './v26/hobby/hobbyCaminho26';
import { processarEsports25 } from './v25/esports/esports25';
import { processarClube20 } from './v20/clubes/clubes20';
import { processarOrg31 } from './v31/esports/org31';
import { processarJeito } from './sistemas/convivio126';
import { processarPersonalizacao } from './sistemas/personalizacao';
import { fotografarEvolucao, praticandoPor } from './sistemas/progressao';
import { cansacoNosEstudos, faixaDaSemana, estudaAgora } from './sistemas/semana';
import { agendaDaSemana, presencaNaEscola, presencaNoCurso, presencaNoEstudo, processarAgenda } from './sistemas/agenda';
import { processarEstetica } from './sistemas/estetica';
// VIDA 17: registra as cirurgias do corpo (e o ano delas) no catálogo da clínica.
import './v17/saude/cirurgias17';
import { processarCoisas } from './sistemas/coisas';
import { educacaoDaVida } from './mundo/vida';
import { processarMundo } from './sistemas/migracao';
import type { Rng } from './rng';
import { entrarNaVida, paisDaVida } from './mundo/vida';
import { clamp, rngDe } from './rng';
import { fama30DoAno } from './v30/fama/rede30';
import { anoDoOficio30 } from './v30/oficio/oficio30';
import { vidaDe30DoAno } from './conteudo/acontecimentos30Vida';
import type { Retorno, Vida } from './tipos';
import { escrever, idade, transacao } from './nucleo';
import { morreEsteAno, processarCorpo } from './sistemas/corpo';
import { desenvolverPessoa } from './sistemas/pessoa';
import { evoluirCorpo24 } from './sistemas/silhueta';
import { processarOrigem } from './sistemas/origem';
import { processarFormacao } from './sistemas/formacao';
import { processarIndependencia } from './sistemas/independencia';
import { processarEstilo } from './sistemas/estilo';
import { processarFamiliaDeOrigem, processarConcepcao, processarGestacoes, processarMortes, processarPaternidade } from './sistemas/familia';
import { processarDescendentes, processarPartosDaFamilia } from './sistemas/filhos';
import { processarLuto } from './sistemas/luto';
import { alvoCabeca, alvoHumor, registrarEstado } from './sistemas/estado';
import { processarCurso, processarEscola, processarOab } from './sistemas/escola';
import { depoisDoCurso129 } from './sistemas/estudos129';
import { processarParalelas, tempoParaAObra } from './sistemas/paralelas';
import { processarMente27 } from './v27/mente/mente27';
import { processarAcademia } from './sistemas/academia';
import { processarHabilitacoes } from './sistemas/habilitacoes';
import { processarTrabalho } from './sistemas/trabalho';
import { processarProfissao } from './sistemas/profissao';
import { processarPolitica } from './sistemas/politica';
import { processarRotinas } from './sistemas/rotinas';
import { processarHobbies129 } from './sistemas/hobbies129';
import { processarFundamentos } from './sistemas/perseguir';
import { processarPrisao } from './sistemas/prisao';
import { processarMundoVivo } from './sistemas/mundoVivo';
import { processarMundo14 } from './v14/mundo/mundo14';
import { processarConquistas14 } from './v14/conquistas/conquistas';
import { processarJustica14 } from './v14/justica/justica14';
import { vidaDeCrencas14 } from './v14/crencas/crencas';
import { processarDependencias14 } from './v14/crencas/dependencias14';
import { processarMoveis14 } from './v14/moveis/moveis14';
import { processarConcursos } from './sistemas/concurso';
import { processarEsporte, treinoProfissional } from './sistemas/esporte';
import { processarLesoes } from './sistemas/lesoes';
import { processarSobrecarga } from './sistemas/sobrecarga';
import { processarNotoriedade } from './sistemas/notoriedade';
import { processarArte } from './sistemas/arte';
import { processarAudiovisual } from './sistemas/audiovisual';
import { processarSituacoes } from './sistemas/situacoes';
import { processarTecnico } from './sistemas/tecnico';
import { processarNegocio } from './sistemas/negocio';
import { processarOportunidades } from './sistemas/oportunidades';
import { rodarGanchosAntesDoAno43, rodarGanchosDoAno39 } from './sistemas/ganchosDoAno39';
import { naEstrada70 } from './sistemas/estrada70';
import { contarQuemDivide71 } from './sistemas/divide70';
import { conhecerGente, envelhecerConhecidos, limparApertos, processarSocial, recalcularConvivio } from './sistemas/social';
import { processarRomance, surgirInteresse } from './sistemas/romance';
import { processarIniciativas } from './sistemas/iniciativas';
import { processarCelular15 } from './v15/celular/celular15';
import { processarEspolio21 } from './v21/crime/espolio21';
import { processarOficio21 } from './v21/carreiras/oficio21';
import { processarFama21 } from './v21/fama/fama21';
import { processarOficio16 } from './v16/oficios/oficios16';
import { processarReligiao16 } from './v16/religiao/religiao16';
import { processarExposicao } from './sistemas/exposicao';
import { processarProcessos } from './sistemas/processos';
import { fotografar, processarDinheiro } from './sistemas/dinheiro';
import { avancarEconomia } from './sistemas/economia';
import { processarEra } from './eras/ano';
import { processarVeiculos } from './sistemas/veiculos';
import { processarImoveis } from './sistemas/imoveis';
import { processarColecao } from './sistemas/colecao';
import { processarExoticos } from './sistemas/exoticos';
import { processarParalelos } from './sistemas/paralelos';
import { processarClandestinos } from './sistemas/clandestinos';
import { processarEmpresas } from './sistemas/empresas';
import { reavaliarEmpresas14 } from './v14/empresas/empresas14';
import { processarFortuna129, vidaEconomicaDoAno129 } from './sistemas/fortuna129';
import { mundoReage13 } from './sistemas/reconhecimento13';
import { processarPets } from './sistemas/pets';
import { processarObrigacoes } from './sistemas/obrigacoes';
import { acomodar74 } from './sistemas/alojamento74';
import { partilhar, registroDaPartilha } from './sistemas/sucessao';
import { processarJustica } from './sistemas/justica';
import { processarIlicito } from './sistemas/ilicito';
import { processarServicos } from './sistemas/servicosPorFora';
import { processarEquipe, atualizarReputacao } from './sistemas/equipe';
import { processarPausa } from './sistemas/pausa';
import { processarRural } from './sistemas/rural';
import { processarFazendas18 } from './v18/rural/fazenda18';
import { terraDaFamilia } from './v18/rural/acoes18';
import { processarTransformacao } from './sistemas/carreira';
import { efetivarMudancaMilitar } from './sistemas/militar';
import { abrirDecisao, abrirProximaDaFila, aplicarAcontecimento, candidatos, conteudoPorId, decisoesDoAno, montarFila, ineditoNoLugar76, preparar, sortear, vidaComumDoAno, vidaDe15DoAno, vidaPorFasesDoAno, vidaQueDevolveDoAno } from './conteudo/motor';
import { contexto } from './conteudo/base';
import { CATALOGO } from './conteudo/catalogo';
import type { Conteudo } from './conteudo/base';
// REWORK 4 (por último: não muda a ordem de inicialização dos módulos que já vinham antes).
import { processarRedes } from './sistemas/redes';
import { processarVidaEstudantil } from './sistemas/vidaEstudantil';
import { processarEstresseProlongado } from './sistemas/estresseProlongado';
import { processarConhecimento } from './sistemas/conhecimento';
import { processarBolsaDeAtleta } from './sistemas/naFormacao';
import { processarConvivio } from './sistemas/convivio';
import { processarTribunal } from './sistemas/tribunal';
import { processarSubmundo } from './sistemas/submundo';
import { processarCarreiraCriminal, processarLegado } from './sistemas/carreiraCriminal';
import { processarEncomendas } from './sistemas/encomendas';
import { processarRede } from './sistemas/redeCriminal';
import { processarFaccoes } from './sistemas/faccoes';
import { processarConflitosCriminais } from './sistemas/conflitosCriminais';
import { processarPoderInterno } from './sistemas/poderInterno';
import { processarMercadoCriminal } from './sistemas/mercadoCriminal';
import { processarVidaDupla } from './sistemas/vidaDupla';
// REWORK 12.25: a vida de quem é procurado se registra em `justica` ao carregar (como o tribunal).
import './sistemas/defesa';
import { processarTrio } from './sistemas/afetosAdultos';
import { processarAliancas } from './sistemas/aliancas';
import { processarTreinadorDeGoleiros } from './sistemas/treinadorDeGoleiros';
import { processarMargem } from './sistemas/margem';
import { processarApostas } from './sistemas/apostas';
import { processarApostas18 } from './v18/apostas/apostas18';
import { processarEcos } from './sistemas/ecos';
import { processarDistantes, processarIndiretos } from './sistemas/indiretos';
import { processarSeguroDesemprego } from './sistemas/seguroDesemprego';
import { fixarEstatura } from './sistemas/modalidades';
import { processarMagoas } from './sistemas/magoas';
import { processarAfetos } from './sistemas/afetos';
import { presenteDeAniversario } from './sistemas/dinheiroDaCrianca';

export interface ResumoDoAno {
  idade: number;
  entradas: string[];
}

export function avancarAno(vida: Vida): Retorno {
  entrarNaVida(vida);
  if (vida.morte) return { vida, aviso: { texto: 'Esta vida terminou.', tom: 'neutro' } };
  // VIDA 13 · Ações: o resultado que ficou na tela sai; a decisão do ano que esperava atrás dele abre (o ano não anda por cima).
  if (vida.desfecho13 || (!vida.momento && vida.fila?.some(x => x.t <= vida.t))) {
    vida = transacao(vida, v => { delete v.desfecho13; abrirProximaDaFila(v); }).vida;
    if (vida.momento) return { vida, aviso: { texto: 'Há uma decisão esperando por você.', tom: 'neutro' } };
  }
  if (vida.momento) return { vida, aviso: { texto: 'Há uma decisão esperando por você.', tom: 'neutro' } };
  // Uma escolha de trajetória pendente (duas coisas que não cabem juntas) não fica esquecida: vira pergunta antes do ano andar.
  if (vida.caminhos.pendente && !vida.caminhos.pendente.perguntado) {
    const { vida: comPergunta } = transacao(vida, (v, r) => { const d = conteudoPorId('comp_conflito'); if (d && d.tipo === 'decisao') abrirDecisao(v, d, contexto(v, r)); });
    if (comPergunta.momento) return { vida: comPergunta, aviso: { texto: 'Há uma escolha esperando por você.', tom: 'neutro' } };
  }
  const { vida: nova } = transacao(vida, (v, r) => {
    // Um processo seletivo só existe com a etapa aberta; sem ela, acabou.
    if (v.caminhos.processo) v.caminhos.processo = undefined;
    // Uma escolha que foi perguntada e ficou sem resposta (a pergunta sumiu) é uma oferta que passou.
    if (v.caminhos.pendente?.perguntado) v.caminhos.pendente = undefined;
    viverAno(v, r);
  });
  return { vida: nova };
}

function viverAno(v: Vida, r: Rng): void {
  const inicioBio = v.biografia.length;
  v.t += 12;
  // ERAS HISTÓRICAS: a moeda e o salário mínimo do texto do ano são os do mês de agora.
  if (v.era) entrarNaVida(v);
  // VIDA 43: o que a temporada, a campanha e a empresa não jogaram se resolve antes de o ano contar.
  rodarGanchosAntesDoAno43(v, r);
  // A economia do país anda antes de tudo (e não depende de nada que a pessoa fez).
  const ec = avancarEconomia(v.economia, v.t, paisDaVida(v));
  // ERAS HISTÓRICAS: a série real da economia, as trocas de moeda e os acontecimentos do Brasil (antes do mundo).
  if (v.era) processarEra(v, ec);
  processarMundo14(v, ec); // VIDA 14: os acontecimentos mundiais do ano (choques, pandemia, marcos) e os efeitos ativos
  processarMoveis14(v); // VIDA 14: o depósito cobra; a mobília do proprietário de um aluguel que acabou fica lá
  processarDependencias14(v); // VIDA 14: o uso que vira problema — progressão, custo, tratamento, recuperação, recaída
  processarJustica14(v); // VIDA 14: as causas cíveis do ano (a demissão, a empresa, o carro, o nome) e as sentenças

  // O que a semana do ano faz pela pessoa (treino, leitura) vale no MESMO ano: vem antes do corpo e da escola.
  praticandoPor('vida', () => desenvolverPessoa(v, r));
  // VIDA 24: o corpo (gordura, músculo) anda um pouco na direção do que a vida pede — depois do condicionamento do ano.
  evoluirCorpo24(v);
  processarCorpo(v, r);
  // A vista que pede óculos (a família compra, na infância).
  processarEstilo(v);
  processarLuto(v);
  limparApertos(v);
  processarPets(v, r);
  processarExoticos(v);
  processarCoisas(v);
  // REWORK 12.4: os lugares dos objetos, o conforto da casa, o gosto, as fases do estilo.
  processarPersonalizacao(v);
  processarMortes(v, r);
  processarIndiretos(v);
  processarDistantes(v);
  processarFamiliaDeOrigem(v, r);
  // A casa de onde a pessoa veio: a folga real, a reserva que cresce ou se gasta, a família que pode precisar.
  processarOrigem(v);
  // REWORK 10.5 · ECO-04: o aniversário com os avós por perto, às vezes, vem com dinheiro no envelope.
  presenteDeAniversario(v);
  // Quem mudou de país: a adaptação, a língua, a naturalização (`migracao`). Quem nunca saiu não passa por aqui.
  processarMundo(v, r);
  // REWORK 9: a semana do ano em horários — o que acontece de fato (as aulas atravessadas viram falta; as atividades
  // sem horário não treinam). Uma conta só, lida pela escola, pelo curso e pelas atividades.
  const semanaDoAno = agendaDaSemana(v);
  // REWORK 9.5 · ROT-03: a dedicação rende o que o estudo em casa achou de horário na semana.
  const estudoDoAno = presencaNoEstudo(v, semanaDoAno);
  const cansaco = cansacoNosEstudos(v);
  praticandoPor('escola', () => processarEscola(v, r, presencaNaEscola(v, semanaDoAno), estudoDoAno, cansaco));
  praticandoPor('curso', () => processarCurso(v, r, presencaNoCurso(v, semanaDoAno), estudoDoAno, cansaco));
  depoisDoCurso129(v); // VIDA 12.9: o jubilamento (reprovações demais cancelam a matrícula)
  // REWORK 10 · ROT-05: a bolsa de atleta se mantém treinando e indo bem no curso (ou acaba).
  processarBolsaDeAtleta(v);
  processarOab(v, r);
  // REWORK 10 · CRI-01: o processo como caminho (o acordo que a acusação oferece, a resposta do recurso).
  processarTribunal(v, r);
  processarJustica(v, r);
  processarPrisao(v);
  praticandoPor('trabalho', () => processarTrabalho(v, r));
  // A segunda trajetória (a paralela) e as pausadas: experiência, freguesia, prazo (`paralelas`).
  praticandoPor('paralela', () => processarParalelas(v));
  // VIDA 27 · §15: a saúde mental como processo (o que pesa, o que protege, quem percebe, a crise e a recuperação).
  praticandoPor('mente27', () => processarMente27(v));
  // A vida acadêmica: projetos que terminam em artigo, orientandos que defendem (`academia`).
  processarAcademia(v);
  // Os cursos de habilitação rara (barco, avião) que terminam no ano (`habilitacoes`).
  processarHabilitacoes(v);
  // Quem vive da arte e guardou tempo para a própria obra pratica mais (o efeito do ritmo leve).
  praticandoPor('obra', () => tempoParaAObra(v));
  praticandoPor('trabalho', () => processarProfissao(v, r));
  processarPolitica(v, r);
  // REWORK 11.5 · POL-05: as alianças e as promessas (os prazos que vencem, o aliado que pede ou rompe).
  processarAliancas(v);
  processarTransformacao(v);
  processarRural(v, r);
  processarPausa(v);
  processarNegocio(v, r);
  praticandoPor('treino', () => treinoProfissional(v, r));
  // O programa de fundamentos ANTES das rotinas: o ano de treino conta como prática (a frente não 'esfria' no mesmo ano).
  praticandoPor('treino', () => processarFundamentos(v));
  // REWORK 9: a agenda da semana (o que não existe mais sai; o conflito novo vira nota) — antes das rotinas, que leem a presença.
  const agendaDoAno = processarAgenda(v);
  processarRotinas(v, r, agendaDoAno.presenca);
  // VIDA 12.9: o instrumento e os marcos dos hobbies (silencioso na biografia; sem acaso).
  processarHobbies129(v);
  processarEstetica(v);
  // A formação como lugar: o que ficou para trás com a escola, o professor que repara.
  processarFormacao(v);
  // REWORK 4: o momento do ano dentro da escola ou do curso (a história interna da formação).
  praticandoPor('escola', () => processarVidaEstudantil(v));
  processarConcursos(v, r);
  efetivarMudancaMilitar(v);
  praticandoPor('treino', () => processarEsporte(v, r, agendaDoAno.presenca));
  // O banco: a temporada de quem dirige um time (clube real, jogos, pressão, contrato, propostas) — `tecnico`.
  processarTecnico(v, r);
  // REWORK 11.5 · ESP-04: o treinador de goleiros (a comissão, o degrau, os técnicos que mudam).
  processarTreinadorDeGoleiros(v);
  // A lesão volta (ou piora) depois da temporada que ela atravessou.
  processarLesoes(v, r);
  praticandoPor('obra', () => processarArte(v, r));
  processarAudiovisual(v, r);
  // A carreira, às vezes, produz um momento (o lance, o caso difícil, o crédito roubado): a escolha vem na fase de conteúdo.
  praticandoPor('acontecimento', () => processarSituacoes(v, r));
  processarProcessos(v, r);
  // REWORK 10.5 · REL-07: o que ficou das brigas (antes de a tensão e o conflito esfriarem no ano social).
  processarMagoas(v);
  recalcularConvivio(v);
  if (!naEstrada70(v)) conhecerGente(v, r); // VIDA 70: na grande viagem, a gente nova é a do caminho
  envelhecerConhecidos(v, r);
  processarSocial(v, r);
  // VIDA 12.6: as promessas de um ano atrás são conferidas (sem sorteio).
  processarJeito(v);
  processarRomance(v, r);
  // REWORK 10.5 · REL-06: a parceria também pode sair do combinado (e você pode descobrir); a intimidade esfria sem contato.
  processarAfetos(v);
  // REWORK 11.5 · REL-22: o trio (a harmonia entre as duas pessoas, os ciúmes, a casa, o dinheiro, a crise).
  processarTrio(v);
  // As outras pessoas também agem: pedem, convidam, cobram, aparecem — e o silêncio do ano passado responde.
  if (!naEstrada70(v)) processarIniciativas(v, r);
  // VIDA 28: as dimensões da relação no ano (a rivalidade que vira respeito, a admiração que se apaga, a lealdade) e o
  // que elas pedem (quem admira de longe procura; o rival fecha a cara; quem dependia cobra o sumiço).
  processarRelacoes28(v);
  iniciativaDasDimensoes(v);
  // VIDA 29: as notícias da sua vida circulam entre as pessoas (por proximidade, relevância, época e jeito de cada uma).
  processarBoatos29(v);
  // VIDA 15: o celular — quem manda mensagem na virada do ano (sorteio derivado: não mexe no acaso da vida).
  processarCelular15(v);
  // VIDA 16: a pasta do ofício e a carreira religiosa fecham o ano (só para quem abriu a pasta / tem a carreira).
  processarOficio16(v);
  processarReligiao16(v);
  // REWORK 10 · Fase C: o que se fez com as pessoas volta (a mentira descoberta, o segredo que vaza, a briga que esfria).
  processarConvivio(v);
  processarExposicao(v, r);
  if (!naEstrada70(v)) surgirInteresse(v, r);
  processarConcepcao(v, r);
  processarGestacoes(v, r);
  // REWORK 11.5 · REL-21: a dúvida sobre a origem de um filho (quem reconhece × quem é), quando há causa.
  processarPaternidade(v);
  processarPartosDaFamilia(v, r);
  processarDescendentes(v, r);
  recalcularConvivio(v);
  processarOportunidades(v, r);
  // VIDA 39: os sistemas do pacote `motor-extras` (o preconceito do dia a dia) se registram aqui.
  rodarGanchosDoAno39(v, r);
  processarMundoVivo(v);
  processarVidas19(v); // VIDA 19: o bolso, a meta, a união, os filhos e os laços de quem importa e não é da casa
  processarConectada19(v); // VIDA 19: o que se disse na rede (o apoio, a indireta) mexe nos laços entre as pessoas do mundo
  // REWORK 12.3 · E1: a equipe do trabalho (quem chefia, os colegas, o mentor, o rival, o reencontro, as sanções).
  processarEquipe(v);
  // VIDA 12.6: a reputação profissional anda com o que o ano mostrou.
  atualizarReputacao(v);
  processarIlicito(v, r);
  // REWORK 12.3 · B2: o que o contratante ocasional encomendou pode vir à tona (sem envolvimento, sem carreira).
  processarServicos(v);
  // REWORK 10 · CRI-01: a trajetória à margem (a confiança do meio, os trabalhos maiores, os atritos, o cerco).
  processarMargem(v);
  // REWORK 11.5 · SUB-11: os ramos do Submundo (a prática, o mercado, a organização, as pessoas com ficha, as cenas).
  processarSubmundo(v);
  // VIDA 21: os bens que vieram do crime — esfriam, ou são achados (o que está em uso e é rastreável, a busca do processo).
  processarEspolio21(v);
  // VIDA 21: os números de cada ofício (os redondos viram lembrança).
  processarOficio21(v);
  // VIDA 21: o reconhecimento de perto (a rádio, a escola, a moção, o jornal da cidade, a freguesia) — sem pedir.
  processarFama21(v);
  processarClandestinos(v, r);
  // REWORK 12.25: o Submundo vivo — as pessoas do caminho, as organizações (que andam sozinhas), as encomendas, a carreira
  // (o patamar, os marcos, a família, a saída aos poucos) e o legado de quem herdou esse nome.
  processarRede(v);
  processarFaccoes(v);
  // REWORK 12.35: o que o mundo do crime fez no ano chega como situação (o confronto, a operação, a perseguição), a política
  // de dentro (o comando contestado, a traição, o boato, os raros), o mercado e a reputação por cidade.
  processarConflitosCriminais(v);
  processarPoderInterno(v);
  processarMercadoCriminal(v);
  processarEncomendas(v);
  processarCarreiraCriminal(v);
  // REWORK 12.35: a vida dupla (o par que decide, os filhos que lembram) e o recomeço de quem saiu.
  processarVidaDupla(v);
  processarLegado(v);
  processarVeiculos(v, r);
  processarImoveis(v, r, ec);
  if (v.fatos['rural18_familia'] === undefined) terraDaFamilia(v, rngDe(v.id, 'familia18')); // VIDA 18: a terra de quem vem do campo
  processarHaras19(v); // VIDA 19: os potros que nascem das coberturas do ano passado (antes do ano da fazenda: entram no rebanho)
  processarFazendas18(v); // VIDA 18: o ano de cada propriedade rural (clima, safra, rebanho, custos) — uma vez, na conta
  processarAgro19(v); // VIDA 19: o crédito de custeio que vence, a fiscalização ambiental, a divisa (pela Justiça de sempre)
  // REWORK 12: a coleção (o mercado das peças) e as empresas (o ano de cada uma; a distribuição cai na conta).
  processarColecao(v, r);
  processarParalelos(v, r);
  processarEmpresas(v, r);
  processarEquipes32(v); // VIDA 32: os times de quadra fundados
  processarOrg31(v); // VIDA 32: a organização de e-sports de que é dono (a liga, o mundial, o caixa, o elenco, a mesa)
  processarClube20(v); // VIDA 20: o clube de que é dono (a temporada da liga, o caixa, o elenco, a base, as obras)
  processarAutomobilismo20(v); // VIDA 20: a temporada nas pistas (do kart à F1), o orçamento, as propostas
  processarEsports25(v); // VIDA 25: a temporada de e-sports (o treino, as competições, as equipes, as propostas)
  processarPosCarreira26(v); // VIDA 26: depois de competir — os convites do ano seguinte ao fim de uma carreira
  processarHobbies26(v); // VIDA 26: o hobby que abre porta (o time amador que chama quem joga videogame há anos)
  // REWORK 10 · JOG-01: a mão esquecida na mesa, e o jogo que virou assunto (antes das contas do ano).
  processarSeguroDesemprego(v);
  processarApostas(v);
  processarApostas18(v); // VIDA 18: a conferência dos bilhetes, as apostas de temporada, o prêmio grande (depois dos anos pesados)
  processarEcos(v);
  fixarEstatura(v);
  reavaliarEmpresas14(v); // VIDA 66: o que mexeu no caixa das empresas depois do ano delas entra no valor
  processarDinheiro(v, r, ec);
  acomodar74(v); // VIDA 74: quem treina longe mora lá (e quem deixou a base voltou)
  processarObrigacoes(v);
  // VIDA 12.9: os patamares da fortuna, a queda, a insolvência e a volta por cima (silencioso quase sempre).
  processarFortuna129(v);
  // A primeira vez que as contas foram todas suas (a transição, não uma data): `independencia`.
  processarIndependencia(v);
  abrirCaderneta77(v);
  // O que o público sabe de você (esporte, obra, mandato, negócio) — depois do ano de cada um.
  processarNotoriedade(v, r);
  // REWORK 4: a rede (quem some perde gente; o comprado pode ser descoberto) e o que se fica sabendo de quem convive.
  processarRedes(v);
  processarConhecimento(v);
  // A semana do ano inteiro, contada: se passou do que cabe, cobra (e a vida pergunta).
  processarSobrecarga(v);
  equilibrarMente(v);
  // REWORK 4: a cabeça no limite por anos passa a conta ao corpo (causal: hábitos, a condição que piora, o risco).
  processarEstresseProlongado(v);
  registrarEstado(v);
  // REWORK 9 · PROG-01: a fotografia do ano (o que andou, por quê) — depois de tudo o que pratica e dá nota.
  fotografarEvolucao(v);
  // REWORK 9.5: a rotina que o ano de fato teve (a mesma semana que a escola, o curso e as atividades leram).
  const foto = v.evolucao?.[v.evolucao.length - 1];
  if (foto && idade(v) >= 4) foto.rotina = { faixa: faixaDaSemana(v), estresse: Math.round(v.mente.estresse), conflitos: agendaDoAno.conflitos.filter(c => c.perda >= 0.05).length, ...(agendaDoAno.conflitos.some(c => c.perda >= 0.05) ? { bateu55: agendaDoAno.conflitos.filter(c => c.perda >= 0.05).sort((a, b) => b.perda - a.perda)[0].texto } : {}), ...(estudaAgora(v) ? { postura: v.educacao.postura, ...(v.educacao.postura === 'dedicada' ? { estudo: Math.round(estudoDoAno * 100) / 100 } : {}) } : {}) };
  // As horas extras valiam para ESTE ano (semana, cabeça, sobrecarga, desempenho); no próximo, é outra escolha.
  v.trabalho.horasExtras = false;
  contarQuemDivide71(v);
  fotografar(v);

  const causa = morreEsteAno(v, r);
  if (causa) {
    // VIDA 57 · fase 14: quem escreveu testamento em vida tem a partilha aberta com o que ele diz (a tela final cumpre).
    const testamento57 = TESTAMENTO57.de?.(v);
    v.morte = { t: v.t, causa, heranca: registroDaPartilha(v, partilhar(v, testamento57)), ...(testamento57 ? { decisoes: testamento57 } : {}) };
    const porque55 = porqueDaMorte55(v, causa);
    // VIDA 55: o que estava datado para depois não aconteceu para quem morreu antes.
    v.biografia = v.biografia.filter(e => e.t <= v.t);
    escrever(v, { texto: `Morreu aos ${idade(v)} anos (${causa}).${porque55 ? ` ${porque55}` : ''}`, relevancia: 'marco', tema: 'morte' });
    v.anoAtual = { acoes: [] };
    return;
  }

  faseDeConteudo(v, r, v.biografia.length - inicioBio);
  v.anoAtual = { acoes: [] };
}

/**
 * Felicidade e estresse tendem a um ponto de equilíbrio que depende da vida
 * real: gente por perto, saúde, dinheiro, trabalho, a semana, perdas
 * recentes, atrito dentro de casa, o que se faz com o tempo livre.
 * Acontecimentos empurram (abalos); o equilíbrio puxa de volta, devagar.
 *
 * As causas e seus pesos moram em `sistemas/estado.ts` — a mesma conta que
 * a tela "Você" lê para dizer o que tem ajudado e o que tem pesado.
 */
function equilibrarMente(v: Vida): void {
  const m = v.mente;
  const humor = alvoHumor(v);
  const cabeca = alvoCabeca(v);
  m.felicidade = clamp(Math.round(m.felicidade * 0.65 + humor * 0.35));
  m.estresse = clamp(Math.round(m.estresse * 0.7 + cabeca * 0.3));
}

/* ---------------------------------------------------------------- Conteúdo */

const FAIXA_DECISAO: [number, number][] = [
  [2, 0], [5, 0.12], [11, 0.3], [17, 0.45], [29, 0.5], [59, 0.42], [200, 0.35]
];
const chanceDeDecisao = (i: number) => FAIXA_DECISAO.find(([max]) => i <= max)![1];

function decidiuRecentemente(v: Vida): boolean {
  return v.biografia.some(e => e.escolha && e.t === v.t - 12 && !e.texto.startsWith(`Fez ${educacaoDaVida(v).o}`));
}

function faseDeConteudo(v: Vida, r: Rng, linhasSistemicas: number): void {
  const i = idade(v);
  let acontecimentos = 0;

  // O mundo age primeiro (marcos, situações disparadas pelo estado, o sorteio); só DEPOIS a vida
  // pergunta — com o estado já mudado. Antes, um acontecimento do mesmo ano podia desfazer a
  // premissa de uma decisão já aberta (a decisão sobre a carreira, e a demissão logo depois).

  // 1. Marcos garantidos que são acontecimentos (desenvolvimento, passagens).
  for (const { c, ctx } of candidatos(v, r, c => !!c.garantido && c.tipo === 'acontecimento')) {
    if (c.tipo === 'acontecimento' && aplicarAcontecimento(v, c, ctx)) acontecimentos++;
  }

  // 2. Acontecimentos disparados pelo estado.
  const prioritarios = candidatos(v, r, c => !!c.prioritario && !c.garantido && c.tipo === 'acontecimento')
    .sort((a, b) => (b.c.prioridade ?? 1) - (a.c.prioridade ?? 1));
  for (const x of prioritarios) {
    if (x.c.tipo === 'acontecimento' && acontecimentos < 2 && preparar(x.c, v, r)) {
      if (aplicarAcontecimento(v, x.c, x.ctx)) acontecimentos++;
    }
  }

  // 3. O mundo: acontecimento sorteado, se o ano ainda comporta.
  const cheio = linhasSistemicas + acontecimentos;
  const chanceAcontecimento = i <= 2 ? 0.45 : cheio >= 4 ? 0.12 : cheio >= 2 ? 0.35 : 0.6;
  if (acontecimentos < 2 && r.chance(chanceAcontecimento)) {
    const x = sortear(v, r, c => c.tipo === 'acontecimento' && !c.prioritario && !c.garantido);
    if (x && x.c.tipo === 'acontecimento') aplicarAcontecimento(v, x.c, x.ctx);
  }

  // 4. As decisões, com o estado de agora: a garantida, a disparada pelo estado, ou uma sorteada.
  const garantida = candidatos(v, r, c => !!c.garantido && c.tipo === 'decisao')[0];
  if (garantida && !v.momento && garantida.c.tipo === 'decisao') abrirDecisao(v, garantida.c, garantida.ctx);
  if (!v.momento) {
    const decisaoPrioritaria = candidatos(v, r, c => !!c.prioritario && !c.garantido && c.tipo === 'decisao')
      .sort((a, b) => (b.c.prioridade ?? 1) - (a.c.prioridade ?? 1))[0];
    if (decisaoPrioritaria && decisaoPrioritaria.c.tipo === 'decisao') abrirDecisao(v, decisaoPrioritaria.c, decisaoPrioritaria.ctx);
  }
  if (!v.momento) {
    let chance = chanceDeDecisao(i);
    if (decidiuRecentemente(v)) chance *= 0.55;
    if (r.chance(chance)) {
      const x = sortear(v, r, c => c.tipo === 'decisao' && !c.prioritario && !c.garantido);
      if (x && x.c.tipo === 'decisao') abrirDecisao(v, x.c, x.ctx);
    }
  }

  // 5. REWORK 11.5 · EVT-01: o resto do ano — as outras decisões disparadas pelo estado, as que esperavam do ano passado e,
  // numa vida cheia, às vezes uma segunda. Abrem uma de cada vez, conferidas de novo (`conteudo/motor.montarFila`).
  montarFila(v);
  abrirProximaDaFila(v);
  vidaComumDoAno(v);
  vidaPorFasesDoAno(v);
  // VIDA 12.6: o que a vida devolve (consequências, família, raros) — sorteio derivado próprio.
  vidaQueDevolveDoAno(v);
  // VIDA 15: as cenas de cada fase e as que leem a história de cada um — sorteio derivado próprio.
  vidaDe15DoAno(v);
  // VIDA 12.9: as cenas de cada faixa de fortuna e das empresas (`acontecimentos129economia`) — sorteio derivado próprio.
  vidaEconomicaDoAno129(v, CATALOGO, preparar, (c0, ctx0) => { const { c, ctx } = ineditoNoLugar76(v, { c: c0, ctx: ctx0 })!; return (c.tipo === 'acontecimento' ? aplicarAcontecimento(v, c, ctx) : (abrirDecisao(v, c, ctx), true)); });
  // VIDA 13 · Fama: os marcos do nome (silencioso) e, às vezes, o mundo reage ao nome ou o passado volta — sorteio derivado.
  mundoReage13(v, CATALOGO, preparar, (c, ctx) => (c.tipo === 'acontecimento' ? aplicarAcontecimento(v, c, ctx) : (abrirDecisao(v, c, ctx), true)));
  // VIDA 14 · Conquistas: os objetivos pessoais (silencioso, salvo a conclusão) e, às vezes, um convite do meio profissional.
  vidaDeCrencas14(v, CATALOGO, preparar, (c, ctx) => (c.tipo === 'acontecimento' ? aplicarAcontecimento(v, c, ctx) : (abrirDecisao(v, c, ctx), true))); // VIDA 14: as datas da fé e as decisões dela
  processarConquistas14(v, CATALOGO, preparar, (c, ctx) => (c.tipo === 'acontecimento' ? aplicarAcontecimento(v, c, ctx) : (abrirDecisao(v, c, ctx), true)));
  // VIDA 30 · §3: o meio vive, a privacidade anda e, num ano sem decisão, às vezes a fama acontece em pessoa.
  // VIDA 30: o ofício depois de competir (os números do ano e, às vezes, uma escolha dele).
  abrirCena30(v, anoDoOficio30(v, !v.momento && !v.fila?.length && decisoesDoAno(v) === 0));
  abrirCena30(v, fama30DoAno(v, !v.momento && !v.fila?.length && decisoesDoAno(v) === 0));
  // VIDA 30 · §4–§5: as experiências de cada fase e as pessoas que reagem — sorteio derivado próprio; decisão só num ano sem nenhuma.
  vidaDe30DoAno(v, CATALOGO, preparar, (c0, ctx0) => { const { c, ctx } = ineditoNoLugar76(v, { c: c0, ctx: ctx0 })!; if (c.tipo === 'decisao') abrirDecisao(v, c, ctx); else aplicarAcontecimento(v, c, ctx); }, !v.momento && !v.fila?.length && decisoesDoAno(v) === 0);
}

export function totalDeConteudo(): { acontecimentos: number; decisoes: number } {
  const acontecimentos = CATALOGO.filter((c: Conteudo) => c.tipo === 'acontecimento').length;
  return { acontecimentos, decisoes: CATALOGO.length - acontecimentos };
}

/** VIDA 30 · §3: abre a cena da fama (o conteúdo que o fluxo do ano ou o convite pediu), conferida de novo; sem ela, a cena sai. */
export function abrirCena30(v: Vida, id: string | undefined): void {
  if (!id) return;
  const c = conteudoPorId(id);
  const ctx = c && c.tipo === 'decisao' && !v.momento ? preparar(c, v, rngDe(v.id, 'cena30_abrir', v.t)) : null;
  if (c && c.tipo === 'decisao' && ctx) abrirDecisao(v, c, ctx); else { if (v.fama30 && id.startsWith('fama30')) delete v.fama30.cena; if (v.oficio30 && id.startsWith('pos30')) delete v.oficio30.cena; }
}
