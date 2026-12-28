/**
 * Comandos do jogador.
 *
 * Toda ação tem uma DISPONIBILIDADE graduada (ver `plausibilidade`) e uma
 * EXECUÇÃO que roda numa transação. A interface pergunta a disponibilidade
 * para mostrar o motivo de um bloqueio; o motor revalida na execução.
 */

import { variar73 } from './sistemas/respostas73';
import { credito71 } from './eras/base/credito71';
import { CORPO57 } from './sistemas/ganchos57';
import { socioPreferido59 } from './sistemas/familiaDaCasa59';
import { disponibilidadeEquipe32, executarEquipe32 } from './v32/equipes/equipe32';
import { epocaNoCredito } from './eras/base/sociedade4';
import { disponibilidade24, executar24, type Op24 } from './v24/acao/acao24';
import { comoAchouAVaga } from './eras/base/contexto';
import { textoDaEpoca } from './eras/base/anacronismos';
import { disponibilidadePersonalizar, normalizarLocais, personalizar, type OpPersonalizar } from './sistemas/personalizacao';
import { disponibilidadeCrianca, executarCrianca, type OqueCrianca } from './sistemas/dinheiroDaCrianca';
import { adultoPaga, aQuemPedir, dependeDosResponsaveis, disponibilidadePedidoDeCompra, executarPedidoDeCompra, respostaDoResponsavel } from './sistemas/pedidosDaCrianca';
import { pararTratamento, podeParaTratamento, redeDeSaude } from './sistemas/saude';
import { praticandoPor } from './sistemas/progressao';
import { disponibilidadeDaAgenda, disponibilidadeDaPostura, executarNaAgenda, limparAgenda, resultadoDaPostura, type OpAgenda } from './sistemas/agenda';
import { disponibilidadeGesto, fazerGesto, type GestoDeMemoria } from './sistemas/memoria';
import { disponibilidadeProcedimento, fazerProcedimento, type Clinica, type IdProcedimento } from './sistemas/estetica';
import { comporTatuagens, disponibilidadeCompor, disponibilidadePedido, disponibilidadeRemover, disponibilidadeRessignificar, disponibilidadeRetocar, removerTatuagem, ressignificarTatuagem, retocarTatuagem, tatuarPedido, type PedidoDeTatuagem } from './sistemas/tatuagens';
import type { Lado } from './dados/tatuagens';
import { disponibilidadeFazerEmCasa, fazerEmCasa, type FazerEmCasa } from './sistemas/casaNoDia';
import { comprarCoisa, disponibilidadeComprarCoisa, disponibilidadeVenderCoisa, venderCoisa } from './sistemas/coisas';
import { educacaoDaVida } from './mundo/vida';
import { noPais } from './mundo/registro';
import type { MotivoMigracao } from './tipos';
import { avaliarMigracao, migrar, pedirNaturalizacao, podeNaturalizar } from './sistemas/migracao';
import { daMoedaLocalDeHoje } from './mundo/moeda';
import { contrair, listaNatural, dinheiro as moeda } from './texto';
import { declararIntencao, patrimonioPagaAVida, podeDeclararIntencao, registrarProcura } from './sistemas/intencao';
import { entrarNaVida, paisDaVida, perfilDaVida } from './mundo/vida';
import { encerrarCarreira, OCUPACOES_DE_ATLETA } from './sistemas/esporte';
import type { Rng } from './rng';
import type { AjusteDeEmprego, EstiloDeVida, Imovel, Pessoa, Produto, Ramo, Retorno, TipoMovimento, Veiculo, Vida } from './tipos';
import { escrever, filhos, idade, idadePessoa, lembrarCom, marcarFato, parceiro, temFato, transacao, vinculosVivos } from './nucleo';
import { bloqueio, podeTentar, PERMITIDO, type Veredito } from './plausibilidade';
import { bloqueioDosNomes73, mudarNome73, nomearNoMomento73, podeMudarNome73, problemaDoNome73 } from './sistemas/nomes73';
import type { Desfecho13 } from './tipos';
import { antesDaAcao13, disponibilidadeDesfecho13, montarDesfecho13, seguirDesfecho13, type OqueDesfecho13 } from './sistemas/desfecho13';
import { recolherDesfecho13 } from './sistemas/anotar13';
import { abrirDecisao, abrirProximaDaFila, candidatos, conteudoPorId, liberarOpcaoPaga, preparar, resolverDecisao } from './conteudo/motor';
import { modeloRotina, nivelModelo, podeComecarRotina } from './sistemas/rotinas';
import { dispHorizonte64, fazerHorizonte64, type OpHorizonte64 } from './v64/horizonte64';
import { fazerEnem, largarEscola, opcoesDeCurso, podeFazerEnem, tentarIngresso, voltarAEstudar, type OpcaoCurso, novaMatricula, fecharNoHistorico, nomeDaMatricula } from './sistemas/escola';
import { anoDe } from './tempo';
import { eDasForcas, aposentar, elegibilidade, encerrarEmprego, nomeOcupacao, podeAposentar, porContaPropria } from './sistemas/trabalho';
import { disponibilidadePerseguir, executarPerseguir, type AcaoPerseguirCmd } from './sistemas/perseguir';
import { inscrever, leituraDoPreparo } from './sistemas/concurso';
import { aceitarOportunidade, recusarOportunidade } from './sistemas/oportunidades';
import { podeAceitarBase30 } from './sistemas/base30';
import { oportunidadeCoerente } from './sistemas/mercados';
import { disponibilidadeVisibilidade, usarVisibilidade, type UsoDaVisibilidade } from './sistemas/visibilidade';
import { abrirNegocio, podeAbrirNegocio } from './sistemas/negocio';
import { marcar } from './sistemas/marcas';
import { aplicarPersonalidade } from './personalidade';
import { contexto } from './conteudo/base';
import { iniciarEntrevista } from './conteudo/desafios';
import { ge } from './texto';
import { OCUPACOES, ocupacao } from './dados/ocupacoes';
import { acertarAluguelAtrasado, aluguelDe, alugar, amigosParaDividir, marcarSaidaDeCasa, opcoesDeAluguel, vereditoAluguel, voltarParaCasaDosPais } from './sistemas/moradia';
import { custoDeMudanca, iniciarAdocao, iniciarCnh, mudarAgora } from './sistemas/processos';
import { modeloMoradia, modeloVeiculo, nomeDaVersao, versaoVeiculo, VEICULO_ANTIGO } from './dados/bens';
import { economiaLocal, existeMunicipio, municipio, nomeLugar, paisDaCidade } from './dados/lugares';
import { curso } from './dados/cursos';
import { deslocamento, NOME_MODO, semTrajeto, tempoEmPalavras, type Modo } from './sistemas/transporte';
import { arranjoDaCasa, comprometimento, disponivel, limiteDeCredito, mesesRestantes, pagar as pagarComGuardado, parcelaPrice, patrimonio, rendaPropriaMensal, saldoMensal, capacidade, tirarDasAplicacoes, vereditoDePagar } from './sistemas/dinheiro';
import { conferir } from './sistemas/extrato';
import { animalDoAbrigo, nomeImovel, ofertaDeImovel, ofertaDePet, ofertaDeVeiculo, ofertaPorModelo, ofertaVeiculoPorModelo } from './sistemas/mercado';
import { consertoDoDefeito69, defeitoDoUsado69, negocioDe69 } from './sistemas/negocio69';
import { disponibilidadeVeiculo, executarVeiculo, textoVeiculo, valorDeVenda, vecFeminino, type AcaoVeiculo } from './sistemas/veiculos';
import { disponibilidadeImovel, executarImovel, valorDeVendaImovel, type AcaoImovel } from './sistemas/imoveis';
import { disponibilidadeUsoCasa, disponibilidadeUsoVeiculo, executarUsoCasa, executarUsoVeiculo, rotuloUsoCasa, rotuloUsoVeiculo, type UsoCasa, type UsoVeiculo } from './sistemas/usos';
import { aplicacao, aplicar, emTutela, resgatar } from './sistemas/investimentos';
import { PRODUTOS, produto } from './dados/investimentos';
import { podeRenegociarFinanciamento, renegociarFinanciamento } from './sistemas/obrigacoes';
import { adotarPet, disponibilidadeVeterinario, entregarPet, executarVeterinario, infoPet, podeTerPet, type OpcaoVeterinario } from './sistemas/pets';
import { juroDeFinanciamento } from './sistemas/economia';
import { dinheiro as fmt } from './texto';
import { moraComFamiliaDeOrigem } from './sistemas/domicilio';
import { disponibilidadeInteracao, executarInteracao } from './sistemas/interacoes';
import { disponibilidadeCuidado, executarCuidado, type TipoCuidado } from './sistemas/cuidados';
import { encerrarPausa, iniciarPausa, podeReduzir } from './sistemas/pausa';
import { parar as pararIlicito } from './sistemas/ilicito';
import { irParaReserva, sairDasForcas } from './sistemas/militar';
import { formalizar } from './conteudo/trajetorias';
import { disponibilidadeProfissao, executarProfissao, type AcaoProfissaoCmd } from './sistemas/profissao';
import { NEGOCIOS } from './sistemas/negocio';
import { disponibilidadePolitica, executarPolitica, type AcaoPoliticaCmd } from './sistemas/politica';
import { disponibilidadeEstudos129, encerrarParaTroca129, executarEstudos129, textoDeTrancar129, type AcaoEstudos129 } from './sistemas/estudos129';
import { abrirConflitoPendente } from './conteudo/compromissos';
import { horarioQueImpede, noServicoInicial, propor } from './sistemas/compromissos';
import { mesesDoInicial, mesesEmPalavras } from './sistemas/militar';
import { definirObjetivo, podeDefinirObjetivo } from './sistemas/vestibular';
import { buscarAlguem, buscarAmizade, disponibilidadeAmizade, disponibilidadeBusca, type ContextoAmizade, type ContextoBusca } from './sistemas/busca';
import { disponibilidadeCasamento, executarCasamento, type OpCasamento } from './sistemas/casamento';
import { disponibilidadePedirAjuda, pedirAjuda, principal as principalDaOrigem, type MotivoDeAjuda } from './sistemas/origem';
import { autonomia } from './sistemas/autonomia';
import { comprarItem, disponibilidadeAparencia, disponibilidadeComprarItem, disponibilidadeUsarItem, mudarAparencia, sincronizarVisual, usarItem, vestirLook, type MudancaVisual } from './sistemas/estilo';
import { disponibilidadeEspolio21, disponibilidadeLote21, executarEspolio21, venderLote21, type EscolhaDoLote21, type OqueEspolio21 } from './v21/crime/espolio21';
import { disponibilidadeAgenda22, responderConvite22 } from './v22/fama/agenda22';
import type { Comprador21 } from './dados21/crime/espolio21';
import { clamp, rngDe } from './rng';
import { variantesDeVeiculo } from './dados/pertences';
import { disponibilidadeParalela, encerrarParalela, encerrarPausada, trocarPrincipal } from './sistemas/paralelas';
import { regrasDaVida } from './mundo/regras';
import { previdenciaDaVida, textoLocal } from './mundo/locais';
import { cnhEmProva, disponibilidadePrepararCnh, habilitacaoDaVida, podeComecarCnh, prepararCnh } from './sistemas/autoescola';
import { disponibilidadeHabilitacao, iniciarHabilitacao } from './sistemas/habilitacoes';
import { disponibilidadeExperiencia, nomeDaExperiencia, viverExperiencia, type TipoExperiencia } from './sistemas/experiencias';
import { disponibilidadeRenomear, renomear, type AlvoDeNome } from './sistemas/autoria';
import { DE_FORMACAO, instituicaoAtual } from './sistemas/formacao';
// REWORK 4 (por último: a ordem de inicialização dos módulos não muda para quem já vinha antes).
import { disponibilidadeUsarCoisa, usarCoisa } from './sistemas/pertences';
import { disponibilidadePresentear, presentear } from './sistemas/presentes';
import { disponibilidadeEncontro, fazerEncontro } from './sistemas/encontros129';
import { disponibilidadeInstrumento, escolherInstrumento } from './sistemas/hobbies129';
import { disponibilidadeRede, executarRede, type OpRede } from './sistemas/redes';
// FIX pós-REWORK 4: o miúdo do trabalho (o projeto, a chefia, o colega, o treino extra): `noOficio`.
import { disponibilidadeOficio, executarOficio, type OqueOficio } from './sistemas/noOficio';
// FIX pós-REWORK 4: os verbos do ano letivo (estudar para a prova, a festa, o projeto, colar): `naFormacao`.
import { disponibilidadeFormacao, executarFormacao, type OqueFormacao } from './sistemas/naFormacao';
import { reacaoDaParceriaAMudanca } from './sistemas/convivio';
import { disponibilidadeMargem, executarMargem, type OqueMargem } from './sistemas/margem';
import { disponibilidadeSubmundo, executarSubmundo, type OqueSubmundo } from './sistemas/submundo';
import { disponibilidadeCrime, executarCrime, type AcaoDoCrime } from './sistemas/acoesDoCrime';
import { NOME_DO_RAMO } from './sistemas/ramos';
import { disponibilidadeAlianca, executarAlianca, type OqueAlianca } from './sistemas/aliancas';
import { disponibilidadeTatica, mudarTatica, type EstiloDeJogo } from './sistemas/tecnico';
import { disponibilidadeTecnico32, executarTecnico32, infoTecnico32, type OqueTecnico32 } from './sistemas/acoesDoTecnico32';
import { disponibilidadeAposta, executarAposta, type OpAposta } from './sistemas/apostas';
import { bloqueioDaLiberdade, disponibilidadePrisao, executarPrisao, type OquePrisao } from './sistemas/prisao';
import { bloqueioDaEstrada70 } from './sistemas/estrada70';
import { comprarColecao, disponibilidadeComprarColecao, disponibilidadeVenderColecao, venderColecao, type ModoDeVenda } from './sistemas/colecao';
import { reavaliarEmpresas14 } from './v14/empresas/empresas14';
import { abrirEmpresa, cederAoMuseu, comprarParticipacao, decidirEmpresa, disponibilidadeEmpresa, empresa, ofertasDeParticipacao, planoDeAbertura, type DecisaoEmpresa } from './sistemas/empresas';
import { adquirirEmpresa, decidirEmpresa129, disponibilidadeAquisicao, disponibilidadeEmpresa129, fundarEmpresa, planoDeFundacao, type OqueEmpresa129 } from './sistemas/empresas129';
import { decidirObra, decidirSetor, disponibilidadeObra, disponibilidadeSetor, garantirSetor } from './sistemas/setores';
import { disponibilidadeProposta, disponibilidadeServicoColecao, responderProposta, servicoColecao, type ServicoDeColecao } from './sistemas/colecao';
import { legalidade, comprarExotico, comprarInstalacao, definirCuidador, disponibilidadeComprarExotico, disponibilidadeCuidador, disponibilidadeInstalacao, disponibilidadePetAoZoo, petAoZoo } from './sistemas/exoticos';
import { disponibilidadeAnimalPorFora, disponibilidadeParalelo, executarAnimalPorFora, executarParalelo, type OqueAnimalPorFora, type OqueParalelo } from './sistemas/paralelos';
import { decidirClandestino, disponibilidadeClandestino, type OqueClandestino } from './sistemas/clandestinos';
import type { TipoEmpresa } from './tipos';
import type { SignificadoDaTatuagem } from './dados/tatuagens';
import { disponibilidadeRosto14, mudarRosto14, type MudancaRosto14 } from './v14/aparencia/rosto14';
import { disponibilidadeCorpo23, mudarCorpo23, type MudancaCorpo23 } from './v23/acao/acao23';
import { disponibilidadePiercing14, executarPiercing14, type OquePiercing14 } from './v14/aparencia/piercings14';
import { fronteirasFechadas } from './v14/mundo/mundo14';
import { disponibilidadeViagem14, executarViagem14, type OquaViagem14 } from './v14/viagens/viagens14';
import { acomodarCompra14, disponibilidadeMoveis14, executarMoveis14, instalarMobilia14, limparMobilia14, mobiliaDaOferta14, type OqueMoveis14 } from './v14/moveis/moveis14';
import { disponibilidadeFutsal14, executarFutsal14, type OqueFutsal14 } from './v14/esportes/futsal14';
import { disponibilidadeDep14, executarDep14, type OqueDep14 } from './v14/crencas/dependencias14';
import { disponibilidadeCrenca14, executarCrenca14, type OpCrenca14 } from './v14/crencas/crencas';
import { disponibilidadeJustica14, executarJustica14, type OqueJustica14 } from './v14/justica/justica14';
import { disponibilidadeConquistas14, executarConquistas14, linhaDoExtrato14, type OqueConquistas14 } from './v14/conquistas/conquistas';
import { depoisDaAcao15, disponibilidadeCelular15, executarCelular15, guardarEmail66, resolverEncontro27, textoDoEncontro27, type OqueCelular15 } from './v15/celular/celular15';
import { disponibilidadeConectada19, executarConectada19, type OqueConectada19 } from './v19/conectada/conectada19';
import { disponibilidadeHaras19, executarHaras19, type OqueHaras19 } from './v19/haras/haras19';
import { disponibilidadeAgro19, executarAgro19, type OqueAgro19 } from './v19/agro/agro19';
import { disponibilidadeAuto20, executarAuto20, type OqueAuto20 } from './v20/automobilismo/automobilismo20';
import { disponibilidadeEsports25, executarEsports25, type OqueEsports25 } from './v25/esports/esports25';
import { disponibilidadeEras4, executarEras4, type OqueEras4 } from './eras/v4/movimentos4';
import { disponibilidadePos26, executarPos26 } from './v26/carreira/posCarreira26';
import { disponibilidadeLuta26, executarLuta26 } from './v26/lutas/luta26';
import { disponibilidadeClube20, executarClube20, type OqueClube20 } from './v20/clubes/clubes20';
import { disponibilidadeOrg31, executarOrg31, type OqueOrg31 } from './v31/esports/org31';
import { disponibilidadeOficio16, executarOficio16, type OqueOficio16 } from './v16/oficios/oficios16';
import { disponibilidadeReligiao16, executarReligiao16, type OqueReligiao16 } from './v16/religiao/religiao16';
import { disponibilidadeRural18, executarRural18, type OqueRural18 } from './v18/rural/acoes18';
import { disponibilidadeAposta18, executarAposta18, type OqueAposta18 } from './v18/apostas/apostas18';
import { funcaoDe17, podeTrocar17, posicionar17, vagaPara17 } from './v14/moveis/funcoes17';
// VIDA 17: as cirurgias do corpo entram no catálogo da clínica (registro) — e o repouso depois delas.
import { emRepouso17 } from './v17/saude/cirurgias17';
import { DEFS_PET65, dispPet65, fazerPet65, type OpPet65 } from './v65/pets65';

/** Id de uma interação do catálogo (`sistemas/interacoes`). O que existe depende da pessoa e do momento. */
export type InteracaoPessoa = string;

export type Acao =
  /** REWORK 5: o que se faz cumprindo pena (ou foragido): a rotina de dentro e as respostas ao pavilhão (`sistemas/prisao`). */
  | { tipo: 'prisao'; oque: OquePrisao }
  /** `resgatar`: a opção custa mais do que há na conta, e o jogador aceitou tirar das aplicações. */
  /** VIDA 13: `umaPorVez` — o resultado aparece antes da próxima decisão do ano (`sistemas/desfecho13`); `momentoId` — só
   *  vale para ESTA decisão (o clique repetido não escolhe por engano na seguinte). */
  | { tipo: 'decidir'; opcaoId: string; resgatar?: boolean; umaPorVez?: boolean; momentoId?: string; /** VIDA 73: o nome (ou os dois, nos gêmeos) que o jogador escreveu para o bebê. */ nomes73?: string[] }
  /** VIDA 73: a sentença da adoção troca o nome da criança (uma vez, no primeiro ano). */
  | { tipo: 'nome73'; pessoaId: string; nome: string }
  /** VIDA 13: depois do resultado — a próxima decisão do ano, ou deixar as que podem esperar para depois. */
  | { tipo: 'desfecho13'; oque: OqueDesfecho13 }
  /** Tirar das aplicações o que falta na conta e fazer (o jogador consentiu: nada é vendido sozinho). */
  | { tipo: 'resgatar_e'; acao: Acao }
  /** Começar, mudar a intensidade (nivel) ou parar uma atividade. */
  | { tipo: 'rotina'; id: string; ativa: boolean; nivel?: 1 | 2 | 3 }
  /** Aceitar ou deixar passar uma porta que a vida abriu. */
  | { tipo: 'oportunidade'; id: string; aceitar: boolean }
  | { tipo: 'abrir_negocio'; negocio: string }
  | { tipo: 'postura'; valor: Vida['educacao']['postura'] }
  | { tipo: 'enem' }
  /** VIDA 64: seguir, deixar de lado ou recolocar uma meta do Horizonte do Hoje. */
  | { tipo: 'horizonte64'; id: string; op: OpHorizonte64; nome?: string }
  | { tipo: 'matricular'; indice: number; /** REWORK 10.6 · C2: 'candidatar' só concorre — aprovada, a vaga espera a confirmação. */ etapa?: 'candidatar' }
  /** REWORK 10.6 · C2: confirmar (ou recusar) a matrícula da vaga conquistada. */
  | { tipo: 'confirmar_matricula'; recusar?: boolean }
  | { tipo: 'trancar' }
  | { tipo: 'destrancar' }
  | { tipo: 'abandonar_curso' }
  | { tipo: 'largar_escola' }
  | { tipo: 'voltar_a_estudar' }
  | { tipo: 'candidatar'; ocupacaoId: string }
  | { tipo: 'pedir_demissao' }
  | { tipo: 'horas_extras'; parar?: boolean }
  /** Cuidar de si: descansar, ir ao médico, tentar largar um hábito. */
  | { tipo: 'cuidar'; cuidado: TipoCuidado }
  | { tipo: 'pedir_aumento' }
  | { tipo: 'aposentar' }
  | { tipo: 'pessoa'; pessoaId: string; interacao: InteracaoPessoa }
  /** REWORK 7.5: um gesto pela memória de quem morreu (ir à despedida, recordar, visitar…) — `sistemas/memoria`. */
  | { tipo: 'memoria'; pessoaId: string; gesto: GestoDeMemoria }
  | { tipo: 'adotar' }
  /** Alugar: uma oferta do mercado (ou, nos comandos antigos, só o tipo). Dá para dividir com um amigo. */
  | { tipo: 'sair_de_casa'; modeloId?: string; ofertaId?: string; dividirCom?: string | string[] }
  | { tipo: 'trocar_moradia'; modeloId?: string; ofertaId?: string; dividirCom?: string | string[] }
  | { tipo: 'voltar_pais' }
  | { tipo: 'mudar_cidade'; municipioId: string }
  /** Mudar de PAÍS (migração): para uma cidade de outro país, por um motivo — a porta e o custo saem de `migracao`. */
  | { tipo: 'migrar'; municipioId: string; motivo: MotivoMigracao }
  /** Pedir a nacionalidade do país onde mora. */
  | { tipo: 'naturalizar' }
  /** Comprar um veículo de uma oferta (novo ou usado); `entrada` em reais, quando financia. */
  | { tipo: 'comprar_veiculo'; modeloId?: string; ofertaId?: string; financiar: boolean; entrada?: number; /** VIDA 69: o seu veículo que entra na troca. */ troca?: string }
  /** Comprar um imóvel: à vista ou financiado (entrada em reais, prazo em anos). */
  | { tipo: 'comprar_imovel'; modeloId?: string; ofertaId?: string; financiar: boolean; morar: boolean; entrada?: number; prazo?: number; /** VIDA 14: levar a mobília que vem com o imóvel (paga pelo valor de usada). */ comMobilia?: boolean }
  | { tipo: 'vender_bem'; bemId: string }
  /** Oficina e cuidados de um veículo. */
  | { tipo: 'veiculo'; bemId: string; oque: AcaoVeiculo }
  /** Viver com o veículo: passear, pegar a estrada, trabalhar com ele, emprestar. */
  | { tipo: 'usar_veiculo'; bemId: string; oque: UsoVeiculo }
  /** Viver a casa: festa, a família no domingo, deixar com a sua cara, reformar. */
  | { tipo: 'usar_casa'; oque: UsoCasa }
  /** Reparo, aluguel para terceiros, morar num imóvel próprio. */
  | { tipo: 'imovel'; bemId: string; oque: AcaoImovel }
  | { tipo: 'investir'; destino: Produto; valor: number }
  | { tipo: 'resgatar'; origem: Produto; valor: number }
  /** Pagar parte (ou tudo) de um financiamento ou empréstimo antes da hora. */
  | { tipo: 'amortizar'; dividaId: string; valor: number }
  | { tipo: 'emprestimo'; valor: number; meses: number }
  | { tipo: 'renegociar_financiamento'; dividaId: string }
  | { tipo: 'estilo'; valor: EstiloDeVida }
  | { tipo: 'plano_saude'; ativo: boolean }
  | { tipo: 'renegociar' }
  | { tipo: 'cnh' }
  /** Preparar-se para a prova da autoescola (apostila, aulas extras) — ou fazer a prova teórica marcada. */
  | { tipo: 'cnh_preparar'; como: 'teoria' | 'pratica' }
  | { tipo: 'cnh_prova' }
  /** Habilitação para operar barco ou avião (a posse não depende dela). */
  | { tipo: 'habilitacao'; qual: 'nautica' | 'piloto' | 'multimotor' }
  /** O que o dinheiro compra além de objetos: uma viagem, um curso caro, um tempo sabático, uma doação, um presente grande. */
  /** A porta (a categoria) e a escolha de dentro dela (o destino, o curso, a pessoa e o presente): `experiencias`. */
  | { tipo: 'experiencia'; id: TipoExperiencia; escolha?: string; luaDeMel?: true }
  /** Dar nome ao que é seu: a banda ou o grupo, o negócio, uma obra (o jogo sugere; a pessoa decide). */
  | { tipo: 'renomear'; alvo: AlvoDeNome; nome: string; k?: number; pessoaId?: string }
  /** Adotar um animal do abrigo da cidade. */
  | { tipo: 'adotar_pet'; animalId: string }
  /** Comprar um animal numa loja ou criadouro autorizado (só espécies permitidas; silvestre com nota e marcação). */
  | { tipo: 'comprar_pet'; ofertaId: string }
  /** Entregar ao órgão ambiental um silvestre sem documento (sem multa, se espontâneo). */
  | { tipo: 'entregar_pet'; petId: string }
  | { tipo: 'veterinario'; petId: string; opcao: OpcaoVeterinario }
  /** Levar o bicho que ficou na casa dos pais para a sua casa. */
  | { tipo: 'levar_pet'; petId: string }
  /** Por quem o personagem se interessa — identidade, não comportamento. */
  | { tipo: 'atracao'; valor?: Vida['eu']['atracao'] }
  /** Formalizar o trabalho informal como MEI. */
  | { tipo: 'mei' }
  /** REWORK 12: comprar uma peça de coleção (loja, galeria, antiquário, memorabilia, leilão). */
  | { tipo: 'colecao_comprar'; ofertaId: string }
  /** REWORK 12: vender uma peça: rápido (para um comerciante) ou em leilão (comissão e acaso). */
  | { tipo: 'colecao_vender'; pecaId: string; modo: ModoDeVenda }
  /** REWORK 12: ceder uma peça da coleção ao seu museu (continua sua). */
  | { tipo: 'colecao_ceder'; pecaId: string; empresaId: string }
  /** REWORK 12: abrir uma empresa (sozinho ou com um sócio), sem largar a profissão. */
  | { tipo: 'empresa_abrir'; empresa: TipoEmpresa; comSocio: boolean }
  /** REWORK 12: uma decisão numa empresa sua. */
  | { tipo: 'empresa'; empresaId: string; decisao: DecisaoEmpresa }
  /** REWORK 12: comprar uma participação (investidor) numa empresa à venda. */
  | { tipo: 'participacao'; ofertaId: string }
  /** REWORK 12.2: uma decisão do ramo (o cardápio, os quartos, as especialidades, os recintos, as exposições). */
  | { tipo: 'setor'; empresaId: string; decisao: string; alvo?: string }
  /** REWORK 12.2: uma obra do museu (verificar a autenticidade, restaurar, emprestar, expor ou recolher). */
  | { tipo: 'obra'; empresaId: string; obraId: string; oque: 'verificar' | 'restaurar_obra' | 'emprestar_obra' | 'expor' }
  /** REWORK 12.2: deixar (ou não) o gestor contratado decidir o dia a dia do ramo. */
  | { tipo: 'empresa_delegar'; empresaId: string; delegar: boolean }
  /** VIDA 12.9: a gestão ativa (alavancas, projetos, capacidade, diretoria, capital) — `sistemas/empresas129`. */
  | { tipo: 'empresa129'; empresaId: string; oque: OqueEmpresa129; alvo?: string }
  /** VIDA 12.9: fundar uma empresa de porte médio, grande ou bilionário (o ramo e o primeiro projeto). */
  | { tipo: 'fundar129'; setor: TipoEmpresa; item: string; comSocio: boolean }
  /** VIDA 12.9: comprar uma empresa grande à venda (o controle ou uma fatia). */
  | { tipo: 'adquirir129'; ofertaId: string; parte: number }
  /** REWORK 12.2: avaliar, autenticar, restaurar ou emprestar uma peça da coleção. */
  | { tipo: 'colecao_servico'; pecaId: string; servico: ServicoDeColecao }
  /** REWORK 12.2: responder à proposta de um colecionador por uma peça sua. */
  | { tipo: 'colecao_proposta'; propostaId: string; aceitar: boolean }
  /** REWORK 12.2: comprar um animal exótico (loja especializada, conforme a lei do lugar). */
  | { tipo: 'exotico_comprar'; ofertaId: string }
  /** REWORK 12.2: montar a instalação que um exótico pede (terrário, viveiro, aquário marinho). */
  | { tipo: 'instalacao_comprar'; instalacao: string }
  /** REWORK 12.2: alguém pago para cuidar do bicho no dia a dia (viagem, semana puxada). */
  | { tipo: 'pet_cuidador'; petId: string; ligar: boolean }
  /** VIDA 65: o dia a dia com o bicho (passear, brincar, banho, vacina, foto, parque, hotel). */
  | { tipo: 'pet65'; petId: string; op: OpPet65 }
  /** REWORK 12.2: entregar o seu animal ao seu zoológico (o mesmo bicho, com a história). */
  | { tipo: 'pet_ao_zoo'; petId: string; empresaId: string }
  /** REWORK 12.2: num mercado de procedência duvidosa: investigar, comprar ou denunciar. */
  | { tipo: 'paralelo'; ofertaId: string; oque: OqueParalelo }
  /** REWORK 12.2: o animal oferecido por fora — recusar, denunciar, acolher o resgatado no seu zoológico. */
  | { tipo: 'animal_por_fora'; oque: OqueAnimalPorFora; empresaId?: string }
  /** REWORK 12.2: os negócios por fora (abrir, tocar, sócios, fachada, a organização própria). */
  | { tipo: 'clandestino'; oque: OqueClandestino; negocioId?: string; alvo?: string }
  /** Pagar (ou parar de pagar) o INSS como facultativo durante uma pausa de cuidado. */
  | { tipo: 'facultativo'; ativo: boolean }
  /** Como ir ao trabalho e ao estudo (`auto`: o jeito mais rápido que se tem). */
  | { tipo: 'deslocamento'; modo: Modo | 'auto' }
  /** Reduzir a jornada (ou parar) para cuidar da casa e da família. */
  | { tipo: 'cuidar_da_casa'; intensidade: 'parcial' | 'total' }
  /** Encerrar a pausa de cuidado: voltar à jornada inteira ou ao mercado. */
  | { tipo: 'voltar_mercado' }
  /** Sem trabalho: voltar a procurar, ou parar de procurar (viver do que juntou) — a intenção profissional (`intencao`). */
  | { tipo: 'intencao_trabalho'; quer: 'procurar' | 'nao_procurar' }
  /** Largar o que se faz por fora. */
  | { tipo: 'parar_por_fora' }
  /** A vida profissional: ritmo, conversa de promoção, o negócio, o clube, a farda, a terra, a obra. */
  | AcaoProfissaoCmd
  /** A vida política: aproximar-se, filiar-se, a comunidade, a candidatura, a crise, a saída. */
  | AcaoPoliticaCmd
  /** VIDA 12.9 · Estudos: candidatar-se a uma instituição real, a transferência interna, a dependência nas férias. */
  | AcaoEstudos129
  /** Perseguir um caminho: pedir um teste, montar um grupo, dirigir o estudo, pedir uma bolsa. */
  | AcaoPerseguirCmd
  /** O curso que se quer (Medicina, Direito...): a preparação passa a ser dirigida a ele. Sem curso: deixar de lado. */
  | { tipo: 'objetivo_estudo'; cursoId?: string }
  /** Procurar alguém (a busca ativa de um relacionamento), num contexto da vida. */
  | { tipo: 'conhecer_alguem'; contexto: ContextoBusca }
  /** REWORK 11 · REL-11.1: procurar amizade (não romance), com ou sem parceria. */
  | { tipo: 'fazer_amizade'; contexto: ContextoAmizade }
  /** REWORK 11 · REL-16: o casamento com a parceria noiva — planejar (o lugar, a cerimônia, os convidados) e celebrar. */
  | ({ tipo: 'casamento'; pessoaId: string } & OpCasamento)
  /** Pedir ajuda à família (a casa de origem), por uma necessidade concreta (`origem`). */
  | { tipo: 'pedir_ajuda_familia'; motivo: MotivoDeAjuda }
  /** Morando com a família e com renda: quanto põe nas contas de casa. */
  | { tipo: 'contribuicao'; valor: 'nada' | 'combinado' | 'mais' }
  /** Mudar o visual: corte, cor, barba, óculos, chapéu, roupa (`estilo`). */
  | { tipo: 'aparencia'; mudanca: MudancaVisual }
  /** VIDA 14: os detalhes do rosto (riscos na sobrancelha, o desenho dela, a pinta, os cílios) e a joia com o furo, no painel. */
  | { tipo: 'rosto14'; mudanca: MudancaRosto14 }
  /** VIDA 23: o corpo — a constituição, as marcas naturais da pele e os pelos (`v23/acao/acao23`). */
  | { tipo: 'corpo23'; mudanca: MudancaCorpo23 }
  | { tipo: 'corpo24'; op: Op24 }
  | { tipo: 'piercing14'; oque: OquePiercing14 }
  /** VIDA 14: as viagens de negócios, culturais, de evento, aos lugares conhecidos e de luxo (`v14/viagens`). */
  | ({ tipo: 'viagem14' } & OquaViagem14)
  /** VIDA 14: os objetivos pessoais (criar, alterar, abandonar) e os programas (restaurantes, degustações, galas, leilões). */
  | { tipo: 'conquistas14'; oque: OqueConquistas14 }
  /** VIDA 14: as causas na Justiça (processar, advogado, acordo, recurso, desistir) — `v14/justica`. */
  | { tipo: 'justica14'; oque: OqueJustica14 }
  /** VIDA 14: a crença (mudar, ter ou não) e a prática (nenhuma, nas datas, toda semana) — `v14/crencas`. */
  | { tipo: 'crenca14'; op: OpCrenca14 }
  /** VIDA 14: as dependências — limites, pedir ajuda, tratamento, parar (`v14/crencas/dependencias14`). */
  | { tipo: 'dep14'; oque: OqueDep14 }
  /** VIDA 14: a posição no futsal e o goleiro-linha (`v14/esportes`). */
  | { tipo: 'futsal14'; oque: OqueFutsal14 }
  /** VIDA 14: o depósito, a troca, os conjuntos, a peça do proprietário devolvida (`v14/moveis`). */
  | { tipo: 'moveis14'; oque: OqueMoveis14 }
  /** VIDA 15: o celular — responder mensagens, o aplicativo de namoro, curtir a rede dos amigos (`v15/celular`). */
  | { tipo: 'celular15'; oque: OqueCelular15 }
  /** VIDA 19: a rede dos outros (curtir, comentar, compartilhar, conversar a partir da publicação, seguir). */
  | { tipo: 'conectada19'; oque: OqueConectada19 }
  /** VIDA 19: o haras que cria (cobertura, venda, reprodução). */
  | { tipo: 'haras19'; oque: OqueHaras19 }
  | { tipo: 'auto20'; oque: OqueAuto20 }
  /** VIDA 25 · e-sports: começar, o foco do treino, a função, a peneira, a proposta, sair, parar. */
  | { tipo: 'esports25'; oque: OqueEsports25 }
  /** ERAS v4: os movimentos da época — participar, organizar, financiar, sair (`eras/v4/movimentos4`). */
  | { tipo: 'eras4'; oque: OqueEras4; movimento: string }
  /** VIDA 26: procurar uma profissão do depois da competição (`v26/carreira/posCarreira26`). */
  | { tipo: 'pos26'; ocupacaoId: string }
  /** VIDA 26.2: escolher ou trocar o estilo de luta (`v26/lutas/luta26`). */
  | { tipo: 'luta26'; estilo: import('./v26/esporte/estilos26').EstiloLuta26 }
  | { tipo: 'clube20'; oque: OqueClube20 }
  | { tipo: 'equipe32'; oque: import('./v32/equipes/equipe32').OqueEquipe32 }
  | { tipo: 'org31'; oque: OqueOrg31 }
  /** VIDA 19: a documentação e o crédito do campo (CAR, georreferenciamento, outorga, Plano Safra). */
  | { tipo: 'agro19'; oque: OqueAgro19 }
  | { tipo: 'oficio16'; oque: OqueOficio16 }
  | { tipo: 'religiao16'; oque: OqueReligiao16 }
  /** VIDA 18: a propriedade rural (comprar, arrendar, plantar, criar, construir, festas). */
  | { tipo: 'rural18'; oque: OqueRural18 }
  /** VIDA 18: loterias da Caixa, bolões, apostas esportivas, turfe e bingo. */
  | { tipo: 'aposta18'; oque: OqueAposta18 }
  /** Comprar um item de estilo (óculos, chapéu, roupa, acessório). */
  | { tipo: 'comprar_item'; itemId: string; /** 12.4.1: a marca e a loja (ausentes: o preço de referência). */ marca?: string; loja?: string; /** 12.9: a variante vista na vitrine e no provador. */ variante?: string }
  | { tipo: 'estetica'; id: string; clinica: Clinica; alvo?: string; revisao?: boolean }
  /** HOTFIX 11.5.1: tatuar (o desenho, a parte do corpo, o lado) e tirar no laser. */
  // VIDA 12.6: a região precisa, a posição, a escala, a rotação, a cor, o texto, o significado, a cobertura.
  | ({ tipo: 'tatuar' } & PedidoDeTatuagem)
  | { tipo: 'remover_tatuagem'; id: string }
  | { tipo: 'retocar_tatuagem'; id: string }
  /** VIDA 12.7: o significado que a vida mudou (a tinta fica). */
  | { tipo: 'ressignificar_tatuagem'; id: string; significado: { tipo: SignificadoDaTatuagem; pessoaId?: string } }
  | { tipo: 'compor_tatuagens'; modelo: string; lado?: Lado; /** VIDA 40: o projeto montado pelo jogador. */ proprio?: import('./sistemas/tatuagens').ProjetoProprio }
  /** VIDA 12.6: a casa no dia a dia (faxina, organizar, descansar, série, plantas, conserto, visita, a comida da semana). */
  | { tipo: 'em_casa'; oque: FazerEmCasa }
  /** Usar ou guardar um item que é seu. */
  | { tipo: 'usar_item'; itemId: string; usar: boolean; /** 12.7: a peça escolhida (o id dela no inventário); sem ele, a do produto. */ id?: string }
  /** As coisas da vida: comprar numa loja da cidade; vender a usada (`sistemas/coisas`). */
  /** VIDA 17: `substituir` — a peça (CoisaTida.id) da mesma função que sai para a nova entrar (vai para o depósito). */
  | { tipo: 'comprar_coisa'; coisaId: string; marca?: string; loja?: string; substituir?: string }
  /** REWORK 12.4: a casa, os objetos, os veículos, a roupa e o tempo livre do jeito da pessoa (`sistemas/personalizacao`). */
  | { tipo: 'personalizar'; op: OpPersonalizar }
  | { tipo: 'vender_coisa'; coisaTidaId: string }
  /** REWORK 4: usar uma coisa sua (tocar, jogar, fotografar...), sozinho ou com alguém (`pertences`). */
  | { tipo: 'usar_coisa'; coisaTidaId: string; uso: string; pessoaId?: string }
  /** REWORK 4: dar a alguém uma coisa do catálogo das lojas (`presentes`). */
  | { tipo: 'presentear'; pessoaId: string; coisaId: string; /** VIDA 12.9: a ocasião (aniversário, fim de ano, bodas...). */ ocasiao?: string }
  /** VIDA 12.9: receber em casa ou sair em grupo, com quem você escolher (`encontros129`). */
  | { tipo: 'encontro'; oque: string; convidados: string[]; jeito?: 'simples' | 'caprichado' | 'buffet'; rachar?: boolean }
  /** VIDA 12.9: escolher (ou trocar) o instrumento que se pratica (`hobbies129`). */
  | { tipo: 'instrumento'; id: string }
  /** REWORK 4: as redes sociais do jogo (`redes`). */
  | { tipo: 'rede'; op: OpRede }
  /** FIX pós-REWORK 4: agir dentro do trabalho de agora (`noOficio`). */
  | { tipo: 'oficio'; oque: OqueOficio }
  /** FIX pós-REWORK 4: agir dentro da escola ou da faculdade (`naFormacao`). */
  | { tipo: 'formacao'; oque: OqueFormacao }
  /** As outras trajetórias: deixar a paralela, trocar a principal, voltar a (ou encerrar) uma carreira pausada. */
  | { tipo: 'trajetoria'; oque: 'deixar' | 'principal' | 'retomar' | 'encerrar_pausada'; k?: number }
  /** Usar a própria visibilidade (entrevista, causa, evento, publicidade, privacidade, projeto, política): `visibilidade`. */
  | { tipo: 'visibilidade'; oque: UsoDaVisibilidade }
  /** REWORK 9: a agenda da semana — o turno do que tem turno, o lugar (dias e hora) de cada atividade: `agenda`. */
  | { tipo: 'agenda'; op: OpAgenda }
  /** REWORK 10 · CRI-01: a vida à margem e o processo (procurar ajuda, negociar a saída, assumir, cooperar, a defesa, a reabilitação). */
  | { tipo: 'margem'; oque: OqueMargem }
  /** REWORK 11.5 · SUB-15: as ações de cada ramo do Submundo (o serviço, o lote, a tarefa do grupo, a encomenda, o acerto, a denúncia). */
  | { tipo: 'submundo'; oque: OqueSubmundo; ramo?: Ramo; pessoaId?: string }
  /** REWORK 12.25: as encomendas, os contatos, as organizações, a Justiça e o rumo do Submundo (`acoesDoCrime`). */
  | { tipo: 'crime'; acao: AcaoDoCrime }
  /** VIDA 21: o que fazer com um bem que veio do crime (`v21/crime/espolio21`). */
  | { tipo: 'espolio21'; oque: OqueEspolio21; bemId: string; comprador?: Comprador21 }
  /** VIDA 27 · §12: vender vários bens do crime de uma vez (o comprador escolhido, ou o que paga mais por item). */
  | { tipo: 'espolio21_lote'; bemIds: string[]; comprador: EscolhaDoLote21 }
  /** VIDA 22: responder a um convite da agenda pública (`v22/fama/agenda22`). */
  | { tipo: 'fama22'; oque: 'aceitar' | 'recusar'; id: string }
  /** REWORK 11.5 · POL-05: as alianças e as promessas (formar, cumprir, romper, pedir apoio, prometer na campanha). */
  | { tipo: 'alianca'; oque: OqueAlianca; id?: string }
  /** REWORK 11.5 · ESP-05: a estratégia do time (a prancheta do técnico): muda o jeito de jogar lido em cada jogo. */
  | { tipo: 'tatica'; estilo: EstiloDeJogo }
  /** VIDA 32: o dia a dia do técnico (treino, elenco, imprensa, diretoria, carreira) — `sistemas/acoesDoTecnico32`. */
  | { tipo: 'tecnico32'; oque: OqueTecnico32 }
  /** REWORK 10.5 · ECO-04: o dinheiro da criança (pedir aos responsáveis, brigadeiros com a família, tarefas pagas). */
  | { tipo: 'crianca'; oque: OqueCrianca }
  /** REWORK 10.6 · INF-02: pedir aos responsáveis para comprar algo da loja (inteiro, ou completando o que se tem). */
  | { tipo: 'pedir_compra'; coisaId: string; completar?: boolean; responsavelId?: string }
  /** REWORK 11 (pendência 10.6 · INF-04): a criança pede a bicicleta aos adultos, da loja de veículos. */
  | { tipo: 'pedir_veiculo'; modeloId: string; responsavelId?: string }
  /** REWORK 10.6 · P4: parar um tratamento (o risco é dito antes; a consequência depende da condição). */
  | { tipo: 'parar_tratamento'; condicaoId: string }
  /** REWORK 10 · JOG-01: loteria, roleta, caça-níquel e blackjack — só com o dinheiro do jogo (`apostas`). */
  | { tipo: 'aposta'; op: OpAposta };


const TITULO_CUIDADO: Record<TipoCuidado, string> = { descansar: 'Uns dias de descanso', consulta: 'No médico', parar_fumar: 'Parar de fumar', beber_menos: 'Beber menos' };
export const LIMITE_CANDIDATURAS = 3;

const jaFez = (v: Vida, chave: string) => v.anoAtual.acoes.includes(chave);

/* ============================================================ Disponibilidade */

/**
 * O que prende a pessoa à cidade: o serviço militar inicial (sair seria
 * deserção), a farda de carreira (muda-se por transferência) e o mandato
 * (é preciso renunciar antes). A mudança não encerra nada disso em silêncio.
 */
function presoALugar(v: Vida): Veredito | undefined {
  const e = v.trabalho.atual;
  if (!e) return undefined;
  if (noServicoInicial(v)) return bloqueio('ilegal', 'No serviço militar inicial, não se muda por conta própria: sair do quartel seria deserção.');
  if (eDasForcas(ocupacao(e.ocupacaoId))) return bloqueio('incompativel', 'Militar da ativa muda de cidade por transferência. Para ir por conta própria, é preciso deixar a Força antes.');
  if (e.contrato === 'eletivo') return bloqueio('incompativel', 'Com mandato, a mudança pede renúncia antes.');
  return undefined;
}

export function disponibilidade(v: Vida, a: Acao): Veredito {
  if (v.morte) return bloqueio('impossivel', 'Esta vida terminou.');
  if (a.tipo === 'desfecho13') return disponibilidadeDesfecho13(v, a.oque);
  if (v.momento && a.tipo !== 'decidir') return bloqueio('incompativel', 'Há uma decisão esperando por você.');
  const i = idade(v);
  // REWORK 5: a porta CENTRAL da liberdade — o preso não segue vivendo a vida da rua (comprar carro, mudar de cidade,
  // matricular-se, viajar); o foragido não aparece em cartório. Antes de qualquer outra regra.
  const presa = bloqueioDaLiberdade(v, a.tipo === 'resgatar_e' ? a.acao.tipo : a.tipo);
  if (presa) return presa;
  // VIDA 70: na grande viagem, o que pede estar em casa, na cidade ou no trabalho espera a volta.
  const longe = bloqueioDaEstrada70(v, a.tipo === 'resgatar_e' ? a.acao : a);
  if (longe) return longe;
  switch (a.tipo) {
    case 'prisao': return disponibilidadePrisao(v, a.oque);
    case 'nome73': { const d = podeMudarNome73(v, a.pessoaId); const p = podeTentar(d) && problemaDoNome73(v, a.nome, [a.pessoaId]); return p ? bloqueio('requisito', p) : d; }
    case 'decidir': {
      if (!v.momento) return bloqueio('incompativel', 'Não há decisão aberta.');
      if (a.momentoId && a.momentoId !== v.momento.id) return bloqueio('incompativel', 'Essa decisão já foi tomada.');
      if (a.nomes73) return bloqueioDosNomes73(v, a.nomes73);
      if (!a.resgatar) return PERMITIDO;
      const op = v.momento.opcoes.find(o => o.id === a.opcaoId);
      if (!op?.resgate) return bloqueio('incompativel', 'Essa escolha não precisa tirar dinheiro das aplicações.');
      if (capacidade(v, v.financas.conta + op.resgate).situacao === 'sem_patrimonio') return bloqueio('requisito', 'As aplicações já não cobrem.');
      // Depois de tirar, a escolha precisa ficar livre de verdade (nada de vender e continuar bloqueado).
      const { valor: livre } = transacao(v, (x, r) => { tirarDasAplicacoes(x, op.resgate!, 'para pagar'); liberarOpcaoPaga(x, r, a.opcaoId); return !x.momento?.opcoes.find(o => o.id === a.opcaoId)?.bloqueio; });
      return livre ? PERMITIDO : bloqueio('requisito', 'Mesmo tirando das aplicações, essa escolha não fica ao alcance.');
    }
    case 'resgatar_e': {
      const d = disponibilidade(v, a.acao);
      if (podeTentar(d)) return bloqueio('incompativel', 'Não precisa: o dinheiro está na conta.');
      if (!d.resgate) return d;
      // Depois de tirar, a ação precisa caber de verdade (nada de vender para esbarrar em outra regra).
      const { valor: depois } = transacao(v, x => { tirarDasAplicacoes(x, d.resgate!.valor, 'para pagar'); return disponibilidade(x, a.acao); });
      return podeTentar(depois) ? { grau: 'permitido', motivo: `Tira ${fmt(d.resgate.valor)} das aplicações.` } : depois;
    }
    case 'agenda': return disponibilidadeDaAgenda(v, a.op);
    case 'margem': return disponibilidadeMargem(v, a.oque);
    case 'submundo': return disponibilidadeSubmundo(v, a.oque, a.ramo, a.pessoaId);
    case 'crime': return disponibilidadeCrime(v, a.acao);
    case 'espolio21': return disponibilidadeEspolio21(v, a.oque, a.bemId, a.comprador);
    case 'espolio21_lote': return disponibilidadeLote21(v, a.bemIds, a.comprador);
    case 'fama22': return disponibilidadeAgenda22(v, a.oque, a.id);
    case 'alianca': return disponibilidadeAlianca(v, a.oque, a.id);
    case 'tatica': return disponibilidadeTatica(v, a.estilo);
    case 'tecnico32': return disponibilidadeTecnico32(v, a.oque);
    case 'crianca': return disponibilidadeCrianca(v, a.oque);
    case 'pedir_compra': return disponibilidadePedidoDeCompra(v, a.coisaId, !!a.completar, a.responsavelId);
    case 'pedir_veiculo': {
      const m = modeloVeiculo(a.modeloId);
      if (!dependeDosResponsaveis(v)) return bloqueio('impossivel', i >= 16 ? 'A partir daqui, a compra é sua.' : 'Sem os adultos da casa por perto, não há a quem pedir.');
      if (!m || m.cnh || m.habilitacao || m.raro || m.categoria !== 'bicicleta') return bloqueio('impossivel', 'Isso não é coisa que se peça aos adultos.');
      if (i < m.idadeMin) return bloqueio('impossivel', `A partir dos ${m.idadeMin}.`);
      if (v.financas.bens.some(b => b.tipo === 'veiculo' && modeloVeiculo(b.modeloId)?.categoria === 'bicicleta')) return bloqueio('incompativel', 'Você já tem uma bicicleta.');
      if (v.anoAtual.acoes.includes(`crianca:pedido:veiculo:${m.id}`)) return bloqueio('incompativel', 'Você já pediu isso este ano.');
      if (a.responsavelId && !aQuemPedir(v).some(x => x.p.id === a.responsavelId)) return bloqueio('impossivel', 'Essa pessoa não é um dos seus responsáveis.');
      if (!ofertaVeiculoPorModelo(v, m.id, true) && !ofertaVeiculoPorModelo(v, m.id)) return bloqueio('impossivel', 'Não há nenhuma à venda agora.');
      return PERMITIDO;
    }
    case 'parar_tratamento': return podeParaTratamento(v, a.condicaoId);
    case 'aposta': return disponibilidadeAposta(v, a.op);
    case 'rotina': if (a.ativa && emRepouso17(v) && (a.id === 'academia' || modeloRotina(a.id)?.categoria === 'esporte')) return bloqueio('incompativel', emRepouso17(v)!);
      return a.ativa ? podeComecarRotina(v, a.id, a.nivel ?? (v.rotinas.find(r => r.id === a.id)?.nivel ?? 1)) : v.rotinas.some(r => r.id === a.id) ? PERMITIDO : bloqueio('incompativel', 'Não faz parte da rotina.');
    case 'oportunidade': {
      const o = v.caminhos.oportunidades.find(x => x.id === a.id);
      if (!o) return bloqueio('incompativel', 'Essa porta já fechou.');
      if (!a.aceitar) return PERMITIDO;
      const coerente = oportunidadeCoerente(v, o);
      if (coerente !== true) return bloqueio('incompativel', coerente);
      if (o.ocupacaoId && ['aprendiz', 'estagio', 'indicacao', 'vaga', 'proposta', 'reinsercao'].includes(o.tipo)) {
        // A proposta de um concorrente é para a mesma função (ou a de cima) em OUTRO lugar: não é "você já trabalha nisso".
        const d = elegibilidade(v, ocupacao(o.ocupacaoId), o.tipo === 'proposta' ? 'proposta' : 'curriculo', o.bonus ?? 0);
        if (!podeTentar(d)) return d;
      }
      if (o.tipo === 'convite' && o.ocupacaoId && !OCUPACOES_DE_ATLETA.includes(o.ocupacaoId)) {
        const d = elegibilidade(v, ocupacao(o.ocupacaoId), 'oportunidade');
        if (!podeTentar(d)) return d;
      }
      if (o.tipo === 'base_transferencia') { const ok = podeAceitarBase30(v, o.id); if (ok !== true) return bloqueio('incompativel', ok); }
      if (o.tipo === 'temporario' && v.trabalho.atual) return bloqueio('incompativel', 'Com um trabalho, o temporário de fim de ano não cabe.');
      if ((o.tipo === 'peneira' || o.tipo === 'seletiva') && i >= 14 && v.trabalho.atual?.carga === 'integral') return bloqueio('incompativel', 'Com trabalho integral, não dá para treinar numa base.');
      return PERMITIDO;
    }
    case 'abrir_negocio': return podeAbrirNegocio(v, a.negocio);
    case 'profissao': return disponibilidadeProfissao(v, a);
    case 'politica': return disponibilidadePolitica(v, a);
    case 'estudos129': return disponibilidadeEstudos129(v, a);
    case 'perseguir': return disponibilidadePerseguir(v, a);
    case 'postura': return v.educacao.basica || v.educacao.matricula ? disponibilidadeDaPostura(v, a.valor) : bloqueio('impossivel', 'Você não está estudando.');
    case 'enem': return podeFazerEnem(v);
    case 'horizonte64': return dispHorizonte64(v, a.id, a.op);
    case 'objetivo_estudo': return podeDefinirObjetivo(v, a.cursoId);
    case 'conhecer_alguem': return disponibilidadeBusca(v, a.contexto);
    case 'fazer_amizade': return disponibilidadeAmizade(v, a.contexto);
    case 'casamento': return disponibilidadeCasamento(v, a.pessoaId, a);
    case 'confirmar_matricula': {
      const ap = v.educacao.aprovacao;
      if (!ap || ap.tAte <= v.t) return bloqueio('incompativel', 'Não há vaga esperando confirmação.');
      if (!a.recusar && !ap.troca129 && v.educacao.matricula && !v.educacao.matricula.trancado) return bloqueio('incompativel', `Já está cursando ${nomeDaMatricula(v, v.educacao.matricula)}: um curso de cada vez.`);
      return PERMITIDO;
    }
    case 'matricular': {
      const o = opcoesDeCurso(v)[a.indice];
      if (!o) return bloqueio('impossivel', 'Opção inválida.');
      if (a.etapa === 'candidatar' && v.educacao.aprovacao && v.educacao.aprovacao.tAte > v.t) return bloqueio('incompativel', `Há uma vaga esperando a sua confirmação: ${v.educacao.aprovacao.nome}.`);
      if (v.fatos[`tentou_${o.curso.id}_${Math.floor(v.t / 12)}`] !== undefined) return bloqueio('incompativel', 'Você já tentou este curso neste ano.');
      if (o.municipioId !== v.moradia.municipioId) { const preso = presoALugar(v); if (preso) return preso; }
      return o.veredito;
    }
    case 'trancar': return v.educacao.matricula && !v.educacao.matricula.trancado ? PERMITIDO : bloqueio('incompativel', 'Não há curso para trancar.');
    case 'destrancar': {
      const m = v.educacao.matricula;
      if (!m?.trancado) return bloqueio('incompativel', 'Não há curso trancado.');
      if (m.modalidade === 'presencial' && m.municipioId !== v.moradia.municipioId) return bloqueio('incompativel', `O curso é presencial em ${municipio(m.municipioId).nome}; você mora em outra cidade.`);
      return PERMITIDO;
    }
    case 'abandonar_curso': return v.educacao.matricula ? PERMITIDO : bloqueio('incompativel', 'Não há curso.');
    case 'largar_escola':
      if (!v.educacao.basica) return bloqueio('incompativel', 'Você não está na escola.');
      if (i < 15) return bloqueio('ilegal', 'Criança não decide largar a escola.');
      // Até que idade a escola é obrigatória é regra do lugar (17 no Brasil, 18 em Portugal e na Inglaterra, 16 no universal).
      return i >= regrasDaVida(v).escolaObrigatoriaAte ? PERMITIDO : { grau: 'irregular', motivo: `Aqui, a escola é obrigatória até os ${regrasDaVida(v).escolaObrigatoriaAte}. Dá para largar — e tem consequência.` };
    case 'voltar_a_estudar':
      return v.educacao.evadiu && !v.educacao.basica ? (i >= 15 ? PERMITIDO : bloqueio('impossivel', 'A partir dos 15.')) : bloqueio('incompativel', 'Não se aplica.');
    case 'candidatar': {
      const oc = OCUPACOES.find(o => o.id === a.ocupacaoId);
      if (!oc) return bloqueio('impossivel', 'Vaga desconhecida.');
      if (!porContaPropria(oc) && v.anoAtual.acoes.filter(x => x.startsWith('candidatura:')).length >= LIMITE_CANDIDATURAS) return bloqueio('incompativel', 'Já foram três processos seletivos neste ano.');
      if (jaFez(v, `candidatura:${oc.id}`)) return bloqueio('incompativel', 'Você já tentou esta vaga neste ano.');
      const el = elegibilidade(v, oc);
      if (!podeTentar(el) || oc.concurso) return el;
      // REWORK 10.6 · AGE-01: o expediente que cai em cima da aula, sem turno que resolva, não se confirma.
      const h = horarioQueImpede(v, oc.id);
      return h ? bloqueio('incompativel', `${h.motivo}. Nenhum turno resolve: só uma vaga em outro horário (ou de meio período) cabe com a escola.`) : el;
    }
    case 'pedir_demissao': {
      const e = v.trabalho.atual;
      if (!e) return bloqueio('incompativel', 'Você não tem emprego.');
      if (e.contrato === 'eletivo') return bloqueio('impossivel', 'Mandato não se larga com carta de demissão: é renúncia, na vida política.');
      // Serviço militar inicial: obrigatório (Lei 4.375/1964, art. 31) — largar é deserção. O temporário sai no fim de cada ano, na decisão de engajar ou dar baixa.
      if (noServicoInicial(v)) return bloqueio('ilegal', `O serviço militar inicial é obrigatório: são ${mesesEmPalavras(mesesDoInicial(v))}. Sair antes é deserção, crime militar. No fim, dá para dar baixa ou engajar.`);
      if (e.contrato === 'militar' && v.caminhos.militar?.quadro === 'temporario') return bloqueio('incompativel', 'Temporário sai no fim de cada ano de serviço: a hora de dar baixa é a decisão de engajar ou não.');
      return PERMITIDO;
    }
    case 'horas_extras':
      if (a.parar) return v.trabalho.horasExtras ? PERMITIDO : bloqueio('incompativel', 'Não há horas extras combinadas.');
      if (!v.trabalho.atual || !['clt', 'servidor'].includes(v.trabalho.atual.contrato)) return bloqueio('incompativel', 'Só para quem tem emprego formal.');
      if (jaFez(v, 'horas_extras_parou')) return bloqueio('incompativel', 'Você desistiu das horas extras este ano.');
      return jaFez(v, 'horas_extras') ? bloqueio('incompativel', 'Já combinado para este ano.') : PERMITIDO;
    case 'cuidar': return disponibilidadeCuidado(v, a.cuidado);
    case 'pedir_aumento':
      if (!v.trabalho.atual || v.trabalho.atual.contrato === 'informal' || v.trabalho.atual.contrato === 'autonomo') return bloqueio('incompativel', 'Não há a quem pedir.');
      // REWORK 11 · POL-03: o subsídio de quem tem mandato é fixado em lei pela casa (e não se negocia com "a chefia").
      if (v.trabalho.atual.contrato === 'eletivo') return bloqueio('impossivel', 'O subsídio do mandato é fixado em lei pela casa legislativa: não se negocia.');
      if (['servidor', 'militar'].includes(v.trabalho.atual.contrato)) return bloqueio('incompativel', 'No serviço público, o salário é o da carreira: sobe com a progressão, não com conversa.');
      if (['aprendiz', 'estagio'].includes(v.trabalho.atual.contrato)) return bloqueio('incompativel', 'Bolsa de estágio e salário de aprendiz são fixos no contrato.');
      if (v.t - v.trabalho.atual.tInicio < 12) return bloqueio('requisito', 'Espere completar um ano no cargo.');
      return jaFez(v, 'aumento') ? bloqueio('incompativel', 'Você já pediu neste ano.') : PERMITIDO;
    case 'aposentar': return podeAposentar(v);
    case 'pessoa': return disponibilidadeInteracao(v, a.pessoaId, a.interacao);
    case 'memoria': return disponibilidadeGesto(v, a.pessoaId, a.gesto);
    case 'adotar':
      if (i < maioridade(v)) return bloqueio('ilegal', 'Adoção exige maioridade.');
      if (v.processos.some(p => p.tipo === 'adocao')) return bloqueio('incompativel', 'Já há um processo de adoção em andamento.');
      if (moraComFamiliaDeOrigem(v)) return bloqueio('requisito', 'A Vara da Infância exige casa própria (alugada ou não).');
      if (saldoMensal(v).renda < 1600) return bloqueio('requisito', 'É preciso comprovar renda.');
      return PERMITIDO;
    case 'sair_de_casa': case 'trocar_moradia': {
      if (a.tipo === 'sair_de_casa' && !moraComFamiliaDeOrigem(v)) return bloqueio('incompativel', 'Você já não mora com a família.');
      if (a.tipo === 'trocar_moradia' && moraComFamiliaDeOrigem(v)) return bloqueio('incompativel', 'Primeiro é preciso sair de casa.');
      const o = a.ofertaId ? ofertaDeImovel(v, a.ofertaId) : a.modeloId ? ofertaPorModelo(v, 'aluguel', a.modeloId) : undefined;
      if (!o || o.modo !== 'aluguel') return bloqueio('impossivel', 'Essa oferta já saiu do mercado.');
      // VIDA 70: um ou mais amigos, um quarto para cada.
      const comQuem = a.dividirCom ? [...new Set([a.dividirCom].flat())] : [], podem = comQuem.length ? amigosParaDividir(v).map(p => p.id) : [];
      if (comQuem.some(id => !podem.includes(id))) return bloqueio('incompativel', 'Não há com quem dividir.');
      if (comQuem.length && (o.modeloId === 'republica' || o.quartos < 2)) return bloqueio('incompativel', 'Para dividir, precisa de dois quartos.');
      if (comQuem.length > Math.min(3, o.quartos - 1)) return bloqueio('incompativel', `Aqui cabem ${Math.min(3, o.quartos - 1) + 1} pessoas, uma por quarto.`);
      if (parceiro(v) && v.vinculos[parceiro(v)!.p.id].convivio.includes('casa') && o.modeloId === 'republica') return bloqueio('incompativel', 'Numa república não cabe um casal.');
      return vereditoAluguel(v, o, comQuem.length);
    }
    case 'voltar_pais': {
      if (moraComFamiliaDeOrigem(v)) return bloqueio('incompativel', 'Você já mora com a família.');
      const temCasa = vinculosVivos(v).some(x => (x.vin.parentesco === 'mae' || x.vin.parentesco === 'pai') && x.p.municipioId === v.moradia.municipioId);
      return temCasa ? PERMITIDO : bloqueio('requisito', 'Seus pais não moram nesta cidade.');
    }
    case 'migrar': {
      if (!existeMunicipio(a.municipioId)) return bloqueio('impossivel', 'Este lugar ainda não está disponível neste aparelho.');
      { const preso = presoALugar(v); if (preso) return preso; }
      const av = avaliarMigracao(v, a.municipioId, a.motivo);
      if (av.veredito.grau !== 'permitido') return av.veredito;
      return vereditoDePagar(v, av.custo, 'A mudança de país custa cerca de');
    }
    case 'naturalizar': return podeNaturalizar(v);
    case 'mudar_cidade': {
      if (i < maioridade(v)) return bloqueio('ilegal', 'Menor de idade não muda de cidade sozinho.');
      if (a.municipioId === v.moradia.municipioId) return bloqueio('incompativel', 'Você já mora aqui.');
      // Outro país não é uma mudança de cidade: é uma migração, com porta, câmbio e consequências (`migracao`).
      if (paisDaCidade(a.municipioId) !== paisDaVida(v)) return bloqueio('incompativel', 'Morar em outro país é uma migração, não uma mudança de cidade.');
      { const preso = presoALugar(v); if (preso) return preso; }
      const custo = custoDeMudanca(v.moradia.municipioId, a.municipioId);
      return vereditoDePagar(v, custo, 'A mudança custa cerca de');
    }
    case 'comprar_veiculo': {
      const o = a.ofertaId ? ofertaDeVeiculo(v, a.ofertaId) : a.modeloId ? ofertaVeiculoPorModelo(v, a.modeloId, VEICULO_ANTIGO[a.modeloId]?.usado) : undefined;
      if (!o) return bloqueio('impossivel', 'Esse veículo já foi vendido.');
      const m = modeloVeiculo(o.modeloId);
      if (i < m.idadeMin) return bloqueio(m.cnh ? 'ilegal' : 'impossivel', `A partir dos ${m.idadeMin}.`);
      if (m.cnh && !v.trabalho.licencas.includes('cnh')) return bloqueio('requisito', 'Precisa de carteira de motorista.');
      if (m.patrimonioMin && patrimonio(v) < m.patrimonioMin) return bloqueio('requisito', `Quem vende ${m.nome} pede patrimônio de pelo menos ${fmt(m.patrimonioMin)}: só manter custa mais de ${fmt(Math.round(((m.tripulacao ?? 0) + m.usoMensal) * 12 / 100000) * 100000)} por ano.`);
      const troca = a.troca ? valorNaTroca69(v, a.troca) : undefined;
      if (troca && !troca.ok) return bloqueio('requisito', troca.motivo);
      const aPagar = Math.max(0, o.preco - (troca?.valor ?? 0));
      if (i < 18 && moraComFamiliaDeOrigem(v) && aPagar > v.financas.conta) return vereditoDePagar(v, aPagar);
      return condicoesVeiculo(v, aPagar, a.financiar, a.entrada).veredito;
    }
    case 'comprar_imovel': {
      if (i < maioridade(v)) return bloqueio('ilegal', 'Compra de imóvel exige maioridade.');
      const o = a.ofertaId ? ofertaDeImovel(v, a.ofertaId) : a.modeloId ? ofertaPorModelo(v, 'venda', a.modeloId) : undefined;
      if (!o || o.modo !== 'venda') return bloqueio('impossivel', 'Esse imóvel já foi vendido.');
      return condicoesImovel(v, o.preco, a.financiar, a.entrada, a.prazo).veredito;
    }
    case 'vender_bem': {
      const b = v.financas.bens.find(x => x.id === a.bemId);
      if (!b) return bloqueio('impossivel', 'Bem não encontrado.');
      if (i < maioridade(v)) return bloqueio('ilegal', 'Exige maioridade.');
      if (b.bloqueio) return bloqueio('ilegal', 'Bloqueado pela Justiça enquanto o processo corre: não se vende.');
      if (b.tipo === 'veiculo' && b.restauro71?.aberto !== undefined) return bloqueio('incompativel', 'Está em obra, desmontado. Dá para vender as peças pela obra.');
      const d = v.financas.dividas.find(x => x.bemId === b.id);
      const vale = b.tipo === 'veiculo' ? valorDeVenda(b, v) : valorDeVendaImovel(b);
      if (d && d.saldo > vale + disponivel(v)) return bloqueio('requisito', `A venda (${fmt(vale)}) não cobre o que falta do financiamento (${fmt(d.saldo)}).`);
      return PERMITIDO;
    }
    case 'veiculo': {
      const b = v.financas.bens.find(x => x.id === a.bemId);
      const d = disponibilidadeVeiculo(v, b?.tipo === 'veiculo' ? b : undefined, a.oque);
      return deOk(d);
    }
    case 'imovel': {
      const b = v.financas.bens.find(x => x.id === a.bemId);
      const d = disponibilidadeImovel(v, b?.tipo === 'imovel' ? b : undefined, a.oque);
      return deOk(d);
    }
    case 'usar_veiculo': {
      const b = v.financas.bens.find(x => x.id === a.bemId);
      const d = disponibilidadeUsoVeiculo(v, b?.tipo === 'veiculo' ? b : undefined, a.oque);
      return deOk(d);
    }
    case 'usar_casa': { const d = disponibilidadeUsoCasa(v, a.oque); return deOk(d); }
    case 'investir': {
      if (i < maioridade(v)) return bloqueio('ilegal', 'Investir exige maioridade (ou um responsável).');
      const pr = PRODUTOS.find(x => x.id === (a.destino as string));
      if (!pr) return bloqueio('impossivel', 'Produto desconhecido.');
      if (a.valor < pr.minimo) return bloqueio('requisito', `O mínimo é ${fmt(pr.minimo)}.`);
      return a.valor > 0 && a.valor <= v.financas.conta ? PERMITIDO : bloqueio('requisito', 'Não há esse dinheiro na conta.');
    }
    case 'resgatar': {
      const ap = aplicacao(v, a.origem);
      if (ap && emTutela(v, ap)) return bloqueio('ilegal', `É a herança em seu nome: fica aplicada até os 18 (${Math.floor(ap.tutelaAte! / 12)}).`);
      return ap && a.valor > 0 && a.valor <= ap.valor + 0.5 ? PERMITIDO : bloqueio('requisito', 'Não há esse valor aplicado.');
    }
    case 'amortizar': {
      const d = v.financas.dividas.find(x => x.id === a.dividaId);
      if (!d) return bloqueio('impossivel', 'Dívida não encontrada.');
      if (d.tipo === 'cartao') return bloqueio('incompativel', credito71(v).sozinha);
      if (!(a.valor > 0)) return bloqueio('requisito', 'Escolha um valor.');
      return vereditoDePagar(v, a.valor, 'Amortizar');
    }
    case 'emprestimo': return condicoesEmprestimo(v, a.valor, a.meses).veredito;
    case 'renegociar_financiamento': {
      const d = podeRenegociarFinanciamento(v, v.financas.dividas.find(x => x.id === a.dividaId));
      return deOk(d);
    }
    case 'estilo': return moraComFamiliaDeOrigem(v) && i < 18 ? bloqueio('impossivel', 'Quem decide os gastos da casa são os adultos.') : PERMITIDO;
    case 'plano_saude': return i < 18 ? bloqueio('impossivel', 'O plano das crianças é decisão dos pais.') : PERMITIDO;
    case 'renegociar': {
      const caras = v.financas.dividas.filter(d => d.tipo === 'cartao' && d.saldo > 0);
      const atrasadas = v.financas.dividas.some(d => (d.atraso ?? 0) > 0);
      if (!caras.length && !v.financas.negativado) return bloqueio('incompativel', atrasadas ? 'Financiamento atrasado se renegocia no banco do financiamento.' : 'Não há dívida cara para renegociar.');
      if (v.fatos['ultimo_acordo'] !== undefined && v.t - v.fatos['ultimo_acordo'] < 24) return bloqueio('incompativel', 'O banco não aceita outro acordo tão cedo.');
      const parcela = parcelaPrice(caras.reduce((x, d) => x + d.saldo, 0), 0.022, 48);
      const renda = rendaPropriaMensal(v);
      if (renda <= 0 && caras.length) return bloqueio('requisito', 'Sem renda, o banco não fecha acordo.');
      if (parcela > renda * 0.35) return bloqueio('requisito', `A parcela do acordo (${moeda(parcela)}) não cabe na sua renda. O banco não fecha acordo que vai quebrar.`);
      return PERMITIDO;
    }
    case 'atracao': return i >= 13 ? PERMITIDO : bloqueio('impossivel', 'Ainda é cedo para isso.');
    case 'colecao_comprar': return deOk(disponibilidadeComprarColecao(v, a.ofertaId));
    case 'colecao_vender': return i < 18 ? bloqueio('ilegal', 'Exige maioridade.') : deOk(disponibilidadeVenderColecao(v, a.pecaId, a.modo));
    case 'colecao_ceder': {
      const e = empresa(v, a.empresaId);
      const c = (v.financas.colecao ?? []).find(x => x.id === a.pecaId);
      if (!e || e.estado === 'encerrada' || !e.acervo || e.papel === 'investidor') return bloqueio('impossivel', 'Só para um museu seu.');
      if (!c) return bloqueio('impossivel', 'Peça não encontrada.');
      if (c.emprestadaA) return bloqueio('incompativel', 'Já está em exposição.');
      return PERMITIDO;
    }
    case 'empresa_abrir': {
      const p = planoDeAbertura(v, a.empresa, a.comSocio);
      if (!p.disponivel) return bloqueio(i < 18 ? 'ilegal' : 'requisito', p.motivo!);
      if (v.anoAtual.acoes.includes('abriu_empresa')) return bloqueio('incompativel', 'Uma empresa nova por ano já é muito.');
      return vereditoDePagar(v, p.capitalDaPessoa, a.comSocio ? 'A sua metade do capital é' : 'O capital para abrir é');
    }
    case 'empresa': return deOk(disponibilidadeEmpresa(v, empresa(v, a.empresaId), a.decisao));
    case 'setor': return deOk(disponibilidadeSetor(v, empresa(v, a.empresaId), a.decisao, a.alvo));
    case 'obra': return deOk(disponibilidadeObra(v, empresa(v, a.empresaId), a.oque, a.obraId));
    case 'empresa129': return deOk(disponibilidadeEmpresa129(v, empresa(v, a.empresaId), a.oque, a.alvo));
    case 'fundar129': {
      const p = planoDeFundacao(v, a.setor, a.item, a.comSocio);
      if (!p.disponivel) return bloqueio(i < 18 ? 'ilegal' : 'requisito', p.motivo!);
      if (v.anoAtual.acoes.includes('abriu_empresa')) return bloqueio('incompativel', 'Uma empresa nova por ano já é muito.');
      return vereditoDePagar(v, p.capitalDaPessoa, a.comSocio ? 'A sua metade do capital é' : 'O capital para fundar é');
    }
    case 'adquirir129': return deOk(disponibilidadeAquisicao(v, a.ofertaId, a.parte));
    case 'empresa_delegar': {
      const e = empresa(v, a.empresaId);
      if (!e || e.estado === 'encerrada' || e.papel === 'investidor') return bloqueio('impossivel', 'Não se aplica.');
      if (e.gestao.quem !== 'contratada') return bloqueio('requisito', 'Delegar o dia a dia pede um gestor contratado.');
      return (e.setor?.delegar !== false) === a.delegar ? bloqueio('incompativel', a.delegar ? 'O gestor já decide o dia a dia.' : 'Você já decide o dia a dia.') : PERMITIDO;
    }
    case 'colecao_servico': return deOk(disponibilidadeServicoColecao(v, a.pecaId, a.servico));
    case 'colecao_proposta': return deOk(disponibilidadeProposta(v, a.propostaId));
    case 'exotico_comprar': return deOk(disponibilidadeComprarExotico(v, a.ofertaId));
    case 'instalacao_comprar': return deOk(disponibilidadeInstalacao(v, a.instalacao));
    case 'pet_cuidador': return deOk(disponibilidadeCuidador(v, a.petId, a.ligar));
    case 'pet65': return dispPet65(v, a.petId, a.op);
    case 'pet_ao_zoo': return deOk(disponibilidadePetAoZoo(v, a.petId, a.empresaId));
    case 'paralelo': {
      const d = disponibilidadeParalelo(v, a.ofertaId, a.oque);
      if (d.ok && d.ilegal && a.oque === 'comprar') return { grau: 'irregular', motivo: 'Comprar sem perguntar de onde veio, aqui, é receptação: a peça pode ser apreendida — e quem comprou sabendo responde.' };
      return deOk(d);
    }
    case 'animal_por_fora': return deOk(disponibilidadeAnimalPorFora(v, a.oque, a.empresaId));
    case 'clandestino': {
      const d = disponibilidadeClandestino(v, a.oque, a.negocioId, a.alvo);
      if (!d.ok) return deOk(d);
      const crime = ['abrir', 'aportar', 'ritmo_1', 'ritmo_2', 'socio', 'fachada', 'fundar_organizacao', 'tenente', 'alianca'].includes(a.oque);
      return crime ? { grau: 'irregular', motivo: 'É crime: mais dinheiro possível, mais gente sabendo, mais a perder quando a conta chegar.' } : PERMITIDO;
    }
    case 'participacao': {
      const o = ofertasDeParticipacao(v).find(x => x.id === a.ofertaId);
      if (!o) return bloqueio('impossivel', 'Essa participação já foi vendida.');
      if (v.anoAtual.acoes.includes(`participacao:${a.ofertaId}`)) return bloqueio('incompativel', 'Já é sua.');
      return vereditoDePagar(v, o.preco, `${Math.round(o.parte * 100)}% custam`);
    }
    case 'mei': {
      const e = v.trabalho.atual;
      // O regime simplificado é do país (no Brasil, o MEI); onde não existe, a ação não existe.
      const regime = perfilDaVida(v).trabalho.microempreendedor;
      if (!regime) return bloqueio('impossivel', 'Aqui não existe um regime simplificado para quem trabalha por conta.');
      if (!e || (e.contrato !== 'informal' && e.contrato !== 'autonomo')) return bloqueio('impossivel', 'Só para quem trabalha por conta.');
      if (e.mei) return bloqueio('impossivel', 'Já é MEI.');
      if (v.caminhos.negocio && ['comecando', 'firme', 'apertado'].includes(v.caminhos.negocio.estado)) return bloqueio('impossivel', 'O negócio já tem CNPJ próprio.');
      if (e.contrato === 'autonomo' && e.clientela === undefined) return bloqueio('impossivel', 'Não se aplica.');
      if (e.ocupacaoId === 'produtor_rural' || e.ocupacaoId === 'pescador') return bloqueio('impossivel', 'Produtor rural e pescador têm registro próprio, não MEI.');
      const teto = daMoedaLocalDeHoje(regime.tetoAnual, paisDaVida(v)) / 12;
      if (e.salario > teto * 1.0) return bloqueio('requisito', `O faturamento passa do limite do ${regime.nome} (cerca de ${moeda(teto * 12)} por ano).`);
      return PERMITIDO;
    }
    case 'deslocamento': {
      const d = deslocamento(v);
      if (!d) return bloqueio('impossivel', semTrajeto(v));
      if (a.modo === 'auto') return v.deslocamento ? PERMITIDO : bloqueio('incompativel', 'Já vai do jeito mais rápido que tem.');
      if (!d.opcoes.some(o => o.modo === a.modo)) return bloqueio('impossivel', a.modo === 'carro' || a.modo === 'moto' ? 'Precisa de um veículo que funcione e de carteira de motorista.' : a.modo === 'bicicleta' ? 'Precisa de uma bicicleta — e de um trajeto que caiba de bicicleta.' : 'Não dá para fazer esse trajeto assim aqui.');
      if (d.modo === a.modo) return bloqueio('incompativel', 'Já vai assim.');
      return PERMITIDO;
    }
    case 'facultativo': {
      const pa = v.trabalho.pausa;
      if (!pa || pa.intensidade !== 'total') return bloqueio('incompativel', 'Só durante uma pausa no trabalho.');
      return (!!pa.facultativo) === a.ativo ? bloqueio('incompativel', 'Já está assim.') : PERMITIDO;
    }
    case 'cuidar_da_casa': {
      if (v.trabalho.pausa) return bloqueio('incompativel', 'Você já está cuidando.');
      if (i < maioridade(v)) return bloqueio('impossivel', 'Não se aplica.');
      if (a.intensidade === 'parcial') { const r = podeReduzir(v); return r === true ? PERMITIDO : bloqueio('incompativel', r); }
      if (!v.trabalho.atual) return bloqueio('incompativel', 'Você não está trabalhando.');
      if (v.trabalho.atual.contrato === 'militar') return bloqueio('incompativel', 'A carreira militar não tem pausa assim.');
      const par = parceiro(v);
      const casa = filhos(v).some(f => v.vinculos[f.id]?.convivio.includes('casa') && idadePessoa(v, f) < 14);
      if (!(par && par.vin.convivio.includes('casa') && par.p.renda > 0) && !casa) return bloqueio('requisito', 'Sem outra renda em casa, parar de trabalhar não se sustenta.');
      return { grau: 'permitido', motivo: `Sem renda própria, a contribuição ${previdenciaDaVida(v).ao} para — a não ser que se pague ${textoLocal(v, 'facultativo')}.` };
    }
    case 'voltar_mercado': return v.trabalho.pausa ? PERMITIDO : bloqueio('incompativel', 'Não há pausa para encerrar.');
    case 'intencao_trabalho': return podeDeclararIntencao(v, a.quer);
    case 'parar_por_fora': return v.caminhos.envolvimento && v.caminhos.envolvimento.parou === undefined ? PERMITIDO : bloqueio('incompativel', 'Não se aplica.');
    case 'adotar_pet': {
      const an = animalDoAbrigo(v, a.animalId);
      if (!an) return bloqueio('impossivel', 'Esse bicho já foi adotado.');
      if (jaFez(v, 'adotou_pet')) return bloqueio('incompativel', 'Um bicho novo por ano já é bastante.');
      const d = podeTerPet(v, an.especie, an.porte);
      return d.grau === 'permitido' ? PERMITIDO : d.grau === 'improvavel' ? { grau: 'improvavel', motivo: d.motivo, chance: 0.5 } : bloqueio(d.grau, d.motivo!);
    }
    case 'comprar_pet': {
      const o = ofertaDePet(v, a.ofertaId);
      if (!o) return bloqueio('impossivel', 'Esse animal já foi vendido.');
      if (i < maioridade(v)) return bloqueio('ilegal', 'Comprar um animal é coisa de adulto.');
      if (jaFez(v, 'adotou_pet')) return bloqueio('incompativel', 'Um bicho novo por ano já é bastante.');
      const d = podeTerPet(v, o.especie, o.porte);
      if (d.grau !== 'permitido' && d.grau !== 'improvavel') return bloqueio(d.grau, d.motivo!);
      const pag = vereditoDePagar(v, o.preco);
      if (pag.grau !== 'permitido') return pag;
      return d.grau === 'permitido' ? PERMITIDO : { grau: 'improvavel', motivo: d.motivo, chance: 0.5 };
    }
    case 'entregar_pet': {
      const p = v.pessoas[a.petId];
      return p?.especie && p.vivo && p.pet?.origem === 'ilegal' && v.vinculos[p.id] ? PERMITIDO : bloqueio('impossivel', 'Não se aplica.');
    }
    case 'veterinario': {
      const d = disponibilidadeVeterinario(v, v.pessoas[a.petId], a.opcao);
      return deOk(d);
    }
    case 'levar_pet': {
      const p = v.pessoas[a.petId];
      if (!p?.especie || !p.vivo) return bloqueio('impossivel', 'Não há esse animal.');
      // REWORK 12.2: o que fugiu não está para ser trazido; o que foi para uma instituição (o zoológico, o criadouro), lá fica.
      if (p.pet?.fugiu !== undefined) return bloqueio('impossivel', 'Fugiu e não foi encontrado.');
      if (p.pet?.instituicao) return bloqueio('impossivel', `Vive agora com ${p.pet.instituicao}.`);
      if (p.especie && legalidade(p.especie, v.moradia.municipioId) === 'proibido') return bloqueio('ilegal', 'A lei daqui não permite essa espécie em casa.');
      if (moraComFamiliaDeOrigem(v)) return bloqueio('incompativel', 'Vocês já moram na mesma casa.');
      if (p.pet?.tutor === 'eu' && v.vinculos[p.id].convivio.includes('casa')) return bloqueio('incompativel', 'Já mora com você.');
      if (p.municipioId !== v.moradia.municipioId) return bloqueio('requisito', 'Mora em outra cidade.');
      if (v.moradia.aceitaPet === false) return bloqueio('requisito', 'O contrato do aluguel não aceita animais.');
      if (v.moradia.tipo === 'cedida') return bloqueio('requisito', 'Morando de favor, não dá para levar um bicho.');
      return v.vinculos[p.id].proximidade >= 30 ? PERMITIDO : bloqueio('incompativel', 'Vocês não são tão próximos.');
    }
    case 'pedir_ajuda_familia': return disponibilidadePedirAjuda(v, a.motivo);
    case 'contribuicao': {
      if (!moraComFamiliaDeOrigem(v)) return bloqueio('impossivel', 'Só para quem mora com a família.');
      const aut = autonomia(v, 'contribuir');
      if (aut.grau !== 'permitido') return aut;
      if (rendaPropriaMensal(v) <= 0) return bloqueio('impossivel', 'Sem renda, não há o que pôr em casa.');
      if ((v.origem.contribuicao ?? 'combinado') === a.valor) return bloqueio('incompativel', 'Já é assim.');
      return PERMITIDO;
    }
    case 'aparencia': return disponibilidadeAparencia(v, a.mudanca);
    case 'rosto14': return disponibilidadeRosto14(v, a.mudanca);
    case 'corpo23': return disponibilidadeCorpo23(v, a.mudanca);
    case 'corpo24': return disponibilidade24(v, a.op);
    case 'piercing14': return disponibilidadePiercing14(v, a.oque);
    case 'viagem14': if (emRepouso17(v)) return bloqueio('incompativel', `${emRepouso17(v)!} Viagem longa, também não.`);
      return fronteirasFechadas(v) && !a.destino.startsWith('neg_sao_paulo') ? bloqueio('impossivel', fronteirasFechadas(v)!) : disponibilidadeViagem14(v, a);
    case 'conquistas14': return disponibilidadeConquistas14(v, a.oque);
    case 'justica14': return disponibilidadeJustica14(v, a.oque);
    case 'crenca14': return disponibilidadeCrenca14(v, a.op);
    case 'dep14': return disponibilidadeDep14(v, a.oque);
    case 'futsal14': return disponibilidadeFutsal14(v, a.oque);
    case 'moveis14': return disponibilidadeMoveis14(v, a.oque);
    case 'celular15': return disponibilidadeCelular15(v, a.oque);
    case 'conectada19': return disponibilidadeConectada19(v, a.oque);
    case 'haras19': return disponibilidadeHaras19(v, a.oque);
    case 'auto20': return disponibilidadeAuto20(v, a.oque);
    case 'esports25': return disponibilidadeEsports25(v, a.oque);
    case 'eras4': return disponibilidadeEras4(v, a.oque, a.movimento);
    case 'pos26': return disponibilidadePos26(v, a.ocupacaoId);
    case 'luta26': return disponibilidadeLuta26(v, a.estilo);
    case 'clube20': return disponibilidadeClube20(v, a.oque);
    case 'equipe32': return disponibilidadeEquipe32(v, a.oque);
    case 'org31': return disponibilidadeOrg31(v, a.oque);
    case 'agro19': return disponibilidadeAgro19(v, a.oque);
    case 'oficio16': return disponibilidadeOficio16(v, a.oque);
    case 'religiao16': return disponibilidadeReligiao16(v, a.oque);
    case 'rural18': return disponibilidadeRural18(v, a.oque);
    case 'aposta18': return disponibilidadeAposta18(v, a.oque);
    case 'visibilidade': return disponibilidadeVisibilidade(v, a.oque);
    case 'comprar_item': return disponibilidadeComprarItem(v, a.itemId, a.marca, a.loja);
    case 'estetica': return disponibilidadeProcedimento(v, a.id, a.clinica, a.alvo, a.revisao);
    case 'tatuar': return disponibilidadePedido(v, a);
    case 'remover_tatuagem': return disponibilidadeRemover(v, a.id);
    case 'retocar_tatuagem': return disponibilidadeRetocar(v, a.id);
    case 'ressignificar_tatuagem': return disponibilidadeRessignificar(v, a.id, a.significado);
    case 'compor_tatuagens': return disponibilidadeCompor(v, a.modelo, a.lado, a.proprio);
    case 'em_casa': return disponibilidadeFazerEmCasa(v, a.oque);
    case 'usar_item': return disponibilidadeUsarItem(v, a.itemId, a.usar, a.id);
    case 'comprar_coisa': {
      // VIDA 17: os móveis com função (a cama por quarto, o sofá da sala, a geladeira da cozinha) têm vagas.
      const vg = vagaPara17(v, a.coisaId);
      if (a.substituir) return podeTrocar17(v, a.coisaId, a.substituir) ? disponibilidadeComprarCoisa(v, a.coisaId, a.marca, a.loja, true) : bloqueio('impossivel', 'Essa peça não ocupa o mesmo lugar.');
      if (vg && !vg.livre) { const base = disponibilidadeComprarCoisa(v, a.coisaId, a.marca, a.loja, true); return podeTentar(base) ? bloqueio('incompativel', vg.motivo ?? 'Não há vaga para mais uma.') : base; }
      return disponibilidadeComprarCoisa(v, a.coisaId, a.marca, a.loja, !!vg?.livre);
    }
    case 'personalizar': return disponibilidadePersonalizar(v, a.op);
    case 'vender_coisa': return disponibilidadeVenderCoisa(v, a.coisaTidaId);
    case 'usar_coisa': return disponibilidadeUsarCoisa(v, a.coisaTidaId, a.uso, a.pessoaId);
    case 'presentear': return disponibilidadePresentear(v, a.pessoaId, a.coisaId, a.ocasiao);
    case 'encontro': return disponibilidadeEncontro(v, a.oque, a.convidados, a.jeito, a.rachar);
    case 'instrumento': return disponibilidadeInstrumento(v, a.id);
    case 'rede': return disponibilidadeRede(v, a.op);
    case 'oficio': return disponibilidadeOficio(v, a.oque);
    case 'formacao': return disponibilidadeFormacao(v, a.oque);
    case 'trajetoria': return disponibilidadeParalela(v, a.oque, a.k);
    case 'cnh_preparar': return disponibilidadePrepararCnh(v, a.como);
    case 'habilitacao': return disponibilidadeHabilitacao(v, a.qual);
    // REWORK 12.25: quem é procurado (o mandado, a fuga) não passa por fronteira — o passaporte acusaria.
    case 'experiencia': if (emRepouso17(v) && /^viagem/.test(a.id)) return bloqueio('incompativel', `${emRepouso17(v)!} Viagem longa, também não.`);
      return a.id === 'viagem_exterior' && v.justica?.foragido ? bloqueio('impossivel', 'Quem é procurado não passa por uma fronteira: o passaporte acusaria.') : a.id === 'viagem_exterior' && fronteirasFechadas(v) ? bloqueio('impossivel', fronteirasFechadas(v)!) : disponibilidadeExperiencia(v, a.id, a.escolha, a.luaDeMel);
    case 'renomear': return disponibilidadeRenomear(v, a.alvo, a.nome, a.k, a.pessoaId);
    case 'cnh_prova': return cnhEmProva(v) ? PERMITIDO : bloqueio('incompativel', 'A prova ainda não foi marcada.');
    case 'cnh':
    {
      const pode = podeComecarCnh(v);
      if (pode.grau !== 'permitido') return pode;
      const h = habilitacaoDaVida(v);
      if (v.trabalho.licencas.includes('cnh')) return bloqueio('incompativel', `Você já tem ${h.a}.`);
      if (v.processos.some(p => p.tipo === 'cnh')) return bloqueio('incompativel', `Já está ${h.naEscola}.`);
      return vereditoDePagar(v, custoCnh(v), h.regra.autoescolaObrigatoria ? 'A autoescola custa cerca de' : 'As aulas e as taxas custam cerca de');
    }
  }
}

/** Onde a autoescola é obrigatória, o pacote dela; onde não é, as taxas e umas aulas. */
/** A maioridade civil do lugar onde a pessoa mora (18 quase sempre; 19 na Coreia do Sul): `mundo/regras`. */
const maioridade = (v: Vida) => regrasDaVida(v).maioridade;

/** Onde a autoescola é obrigatória, o pacote dela; onde não é, as taxas e umas aulas. */
const custoCnh = (v: Vida) => Math.round((habilitacaoDaVida(v).regra.autoescolaObrigatoria ? 3200 : 1100) * economiaLocal(v.moradia.municipioId).custo / 10) * 10;

/** `{ ok, motivo, resgate }` dos sistemas vira veredito (com o resgate possível, quando é só a conta que não cobre). */
const deOk = (d: { ok: boolean; motivo?: string; resgate?: Veredito['resgate'] }): Veredito => (d.ok ? PERMITIDO : { grau: 'requisito', motivo: d.motivo, ...(d.resgate ? { resgate: d.resgate } : {}) });

/* ------------------------------------------------------------ Condições de compra */

export interface Condicoes {
  veredito: Veredito;
  preco: number;
  entrada: number;
  entradaMinima: number;
  financiado: number;
  parcela: number;
  meses: number;
  jurosMes: number;
  /** Custos da compra (escritura, impostos) — só imóveis. */
  custos: number;
  /** Quanto a parcela pesa na renda considerada. */
  peso: number;
  /** Total pago ao fim (entrada + parcelas). */
  total: number;
  social: boolean;
  prazoMaximo: number;
}

/** Renda que o banco considera: a sua e, morando junto, a da parceria (composição de renda). */
function rendaParaCredito(v: Vida): number {
  const par = parceiro(v);
  const junto = par && v.vinculos[par.p.id].convivio.includes('casa');
  // REWORK 12: o banco conta só 70% do aluguel que a pessoa recebe (vacância, calote) — antes, contava inteiro, e
  // cada imóvel alugado financiava o próximo.
  const alugueis = v.financas.bens.reduce((s, b) => s + (b.tipo === 'imovel' && b.alugadoPor && !b.calote ? b.alugadoPor : 0), 0);
  return rendaPropriaMensal(v) - alugueis * 0.3 + (junto ? par!.p.renda : 0);
}

/** REWORK 12: quantos financiamentos de imóvel um banco aceita ao mesmo tempo (o terceiro já é investidor alavancado). */
export const MAX_FINANCIAMENTOS_IMOVEL = 2;

/** Condições para comprar um imóvel: entrada, prazo, parcela, peso no orçamento. */
export function condicoesImovel(v: Vida, preco: number, financiar: boolean, entrada?: number, prazoAnos?: number): Condicoes {
  const i = idade(v);
  const custos = Math.round(preco * 0.04 / 100) * 100;
  const renda = rendaParaCredito(v);
  const social = renda <= 8600 && !v.financas.bens.some(b => b.tipo === 'imovel') && preco <= 350000 * Math.pow(economiaLocal(v.moradia.municipioId).custo, 1.2);
  const prazoMaximo = Math.max(0, Math.min(35, 80 - i));
  const entradaMinima = Math.round(preco * (social ? 0.1 : 0.2));
  const base: Omit<Condicoes, 'veredito'> = { preco, entrada: preco, entradaMinima, financiado: 0, parcela: 0, meses: 0, jurosMes: 0, custos, peso: 0, total: preco + custos, social, prazoMaximo };
  if (!financiar) {
    return { ...base, veredito: vereditoDePagar(v, preco + custos, `À vista, com ${fmt(custos)} de escritura e impostos:`) };
  }
  const meses = Math.round(Math.min(prazoAnos ?? 30, prazoMaximo) * 12);
  const ent = Math.round(Math.max(entradaMinima, Math.min(preco, entrada ?? entradaMinima)));
  const jurosMes = juroDeFinanciamento(v, social ? 'imovel_social' : 'imovel');
  const financiado = preco - ent;
  const parcela = meses > 0 ? Math.round(parcelaPrice(financiado, jurosMes, meses)) : 0;
  const peso = parcela / Math.max(1, renda);
  const out = { ...base, entrada: ent, financiado, parcela, meses, jurosMes, peso, total: ent + custos + parcela * meses };
  if (v.financas.negativado) return { ...out, veredito: bloqueio('requisito', `${textoLocal(v, 'comNomeSujo')}, nenhum banco financia.`) };
  const epocaI = creditoDaEpoca(v); if (epocaI) return { ...out, veredito: epocaI };
  if (prazoMaximo < 5) return { ...out, veredito: bloqueio('requisito', 'Nenhum banco financia com esse prazo na sua idade.') };
  if (v.financas.dividas.filter(d => d.tipo === 'financiamento_imovel' && d.saldo > 0).length >= MAX_FINANCIAMENTOS_IMOVEL) return { ...out, veredito: bloqueio('requisito', `Já há ${MAX_FINANCIAMENTOS_IMOVEL} financiamentos de imóvel em aberto: o banco só financia outro quando um deles for quitado.`) };
  if (renda <= 0) return { ...out, veredito: bloqueio('requisito', 'Sem renda comprovada, não há financiamento.') };
  if (peso > 0.3) return { ...out, veredito: bloqueio('requisito', `A parcela (${fmt(parcela)}) passaria de 30% da renda${parceiro(v) && v.vinculos[parceiro(v)!.p.id].convivio.includes('casa') ? ' de vocês' : ''}.`) };
  if (comprometimento(v, parcela) > 0.45) return { ...out, veredito: bloqueio('requisito', 'Somada às parcelas que você já tem, não cabe na renda.') };
  // O dinheiro por último: a entrada existe (conta, ou aplicações que o jogador pode tirar)?
  return { ...out, veredito: vereditoDePagar(v, ent + custos, `A entrada, com ${fmt(custos)} de escritura, é`) };
}

/** ERAS v4: o banco da época (a assinatura do marido, o bairro marcado em vermelho) — `eras/base/sociedade4`. */
function creditoDaEpoca(v: Vida): Veredito | undefined {
  const b = epocaNoCredito(v).bloqueio?.barreira;
  return b ? bloqueio(b.natureza === 'lei' ? 'ilegal' : 'requisito', `${b.texto}${b.alternativa ? ` ${b.alternativa}` : ''}`) : undefined;
}

/** Condições para comprar um veículo. */
/** VIDA 69: quanto a loja dá no seu usado (um pouco menos que vender por conta), já descontado o que falta pagar dele. */
export function valorNaTroca69(v: Vida, bemId: string): { ok: boolean; valor: number; motivo: string } {
  const b = v.financas.bens.find(x => x.id === bemId);
  if (!b || b.tipo !== 'veiculo') return { ok: false, valor: 0, motivo: 'Esse veículo não é seu.' };
  if (b.bloqueio) return { ok: false, valor: 0, motivo: 'Bloqueado pela Justiça enquanto o processo corre: não entra na troca.' };
  const deve = v.financas.dividas.find(d => d.bemId === b.id)?.saldo ?? 0;
  const valor = Math.round((valorDeVenda(b, v) * 0.94 - deve) / 100) * 100;
  return valor > 0 ? { ok: true, valor, motivo: '' } : { ok: false, valor: 0, motivo: deve ? 'O que falta do financiamento é mais do que a loja paga nele.' : 'A loja não paga nada por ele.' };
}

export function condicoesVeiculo(v: Vida, preco: number, financiar: boolean, entrada?: number): Condicoes {
  const base: Omit<Condicoes, 'veredito'> = { preco, entrada: preco, entradaMinima: Math.round(preco * 0.2), financiado: 0, parcela: 0, meses: 0, jurosMes: 0, custos: 0, peso: 0, total: preco, social: false, prazoMaximo: 5 };
  if (!financiar || preco < 8000) return { ...base, veredito: vereditoDePagar(v, preco) };
  const meses = 48;
  const ent = Math.round(Math.max(base.entradaMinima, Math.min(preco, entrada ?? base.entradaMinima)));
  const jurosMes = juroDeFinanciamento(v, 'veiculo');
  const financiado = preco - ent;
  const parcela = Math.round(parcelaPrice(financiado, jurosMes, meses));
  const renda = rendaPropriaMensal(v);
  const out = { ...base, entrada: ent, financiado, parcela, meses, jurosMes, peso: parcela / Math.max(1, renda), total: ent + parcela * meses };
  if (v.financas.negativado) return { ...out, veredito: bloqueio('requisito', `${textoLocal(v, 'comNomeSujo')}, nenhum banco financia.`) };
  const epocaV = creditoDaEpoca(v); if (epocaV) return { ...out, veredito: epocaV };
  if (renda <= 0) return { ...out, veredito: bloqueio('requisito', 'Sem renda, não há financiamento.') };
  if (out.peso > 0.3) return { ...out, veredito: bloqueio('requisito', `A parcela (${fmt(parcela)}) passaria de 30% da sua renda.`) };
  if (comprometimento(v, parcela) > 0.45) return { ...out, veredito: bloqueio('requisito', 'Somada às parcelas que você já tem, não cabe na renda.') };
  return { ...out, veredito: vereditoDePagar(v, ent, 'A entrada é de') };
}

/** Empréstimo pessoal (ou consignado, para quem tem salário garantido ou aposentadoria). */
export function condicoesEmprestimo(v: Vida, valor: number, meses: number): Condicoes & { consignado: boolean; maximo: number } {
  const e = v.trabalho.atual;
  const consignado = !!v.trabalho.aposentadoria || e?.contrato === 'servidor' || e?.contrato === 'militar' || e?.contrato === 'clt';
  const renda = rendaPropriaMensal(v);
  const maximo = Math.round(renda * (consignado ? 18 : 6) / 100) * 100;
  const jurosMes = juroDeFinanciamento(v, consignado ? 'consignado' : 'emprestimo');
  const prazo = Math.max(6, Math.min(consignado ? 84 : 48, meses));
  const parcela = Math.round(parcelaPrice(valor, jurosMes, prazo));
  const base = { preco: valor, entrada: 0, entradaMinima: 0, financiado: valor, parcela, meses: prazo, jurosMes, custos: 0, peso: parcela / Math.max(1, renda), total: parcela * prazo, social: false, prazoMaximo: consignado ? 7 : 4, consignado, maximo };
  if (idade(v) < maioridade(v)) return { ...base, veredito: bloqueio('ilegal', 'Empréstimo exige maioridade.') };
  if (v.financas.negativado) return { ...base, veredito: bloqueio('requisito', `${textoLocal(v, 'comNomeSujo')}, nenhum banco empresta.`) };
  const epocaE = creditoDaEpoca(v); if (epocaE) return { ...base, veredito: epocaE };
  if (renda <= 0) return { ...base, veredito: bloqueio('requisito', 'Sem renda, ninguém empresta.') };
  if (valor < 500) return { ...base, veredito: bloqueio('requisito', `O mínimo é ${moeda(500)}.`) };
  if (valor > maximo) return { ...base, veredito: bloqueio('requisito', `Pela sua renda, o banco empresta até ${fmt(maximo)}.`) };
  if (comprometimento(v, parcela) > (consignado ? 0.35 : 0.4)) return { ...base, veredito: bloqueio('requisito', 'A parcela não cabe junto com as que você já tem.') };
  return { ...base, veredito: PERMITIDO };
}

/* ================================================================= Execução */

/**
 * VIDA 27 · §13: o encontro por acaso no lugar da ação — presencial, nunca notificação. Numa SAÍDA (o restaurante, a festa,
 * a praia, o show, a viagem), abre a cena com a escolha; numa COMPRA (o shopping, a loja), acontece sem interromper a
 * compra: um "quanto tempo!" no caminho, dito no resultado e na Linha da Vida (e a conversa pode continuar por mensagem).
 * Devolve o texto a somar ao resultado (só na compra).
 */
export function abrirEncontro27(v: Vida, r: Rng, tipoDaAcao = ''): string | undefined {
  const e = v.celular15?.encontro27;
  if (!e || e.t !== v.t) return undefined;
  const p = e.pid ? v.pessoas[e.pid] : undefined;
  if (!e.fa && !p?.vivo) { delete v.celular15!.encontro27; return undefined; }
  if (COMPRAS27.has(tipoDaAcao) || v.momento) {
    const ex = !!p && v.vinculos[p.id]?.romance?.estagio === 'ex';
    const cena = textoDoEncontro27(v) ?? '';
    const fim = resolverEncontro27(v, r, e.fa ? 'conversar' : ex ? 'cumprimentar' : 'conversar');
    const texto = `${cena} ${fim}`.trim();
    escrever(v, { texto: cena, relevancia: 'cotidiano', tema: 'amizade', ...(p ? { pessoas: [p.id] } : {}) });
    return texto;
  }
  const d = conteudoPorId(e.fa ? 'enc27_fa' : 'enc27_acaso');
  if (!d || d.tipo !== 'decisao') { delete v.celular15!.encontro27; return undefined; }
  abrirDecisao(v, d, contexto(v, r, p ? { pessoa: p } : {}));
  return undefined;
}
const COMPRAS27 = new Set(['comprar_item', 'comprar_coisa', 'comprar_veiculo', 'comprar_imovel', 'compras', 'presente', 'conquistas14']);

export function executar(vida: Vida, a: Acao): Retorno {
  entrarNaVida(vida);
  const disp = disponibilidade(vida, a);
  if (!podeTentar(disp)) return { vida, aviso: { texto: disp.motivo ?? 'Não é possível agora.', tom: 'ruim' } };
  let resultado: string | undefined;
  let aviso: Retorno['aviso'];
  let titulo: string | undefined;
  let pessoaId: string | undefined;
  let consequencias: string[] | undefined;
  let desfecho: Desfecho13 | undefined;
  const antes = vida.biografia.length;
  const { vida: nova } = transacao(vida, (v, r) => {
    // O extrato (`extrato`): o que mexeu no dinheiro antes (os acontecimentos do fim do ano) e o que esta escolha
    // mexeu ficam, cada um, com o seu nome — nenhum real some sem linha.
    conferir(v, 'Acontecimentos do fim do ano', 'acontecimento');
    const tinhaMomento = !!v.momento;
    // VIDA 13 · Ações: o retrato de antes (a conta, o caixa da empresa) e o que os sistemas anotarem para o resultado.
    const momentoAntes = v.momento;
    const umaPorVez = a.tipo === 'decidir' && !!a.umaPorVez;
    const emp = 'empresaId' in a && typeof a.empresaId === 'string' ? empresa(v, a.empresaId) : undefined;
    const retrato = antesDaAcao13(v, emp);
    const porta66 = a.tipo === 'oportunidade' ? v.caminhos.oportunidades.find(x => x.id === a.id) : undefined;
    // REWORK 9 · PROG-01: o que a escolha fizer com uma frente é atribuído a ela (`acao:oficio`, `acao:formacao`…).
    const { valor: out, esperado, mudou } = recolherDesfecho13(() => praticandoPor(`acao:${a.tipo}`, () => executarNaTransacao(v, r, a)));
    // VIDA 73: a confirmação das outras ações (o contrato, a mudança, a dívida quitada, a semana) também varia.
    if (a.tipo !== 'pessoa') { if (out.resultado) out.resultado = variar73(v, 'acao', out.resultado); if (out.aviso?.texto && out.aviso.tom !== undefined) out.aviso = { ...out.aviso, texto: variar73(v, 'acao', out.aviso.texto) }; }
    // VIDA 66: o resultado fala do jeito da época, como a decisão e a Linha da Vida (só elas passavam pela peneira).
    if (v.era && out.resultado) out.resultado = textoDaEpoca(v, out.resultado);
    // VIDA 66: o convite respondido fica no E-mail, em "Respondidos".
    if (porta66 && a.tipo === 'oportunidade' && !v.caminhos.oportunidades.some(x => x.id === porta66.id)) guardarEmail66(v, porta66, a.aceitar, out.resultado ?? out.aviso?.texto);
    resultado = out.resultado;
    aviso = out.aviso;
    titulo = out.titulo;
    pessoaId = out.pessoaId;
    consequencias = out.consequencias;
    // Um conflito de trajetórias criado pela ação vira pergunta na hora (nunca fica resolvido em silêncio).
    if (v.caminhos.pendente && !v.momento) abrirConflitoPendente(v, r);
    // REWORK 11.5 · EVT-01: a decisão do ano que esperava a vez abre quando esta ação fechou a que estava aberta por outro
    // caminho (o conflito resolvido em Carreira) — nunca se perde por isso. (A resolução normal já abre a próxima.)
    if (tinhaMomento && !v.momento && !umaPorVez) abrirProximaDaFila(v);
    conferir(v, ...linhaDoExtrato(a));
    // VIDA 66: o aporte, a obra, a decisão da mesa: o valor das empresas acompanha na hora (antes, só na virada do ano).
    reavaliarEmpresas14(v);
    // VIDA 69: pechinchar e guardar um desejo são coisas da vitrine: não movem o ano nem trazem ninguém.
    if (a.tipo === 'personalizar' && (a.op.o === 'desejo69' || a.op.o === 'carro69')) return;
    // VIDA 15: o ano anda com o que você faz — chega mais gente; um lugar pode pôr alguém conhecido no caminho.
    depoisDaAcao15(v, a as unknown as { tipo: string; [k: string]: unknown });
    // VIDA 30 · §3: o convite aceito no celular vira o evento EM PESSOA (com uma figura do meio).
    const c30 = v.fama30?.cena;
    if (c30 && c30.t === v.t && c30.tipo === 'evento' && !v.momento) { const d30 = conteudoPorId('fama30_evento'); const ctx30 = d30 && d30.tipo === 'decisao' ? preparar(d30, v, r) : null; if (d30 && d30.tipo === 'decisao' && ctx30) abrirDecisao(v, d30, ctx30); else delete v.fama30!.cena; }
    // VIDA 27 · §13: o encontro por acaso no lugar da ação é uma cena presencial, aberta agora (não uma notificação).
    const encontro = abrirEncontro27(v, r, a.tipo);
    if (encontro) { out.resultado = out.resultado ? `${out.resultado} ${encontro}` : encontro; resultado = out.resultado; }
    // REWORK 9: a agenda guarda só escolhas de coisas que existem (a atividade largada leva o lugar dela junto).
    limparAgenda(v);
    // REWORK 12.4: os objetos nunca ficam num lugar que deixou de existir (o imóvel vendido, a casa para onde se mudou).
    normalizarLocais(v);
    // VIDA 13 · Ações: o resultado imediato. Fica na vida (até ser visto) quando há uma decisão atrás dele: a próxima do ano
    // (uma de cada vez) ou a que esta ação abriu — antes, a decisão aberta escondia o resultado da ação que a trouxe.
    const texto = a.tipo === 'decidir' ? out.resultado : out.resultado ?? out.aviso?.texto;
    if (texto && a.tipo !== 'desfecho13') {
      const dec = a.tipo === 'decidir' ? momentoAntes : null;
      desfecho = montarDesfecho13(v, retrato, {
        titulo: dec ? dec.titulo.replace(/ · .*$/, '') : out.titulo ?? 'O que aconteceu', texto,
        escolha: dec && a.tipo === 'decidir' ? dec.opcoes.find(o => o.id === a.opcaoId)?.texto : undefined,
        mudancas: [...mudou, ...(out.consequencias ?? []), ...v.biografia.slice(antes).filter(e => e.relevancia !== 'tecnico').map(e => e.texto)],
        esperado, empresa: emp, pessoaId: out.pessoaId
      });
      if (umaPorVez || (!tinhaMomento && v.momento)) v.desfecho13 = desfecho;
    }
  });
  // REWORK 12.3 · D10: as consequências objetivas da ação (o Submundo as mede) vêm antes do que entrou na Linha da Vida.
  const mudancas = [...(consequencias ?? []), ...nova.biografia.slice(antes).filter(e => e.relevancia !== 'tecnico').map(e => e.texto)];
  return { vida: nova, resultado, aviso, titulo, pessoaId: pessoaId ?? (a.tipo === 'pessoa' && titulo ? a.pessoaId : undefined), ...(mudancas.length ? { mudancas } : {}), ...(desfecho ? { desfecho } : {}) };
}

/** Como cada escolha aparece no extrato do ano (o rótulo e o tipo do movimento). */
function linhaDoExtrato(a: Acao): [string, TipoMovimento] {
  switch (a.tipo) {
    case 'investir': return ['Posto nas aplicações', 'aporte'];
    case 'resgatar': return ['Tirado das aplicações', 'resgate'];
    case 'resgatar_e': return ['Compras pagas com resgate das aplicações', 'escolha'];
    case 'emprestimo': return ['Empréstimo recebido', 'divida'];
    case 'amortizar': case 'renegociar': case 'renegociar_financiamento': return ['Dívidas amortizadas e acordos', 'divida'];
    case 'pedir_ajuda_familia': return ['Ajuda pedida à família', 'familia'];
    case 'comprar_imovel': case 'vender_bem': case 'imovel': case 'comprar_veiculo': case 'veiculo': return ['Imóveis e veículos: compra, venda e reparo', 'escolha'];
    case 'migrar': return ['Mudança de país', 'escolha'];
    case 'comprar_coisa': case 'vender_coisa': return ['Coisas da casa e da vida: compra e venda', 'escolha'];
    case 'personalizar': return a.op.o === 'dinheiro66' ? ['Acordos, seguros, aluguéis e negócio', 'escolha'] : a.op.o === 'cultural' || a.op.o === 'obra' || a.op.o === 'usar_comodo' ? ['Música, arte e programas culturais', 'escolha'] : a.op.o.startsWith('veiculo') ? ['Imóveis e veículos: compra, venda e reparo', 'escolha'] : ['A casa e os objetos: reformas, fretes e personalização', 'escolha'];
    case 'presentear': return ['Presentes', 'escolha'];
    case 'fama22': return ['Fama: convites, eventos e cachês', 'escolha'];
    case 'encontro': return ['Receber gente e sair junto', 'escolha'];
    case 'instrumento': return ['Música, arte e programas culturais', 'escolha'];
    case 'rede': return ['Rede social', 'escolha'];
    case 'oficio': return ['No trabalho', 'escolha'];
    case 'formacao': return ['Na escola e na faculdade', 'escolha'];
    case 'decidir': return ['Decisões do ano', 'escolha'];
    case 'pessoa': return ['Com as pessoas: presentes, visitas, ajudas', 'escolha'];
    case 'aposta': case 'aposta18': return ['Apostas (loteria e cassino)', 'escolha'];
    case 'rural18': return ['O campo: terra, lavoura e rebanho', 'escolha'];
    case 'colecao_comprar': case 'colecao_vender': case 'colecao_ceder': return ['Coleção: compra e venda de peças', 'escolha'];
    case 'empresa_abrir': case 'empresa': case 'participacao': case 'setor': case 'obra': case 'empresa_delegar': case 'empresa129': case 'fundar129': case 'adquirir129': return ['Empresas: capital, aportes e vendas', 'escolha'];
    case 'colecao_servico': case 'colecao_proposta': case 'paralelo': return ['Coleção: compra e venda de peças', 'escolha'];
    case 'exotico_comprar': case 'instalacao_comprar': case 'pet_cuidador': case 'pet65': case 'pet_ao_zoo': case 'animal_por_fora': return ['Os bichos: compras e cuidados', 'escolha'];
    // REWORK 12.25 · FIN-12.25-01: o que é do caminho tem linha própria (antes, a ação do Submundo caía em "Compras, viagens").
    case 'clandestino': case 'submundo': case 'espolio21': case 'espolio21_lote': return ['Por fora: outros movimentos do caminho', 'por_fora'];
    case 'crime': return a.acao.area === 'justica' ? ['Justiça: advogados, fianças e custas', 'despesa'] : a.acao.area === 'corrupcao' ? ['Por fora: dinheiro posto para influenciar a Justiça', 'por_fora'] : ['Por fora: outros movimentos do caminho', 'por_fora'];
    case 'margem': return ['Justiça: advogados, fianças e custas', 'despesa'];
    case 'conquistas14': return [linhaDoExtrato14(a.oque), 'escolha'];
    case 'viagem14': return ['Viagens', 'escolha'];
    case 'justica14': return ['Justiça: advogados, acordos e custas', 'despesa'];
    case 'dep14': return ['Saúde: tratamento', 'despesa'];
    case 'auto20': return ['Automobilismo: temporadas, treino e patrocínio', 'escolha'];
    case 'esports25': return ['E-sports: treino, peneiras, equipes e propostas', 'escolha'];
    case 'eras4': return ['Os movimentos da época', 'escolha'];
    case 'pos26': return ['Trabalho: procurar emprego', 'escolha'];
    case 'luta26': return ['Esporte: o estilo de luta', 'escolha'];
    case 'clube20': return ['O clube: compra, aportes e venda', 'escolha'];
    case 'equipe32': return ['O time: fundação, reforços e venda', 'escolha'];
    case 'org31': return ['A organização de e-sports: compra, elenco e negócios', 'escolha'];
    case 'moveis14': return ['Coisas da casa e da vida: compra e venda', 'escolha'];
    default: return ['Compras, viagens e outras escolhas', 'escolha'];
  }
}

interface Saida { resultado?: string; aviso?: Retorno['aviso']; titulo?: string; pessoaId?: string; consequencias?: string[] }
const ok = (texto: string, tom: 'bom' | 'ruim' | 'neutro' = 'neutro'): Saida => ({ aviso: { texto, tom } });

function executarNaTransacao(v: Vida, r: Rng, a: Acao): Saida {
  const i = idade(v);
  switch (a.tipo) {
    case 'agenda': return ok(executarNaAgenda(v, a.op));
    case 'aposta': { const res = executarAposta(v, r, a.op); if (a.op.jogo === 'controle') return ok(a.op.oque === 'autoexcluir' ? 'Fora das apostas por um ano: a mesa fica fechada para você.' : v.apostas?.limiteAnual ? 'Limite de perda do ano: definido.' : 'O limite saiu.'); return res ? ok(res.texto, res.recebido > res.apostado ? 'bom' : res.recebido < res.apostado ? 'ruim' : 'neutro') : ok('A mão continua: pedir ou parar?'); }
    case 'crianca': { const x = executarCrianca(v, r, a.oque); return ok(x.texto, x.tom); }
    case 'pedir_compra': { const x = executarPedidoDeCompra(v, r, a.coisaId, !!a.completar, a.responsavelId); return { resultado: x.texto, titulo: 'O pedido' }; }
    case 'pedir_veiculo': {
      v.anoAtual.acoes.push(`crianca:pedido:veiculo:${a.modeloId}`);
      const o = (ofertaVeiculoPorModelo(v, a.modeloId, true) ?? ofertaVeiculoPorModelo(v, a.modeloId))!;
      const m = modeloVeiculo(o.modeloId);
      const quem = aQuemPedir(v).find(x => x.p.id === a.responsavelId) ?? aQuemPedir(v)[0];
      const res = respostaDoResponsavel(v, r, quem, o.preco);
      if (!res.sim) {
        escrever(v, { texto: `Pediu a ${quem.p.nome} ${m.nome === 'bicicleta' ? 'uma bicicleta' : `uma ${m.nome}`}. Não deu: ${res.motivo === 'dinheiro' ? 'o dinheiro da casa está contado' : 'agora não'}.`, relevancia: 'cotidiano', tema: 'familia', escolha: true });
        return { resultado: `${res.texto} Dá para guardar dinheiro e voltar depois.`, titulo: 'O pedido' };
      }
      adultoPaga(quem.p, o.preco);
      const id = `v${v.seq++}`;
      const cores = variantesDeVeiculo(m.categoria);
      const cor = o.cor ? { cor: o.cor, nome: o.corNome } : cores[Math.floor(rngDe(v.id, id, 'cor').next() * cores.length)];
      // VIDA 13: o modelo do anúncio vai junto (antes, o presente chegava sem versão e a garagem desenhava outro).
      v.financas.bens.push({ id, tipo: 'veiculo', cor: cor.cor, corNome: cor.nome, modeloId: m.id, versaoId: versaoVeiculo(o.versaoId)?.id, nome: m.nome, valor: o.preco, precoPago: o.preco, tCompra: v.t, estado: o.estado, anoFabricacao: o.anoFabricacao, usado: o.usado, dono: 'eu', historia: [{ t: v.t, texto: `Presente de ${quem.p.nome}${o.usado ? `, usada, ano ${o.anoFabricacao}` : ''}.` }] });
      v.fatos['veiculos_comprados'] = (v.fatos['veiculos_comprados'] ?? 0) + 1;
      lembrarCom(v, quem.p.id, `Comprou ${m.nome === 'bicicleta' ? 'a sua primeira bicicleta' : `uma ${m.nome}`} para você.`, 'apoio', 1, v.t, 'ela');
      escrever(v, { texto: `${quem.p.nome} comprou ${m.nome === 'bicicleta' ? 'uma bicicleta' : `uma ${m.nome}`} para você${o.usado ? ', usada' : ''}.`, relevancia: 'cotidiano', tema: 'familia', tom: 'bom', escolha: true, pessoas: [quem.p.id] });
      return { resultado: `${quem.p.nome} topou: a ${m.nome} é sua.`, titulo: 'O pedido' };
    }
    case 'parar_tratamento': return ok(pararTratamento(v, a.condicaoId), 'ruim');
    case 'alianca': return { resultado: executarAlianca(v, a.oque, a.id), titulo: a.oque === 'prometer' ? 'A promessa' : 'A aliança' };
    case 'tatica': return { resultado: mudarTatica(v, a.estilo), titulo: 'A prancheta' };
    case 'tecnico32': return { resultado: executarTecnico32(v, a.oque), titulo: infoTecnico32(a.oque).rotulo };
    case 'submundo': {
      const x = executarSubmundo(v, r, a.oque, a.ramo, a.pessoaId);
      // O que a ação desencadeou agora (o parceiro pego depois do serviço que deu errado) vira a pergunta na hora.
      if (!v.momento) { const c = candidatos(v, r, k => k.tipo === 'decisao' && /^sub[a-z]?_/.test(k.id))[0]; if (c && c.c.tipo === 'decisao') abrirDecisao(v, c.c, c.ctx); }
      return { resultado: contrair(x.texto), titulo: a.ramo ? NOME_DO_RAMO[a.ramo] : 'O caminho' };
    }
    case 'fama22': { const x = responderConvite22(v, a.oque, a.id); return { resultado: x.texto, titulo: x.titulo }; }
    case 'espolio21_lote': {
      const x = venderLote21(v, a.bemIds, a.comprador);
      sincronizarVisual(v);
      return { resultado: x.texto, titulo: 'Venda no mercado paralelo' };
    }
    case 'espolio21': {
      const x = executarEspolio21(v, a.oque, a.bemId, a.comprador);
      // A peça vai para o guarda-roupa de sempre e é vestida pelo caminho de sempre; ao sair, a Aparência se redesenha.
      if (x.vestir) usarItem(v, x.vestir.itemId, true, x.vestir.pecaId);
      sincronizarVisual(v);
      return { resultado: x.texto, titulo: x.titulo };
    }
    case 'crime': {
      const x = executarCrime(v, a.acao);
      // O que a ação desencadeou agora (o pedido de um contato, a disputa) vira a pergunta na hora.
      if (!v.momento) { const c = candidatos(v, r, k => k.tipo === 'decisao' && /^sub(125)?[a-z]?_/.test(k.id))[0]; if (c && c.c.tipo === 'decisao') abrirDecisao(v, c.c, c.ctx); }
      return { resultado: x.texto, titulo: x.titulo, consequencias: x.consequencias };
    }
    case 'margem': {
      const resultado = executarMargem(v, r, a.oque);
      // REWORK 10.5 · CRI-02: quem procura o contato recebe a proposta na hora (a mesma decisão de quando ela vem sozinha).
      if (a.oque === 'procurar_contato') { const d = conteudoPorId('ilic_proposta'); if (d && d.tipo === 'decisao') { const ctx = preparar(d, v, r); if (ctx) abrirDecisao(v, d, ctx); } }
      return { resultado, titulo: a.oque === 'reabilitacao' ? 'A reabilitação' : a.oque === 'procurar_ajuda' ? 'Pedir ajuda' : a.oque === 'procurar_contato' ? 'Um contato' : 'O processo' };
    }
    case 'prisao': { const x = executarPrisao(v, a.oque); return a.oque === 'conviver' || a.oque === 'visitas' || a.oque === 'fugir' ? { resultado: x.texto, titulo: a.oque === 'fugir' ? 'A fuga' : a.oque === 'visitas' ? 'Dia de visita' : 'No pavilhão' } : ok(x.texto, x.tom); }
    case 'resgatar_e': {
      const d = disponibilidade(v, a.acao);
      tirarDasAplicacoes(v, d.resgate!.valor, 'para pagar');
      return executarNaTransacao(v, r, a.acao);
    }
    case 'decidir': {
      if (a.resgatar) {
        const op = v.momento!.opcoes.find(o => o.id === a.opcaoId)!;
        tirarDasAplicacoes(v, op.resgate!, 'para pagar');
        liberarOpcaoPaga(v, r, a.opcaoId);
      }
      if (a.nomes73 && v.momento) nomearNoMomento73(v, a.opcaoId, a.nomes73);
      const res = resolverDecisao(v, r, a.opcaoId, !!a.umaPorVez);
      return 'erro' in res ? ok(res.erro, 'ruim') : { resultado: res.texto };
    }
    case 'nome73': return ok(mudarNome73(v, a.pessoaId, a.nome), 'bom');
    case 'desfecho13': { const t = seguirDesfecho13(v, a.oque); return t ? ok(t) : {}; }
    case 'rotina': {
      const m = modeloRotina(a.id)!;
      const atual = v.rotinas.find(x => x.id === a.id);
      if (a.ativa) {
        const nivel = a.nivel ?? atual?.nivel ?? 1;
        if (atual) {
          const antes = atual.nivel ?? 1;
          atual.nivel = nivel;
          return ok(nivel > antes ? `${m.nome}: agora ${nivelModelo(m, nivel).rotulo.toLowerCase()}.` : `${m.nome}: mais leve, ${nivelModelo(m, nivel).rotulo.toLowerCase()}.`);
        }
        // REWORK 7: a frente da atividade é a que ela pratica (a leitura pratica a língua; o teatro, o teatro) — antes,
        // procurava a frente pelo id da atividade, e quem voltava a ler ou a desenhar depois de anos não "retomava".
        const dPrincipal = (Object.entries(m.pratica ?? {}) as [string, number][]).sort((x, y) => y[1] - x[1])[0]?.[0] as keyof typeof v.caminhos.frentes | undefined;
        const f = dPrincipal ? v.caminhos.frentes[dPrincipal] : undefined;
        const retomada = f && f.meses >= 12 && v.t - f.tUltimo >= 24;
        // Atividade institucional nasce presa à instituição de agora (o time da escola A não vira o da escola B).
        const inst = DE_FORMACAO.has(a.id) ? instituicaoAtual(v)?.chave : undefined;
        v.rotinas.push({ id: a.id, tInicio: v.t, nivel, ...(inst ? { instituicao: inst } : {}) });
        if (retomada) {
          const anos = Math.floor((v.t - f!.tUltimo) / 12);
          escrever(v, { texto: `Voltou a ${m.nome.toLowerCase()} depois de ${anos} anos parad${ge(v) === 'feminino' ? 'a' : ge(v) === 'masculino' ? 'o' : 'e'}.`, relevancia: 'cotidiano', tema: 'lazer', escolha: true });
          marcar(v, 'retomada', `Retomou: ${m.nome.toLowerCase()}.`, 1, { dominio: dPrincipal as never });
        } else if (m.pratica && i < 18) {
          marcar(v, 'comecou', `Começou: ${m.nome.toLowerCase()}, aos ${i}.`, 1, { dominio: Object.keys(m.pratica)[0] as never });
        }
        return ok(`${m.nome} entrou na sua semana (${nivelModelo(m, nivel).rotulo.toLowerCase()}).`);
      }
      // VIDA 36 · BUG 5.1: parar a modalidade que é a carreira esportiva (a base do clube ou o profissional) encerra a
      // carreira — antes, só a rotina saía e o personagem continuava vinculado à base. O histórico fica (`encerrarCarreira`
      // arquiva e escreve a biografia).
      const es = v.caminhos.esporte;
      if (es && es.modalidade === a.id && (es.fase === 'base' || es.fase === 'profissional')) encerrarCarreira(v, es, 'escolha');
      v.rotinas = v.rotinas.filter(x => x.id !== a.id);
      // REWORK 11 (pendência 10.6 · A3): a terapia era o tratamento da depressão ou da ansiedade. Largá-la sem plano
      // (sem o acompanhamento médico por fora) é parar o tratamento — registrado como tal.
      if (a.id === 'terapia' && !v.financas.planoDeSaude) {
        const mentais = v.corpo.condicoes.filter(c => (c.id === 'depressao' || c.id === 'ansiedade') && c.tratando && c.diagnosticada !== false);
        for (const c of mentais) pararTratamento(v, c.id);
        if (mentais.length) return ok(`Terapia saiu da sua semana. Com ela, parou o tratamento ${mentais.length === 1 ? (mentais[0].id === 'depressao' ? 'da depressão' : 'da ansiedade') : 'da depressão e da ansiedade'}.`, 'ruim');
      }
      if (atual && m.pratica && v.t - atual.tInicio >= 24) {
        const anos = Math.floor((v.t - atual.tInicio) / 12);
        escrever(v, { texto: `Parou de ${m.nome.toLowerCase().replace(/^jogar bola$/, 'jogar bola')} depois de ${anos} anos.`.replace('Parou de tocar um instrumento', 'Parou de tocar'), relevancia: anos >= 5 ? 'biografia' : 'cotidiano', tema: 'lazer', escolha: true });
        marcar(v, 'abandono', `Parou: ${m.nome.toLowerCase()}, depois de ${anos} anos.`, anos >= 5 ? 2 : 1, { dominio: Object.keys(m.pratica)[0] as never });
      }
      return ok(`${m.nome} saiu da sua semana.`);
    }
    case 'oportunidade': {
      if (!a.aceitar) { recusarOportunidade(v, a.id); return ok('Você deixou essa passar.'); }
      const o = v.caminhos.oportunidades.find(x => x.id === a.id)!;
      const pessoaId = o.pessoaId;
      const res = aceitarOportunidade(v, r, a.id);
      if (res.entrevista) return abrirEntrevista(v, r, res.entrevista.ocupacaoId, res.entrevista.bonus, res.entrevista.via, res.entrevista.ajuste);
      if (res.decisao) {
        const d = conteudoPorId(res.decisao);
        if (d && d.tipo === 'decisao') {
          const p: Record<string, Pessoa> = {};
          if (pessoaId && v.pessoas[pessoaId]?.vivo) p.amigo = v.pessoas[pessoaId];
          const ctx = contexto(v, r, p);
          abrirDecisao(v, d, ctx);
        }
        return {};
      }
      if (v.caminhos.pendente) return {};
      return ok(res.texto, res.tom ?? 'neutro');
    }
    case 'abrir_negocio': {
      // Abrir é um processo: com o guardado, pequeno, emprestado, com sócio (`conteudo/profissao`).
      v.fatos['abrir_tipo'] = Math.max(0, NEGOCIOS.findIndex(n => n.id === a.negocio));
      const d = conteudoPorId('neg_abrir');
      if (d && d.tipo === 'decisao') {
        const socio = vinculosVivos(v).filter(x => !x.p.especie && x.p.renda >= 2500 && idadePessoa(v, x.p) >= 21 && !x.vin.romance && (x.vin.estagio === 'amigo_proximo' || x.vin.estagio === 'amigo' || x.vin.parentesco === 'irmao')).sort((p, q) => q.vin.confianca - p.vin.confianca)[0];
        // VIDA 59: quem você disse que chamaria (a parceria, um filho adulto, um parente) vem antes do amigo sorteado.
        const escolhido = socioPreferido59(v);
        abrirDecisao(v, d, contexto(v, r, escolhido ? { amigo: escolhido } : socio ? { amigo: socio.p } : {}));
        return {};
      }
      const n = abrirNegocio(v, r, a.negocio);
      return ok(`${n.nome} abriu as portas.`, 'bom');
    }
    case 'estudos129': return executarEstudos129(v, r, a);
    case 'politica': case 'profissao': case 'perseguir': {
      const res: { texto?: string; tom?: 'bom' | 'ruim' | 'neutro'; decisao?: string; papeis?: Record<string, string> } = a.tipo === 'politica' ? executarPolitica(v, r, a) : a.tipo === 'perseguir' ? executarPerseguir(v, r, a) : executarProfissao(v, r, a);
      if (v.caminhos.pendente && !res.decisao) return {};
      if (res.decisao) {
        const d = conteudoPorId(res.decisao);
        if (d && d.tipo === 'decisao') {
          const p: Record<string, Pessoa> = {};
          for (const [papel, id] of Object.entries(res.papeis ?? {})) if (v.pessoas[id]?.vivo) p[papel] = v.pessoas[id];
          abrirDecisao(v, d, contexto(v, r, p));
          return {};
        }
      }
      return ok(res.texto ?? 'Feito.', res.tom ?? 'neutro');
    }
    case 'postura':
      v.educacao.postura = a.valor;
      limparAgenda(v);
      return ok(resultadoDaPostura(v));
    case 'enem': {
      const nota = fazerEnem(v, r);
      // Com um curso em vista, a prova deixa devolutiva: onde ficou diante do corte e o que pesou.
      const dev = v.educacao.objetivo ? [...v.caminhos.devolutivas].reverse().find(d => d.tipo === 'vestibular' && d.t === v.t) : undefined;
      return { resultado: `${educacaoDaVida(v).fez(nota)}${dev ? ` ${dev.texto}` : ''}`, titulo: dev ? educacaoDaVida(v).O : undefined };
    }
    case 'objetivo_estudo': return ok(definirObjetivo(v, a.cursoId));
    case 'horizonte64': return ok(fazerHorizonte64(v, a.id, a.op, a.nome));
    case 'conhecer_alguem': {
      const out = buscarAlguem(v, r, a.contexto);
      return { resultado: out.resultado, titulo: out.titulo ?? 'Conhecer alguém', pessoaId: out.pessoaId };
    }
    case 'fazer_amizade': {
      const out = buscarAmizade(v, r, a.contexto);
      return { resultado: out.resultado, titulo: out.titulo ?? 'Fazer amizades', pessoaId: out.pessoaId };
    }
    case 'casamento': return { resultado: executarCasamento(v, a.pessoaId, a), titulo: a.op === 'celebrar' ? 'O casamento' : 'O planejamento do casamento' };
    case 'confirmar_matricula': {
      const ap = v.educacao.aprovacao!;
      v.educacao.aprovacao = undefined;
      if (a.recusar) { escrever(v, { texto: `Abriu mão da vaga em ${ap.nome}.`, relevancia: 'cotidiano', tema: 'estudo', escolha: true }); return ok('Vaga recusada.'); }
      // VIDA 12.9: a vaga de troca de curso fecha o curso de agora antes de a matrícula nova entrar.
      if (ap.troca129) encerrarParaTroca129(v);
      const situacao = propor(v, r, ap.novo);
      const porque = v.caminhos.pendente?.conflitos[0];
      return { resultado: situacao === 'pendente' ? `Matrícula em ${ap.nome}: ${porque ? `${porque.charAt(0).toLowerCase()}${porque.slice(1)}` : 'junto com o que você já tem, não cabe tudo'} — é preciso escolher o que fazer.` : `Matrícula confirmada: ${ap.nome}. As aulas começam já.`, titulo: 'Matrícula' };
    }
    case 'matricular': {
      const o: OpcaoCurso = opcoesDeCurso(v)[a.indice];
      const res = tentarIngresso(v, r, o);
      if (!res.entrou) { v.fatos[`tentou_${o.curso.id}_${Math.floor(v.t / 12)}`] = v.t; return { resultado: res.texto, titulo: 'Resultado da candidatura' }; }
      // REWORK 10.6 · C2: candidatar-se, ser aprovado e matricular-se são passos diferentes. Aprovada, a vaga é reservada
      // até o próximo ano: a matrícula é confirmada (ou recusada) em Carreira · Estudos, sabendo o que ela pede.
      if (a.etapa === 'candidatar') {
        const novo = novaMatricula(v, o);
        v.educacao.aprovacao = { novo, nome: `${o.curso.nome}, ${novo.instituicao}`, t: v.t, tAte: v.t + 12 };
        escrever(v, { texto: res.texto, relevancia: 'biografia', tema: 'estudo', tom: 'bom' });
        return { resultado: `${res.texto} A vaga está reservada até ${anoDe(v.t + 12)}: falta confirmar a matrícula (Carreira · Estudos).`, titulo: 'Resultado da candidatura' };
      }
      // Aprovado: a matrícula entra pelo mesmo caminho de tudo que chega — se não cabe com o trabalho, a vida pergunta antes.
      const situacao = propor(v, r, novaMatricula(v, o));
      // REWORK 10 · ROT-05: o porquê de verdade (o horário do treino, o lugar, o descanso) — não um "integral ou outra cidade" genérico.
      const porque = v.caminhos.pendente?.conflitos[0];
      return { resultado: situacao === 'pendente' ? `${res.texto} Mas ${porque ? `${porque.charAt(0).toLowerCase()}${porque.slice(1)}` : 'junto com o que você já tem, não cabe tudo'}: é preciso escolher o que fazer.` : res.texto };
    }
    case 'trancar':
      fecharNoHistorico(v, v.educacao.matricula!, 'trancado');
      v.educacao.matricula!.trancado = true;
      v.educacao.matricula!.tTrancou = v.t;
      escrever(v, { texto: textoDeTrancar129(v, v.educacao.matricula!), relevancia: 'biografia', tema: 'estudo', escolha: true });
      return ok('Matrícula trancada. Dá para voltar depois.');
    case 'destrancar': {
      const m = v.educacao.matricula!;
      const situacao = propor(v, r, { tipo: 'curso', cursoId: m.cursoId, via: m.financiamento ?? (m.rede === 'publica' ? 'selecao_publica' : 'privada'), modalidade: m.modalidade, rede: m.rede, mensalidade: m.mensalidade, municipioId: m.municipioId, instituicao: m.instituicao, destrancar: true });
      return situacao === 'pendente' ? ok('O curso não cabe com o que você tem hoje: a vida pergunta o que fazer.') : ok('De volta ao curso.', 'bom');
    }
    case 'abandonar_curso': {
      const m = v.educacao.matricula!;
      fecharNoHistorico(v, m, 'abandonado');
      v.educacao.matricula = undefined;
      escrever(v, { texto: `Abandonou o curso de ${conteudoCurso(m.cursoId)}.`, relevancia: 'marco', tema: 'estudo', tom: 'ruim', escolha: true });
      return ok('Curso abandonado.');
    }
    case 'largar_escola': largarEscola(v); return ok('Você deixou a escola.', 'ruim');
    case 'voltar_a_estudar': voltarAEstudar(v); return ok(`Matrícula feita ${textoLocal(v, 'supletivo').replace(/^o /, 'no ').replace(/^a /, 'na ')}.`, 'bom');
    case 'candidatar': {
      const oc = ocupacao(a.ocupacaoId);
      v.anoAtual.acoes.push(`candidatura:${oc.id}`);
      // Mandar currículo é dizer que quer trabalhar: a procura (e o que ela pesa) começa aqui (`intencao`).
      registrarProcura(v);
      if (oc.concurso) {
        const reprovou = v.caminhos.concurso.tentativas > v.caminhos.concurso.aprovacoes;
        inscrever(v, oc);
        // Tentar de novo depois de reprovar é comportamento do jogador: persistência.
        if (reprovou) aplicarPersonalidade(v, 'acao:persistir', { disciplina: 1 });
        return { resultado: `Inscrição feita. A prova é daqui a alguns meses — o resultado sai no próximo ano. ${leituraDoPreparo(v, oc)}` };
      }
      if (porContaPropria(oc)) {
        if (propor(v, r, { tipo: 'emprego', ocupacaoId: oc.id, via: 'por_conta' }) !== 'feito') return {};
        return { resultado: `Você começou a pegar trabalho como ${nomeOcupacao(v, oc)}. No começo, a freguesia é pouca.` };
      }
      const ent = abrirEntrevista(v, r, oc.id, 0, 'curriculo');
      // ERAS v2: como se achava a vaga na época (os classificados, o site, a rede profissional).
      { const como = comoAchouAVaga(v, oc.id); if (como && v.momento) v.momento.texto = `${como} ${v.momento.texto}`; }
      return ent;
    }
    case 'pedir_demissao': {
      if (eDasForcas(ocupacao(v.trabalho.atual!.ocupacaoId))) { const ind = sairDasForcas(v); if (ind) pagarComGuardado(v, Math.min(ind, disponivel(v))); return ok(ind ? 'Você saiu da Força — e indenizou a formação.' : 'Você saiu da Força.'); }
      const atual = v.trabalho.atual!;
      const nome = nomeOcupacao(v, ocupacao(atual.ocupacaoId));
      // Largar a estabilidade (concurso, anos de casa) é comportamento; trocar de emprego comum, não.
      if (atual.contrato === 'servidor' || (atual.contrato === 'clt' && v.t - atual.tInicio >= 120)) aplicarPersonalidade(v, 'acao:largar_estabilidade', { independencia: 1, coragem: 1 });
      encerrarEmprego(v, 'pediu demissão');
      escrever(v, { texto: `Pediu demissão do trabalho de ${nome}.`, relevancia: 'marco', tema: 'trabalho', escolha: true });
      return ok('Você está sem emprego agora.');
    }
    case 'horas_extras':
      if (a.parar) {
        v.trabalho.horasExtras = false;
        v.anoAtual.acoes = v.anoAtual.acoes.filter(x => x !== 'horas_extras');
        v.anoAtual.acoes.push('horas_extras_parou');
        return ok('Sem horas extras este ano: menos dinheiro, mais noite livre.');
      }
      v.anoAtual.acoes.push('horas_extras');
      v.trabalho.horasExtras = true;
      return ok('Horas extras combinadas para este ano: mais dinheiro, mais cansaço.');
    case 'cuidar': {
      const res = executarCuidado(v, r, a.cuidado);
      if (res.decisao) {
        const d = conteudoPorId(res.decisao);
        if (d && d.tipo === 'decisao') abrirDecisao(v, d, preparar(d, v, r) ?? contexto(v, r));
        return {};
      }
      return { resultado: res.resultado, titulo: TITULO_CUIDADO[a.cuidado] };
    }
    case 'pedir_aumento': {
      v.anoAtual.acoes.push('aumento');
      // Negociar é um desafio: a abordagem escolhida pesa no resultado.
      const d = conteudoPorId('trab_negociacao')!;
      const ctx = preparar(d, v, r);
      if (ctx && d.tipo === 'decisao') abrirDecisao(v, d, ctx);
      return {};
    }
    case 'aposentar':
      if (v.trabalho.atual && eDasForcas(ocupacao(v.trabalho.atual.ocupacaoId))) { irParaReserva(v, 'pedido'); return ok('Transferência para a reserva concedida.', 'bom'); }
      aposentar(v); return ok('Aposentadoria concedida.', 'bom');
    case 'colecao_comprar': return ok(comprarColecao(v, a.ofertaId), 'bom');
    case 'colecao_vender': return ok(venderColecao(v, r, a.pecaId, a.modo));
    case 'colecao_ceder': return ok(cederAoMuseu(v, empresa(v, a.empresaId)!, a.pecaId), 'bom');
    case 'empresa_abrir': { v.anoAtual.acoes.push('abriu_empresa'); return { resultado: abrirEmpresa(v, a.empresa, a.comSocio), titulo: 'Uma empresa sua' }; }
    case 'empresa': { const e = empresa(v, a.empresaId)!; return { resultado: decidirEmpresa(v, e, a.decisao), titulo: e.nome }; }
    case 'setor': { const e = empresa(v, a.empresaId)!; return { resultado: decidirSetor(v, e, a.decisao, a.alvo), titulo: e.nome }; }
    case 'obra': { const e = empresa(v, a.empresaId)!; return { resultado: decidirObra(v, e, a.oque, a.obraId), titulo: e.nome }; }
    case 'empresa129': { const e = empresa(v, a.empresaId)!; return { resultado: decidirEmpresa129(v, e, a.oque, a.alvo), titulo: e.nome }; }
    case 'fundar129': { v.anoAtual.acoes.push('abriu_empresa'); return { resultado: fundarEmpresa(v, a.setor, a.item, a.comSocio), titulo: 'Uma empresa sua' }; }
    case 'adquirir129': return { resultado: adquirirEmpresa(v, a.ofertaId, a.parte), titulo: 'Uma aquisição' };
    case 'empresa_delegar': {
      const e = empresa(v, a.empresaId)!;
      garantirSetor(v, e).delegar = a.delegar;
      return { resultado: a.delegar ? `${e.gestao.nome ?? 'O gestor'} passa a decidir o dia a dia (o cardápio, o estoque, os reparos), com o caixa da empresa. As grandes decisões continuam suas.` : 'O dia a dia volta a ser decidido por você: o gestor executa o que você mandar.', titulo: e.nome };
    }
    case 'colecao_servico': return ok(servicoColecao(v, a.pecaId, a.servico));
    case 'colecao_proposta': return ok(responderProposta(v, a.propostaId, a.aceitar), a.aceitar ? 'bom' : 'neutro');
    case 'exotico_comprar': { const pet = comprarExotico(v, r, a.ofertaId); return { resultado: `${pet.nome} chegou em casa, com os documentos em ordem.`, titulo: 'Um bicho em casa', pessoaId: pet.id }; }
    case 'instalacao_comprar': return ok(comprarInstalacao(v, a.instalacao), 'bom');
    case 'pet_cuidador': return ok(definirCuidador(v, a.petId, a.ligar));
    case 'pet65': return { resultado: fazerPet65(v, a.petId, a.op), titulo: DEFS_PET65[a.op].rotulo, pessoaId: a.petId };
    case 'pet_ao_zoo': return { resultado: petAoZoo(v, a.petId, a.empresaId), titulo: 'Para o zoológico', pessoaId: a.petId };
    case 'paralelo': { const x = executarParalelo(v, a.ofertaId, a.oque); return ok(x.texto, x.tom ?? 'neutro'); }
    case 'animal_por_fora': { const x = executarAnimalPorFora(v, a.oque, a.empresaId); return ok(x.texto, x.tom ?? 'neutro'); }
    case 'clandestino': return { resultado: contrair(decidirClandestino(v, a.oque, a.negocioId, a.alvo)), titulo: 'Negócios por fora' };
    case 'participacao': return ok(comprarParticipacao(v, a.ofertaId), 'bom');
    case 'mei': { const antes = temFato(v, 'formalizou_mei'); formalizar(v); escrever(v, { texto: antes ? `Abriu um MEI de novo, agora como ${nomeOcupacao(v, ocupacao(v.trabalho.atual!.ocupacaoId))}.` : 'Formalizou o trabalho como MEI: CNPJ, nota fiscal e a guia do mês.', relevancia: 'biografia', tema: 'trabalho', escolha: true }); return ok('Agora é MEI: uma guia por mês, tempo de INSS contando.', 'bom'); }
    case 'deslocamento': {
      const antes = deslocamento(v)!;
      v.deslocamento = a.modo === 'auto' ? undefined : { modo: a.modo, t: v.t };
      const d = deslocamento(v)!;
      const dif = d.minutos - antes.minutos;
      const dinheiro = d.passagem - antes.passagem;
      return ok(`Agora ${d.destino === 'o estudo' ? 'para o estudo' : 'para o trabalho'} você vai ${NOME_MODO[d.modo]}: ${tempoEmPalavras(d.minutos)}${dif ? ` (${dif > 0 ? `${dif} minutos a mais` : `${-dif} minutos a menos`} que antes)` : ''}${dinheiro ? `, ${dinheiro > 0 ? `mais ${fmt(dinheiro)} de passagem por mês` : `sem ${fmt(-dinheiro)} de passagem por mês`}` : ''}.`);
    }
    case 'facultativo':
      v.trabalho.pausa!.facultativo = a.ativo;
      return ok(a.ativo ? `${previdenciaDaVida(v).O} volta a contar, pago ${textoLocal(v, 'facultativo')}.` : `Sem pagar ${previdenciaDaVida(v).o}, o tempo de contribuição para.`);
    case 'cuidar_da_casa': iniciarPausa(v, 'casa', a.intensidade); return ok(a.intensidade === 'parcial' ? 'Jornada reduzida.' : 'Você parou de trabalhar para cuidar da casa e da família.');
    case 'voltar_mercado': encerrarPausa(v, 'procurar'); return ok('Hora de voltar.');
    case 'intencao_trabalho': {
      const livre = patrimonioPagaAVida(v);
      declararIntencao(v, a.quer);
      if (a.quer === 'nao_procurar') {
        escrever(v, { texto: livre ? 'Parou de procurar trabalho: o que juntou paga a vida, e o tempo agora é seu.' : 'Parou de procurar trabalho por um tempo, vivendo do que guardou.', relevancia: 'marco', tema: 'trabalho', escolha: true });
        return ok(livre ? 'Você não está mais procurando trabalho. Dá para voltar quando quiser.' : 'Você parou de procurar por agora. O guardado vai diminuindo.');
      }
      escrever(v, { texto: 'Decidiu voltar a procurar trabalho.', relevancia: 'marco', tema: 'trabalho', escolha: true });
      return ok('Você voltou a procurar trabalho.');
    }
    case 'parar_por_fora': pararIlicito(v, ''); return ok('Você saiu. O que ficou para trás ainda pode aparecer.');
    case 'pessoa': {
      const out = executarInteracao(v, r, a.pessoaId, a.interacao);
      if (out.decisao) {
        const d = conteudoPorId(out.decisao);
        if (d && d.tipo === 'decisao') {
          const p: Record<string, Pessoa> = {};
          for (const [papel, id] of Object.entries(out.papeis ?? {})) if (v.pessoas[id]?.vivo) p[papel] = v.pessoas[id];
          abrirDecisao(v, d, contexto(v, r, p));
          return {};
        }
      }
      return out;
    }
    case 'memoria': return { resultado: fazerGesto(v, r, a.pessoaId, a.gesto), titulo: v.pessoas[a.pessoaId]?.nome, pessoaId: a.pessoaId };
    case 'adotar': iniciarAdocao(v, parceiro(v)?.p.id); return ok('Processo de adoção iniciado.');
    case 'sair_de_casa': case 'trocar_moradia': {
      const o = a.ofertaId ? ofertaDeImovel(v, a.ofertaId)! : ofertaPorModelo(v, 'aluguel', a.modeloId!)!;
      const comQuem = a.dividirCom ? [...new Set([a.dividirCom].flat())].map(id => v.pessoas[id]) : [];
      alugar(v, o, undefined, false, comQuem);
      const mob = instalarMobilia14(v, o, 'aluguel'); // VIDA 14: a mobília do proprietário (ou nenhuma)
      return ok(`Casa nova: ${nomeImovel(o)}${comQuem.length ? `, dividindo com ${listaNatural(comQuem.map(p => p.nome))}` : ''}.${mob ? ` ${mob}` : ''}`, a.tipo === 'sair_de_casa' ? 'bom' : 'neutro');
    }
    case 'voltar_pais': voltarParaCasaDosPais(v); limparMobilia14(v); return ok('De volta à casa da família.');
    case 'mudar_cidade': {
      const custo = custoDeMudanca(v.moradia.municipioId, a.municipioId);
      pagarTudo(v, custo);
      mudarAgora(v, a.municipioId, '');
      limparMobilia14(v);
      // REWORK 10 · REL-01: a parceria que vem junto — combinado antes (`convivio.conversar_mudanca`), ou não.
      const par = reacaoDaParceriaAMudanca(v);
      return ok(`Mudança para ${nomeLugar(a.municipioId)} feita.${par ? ` ${par}` : ''}`);
    }
    case 'migrar': {
      // Falta na conta: as aplicações cobrem antes (a disponibilidade já perguntou).
      const av = avaliarMigracao(v, a.municipioId, a.motivo);
      if (v.financas.conta < av.custo) pagarTudo(v, 0);
      migrar(v, r, a.municipioId, a.motivo);
      limparMobilia14(v);
      const par = reacaoDaParceriaAMudanca(v);
      return { resultado: `${v.biografia[v.biografia.length - 1]?.texto ?? ''}${par ? ` ${par}` : ''}`, titulo: `A vida ${noPais(paisDaCidade(a.municipioId))}` };
    }
    case 'naturalizar': pedirNaturalizacao(v); return ok('Pedido feito: a resposta sai em um ano.', 'neutro');
    case 'comprar_veiculo': {
      const o = a.ofertaId ? ofertaDeVeiculo(v, a.ofertaId)! : ofertaVeiculoPorModelo(v, a.modeloId!, VEICULO_ANTIGO[a.modeloId!]?.usado)!;
      const m = modeloVeiculo(o.modeloId);
      const versao = versaoVeiculo(o.versaoId);
      const nome = versao ? nomeDaVersao(versao) : m.nome;
      // VIDA 69: o usado que entra na troca sai da garagem e abate o preço (se valer mais, a loja devolve a diferença).
      const troca = a.troca ? valorNaTroca69(v, a.troca) : undefined;
      const usadoSeu = a.troca ? v.financas.bens.find(b => b.id === a.troca) : undefined;
      const aPagar = Math.max(0, o.preco - (troca?.valor ?? 0));
      const cond = condicoesVeiculo(v, aPagar, a.financiar, a.entrada);
      if (usadoSeu) {
        if (v.financas.veiculoPrincipal === usadoSeu.id) v.financas.veiculoPrincipal = undefined;
        v.financas.bens = v.financas.bens.filter(b => b !== usadoSeu);
        v.financas.dividas = v.financas.dividas.filter(d => d.bemId !== usadoSeu.id);
        v.financas.conta += Math.max(0, (troca?.valor ?? 0) - o.preco);
      }
      const id = `v${v.seq++}`;
      const financiou = a.financiar && cond.financiado > 0;
      pagarTudo(v, financiou ? cond.entrada : aPagar);
      if (financiou) v.financas.dividas.push({ id: `d${v.seq++}`, tipo: 'financiamento_veiculo', saldo: cond.financiado, jurosMes: cond.jurosMes, parcela: cond.parcela, bemId: id, descricao: `Financiamento: ${nome}`, tInicio: v.t, prazo: cond.meses });
      const casal = arranjoDaCasa(v) === 'casados';
      const anterior = v.financas.bens.filter(b => b.tipo === 'veiculo');
      // A cor deste veículo (REWORK 4): o carro azul continua azul — da compra para sempre.
      // FIX pós-REWORK 4: a cor é a do anúncio (a que se viu na loja); comandos antigos sem anúncio sorteiam como antes.
      const cores = variantesDeVeiculo(m.categoria);
      const cor = o.cor ? { cor: o.cor, nome: o.corNome } : cores[Math.floor(rngDe(v.id, id, 'cor').next() * cores.length)];
      v.financas.bens.push({ id, tipo: 'veiculo', cor: cor.cor, corNome: cor.nome, modeloId: m.id, versaoId: versao?.id, nome, valor: o.preco, precoPago: o.preco, tCompra: v.t, estado: o.estado, anoFabricacao: o.anoFabricacao, usado: o.usado, dono: casal ? 'casal' : 'eu', historia: [{ t: v.t, texto: o.usado ? `Comprado usado, ano ${o.anoFabricacao}${o.historico ? ` (${o.historico})` : ''}, por ${fmt(o.preco)}.` : `Comprado zero, por ${fmt(o.preco)}.` }] });
      // VIDA 69: o que o usado escondia (o test drive mostra antes; sem ele, descobre-se em casa).
      const escondido = !!a.ofertaId && defeitoDoUsado69(v, o);
      const novoBem = v.financas.bens[v.financas.bens.length - 1];
      if (escondido && novoBem.tipo === 'veiculo') novoBem.problema = { id: `pb${v.seq++}`, texto: 'um barulho na suspensão', custo: consertoDoDefeito69(o.preco), desde: v.t, gravidade: 1, adiado: 0 };
      const sabia = negocioDe69(v, o.id)?.teste === 'defeito';
      const nVeiculos = (v.fatos['veiculos_comprados'] ?? 0) + 1;
      v.fatos['veiculos_comprados'] = nVeiculos;
      // O tipo em palavras ("carro", "moto", "bicicleta elétrica") e o gênero dele; o nome é o da versão.
      const tipo = m.categoria === 'bicicleta' || m.raro || m.foraDaRua ? m.nome : m.categoria;
      const fem = vecFeminino({ modeloId: m.id });
      const artigoNome = versao ? versao.artigo : fem ? 'a' : 'o';
      const primeiro = nVeiculos === 1 || !v.biografia.some(e => e.texto.includes(tipo));
      const verbo = anterior.length ? `Comprou também ${fem ? 'uma' : 'um'} ${tipo}` : nVeiculos === 1 || primeiro && m.categoria === 'carro' ? `Comprou ${fem ? 'a primeira' : 'o primeiro'} ${tipo}` : `Comprou ${fem ? 'uma' : 'um'} ${tipo}`;
      const qual = versao ? `: ${artigoNome === 'a' ? 'uma' : 'um'} ${nome}` : '';
      escrever(v, { texto: `${verbo}${qual}${o.usado ? `, usad${artigoNome} de ${o.anoFabricacao}` : ', zero quilômetro'}${financiou ? `, financiad${artigoNome} em ${cond.meses} vezes` : ''}.`, relevancia: m.categoria === 'carro' && (primeiro || o.preco > 60000) ? 'biografia' : 'cotidiano', tema: 'dinheiro', escolha: true , fato: { tipo: 'm_veiculo', dados: { primeiro: nVeiculos === 1 ? 1 : 0, categoria: m.categoria } } });
      return ok(`${nome.charAt(0).toUpperCase() + nome.slice(1)} ${o.usado ? `de ${o.anoFabricacao}` : 'zero'} na garagem.${usadoSeu ? ` ${usadoSeu.nome.charAt(0).toUpperCase() + usadoSeu.nome.slice(1)} ficou na loja, na troca.` : ''}${escondido && !sabia ? ' No caminho de casa, apareceu um barulho na suspensão: um test drive teria mostrado antes.' : ''}`, 'bom');
    }
    case 'comprar_imovel': {
      const o = a.ofertaId ? ofertaDeImovel(v, a.ofertaId)! : ofertaPorModelo(v, 'venda', a.modeloId!)!;
      const m = modeloMoradia(o.modeloId);
      const cond = condicoesImovel(v, o.preco, a.financiar, a.entrada, a.prazo);
      const id = `i${v.seq++}`;
      const financiou = a.financiar && cond.financiado > 0;
      pagarTudo(v, (financiou ? cond.entrada : o.preco) + cond.custos);
      if (financiou) v.financas.dividas.push({ id: `d${v.seq++}`, tipo: 'financiamento_imovel', saldo: cond.financiado, jurosMes: cond.jurosMes, parcela: cond.parcela, bemId: id, descricao: `Financiamento ${m.casa ? 'da casa' : 'do apartamento'}${cond.social ? ' (programa habitacional)' : ''}`, tInicio: v.t, prazo: cond.meses });
      const casal = arranjoDaCasa(v) === 'casados';
      const alugadoPor = a.morar ? undefined : Math.round(o.aluguel * 0.9 / 10) * 10;
      v.financas.bens.push({ id, tipo: 'imovel', modeloId: m.id, nome: m.nome, valor: o.preco, precoPago: o.preco, tCompra: v.t, municipioId: v.moradia.municipioId, estado: o.estado === 'novo' ? 100 : o.estado === 'bom' ? 82 : 55, bairro: o.bairro, indiceBairro: o.indiceBairro, alugadoPor, dono: casal ? 'casal' : 'eu', tManutencao: v.t, historia: [{ t: v.t, texto: `Comprado ${financiou ? `com ${fmt(cond.entrada)} de entrada, financiado em ${Math.round(cond.meses / 12)} anos` : 'à vista'}, por ${fmt(o.preco)}.` }] });
      if (o.estado === 'reforma') v.financas.bens[v.financas.bens.length - 1].problema = { id: `pb${v.seq++}`, texto: 'a reforma que já vinha com ele', custo: Math.round(o.preco * 0.08 / 100) * 100, desde: v.t, gravidade: 2, adiado: 0 };
      const primeira = !v.financas.bens.some(b => b.tipo === 'imovel' && b.id !== id && !b.herdado) && !temFato(v, 'comprou_imovel');
      marcarFato(v, 'comprou_imovel');
      // VIDA 14: o imóvel mobiliado vendido com a mobília (paga pelo valor de usada; as peças são suas).
      const mobC = mobiliaDaOferta14(v, o);
      const levaMobilia = mobC.nivel !== 'vazio' && a.morar && !!a.comMobilia;
      if (levaMobilia) pagarTudo(v, mobC.precoExtra);
      if (a.morar) morarNoImovel(v, id);
      const mobTexto = levaMobilia ? instalarMobilia14(v, o, 'compra') : (limparMobilia14(v), undefined);
      const artigoM = m.nome.startsWith('casa') || m.nome.startsWith('kitnet') ? 'a' : 'o';
      escrever(v, { texto: `${primeira ? `Comprou ${m.nome.startsWith('casa') ? 'a primeira casa' : 'o primeiro imóvel'}: ` : 'Comprou '}${artigoM === 'a' ? 'uma' : 'um'} ${m.nome} ${o.bairro}${financiou ? `, financiad${artigoM} em ${Math.round(cond.meses / 12)} anos${cond.social ? ' por um programa habitacional' : ''}` : ' à vista'}${a.morar ? '' : ', para alugar'}.`, relevancia: primeira || a.morar ? 'marco' : 'biografia', tema: 'casa', tom: 'bom', escolha: true , fato: { tipo: 'm_imovel', dados: { primeiro: primeira ? 1 : 0 } } });
      // 12.4.1: o resultado diz o que saiu do dinheiro e o que sobrou para gastar — o imóvel passa a ser patrimônio, não saldo.
      const pago = `Pagou ${fmt((financiou ? cond.entrada : o.preco) + cond.custos)}${financiou ? ' de entrada e escritura' : ' com a escritura'}; para gastar ficaram ${fmt(disponivel(v))}. O imóvel (${fmt(o.preco)}) entra no patrimônio.`;
      return ok(a.morar ? `A chave é sua. ${pago}${mobTexto ? ` ${mobTexto} (${fmt(mobC.precoExtra)} pela mobília.)` : ''}` : `Imóvel comprado. Alugado, deve render ${fmt(alugadoPor ?? 0)} por mês. ${pago}`, 'bom');
    }
    case 'vender_bem': {
      const b = v.financas.bens.find(x => x.id === a.bemId)!;
      const divida = v.financas.dividas.find(d => d.bemId === b.id);
      const bruto = b.tipo === 'veiculo' ? valorDeVenda(b, v) : valorDeVendaImovel(b);
      if (v.financas.veiculoPrincipal === b.id) v.financas.veiculoPrincipal = undefined;
      const liquido = bruto - (divida?.saldo ?? 0);
      v.financas.conta += liquido;
      if (v.financas.conta < 0) pagarTudo(v, 0);
      v.financas.bens = v.financas.bens.filter(x => x.id !== b.id);
      v.financas.dividas = v.financas.dividas.filter(d => d.bemId !== b.id);
      const anos = Math.max(0, Math.round((v.t - b.tCompra) / 12));
      const morava = v.moradia.imovelId === b.id;
      if (morava) {
        const m = modeloMoradia(b.modeloId);
        v.moradia = { tipo: 'aluguel', municipioId: v.moradia.municipioId, modeloId: b.modeloId, aluguel: aluguelDe(v, m, v.moradia.municipioId), padrao: v.moradia.padrao, tInicio: v.t, aceitaPet: true, bairro: b.tipo === 'imovel' ? b.bairro : undefined };
      }
      const oque = b.tipo === 'imovel' ? (b.herdado ? 'a casa da família' : morava ? 'a casa' : 'o imóvel') : textoVeiculo(b);
      escrever(v, { texto: `Vendeu ${oque}${anos >= 2 ? `, depois de ${anos} anos` : ''}${divida ? ', e o banco ficou com a parte do financiamento' : ''}.`, relevancia: b.tipo === 'imovel' ? 'marco' : anos >= 5 ? 'biografia' : 'cotidiano', tema: 'dinheiro', escolha: true });
      return ok(`Venda feita: ${fmt(Math.max(0, liquido))} livres${divida ? ' depois de quitar o financiamento' : ''}.`);
    }
    case 'veiculo': {
      const b = v.financas.bens.find(x => x.id === a.bemId) as Veiculo;
      return { resultado: executarVeiculo(v, b, a.oque), titulo: a.oque === 'consertar' || a.oque === 'revisao' ? 'Na oficina' : undefined };
    }
    case 'usar_veiculo': {
      const b = v.financas.bens.find(x => x.id === a.bemId) as Veiculo;
      const titulo = rotuloUsoVeiculo(v, b, a.oque);
      return { resultado: executarUsoVeiculo(v, r, b, a.oque), titulo };
    }
    case 'usar_casa': {
      const titulo = rotuloUsoCasa(v, a.oque);
      return { resultado: executarUsoCasa(v, r, a.oque), titulo };
    }
    case 'imovel': {
      const b = v.financas.bens.find(x => x.id === a.bemId) as Imovel;
      if (a.oque === 'morar') { morarNoImovel(v, b.id); escrever(v, { texto: `Foi morar ${b.herdado ? 'na casa da família' : `n${b.nome.startsWith('casa') ? 'a' : 'o'} ${b.nome} que era seu`}.`, relevancia: 'biografia', tema: 'casa', escolha: true }); return ok('Mudança feita.'); }
      return ok(executarImovel(v, b, a.oque));
    }
    case 'investir': {
      aplicar(v, a.destino, a.valor);
      marcarFato(v, `investiu_${a.destino}`);
      if (!temFato(v, 'primeiro_investimento') && a.destino !== 'reserva') { marcarFato(v, 'primeiro_investimento'); }
      return ok(`${fmt(a.valor)} em ${produto(a.destino).nome.toLowerCase()}.`);
    }
    case 'resgatar': {
      const ap = aplicacao(v, a.origem)!;
      const perda = ap.valor < ap.aportado;
      const tirado = resgatar(v, ap.id, a.valor);
      return ok(`${fmt(tirado)} de volta na conta${perda && produto(a.origem).risco >= 3 ? ' — vendendo abaixo do que você pôs' : ''}.`);
    }
    case 'amortizar': {
      const d = v.financas.dividas.find(x => x.id === a.dividaId)!;
      const valor = Math.min(a.valor, d.saldo);
      v.financas.conta -= valor;
      const restantes = mesesRestantes(v, d);
      d.saldo -= valor;
      if (d.saldo <= 0) {
        v.financas.dividas = v.financas.dividas.filter(x => x.id !== d.id);
        if (d.tipo === 'financiamento_imovel') escrever(v, { texto: 'Quitou o financiamento antes do prazo. A casa agora é toda sua.', relevancia: 'marco', tema: 'casa', tom: 'bom', escolha: true });
        return ok('Quitado.', 'bom');
      }
      d.parcela = Math.round(parcelaPrice(d.saldo, d.jurosMes, restantes));
      d.prazo = restantes;
      d.tInicio = v.t;
      return ok(`Amortizou ${fmt(valor)}: a parcela caiu para ${fmt(d.parcela)}.`, 'bom');
    }
    case 'emprestimo': {
      const c = condicoesEmprestimo(v, a.valor, a.meses);
      v.financas.conta += a.valor;
      v.financas.dividas.push({ id: `d${v.seq++}`, tipo: 'emprestimo', saldo: a.valor, jurosMes: c.jurosMes, parcela: c.parcela, descricao: c.consignado ? 'Empréstimo consignado' : 'Empréstimo pessoal', tInicio: v.t, prazo: c.meses });
      if (!temFato(v, 'pegou_emprestimo')) { marcarFato(v, 'pegou_emprestimo'); escrever(v, { texto: `Pegou um empréstimo de ${fmt(a.valor)}${c.consignado ? ', descontado no pagamento' : ''}.`, relevancia: 'cotidiano', tema: 'dinheiro', escolha: true }); }
      return ok(`${fmt(a.valor)} na conta. ${c.meses} parcelas de ${fmt(c.parcela)}.`);
    }
    case 'renegociar_financiamento': {
      const d = v.financas.dividas.find(x => x.id === a.dividaId)!;
      return { resultado: renegociarFinanciamento(v, d), titulo: 'No banco' };
    }
    case 'estilo':
      v.financas.estilo = a.valor;
      return ok('Padrão de vida ajustado.');
    case 'plano_saude':
      v.financas.planoDeSaude = a.ativo;
      // VIDA 57 · fase 11: a doença que já tinha nome espera a carência (antes, o plano tratava tudo no dia da assinatura).
      if (a.ativo && CORPO57.aoContratarPlano) return ok(CORPO57.aoContratarPlano(v));
      if (a.ativo) for (const c of v.corpo.condicoes) if (c.cronica) c.tratando = true;
      if (a.ativo) return ok('Plano de saúde contratado.');
      {
        // REWORK 11 (pendência 10.6 · A3): cancelar o plano não é neutro para quem trata algo crônico. Onde só há seguro
        // privado, o tratamento para de verdade (fica registrado, e o corpo pode cobrar); onde há rede pública, ele segue
        // por ela, com fila — e isso é dito.
        const tratando = v.corpo.condicoes.filter(c => c.cronica && c.tratando && c.diagnosticada !== false);
        if (!tratando.length) return ok('Plano de saúde cancelado.');
        const rede = redeDeSaude(v);
        if (rede.sistema === 'seguro') {
          for (const c of tratando) pararTratamento(v, c.id);
          return ok(`Plano de saúde cancelado. Sem ele, o tratamento ${tratando.length === 1 ? `de ${tratando[0].nome}` : 'das condições crônicas'} parou.`, 'ruim');
        }
        return ok(`Plano de saúde cancelado. O tratamento ${tratando.length === 1 ? `de ${tratando[0].nome}` : 'das condições crônicas'} segue ${rede.pelo}, com mais espera.`);
      }
    case 'renegociar': {
      // Tudo o que está no rotativo ou em cobrança vira um acordo só, com parcela fixa.
      const caras = v.financas.dividas.filter(d => d.tipo === 'cartao' && d.saldo > 0);
      const total = caras.reduce((x, d) => x + d.saldo, 0);
      v.financas.dividas = v.financas.dividas.filter(d => !caras.includes(d));
      if (total > 0) v.financas.dividas.push({ id: `d${v.seq++}`, tipo: 'acordo', saldo: Math.round(total), jurosMes: 0.022, parcela: Math.round(parcelaPrice(total, 0.022, 48)), descricao: 'Acordo de renegociação', tInicio: v.t, prazo: 48, atraso: 0 });
      v.financas.negativado = false;
      delete v.fatos['negativado_desde'];
      const acordos = (v.fatos['acordos'] ?? 0) + 1;
      v.fatos['acordos'] = acordos;
      v.fatos['ultimo_acordo'] = v.t;
      escrever(v, { texto: acordos === 1 ? 'Fechou um acordo para renegociar as dívidas e limpar o nome.' : [`Mais um acordo com o banco — o ${acordos}º —, mais uma tentativa de limpar o nome.`, 'Sentou de novo com o gerente e trocou uma dívida por outra, com parcela menor.', 'Outro feirão de renegociação, outra assinatura, a mesma esperança de sair do vermelho.'][acordos % 3], relevancia: acordos === 1 ? 'biografia' : 'cotidiano', tema: 'dinheiro', escolha: true });
      return ok('Acordo fechado: parcelas fixas, juros menores, nome limpo.', 'bom');
    }
    case 'atracao':
      v.eu.atracao = a.valor;
      return ok('Anotado.');
    case 'adotar_pet': {
      const an = animalDoAbrigo(v, a.animalId)!;
      v.anoAtual.acoes.push('adotou_pet');
      const pet = adotarPet(v, r, an, 'abrigo');
      return { resultado: `${pet.nome} chegou em casa. ${an.jeito.charAt(0).toUpperCase() + an.jeito.slice(1)}.`, titulo: 'Um bicho em casa', pessoaId: pet.id };
    }
    case 'comprar_pet': {
      const o = ofertaDePet(v, a.ofertaId)!;
      v.anoAtual.acoes.push('adotou_pet');
      pagarTudo(v, o.preco);
      const pet = adotarPet(v, r, o, o.origem);
      return { resultado: `${pet.nome} chegou em casa. ${o.jeito.charAt(0).toUpperCase() + o.jeito.slice(1)}.${o.documentos ? ` Veio com os documentos: ${o.documentos.toLowerCase()}` : ''}`, titulo: 'Um bicho em casa', pessoaId: pet.id };
    }
    case 'entregar_pet': {
      const p = v.pessoas[a.petId];
      return { resultado: entregarPet(v, p), titulo: 'A entrega' };
    }
    case 'veterinario': {
      const p = v.pessoas[a.petId];
      return { resultado: executarVeterinario(v, r, p, a.opcao), titulo: 'No veterinário', pessoaId: p.id };
    }
    case 'levar_pet': {
      const p = v.pessoas[a.petId];
      infoPet(v, p).tutor = 'eu';
      p.municipioId = v.moradia.municipioId;
      const vin = v.vinculos[p.id];
      if (!vin.convivio.includes('casa')) vin.convivio.push('casa');
      lembrarCom(v, p.id, 'Veio morar com você.', 'casa', 2);
      return ok(`${p.nome} veio morar com você.`, 'bom');
    }
    case 'cnh':
      pagarTudo(v, custoCnh(v));
      iniciarCnh(v);
      return ok(`${habilitacaoDaVida(v).regra.autoescolaObrigatoria ? 'Matrícula na autoescola feita' : 'Inscrição para a prova feita, com algumas aulas de direção'}. A prova teórica é em alguns meses (as perguntas, você responde); estudar o manual e fazer aulas extras ajudam.`);
    case 'cnh_preparar': return ok(prepararCnh(v, a.como));
    case 'habilitacao': return ok(iniciarHabilitacao(v, a.qual));
    case 'experiencia': return { resultado: viverExperiencia(v, r, a.id, a.escolha, a.luaDeMel), titulo: a.luaDeMel ? 'Lua de mel' : nomeDaExperiencia(a.id) };
    case 'renomear': return ok(renomear(v, a.alvo, a.nome, a.k, a.pessoaId));
    case 'cnh_prova': {
      const d = conteudoPorId('cnh_prova');
      if (d && d.tipo === 'decisao') abrirDecisao(v, d, contexto(v, r));
      return {};
    }
    case 'pedir_ajuda_familia': {
      const res = pedirAjuda(v, r, a.motivo);
      return { resultado: res.texto, titulo: res.valor > 0 ? 'A família ajudou' : 'O pedido', pessoaId: res.pessoaId };
    }
    case 'contribuicao': {
      v.origem.contribuicao = a.valor;
      const pr = principalDaOrigem(v);
      if (pr) {
        if (a.valor === 'nada') pr.vin.tensao = clamp(pr.vin.tensao + 8);
        if (a.valor === 'mais') { pr.vin.proximidade = clamp(pr.vin.proximidade + 4); lembrarCom(v, pr.p.id, 'Passou a pôr mais dinheiro em casa.', 'apoio', 1); }
      }
      return ok(a.valor === 'nada' ? 'O salário fica todo com você. Em casa, o assunto não morre.' : a.valor === 'mais' ? 'Você passou a pôr mais em casa. A casa respira.' : 'Combinado: uma parte do salário vai para a casa todo mês.', a.valor === 'nada' ? 'ruim' : 'bom');
    }
    case 'aparencia': return ok(mudarAparencia(v, a.mudanca), 'neutro');
    case 'rosto14': return ok(mudarRosto14(v, a.mudanca), 'neutro');
    case 'corpo23': return ok(mudarCorpo23(v, a.mudanca), 'neutro');
    case 'corpo24': return ok(executar24(v, a.op), 'neutro');
    case 'piercing14': return ok(executarPiercing14(v, a.oque), 'bom');
    case 'viagem14': { const x = executarViagem14(v, r, a); return ok(x.texto, x.tom); }
    case 'conquistas14': { const x = executarConquistas14(v, r, a.oque); return ok(x.texto, 'bom'); }
    case 'justica14': { const x = executarJustica14(v, r, a.oque); return ok(x.texto, x.tom); }
    case 'crenca14': return ok(executarCrenca14(v, a.op), 'neutro');
    case 'dep14': { const x = executarDep14(v, a.oque); return ok(x.texto, x.tom); }
    case 'futsal14': return ok(executarFutsal14(v, a.oque), 'neutro');
    case 'moveis14': return ok(executarMoveis14(v, a.oque), 'neutro');
    case 'celular15': { const x = executarCelular15(v, r, a.oque); return x.texto ? { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' }, pessoaId: x.pessoaId } : {}; }
    case 'agro19': { const x = executarAgro19(v, a.oque); return { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } }; }
    case 'haras19': { const x = executarHaras19(v, a.oque); return { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } }; }
    case 'auto20': { const x = executarAuto20(v, a.oque); return { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } }; }
    case 'esports25': { const x = executarEsports25(v, a.oque); return { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } }; }
    case 'eras4': { const x = executarEras4(v, r, a.oque, a.movimento); return { aviso: { texto: x.texto, tom: x.tom } }; }
    case 'pos26': { const x = executarPos26(v, r, a.ocupacaoId); return { aviso: { texto: x.texto, tom: x.tom } }; }
    case 'luta26': { const x = executarLuta26(v, a.estilo); return { aviso: { texto: x.texto, tom: x.tom } }; }
    case 'clube20': { const x = executarClube20(v, a.oque); return { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } }; }
    case 'equipe32': { const x = executarEquipe32(v, a.oque); return { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } }; }
    case 'org31': { const x = executarOrg31(v, a.oque); return { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } }; }
    case 'conectada19': { const x = executarConectada19(v, r, a.oque); return x.texto ? { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' }, pessoaId: x.pessoaId } : {}; }
    case 'oficio16': { const x = executarOficio16(v, r, a.oque); return x.texto ? { aviso: { texto: x.texto, tom: x.tom } } : {}; }
    case 'religiao16': { const x = executarReligiao16(v, r, a.oque); return x.texto ? { aviso: { texto: x.texto, tom: x.tom } } : {}; }
    case 'rural18': { const x = executarRural18(v, r, a.oque); return x.texto ? { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } } : {}; }
    case 'aposta18': { const x = executarAposta18(v, r, a.oque); return x.texto ? { aviso: { texto: x.texto, tom: x.tom ?? 'neutro' } } : {}; }
    case 'visibilidade': {
      const res = usarVisibilidade(v, r, a.oque);
      if (res.decisao) { const d = conteudoPorId(res.decisao); if (d && d.tipo === 'decisao') abrirDecisao(v, d, contexto(v, r)); return {}; }
      return ok(res.texto, res.tom);
    }
    case 'comprar_item': return ok(comprarItem(v, a.itemId, false, a.marca, a.loja, a.variante), 'bom');
    case 'estetica': { const x = fazerProcedimento(v, r, a.id as IdProcedimento, a.clinica, a.alvo, a.revisao); return { resultado: x.texto, titulo: x.titulo }; }
    case 'tatuar': return ok(tatuarPedido(v, a), 'bom');
    case 'remover_tatuagem': return ok(removerTatuagem(v, a.id), 'neutro');
    case 'retocar_tatuagem': return ok(retocarTatuagem(v, a.id), 'bom');
    case 'ressignificar_tatuagem': return ok(ressignificarTatuagem(v, a.id, a.significado), 'neutro');
    case 'compor_tatuagens': return ok(comporTatuagens(v, a.modelo, a.lado, a.proprio), 'bom');
    case 'em_casa': return ok(fazerEmCasa(v, a.oque), 'bom');
    case 'usar_item': return ok(usarItem(v, a.itemId, a.usar, a.id));
    case 'comprar_coisa': {
      const texto = comprarCoisa(v, a.coisaId, a.marca, a.loja);
      // VIDA 14: a peça vai para onde cabe — ou para o depósito (nunca some, nunca é proibida).
      const nova = [...(v.financas.coisas ?? [])].reverse().find(t => t.coisaId === a.coisaId && t.t === v.t);
      // VIDA 17: a peça com função vai para a vaga dela (a 2ª cama, o 2º quarto) — ou entra no lugar da que foi trocada.
      const lugar17 = nova && funcaoDe17(a.coisaId) ? posicionar17(v, nova, a.substituir) : undefined;
      const onde = lugar17 ?? (nova && a.coisaId !== 'discos' && !(funcaoDe17(a.coisaId) && vagaPara17(v, a.coisaId)) ? acomodarCompra14(v, nova) : undefined);
      return ok(onde ? `${texto} ${onde}` : texto, 'bom');
    }
    case 'personalizar': return ok(a.op.o === 'look_vestir' ? vestirLook(v, a.op.id) : personalizar(v, a.op), 'neutro');
    case 'vender_coisa': return ok(venderCoisa(v, a.coisaTidaId));
    case 'usar_coisa': return ok(usarCoisa(v, a.coisaTidaId, a.uso, a.pessoaId), 'bom');
    case 'presentear': return ok(presentear(v, a.pessoaId, a.coisaId, a.ocasiao), 'bom');
    case 'encontro': return ok(fazerEncontro(v, a.oque, a.convidados, a.jeito, a.rachar), 'bom');
    case 'instrumento': return ok(escolherInstrumento(v, a.id), 'bom');
    case 'rede': return ok(executarRede(v, a.op));
    case 'oficio': return ok(executarOficio(v, r, a.oque));
    case 'formacao': return ok(executarFormacao(v, r, a.oque));
    case 'trajetoria': {
      if (a.oque === 'deixar') { const nome = nomeOcupacao(v, ocupacao(v.trabalho.paralela!.ocupacaoId)); encerrarParalela(v, 'deixou a trajetória paralela'); return ok(`Você deixou ${nome}. O que fez fica no currículo.`); }
      if (a.oque === 'principal') { trocarPrincipal(v); return ok('A principal e a paralela trocaram de lugar.'); }
      const p = v.trabalho.pausadas![a.k!];
      if (a.oque === 'encerrar_pausada') { encerrarPausada(v, a.k!); return ok(`A carreira de ${nomeOcupacao(v, ocupacao(p.emprego.ocupacaoId))} fica no passado — e no currículo.`); }
      // Voltar: se não couber com o trabalho de agora, a vida pergunta (deixar, pausar, conciliar, desistir).
      if (propor(v, r, { tipo: 'emprego', ocupacaoId: p.emprego.ocupacaoId, via: 'retorno', retoma: a.k }) !== 'feito') return {};
      return ok(`De volta: ${nomeOcupacao(v, ocupacao(p.emprego.ocupacaoId))}.`, 'bom');
    }
  }
}

function abrirEntrevista(v: Vida, r: Rng, ocupacaoId: string, bonus: number, via: string, ajuste?: AjusteDeEmprego): Saida {
  iniciarEntrevista(v, r, ocupacao(ocupacaoId), bonus, via);
  // VIDA 30 · §8: a entrevista da proposta é NAQUELA organização (o nome e o salário oferecido seguem para a contratação).
  if (ajuste && v.caminhos.processo?.tipo === 'entrevista') v.caminhos.processo.ajuste = ajuste;
  const d = conteudoPorId('trab_entrevista')!;
  if (d.tipo === 'decisao') abrirDecisao(v, d, contexto(v, r));
  return {};
}

function conteudoCurso(id: string): string {
  return curso(id).nome;
}

/** Paga com a conta e, se faltar, com as aplicações. */
const pagarTudo = (v: Vida, valor: number) => pagarComGuardado(v, valor);

/** Passa a morar num imóvel próprio (saindo da casa dos pais ou de um aluguel). */
function morarNoImovel(v: Vida, id: string): void {
  const b = v.financas.bens.find(x => x.id === id) as Imovel;
  const m = modeloMoradia(b.modeloId);
  const saiuDosPais = moraComFamiliaDeOrigem(v);
  if (saiuDosPais) {
    marcarSaidaDeCasa(v);
    for (const { p, vin } of vinculosVivos(v)) if (vin.parentesco && (['mae', 'pai', 'irmao', 'meio_irmao', 'avo'].includes(vin.parentesco) || (vin.parentesco === 'pet' && p.pet?.tutor !== 'eu'))) vin.convivio = vin.convivio.filter(c => c !== 'casa');
  }
  b.alugadoPor = undefined;
  b.inquilino66 = undefined;
  b.vago66 = undefined;
  acertarAluguelAtrasado(v);
  v.moradia = { tipo: 'propria', municipioId: b.municipioId, imovelId: id, modeloId: m.id, aluguel: 0, padrao: m.padrao, tInicio: v.t, bairro: b.bairro, aceitaPet: true };
}

export { opcoesDeCurso, opcoesDeAluguel, limiteDeCredito };
