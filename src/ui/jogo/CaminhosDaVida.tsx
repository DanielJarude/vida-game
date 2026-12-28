/**
 * CAMINHOS (REWORK 9) — estudos, trabalho e trajetória numa página só.
 *
 * Formação e Trabalho deixam de ser duas áreas: são dois lados da mesma
 * trajetória. A página responde a quatro perguntas, uma por aba:
 *
 *   Agora            o que ocupa a vida agora (a escola, o curso, o emprego,
 *                    a carreira, o negócio, a procura, a pena — juntos quando
 *                    acontecem juntos) e o que dá para fazer neles
 *   Desenvolvimento  como você vem se saindo (as matérias, o que está
 *                    construindo, os retornos do que tentou)
 *   Oportunidades    o que está ao alcance (portas, cursos, preparação, vagas,
 *                    concursos, negócio, outros caminhos)
 *   Histórico        por onde passou (diplomas, escolas, empregos, temporadas,
 *                    o banco, os momentos da carreira)
 *
 * Os motores não foram fundidos: cada lado é o mesmo componente de antes
 * (`Estudos`, `Trabalho`), mostrando só a parte que pertence à aba. A ORDEM
 * dos lados segue a fase da vida: quem estuda e não trabalha vê a formação
 * primeiro; quem trabalha, o trabalho. Estudar não bloqueia trabalhar, nem o
 * contrário: os dois lados estão sempre aqui.
 *
 * REWORK 9.5 · UX-07: só a parte aberta é desenhada (antes, as quatro ficavam no documento e o CSS escondia três —
 * 15 a 25 ms a mais em cada toque). A navegação por intenção (`navegacao`) aponta para a parte certa; nenhuma ação
 * depende de outra parte estar desenhada para existir no motor.
 *
 * REWORK 9.6 · UX-09/10: a página misturava, em cada parte, a escola, as vagas, os concursos, a política e o esporte.
 * Agora Caminhos tem uma PÁGINA INICIAL curta (a situação, o próximo passo, as entradas — na ordem que a fase da vida
 * pede, sem esconder nenhuma) e quatro DIVISÕES que não se misturam: Estudos e Trabalho (cada um com as suas partes:
 * agora, desempenho, oportunidades, histórico), Vida pública e Esporte, arte e fé. O que cruza as divisões vira LIGAÇÃO
 * (o técnico concluído abre vagas em Trabalho; a vaga mora em Trabalho, não no boletim) — nunca a mesma ação em dois
 * lugares. Só a divisão aberta (e a parte aberta) é desenhada.
 */

import { foraAgora74 } from '../v71/agora74';
import { Indice67 } from '../v67/Indice67';
import { Ligacoes67 } from '../v67/Ligacoes67';
import { Voltar67 } from '../v67/Voltar67';
import { Seguir67 } from '../v67/Seguir67';
import { Abas67, Dentro67, INICIO68 } from '../v67/Abas67';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { ocupacaoOuNula } from '../../motor/dados/ocupacoes';
import { Cracha15 } from '../v15/carreira/Cracha15';
import { lazy as lazy16, Suspense as Suspense16, useEffect as useEffect16 } from 'react';
const Guia26 = lazy16(() => import('../v26/guia/Guia26'));
const PosCarreira26 = lazy16(() => import('../v26/guia/Guia26').then(m => ({ default: m.PosCarreira26 })));
const Oficio16 = lazy16(() => import('../v16/oficios/Oficio16'));
// VIDA 48: as profissões comuns por dentro (a mesa do ano, a escada e os colegas).
const Oficio48 = lazy16(() => import('../v44/Oficio48'));
/** VIDA 71: humorista, gente de circo e chef empregado têm o Trabalho numa fila só de partes. */
const Palco71 = lazy16(() => import('../v71/Palco71').then(m => ({ default: m.Palco71 })));
import { palcoDoOficio71 } from '../../motor/sistemas/portas71';
import { Trajetoria31 } from '../v31/trajetoriaSobDemanda';
import { doClube } from '../../motor/dados/clubes';
import { nomeOcupacao } from '../../motor/sistemas/trabalho';
import { modoDoTrabalho } from '../../motor/sistemas/profissao';
import { situacaoProfissional } from '../../motor/sistemas/situacaoProfissional';
import { negocioAberto } from '../../motor/sistemas/negocio';
import { regrasDaVida } from '../../motor/mundo/regras';
import { nomeDaMatricula, rotuloSerie } from '../../motor/sistemas/escola';
import { instituicaoAtual } from '../../motor/sistemas/formacao';
import { DIVISOES_CAMINHOS, PARTES_DA_DIVISAO, type Aba, type DivisaoCaminhos, type ParteCaminhos } from '../navegacao';
import { Estudos } from './Estudos';
import { Trabalho, TrabalhoAindaNao } from './Trabalho';
import { DesenvolvimentoReal } from './Progresso';
import { ResumoDaRotina } from './Rotina';
import { OutrosCaminhosDaVida, Submundo, VidaPublica } from './DivisoesCaminhos';
import { situacaoNoSubmundo, temMargem } from './Margem';
import { leituraPolitica, naPolitica } from '../../motor/sistemas/politica';
import { editaisAbertos } from '../../motor/sistemas/concurso';
import { elegibilidade } from '../../motor/sistemas/trabalho';
import { podeTentar } from '../../motor/plausibilidade';
import { proximoPasso } from '../../motor/sistemas/trabalho';
import { oportunidadesAbertas } from '../../motor/sistemas/mercados';
import { rotuloEscolaridade } from '../../motor/sistemas/escola';
import { palavraDesempenho } from '../apresentar';
import { Carteirinha161 } from '../v16/areas/Capas161';

/** Uma coisa que ocupa a vida agora (a situação atual, em uma linha). */
export interface Ocupacao { id: string; lado: 'formacao' | 'trabalho'; rotulo: string; detalhe?: string }

/** A divisão de Carreira onde mora cada coisa que ocupa a vida (a base é esporte; o mandato, vida pública). */
export function divisaoDaOcupacao(o: Ocupacao, v: Vida): Exclude<DivisaoCaminhos, 'inicio'> {
  if (o.lado === 'formacao') return o.id === 'concurso' ? 'publica' : 'estudos';
  if (o.id === 'pena' || o.id === 'por_fora') return 'submundo';
  if (o.id === 'base') return 'outros';
  if (o.id === 'trabalho' && modoDoTrabalho(v) === 'politica') return 'publica';
  return 'trabalho';
}

/** O que ocupa a vida agora — tudo o que acontece ao mesmo tempo, dos dois lados. Lido do estado, nada inventado. */
export function situacaoAtual(v: Vida): Ocupacao[] {
  const out: Ocupacao[] = [];
  const i = idade(v);
  const b = v.educacao.basica;
  const m = v.educacao.matricula;
  const inst = instituicaoAtual(v);
  const la = foraAgora74(v);
  if (la) out.push({ id: 'escola', lado: 'formacao', rotulo: 'O ano fora', detalhe: `Uma escola em ${la.cidade}` });
  else if (b && !v.educacao.evadiu) out.push({ id: 'escola', lado: 'formacao', rotulo: rotuloSerie(b), detalhe: inst?.nome });
  if (m && !la) out.push({ id: 'curso', lado: 'formacao', rotulo: nomeDaMatricula(v, m), detalhe: `${m.instituicao}${m.trancado ? ' · trancado' : ''}` });
  if (v.rotinas.some(r => r.id === 'estudar_concurso')) out.push({ id: 'concurso', lado: 'formacao', rotulo: 'Estudando para concurso' });
  const modo = modoDoTrabalho(v);
  const e = v.trabalho.atual;
  // REWORK 11 · Fase B: a carreira especial sem contrato (o atleta sem clube, o técnico sem clube, o artista entre
  // trabalhos) continua sendo a carreira — na divisão Trabalho, com o nome dela; nunca "Procurando trabalho".
  const sp = situacaoProfissional(v);
  if (e) {
    const oc = ocupacaoOuNula(e.ocupacaoId);
    out.push({ id: 'trabalho', lado: 'trabalho', rotulo: oc ? nomeOcupacao(v, oc) : 'Trabalhando', detalhe: [e.empregador?.replace(/^(o|a) /, ''), `desde ${anoDe(e.tInicio)}`].filter(Boolean).join(' · ') });
  } else if (sp.semVinculo) out.push({ id: 'trabalho', lado: 'trabalho', rotulo: sp.rotulo, detalhe: sp.detalhe });
  const p = v.trabalho.paralela;
  if (p) { const oc = ocupacaoOuNula(p.ocupacaoId); out.push({ id: 'paralela', lado: 'trabalho', rotulo: oc ? nomeOcupacao(v, oc) : 'Um segundo trabalho', detalhe: 'em paralelo' }); }
  const n = negocioAberto(v);
  if (n && modo !== 'negocio') out.push({ id: 'negocio', lado: 'trabalho', rotulo: n.nome, detalhe: 'o próprio negócio' });
  if (modo === 'negocio' && n && !e) out.push({ id: 'negocio', lado: 'trabalho', rotulo: n.nome, detalhe: 'o próprio negócio' });
  if (v.caminhos.esporte?.fase === 'base') out.push({ id: 'base', lado: 'trabalho', rotulo: `Na base ${doClube(v.caminhos.esporte.clube)}` });
  if (modo === 'procurando' && !sp.semVinculo) out.push({ id: 'procura', lado: 'trabalho', rotulo: 'Procurando trabalho' });
  if (modo === 'aposentado') out.push({ id: 'aposentadoria', lado: 'trabalho', rotulo: 'Aposentado' + (v.eu.genero === 'feminino' ? 'a' : '') });
  if (modo === 'pausa') out.push({ id: 'pausa', lado: 'trabalho', rotulo: 'Uma pausa no trabalho' });
  if (modo === 'preso') out.push({ id: 'pena', lado: 'trabalho', rotulo: 'Cumprindo pena' });
  if (v.caminhos.envolvimento && v.caminhos.envolvimento.parou === undefined && modo !== 'preso') out.push({ id: 'por_fora', lado: 'trabalho', rotulo: 'Por fora', detalhe: 'a vida à margem' });
  if (!out.length) out.push({ id: 'nada', lado: i < 14 ? 'formacao' : 'trabalho', rotulo: i < 4 ? 'Crescendo' : i < 14 ? 'Fora da escola' : 'Sem estudo nem trabalho agora' });
  return out;
}

/** Qual lado vem primeiro: quem estuda e (ainda) não trabalha vê a formação; quem trabalha, o trabalho. */
export function ordemDosLados(v: Vida): ('formacao' | 'trabalho')[] {
  const modo = modoDoTrabalho(v);
  const estuda = !!v.educacao.basica || !!v.educacao.matricula;
  const formacaoPrimeiro = modo === 'crianca' || modo === 'estudante' || (estuda && !v.trabalho.atual && modo !== 'base' && modo !== 'preso');
  return formacaoPrimeiro ? ['formacao', 'trabalho'] : ['trabalho', 'formacao'];
}

/** A fase dos caminhos, numa frase (o título da página; o detalhe de cada lado vem nas fichas e nos cabeçalhos). */
export function faseDosCaminhos(v: Vida): string {
  const i = idade(v);
  const modo = modoDoTrabalho(v);
  const estuda = (!!v.educacao.basica && !v.educacao.evadiu) || !!v.educacao.matricula;
  if (modo === 'preso') return 'A vida em suspenso';
  if (i < 4) return 'Antes da escola';
  if (foraAgora74(v)) return 'O ano fora';
  if (modo === 'crianca' || modo === 'estudante') return estuda ? (v.educacao.basica ? 'Os anos de escola' : 'Estudando') : 'Fora da escola';
  if (modo === 'base') return estuda ? 'A escola e a base' : 'A base, o sonho do esporte';
  if (modo === 'aposentado') return estuda ? 'Aposentadoria — e voltar a estudar' : 'Depois do trabalho';
  const sp = situacaoProfissional(v);
  if (sp.semVinculo && !v.trabalho.atual) return sp.carreira === 'esporte' ? (estuda ? 'O esporte e os estudos' : 'A vida de atleta, sem clube agora') : sp.carreira === 'tecnico' ? 'O banco, entre um clube e outro' : 'A carreira, entre um trabalho e outro';
  if (modo === 'procurando') return estuda ? 'Estudando e procurando trabalho' : 'Entre um trabalho e outro';
  if (modo === 'sem_procurar') return estuda ? 'Estudando' : 'Sem trabalho, por escolha';
  if (modo === 'pausa') return 'Uma pausa para cuidar';
  if (modo === 'atleta') return estuda ? 'O esporte e os estudos' : 'A vida de atleta';
  if (modo === 'negocio') return estuda ? 'O negócio e os estudos' : 'O próprio negócio';
  if (modo === 'politica') return 'A vida pública';
  return estuda ? 'Trabalhando e estudando' : 'A vida de trabalho';
}

/** O que cada divisão diz de você agora, numa linha (a ficha da página inicial e o subtítulo da divisão). */
export function estadoDaDivisao(v: Vida, d: Exclude<DivisaoCaminhos, 'inicio'>): string {
  const i = idade(v);
  const modo = modoDoTrabalho(v);
  if (d === 'estudos') {
    const b = v.educacao.basica, m = v.educacao.matricula, la = foraAgora74(v);
    if (la) return `Um ano de estudo em ${la.cidade}`;
    if (b && !v.educacao.evadiu) return `${rotuloSerie(b)} · desempenho ${palavraDesempenho(b.desempenho)}`;
    if (m) return `${nomeDaMatricula(v, m)}${m.trancado ? ' · trancado' : ''}`;
    if (i < 4) return 'Antes da escola';
    return v.educacao.concluidos.length || v.educacao.escolaridade !== 'nenhuma' ? `Formação: ${rotuloEscolaridade(v, v.educacao.escolaridade)} — cursos ao alcance` : 'Sem estudar agora — cursos ao alcance';
  }
  if (d === 'trabalho') {
    if (i < 14 && !v.trabalho.historico.length) return v.era && !regrasDaVida(v).trabalho.aprendiz ? `Trabalho só a partir dos ${regrasDaVida(v).trabalho.minima}` : 'Trabalho só a partir dos 14 (como aprendiz)';
    const e = v.trabalho.atual;
    if (modo === 'preso') return 'Cumprindo pena';
    if (e && modo !== 'politica') { const oc = ocupacaoOuNula(e.ocupacaoId); return `${oc ? cap(nomeOcupacao(v, oc)) : 'Trabalhando'} · desde ${anoDe(e.tInicio)}`; }
    // REWORK 11 · QA (D1): no mandato, o trabalho É o cargo — não "Sem trabalho agora".
    if (e && modo === 'politica') { const oc = ocupacaoOuNula(e.ocupacaoId); return `${oc ? cap(nomeOcupacao(v, oc)) : 'No mandato'} · mandato desde ${anoDe(e.tInicio)}`; }
    const sp = situacaoProfissional(v);
    if (!e && sp.semVinculo) return [cap(sp.rotulo), sp.detalhe].filter(Boolean).join(' · ');
    if (modo === 'negocio') return negocioAberto(v)?.nome ?? 'O próprio negócio';
    if (modo === 'procurando') return 'Procurando trabalho — as vagas estão aqui';
    if (modo === 'aposentado') return 'Aposentadoria';
    return 'Sem trabalho agora — vagas, por conta, negócio';
  }
  if (d === 'publica') {
    if (i < 16) return 'Concursos e política, a partir dos 16';
    const pol = naPolitica(v) ? leituraPolitica(v) : undefined;
    if (pol) return pol.titulo;
    if (modo === 'servidor') return 'No serviço público';
    const estudando = v.rotinas.some(r => r.id === 'estudar_concurso');
    const n = i >= 17 ? editaisAbertos(v).filter(oc => podeTentar(elegibilidade(v, oc))).length : 0;
    return [estudando ? 'Estudando para concurso' : '', n ? `${n} ${n === 1 ? 'edital aberto' : 'editais abertos'} para você` : 'Nenhum edital para você este ano'].filter(Boolean).join(' · ');
  }
  if (d === 'submundo') return situacaoNoSubmundo(v);
  if (d === 'guia') return 'Do hobby ao profissional e ao depois: as etapas de cada esporte, jogo, das pistas e das profissões — e onde você está';
  const esp = v.caminhos.esporte;
  const portas = oportunidadesAbertas(v).filter(o => ['peneira', 'seletiva', 'banda', 'grupo'].includes(o.tipo)).length;
  const partes = [
    esp?.fase === 'base' ? `Na base ${doClube(esp.clube)}` : esp?.fase === 'profissional' ? (situacaoProfissional(v).semVinculo ? `${cap(situacaoProfissional(v).rotulo)} (a carreira está em Trabalho)` : 'Atleta profissional (a carreira está em Trabalho)') : '',
    v.caminhos.arte?.ativo ? v.caminhos.arte.nome : '',
    portas ? `${portas} ${portas === 1 ? 'porta aberta' : 'portas abertas'}` : ''
  ].filter(Boolean);
  return partes.length ? partes.join(' · ') : 'Esporte, arte, universidade: como cada um começa';
}

/** A ordem das entradas na página inicial: a fase da vida decide o que vem primeiro; nenhuma some. */
export function ordemDasDivisoes(v: Vida): Exclude<DivisaoCaminhos, 'inicio'>[] {
  const base = ordemDasDivisoesBase(v);
  if (!submundoVisivel(v)) return base;
  // O Submundo vem primeiro quando é a situação (a pena, a investigação, o que se faz por fora); senão, por último.
  const urgente = !!v.justica?.prisao || !!v.justica?.processo || (!!v.caminhos.envolvimento && v.caminhos.envolvimento.parou === undefined);
  return urgente ? ['submundo', ...base] : [...base, 'submundo'];
}

/** REWORK 10.5 · CRI-02: o Submundo aparece a partir dos 14 (ou para quem já tem algo com isso). */
export const submundoVisivel = (v: Vida) => idade(v) >= 14 || temMargem(v);

function ordemDasDivisoesBase(v: Vida): Exclude<DivisaoCaminhos, 'inicio' | 'submundo'>[] {
  const i = idade(v);
  const modo = modoDoTrabalho(v);
  const estuda = (!!v.educacao.basica && !v.educacao.evadiu) || !!v.educacao.matricula;
  if (modo === 'politica' || modo === 'servidor' || (naPolitica(v) && !v.trabalho.atual)) return ['publica', 'trabalho', 'estudos', 'outros'];
  // A base é formação (mora em Esporte, arte e fé). REWORK 11 · Fase B: a carreira de atleta, de técnico ou de artista — com
  // contrato ou sem — mora em Trabalho (o painel, o contrato ou a falta dele, as ações): Trabalho vem primeiro, e Outros
  // caminhos logo depois (as portas do esporte e da arte). Antes, o atleta com clube via Outros primeiro, e o sem clube
  // via "Procurando trabalho" primeiro e a carreira só no fim, em "Em andamento".
  if (modo === 'base' || v.caminhos.esporte?.fase === 'base') return ['outros', estuda ? 'estudos' : 'trabalho', estuda ? 'trabalho' : 'estudos', 'publica'];
  if (modo === 'atleta' || modo === 'artista' || (situacaoProfissional(v).semVinculo && !v.trabalho.atual)) return ['trabalho', 'outros', 'estudos', 'publica'];
  if (i < 14) return ['estudos', 'outros', 'trabalho', 'publica'];
  if (estuda && !v.trabalho.atual) return ['estudos', 'trabalho', 'outros', 'publica'];
  return ['trabalho', 'estudos', 'publica', 'outros'];
}

/** O próximo passo que mais importa agora (um, com o lugar onde se dá) — lido do motor, nunca inventado. */
export function proximoNosCaminhos(v: Vida): { texto: string; divisao: Exclude<DivisaoCaminhos, 'inicio'>; parte?: ParteCaminhos } | undefined {
  const modo = modoDoTrabalho(v);
  const sp = situacaoProfissional(v);
  if (sp.semVinculo && !v.trabalho.atual) return { texto: `${cap(sp.rotulo)}${sp.detalhe ? ` (${sp.detalhe})` : ''}: a carreira continua — a situação e o que dá para fazer estão em Trabalho.`, divisao: 'trabalho', parte: 'agora' };
  if (modo === 'procurando') return { texto: 'Procurar trabalho: as vagas ao seu alcance, com o que cada uma pede.', divisao: 'trabalho', parte: 'oportunidades' };
  const pp = proximoPasso(v);
  if (pp) return { texto: pp.resumo, divisao: 'trabalho', parte: 'agora' };
  if (foraAgora74(v)) return { texto: `Viver o ano em ${foraAgora74(v)!.cidade}: a casa, a escola e os lugares de lá.`, divisao: 'estudos', parte: 'agora' };
  const b = v.educacao.basica;
  if (b && !v.educacao.evadiu) return { texto: `${rotuloSerie(b)}: o boletim diz como vão as matérias.`, divisao: 'estudos', parte: 'desenvolvimento' };
  const m = v.educacao.matricula;
  if (m && !m.trancado) return { texto: `${nomeDaMatricula(v, m)}: ${m.mesesRestantes <= 12 ? 'o último ano' : `faltam uns ${Math.ceil(m.mesesRestantes / 12)} anos`}.`, divisao: 'estudos', parte: 'agora' };
  return undefined;
}

export const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const VAZIO: Record<ParteCaminhos, string> = {
  agora: 'Nada ocupa a vida agora.',
  desenvolvimento: 'Ainda não há o que medir: o desenvolvimento aparece quando há escola, curso, trabalho ou um caminho em construção.',
  oportunidades: 'Nenhuma porta aberta agora. Elas aparecem com a idade, a formação, a experiência e o que acontece na vida.',
  historico: 'Ainda não há história: escolas concluídas, diplomas, empregos e temporadas aparecem aqui.'
};

interface Props {
  vida: Vida; agir: (a: Acao) => boolean; irPara: (a: Aba) => void; abrirPessoa?: (id: string) => void;
  divisao?: DivisaoCaminhos; irDivisao?: (d: DivisaoCaminhos, p?: ParteCaminhos) => void;
  parte: ParteCaminhos; irParte: (p: ParteCaminhos) => void;
  explorar?: string; aoExplorar?: (a: string | undefined) => void;
  /** VIDA 31: as portas abertas da trajetória abrem o convite por cima (como no Hoje). */
  abrirConvite?: (id: string) => void;
  /** VIDA 67: a volta à página inicial, na altura em que se estava. */
  aoVoltar?: () => void;
}

export function PaginaCaminhos({ vida, agir, irPara, abrirPessoa, divisao = 'inicio', irDivisao = () => {}, parte, irParte, explorar, aoExplorar, abrirConvite, aoVoltar }: Props) {
  const i = idade(vida);
  const palco = divisao === 'trabalho' && parte === 'agora' && palcoDoOficio71(vida);
  const rotulo = DIVISOES_CAMINHOS.find(x => x.id === divisao)!.rotulo;
  // VIDA 68: as divisões ficam à vista também na página inicial (com "Início" aberta).
  const abas = <Abas67 nivel={1} papel="paginas" classe="divisoes-caminhos" rotulo="Divisões de Carreira" itens={DIVISOES_CAMINHOS.filter(x => x.id !== 'inicio' && (x.id !== 'submundo' || submundoVisivel(vida) || divisao === 'submundo'))} atual={divisao === 'inicio' ? INICIO68 as DivisaoCaminhos : divisao} aoMudar={d => irDivisao(d)} />;
  // VIDA 71: o trabalho de quem tem tela própria. Enquanto ela chega, o dia a dia já está à vista (nunca uma página vazia).
  const temPalco = !!palcoDoOficio71(vida);
  useEffect16(() => { if (temPalco) void import('../v71/Palco71').catch(() => undefined); }, [temPalco]);
  const partePalco = (qual: 'emprego' | 'dia' | 'negocio' | 'contas') => <>{qual === 'emprego' && <><Cracha15 vida={vida} /><Suspense16 fallback={null}><Oficio16 vida={vida} agir={agir} /></Suspense16><Suspense16 fallback={null}><Oficio48 vida={vida} agir={agir} /></Suspense16></>}
              <div className="lado-caminho lado-caminho--trabalho" data-lado="trabalho"><Trabalho vida={vida} agir={agir} irPara={irPara} parte={parte} explorar={explorar} aoExplorar={aoExplorar} divisao palco={qual} /></div>
              {qual === 'dia' && <><LigacoesDaDivisao vida={vida} divisao="trabalho" irPara={irPara} /><Ligacoes67 vida={vida} onde="trabalho" irPara={irPara} /></>}</>;
  return (
    <div className={`pagina-caminhos pagina-caminhos--${divisao}`}>
      {divisao === 'inicio' && abas}
      {divisao === 'inicio'
        ? <Trajetoria31 vida={vida} agir={agir} irDivisao={irDivisao} irPara={irPara} abrirConvite={abrirConvite} />
        : (
          <header className="folio folio--caminhos folio--divisao">
            <p className="folio__kicker"><span className="folio__area">Carreira</span> · {rotulo.toLowerCase()}</p>
            <div className="alto68"><Voltar67 rotulo="Carreira" ir={aoVoltar ?? (() => irDivisao('inicio'))} /><h1 className="folio__titulo">{rotulo}</h1></div>
            <p className="folio__lede">{estadoDaDivisao(vida, divisao)}</p>
            {divisao === 'estudos' && parte === 'agora' && i >= 6 && <ResumoDaRotina vida={vida} irPara={() => irPara('semana')} />}
          </header>
        )}
      {divisao !== 'inicio' && abas}
      {(divisao === 'estudos' || divisao === 'trabalho') && (
        <>
          <Abas67 rotulo={`Partes de ${rotulo}`} itens={PARTES_DA_DIVISAO[divisao]} atual={parte} aoMudar={irParte} idAba={id => `subnav-caminhos-${id}`} idPainel={id => `caminhos-${id}`} />
          <div role="tabpanel" id={`caminhos-${parte}`} aria-labelledby={`subnav-caminhos-${parte}`} className={`caminhos__painel caminhos__painel--${parte} caminhos__painel--ativo`} data-ativo="sim" data-divisao={divisao}>
            <Dentro67>
            {(divisao === 'estudos' || divisao === 'trabalho') && <Indice67 chave={`${divisao}:${parte}`} />}
            {divisao === 'estudos' && parte === 'desenvolvimento' && <DesenvolvimentoReal vida={vida} lado="estudos" />}
            {/* VIDA 15: o crachá da carreira (o atleta, o médico, o empresário, o político, o artista — ou o emprego). */}
            {palco && <Suspense16 fallback={partePalco('dia')}><Palco71 vida={vida} agir={agir} ver={partePalco} /></Suspense16>}
            {divisao === 'trabalho' && parte === 'agora' && !palco && <Cracha15 vida={vida} />}
            {/* VIDA 16.1: a carteirinha de estudante (a formação de agora, os diplomas, o histórico). */}
            {divisao === 'estudos' && parte === 'agora' && idade(vida) >= 6 && <Carteirinha161 vida={vida} formacao={situacaoAtual(vida).find(x => x.lado === 'formacao')} />}
            {/* VIDA 16: a pasta do ofício (direito, docência, tecnologia) — os casos, as turmas, o projeto do ano. */}
            {divisao === 'trabalho' && parte === 'agora' && !palco && <Suspense16 fallback={null}><Oficio16 vida={vida} agir={agir} /></Suspense16>}
            {divisao === 'trabalho' && parte === 'agora' && !palco && <Suspense16 fallback={null}><Oficio48 vida={vida} agir={agir} /></Suspense16>}
            {divisao === 'trabalho' && parte === 'desenvolvimento' && <DesenvolvimentoReal vida={vida} lado="trabalho" />}
            {/* VIDA 26: as portas do depois da competição também moram onde se procura trabalho. */}
            {divisao === 'trabalho' && parte === 'oportunidades' && <Suspense16 fallback={null}><PosCarreira26 vida={vida} agir={agir} /></Suspense16>}
            {divisao === 'estudos'
              ? <div className="lado-caminho lado-caminho--formacao" data-lado="formacao"><Estudos vida={vida} agir={agir} irPara={irPara} abrirPessoa={abrirPessoa} parte={parte} divisao explorar={explorar} aoExplorar={aoExplorar} /></div>
              : palco ? null : <div className="lado-caminho lado-caminho--trabalho" data-lado="trabalho">{i >= 14 || vida.trabalho.historico.length > 0
                ? <Trabalho vida={vida} agir={agir} irPara={irPara} parte={parte} explorar={explorar} aoExplorar={aoExplorar} divisao />
                : parte === 'agora' ? <TrabalhoAindaNao vida={vida} irPara={irPara} compacto /> : null}</div>}
            {!palco && <p className="caminhos__vazio nota">{VAZIO[parte]}</p>}
            {!palco && <LigacoesDaDivisao vida={vida} divisao={divisao} irPara={irPara} />}
            {divisao === 'trabalho' && parte === 'agora' && !palco && <Ligacoes67 vida={vida} onde="trabalho" irPara={irPara} />}
            </Dentro67>
          </div>
          <Seguir67 itens={PARTES_DA_DIVISAO[divisao]} atual={parte} aoMudar={irParte} />
        </>
      )}
      {divisao === 'publica' && <div className="caminhos__painel caminhos__painel--publica caminhos__painel--ativo" data-divisao="publica"><VidaPublica vida={vida} agir={agir} irPara={irPara} /><Ligacoes67 vida={vida} onde="publica" irPara={irPara} /></div>}
      {divisao === 'outros' && <div className="caminhos__painel caminhos__painel--outros caminhos__painel--ativo" data-divisao="outros"><OutrosCaminhosDaVida vida={vida} agir={agir} irPara={irPara} /><Ligacoes67 vida={vida} onde="outros" irPara={irPara} /></div>}
      {divisao === 'guia' && <div className="caminhos__painel caminhos__painel--guia caminhos__painel--ativo" data-divisao="guia"><Suspense16 fallback={null}><Guia26 vida={vida} agir={agir} irPara={irPara} /></Suspense16></div>}
      {divisao === 'submundo' && <div className="caminhos__painel caminhos__painel--submundo caminhos__painel--ativo" data-divisao="submundo"><Submundo vida={vida} agir={agir} irPara={irPara} /><Ligacoes67 vida={vida} onde="submundo" irPara={irPara} /></div>}
    </div>
  );
}

/** O que cruza as divisões, como ligação (nunca a mesma ação duas vezes): o curso que abre vagas, a vaga que pede curso. */
function LigacoesDaDivisao({ vida, divisao, irPara }: { vida: Vida; divisao: 'estudos' | 'trabalho'; irPara: (a: Aba) => void }) {
  const i = idade(vida);
  const ultimo = [...vida.educacao.concluidos].sort((a, b) => b.tFim - a.tFim)[0];
  const recente = ultimo && vida.t - ultimo.tFim <= 24 && ultimo.nivel !== 'livre';
  if (divisao === 'estudos') {
    if (!recente || i < 14) return null;
    return <p className="ligacao-caminho"><span>{cap(ultimo.nome)} concluído: as vagas que pedem essa formação estão em Trabalho.</span> <button type="button" className="link" onClick={() => irPara('vagas')}>Ver as vagas →</button></p>;
  }
  if (i < 15) return null;
  return <p className="ligacao-caminho"><span>Faltou formação para uma vaga? Os cursos estão em Estudos; concursos, em Vida pública.</span> <button type="button" className="link" onClick={() => irPara('cursos')}>Ver os cursos →</button></p>;
}
