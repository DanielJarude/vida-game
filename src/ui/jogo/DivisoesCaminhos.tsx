/**
 * REWORK 9.6 · UX-09/10 — as duas divisões de Carreira que não são estudo nem emprego:
 *
 *   Vida pública      concursos (os editais, o preparo), a política (o partido, a candidatura, o mandato), as
 *                     carreiras de farda e de serviço público — e como cada uma começa
 *   Esporte, arte e fé   o esporte (a base, as peneiras, a carreira de atleta e de técnico), a arte (o grupo, a banda,
 *                     o currículo artístico), a universidade como carreira — e as portas que a prática abriu
 *
 * Nada aqui é um sistema novo: são as mesmas leituras e ações de antes (`profissao.acoesDoTrabalho`, `concurso`,
 * `politica`, `caminhosDeVida`, `mercados.oportunidadesAbertas`), que antes ficavam espalhadas pelas partes do
 * Trabalho. Agora cada coisa tem um lugar só.
 */

import { Partes67 } from '../v67/Partes67';
import { CentralDoCrime404 } from '../v40/CentralDoCrime404';
import { PlenarioDoPolitico, Politica41 } from './CarreirasEspeciais';
import { lazy, Suspense, useMemo } from 'react';
const VidaReligiosa16 = lazy(() => import('../v16/religiao/VidaReligiosa16'));
const Automobilismo20 = lazy(() => import('../v20/automobilismo/Automobilismo20'));
const Esports25 = lazy(() => import('../v25/esports/Esports25'));
const Formacao25 = lazy(() => import('../v25/formacao/Formacao25').then(m => ({ default: m.Formacao25 })));
const FichaDoEsporte25 = lazy(() => import('../v25/ficha/FichaDoEsporte25').then(m => ({ default: m.FichaDoEsporte25 })));
/** VIDA 70: o reality show (a inscrição de quem ninguém conhece, o convite e a temporada). */
const Reality70 = lazy(() => import('../v70/Reality70').then(m => ({ default: m.Reality70 })));
import { naEstrada70 } from '../../motor/sistemas/estrada70';
import { portaReality70 } from '../../motor/sistemas/portas70';
/** VIDA 71: o palco do humor (a porta e quem faz nas horas vagas; quem vive disso encontra em Trabalho). */
const Ator71 = lazy(() => import('../v71/Ator71').then(m => ({ default: m.Ator71 })));
const Diretor71 = lazy(() => import('../v71/Diretor71').then(m => ({ default: m.Diretor71 })));
const Humor71 = lazy(() => import('../v71/Humor71').then(m => ({ default: m.Humor71 })));
const Circo71 = lazy(() => import('../v71/Circo71').then(m => ({ default: m.Circo71 })));
import { oficioDoCirco71, oficioDoDiretor71, oficioDoHumor71, portaAtor71, portaCinema71, portaCirco71, portaHumor71 } from '../../motor/sistemas/portas71';
import { HobbiesQueAbrem26 } from '../v26/hobby/HobbyPorta26';
import { EstiloDeLuta26 } from '../v26/lutas/EstiloDeLuta26';
const PosCarreira26 = lazy(() => import('../v26/guia/Guia26').then(m => ({ default: m.PosCarreira26 })));
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { disponibilidade } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { acoesDasTrajetorias, acoesDoTrabalho, modoDoTrabalho, type AcaoProfissional } from '../../motor/sistemas/profissao';
import { leituraPolitica, naPolitica } from '../../motor/sistemas/politica';
import { causasDoDesgaste } from '../../motor/sistemas/desgastePolitico';
import { emConstrucao } from '../../motor/sistemas/caminhosDeVida';
import { situacaoProfissional } from '../../motor/sistemas/situacaoProfissional';
import { AcoesVivas } from '../comum';
import type { Aba } from '../navegacao';
import { EmConstrucao } from './Caminhos';
import { PortasAbertas } from './Estudos';
import { DesenvolvimentoReal } from './Progresso';
import { temMargem } from './Margem';
import { CarreiraComoTecnico, CarreiraNoEsporte, Concursos, CurriculoArtistico, Devolutivas, OutrosCaminhos, PainelBase, PainelPolitico, ehAcaoPublica } from './Trabalho';
import { Cracha15 } from '../v15/carreira/Cracha15';

/** Para onde vai cada passo de um caminho (as divisões novas no lugar das abas da procura de antes). */
// VIDA 43: a campanha vivida (as datas, a pesquisa, a equipe), na vida pública.
const PoliticaDeLonge71 = lazy(() => import('../v71/DeLonge71').then(m => ({ default: m.PoliticaDeLonge71 })));
const Campanha43 = lazy(() => import('../v43/Campanha43'));

function irDoPasso(irPara: (a: Aba) => void) {
  return (d: string) => irPara((d === 'explorar' ? 'vagas' : d === 'caminhos' ? 'outros_caminhos' : d) as Aba);
}

export function VidaPublica({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara: (a: Aba) => void }) {
  const i = idade(vida);
  const ir = irDoPasso(irPara);
  const modo = modoDoTrabalho(vida);
  const pol = naPolitica(vida) || modo === 'politica' ? leituraPolitica(vida) : undefined;
  const acoes = useMemo(() => {
    const a = acoesDoTrabalho(vida, disponibilidade);
    // VIDA 53: as saídas também (antes, "Renunciar" só aparecia em Trabalho → Mais ações). No plenário, "Ver os concursos"
    // não entra (os concursos têm a sua seção logo abaixo).
    return [...a.agora, ...a.mais, ...a.saidas].filter(ehAcaoPublica);
  }, [vida]);
  const acoesPol = acoes.filter(x => x.id !== 'concursos');
  const construindo = useMemo(() => emConstrucao(vida, disponibilidade).filter(c => c.id === 'concurso'), [vida]);
  const preso = !!vida.justica?.prisao;
  // VIDA 71: de longe, a política por telefone; os editais pedem inscrição e prova por aqui.
  if (i >= 16 && naEstrada70(vida)) return (
    <div className="divisao divisao--publica">
      <Suspense fallback={null}><PoliticaDeLonge71 vida={vida} agir={agir} acoes={acoesPol as AcaoProfissional[]} ir={ir} /></Suspense>
      <p className="nota">Os concursos e as carreiras públicas pedem inscrição, prova e posse em pessoa: ficam para a volta.</p>
      <Devolutivas vida={vida} tipos={['concurso']} />
    </div>
  );
  return (
    <div className="divisao divisao--publica">
      {/* VIDA 67: em partes, como Estudos e Trabalho. Abre na política para quem está nela; para os outros, nos concursos. */}
      {i >= 16 && (!preso || !!pol || !!vida.pol41?.stf) && <Partes67 chave="publica" rotulo="Partes de Vida pública" padrao={pol || vida.pol41?.stf ? 'politica' : 'concursos'} partes={[
        { id: 'politica' as const, rotulo: 'Política', oque: 'O partido, a campanha, o mandato', ver: () => <>
      {/* REWORK 11.5 · UI-01: o plenário (o mandato, as alianças e as promessas, com as ações). */}
      {pol && <PlenarioDoPolitico vida={vida} agir={agir} acoes={acoes.filter(x => x.id !== 'concursos') as AcaoProfissional[]} ir={ir} />}
      {pol && <Suspense fallback={null}><Campanha43 vida={vida} agir={agir} /></Suspense>}
      {/* VIDA 41: o ministro do STF deixou a política partidária, mas a Corte continua aqui. */}
      {!pol && vida.pol41?.stf && <section className="divisao__secao"><Politica41 vida={vida} agir={agir} /></section>}
      {pol && <PainelPolitico vida={vida} principal={modo === 'politica'} />}
      {/* REWORK 10.6 · C5: o desgaste com as causas e o caminho direto para as respostas (antes, só "Desgaste: bastante"). */}
      {pol && vida.caminhos.politica && vida.caminhos.politica.desgaste >= 15 && (() => {
        const causas = causasDoDesgaste(vida.caminhos.politica);
        return (
          <section className="divisao__secao desgaste-politico" aria-labelledby="titulo-desgaste" data-desgaste>
            <h2 id="titulo-desgaste" className="secao-fio">O desgaste: de onde vem e o que fazer</h2>
            {causas.length ? <ul className="desgaste-politico__causas">{causas.map(c => <li key={c.causa}><strong>{c.texto}</strong><span className="nota">{c.ajuda}</span></li>)}</ul> : <p className="nota">Um desgaste que já vinha de antes, sem causa registrada: esfria com o tempo.</p>}
            <p className="nota"><a className="link" href="#acoes-vida-publica">Ver as respostas possíveis, no plenário ↑</a></p>
          </section>
        );
      })()}
      {!pol && acoesPol.length > 0 && <div id="acoes-vida-publica"><AcoesVivas acoes={acoesPol as AcaoProfissional[]} agir={agir} ir={ir} rotulo="O que dá para fazer na vida pública" titulo="O que dá para fazer na vida pública" /></div>}
          {!preso && !pol && <OutrosCaminhos vida={vida} agir={agir} irPara={irPara} ir={ir} ids={['politica']} titulo="A política: como começa" />}
        </> },
        ...(!preso ? [{ id: 'concursos' as const, rotulo: 'Concursos', oque: 'Os editais, a preparação, as inscrições e os resultados', ver: () => <>
          {i >= 17 ? (
            <section className="divisao__secao" aria-labelledby="titulo-editais">
              <h2 id="titulo-editais" className="secao-fio">Concursos</h2>
              <Concursos vida={vida} agir={agir} irPara={irPara} />
            </section>
          ) : <p className="vazio">A maioria dos editais pede 18 anos; dá para começar a se preparar aos 17.</p>}
          <EmConstrucao vida={vida} lista={construindo} agir={agir} ir={ir} />
          <Devolutivas vida={vida} tipos={['concurso']} />
        </> },
        { id: 'carreiras' as const, rotulo: 'Carreiras públicas', oque: 'O serviço público, as Forças, a segurança: como cada uma começa', ver: () => <OutrosCaminhos vida={vida} agir={agir} irPara={irPara} ir={ir} ids={['publico', 'forcas', 'seguranca']} titulo="Carreiras públicas: como cada uma começa" /> }] : [])
      ]} />}
      {i < 16 && <p className="vazio">Concursos e política começam mais tarde: a maioria dos editais pede 18 anos; filiar-se a um partido, 16.</p>}
      {preso && <p className="vazio">Cumprindo pena, a vida pública espera: editais e candidaturas pedem a liberdade (e, muitas vezes, a ficha limpa).</p>}
    </div>
  );
}

export function OutrosCaminhosDaVida({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara: (a: Aba) => void }) {
  const i = idade(vida);
  const ir = irDoPasso(irPara);
  const esp = vida.caminhos.esporte;
  const modo = modoDoTrabalho(vida);
  const construindo = useMemo(() => emConstrucao(vida, disponibilidade).filter(c => c.id === 'esporte' || c.id === 'arte' || c.id === 'academia'), [vida]);
  const grupo = useMemo(() => acoesDasTrajetorias(vida, disponibilidade).find(g => g.id === 'grupo'), [vida]);
  const arte = vida.caminhos.arte;
  const programa = !!vida.reality70?.temporada || !!vida.reality71 || !!vida.reality70?.convite;
  // REWORK 10.6 · C4: a carreira já começada vem primeiro, como "Em andamento" — nunca no meio das portas de quem começa.
  // REWORK 11 · Fase B: a carreira (com contrato ou sem) MORA em Trabalho; aqui fica a linha da situação, lida do mesmo
  // lugar (`situacaoProfissional`), e a ligação — que agora leva a uma tela que mostra a carreira (antes, o atleta sem
  // clube era mandado a "Meu trabalho", que dizia "Sem trabalho").
  const sp = useMemo(() => situacaoProfissional(vida), [vida]);
  const naCarreira = sp.carreira === 'esporte' && (sp.situacao === 'ativo' || sp.semVinculo);
  const emAndamento = esp?.fase === 'profissional' || (modo === 'artista' && !!vida.trabalho.atual) || (sp.semVinculo && !vida.trabalho.atual);
  return (
    <div className="divisao divisao--outros">
      {emAndamento && (
        <section className="divisao__secao em-andamento" aria-labelledby="titulo-em-andamento" data-em-andamento>
          <h2 id="titulo-em-andamento" className="secao-fio">Em andamento</h2>
          <p className="nota-grande" data-situacao-profissional={sp.situacao}>{naCarreira || sp.semVinculo ? `${sp.rotulo}${sp.detalhe ? ` — ${sp.detalhe}` : ''}.` : 'A sua carreira artística segue; o currículo está logo abaixo.'}</p>
          <p className="ligacao-caminho"><span>{sp.semVinculo ? 'Sem contrato agora: a situação da carreira e o que dá para fazer estão em Trabalho.' : naCarreira ? 'O clube, o contrato, os treinos extras e o dia a dia estão em Trabalho.' : 'Os trabalhos, as propostas e o dinheiro estão em Trabalho.'}</span> <button type="button" className="link" onClick={() => irPara('trabalho')}>Ir para Trabalho →</button></p>
        </section>
      )}
      {/* VIDA 67: em partes, como Estudos e Trabalho. Abre no caminho que já começou. */}
      {i >= 6 && <Partes67 chave="outros" rotulo="Partes de Esporte, arte e fé" padrao={vida.trabalho.atual?.ocupacaoId === 'piloto_corrida' || vida.trabalho.atual?.ocupacaoId === 'jogador_esports' ? 'pistas' : !esp && (arte?.ativo || modo === 'artista') ? 'arte' : 'esporte'} partes={[
        { id: 'esporte' as const, rotulo: 'Esporte', oque: 'A base, as peneiras, a carreira de atleta e o depois', ver: () => <>
      {/* VIDA 16.1: o placar do atleta logo no alto, onde o esporte mora (o mesmo crachá de Trabalho). */}
      {/* VIDA 53: quem está na carreira vê o crachá em Trabalho (aqui ficava repetido). */}
      {esp && esp.fase !== 'encerrada' && !naCarreira && <Cracha15 vida={vida} />}
      {/* VIDA 26.2: quem compete luta escolhe (ou troca) o estilo aqui também. */}
      {esp && esp.fase !== 'encerrada' && esp.modalidade === 'lutas' && <section className="divisao__secao" aria-label="Estilo de luta"><h2 className="secao-fio">O estilo de luta</h2><EstiloDeLuta26 vida={vida} agir={agir} /></section>}
      <PortasAbertas vida={vida} agir={agir} filtro={o => ['peneira', 'seletiva', 'base_transferencia'].includes(o.tipo)} titulo="Portas do esporte" />
      {esp?.fase === 'base' && (
        <section className="divisao__secao paralelo" aria-label="A base">
          <h2 className="secao-fio">{esp.modalidade === 'futebol' ? 'A base' : 'A equipe'}</h2>
          <PainelBase vida={vida} />
          {/* VIDA 25: a formação ano a ano e a ficha de atributos (o que a base registra e o que o atleta é hoje). */}
          <Suspense fallback={null}><Formacao25 vida={vida} e={esp} /><FichaDoEsporte25 vida={vida} e={esp} /></Suspense>
        </section>
      )}
      <EmConstrucao vida={vida} lista={construindo.filter(c => c.id === 'esporte')} agir={agir} ir={ir} />
      {esp && <DesenvolvimentoReal vida={vida} lado="esporte" />}
      <Devolutivas vida={vida} tipos={['peneira']} />
      <OutrosCaminhos vida={vida} agir={agir} irPara={irPara} ir={ir} ids={['esporte']} titulo="Esporte: como cada um começa" />
      {/* VIDA 26: as portas que os hobbies de agora podem abrir (possibilidade, não obrigação). */}
      {i >= 6 && <HobbiesQueAbrem26 vida={vida} irPara={irPara} />}
      {/* VIDA 26: o depois da competição (as portas reais de quem encerrou uma carreira). */}
      <Suspense fallback={null}><PosCarreira26 vida={vida} agir={agir} /></Suspense>
      <CarreiraNoEsporte vida={vida} aberta={modo === 'atleta'} />
      <CarreiraComoTecnico vida={vida} />
        </> },
        { id: 'pistas' as const, rotulo: 'E-sports e pistas', oque: 'Os jogos competitivos, o kart e as fórmulas', ver: () => <>
      {/* VIDA 20: o automobilismo (o convite do kart para quem tem idade; a carreira, do kart à F1). */}
      {/* VIDA 53: a carreira de piloto ou de e-sports, quando é o trabalho de agora, mora em Trabalho (não em dois lugares). */}
      {vida.trabalho.atual?.ocupacaoId !== 'piloto_corrida' && <Suspense fallback={null}><Automobilismo20 vida={vida} agir={agir} /></Suspense>}
      {/* VIDA 25: os e-sports (a porta para quem tem idade; a carreira, do ranqueado ao mundial). */}
      {i >= 12 && vida.trabalho.atual?.ocupacaoId !== 'jogador_esports' && <Suspense fallback={null}><Esports25 vida={vida} agir={agir} /></Suspense>}
      {(vida.trabalho.atual?.ocupacaoId === 'piloto_corrida' || vida.trabalho.atual?.ocupacaoId === 'jogador_esports') && <p className="ligacao-caminho"><span>{vida.trabalho.atual.ocupacaoId === 'piloto_corrida' ? 'A equipe, o campeonato e as corridas' : 'A organização, o time e os campeonatos'} estão em Trabalho.</span> <button type="button" className="link" onClick={() => irPara('trabalho')}>Ir para Trabalho →</button></p>}
        </> },
        { id: 'arte' as const, rotulo: 'Arte e universidade', oque: 'A banda, o grupo, o palco; a pesquisa e a docência', ver: () => <>
      {/* Quem está dentro do programa (ou com o convite na mão) vê o programa primeiro. */}
      {programa && portaReality70(vida) && <Suspense fallback={null}><Reality70 vida={vida} agir={agir} /></Suspense>}
      {portaHumor71(vida) && !oficioDoHumor71(vida) && <Suspense fallback={null}><Humor71 vida={vida} agir={agir} /></Suspense>}
      {(oficioDoHumor71(vida) || oficioDoCirco71(vida)) && <p className="ligacao-caminho"><span>{oficioDoCirco71(vida) ? 'A lona, a trupe e as praças' : 'O caderno e as noites de humor'} estão em Trabalho.</span> <button type="button" className="link" onClick={() => irPara('trabalho')}>Ir para Trabalho →</button></p>}
      {portaAtor71(vida) && <Suspense fallback={null}><Ator71 vida={vida} agir={agir} /></Suspense>}
      {portaCinema71(vida) && !oficioDoDiretor71(vida) && (portaAtor71(vida) && !vida.dir71?.filme ? <details className="ainda68"><summary>Fazer um filme</summary><Suspense fallback={null}><Diretor71 vida={vida} agir={agir} /></Suspense></details> : <Suspense fallback={null}><Diretor71 vida={vida} agir={agir} /></Suspense>)}
      {portaCirco71(vida) && !oficioDoCirco71(vida) && <Suspense fallback={null}><Circo71 vida={vida} agir={agir} /></Suspense>}
      {!programa && portaReality70(vida) && (vida.reality70 || !naEstrada70(vida)) && <Suspense fallback={null}><Reality70 vida={vida} agir={agir} /></Suspense>}
      <PortasAbertas vida={vida} agir={agir} filtro={o => ['banda', 'grupo'].includes(o.tipo)} titulo="Portas da arte" />
      {arte?.ativo && modo !== 'artista' && (
        <section className="divisao__secao paralelo" aria-label={arte.nome}>
          <h2 className="secao-fio">{arte.nome}</h2>
          <p className="nota">{arte.publico < 15 ? 'Quase ninguém conhece ainda.' : arte.publico < 40 ? 'Já tem quem vá ver.' : arte.publico < 65 ? 'Público fiel na cidade.' : 'Gente de fora já conhece.'}</p>
          {grupo && <AcoesVivas acoes={grupo.acoes} agir={agir} ir={ir} rotulo={`O que fazer com ${arte.nome}`} />}
        </section>
      )}
      <EmConstrucao vida={vida} lista={construindo.filter(c => c.id !== 'esporte')} agir={agir} ir={ir} />
      <Devolutivas vida={vida} tipos={['arte']} />
      {/* VIDA 71: no meio de um programa a tela é dele; os começos e o currículo voltam quando ele acaba. */}
      {/* VIDA 71: com um papel ou um filme em curso, as portas de quem começa ficam recolhidas. */}
      {!(vida.reality71 && !vida.reality71.fim) && <>{portaAtor71(vida) || vida.dir71?.filme ? <details className="ainda68"><summary>Outros começos: arte e universidade</summary><OutrosCaminhos vida={vida} agir={agir} irPara={irPara} ir={ir} ids={['arte', 'academia']} titulo="Arte e universidade: como cada um começa" /></details> : <OutrosCaminhos vida={vida} agir={agir} irPara={irPara} ir={ir} ids={['arte', 'academia']} titulo="Arte e universidade: como cada um começa" />}
      <CurriculoArtistico vida={vida} agir={agir} /></>}
        </> },
        ...(i >= 14 ? [{ id: 'fe' as const, rotulo: 'Vida religiosa', oque: 'Os caminhos da sua tradição', ver: () => <>
      {/* VIDA 16: a vida religiosa (os caminhos da sua tradição; a carreira, para quem segue uma). */}
      <Suspense fallback={null}><VidaReligiosa16 vida={vida} agir={agir} /></Suspense>
        </> }] : [])
      ]} />}
      {/* VIDA 26.1: o explorador dos caminhos sempre à mão (descobrir o que dá para construir, não só o que já começou). */}
      {i >= 6 && <p className="ligacao-caminho"><span>Do hobby ao profissional — e ao depois: cada esporte, jogo, as pistas e as profissões, etapa por etapa.</span> <button type="button" className="link" onClick={() => irPara('guia_carreiras')}>Caminhos de carreira →</button></p>}
      {i < 6 && <p className="vazio">Por enquanto, brincar. O esporte e a arte começam na semana — e viram caminho com o tempo.</p>}
    </div>
  );
}

/**
 * REWORK 10.5 · CRI-02 — SUBMUNDO: a porta clara para o crime que o jogo já tem. Antes, a vida à margem era a primeira
 * seção de "Esporte, arte e fé" (e só aparecia para quem já estava nela), a pena e a fuga ficavam no Trabalho e o
 * envolvimento, numa linha "Por fora". Aqui, na ordem de sempre: a situação, o que está em andamento (a pena, a fuga,
 * a trajetória, o processo), a porta (para quem não está nisso) e o histórico (a ficha).
 *
 * Nada aqui ensina coisa alguma: são as consequências, em palavras.
 */
export function Submundo({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean; irPara: (a: Aba) => void }) {
  const i = idade(vida);
  // REWORK 12.25 · UI-12.25-01: uma tela só, que lê um estado só (antes, "À margem e a Justiça" e "A porta" apareciam
  // juntas para quem tinha anos de histórico: o processo encerrava o envolvimento, e a tela achava que a pessoa estava fora).
  return (
    <div className="divisao divisao--submundo">
      {i < 14 && !temMargem(vida) ? <p className="vazio">Nada disso faz parte da sua vida.</p> : <>{/* VIDA 40.4: uma central só — as carreiras, os trabalhos, a equipe e o Submundo de sempre, na mesma navegação. */}<CentralDoCrime404 vida={vida} agir={agir} /></>}
    </div>
  );
}
