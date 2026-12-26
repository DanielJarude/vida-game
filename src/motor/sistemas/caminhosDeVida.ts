/**
 * Caminhos de vida, do ponto de vista de quem QUER um deles.
 *
 *   INTENÇÃO → descoberta → requisitos → preparação → tentativa → processo
 *   → resultado → explicação → consequência → próximo passo
 *
 * Dois olhares, os dois derivados do estado (nada aqui decide nada):
 *
 *   `emConstrucao` — o que esta vida está construindo agora: a técnica que
 *   se treina para uma base, o estudo para concurso (e para que área), a
 *   pós que aponta para a universidade, a banda que ainda não paga. Para
 *   cada um: onde está, se está melhorando, o que falta e o próximo passo
 *   (uma ação do jogador, quando existe).
 *
 *   `caminhosPossiveis` — por onde se começa cada vida diferente (esporte,
 *   arte, universidade, farda, serviço público, negócio, por conta, política),
 *   a partir de onde a pessoa está. Não é um menu de carreiras: é o que uma
 *   pessoa perguntaria a quem sabe ("como alguém vira atleta?"), com a
 *   resposta para ESTA vida — e a primeira ação, quando dá para dar agora.
 */

import { perfilDaVida } from '../mundo/vida';
import { educacaoDaVida } from '../mundo/vida';
import type { Acao } from '../acoes';
import type { Dominio, Vida } from '../tipos';
import type { Veredito } from '../plausibilidade';
import { podeTentar } from '../plausibilidade';
import { idade } from '../nucleo';
import { ocupacao, OCUPACOES } from '../dados/ocupacoes';
import { duracaoDoServico, duracaoEmPalavras } from './militar';
import { estagioDaFrente, habilidade } from './frentes';
import { aEquipe, barraDeTitular, categoriaDaBase, contratoDaBase, conviteDaBase, etapaNaBase, IDADE_AMADOR, MODALIDADES, MODALIDADES_AMADORAS, NOME_MOD } from './esporte';
import { oClube } from '../dados/clubes';
import { lerTecnica } from './peneira';
import { editaisAbertos, FOCO_DO_CARGO, lerPreparo, NOME_FOCO } from './concurso';
import { janelaDaBase, modalidadeSeria, nivelDePublico, PALAVRA_PUBLICO } from './perseguir';
import { leituraDoCurriculo } from './cena';
import { nomeDaMatricula } from './escola';
import { eDasForcas, elegibilidade, nomeOcupacao } from './trabalho';
import { naPolitica } from './politica';
import { negocioAberto } from './negocio';
import { estimativaParaCurso, fazCursinho, objetivoCurso, proximoPassoVestibular } from './vestibular';
import { anoDe } from '../tempo';
import { estatura, estaturaEmPalavras, vantagemDeEstatura } from './modalidades';
import { recursosDaFamilia } from './origem';

export interface PassoDoCaminho {
  rotulo: string;
  /** A ação do jogador que dá este passo (quando existe agora). */
  acao?: Acao;
  /** Onde se dá este passo (outra área da tela). */
  ir?: 'tempo' | 'estudos' | 'explorar' | 'concursos' | 'negocio';
  porque?: string;
}

export interface CaminhoEmConstrucao {
  id: 'esporte' | 'concurso' | 'arte' | 'academia' | 'vestibular';
  /** A intenção, em palavras ("Chegar a uma base de vôlei"). */
  titulo: string;
  /** Onde está (estado, em palavras). */
  onde: string;
  /** Está melhorando? (o que mudou desde a última vez) */
  progresso?: string;
  /** O que falta, em linhas curtas. */
  falta: string[];
  proximo?: PassoDoCaminho;
}

type Disp = (v: Vida, a: Acao) => Veredito;
const P = (oque: string, valor?: string) => ({ tipo: 'perseguir', oque, valor } as unknown as Acao);

// REWORK 10.5 · CAR-13: a palavra do estágio é a de CADA arte (`estagioDaFrente`) — antes, uma régua só, com a frase da
// música ("toca com outras pessoas") para o teatro e a dança, e o artigo errado ("Na teatro").
const NOME_ARTE: Partial<Record<Dominio, string>> = { musica: 'música', teatro: 'teatro', danca: 'dança' };
const NA_ARTE: Partial<Record<Dominio, string>> = { musica: 'Na música', teatro: 'No teatro', danca: 'Na dança' };
const ACADEMIA = ['pesquisador', 'professor_univ', 'pesquisador_instituto', 'professor_faculdade', 'coordenador_curso'];

/** O que esta vida está construindo agora, e o próximo passo de cada coisa. */
export function emConstrucao(v: Vida, disp: Disp): CaminhoEmConstrucao[] {
  const out: CaminhoEmConstrucao[] = [];
  const i = idade(v);
  const e = v.trabalho.atual;
  const pode = (a: Acao) => podeTentar(disp(v, a));

  // Esporte: a etapa do caminho da base (fonte única) decide o que se está construindo.
  const d = modalidadeSeria(v);
  const es = v.caminhos.esporte;
  const etapa = etapaNaBase(v);
  const convite = conviteDaBase(v);
  if ((etapa === 'convidado' || etapa === 'decidindo') && (convite || v.caminhos.pendente?.novo.tipo === 'base')) {
    // Passou na peneira: "chegar a uma base" já foi. Falta a resposta ao convite (ou o que fazer com o que não cabe).
    const nb = v.caminhos.pendente?.novo;
    const alvo = nb?.tipo === 'base' ? { dominio: nb.dominio, clube: nb.clube } : convite!;
    out.push({
      id: 'esporte', titulo: `Entrar para ${aEquipe(alvo.dominio, alvo.clube)}`,
      onde: `Você passou na ${alvo.dominio === 'futebol' ? 'peneira' : 'seletiva'}: ${oClube(alvo.clube)} chamou você. ${etapa === 'decidindo' ? 'Você disse que ia — falta decidir o que fazer com o que não cabe junto.' : 'Falta dizer se vai.'}`,
      falta: [],
      proximo: etapa === 'convidado' ? { rotulo: 'Responder ao convite do clube', acao: P('responder_convite'), porque: 'Ir ou ficar: a decisão é sua.' } : undefined
    });
  } else if (etapa === 'base' && es) {
    // Na base: a próxima etapa é se firmar — seguir evoluindo até o contrato (ou a dispensa, o destino da maioria).
    const t = lerTecnica(v, es.modalidade);
    const h = habilidade(v, es.modalidade);
    const ct = contratoDaBase(es.modalidade);
    // VIDA 26: técnica não é prontidão. Quem tem a técnica e não tem a idade (o contrato vem a partir dos 16, Lei
    // 14.597/2023) ou a prontidão (físico, experiência, maturidade — a leitura da comissão no fim do ano) não ouve que
    // "está no nível do contrato".
    const leitura = es.formacao?.[es.formacao.length - 1];
    const pronto = leitura?.prontidao === undefined || leitura.prontidao >= 55;
    const palavra = h >= ct.tecnica ? (i < 16 ? 'acima do que a idade pede — o contrato só vem a partir dos 16' : pronto ? 'no nível de um contrato profissional' : 'no nível técnico do contrato — falta prontidão') : h >= ct.tecnica - 3 ? 'perto do que o contrato pede' : h >= ct.tecnica - 8 ? 'a caminho do que o contrato pede' : 'ainda longe do que o contrato pede';
    const equipe = aEquipe(es.modalidade, es.clube);
    out.push({
      id: 'esporte', titulo: `Se firmar ${equipe.replace(/^a /, 'na ').replace(/^o /, 'no ')}`,
      onde: `${categoriaDaBase(v, es).replace(/^./, m => m.toUpperCase())}, desde ${anoDe(es.tInicio)}. Para o contrato, a técnica está "${palavra}".`,
      progresso: t.ano,
      falta: [h < ct.tecnica ? 'Técnica para o contrato: seguir evoluindo a cada ano — quem para de evoluir é dispensado.' : '',
        i < ct.idade[0] ? `Idade: o contrato profissional chega entre os ${ct.idade[0]} e os ${ct.idade[1]} anos.` : '',
        v.corpo.forma < 55 ? 'Físico: o ritmo da base cobra fôlego nos jogos.' : '',
        leitura?.prontidao !== undefined && leitura.prontidao < 55 ? `Prontidão: ${leitura.prontidao} de 100 na última avaliação — físico, experiência e maturidade também contam, não só a técnica.` : '',
        es.modalidade === 'futebol' && !es.posicao ? 'Posição: a comissão ainda vai perguntar onde você joga.' : ''].filter(Boolean),
      proximo: { rotulo: 'Treinar firme e disputar os jogos da base', ir: 'tempo', porque: 'O contrato vem para quem segue evoluindo; a dispensa, para quem para.' }
    });
  } else if (etapa === 'fora' && d && (!es || es.fase === 'encerrada') && i >= 8 && i <= janelaDaBase(d)[1]) {
    const t = lerTecnica(v, d);
    const pedir = P('pedir_teste', d);
    const veredito = disp(v, pedir);
    out.push({
      id: 'esporte', titulo: d === 'tenis' ? 'Entrar numa academia de tênis' : `Chegar a uma ${d === 'futebol' ? 'base' : 'equipe'} de ${NOME_MOD[d]}`,
      onde: `A técnica está "${t.palavra}". ${t.tentar}`,
      progresso: t.desde ?? t.ano,
      falta: [t.nivel < 4 ? 'Técnica no nível de uma base: treino regular e a sério; um ano de fundamentos com treinador (escolinha, projeto) é o que mais encurta.' : '', v.corpo.forma < 55 ? 'Fôlego: o fim do teste cobra quem não tem.' : '',
        // O que não se treina, dito com franqueza: a estatura no basquete; o custo do circuito no tênis.
        d === 'basquete' ? `Estatura: ${estaturaEmPalavras(estatura(v))}${vantagemDeEstatura(v) >= 0.1 ? ' — ajuda (a seletiva mede na entrada).' : vantagemDeEstatura(v) <= -0.1 ? ' — pesa contra: de quem é baixo, a seletiva cobra mais técnica (o caminho é o de armador).' : ' — na média; decide a técnica.'}` : '',
        d === 'tenis' && recursosDaFamilia(v).folga < 3 ? 'O circuito juvenil custa viagem e inscrição: sem a casa pagar, joga-se menos torneio — e a técnica anda menos.' : ''].filter(Boolean),
      // A última peneira disse "falta técnica" (ou nem dá para tentar ainda): o passo é o treino que mexe na técnica — a MESMA variável que a peneira lê.
      proximo: (() => {
        const fund = P('treino_fundamentos', d);
        const pediuTecnica = [...v.caminhos.devolutivas].reverse().find(x => x.tipo === 'peneira' && x.dominio === d && v.t - x.t <= 24)?.falta === 'tecnica';
        if (t.nivel < 4 && pode(fund) && (pediuTecnica || !podeTentar(veredito))) return { rotulo: 'Entrar num programa de fundamentos, com treinador (dura o próximo ano)', acao: fund, porque: 'A técnica é o que a peneira mais pesa — e é o que este treino trabalha.' };
        return podeTentar(veredito) ? { rotulo: 'Pedir um teste num clube', acao: pedir, porque: t.nivel >= 3 ? 'O nível já permite tentar.' : 'Dá para tentar — sabendo que ainda falta técnica.' } : { rotulo: 'Treinar mais antes do próximo teste', ir: 'tempo', porque: veredito.motivo };
      })()
    });
  } else if (etapa === 'fora' && d && MODALIDADES_AMADORAS.includes(d) && (!es || es.fase === 'encerrada') && i > janelaDaBase(d)[1] && i <= IDADE_AMADOR[1]) {
    // REWORK 9.7 · FUT-02: depois da idade da base, a porta é o time de cima de um clube pequeno — mais estreita a cada
    // ano depois dos 24, e só para quem joga no nível de quem disputa o estadual.
    const t = lerTecnica(v, d);
    const pedir = P('pedir_teste', d);
    const veredito = disp(v, pedir);
    const barra = barraDeTitular(d, 1);
    out.push({
      id: 'esporte', titulo: `Chegar ao time adulto de um clube pequeno (${NOME_MOD[d]})`,
      onde: `A técnica está "${t.palavra}". Depois da idade da base, quem chega ao profissional chega pelo amador: jogando bem o bastante para um clube pequeno querer no elenco adulto.`,
      progresso: t.desde ?? t.ano,
      falta: [habilidade(v, d) < barra - 1 ? 'Técnica: o nível de quem joga o estadual — treinar a sério e competir no amador.' : '', v.corpo.forma < 60 ? 'Físico: o elenco adulto cobra fôlego de jogo inteiro.' : '',
        i > 24 ? `Idade: aos ${i}, cada ano pesa no olhar de quem contrata — até uns ${IDADE_AMADOR[1]}, ainda há quem teste.` : ''].filter(Boolean),
      proximo: podeTentar(veredito) ? { rotulo: 'Pedir um teste num time adulto', acao: pedir, porque: 'Uma semana de treino com o elenco: é o seu jogo que vai falar.' } : { rotulo: 'Treinar e jogar o amador', ir: 'tempo', porque: veredito.motivo }
    });
  }

  // Concurso: estudando (ou com estudo guardado).
  const c = v.caminhos.concurso;
  const estudando = v.rotinas.some(r => r.id === 'estudar_concurso');
  if ((estudando || c.meses >= 12) && !(e?.contrato === 'servidor' && !estudando)) {
    const foco = c.foco;
    const alvo = editaisAbertos(v).filter(oc => podeTentar(elegibilidade(v, oc)) && (!foco || FOCO_DO_CARGO[oc.id] === foco))[0]
      ?? OCUPACOES.find(oc => oc.concurso && foco && FOCO_DO_CARGO[oc.id] === foco && podeTentar(elegibilidade(v, oc, 'oportunidade')));
    const l = alvo ? lerPreparo(v, alvo) : undefined;
    out.push({
      id: 'concurso', titulo: foco ? `Passar num concurso: ${NOME_FOCO[foco]}` : 'Passar num concurso',
      onde: `${estudando ? 'Estudando' : 'O estudo parou; o preparo esfria'} — ${foco ? `dirigido para ${NOME_FOCO[foco]}` : 'estudo geral, sem área'}.${l && alvo ? ` Para ${nomeOcupacao(v, alvo)}: ${l.palavra}.` : ''}`,
      progresso: l?.desde,
      falta: [...(l?.fatores ?? []).filter(x => /fraca|metade|renderia|teste físico/.test(x)), ...(foco ? [] : ['Escolher uma área: o edital de polícia não cobra o mesmo que o de tribunal.'])].slice(0, 3),
      proximo: !foco && pode(P('foco_concurso', 'administrativo')) ? { rotulo: 'Escolher para que área estudar', ir: 'estudos' } : editaisAbertos(v).some(oc => podeTentar(elegibilidade(v, oc))) ? { rotulo: 'Ver os editais abertos', ir: 'concursos' } : { rotulo: 'Seguir estudando', ir: 'estudos', porque: 'Nenhum edital que caiba abriu este ano: os concursos abrem em anos diferentes.' }
    });
  }

  // Arte: pratica, ainda não vive disso.
  const artes = (['musica', 'teatro', 'danca'] as Dominio[]).filter(x => v.rotinas.some(r => r.id === x && (r.nivel ?? 1) >= 2));
  const vivendo = e && ['musica', 'orquestra', 'cena', 'danca', 'literatura', 'conteudo'].includes(ocupacao(e.ocupacaoId).trilha);
  if (artes.length && !vivendo && i >= 13) {
    const a = artes.sort((x, y) => habilidade(v, y) - habilidade(v, x))[0];
    const p = v.caminhos.arte?.ativo ? v.caminhos.arte : undefined;
    const montar = P('montar_grupo', a);
    const publico = p ? (p.publico < 15 ? 'quase ninguém conhece ainda' : p.publico < 40 ? 'já tem quem vá ver' : p.publico < 65 ? 'público fiel na cidade' : 'gente de fora já conhece') : undefined;
    out.push({
      id: 'arte', titulo: `Viver de ${NOME_ARTE[a]}`,
      onde: `${NA_ARTE[a]}, você ${estagioDaFrente(v, a).palavra}.${p ? ` ${p.nome}: ${publico}.` : ' Ainda sem grupo.'}`,
      falta: [p ? (p.publico < 40 ? `Público (${PALAVRA_PUBLICO[nivelDePublico(p.publico)]}): apresentar-se, um edital de cultura, testes de elenco e trabalhos pequenos constroem o currículo e o público.` : 'O convite para viver disso costuma vir com o público grande.') : 'Um grupo: é no palco com outras pessoas que o público começa (e dá para se apresentar sozinho, também).', habilidade(v, a) < 55 ? 'Técnica de palco: prática firme.' : '', `Currículo: ${leituraDoCurriculo(v).palavra}.`].filter(Boolean),
      proximo: !p && pode(montar) ? { rotulo: a === 'musica' ? 'Montar uma banda' : 'Montar um grupo', acao: montar }
        : p && pode(P('mostrar_trabalho')) ? { rotulo: a === 'musica' ? 'Mandar o material para produtores e festivais' : 'Fazer uma audição numa companhia', acao: P('mostrar_trabalho'), porque: 'É pedir para ser visto: o parecer diz o que faltou.' }
          : pode(P('apresentar')) ? { rotulo: a === 'musica' ? 'Fazer um show (uma casa pequena)' : 'Apresentar-se: uma temporada curta', acao: P('apresentar'), porque: 'É assim que o público começa: a sala pequena, o boca a boca. Pode dar prejuízo.' }
            : pode(P('edital')) ? { rotulo: 'Inscrever o projeto num edital de cultura', acao: P('edital'), porque: 'Verba para montar — disputada; o parecer diz o que pesou.' }
              : pode(P('audicao')) ? { rotulo: 'Fazer um teste de elenco', acao: P('audicao'), porque: 'Trabalhos no currículo abrem testes maiores.' }
                : { rotulo: 'Seguir ensaiando', ir: 'tempo', porque: p ? disp(v, P('mostrar_trabalho')).motivo ?? 'Os editais de cultura e os convites aparecem para quem está em cena.' : disp(v, montar).motivo }
    });
  }

  // Vestibular: um curso em vista (Medicina, Direito...), ainda sem a vaga. Mesma conta da prova.
  const alvoCurso = objetivoCurso(v);
  if (alvoCurso && v.educacao.matricula?.cursoId !== alvoCurso.id) {
    const est = estimativaParaCurso(v, alvoCurso);
    const antes = est.ultima;
    const progresso = antes ? (est.nota - antes.nota >= 15 ? `Desde ${educacaoDaVida(v).o} de ${anoDe(antes.t)} (ponderada ${antes.nota}), a preparação subiu: hoje aponta uns ${est.nota}.` : est.nota - antes.nota <= -15 ? `Desde ${educacaoDaVida(v).o} de ${anoDe(antes.t)} (ponderada ${antes.nota}), a preparação esfriou: hoje aponta uns ${est.nota}.` : `Desde ${educacaoDaVida(v).o} de ${anoDe(antes.t)} (ponderada ${antes.nota}), a preparação está parecida.`) : undefined;
    const enem: Acao = { tipo: 'enem' };
    const cursinho: Acao = { tipo: 'rotina', id: 'cursinho', ativa: true, nivel: 1 };
    out.push({
      id: 'vestibular', titulo: `Entrar em ${alvoCurso.nome}`,
      onde: est.frase,
      progresso,
      falta: [proximoPassoVestibular(v, est)],
      proximo: est.situacao === 'no_corte' && pode(enem) ? { rotulo: `Fazer ${educacaoDaVida(v).o} deste ano`, acao: enem, porque: 'A preparação está no nível: o dia decide o resto.' }
        : !fazCursinho(v) && pode(cursinho) ? { rotulo: 'Começar o cursinho', acao: cursinho, porque: 'É a preparação que mais sobe a nota no primeiro ano.' }
          : pode(enem) ? { rotulo: `Fazer ${educacaoDaVida(v).o} deste ano`, acao: enem, porque: 'Tentar também mostra onde está — a devolutiva diz o que faltou.' }
            : { rotulo: 'Seguir se preparando', ir: 'estudos' }
    });
  }

  // Universidade: pós stricto sensu em andamento ou feita, fora da academia.
  const m = v.educacao.matricula;
  const stricto = v.educacao.concluidos.filter(x => x.nivel === 'mestrado' || x.nivel === 'doutorado').sort((a, b) => b.tFim - a.tFim)[0];
  const cursando = m && ['mestrado', 'doutorado'].includes(m.cursoId) ? m : undefined;
  const naAcademia = e && ACADEMIA.includes(e.ocupacaoId);
  if ((cursando || stricto) && !naAcademia) {
    const doutor = v.educacao.concluidos.some(x => x.nivel === 'doutorado');
    const fac = ocupacao('professor_faculdade');
    const facPode = podeTentar(elegibilidade(v, fac));
    const edital = editaisAbertos(v).find(oc => oc.id === 'professor_univ' && podeTentar(elegibilidade(v, oc)));
    const bolsa = P('bolsa_pesquisa');
    out.push({
      id: 'academia', titulo: 'Carreira acadêmica',
      onde: cursando ? `Cursando ${nomeDaMatricula(v, cursando)}.` : `${stricto!.nome} concluído.`,
      falta: [!doutor ? 'O doutorado: é o que abre a universidade pública e a pesquisa.' : '', !edital && doutor ? 'Concurso de professor universitário: só quando sai edital (raro).' : ''].filter(Boolean),
      proximo: edital ? { rotulo: 'Inscrever-se no concurso para professor universitário', ir: 'concursos' }
        : doutor && pode(bolsa) ? { rotulo: 'Candidatar-se a uma bolsa de pós-doutorado', acao: bolsa, porque: 'Editais saem todo ano; pesquisar conta para a universidade.' }
          : facPode && !cursando ? { rotulo: 'Procurar vaga de professor de faculdade', ir: 'explorar', porque: 'Faculdade particular contrata mestres por seleção.' }
            : cursando ? { rotulo: 'Terminar a pós', ir: 'estudos' } : { rotulo: 'O doutorado', ir: 'estudos' }
    });
  }
  return out;
}

/* ================================================== Por onde se começa */

export interface CaminhoPossivel {
  id: 'esporte' | 'arte' | 'academia' | 'forcas' | 'seguranca' | 'publico' | 'negocio' | 'por_conta' | 'politica';
  titulo: string;
  /** Como essa vida começa, em uma frase. */
  como: string;
  /** Para esta vida, agora. */
  agora: string;
  /** 'aqui': já está nisso · 'pronto': dá para dar o primeiro passo · 'preparar': há o que fazer antes · 'fora': fora do alcance agora. */
  estado: 'aqui' | 'pronto' | 'preparar' | 'fora';
  passo?: PassoDoCaminho;
}

/** O serviço militar do país onde se mora, em uma frase (obrigatório, seletivo ou voluntário; e a idade). */
function servicoMilitarEmPalavras(v: Vida): string {
  const m = perfilDaVida(v).militar;
  const dura = () => duracaoEmPalavras(duracaoDoServico(v));
  return m.servico === 'obrigatorio' ? `O serviço militar aos ${m.idade} (obrigatório para quem tem a nacionalidade daqui; dura ${dura()})`
    : m.servico === 'seletivo' ? `O registro militar aos ${m.idade} (a convocação é rara; servir é quase sempre escolha, e dura ${dura()})`
      : `O alistamento voluntário, a partir dos ${m.idade}`;
}

/** VIDA 55: o porquê de cada concurso estar fechado, com o nome dele (antes: "fora do alcance", sem dizer o que faltava). */
function motivoDoConcurso(v: Vida, ids: string[]): string {
  return ids.map(ocupacao).map(oc => ({ oc, m: elegibilidade(v, oc, 'oportunidade').motivo })).filter(x => x.m).slice(0, 2)
    .map(x => `${nomeOcupacao(v, x.oc)} — ${x.m!.charAt(0).toLowerCase()}${x.m!.slice(1).replace(/\.$/, '')}`).join('; ') + '.';
}

export function caminhosPossiveis(v: Vida, disp: Disp): CaminhoPossivel[] {
  const i = idade(v);
  const e = v.trabalho.atual;
  const out: CaminhoPossivel[] = [];
  const pode = (a: Acao) => podeTentar(disp(v, a));

  // Esporte.
  {
    const d = modalidadeSeria(v) ?? (v.rotinas.find(r => MODALIDADES.includes(r.id as Dominio))?.id as Dominio | undefined);
    const pedir = P('pedir_teste', d);
    const [, fim] = janelaDaBase(d ?? 'volei');
    const etapa = etapaNaBase(v);
    const dentro = etapa !== 'fora';
    out.push({
      id: 'esporte', titulo: 'Esporte',
      como: 'Treino a sério desde cedo → um teste num clube (peneira ou seletiva) → a base → o contrato. Quase ninguém chega; quem se prepara ainda jogando tem para onde ir.',
      agora: etapa === 'convidado' || etapa === 'decidindo' ? 'Você passou na peneira: o clube chamou.' : dentro ? 'Você está num clube.' : i > fim && d && MODALIDADES_AMADORAS.includes(d) && i <= IDADE_AMADOR[1] ? `A janela das bases já passou (vai até uns ${fim} anos), mas o amador continua sendo porta: um teste no time adulto de um clube pequeno, para quem joga no nível do estadual (até uns ${IDADE_AMADOR[1]}).` : i > fim ? `A janela das bases já passou (vai até uns ${fim} anos). O esporte segue como treino, arbitragem, preparação física, escolinha.` : d ? `Você treina ${NOME_MOD[d]}: a técnica está "${lerTecnica(v, d).palavra}".` : 'Começa escolhendo uma modalidade e treinando a sério (em Semana · Hobbies).',
      estado: dentro ? 'aqui' : pode(pedir) ? 'pronto' : i > fim && !(d && MODALIDADES_AMADORAS.includes(d) && i <= IDADE_AMADOR[1]) ? 'fora' : 'preparar',
      passo: etapa === 'convidado' ? { rotulo: 'Responder ao convite do clube', acao: P('responder_convite') } : dentro ? undefined : pode(pedir) ? { rotulo: i > fim ? 'Pedir um teste num time adulto' : 'Pedir um teste num clube', acao: pedir } : i <= fim || (d && MODALIDADES_AMADORAS.includes(d) && i <= IDADE_AMADOR[1]) ? { rotulo: d ? 'Treinar mais' : 'Começar a treinar', ir: 'tempo', porque: disp(v, pedir).motivo } : undefined
    });
  }
  // Arte.
  {
    const a = (['musica', 'teatro', 'danca'] as Dominio[]).find(x => v.rotinas.some(r => r.id === x));
    const montar = P('montar_grupo', a);
    const dentro = e && ['musica', 'orquestra', 'cena', 'danca', 'literatura', 'conteudo'].includes(ocupacao(e.ocupacaoId).trilha);
    out.push({
      id: 'arte', titulo: 'Arte',
      como: 'Praticar → tocar ou atuar com outras pessoas (uma banda, um grupo) → público que cresce devagar → editais de cultura e convites. Quase sempre começa ao lado de outro trabalho.',
      agora: dentro ? 'Você vive disso.' : v.caminhos.arte?.ativo ? `Você está em ${v.caminhos.arte.nome}.` : a ? `Você pratica ${NOME_ARTE[a]}.` : 'Começa praticando música, teatro ou dança (em Semana · Hobbies).',
      estado: dentro || v.caminhos.arte?.ativo ? 'aqui' : pode(montar) ? 'pronto' : 'preparar',
      passo: dentro || v.caminhos.arte?.ativo ? undefined : pode(montar) ? { rotulo: a === 'musica' ? 'Montar uma banda' : 'Montar um grupo', acao: montar } : { rotulo: a ? 'Praticar mais' : 'Começar a praticar', ir: 'tempo', porque: disp(v, montar).motivo }
    });
  }
  // Universidade.
  {
    const sup = v.educacao.concluidos.some(x => x.nivel === 'superior');
    const mest = v.educacao.concluidos.some(x => x.nivel === 'mestrado');
    const dout = v.educacao.concluidos.some(x => x.nivel === 'doutorado');
    const dentro = e && ACADEMIA.includes(e.ocupacaoId);
    out.push({
      id: 'academia', titulo: 'Universidade e pesquisa',
      como: 'Graduação → mestrado (com bolsa, quando há) → doutorado → pós-doutorado, docência em faculdade, concurso de professor universitário ou de instituto de pesquisa.',
      agora: dentro ? 'Você está na universidade.' : dout ? 'Com o doutorado, as portas são o pós-doutorado, a faculdade e os concursos.' : mest ? 'Com o mestrado: docência em faculdade particular e o doutorado.' : sup ? 'Com a graduação, o próximo passo é o mestrado.' : 'Começa pela graduação.',
      estado: dentro ? 'aqui' : sup ? 'pronto' : i >= 17 ? 'preparar' : 'preparar',
      passo: dentro ? undefined : dout && pode(P('bolsa_pesquisa')) ? { rotulo: 'Candidatar-se a uma bolsa de pós-doutorado', acao: P('bolsa_pesquisa') } : { rotulo: sup ? (mest ? 'O doutorado' : 'O mestrado') : 'A graduação', ir: 'estudos' }
    });
  }
  // Forças Armadas.
  {
    const dentro = !!e && eDasForcas(ocupacao(e.ocupacaoId));
    const escola = ['aluno_sargento', 'cadete'].map(ocupacao).find(oc => podeTentar(elegibilidade(v, oc, 'oportunidade')));
    out.push({
      id: 'forcas', titulo: 'Forças Armadas',
      como: `${servicoMilitarEmPalavras(v)} — ou o concurso para a escola de sargentos ou a academia, com estudo e teste físico. Formação longe de casa; transferências pela carreira.`,
      agora: dentro ? 'Você está na farda.' : escola ? `Dá para prestar ${nomeOcupacao(v, escola)} (estudo para concurso, área de carreiras policiais e militares).` : i < 17 ? 'Aos 17, os concursos das escolas militares abrem para você.' : `Hoje não dá: ${motivoDoConcurso(v, ['aluno_sargento', 'cadete'])}`,
      estado: dentro ? 'aqui' : escola ? 'pronto' : i < 17 ? 'preparar' : 'fora',
      passo: dentro ? undefined : escola ? { rotulo: 'Estudar para o concurso (e ver os editais)', ir: 'concursos' } : undefined
    });
  }
  // Segurança pública.
  {
    const dentro = !!e && ['pm', 'pm_oficial', 'policia', 'bombeiro', 'guarda', 'policia_civil', 'penal', 'pericia', 'federal'].includes(ocupacao(e.ocupacaoId).trilha);
    const alvo = ['aluno_pm', 'policial_penal', 'guarda_municipal', 'policial_civil'].map(ocupacao).find(oc => podeTentar(elegibilidade(v, oc, 'oportunidade')));
    out.push({
      id: 'seguranca', titulo: 'Polícia e bombeiros',
      como: `${perfilDaVida(v).trabalho.concurso ? 'Concurso' : 'Seleção'} (prova, teste físico, investigação social: pede ficha limpa) → curso de formação → a carreira, que sobe por antiguidade.`,
      agora: dentro ? 'Você está na segurança pública.' : alvo ? `Dá para prestar ${nomeOcupacao(v, alvo)}: estudo dirigido para carreiras policiais, e o físico em dia.` : `Hoje não dá: ${motivoDoConcurso(v, ['aluno_pm', 'policial_penal', 'guarda_municipal', 'policial_civil'])}`,
      estado: dentro ? 'aqui' : alvo ? 'pronto' : 'fora',
      passo: dentro || !alvo ? undefined : { rotulo: 'Estudar para o concurso (e ver os editais)', ir: 'concursos' }
    });
  }
  // Serviço público (civil) — por concurso, onde o país entra assim no serviço público (o perfil).
  if (perfilDaVida(v).trabalho.concurso) {
    const dentro = e?.contrato === 'servidor';
    out.push({
      id: 'publico', titulo: 'Serviço público',
      como: 'Estudo para concurso, dirigido para uma área (prefeitura e tribunais, fiscal, bancos públicos, magistério, saúde) → edital → prova → estabilidade. Costuma levar mais de uma tentativa.',
      agora: dentro ? 'Você é servidor.' : v.rotinas.some(r => r.id === 'estudar_concurso') ? 'Você estuda para concurso.' : i >= 17 ? 'Começa estudando (Estudos) e escolhendo a área.' : 'A partir dos 17.',
      estado: dentro ? 'aqui' : i >= 17 ? 'pronto' : 'preparar',
      passo: dentro ? undefined : { rotulo: 'Ver os concursos', ir: 'concursos' }
    });
  }
  // Negócio próprio.
  {
    const n = negocioAberto(v);
    out.push({
      id: 'negocio', titulo: 'O próprio negócio',
      como: 'Um ramo que você conhece (ou não, com risco maior) → abrir com o guardado, pequeno em casa, com empréstimo ou sócio → caixa, clientes, talvez equipe. Dá para começar nas horas vagas.',
      agora: n ? `Você tem ${n.nome}.` : i >= 18 ? 'Os ramos e o custo de cada um estão em "Negócio próprio".' : 'A partir dos 18.',
      estado: n ? 'aqui' : i >= 18 ? 'pronto' : 'preparar',
      passo: n ? undefined : i >= 18 ? { rotulo: 'Ver os negócios possíveis', ir: 'negocio' } : undefined
    });
  }
  // Por conta.
  {
    const conta = !!e && (e.contrato === 'autonomo' || e.contrato === 'informal') && e.clientela !== undefined;
    out.push({
      id: 'por_conta', titulo: 'Trabalhar por conta própria',
      como: `Um ofício (curso curto ou mão boa) → os primeiros clientes (conhecidos, indicação) → freguesia que cresce → ${v.era && anoDe(v.t) < 2009 ? '' : 'MEI, '}preço, agenda. Sem patrão, sem salário fixo.`,
      agora: conta ? 'Você trabalha por conta.' : 'Os ofícios por conta estão nas vagas, marcados "por conta própria".',
      estado: conta ? 'aqui' : 'pronto',
      passo: conta ? undefined : { rotulo: 'Ver os trabalhos por conta', ir: 'explorar' }
    });
  }
  // Política (uma entre as outras; nunca em destaque por si).
  {
    const dentro = naPolitica(v);
    out.push({
      id: 'politica', titulo: 'Vida política',
      como: 'A associação do bairro, uma causa, um nome conhecido → um partido (militar da ativa não se filia: um partido o escolhe em convenção) → a candidatura, seis meses depois da filiação → a eleição.',
      agora: dentro ? 'Você está na vida política.' : i >= 16 ? 'Começa se aproximando: a associação, a causa, o partido da cidade.' : 'A partir dos 16.',
      estado: dentro ? 'aqui' : i >= 16 ? 'pronto' : 'preparar',
      passo: dentro ? undefined : pode({ tipo: 'politica', oque: 'aproximar' } as unknown as Acao) ? { rotulo: 'Aproximar-se da vida política', acao: { tipo: 'politica', oque: 'aproximar' } as unknown as Acao } : undefined
    });
  }
  return out;
}
