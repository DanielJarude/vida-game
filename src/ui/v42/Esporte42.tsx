/**
 * VIDA 42 · A TEMPORADA VIVIDA DO ATLETA, na tela: os cinco marcantes (a linha do ano, o próximo com as escolhas), o
 * vestiário (o grupo, as ações), a torcida (o medidor, o apelido, a memória dos clubes por onde passou, as ações), a
 * carreira (a escada, o rival, as regras da época), a mesa e o livro das temporadas.
 */
import { useMemo, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao, Subnav } from '../comum';
import { MES42, anoTemporada42 } from '../../motor/v42/comum42';
import { atletaAtivo42, esp42De, escolhasDo42, pesoDaLiga50, tendencia50 } from '../../motor/v42/esporte/temporada42';
import { escadaDoAtleta42, nomeDoEsporte42, regrasDaEpoca42, textoDaAcaoDeGrupo42, type AcaoGrupo42 } from '../../motor/v42/esporte/grupo42';
import { SOBRE_STATUS42, SOBRE_TORCIDA42, acoesDaTorcida42, faseDaTorcida42, nomeDaFaseTorcida42, nomeDoStatus42, quemTorce42, rotuloDaTorcida42, statusDaTorcida42 } from '../../motor/v42/esporte/torcida42';
import type { Esp42 } from '../../motor/v42/tipos42';
import { Escada42, Grupo42, LinhaDoAno42, Livro42View, Medidor42, Mesa42, P42, cap42, type Agir } from './Comum42';
import { flex, ge } from '../../motor/texto';
import { peloClube } from '../../motor/dados/clubes';
import { papelNoGrupo66 } from '../../motor/v66/esporte/comum66';
import { Bracadeira66 } from '../v66/esporte/Capitao66';
import './vida42.css';

type Parte = 'temporada' | 'vestiario' | 'torcida' | 'carreira' | 'mesa' | 'livro';

const FAIXAS_TORCIDA = [
  { ate: 30, nome: 'vaiado', cor: 'var(--ruim)' },
  { ate: 45, nome: 'cobrado', cor: 'var(--aviso, var(--ruim))' },
  { ate: 70, nome: 'respeitado', cor: 'var(--tom)' },
  { ate: 85, nome: 'querido', cor: 'var(--acao)' },
  { ate: 100, nome: 'ídolo', cor: 'var(--bom)' }
];

/** VIDA 50: a previsão da tabela no começo do ano e a tendência com o que os jogos de liga já somaram. */
function Tendencia50({ vida, x }: { vida: Vida; x: Esp42 }) {
  const soma = pesoDaLiga50(x, x.ano);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = useMemo(() => tendencia50(vida), [vida.id, x.ano, soma]);
  if (!t) return null;
  const melhor = t.agora < t.antes, pior = t.agora > t.antes;
  return <p className={`tendencia50${melhor ? ' tendencia50--bom' : pior ? ' tendencia50--ruim' : ''}`}><b>A tabela:</b> no começo do ano, a previsão era {t.antes}º. {soma === 0 && !melhor && !pior ? 'Os jogos de liga ainda não mexeram nela.' : `Com o que você já jogou, a tendência é ${t.agora}º${melhor ? ' — subiu' : pior ? ' — caiu' : ''}.`}</p>;
}

function Temporada({ vida, agir, x, familia }: { vida: Vida; agir: Agir; x: Esp42; familia: Esp42['familia'] }) {
  const prox = x.jogos.find(j => !j.feito);
  const pontos = x.jogos.map(j => ({ id: j.id, mes: j.mes, titulo: j.titulo, peso: j.peso, nota: j.feito?.nota, bom: j.feito?.resultado === 'v', ruim: j.feito?.resultado === 'd', simulado: j.feito?.simulado, proximo: j === prox, rotulo: j.peso === 3 ? '★' : '' }));
  return (
    <div className="esp42__temporada">
      <LinhaDoAno42 pontos={pontos} rotulo={`Os jogos que decidem ${x.ano}`} />
      <p className="nota42">{familia === 'coletivo'
        ? <>Estes são os jogos que decidem o ano. Os de liga somam na tabela de verdade (o jogo que decide pesa mais); nas copas, vencer leva à próxima fase e perder elimina — a final só existe se o time chegar lá.</>
        : familia === 'esports' ? <>Estes são os jogos que decidem o split: perder a semifinal acaba o ano; a final e o Mundial são a colocação de verdade.</>
        : <>Estas são as competições que decidem o ano: o resultado de cada uma entra na temporada como foi (o título, o pódio, o cinturão).</>}</p>
      {familia === 'coletivo' && <Tendencia50 vida={vida} x={x} />}
      {(x.notas50 ?? []).filter(n => n.ano === x.ano).map(n => <p key={n.texto} className="nota42 nota42--sem-voce">{n.texto}</p>)}
      <ol className="jogos42">
        {x.jogos.map(j => (
          <li key={j.id} className={`jogos42__jogo${j === prox ? ' jogos42__jogo--proximo' : ''}${j.feito ? ' jogos42__jogo--feito' : ''}`}>
            <header>
              <span className="jogos42__mes">{MES42[j.mes - 1]}</span>
              <b>{j.titulo}</b>
              <span className="jogos42__tags">
                {j.peso === 3 && <em>decisivo</em>}
                {j.copa && <em>mata-mata</em>}
                {j.liga !== undefined && <em>vale na tabela</em>}
                {j.rival && <em>o rival</em>}
                {j.clube && j.clube !== x.clube && <em>{familia === 'coletivo' ? peloClube(j.clube) : `pela ${j.clube}`}</em>}
                {familia === 'coletivo' && j.casa !== undefined && <em>{j.casa ? 'em casa' : 'fora'}</em>}
              </span>
            </header>
            <p className="jogos42__contra">{j.adversario}</p>
            {j.emJogo && !j.feito && <p className="jogos42__emjogo"><b>Em jogo:</b> {j.emJogo}</p>}
            {j.feito && (
              <p className="jogos42__feito">
                <span className={`jogos42__res jogos42__res--${j.feito.resultado}`}>{j.feito.placar}</span>
                <span className="jogos42__nota">nota {j.feito.nota.toFixed(1)}</span>
                {j.feito.simulado && <small> (sem você decidir)</small>}
                <br />{j.feito.texto}
              </p>
            )}
            {j === prox && (
              <div className="jogos42__escolhas">
                {escolhasDo42(vida, j, familia).map(o => (
                  <BotaoAcao key={o.id} vida={vida} agir={agir} acao={P42({ o: 'esporte42', acao: 'jogar', id: j.id, escolha: o.id })}>
                    {o.rotulo}<small className="mesa42__efeito">{o.sobre}</small>
                  </BotaoAcao>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
      {familia === 'circuito' && (
        <section className="esp42__bloco">
          <h4>O pico da preparação {x.pico && <small>— {x.jogos.find(j => j.id === x.pico)?.titulo}</small>}</h4>
          {!x.pico && <p className="nota42">Antes da primeira prova, escolha onde chegar no auge. Ali você rende mais; no resto, menos.</p>}
          {!x.pico && <div className="esp42__linha">{x.jogos.map(j => <BotaoAcao key={j.id} vida={vida} agir={agir} ocultarBloqueado acao={P42({ o: 'esporte42', acao: 'grupo', grupo: 'pico', alvo: j.id })}>{j.titulo}</BotaoAcao>)}</div>}
        </section>
      )}
      {familia === 'luta' && (
        <section className="esp42__bloco">
          <h4>O corte de peso {x.corte && <small>— {x.corte === 'subir' ? 'subir de categoria' : x.corte}</small>}</h4>
          <div className="esp42__linha">
            <BotaoAcao vida={vida} agir={agir} ocultarBloqueado acao={P42({ o: 'esporte42', acao: 'grupo', grupo: 'corte', alvo: 'forte' })}>Corte forte <small className="mesa42__efeito">Mais forte na balança; mais fraco no quinto round.</small></BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} ocultarBloqueado acao={P42({ o: 'esporte42', acao: 'grupo', grupo: 'corte', alvo: 'moderado' })}>Corte moderado <small className="mesa42__efeito">O equilíbrio.</small></BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} ocultarBloqueado acao={P42({ o: 'esporte42', acao: 'grupo', grupo: 'corte', alvo: 'subir' })}>Subir de categoria <small className="mesa42__efeito">Sem sofrer na balança; adversários maiores.</small></BotaoAcao>
          </div>
          {x.cartel && <p className="nota42">Cartel: <b>{x.cartel.v}-{x.cartel.d}{x.cartel.e ? `-${x.cartel.e}` : ''}</b> · {x.cartel.nocautes} nocautes · {x.cartel.finalizacoes} finalizações · {x.cartel.ranking}º no ranking de {x.cartel.promotora}{x.cartel.cinturao ? ` · cinturão: ${x.cartel.cinturao}` : ''}</p>}
        </section>
      )}
      {familia === 'circuito' && x.ranking !== undefined && <p className="nota42">Ranking: <b>{x.ranking}º</b></p>}
    </div>
  );
}

function Vestiario({ vida, agir, x }: { vida: Vida; agir: Agir; x: Esp42 }) {
  const acoes: AcaoGrupo42[] = x.familia === 'circuito' ? ['conversar_tecnico', 'treino_extra', 'descansar'] : x.familia === 'coletivo' ? ['cobrar', 'conversar_tecnico', 'defender_jovem', 'treino_extra', 'descansar'] : ['cobrar', 'conversar_tecnico', 'treino_extra', 'descansar'];
  return (
    <div className="esp42__vestiario">
      <div className="esp42__barras">
        <span>A confiança {x.familia === 'esports' ? 'do coach' : 'do técnico'} <b>{x.confianca}</b><s><i style={{ width: `${x.confianca}%` }} /></s></span>
        <span>O seu lugar no grupo <b>{x.moral}</b><s><i style={{ width: `${x.moral}%` }} /></s></span>
      </div>
      <Bracadeira66 vida={vida} agir={agir} />
      <Grupo42 grupo={x.grupo.map(p => ({ ...p, papel: papelNoGrupo66(p.papel, !!vida.caminhos.esporte?.capitao) }))} acao={p => <BotaoAcao vida={vida} agir={agir} ocultarBloqueado acao={P42({ o: 'esporte42', acao: 'grupo', grupo: 'aproximar', alvo: p.id })}>Chegar junto</BotaoAcao>} />
      <div className="esp42__linha">
        {acoes.map(a => <BotaoAcao key={a} vida={vida} agir={agir} acao={P42({ o: 'esporte42', acao: 'grupo', grupo: a })}>{textoDaAcaoDeGrupo42(x, a)}</BotaoAcao>)}
      </div>
    </div>
  );
}

function Torcida({ vida, agir, x }: { vida: Vida; agir: Agir; x: Esp42 }) {
  const st = statusDaTorcida42(x.torcida);
  const quem = quemTorce42(x);
  const atual = x.torcidas?.[x.familia === 'coletivo' ? x.clube ?? '' : ''];
  const outras = Object.entries(x.torcidas ?? {}).filter(([k]) => k !== x.clube && !k.startsWith('org:') && k !== 'publico');
  const odios = Object.entries(x.odios ?? {}).filter(([, n]) => n >= 20).sort((a, b) => b[1] - a[1]);
  return (
    <div className="esp42__torcida">
      <Medidor42 valor={x.torcida} faixas={FAIXAS_TORCIDA.map(f => ({ ...f, nome: flex(ge(vida), f.nome, f.nome === 'ídolo' ? f.nome : f.nome.replace(/o$/, 'a')) }))} rotulo={`Você e ${quem}`} legenda={`${cap42(quem)}: ${nomeDoStatus42(vida, st)}. ${SOBRE_STATUS42[st]}`} />
      {atual?.apelido && <p className="torcida42__apelido">A arquibancada chama você de <b>“{atual.apelido}”</b>{atual.musica ? ' — e tem música com o seu nome.' : '.'}</p>}
      {atual && <p className="nota42">Gritaram o seu nome em {atual.gritos} {atual.gritos === 1 ? 'jogo' : 'jogos'}; vaiaram em {atual.vaias}.{atual.ultimo ? ` ${atual.ultimo.texto}` : ''}</p>}
      <div className="esp42__linha">
        <p className="nota42"><b>{nomeDaFaseTorcida42(vida, faseDaTorcida42(x, anoTemporada42(vida)))}</b></p>
        {acoesDaTorcida42(x, anoTemporada42(vida)).map(a => <BotaoAcao key={a} vida={vida} agir={agir} acao={P42({ o: 'esporte42', acao: 'torcida', torcida: a })}>{rotuloDaTorcida42(vida, a)}<small className="mesa42__efeito">{SOBRE_TORCIDA42[a]}</small></BotaoAcao>)}
      </div>
      {outras.length > 0 && (
        <section className="esp42__bloco">
          <h4>As torcidas por onde você passou</h4>
          <ul className="torcida42__memoria">
            {outras.map(([clube, t]) => <li key={clube}><b>{clube}</b><span className={`torcida42__st torcida42__st--${statusDaTorcida42(t.relacao)}`}>{nomeDoStatus42(vida, statusDaTorcida42(t.relacao))}</span>{t.apelido && <small>“{t.apelido}”</small>}{t.ultimo && <small>{t.ultimo.texto}</small>}</li>)}
          </ul>
          <p className="nota42">Quando você enfrenta um ex-clube, essa torcida aplaude — ou vaia. Quem beija o escudo e sai em menos de dois anos trai a torcida, e ela não esquece.</p>
        </section>
      )}
      {odios.length > 0 && <p className="nota42">Rivais que odeiam você: {odios.map(([c, n]) => `${c} (${n >= 60 ? 'muito' : 'um pouco'})`).join(', ')}.</p>}
    </div>
  );
}

function Carreira({ vida, x, a }: { vida: Vida; x: Esp42; a: NonNullable<ReturnType<typeof atletaAtivo42>> }) {
  return (
    <div>
      <Escada42 degraus={escadaDoAtleta42(vida, a, x)} regras={regrasDaEpoca42(vida, a)} />
      {x.rival && (
        <section className="esp42__bloco rival42">
          <h4>O rival de geração</h4>
          <p><b>{x.rival.nome}</b> · força {x.rival.forca} · você venceu {x.rival.vencidas}, perdeu {x.rival.perdidas}.</p>
          {x.rival.ultimo && <p className="nota42">{x.rival.ultimo.ano}: {x.rival.ultimo.texto}</p>}
        </section>
      )}
    </div>
  );
}

export function Esporte42({ vida, agir }: { vida: Vida; agir: Agir }) {
  const [parte, setParte] = useState<Parte>('temporada');
  const a = atletaAtivo42(vida);
  const x = a ? esp42De(vida) : undefined;
  if (!a || !x) return null;
  const prox = x.jogos.find(j => !j.feito);
  const abertos = (vida.c42?.mesa ?? []).filter(s => s.area === 'esporte').length;
  const itens: { id: Parte; rotulo: string; conta?: number }[] = [
    { id: 'temporada', rotulo: `A temporada ${x.ano}`, conta: prox ? x.jogos.filter(j => !j.feito).length : 0 },
    { id: 'vestiario', rotulo: x.familia === 'coletivo' ? 'O vestiário' : x.familia === 'esports' ? 'A line' : 'A equipe' },
    { id: 'torcida', rotulo: x.familia === 'coletivo' ? 'A torcida' : x.familia === 'esports' ? 'A comunidade' : 'O público' },
    { id: 'carreira', rotulo: 'A carreira' },
    { id: 'mesa', rotulo: 'A mesa', conta: abertos },
    { id: 'livro', rotulo: 'Os anos' }
  ];
  return (
    <section className="esp42" aria-labelledby="esp42-titulo">
      <h3 id="esp42-titulo" className="subtitulo">A temporada vivida · {nomeDoEsporte42(vida, a)}{x.clube && x.clube !== 'sem equipe' ? ` · ${x.clube}` : ''}</h3>
      <Subnav rotulo="Partes da temporada" prefixo="esp42" itens={itens} atual={parte} aoMudar={setParte} />
      <div id="esp42-painel" role="tabpanel" aria-labelledby={`esp42-aba-${parte}`}>
        {parte === 'temporada' && <Temporada vida={vida} agir={agir} x={x} familia={x.familia} />}
        {parte === 'vestiario' && <Vestiario vida={vida} agir={agir} x={x} />}
        {parte === 'torcida' && <Torcida vida={vida} agir={agir} x={x} />}
        {parte === 'carreira' && <Carreira vida={vida} x={x} a={a} />}
        {parte === 'mesa' && <Mesa42 vida={vida} agir={agir} area="esporte" />}
        {parte === 'livro' && <Livro42View livro={x.livro} vazio="O livro começa quando a primeira temporada fechar." />}
      </div>
      {(vida.c42?.marcas.length ?? 0) > 0 && (
        <details className="marcas42"><summary>O que ficou ({vida.c42!.marcas.length})</summary><ul>{vida.c42!.marcas.slice().reverse().slice(0, 20).map((m, k) => <li key={k}><span>{m.ano}</span>{m.texto}</li>)}</ul></details>
      )}
    </section>
  );
}
export default Esporte42;
